from django.db import transaction
from django.http import JsonResponse
from django.utils import timezone
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .catalog_seed import resolve_or_create_catalog_opportunity
from .models import Opportunity, Room, RoomInvite, RoomJoinRequest, StudentProfile
from .notification_views import notify
from .views import (
    _get_actor_email,
    _is_admin_actor,
    _is_competitive_category,
    _parse_json_body,
    _s,
    _sanitize_avatar_accent,
    _sanitize_avatar_frame,
)

VALID_ROOM_STATUSES = {value for value, _ in Room.STATUS_CHOICES}


def _err(message, status):
    return JsonResponse({"error": message}, status=status)


def _email(value):
    return _s(value).lower()


def _members(room):
    return [e.lower() for e in (room.member_emails or [])]


def _is_leader(request, room):
    if _is_admin_actor(request):
        return True
    actor = _get_actor_email(request)
    return bool(actor and room.leader_email and room.leader_email.strip().lower() == actor)


def _serialize_room(room):
    leader_email = (room.leader_email or "").strip().lower()
    member_emails = [str(e).strip().lower() for e in (room.member_emails or []) if str(e).strip()]
    lookup_emails = list({e for e in ([leader_email] + member_emails) if e})
    profiles_by_email = {}
    if lookup_emails:
        for prof in StudentProfile.objects.select_related("user").filter(user__email__in=lookup_emails):
            profiles_by_email[prof.user.email.strip().lower()] = prof

    leader_profile = profiles_by_email.get(leader_email) if leader_email else None
    leader_name = (
        leader_profile.name
        if leader_profile and leader_profile.name
        else (leader_email.split("@")[0].replace(".", " ").title() if leader_email else "Ketua Tim")
    )
    leader_univ = leader_profile.univ if leader_profile and leader_profile.univ else "Universitas Indonesia"
    leader_photo = leader_profile.photo_url if leader_profile and leader_profile.photo_url else ""
    leader_accent = _sanitize_avatar_accent(leader_profile.avatar_accent) if leader_profile else "indigo"
    leader_frame = _sanitize_avatar_frame(leader_profile.avatar_frame) if leader_profile else "circle"

    member_profiles = []
    for m_email in member_emails:
        m_prof = profiles_by_email.get(m_email)
        m_name = (
            m_prof.name
            if m_prof and m_prof.name
            else (m_email.split("@")[0].replace(".", " ").title() if m_email else "Anggota")
        )
        member_profiles.append(
            {
                "email": m_email,
                "name": m_name,
                "univ": m_prof.univ if m_prof and m_prof.univ else "Universitas Indonesia",
                "major": m_prof.major if m_prof and m_prof.major else "Mahasiswa",
                "photoUrl": m_prof.photo_url if m_prof and m_prof.photo_url else "",
                "avatarAccent": _sanitize_avatar_accent(m_prof.avatar_accent) if m_prof else "indigo",
                "avatarFrame": _sanitize_avatar_frame(m_prof.avatar_frame) if m_prof else "circle",
            }
        )

    pending_invites = list(
        RoomInvite.objects.filter(room=room, status="pending").values_list("invited_email", flat=True)
    )
    invited_emails = [e.strip().lower() for e in pending_invites if e and e.strip()]
    pending_requesters = list(
        RoomJoinRequest.objects.filter(room=room, status="pending").values_list("requester_email", flat=True)
    )
    pending_requester_emails = [e.strip().lower() for e in pending_requesters if e and e.strip()]

    return {
        "id": room.id,
        "opportunity_id": room.opportunity_id,
        "title": room.title,
        "description": room.description,
        "needed_roles": room.needed_roles,
        "slots_total": room.slots_total,
        "slots_filled": room.slots_filled,
        "status": room.status,
        "chat_open": room.chat_open,
        "chatOpen": room.chat_open,
        "leader_email": room.leader_email,
        "leaderName": leader_name,
        "leaderUniv": leader_univ,
        "leaderPhotoUrl": leader_photo,
        "leaderAvatarAccent": leader_accent,
        "leaderAvatarFrame": leader_frame,
        "member_emails": room.member_emails,
        "member_profiles": member_profiles,
        "memberProfiles": member_profiles,
        "invitedKeys": invited_emails,
        "invited_emails": invited_emails,
        "invitedList": invited_emails,
        "pending_requester_emails": pending_requester_emails,
        "created_at": room.created_at.isoformat() if room.created_at else None,
        "updated_at": room.updated_at.isoformat() if room.updated_at else None,
    }


