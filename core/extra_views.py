"""
Endpoint backend tambahan & kompatibilitas API penuh dengan frontend SI INFO:
- GET / POST /api/feedback (pesan & saran komunitas halaman ClaudeHolic)
- GET /api/bootstrap (snapshot data awal opportunities, rooms, messages, feedbacks, friends, profil)
- GET /api/chat/unread (hitung DM belum dibaca per partner)
- GET / POST /api/friends/dm (alias DM berbasis query/body memakai request.user terautentikasi)
"""

from django.contrib.auth import get_user_model
from django.db.models import Count, Q
from django.http import HttpResponse, JsonResponse
from django.utils import timezone
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .chat_views import MAX_MESSAGE_LEN, _profile_photo_map, _serialize_dm, _serialize_room_message
from .models import DirectMessage, Feedback, Friendship, Opportunity, Room, RoomInvite, RoomJoinRequest, RoomMessage, StudentProfile
from .notification_views import _int_param, notify
from .room_views import _email, _err, _members, _serialize_invite, _serialize_room
from .views import (
    _compute_saved_counts_map,
    _get_actor_email,
    _is_admin_only_user,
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
    saved_counts = _compute_saved_counts_map()
    opportunities = [
        _serialize_opportunity(o, saved_counts=saved_counts)
        for o in Opportunity.objects.all().order_by("-created_at")[:50]
    ]
    rooms = [_serialize_room(r) for r in Room.objects.all().order_by("-created_at")[:50]]
    feedbacks = [_serialize_feedback(fb) for fb in Feedback.objects.all()[:30]]

    room_messages_map = {}
    recent_msgs = list(RoomMessage.objects.all().order_by("created_at", "id")[:300])
    msg_photo_map = _profile_photo_map(m.sender_email for m in recent_msgs)
    for msg in recent_msgs:
        key = str(msg.room_id)
        room_messages_map.setdefault(key, []).append(_serialize_room_message(msg, photo_map=msg_photo_map))

    friends = []
    saved_profile = None
    pending_room_ids = []
    joined_room_ids = []
    pending_invites = []
    if request.user.is_authenticated and not _is_admin_only_user(request.user):
        actor = _get_actor_email(request)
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
            if _is_admin_only_user(other):
                continue
            friends.append(_serialize_user_mini(other))

        if actor:
            # Daftar room yang sudah diikuti atau sedang menunggu persetujuan (persisten setelah refresh)
            for r_obj in rooms:
                members_lower = [str(m).strip().lower() for m in (r_obj.get("member_emails") or [])]
                leader_lower = str(r_obj.get("leader_email") or "").strip().lower()
                if actor == leader_lower or actor in members_lower:
                    joined_room_ids.append(str(r_obj["id"]))

            pending_req_ids = RoomJoinRequest.objects.filter(
                requester_email__iexact=actor, status="pending"
            ).values_list("room_id", flat=True)
            joined_set = set(joined_room_ids)
            pending_room_ids = [str(rid) for rid in pending_req_ids if str(rid) not in joined_set]

            # Bersihkan & kirim undangan room pending yang valid
            now = timezone.now()
            inv_qs = RoomInvite.objects.select_related("room", "room__opportunity").filter(
                invited_email__iexact=actor, status="pending"
            ).order_by("-created_at")
            for inv in inv_qs:
                if actor in _members(inv.room):
                    inv.status = "accepted"
                    inv.responded_at = now
                    inv.save(update_fields=["status", "responded_at"])
                else:
                    pending_invites.append(_serialize_invite(inv))

    return JsonResponse(
        {
            "opportunities": opportunities,
            "rooms": rooms,
            "roomMessages": room_messages_map,
            "feedbacks": feedbacks,
            "friends": friends,
            "savedProfile": saved_profile,
            "pendingRoomIds": pending_room_ids,
            "joinedRoomIds": joined_room_ids,
            "pendingInvites": pending_invites,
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
        rows = list(qs.order_by("-created_at", "-id")[offset : offset + limit])
        pmap = _profile_photo_map(m.sender_email for m in rows)
        items = [_serialize_dm(m, photo_map=pmap) for m in rows]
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


@require_http_methods(["GET"])
def api_user_profile(request):
    """
    GET /api/users/profile?email=<email>
    Mengembalikan profil lengkap mahasiswa untuk dilihat oleh teman, ketua room (pelamar), atau peserta chat.
    """
    target_email = _email(request.GET.get("email"))
    if not target_email or "@" not in target_email:
        return _err("Parameter 'email' wajib berupa email yang valid.", 400)

    User = get_user_model()
    target_user = User.objects.filter(email__iexact=target_email).first()
    if not target_user or _is_admin_only_user(target_user):
        return _err("Profil mahasiswa tidak ditemukan.", 404)

    profile = StudentProfile.objects.filter(user=target_user).first()
    if profile:
        data = _serialize_student_profile(profile)
        data["id"] = target_user.id
    else:
        data = _serialize_user_mini(target_user)

    friendship_status = "none"
    if request.user.is_authenticated:
        if request.user.id == target_user.id:
            friendship_status = "self"
        else:
            rel = Friendship.objects.filter(
                Q(from_user=request.user, to_user=target_user)
                | Q(from_user=target_user, to_user=request.user)
            ).first()
            if rel:
                if rel.status == Friendship.Status.ACCEPTED:
                    friendship_status = "accepted"
                elif rel.status == Friendship.Status.PENDING:
                    friendship_status = "pending_sent" if rel.from_user_id == request.user.id else "pending_received"

    data["friendshipStatus"] = friendship_status
    data["openRoomsCount"] = Room.objects.filter(leader_email__iexact=target_email, status="open").count()
    return JsonResponse({"ok": True, "user": data}, status=200)


@require_http_methods(["GET"])
def privacy_policy(request):
    html = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Privacy Policy - SI INFO (TK-Claudeholic)</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; line-height: 1.65; color: #1f2937; }
    h1 { color: #111827; margin-bottom: 4px; }
    .meta { color: #6b7280; font-size: 14px; margin-bottom: 28px; }
    h2 { color: #111827; margin-top: 28px; font-size: 19px; }
    a { color: #2563eb; }
  </style>
</head>
<body>
  <h1>Privacy Policy</h1>
  <p class="meta">SI INFO (TK-Claudeholic) &middot; Last updated: December 2026</p>

  <h2>1. Information We Collect</h2>
  <p>When you sign in to SI INFO using SSO UI (Universitas Indonesia Single Sign-On), we collect only basic academic account information needed to operate the platform: your UI username/email, full name, cohort/NPM-derived batch, faculty/major, and profile details you voluntarily submit (interests, skills, achievements, rooms, and messages).</p>

  <h2>2. How We Use Information</h2>
  <ul>
    <li>Authenticate your session and identify your student profile.</li>
    <li>Display competition, scholarship, internship, and teammate matching features.</li>
    <li>Enable team room collaboration, friend connections, and direct messaging.</li>
  </ul>

  <h2>3. Data Sharing &amp; Storage</h2>
  <p>We do not sell, rent, or share your personal information or SSO UI account data with third-party advertisers. Application data is stored securely in our managed PostgreSQL database solely to provide SI INFO services.</p>

  <h2>4. Data Deletion &amp; Contact</h2>
  <p>You may log out at any time or request deletion of your account data by contacting the SI INFO (TK-Claudeholic) project team.</p>

  <p><a href="/">&larr; Back to SI INFO</a></p>
</body>
</html>"""
    return HttpResponse(html, content_type="text/html; charset=utf-8")


@require_http_methods(["GET"])
def terms_of_service(request):
    html = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Terms of Service - SI INFO (TK-Claudeholic)</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; line-height: 1.65; color: #1f2937; }
    h1 { color: #111827; margin-bottom: 4px; }
    .meta { color: #6b7280; font-size: 14px; margin-bottom: 28px; }
    h2 { color: #111827; margin-top: 28px; font-size: 19px; }
    a { color: #2563eb; }
  </style>
</head>
<body>
  <h1>Terms of Service</h1>
  <p class="meta">SI INFO (TK-Claudeholic) &middot; Last updated: December 2026</p>

  <h2>1. Use of Service</h2>
  <p>SI INFO is a student academic collaboration platform for discovering competitions, scholarships, internships, and forming project teams. By using this service, you agree to provide accurate profile information and communicate respectfully with other users.</p>

  <h2>2. User Content</h2>
  <p>You are responsible for any opportunities, team rooms, messages, or files you submit. Do not upload unlawful, abusive, or misleading content.</p>

  <h2>3. Availability</h2>
  <p>This platform is developed as an academic project and is provided "as is" without warranties of uninterrupted availability.</p>

  <p><a href="/">&larr; Back to SI INFO</a></p>
</body>
</html>"""
    return HttpResponse(html, content_type="text/html; charset=utf-8")

