"""
Smart Teammate Matching, Collaboration Invites, & Real User Discovery APIs.
"""

from django.contrib.auth import get_user_model
from django.db import transaction
from django.db.models import Q
from django.http import JsonResponse
from django.utils import timezone
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .chat_views import _serialize_room_message
from .models import Friendship, MatchInvite, Notification, Room, RoomMessage, StudentProfile
from .room_views import _serialize_room
from .views import (
    ADMIN_ONLY_PROFILE_Q,
    _get_or_create_profile_for_user,
    _is_admin_only_user,
    _parse_json_body,
    _s,
    _sanitize_avatar_accent,
    _sanitize_avatar_frame,
    _sanitize_profile_links,
    _serialize_user_mini,
)

User = get_user_model()


def _normalize_str_list(items):
    """Kembalikan list (lowercase, original) unik sambil mempertahankan urutan."""
    seen = set()
    result = []
    for raw in items or []:
        text = str(raw).strip()
        if not text:
            continue
        key = text.lower()
        if key not in seen:
            seen.add(key)
            result.append((key, text))
    return result


def compute_match_score(me_profile: StudentProfile, candidate_profile: StudentProfile) -> dict:
    """
    Menghitung skor kecocokan kolaborasi (45 - 99) antara dua StudentProfile asli:
    - Minat kategori sama: +12 per minat sama (maks +30)
    - Skill pelengkap (dimiliki kandidat, belum dimiliki user aktif): +7 per skill (maks +21)
    - Kolaborasi lintas jurusan (+5) & lintas universitas (+4)
    - Bonus portofolio/prestasi (+2)
    """
    my_interests = dict(_normalize_str_list(me_profile.interests))
    cand_interests = _normalize_str_list(candidate_profile.interests)

    my_skills = dict(_normalize_str_list(me_profile.skills))
    cand_skills = _normalize_str_list(candidate_profile.skills)

    common_interests = [orig for key, orig in cand_interests if key in my_interests]
    complementary_skills = [orig for key, orig in cand_skills if key not in my_skills]
    shared_skills = [orig for key, orig in cand_skills if key in my_skills]

    score = 50
    reasons = []

    if common_interests:
        interest_bonus = min(30, len(common_interests) * 12)
        score += interest_bonus
        preview = ", ".join(common_interests[:2])
        reasons.append(f"{len(common_interests)} minat sama ({preview})")

    if complementary_skills:
        skill_bonus = min(21, len(complementary_skills) * 7)
        score += skill_bonus
        preview = ", ".join(complementary_skills[:3])
        reasons.append(f"{len(complementary_skills)} skill pelengkap ({preview})")
    elif shared_skills and not complementary_skills:
        score -= 4

    my_major = (me_profile.major or "").strip().lower()
    cand_major = (candidate_profile.major or "").strip().lower()
    if my_major and cand_major and my_major != cand_major:
        score += 5
        reasons.append("Kolaborasi lintas jurusan")

    my_univ = (me_profile.univ or "").strip().lower()
    cand_univ = (candidate_profile.univ or "").strip().lower()
    if my_univ and cand_univ and my_univ != cand_univ:
        score += 4
        reasons.append("Kolaborasi lintas kampus")

    if isinstance(candidate_profile.achievements, list) and len(candidate_profile.achievements) > 0:
        score += 2

    final_score = max(45, min(99, score))
    return {
        "score": final_score,
        "label": f"{final_score}% Cocok",
        "common_interests": common_interests,
        "complementary_skills": complementary_skills,
        "shared_skills": shared_skills,
        "reasons": reasons,
    }


def _build_friendship_map(user) -> dict:
    """Peta user_id lain -> {status, request_id} untuk user aktif."""
    if not user or not user.is_authenticated:
        return {}
    rows = Friendship.objects.filter(Q(from_user=user) | Q(to_user=user))
    mapping = {}
    for row in rows:
        is_sender = row.from_user_id == user.id
        other_id = row.to_user_id if is_sender else row.from_user_id
        if row.status == Friendship.Status.ACCEPTED:
            status = "accepted"
        elif row.status == Friendship.Status.PENDING:
            status = "pending_sent" if is_sender else "pending_received"
        else:
            status = "rejected"
        # Jangan timpa status accepted jika ada baris lain yang ditolak
        prev = mapping.get(other_id)
        if prev and prev["status"] == "accepted":
            continue
        mapping[other_id] = {"status": status, "request_id": row.id}
    return mapping