def _serialize_invite(invite):
    inviter_email = (invite.invited_by_email or invite.room.leader_email or "").strip().lower()
    inviter_profile = (
        StudentProfile.objects.select_related("user").filter(user__email__iexact=inviter_email).first()
        if inviter_email
        else None
    )
    inviter_name = (
        inviter_profile.name
        if inviter_profile and inviter_profile.name
        else (inviter_email.split("@")[0].replace(".", " ").title() if inviter_email else "Ketua Tim")
    )
    inviter_photo = inviter_profile.photo_url if inviter_profile and inviter_profile.photo_url else ""
    opp_title = invite.room.opportunity.title if invite.room.opportunity_id and invite.room.opportunity else "Kolaborasi Tim"
    return {
        "id": invite.id,
        "room_id": invite.room_id,
        "room_title": invite.room.title,
        "room_opp_title": opp_title,
        "invited_email": invite.invited_email,
        "invited_by_email": invite.invited_by_email,
        "leader_name": inviter_name,
        "invited_by_name": inviter_name,
        "leader_photo_url": inviter_photo,
        "invited_by_photo_url": inviter_photo,
        "status": invite.status,
        "created_at": invite.created_at.isoformat() if invite.created_at else None,
        "responded_at": invite.responded_at.isoformat() if invite.responded_at else None,
    }


def _clean_room_fields(data):
    """Validasi field room. Return (updates, error)."""
    updates = {}
    for field in ("title", "description"):
        if field in data:
            if not isinstance(data[field], str):
                return None, f"Field '{field}' harus berupa teks."
            updates[field] = data[field].strip()
    if "title" in updates and (not updates["title"] or len(updates["title"]) > 150):
        return None, "Field 'title' wajib diisi dan maksimal 150 karakter."

    if "needed_roles" in data:
        roles = data["needed_roles"]
        if not isinstance(roles, list) or not all(isinstance(r, str) for r in roles):
            return None, "Field 'needed_roles' harus berupa daftar teks."
        updates["needed_roles"] = [r.strip() for r in roles if r.strip()]

    if "slots_total" in data:
        value = data["slots_total"]
        if isinstance(value, bool) or not isinstance(value, int) or not 1 <= value <= 50:
            return None, "Field 'slots_total' harus bilangan bulat 1-50."
        updates["slots_total"] = value

    if "status" in data:
        if not isinstance(data["status"], str) or data["status"] not in VALID_ROOM_STATUSES:
            return None, "Nilai 'status' tidak valid."
        updates["status"] = data["status"]
    return updates, None


def _remove_member(room, email):
    room.member_emails = [e for e in (room.member_emails or []) if e.lower() != email]
    room.slots_filled = len(room.member_emails)
    room.save(update_fields=["member_emails", "slots_filled", "updated_at"])


@csrf_exempt
@require_http_methods(["GET", "POST"])
def rooms_collection(request):
    if request.method == "GET":
        qs = Room.objects.all().order_by("-created_at")
        opp_param = request.GET.get("opportunity", "").strip()
        if opp_param.isdigit():
            qs = qs.filter(opportunity_id=int(opp_param))
        status_param = request.GET.get("status", "").strip()
        if status_param in VALID_ROOM_STATUSES:
            qs = qs.filter(status=status_param)
        items = [_serialize_room(r) for r in qs]
        return JsonResponse({"count": len(items), "results": items}, status=200)

    actor = _get_actor_email(request)
    if not actor:
        return _err("Kamu harus login untuk membuat room.", 401)

    data, err = _parse_json_body(request)
    if err:
        return _err(err, 400)

    updates, err = _clean_room_fields(data)
    if err:
        return _err(err, 400)
    if not updates.get("title"):
        return _err("Field 'title' wajib diisi.", 400)
    updates.pop("status", None)  # room baru selalu 'open'
    updates.setdefault("slots_total", 4)

    opportunity = None
    if data.get("opportunity_id") not in (None, ""):
        opp_id = data["opportunity_id"]
        if isinstance(opp_id, bool) or not isinstance(opp_id, int):
            return _err("Field 'opportunity_id' harus berupa angka.", 400)
        opportunity = Opportunity.objects.filter(pk=opp_id).first()
        if not opportunity:
            return _err("Opportunity tidak ditemukan.", 404)
        if not _is_competitive_category(opportunity.category):
            return _err("Fitur Team Room hanya tersedia untuk kategori Lomba & Kompetisi.", 400)
    else:
        raw_opp_ref = _s(data.get("oppId"))
        raw_opp_title = _s(data.get("oppTitle") or data.get("opp_title"))
        if raw_opp_ref or raw_opp_title:
            opportunity = resolve_or_create_catalog_opportunity(
                fallback_id=raw_opp_ref,
                title=raw_opp_title,
            )
            if opportunity and not _is_competitive_category(opportunity.category):
                return _err("Fitur Team Room hanya tersedia untuk kategori Lomba & Kompetisi.", 400)

    user = request.user if (getattr(request, "user", None) and request.user.is_authenticated) else None
    room = Room.objects.create(
        opportunity=opportunity,
        leader=user,
        leader_email=actor,
        member_emails=[actor],
        slots_filled=1,
        **updates,
    )
    return JsonResponse(_serialize_room(room), status=201)


