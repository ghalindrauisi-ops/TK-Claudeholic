"""
Endpoint backend tambahan & kompatibilitas API penuh dengan frontend SI INFO:
- GET / POST /api/feedback (pesan & saran komunitas halaman ClaudeHolic)
- GET /api/bootstrap (snapshot data awal opportunities, rooms, messages, feedbacks, friends, profil)
- GET /api/chat/unread (hitung DM belum dibaca per partner)
- GET / POST /api/friends/dm (alias DM berbasis query/body memakai request.user terautentikasi)
"""

from django.db.models import Count, Q
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .chat_views import MAX_MESSAGE_LEN, _serialize_dm, _serialize_room_message
from .models import DirectMessage, Feedback, Friendship, Opportunity, Room, RoomMessage, StudentProfile
from .notification_views import _int_param, notify
from .room_views import _email, _err, _serialize_room
from .views import (
    _get_actor_email,
    _parse_json_body,
    _s,
    _serialize_opportunity,
    _serialize_student_profile,
    _serialize_user_mini,
)


def _serialize_feedback(fb: Feedback) -> dict:
    return {
        "id": fb.id,
        "name": fb.name,
        "message": fb.message,
        "createdAt": fb.created_at.isoformat() if fb.created_at else None,
        "created_at": fb.created_at.isoformat() if fb.created_at else None,
    }


@csrf_exempt
@require_http_methods(["GET", "POST"])
def api_feedback(request):
    """
    GET /api/feedback  -> daftar pesan komunitas terbaru
    POST /api/feedback -> simpan pesan / saran ke SQLite
    """
    if request.method == "GET":
        limit = _int_param(request, "limit", 50, 1, 200)
        items = [_serialize_feedback(fb) for fb in Feedback.objects.all()[:limit]]
        return JsonResponse({"count": len(items), "feedbacks": items}, status=200)

    data, err = _parse_json_body(request)
    if err:
        return _err(err, 400)

    message = _s(data.get("message"))
    if not message:
        return _err("Saran atau pesan tidak boleh kosong.", 400)
    if len(message) > 1000:
        return _err("Pesan maksimal 1000 karakter.", 400)

    name = _s(data.get("name"))[:120]
    if not name and request.user.is_authenticated:
        profile = StudentProfile.objects.filter(user=request.user).first()
        name = (profile.name if profile and profile.name else request.user.username)[:120]
    name = name or "Mahasiswa"

    fb = Feedback.objects.create(
        user=request.user if request.user.is_authenticated else None,
        name=name,
        message=message,
    )
    return JsonResponse({"ok": True, "feedback": _serialize_feedback(fb)}, status=201)


@require_http_methods(["GET"])
def api_bootstrap(request):
    """
    GET /api/bootstrap
    Mengembalikan snapshot data nyata dari database Django untuk halaman utama.
    """
    opportunities = [_serialize_opportunity(o) for o in Opportunity.objects.all().order_by("-created_at")[:50]]
    rooms = [_serialize_room(r) for r in Room.objects.all().order_by("-created_at")[:50]]
    feedbacks = [_serialize_feedback(fb) for fb in Feedback.objects.all()[:30]]

    room_messages_map = {}
    for msg in RoomMessage.objects.all().order_by("created_at", "id")[:300]:
        key = str(msg.room_id)
        room_messages_map.setdefault(key, []).append(_serialize_room_message(msg))

    friends = []
    saved_profile = None
    if request.user.is_authenticated:
        profile = StudentProfile.objects.filter(user=request.user).first()
        if profile:
            saved_profile = _serialize_student_profile(profile)

        accepted = (
            Friendship.objects.filter(status=Friendship.Status.ACCEPTED)
            .filter(Q(from_user=request.user) | Q(to_user=request.user))
            .select_related("from_user", "to_user")
        )
        for row in accepted:
            other = row.to_user if row.from_user_id == request.user.id else row.from_user
            friends.append(_serialize_user_mini(other))

    return JsonResponse(
        {
            "opportunities": opportunities,
            "rooms": rooms,
            "roomMessages": room_messages_map,
            "feedbacks": feedbacks,
            "friends": friends,
            "savedProfile": saved_profile,
        },
        status=200,
    )