def _build_sent_match_invite_map(user) -> dict:
    if not user or not user.is_authenticated:
        return {}
    invites = MatchInvite.objects.filter(from_user=user).order_by("-created_at")
    mapping = {}
    for inv in invites:
        if inv.to_user_id not in mapping:
            mapping[inv.to_user_id] = {"status": inv.status, "invite_id": inv.id}
    return mapping


def _build_incoming_pending_match_invite_map(user) -> dict:
    """Peta from_user_id -> {status, invite_id} untuk ajakan Smart Match masuk yang masih pending."""
    if not user or not user.is_authenticated:
        return {}
    invites = MatchInvite.objects.filter(
        to_user=user,
        status=MatchInvite.Status.PENDING,
    ).order_by("-created_at")
    mapping = {}
    for inv in invites:
        if inv.from_user_id not in mapping:
            mapping[inv.from_user_id] = {"status": inv.status, "invite_id": inv.id}
    return mapping


def _serialize_discover_profile(
    profile: StudentProfile,
    friend_info=None,
    invite_info=None,
    incoming_invite_info=None,
) -> dict:
    f_info = friend_info or {"status": "none", "request_id": None}
    i_info = invite_info or {"status": "none", "invite_id": None}
    inc_info = incoming_invite_info or {"status": "none", "invite_id": None}
    return {
        "user_id": profile.user_id,
        "email": profile.user.email,
        "name": profile.name,
        "univ": profile.univ or "Universitas Indonesia",
        "major": profile.major or "Mahasiswa",
        "batch": profile.batch or "2024",
        "bio": (profile.bio or "")[:400],
        "photoUrl": profile.photo_url or "",
        "photoOriginalUrl": profile.photo_original_url or "",
        "avatarAccent": _sanitize_avatar_accent(profile.avatar_accent),
        "avatarFrame": _sanitize_avatar_frame(profile.avatar_frame),
        "links": _sanitize_profile_links(profile.links),
        "interests": profile.interests if isinstance(profile.interests, list) else [],
        "skills": profile.skills if isinstance(profile.skills, list) else [],
        "achievements_count": len(profile.achievements) if isinstance(profile.achievements, list) else 0,
        "verified": profile.auth_provider in ("sso_ui", "google"),
        "friend_status": f_info["status"],
        "friend_request_id": f_info["request_id"],
        "match_invite_status": i_info["status"],
        "match_invite_id": i_info["invite_id"],
        "incoming_match_invite_status": inc_info["status"],
        "incoming_match_invite_id": inc_info["invite_id"],
    }


def _serialize_match_invite(invite: MatchInvite) -> dict:
    return {
        "id": invite.id,
        "from_user": _serialize_user_mini(invite.from_user),
        "to_user": _serialize_user_mini(invite.to_user),
        "category": invite.category,
        "message": invite.message,
        "status": invite.status,
        "created_at": invite.created_at.isoformat() if invite.created_at else None,
        "responded_at": invite.responded_at.isoformat() if invite.responded_at else None,
    }


def _parse_limit(raw, default=30, max_limit=100):
    try:
        val = int(raw)
        return max(1, min(max_limit, val))
    except (TypeError, ValueError):
        return default


