import json

from django.conf import settings
from django.contrib.auth import get_user_model, login as django_login, logout as django_logout
from django.db.models import Q
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.shortcuts import render
from django.utils import timezone
from django.utils.dateparse import parse_datetime
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .google_auth import HAS_GOOGLE_AUTH_SDK, verify_google_id_token
from .models import Friendship, Opportunity, StudentProfile

User = get_user_model()
VALID_STATUSES = {value for value, _ in Opportunity.STATUS_CHOICES}


def home(request):
    return render(request, "index.html")


def claudeholic(request):
    return render(request, "ClaudeHolic.html")


def _safe_photo_url(raw):
    val = _s(raw)
    if (
        val.startswith("data:image/")
        or val.startswith("https://")
        or val.startswith("http://")
    ):
        return val
    return ""


def _serialize_student_profile(profile: StudentProfile) -> dict:
    return {
        "email": profile.user.email,
        "name": profile.name,
        "univ": profile.univ or "Universitas Indonesia",
        "major": profile.major or "Mahasiswa",
        "batch": profile.batch or "2024",
        "photoUrl": profile.photo_url or "",
        "interests": profile.interests if isinstance(profile.interests, list) and profile.interests else ["Lomba & Kompetisi"],
        "skills": profile.skills if isinstance(profile.skills, list) and profile.skills else ["Kolaborasi Tim"],
        "achievements": profile.achievements if isinstance(profile.achievements, list) else [],
        "savedIds": profile.saved_ids if isinstance(profile.saved_ids, list) else ["opp-1"],
        "onboardingCompleted": bool(profile.onboarding_completed),
        "authProvider": profile.auth_provider or "google",
        "verified": profile.auth_provider == "google",
    }


def _get_or_create_profile_for_user(user, defaults=None) -> StudentProfile:
    defaults = defaults or {}
    profile, _ = StudentProfile.objects.get_or_create(
        user=user,
        defaults={
            "google_sub": defaults.get("google_sub"),
            "name": defaults.get("name") or user.get_full_name() or user.email.split("@")[0],
            "univ": defaults.get("univ", ""),
            "major": defaults.get("major", ""),
            "batch": defaults.get("batch", "2024"),
            "photo_url": defaults.get("photo_url", ""),
            "interests": defaults.get("interests", ["Lomba & Kompetisi"]),
            "skills": defaults.get("skills", ["Kolaborasi Tim"]),
            "achievements": defaults.get("achievements", []),
            "saved_ids": defaults.get("saved_ids", ["opp-1"]),
            "onboarding_completed": defaults.get("onboarding_completed", False),
            "auth_provider": defaults.get("auth_provider", "google"),
        },
    )
    return profile


@require_http_methods(["GET"])
def auth_config(request):
    client_id = getattr(settings, "GOOGLE_CLIENT_ID", "")
    allowed_domains = getattr(settings, "ALLOWED_EMAIL_DOMAINS", [])
    return JsonResponse(
        {
            "googleClientId": client_id,
            "googleAuthEnabled": bool(client_id),
            "googleAuthSdk": HAS_GOOGLE_AUTH_SDK,
            "allowedDomains": allowed_domains,
        },
        status=200,
    )


@require_http_methods(["GET"])
def auth_me(request):
    if not request.user.is_authenticated:
        return JsonResponse({"authenticated": False, "user": None}, status=200)

    profile = _get_or_create_profile_for_user(request.user)
    return JsonResponse(
        {
            "authenticated": True,
            "user": _serialize_student_profile(profile),
            "needsOnboarding": not profile.onboarding_completed,
            "savedIds": profile.saved_ids if isinstance(profile.saved_ids, list) else ["opp-1"],
        },
        status=200,
    )