@require_http_methods(["GET"])
def api_chat_unread(request):
    """
    GET /api/chat/unread
    Menghitung jumlah DirectMessage belum dibaca per pengirim untuk user yang login.
    """
    actor = _get_actor_email(request)
    if not actor:
        return _err("Kamu harus login.", 401)

    grouped = (
        DirectMessage.objects.filter(recipient_email=actor, is_read=False)
        .values("sender_email")
        .annotate(total=Count("id"))
    )
    dm_unread = {row["sender_email"]: row["total"] for row in grouped}
    total_unread = sum(dm_unread.values())

    return JsonResponse(
        {
            "dmUnread": dm_unread,
            "roomUnread": {},
            "totalUnread": total_unread,
        },
        status=200,
    )


@csrf_exempt
@require_http_methods(["GET", "POST"])
def api_friends_dm_compat(request):
    """
    Kompatibilitas endpoint /api/friends/dm yang dipanggil frontend:
    - GET  /api/friends/dm?friendKey=<email>&limit=30&offset=0
    - POST /api/friends/dm { friendKey, text | content }
    Identitas pengirim SELALU diambil dari request.user (session Django terautentikasi).
    """
    actor = _get_actor_email(request)
    if not actor:
        return _err("Kamu harus login.", 401)

    if request.method == "GET":
        partner = _email(request.GET.get("friendKey") or request.GET.get("partner"))
        if not partner or "@" not in partner:
            return _err("Parameter 'friendKey' (email teman) tidak valid.", 400)

        qs = DirectMessage.objects.filter(
            Q(sender_email=actor, recipient_email=partner)
            | Q(sender_email=partner, recipient_email=actor)
        )
        DirectMessage.objects.filter(
            sender_email=partner, recipient_email=actor, is_read=False
        ).update(is_read=True)

        limit = _int_param(request, "limit", 30, 1, 100)
        offset = _int_param(request, "offset", 0, 0, 10**9)
        total = qs.count()
        items = [_serialize_dm(m) for m in qs.order_by("-created_at", "-id")[offset : offset + limit]]
        return JsonResponse(
            {
                "partner_email": partner,
                "count": total,
                "limit": limit,
                "offset": offset,
                "has_more": (offset + len(items)) < total,
                "results": items,
                "messages": items,
            },
            status=200,
        )

    data, err = _parse_json_body(request)
    if err:
        return _err(err, 400)

    partner = _email(data.get("friendKey") or data.get("recipient_email"))
    if not partner or "@" not in partner:
        return _err("Field 'friendKey' wajib berupa email yang valid.", 400)
    if actor == partner:
        return _err("Tidak bisa mengirim DM ke diri sendiri.", 400)

    raw_text = data.get("content") if "content" in data else data.get("text")
    if not isinstance(raw_text, str) or not raw_text.strip():
        return _err("Pesan tidak boleh kosong.", 400)
    content = raw_text.strip()
    if len(content) > MAX_MESSAGE_LEN:
        return _err(f"Pesan maksimal {MAX_MESSAGE_LEN} karakter.", 400)

    profile = StudentProfile.objects.filter(user=request.user).first()
    sender_name = (profile.name if profile and profile.name else actor.split("@")[0])[:120]
    msg = DirectMessage.objects.create(
        sender_email=actor,
        sender_name=sender_name,
        recipient_email=partner,
        content=content,
    )
    notify(partner, "direct_message", f"Pesan baru dari {sender_name}", content[:140])
    serialized = _serialize_dm(msg)
    return JsonResponse({"ok": True, "message": serialized}, status=201)
