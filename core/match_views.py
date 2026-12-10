"""
Smart Teammate Matching, Collaboration Invites, & Real User Discovery APIs.
"""

from django.contrib.auth import get_user_model
from django.db.models import Q
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .models import Friendship, MatchInvite, Notification, StudentProfile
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


def _serialize_discover_profile(profile: StudentProfile, friend_info=None, invite_info=None) -> dict:
    f_info = friend_info or {"status": "none", "request_id": None}
    i_info = invite_info or {"status": "none", "invite_id": None}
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

    return JsonResponse(
        {
            "received": [_serialize_match_invite(i) for i in received_qs],
            "sent": [_serialize_match_invite(i) for i in sent_qs],
        },
        status=200,
    )


@csrf_exempt
@require_http_methods(["POST"])
def api_match_invite_respond(request, invite_id: int):
    """
    POST /api/match/invites/<invite_id>/respond
    Menerima atau menolak ajakan kolaborasi. Body: { action: "accept" | "decline" }
    """
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Login terlebih dahulu."}, status=401)

    data, err = _parse_json_body(request)
    if err:
        return JsonResponse({"error": err}, status=400)

    action = _s(data.get("action")).lower()
    if action not in ("accept", "decline"):
        return JsonResponse({"error": "Field 'action' harus 'accept' atau 'decline'."}, status=400)

    invite = get_object_or_404(MatchInvite, id=invite_id, to_user=request.user)
    if invite.status != MatchInvite.Status.PENDING:
        return JsonResponse({"error": "Ajakan kolaborasi sudah direspons sebelumnya."}, status=409)

    invite.status = MatchInvite.Status.ACCEPTED if action == "accept" else MatchInvite.Status.DECLINED
    invite.responded_at = timezone.now()
    invite.save(update_fields=["status", "responded_at"])

    responder = _serialize_user_mini(request.user)
    if invite.from_user.email:
        Notification.objects.create(
            recipient_email=invite.from_user.email.strip().lower(),
            notif_type="request_accepted" if action == "accept" else "request_rejected",
            title=(
                f"{responder['name']} menerima ajakan kolaborasi!"
                if action == "accept"
                else f"{responder['name']} menolak ajakan kolaborasi"
            ),
            body=invite.message,
        )

    return JsonResponse({"ok": True, "invite": _serialize_match_invite(invite)}, status=200)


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
            )
        )
        if len(results) >= limit:
            break

    return JsonResponse({"count": len(results), "results": results}, status=200)