@csrf_exempt
@require_http_methods(["POST"])
def auth_google(request):
    data, err = _parse_json_body(request)
    if err:
        return JsonResponse({"ok": False, "error": err}, status=400)

    credential = _s(data.get("credential"))
    if not credential:
        return JsonResponse(
            {"ok": False, "error": "Google ID token (credential) tidak ditemukan."},
            status=400,
        )

    client_id = getattr(settings, "GOOGLE_CLIENT_ID", "")
    allowed_domains = getattr(settings, "ALLOWED_EMAIL_DOMAINS", [])

    try:
        idinfo = verify_google_id_token(credential, client_id, allowed_domains)
    except ValueError as exc:
        return JsonResponse({"ok": False, "error": str(exc)}, status=401)
    except Exception as exc:
        return JsonResponse({"ok": False, "error": f"Verifikasi Google gagal: {exc}"}, status=401)

    google_sub = str(idinfo["sub"]).strip()
    email = str(idinfo["email"]).strip().lower()
    name = (idinfo.get("name") or email.split("@")[0]).strip()[:150]
    picture = _safe_photo_url(idinfo.get("picture"))

    profile = StudentProfile.objects.select_related("user").filter(google_sub=google_sub).first()
    if profile:
        user = profile.user
    else:
        user = User.objects.filter(email__iexact=email).first()
        if not user:
            base_username = email[:150]
            username = base_username
            if User.objects.filter(username=username).exists():
                username = f"g_{google_sub[:24]}"
            user = User.objects.create_user(
                username=username,
                email=email,
                password=None,
            )
            user.first_name = name[:150]
            user.save(update_fields=["first_name"])
        profile = _get_or_create_profile_for_user(
            user,
            defaults={
                "google_sub": google_sub,
                "name": name,
                "photo_url": picture,
                "auth_provider": "google",
            },
        )

    updated_fields = []
    if not profile.google_sub:
        profile.google_sub = google_sub
        updated_fields.append("google_sub")
    if profile.auth_provider != "google":
        profile.auth_provider = "google"
        updated_fields.append("auth_provider")
    # Update foto dari Google selama user belum mengunggah foto kustom (data:image/...)
    if picture and not (profile.photo_url or "").startswith("data:image/"):
        if profile.photo_url != picture:
            profile.photo_url = picture
            updated_fields.append("photo_url")
    if updated_fields:
        profile.save(update_fields=updated_fields + ["updated_at"])

    django_login(request, user, backend="django.contrib.auth.backends.ModelBackend")

    return JsonResponse(
        {
            "ok": True,
            "user": _serialize_student_profile(profile),
            "needsOnboarding": not profile.onboarding_completed,
            "savedIds": profile.saved_ids if isinstance(profile.saved_ids, list) else ["opp-1"],
        },
        status=200,
    )


@csrf_exempt
@require_http_methods(["POST"])
def auth_logout(request):
    django_logout(request)
    return JsonResponse({"ok": True}, status=200)


@csrf_exempt
@require_http_methods(["POST"])
def user_sync(request):
    data, err = _parse_json_body(request)
    if err:
        return JsonResponse({"ok": False, "error": err}, status=400)

    user_payload = data.get("user")
    if not isinstance(user_payload, dict) or not _s(user_payload.get("email")) or not _s(user_payload.get("name")):
        return JsonResponse({"ok": False, "error": "Data profil user tidak valid."}, status=400)

    email = _s(user_payload.get("email")).lower()
    if request.user.is_authenticated:
        user = request.user
    else:
        user = User.objects.filter(email__iexact=email).first()
        if not user:
            username = email[:150]
            if User.objects.filter(username=username).exists():
                username = f"u_{abs(hash(email))}"
            user = User.objects.create_user(username=username, email=email, password=None)

    profile = _get_or_create_profile_for_user(
        user,
        defaults={
            "name": _s(user_payload.get("name"))[:150],
            "auth_provider": _s(user_payload.get("authProvider")) or "demo",
        },
    )

    profile.name = _s(user_payload.get("name"))[:150] or profile.name
    profile.univ = _s(user_payload.get("univ"))[:150] or profile.univ
    profile.major = _s(user_payload.get("major"))[:150] or profile.major
    profile.batch = _s(user_payload.get("batch"))[:20] or profile.batch

    if "photoUrl" in user_payload:
        safe_photo = _safe_photo_url(user_payload.get("photoUrl"))
        if safe_photo or user_payload.get("photoUrl") == "":
            profile.photo_url = safe_photo

    if isinstance(user_payload.get("interests"), list):
        profile.interests = [str(x).strip() for x in user_payload["interests"] if str(x).strip()]
    if isinstance(user_payload.get("skills"), list):
        profile.skills = [str(x).strip() for x in user_payload["skills"] if str(x).strip()]
    if isinstance(user_payload.get("achievements"), list):
        profile.achievements = user_payload["achievements"]
    if isinstance(data.get("savedIds"), list):
        profile.saved_ids = [str(x).strip() for x in data["savedIds"] if str(x).strip()]

    if profile.univ and profile.major:
        profile.onboarding_completed = True

    profile.save()
    return JsonResponse({"ok": True, "user": _serialize_student_profile(profile)}, status=200)