@require_http_methods(["GET"])
def api_match(request):
    """
    GET /api/match
    Menghitung rekomendasi rekan tim dari StudentProfile nyata di database.
    Opsional query: ?category=...&q=...&limit=...
    """
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Login terlebih dahulu untuk melihat Smart Match."}, status=401)
    if _is_admin_only_user(request.user):
        return JsonResponse({"error": "Akun admin/superuser tidak digunakan di fitur Smart Match."}, status=403)

    me_profile = _get_or_create_profile_for_user(request.user)
    category_filter = _s(request.GET.get("category")).lower()
    query = _s(request.GET.get("q")).lower()
    limit = _parse_limit(request.GET.get("limit"), default=30)

    candidates = (
        StudentProfile.objects.select_related("user")
        .filter(user__is_active=True)
        .exclude(user=request.user)
        .exclude(user__email="")
        .exclude(ADMIN_ONLY_PROFILE_Q)
    )
    friendship_map = _build_friendship_map(request.user)
    invite_map = _build_sent_match_invite_map(request.user)
    incoming_invite_map = _build_incoming_pending_match_invite_map(request.user)

    results = []
    for cand in candidates:
        if category_filter and category_filter != "semua":
            cand_interest_keys = [k for k, _ in _normalize_str_list(cand.interests)]
            if not any(category_filter in k for k in cand_interest_keys):
                continue

        if query:
            haystack = " ".join([
                cand.name or "",
                cand.user.email or "",
                cand.univ or "",
                cand.major or "",
                " ".join(str(s) for s in (cand.skills or [])),
                " ".join(str(i) for i in (cand.interests or [])),
            ]).lower()
            if query not in haystack:
                continue

        match_info = compute_match_score(me_profile, cand)
        item = _serialize_discover_profile(
            cand,
            friend_info=friendship_map.get(cand.user_id),
            invite_info=invite_map.get(cand.user_id),
            incoming_invite_info=incoming_invite_map.get(cand.user_id),
        )
        item.update({
            "match_score": match_info["score"],
            "match_label": match_info["label"],
            "common_interests": match_info["common_interests"],
            "complementary_skills": match_info["complementary_skills"],
            "shared_skills": match_info["shared_skills"],
            "match_reasons": match_info["reasons"],
        })
        results.append(item)

    results.sort(key=lambda r: (-r["match_score"], r["name"].lower()))
    results = results[:limit]

    return JsonResponse({"count": len(results), "results": results}, status=200)


@csrf_exempt
@require_http_methods(["POST"])
def api_match_invite(request):
    """
    POST /api/match/invite
    Menyimpan ajakan kolaborasi Smart Match ke database & mengirim notifikasi.
    Body: { user_id | email, category?, message? }
    """
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Login terlebih dahulu untuk mengirim ajakan kolaborasi."}, status=401)
    if _is_admin_only_user(request.user):
        return JsonResponse({"error": "Akun admin/superuser tidak dapat mengirim ajakan kolaborasi mahasiswa."}, status=403)

    data, err = _parse_json_body(request)
    if err:
        return JsonResponse({"error": err}, status=400)

    target_id = data.get("user_id")
    target_email = _s(data.get("email")).lower()
    category = _s(data.get("category"))[:100]
    message = _s(data.get("message"))[:500]

    target_user = None
    if target_id:
        target_user = User.objects.filter(id=target_id).first()
    elif target_email:
        target_user = User.objects.filter(email__iexact=target_email).first()
    else:
        return JsonResponse({"error": "Pilih kandidat tujuan (user_id atau email)."}, status=400)

    if not target_user or _is_admin_only_user(target_user):
        return JsonResponse({"error": "Kandidat tujuan tidak ditemukan."}, status=404)

    if target_user.id == request.user.id:
        return JsonResponse({"error": "Tidak bisa mengundang diri sendiri."}, status=400)

    reverse_pending = MatchInvite.objects.filter(
        from_user=target_user,
        to_user=request.user,
        status=MatchInvite.Status.PENDING,
    ).first()
    if reverse_pending:
        target_info = _serialize_user_mini(target_user)
        target_label = target_info["name"] or target_user.email or "Kandidat ini"
        return JsonResponse(
            {
                "error": f"{target_label} sudah mengajak kamu berkolaborasi. Silakan setujui ajakan yang masuk.",
                "incoming_match_invite_id": reverse_pending.id,
                "invite": _serialize_match_invite(reverse_pending),
            },
            status=409,
        )

    existing_pending = MatchInvite.objects.filter(
        from_user=request.user,
        to_user=target_user,
        status=MatchInvite.Status.PENDING,
    ).first()
    if existing_pending:
        return JsonResponse(
            {
                "ok": True,
                "created": False,
                "invite": _serialize_match_invite(existing_pending),
            },
            status=200,
        )

    invite = MatchInvite.objects.create(
        from_user=request.user,
        to_user=target_user,
        category=category,
        message=message or "Yuk kolaborasi bareng di kompetisi / kegiatan kampus!",
    )

    sender_info = _serialize_user_mini(request.user)
    if target_user.email:
        Notification.objects.create(
            recipient_email=target_user.email.strip().lower(),
            notif_type="match_invite",
            title=f"Ajakan Kolaborasi dari {sender_info['name']}",
            body=invite.message,
        )

    return JsonResponse(
        {
            "ok": True,
            "created": True,
            "invite": _serialize_match_invite(invite),
        },
        status=201,
    )