@csrf_exempt
@require_http_methods(["GET", "PATCH", "DELETE"])
def room_detail(request, room_id: int):
    if request.method == "GET":
        room = Room.objects.filter(pk=room_id).first()
        if not room:
            return _err("Room tidak ditemukan.", 404)
        return JsonResponse(_serialize_room(room), status=200)

    with transaction.atomic():
        room = Room.objects.select_for_update().filter(pk=room_id).first()
        if not room:
            return _err("Room tidak ditemukan.", 404)
        if not _is_leader(request, room):
            return _err("Hanya ketua room atau admin yang diizinkan mengubah/menghapus room ini.", 403)

        if request.method == "DELETE":
            room.delete()
            return JsonResponse({"message": f"Room #{room_id} berhasil dihapus."}, status=200)

        data, err = _parse_json_body(request)
        if err:
            return _err(err, 400)
        updates, err = _clean_room_fields(data)
        if err:
            return _err(err, 400)
        if "slots_total" in updates and updates["slots_total"] < room.slots_filled:
            return _err(
                f"Kuota tidak boleh lebih kecil dari jumlah anggota saat ini ({room.slots_filled}).", 400
            )

        for field, value in updates.items():
            setattr(room, field, value)
        if updates:
            room.save()
        return JsonResponse(_serialize_room(room), status=200)


@csrf_exempt
@require_http_methods(["POST"])
def room_leave(request, room_id: int):
    actor = _get_actor_email(request)
    if not actor:
        return _err("Kamu harus login.", 401)

    with transaction.atomic():
        room = Room.objects.select_for_update().filter(pk=room_id).first()
        if not room:
            return _err("Room tidak ditemukan.", 404)
        if actor not in _members(room):
            return _err("Kamu bukan anggota room ini.", 400)
        if actor == room.leader_email.strip().lower():
            return _err("Ketua tidak bisa keluar. Hapus room atau tutup room-nya.", 400)
        _remove_member(room, actor)
        return JsonResponse(_serialize_room(room), status=200)


@csrf_exempt
@require_http_methods(["POST"])
def room_kick(request, room_id: int):
    data, err = _parse_json_body(request)
    if err:
        return _err(err, 400)
    target = _email(data.get("email"))
    if not target:
        return _err("Field 'email' wajib diisi.", 400)

    with transaction.atomic():
        room = Room.objects.select_for_update().filter(pk=room_id).first()
        if not room:
            return _err("Room tidak ditemukan.", 404)
        if not _is_leader(request, room):
            return _err("Hanya ketua room atau admin yang boleh mengeluarkan anggota.", 403)
        if target == room.leader_email.strip().lower():
            return _err("Ketua tidak bisa dikeluarkan dari room.", 400)
        if target not in _members(room):
            return _err("Email tersebut bukan anggota room ini.", 404)
        _remove_member(room, target)
        return JsonResponse(_serialize_room(room), status=200)


@csrf_exempt
@require_http_methods(["POST"])
def room_invite(request, room_id: int):
    actor = _get_actor_email(request)
    data, err = _parse_json_body(request)
    if err:
        return _err(err, 400)
    target = _email(data.get("email"))
    if not target or "@" not in target:
        return _err("Field 'email' wajib berupa email yang valid.", 400)

    with transaction.atomic():
        room = Room.objects.select_for_update().filter(pk=room_id).first()
        if not room:
            return _err("Room tidak ditemukan.", 404)
        if not _is_leader(request, room):
            return _err("Hanya ketua room atau admin yang boleh mengundang.", 403)
        if room.status != "open":
            return _err("Room sudah ditutup.", 409)
        if target in _members(room):
            return _err("Orang tersebut sudah menjadi anggota.", 409)
        if room.slots_filled >= room.slots_total:
            return _err("Kuota room sudah penuh.", 409)

        invite, created = RoomInvite.objects.get_or_create(
            room=room, invited_email=target, defaults={"invited_by_email": actor}
        )
        if not created:
            if invite.status == "pending":
                payload = _serialize_invite(invite)
                payload["alreadyInvited"] = True
                payload["room"] = _serialize_room(room)
                return JsonResponse(payload, status=200)
            # sebelumnya sudah diterima/ditolak (lalu keluar/di-kick): buka lagi sebagai undangan baru
            invite.status = "pending"
            invite.invited_by_email = actor
            invite.responded_at = None
            invite.save()
        notify(
            target,
            "room_invite",
            f"Undangan ke {room.title}",
            f"{actor or 'Ketua room'} mengundangmu bergabung ke \"{room.title}\".",
        )
        payload = _serialize_invite(invite)
        payload["room"] = _serialize_room(room)
        return JsonResponse(payload, status=201)