def _s(value):
    return value.strip() if isinstance(value, str) else ""


def _get_actor_email(request):
    if getattr(request, "user", None) and request.user.is_authenticated and request.user.email:
        return request.user.email.strip().lower()
    return request.headers.get("X-User-Email", "").strip().lower()


def _is_admin_actor(request):
    user = getattr(request, "user", None)
    return bool(user and user.is_authenticated and (user.is_staff or user.is_superuser))


def _can_manage_opportunity(request, opp: Opportunity) -> bool:
    if _is_admin_actor(request):
        return True

    actor_email = _get_actor_email(request)
    user = getattr(request, "user", None)

    if user and user.is_authenticated and opp.created_by_id == user.id:
        return True
    if actor_email and opp.created_by_email and opp.created_by_email.strip().lower() == actor_email:
        return True
    return False


def _serialize_opportunity(opp: Opportunity) -> dict:
    expired = opp.is_expired
    effective_status = "expired" if (expired and opp.status == "published") else opp.status
    return {
        "id": opp.id,
        "title": opp.title,
        "category": opp.category,
        "organizer": opp.organizer,
        "summary": opp.summary,
        "description": opp.description,
        "format": opp.format,
        "benefits": opp.benefits,
        "deadline": opp.deadline.isoformat() if opp.deadline else None,
        "is_expired": expired,
        "is_active": (not expired) and opp.status in ("published", "open"),
        "status": opp.status,
        "effective_status": effective_status,
        "created_by_email": opp.created_by_email,
        "created_at": opp.created_at.isoformat() if opp.created_at else None,
        "updated_at": opp.updated_at.isoformat() if opp.updated_at else None,
    }