@require_http_methods(["GET"])
def api_match_invites_list(request):
    """
    GET /api/match/invites
    Melihat daftar ajakan kolaborasi yang diterima & dikirim user aktif.
    """
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Login terlebih dahulu."}, status=401)

    status_filter = _s(request.GET.get("status")).lower()
    received_qs = MatchInvite.objects.select_related("from_user", "to_user").filter(to_user=request.user)
    sent_qs = MatchInvite.objects.select_related("from_user", "to_user").filter(from_user=request.user)

    valid_statuses = {s for s, _ in MatchInvite.Status.choices}
    if status_filter in valid_statuses:
        received_qs = received_qs.filter(status=status_filter)
        sent_qs = sent_qs.filter(status=status_filter)

    received_items = [_serialize_match_invite(i) for i in received_qs]
    return JsonResponse(
        {
            "received": received_items,
            "incoming": received_items,
            "sent": [_serialize_match_invite(i) for i in sent_qs],
        },
        status=200,
    )


def _ensure_accepted_friendship(inviter, accepter) -> bool:
    """
    Pastikan kedua user terhubung sebagai teman (status='accepted').
    Mengembalikan True jika pertemanan baru dibuat/diaktifkan, False jika sudah berteman.
    """
    existing_rows = list(
        Friendship.objects.select_for_update()
        .filter(
            Q(from_user=inviter, to_user=accepter)
            | Q(from_user=accepter, to_user=inviter)
        )
        .order_by("id")
    )
    accepted_row = next(
        (row for row in existing_rows if row.status == Friendship.Status.ACCEPTED),
        None,
    )
    if accepted_row:
        stale_pending_ids = [
            row.id
            for row in existing_rows
            if row.id != accepted_row.id and row.status == Friendship.Status.PENDING
        ]
        if stale_pending_ids:
            Friendship.objects.filter(id__in=stale_pending_ids).delete()
        return False

    if existing_rows:
        target_row = next(
            (row for row in existing_rows if row.status == Friendship.Status.PENDING),
            existing_rows[0],
        )
        target_row.status = Friendship.Status.ACCEPTED
        target_row.save(update_fields=["status", "updated_at"])
        duplicate_ids = [row.id for row in existing_rows if row.id != target_row.id]
        if duplicate_ids:
            Friendship.objects.filter(id__in=duplicate_ids).delete()
        return True

    Friendship.objects.create(
        from_user=inviter,
        to_user=accepter,
        status=Friendship.Status.ACCEPTED,
    )
    return True