@require_http_methods(["GET"])
def my_invites(request):
    actor = _get_actor_email(request)
    if not actor:
        return _err("Kamu harus login.", 401)
    # Bersihkan otomatis undangan pending yang ternyata user sudah masuk menjadi anggota room
    stale_pending = RoomInvite.objects.select_related("room").filter(invited_email__iexact=actor, status="pending")
    now = timezone.now()
    for inv in stale_pending:
        if actor in _members(inv.room):
            inv.status = "accepted"
            inv.responded_at = now
            inv.save(update_fields=["status", "responded_at"])

    qs = RoomInvite.objects.select_related("room", "room__opportunity").filter(invited_email__iexact=actor).order_by("-created_at")
    status_param = request.GET.get("status", "").strip()
    if status_param:
        qs = qs.filter(status=status_param)
    items = [_serialize_invite(i) for i in qs]
    return JsonResponse({"count": len(items), "results": items}, status=200)


@csrf_exempt
@require_http_methods(["POST"])
def respond_invite(request, invite_id: int):
    actor = _get_actor_email(request)
    if not actor:
        return _err("Kamu harus login.", 401)
    data, err = _parse_json_body(request)
    if err:
        return _err(err, 400)
    action = _s(data.get("action")).lower()
    if action not in ("accept", "decline"):
        return _err("Field 'action' harus 'accept' atau 'decline'.", 400)

    with transaction.atomic():
        invite = RoomInvite.objects.select_related("room").filter(pk=invite_id).first()
        if not invite:
            return _err("Undangan tidak ditemukan.", 404)
        if invite.invited_email.strip().lower() != actor:
            return _err("Undangan ini bukan untukmu.", 403)
        if invite.status != "pending":
            return _err("Undangan ini sudah direspons.", 409)

        if action == "decline":
            invite.status = "declined"
            invite.responded_at = timezone.now()
            invite.save()
            payload = _serialize_invite(invite)
            payload["room"] = _serialize_room(invite.room)
            return JsonResponse(payload, status=200)

        room = Room.objects.select_for_update().get(pk=invite.room_id)
        already_member = actor in _members(room)
        if not already_member:
            if room.status != "open":
                return _err("Room sudah ditutup.", 409)
            if room.slots_filled >= room.slots_total:
                return _err("Kuota room sudah penuh.", 409)
            room.member_emails = list(room.member_emails or []) + [actor]
            room.slots_filled = len(room.member_emails)
            room.save(update_fields=["member_emails", "slots_filled", "updated_at"])

        now = timezone.now()
        invite.status = "accepted"
        invite.responded_at = now
        invite.save()
        # Sinkronkan: tutup otomatis Request to Join pending milik user ini di room yang sama
        RoomJoinRequest.objects.filter(room=room, requester_email__iexact=actor, status="pending").update(
            status="accepted", responded_at=now
        )
        payload = _serialize_invite(invite)
        payload["already_member"] = already_member
        payload["room"] = _serialize_room(room)
        return JsonResponse(payload, status=200)


@csrf_exempt
@require_http_methods(["POST"])
def room_chat_toggle(request, room_id: int):
    """
    POST /api/rooms/<room_id>/chat-toggle
    Ketua room (atau admin) membuka / mengunci fitur Group Room Chat.
    """
    if not _get_actor_email(request):
        return _err("Kamu harus login.", 401)

    data, err = _parse_json_body(request)
    if err:
        return _err(err, 400)

    with transaction.atomic():
        room = Room.objects.select_for_update().filter(pk=room_id).first()
        if not room:
            return _err("Room tidak ditemukan.", 404)
        if not _is_leader(request, room):
            return _err("Hanya ketua room atau admin yang boleh mengatur kunci chat.", 403)

        desired = data.get("chat_open") if "chat_open" in data else data.get("chatOpen")
        if isinstance(desired, bool):
            room.chat_open = desired
        else:
            room.chat_open = not room.chat_open
        room.save(update_fields=["chat_open", "updated_at"])

        return JsonResponse(
            {
                "ok": True,
                "chat_open": room.chat_open,
                "chatOpen": room.chat_open,
                "room": _serialize_room(room),
            },
            status=200,
        )