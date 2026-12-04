from django.db import transaction
from django.http import JsonResponse
from django.utils import timezone
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .models import Room, RoomJoinRequest
from .notification_views import notify
from .room_views import _err, _is_leader, _members
from .views import _get_actor_email, _parse_json_body, _s

VALID_REQUEST_STATUSES = {value for value, _ in RoomJoinRequest.REQUEST_STATUS}


def _serialize_join_request(jr):
    return {
        "id": jr.id,
        "room_id": jr.room_id,
        "room_title": jr.room.title,
        "requester_email": jr.requester_email,
        "requester_name": jr.requester_name,
        "desired_role": jr.desired_role,
        "letter": jr.letter,
        "status": jr.status,
        "created_at": jr.created_at.isoformat() if jr.created_at else None,
        "responded_at": jr.responded_at.isoformat() if jr.responded_at else None,
    }


@csrf_exempt
@require_http_methods(["POST"])
def room_join(request, room_id: int):
    actor = _get_actor_email(request)
    if not actor:
        return _err("Kamu harus login.", 401)

    data, err = _parse_json_body(request)
    if err:
        return _err(err, 400)

    for field in ("letter", "desired_role", "name"):
        if field in data and not isinstance(data[field], str):
            return _err(f"Field '{field}' harus berupa teks.", 400)
    letter = _s(data.get("letter"))
    if not 10 <= len(letter) <= 500:
        return _err("Field 'letter' wajib diisi 10-500 karakter.", 400)
    role = _s(data.get("desired_role"))[:100]
    name = _s(data.get("name"))[:120]

    with transaction.atomic():
        room = Room.objects.select_for_update().filter(pk=room_id).first()
        if not room:
            return _err("Room tidak ditemukan.", 404)
        if room.status != "open":
            return _err("Room sudah ditutup.", 409)
        if actor in _members(room):
            return _err("Kamu sudah menjadi anggota room ini.", 409)
        if room.slots_filled >= room.slots_total:
            return _err("Kuota room sudah penuh.", 409)

        jr, created = RoomJoinRequest.objects.get_or_create(
            room=room,
            requester_email=actor,
            defaults={"requester_name": name, "desired_role": role, "letter": letter},
        )
        if not created:
            if jr.status == "pending":
                return JsonResponse(_serialize_join_request(jr), status=200)
            # sebelumnya ditolak: buka lagi sebagai permintaan baru
            jr.requester_name = name
            jr.desired_role = role
            jr.letter = letter
            jr.status = "pending"
            jr.responded_at = None
            jr.save()

        notify(
            room.leader_email,
            "join_request",
            f"Permintaan bergabung ke {room.title}",
            f"{name or actor} ingin bergabung" + (f" sebagai {role}." if role else "."),
        )
        return JsonResponse(_serialize_join_request(jr), status=201)


@require_http_methods(["GET"])
def room_requests(request, room_id: int):
    room = Room.objects.filter(pk=room_id).first()
    if not room:
        return _err("Room tidak ditemukan.", 404)
    if not _is_leader(request, room):
        return _err("Hanya ketua room atau admin yang boleh melihat permintaan bergabung.", 403)

    qs = RoomJoinRequest.objects.select_related("room").filter(room=room).order_by("-created_at")
    status_param = request.GET.get("status", "").strip()
    if status_param in VALID_REQUEST_STATUSES:
        qs = qs.filter(status=status_param)
    items = [_serialize_join_request(jr) for jr in qs]
    return JsonResponse({"count": len(items), "results": items}, status=200)


@csrf_exempt
@require_http_methods(["POST"])
def join_request_respond(request, req_id: int):
    data, err = _parse_json_body(request)
    if err:
        return _err(err, 400)
    raw_action = _s(data.get("action") or data.get("decision")).lower()
    action_map = {
        "accept": "accept",
        "accepted": "accept",
        "reject": "reject",
        "rejected": "reject",
    }
    action = action_map.get(raw_action, "")
    if action not in ("accept", "reject"):
        return _err("Field 'action' harus 'accept' atau 'reject'.", 400)

    with transaction.atomic():
        jr = RoomJoinRequest.objects.select_related("room").filter(pk=req_id).first()
        if not jr:
            return _err("Permintaan tidak ditemukan.", 404)
        room = Room.objects.select_for_update().get(pk=jr.room_id)
        if not _is_leader(request, room):
            return _err("Hanya ketua room atau admin yang boleh merespons permintaan.", 403)
        if jr.status != "pending":
            return _err("Permintaan ini sudah direspons.", 409)

        if action == "reject":
            jr.status = "rejected"
            jr.responded_at = timezone.now()
            jr.save()
            notify(
                jr.requester_email,
                "request_rejected",
                f"Permintaan ke {room.title} ditolak",
                f"Ketua room belum bisa menerima permintaanmu untuk bergabung ke \"{room.title}\".",
            )
            return JsonResponse(_serialize_join_request(jr), status=200)

        if room.status != "open":
            return _err("Room sudah ditutup.", 409)
        email = jr.requester_email.lower()
        if email not in _members(room):
            if room.slots_filled >= room.slots_total:
                return _err("Kuota room sudah penuh.", 409)
            room.member_emails = list(room.member_emails or []) + [email]
            room.slots_filled = len(room.member_emails)
            room.save(update_fields=["member_emails", "slots_filled", "updated_at"])
        jr.status = "accepted"
        jr.responded_at = timezone.now()
        jr.save()
        notify(
            jr.requester_email,
            "request_accepted",
            f"Permintaan ke {room.title} diterima",
            f"Selamat! Kamu sekarang menjadi anggota \"{room.title}\".",
        )
        return JsonResponse(_serialize_join_request(jr), status=200)


@csrf_exempt
@require_http_methods(["POST"])
def join_request_decide(request, room_id: int, req_id: int):
    """Alias kompatibilitas untuk POST /api/rooms/<room_id>/requests/<req_id>/decide."""
    if not RoomJoinRequest.objects.filter(pk=req_id, room_id=room_id).exists():
        return _err("Permintaan tidak ditemukan pada room ini.", 404)
    return join_request_respond(request, req_id)