def _create_smart_match_room(invite: MatchInvite, inviter, accepter, friend_added: bool):
    """Buat Team Room baru beranggotakan pengajak & penerima beserta pesan sistem pembuka."""
    inviter_info = _serialize_user_mini(inviter)
    accepter_info = _serialize_user_mini(accepter)

    inviter_email = (inviter.email or "").strip().lower()
    accepter_email = (accepter.email or "").strip().lower()
    inviter_name = inviter_info["name"] or (inviter_email.split("@")[0] if inviter_email else "Ketua Tim")
    accepter_name = accepter_info["name"] or (accepter_email.split("@")[0] if accepter_email else "Anggota")

    inviter_short = (inviter_name.strip().split() or [inviter_name])[0]
    accepter_short = (accepter_name.strip().split() or [accepter_name])[0]
    clean_category = (invite.category or "").strip()
    team_title = (
        f"Tim {clean_category}: {inviter_short} & {accepter_short}"
        if clean_category
        else f"Tim Kolaborasi: {inviter_short} & {accepter_short}"
    )[:150]

    inviter_profile = StudentProfile.objects.filter(user=inviter).first()
    accepter_profile = StudentProfile.objects.filter(user=accepter).first()
    raw_skills = list(inviter_profile.skills if inviter_profile and isinstance(inviter_profile.skills, list) else []) + list(
        accepter_profile.skills if accepter_profile and isinstance(accepter_profile.skills, list) else []
    )
    combined_skills = [orig for _, orig in _normalize_str_list(raw_skills)][:3]
    needed_roles = combined_skills if combined_skills else ["Kolaborator", "Anggota Tim"]

    bio_text = f"Tim kolaborasi otomatis dari Smart Match antara {inviter_name} dan {accepter_name}."
    if invite.message:
        bio_text += f' Catatan: "{invite.message}"'

    member_emails = [e for e in dict.fromkeys([inviter_email, accepter_email]) if e]
    room = Room.objects.create(
        opportunity=None,
        title=team_title,
        description=bio_text,
        needed_roles=needed_roles,
        slots_total=4,
        slots_filled=max(2, len(member_emails)),
        status="open",
        chat_open=True,
        leader=inviter,
        leader_email=inviter_email,
        member_emails=member_emails,
    )
    room.members.add(inviter, accepter)

    if friend_added:
        system_content = (
            f'Team Room "{room.title}" otomatis dibuat dari Smart Match bersama {accepter_name}. '
            "Kalian otomatis berteman dan Group Room Chat tim sudah aktif!"
        )
    else:
        system_content = (
            f'Team Room "{room.title}" otomatis dibuat dari Smart Match bersama {accepter_name}. '
            "Group Room Chat tim sudah aktif!"
        )

    sys_msg = RoomMessage.objects.create(
        room=room,
        sender_email="system",
        sender_name="SI INFO",
        content=system_content,
    )
    return room, sys_msg


@csrf_exempt
@require_http_methods(["POST"])
def api_match_invite_respond(request, invite_id: int):
    """
    POST /api/match/invites/<invite_id>/respond
    Menerima atau menolak ajakan kolaborasi. Body: { action: "accept" | "decline" }
    """
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Login terlebih dahulu."}, status=401)
    if _is_admin_only_user(request.user):
        return JsonResponse({"error": "Akun admin/superuser tidak digunakan di fitur Smart Match."}, status=403)

    data, err = _parse_json_body(request)
    if err:
        return JsonResponse({"error": err}, status=400)

    action = _s(data.get("action")).lower()
    if action not in ("accept", "decline"):
        return JsonResponse({"error": "Field 'action' harus 'accept' atau 'decline'."}, status=400)

    friend_added = False
    created_room = None
    created_sys_msg = None

    with transaction.atomic():
        invite = (
            MatchInvite.objects.select_for_update()
            .select_related("from_user", "to_user")
            .filter(id=invite_id, to_user=request.user)
            .first()
        )
        if not invite:
            return JsonResponse({"error": "Ajakan kolaborasi tidak ditemukan."}, status=404)
        if invite.status != MatchInvite.Status.PENDING:
            return JsonResponse({"error": "Ajakan kolaborasi sudah direspons sebelumnya."}, status=409)

        now = timezone.now()
        invite.status = MatchInvite.Status.ACCEPTED if action == "accept" else MatchInvite.Status.DECLINED
        invite.responded_at = now
        invite.save(update_fields=["status", "responded_at"])

        responder = _serialize_user_mini(request.user)
        responder_name = responder["name"] or request.user.email or "Mahasiswa"

        if action == "accept":
            # Selesaikan juga ajakan pending arah sebaliknya (atau duplikat pending) antara dua pengguna yang sama
            MatchInvite.objects.filter(
                Q(from_user=request.user, to_user=invite.from_user)
                | Q(from_user=invite.from_user, to_user=request.user),
                status=MatchInvite.Status.PENDING,
            ).exclude(id=invite.id).update(
                status=MatchInvite.Status.ACCEPTED,
                responded_at=now,
            )

            friend_added = _ensure_accepted_friendship(invite.from_user, request.user)
            created_room, created_sys_msg = _create_smart_match_room(
                invite,
                invite.from_user,
                request.user,
                friend_added=friend_added,
            )

        if invite.from_user.email:
            if action == "accept" and created_room:
                notif_type = "match_accepted"
                notif_title = f"{responder_name} menerima ajakan kolaborasi!"
                notif_body = (
                    f'Kalian otomatis berteman dan Team Room "{created_room.title}" telah dibuat.'
                    if friend_added
                    else f'Team Room "{created_room.title}" telah dibuat untuk kolaborasi kalian.'
                )
            else:
                notif_type = "match_rejected"
                notif_title = f"{responder_name} menolak ajakan kolaborasi"
                notif_body = invite.message

            Notification.objects.create(
                recipient_email=invite.from_user.email.strip().lower(),
                notif_type=notif_type,
                title=notif_title[:150],
                body=notif_body,
            )

    invite_payload = _serialize_match_invite(invite)
    response_payload = {
        "ok": True,
        "status": invite.status,
        "friendAdded": friend_added,
        "invite": invite_payload,
    }
    if created_room is not None and created_sys_msg is not None:
        room_payload = _serialize_room(created_room)
        room_payload["roomName"] = created_room.title
        room_payload["oppTitle"] = "Kolaborasi Smart Match"
        invite_payload["room_id"] = created_room.id
        response_payload["room"] = room_payload
        response_payload["messages"] = [_serialize_room_message(created_sys_msg, photo_map={})]

    return JsonResponse(response_payload, status=200)


