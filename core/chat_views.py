from django.db.models import Q
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .models import DirectMessage, Room, RoomMessage, StudentProfile
from .notification_views import _int_param, notify
from .room_views import _email, _err, _is_leader, _members
from .views import _get_actor_email, _parse_json_body, _s

MAX_MESSAGE_LEN = 10000


def _profile_photo_map(emails) -> dict:
    clean = {str(e).strip().lower() for e in emails if e and str(e).strip()}
    if not clean:
        return {}
    result = {}
    for prof in StudentProfile.objects.select_related("user").filter(user__email__in=clean):
        if prof.photo_url:
            result[prof.user.email.strip().lower()] = prof.photo_url
    return result


def _validate_message_content(data):
    if "content" not in data or not isinstance(data["content"], str):
        return None, "Field 'content' wajib diisi berupa teks."
    text = data["content"].strip()
    if not text:
        return None, "Pesan tidak boleh kosong."
    if len(text) > MAX_MESSAGE_LEN:
        return None, f"Pesan maksimal {MAX_MESSAGE_LEN} karakter."
    return text, None


def _serialize_dm(msg: DirectMessage, photo_map: dict | None = None) -> dict:
    email = (msg.sender_email or "").strip().lower()
    if photo_map is not None:
        photo_url = photo_map.get(email, "")
    else:
        prof = StudentProfile.objects.filter(user__email__iexact=email).first() if email else None
        photo_url = prof.photo_url if prof and prof.photo_url else ""
    return {
        "id": msg.id,
        "sender_email": msg.sender_email,
        "sender_name": msg.sender_name,
        "sender_photo": photo_url,
        "senderPhotoUrl": photo_url,
        "recipient_email": msg.recipient_email,
        "content": msg.content,
        "is_read": msg.is_read,
        "created_at": msg.created_at.isoformat() if msg.created_at else None,
    }


def _serialize_room_message(msg: RoomMessage, photo_map: dict | None = None) -> dict:
    email = (msg.sender_email or "").strip().lower()
    is_system = email == "system"
    if is_system:
        photo_url = ""
    elif photo_map is not None:
        photo_url = photo_map.get(email, "")
    else:
        prof = StudentProfile.objects.filter(user__email__iexact=email).first() if email else None
        photo_url = prof.photo_url if prof and prof.photo_url else ""
    return {
        "id": msg.id,
        "room_id": msg.room_id,
        "sender_email": msg.sender_email,
        "sender_name": msg.sender_name,
        "sender_photo": photo_url,
        "senderPhotoUrl": photo_url,
        "content": msg.content,
        "isSystem": is_system,
        "created_at": msg.created_at.isoformat() if msg.created_at else None,
    }


@csrf_exempt
@require_http_methods(["GET", "POST"])
def direct_messages(request, partner_email: str):
    actor = _get_actor_email(request)
    if not actor:
        return _err("Kamu harus login.", 401)

    partner = _email(partner_email)
    if not partner or "@" not in partner:
        return _err("Email partner DM tidak valid.", 400)

    if request.method == "GET":
        qs = DirectMessage.objects.filter(
            Q(sender_email=actor, recipient_email=partner)
            | Q(sender_email=partner, recipient_email=actor)
        )
        # Tandai pesan masuk dari partner sebagai sudah dibaca saat riwayat dibuka
        DirectMessage.objects.filter(
            sender_email=partner, recipient_email=actor, is_read=False
        ).update(is_read=True)

        limit = _int_param(request, "limit", 30, 1, 100)
        offset = _int_param(request, "offset", 0, 0, 10**9)
        total = qs.count()
        rows = list(qs.order_by("-created_at", "-id")[offset : offset + limit])
        pmap = _profile_photo_map(m.sender_email for m in rows)
        items = [_serialize_dm(m, photo_map=pmap) for m in rows]
        return JsonResponse(
            {
                "partner_email": partner,
                "count": total,
                "limit": limit,
                "offset": offset,
                "results": items,
            },
            status=200,
        )

    # POST /api/dm/<partner_email>
    if actor == partner:
        return _err("Tidak bisa mengirim DM ke diri sendiri.", 400)

    data, err = _parse_json_body(request)
    if err:
        return _err(err, 400)

    content, err = _validate_message_content(data)
    if err:
        return _err(err, 400)

    sender_name = _s(data.get("sender_name"))[:120] or actor.split("@")[0]
    msg = DirectMessage.objects.create(
        sender_email=actor,
        sender_name=sender_name,
        recipient_email=partner,
        content=content,
    )

    notify(
        partner,
        "direct_message",
        f"Pesan baru dari {sender_name}",
        content[:140],
    )
    return JsonResponse(_serialize_dm(msg), status=201)


@csrf_exempt
@require_http_methods(["GET", "POST"])
def room_messages(request, room_id: int):
    actor = _get_actor_email(request)
    if not actor:
        return _err("Kamu harus login.", 401)

    room = Room.objects.filter(pk=room_id).first()
    if not room:
        return _err("Room tidak ditemukan.", 404)
    if actor not in _members(room):
        return _err("Kamu bukan anggota room ini.", 403)

    if request.method == "GET":
        qs = RoomMessage.objects.filter(room=room)
        limit = _int_param(request, "limit", 30, 1, 100)
        offset = _int_param(request, "offset", 0, 0, 10**9)
        total = qs.count()
        rows = list(qs.order_by("-created_at", "-id")[offset : offset + limit])
        pmap = _profile_photo_map(m.sender_email for m in rows)
        items = [_serialize_room_message(m, photo_map=pmap) for m in rows]
        return JsonResponse(
            {
                "room_id": room.id,
                "count": total,
                "limit": limit,
                "offset": offset,
                "results": items,
            },
            status=200,
        )

    # POST /api/rooms/<room_id>/messages
    if not room.chat_open and not _is_leader(request, room):
        return _err("Fitur chat tim sedang dikunci oleh Ketua Tim.", 403)

    data, err = _parse_json_body(request)
    if err:
        return _err(err, 400)

    content, err = _validate_message_content(data)
    if err:
        return _err(err, 400)

    sender_name = _s(data.get("sender_name"))[:120] or actor.split("@")[0]
    msg = RoomMessage.objects.create(
        room=room,
        sender_email=actor,
        sender_name=sender_name,
        content=content,
    )
    return JsonResponse(_serialize_room_message(msg), status=201)