def _parse_json_body(request):
    if not request.body:
        return {}, None
    try:
        data = json.loads(request.body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        return None, "Format JSON pada body request tidak valid."
    if not isinstance(data, dict):
        return None, "Body request harus berupa JSON object."
    return data, None


def _parse_deadline(raw):
    try:
        parsed = parse_datetime(str(raw))
    except ValueError:
        parsed = None
    if not parsed:
        return None, "Format 'deadline' harus ISO datetime yang valid."
    if timezone.is_naive(parsed):
        parsed = timezone.make_aware(parsed, timezone.get_current_timezone())
    return parsed, None


def _close_expired():
    Opportunity.objects.filter(
        status="published", deadline__isnull=False, deadline__lt=timezone.now()
    ).update(status="closed")


@csrf_exempt
@require_http_methods(["GET", "POST"])
def opportunities_collection(request):
    if request.method == "GET":
        _close_expired()  # otomatis tandai lomba yang tenggatnya sudah lewat
        qs = Opportunity.objects.all().order_by("-created_at")

        category = request.GET.get("category", "").strip()
        status_param = request.GET.get("status", "").strip()
        q = request.GET.get("q", "").strip()
        active_param = request.GET.get("active", "").strip().lower()

        if category and category.lower() != "all":
            qs = qs.filter(category__iexact=category)
        if status_param and status_param.lower() != "all":
            qs = qs.filter(status__iexact=status_param)
        if q:
            qs = qs.filter(
                Q(title__icontains=q)
                | Q(organizer__icontains=q)
                | Q(summary__icontains=q)
                | Q(description__icontains=q)
            )
        if active_param in ("true", "1", "yes"):
            qs = qs.filter(status="published").filter(
                Q(deadline__isnull=True) | Q(deadline__gte=timezone.now())
            )

        items = [_serialize_opportunity(opp) for opp in qs]
        return JsonResponse({"count": len(items), "results": items}, status=200)

    # POST /api/opportunities
    data, err = _parse_json_body(request)
    if err:
        return JsonResponse({"error": err}, status=400)

    title = _s(data.get("title"))
    if not title:
        return JsonResponse({"error": "Field 'title' wajib diisi."}, status=400)
    if len(title) > 200:
        return JsonResponse({"error": "Field 'title' maksimal 200 karakter."}, status=400)

    status = _s(data.get("status")) or "published"
    if status not in VALID_STATUSES:
        return JsonResponse({"error": "Nilai 'status' tidak valid."}, status=400)

    deadline_val = None
    if data.get("deadline"):
        deadline_val, err = _parse_deadline(data["deadline"])
        if err:
            return JsonResponse({"error": err}, status=400)
        
    benefits = data.get("benefits", [])
    if not isinstance(benefits, list) or not all(isinstance(b, str) for b in benefits):
        return JsonResponse({"error": "Field 'benefits' harus berupa daftar teks."}, status=400)
    benefits = [b.strip() for b in benefits if b.strip()]
    actor_email = _get_actor_email(request) or _s(data.get("created_by_email")).lower()
    user = request.user if (getattr(request, "user", None) and request.user.is_authenticated) else None

    opp = Opportunity.objects.create(
        title=title,
        category=_s(data.get("category")) or "competition",
        organizer=_s(data.get("organizer")),
        summary=_s(data.get("summary")),
        description=_s(data.get("description")),
        format=_s(data.get("format"))[:100],
        benefits=benefits,
        deadline=deadline_val,
        status=status,
        created_by=user,
        created_by_email=actor_email,
    )
    return JsonResponse(_serialize_opportunity(opp), status=201)


@csrf_exempt
@require_http_methods(["GET", "PATCH", "DELETE"])
def opportunity_detail(request, opp_id: int):
    try:
        opp = Opportunity.objects.get(pk=opp_id)
    except Opportunity.DoesNotExist:
        return JsonResponse({"error": "Opportunity tidak ditemukan."}, status=404)

    if request.method == "GET":
        if opp.deadline and opp.deadline < timezone.now() and opp.status == "published":
            opp.status = "closed"
            opp.save(update_fields=["status", "updated_at"])
        return JsonResponse(_serialize_opportunity(opp), status=200)

    if not _can_manage_opportunity(request, opp):
        return JsonResponse(
            {"error": "Hanya pembuat info atau admin yang diizinkan mengubah/menghapus peluang ini."},
            status=403,
        )

    if request.method == "DELETE":
        opp.delete()
        return JsonResponse({"message": f"Opportunity #{opp_id} berhasil dihapus."}, status=200)

    # PATCH /api/opportunities/<id>
    data, err = _parse_json_body(request)
    if err:
        return JsonResponse({"error": err}, status=400)

    updates = {}
    for field in ["title", "category", "organizer", "summary", "description", "status", "format"]:
        if field not in data:
            continue
        if not isinstance(data[field], str):
            return JsonResponse({"error": f"Field '{field}' harus berupa teks."}, status=400)
        val = data[field].strip()
        if field == "title" and (not val or len(val) > 200):
            return JsonResponse({"error": "Field 'title' wajib diisi dan maksimal 200 karakter."}, status=400)
        if field == "status" and val not in VALID_STATUSES:
            return JsonResponse({"error": "Nilai 'status' tidak valid."}, status=400)
        updates[field] = val

    if "benefits" in data:
        b = data["benefits"]
        if not isinstance(b, list) or not all(isinstance(x, str) for x in b):
            return JsonResponse({"error": "Field 'benefits' harus berupa daftar teks."}, status=400)
        updates["benefits"] = [x.strip() for x in b if x.strip()]

    if "deadline" in data:
        if data["deadline"] in (None, ""):
            updates["deadline"] = None
        else:
            parsed, err = _parse_deadline(data["deadline"])
            if err:
                return JsonResponse({"error": err}, status=400)
            updates["deadline"] = parsed

    if updates:
        for field, val in updates.items():
            setattr(opp, field, val)
        opp.save()

    return JsonResponse(_serialize_opportunity(opp), status=200)

def _serialize_user_mini(u) -> dict:
    profile = StudentProfile.objects.filter(user=u).first()
    return {
        "id": u.id,
        "email": u.email,
        "name": (profile.name if profile and profile.name else (u.get_full_name() or u.username)),
        "univ": profile.univ if profile else "",
        "major": profile.major if profile else "",
        "batch": profile.batch if profile else "",
        "photoUrl": profile.photo_url if profile else "",
    }


@require_http_methods(["GET"])
def api_friends(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Login dulu untuk melihat teman."}, status=401)

    accepted = (
        Friendship.objects.filter(status=Friendship.Status.ACCEPTED)
        .filter(Q(from_user=request.user) | Q(to_user=request.user))
        .select_related("from_user", "to_user")
    )

    friends = []
    for item in accepted:
        other = item.to_user if item.from_user_id == request.user.id else item.from_user
        friends.append(_serialize_user_mini(other))

    incoming = Friendship.objects.filter(
        to_user=request.user,
        status=Friendship.Status.PENDING,
    ).select_related("from_user")

    pending_requests = [
        {
            "request_id": req.id,
            "from_user": _serialize_user_mini(req.from_user),
        }
        for req in incoming
    ]

    return JsonResponse({
        "friends": friends,
        "pending_requests": pending_requests,
    }, status=200)


@csrf_exempt
@require_http_methods(["POST"])
def api_friend_request(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Harus punya akun dan login dulu."}, status=401)

    data, err = _parse_json_body(request)
    if err:
        return JsonResponse({"error": err}, status=400)

    target_id = data.get("user_id")
    target_email = _s(data.get("email")).lower()
    target_username = _s(data.get("username"))

    target_user = None
    if target_id:
        target_user = User.objects.filter(id=target_id).first()
    elif target_email:
        target_user = User.objects.filter(email__iexact=target_email).first()
    elif target_username:
        target_user = User.objects.filter(username__iexact=target_username).first()
    else:
        return JsonResponse({"error": "Pilih user target (user_id / email / username)."}, status=400)

    if not target_user:
        return JsonResponse({"error": "Akun tujuan tidak ditemukan di database."}, status=404)

    if target_user.id == request.user.id:
        return JsonResponse({"error": "Tidak bisa add diri sendiri."}, status=400)

    reverse_pending = Friendship.objects.filter(
        from_user=target_user,
        to_user=request.user,
        status=Friendship.Status.PENDING,
    ).first()
    if reverse_pending:
        reverse_pending.status = Friendship.Status.ACCEPTED
        reverse_pending.save(update_fields=["status", "updated_at"])
        return JsonResponse({
            "status": "accepted",
            "friend": _serialize_user_mini(target_user),
        }, status=200)

    friendship, created = Friendship.objects.get_or_create(
        from_user=request.user,
        to_user=target_user,
        defaults={"status": Friendship.Status.PENDING},
    )

    return JsonResponse({
        "request_id": friendship.id,
        "status": friendship.status,
        "created": created,
        "target": _serialize_user_mini(target_user),
    }, status=201 if created else 200)


@csrf_exempt
@require_http_methods(["POST"])
def api_friend_accept(request, request_id: int):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Harus login dulu."}, status=401)

    friendship = get_object_or_404(Friendship, id=request_id, to_user=request.user)
    friendship.status = Friendship.Status.ACCEPTED
    friendship.save(update_fields=["status", "updated_at"])

    return JsonResponse({
        "status": "accepted",
        "friend": _serialize_user_mini(friendship.from_user),
    }, status=200)