@require_http_methods(["GET"])
def api_users_discover(request):
    """
    GET /api/users/discover
    Daftar pencarian teman nyata dari StudentProfile di database.
    Opsional query: ?q=...&univ=...&skill=...&interest=...&limit=...
    """
    query = _s(request.GET.get("q")).lower()
    univ_filter = _s(request.GET.get("univ")).lower()
    skill_filter = _s(request.GET.get("skill")).lower()
    interest_filter = _s(request.GET.get("interest")).lower()
    limit = _parse_limit(request.GET.get("limit"), default=50)

    qs = (
        StudentProfile.objects.select_related("user")
        .filter(user__is_active=True)
        .exclude(user__email="")
        .exclude(ADMIN_ONLY_PROFILE_Q)
        .order_by("-updated_at")
    )
    if request.user.is_authenticated:
        qs = qs.exclude(user=request.user)

    friendship_map = _build_friendship_map(request.user) if request.user.is_authenticated else {}
    invite_map = _build_sent_match_invite_map(request.user) if request.user.is_authenticated else {}
    incoming_invite_map = (
        _build_incoming_pending_match_invite_map(request.user) if request.user.is_authenticated else {}
    )

    results = []
    for profile in qs:
        if univ_filter and univ_filter not in (profile.univ or "").lower():
            continue
        if skill_filter:
            skill_keys = [k for k, _ in _normalize_str_list(profile.skills)]
            if not any(skill_filter in k for k in skill_keys):
                continue
        if interest_filter:
            interest_keys = [k for k, _ in _normalize_str_list(profile.interests)]
            if not any(interest_filter in k for k in interest_keys):
                continue
        if query:
            haystack = " ".join([
                profile.name or "",
                profile.user.email or "",
                profile.univ or "",
                profile.major or "",
                " ".join(str(s) for s in (profile.skills or [])),
                " ".join(str(i) for i in (profile.interests or [])),
            ]).lower()
            if query not in haystack:
                continue

        results.append(
            _serialize_discover_profile(
                profile,
                friend_info=friendship_map.get(profile.user_id),
                invite_info=invite_map.get(profile.user_id),
                incoming_invite_info=incoming_invite_map.get(profile.user_id),
            )
        )
        if len(results) >= limit:
            break

    return JsonResponse({"count": len(results), "results": results}, status=200)
