import json
import re
from urllib.parse import urlparse

from django.conf import settings
from django.contrib.auth import get_user_model, logout as django_logout
from django.db.models import Q
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.shortcuts import render
from django.utils import timezone
from django.utils.dateparse import parse_datetime
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .models import Friendship, Notification, Opportunity, StudentProfile

User = get_user_model()
VALID_STATUSES = {value for value, _ in Opportunity.STATUS_CHOICES}


def home(request):
    return render(request, "index.html")


def claudeholic(request):
    return render(request, "ClaudeHolic.html")


VALID_AVATAR_ACCENTS = {"indigo", "violet", "sky", "emerald", "rose"}
VALID_AVATAR_FRAMES = {"circle", "rounded"}


def _safe_photo_url(raw):
    val = _s(raw)
    if (
        val.startswith("data:image/")
        or val.startswith("https://")
        or val.startswith("http://")
        or val.startswith("/media/")
    ):
        return val
    return ""


def _sanitize_avatar_accent(raw) -> str:
    val = _s(raw).lower()
    return val if val in VALID_AVATAR_ACCENTS else "indigo"


def _sanitize_avatar_frame(raw) -> str:
    val = _s(raw).lower()
    return "rounded" if val == "rounded" else "circle"


def _sanitize_external_url(raw) -> str:
    val = _s(raw)[:500]
    if not val:
        return ""
    candidate = val if re.match(r"^[a-zA-Z][a-zA-Z\d+\-.]*:", val) else f"https://{val}"
    try:
        parsed = urlparse(candidate)
    except ValueError:
        return ""
    if parsed.scheme in ("http", "https") and parsed.netloc:
        return candidate
    return ""


def _sanitize_profile_links(raw_links, fallback_obj=None) -> dict:
    src = raw_links if isinstance(raw_links, dict) else {}
    fb = fallback_obj if isinstance(fallback_obj, dict) else {}
    return {
        "linkedin": _sanitize_external_url(src.get("linkedin") or fb.get("linkedin") or ""),
        "github": _sanitize_external_url(src.get("github") or fb.get("github") or ""),
        "portfolio": _sanitize_external_url(src.get("portfolio") or fb.get("portfolio") or ""),
    }


def _serialize_student_profile(profile: StudentProfile) -> dict:
    return {
        "id": profile.user_id,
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
        "interests": profile.interests if isinstance(profile.interests, list) and profile.interests else ["Lomba & Kompetisi"],
        "skills": profile.skills if isinstance(profile.skills, list) and profile.skills else ["Kolaborasi Tim"],
        "achievements": profile.achievements if isinstance(profile.achievements, list) else [],
        "savedIds": profile.saved_ids if isinstance(profile.saved_ids, list) else ["opp-1"],
        "onboardingCompleted": bool(profile.onboarding_completed),
        "authProvider": profile.auth_provider or "sso_ui",
        "verified": profile.auth_provider == "sso_ui",
    }


ADMIN_ONLY_PROFILE_Q = (Q(user__is_superuser=True) | Q(user__is_staff=True)) & (
    ~Q(user__email__iendswith="@ui.ac.id") | ~Q(auth_provider="sso_ui")
)


def _is_admin_only_user(user) -> bool:
    """
    True untuk akun admin/superuser Django murni (dibuat via createsuperuser)
    yang bukan akun mahasiswa SSO UI (@ui.ac.id), sehingga sesi /admin/ tidak
    otomatis masuk sebagai mahasiswa di web utama, Cari Teman, atau Smart Match.
    """
    if not user or not getattr(user, "is_authenticated", False):
        return False
    if not (user.is_staff or user.is_superuser):
        return False
    email = (user.email or "").strip().lower()
    if not email.endswith("@ui.ac.id"):
        return True
    profile = StudentProfile.objects.filter(user=user).only("auth_provider").first()
    return not (profile and profile.auth_provider == "sso_ui")


def _get_or_create_profile_for_user(user, defaults=None) -> StudentProfile:
    defaults = defaults or {}
    default_provider = "admin" if (user.is_staff or user.is_superuser) else "sso_ui"
    profile, _ = StudentProfile.objects.get_or_create(
        user=user,
        defaults={
            "name": defaults.get("name") or user.get_full_name() or (user.email.split("@")[0] if user.email else user.username),
            "univ": defaults.get("univ", "Universitas Indonesia"),
            "major": defaults.get("major", ""),
            "batch": defaults.get("batch", "2024"),
            "photo_url": defaults.get("photo_url", ""),
            "interests": defaults.get("interests", ["Lomba & Kompetisi"]),
            "skills": defaults.get("skills", ["Kolaborasi Tim"]),
            "achievements": defaults.get("achievements", []),
            "saved_ids": defaults.get("saved_ids", ["opp-1"]),
            "onboarding_completed": defaults.get("onboarding_completed", False),
            "auth_provider": defaults.get("auth_provider", default_provider),
        },
    )
    return profile


@require_http_methods(["GET"])
def auth_config(request):
    return JsonResponse(
        {
            "authMode": "sso_ui",
            "ssoUiEnabled": True,
            "ssoLoginUrl": "/api/auth/sso/login",
            "ssoLogoutUrl": "/api/auth/sso/logout",
            "realtimeWs": False,
        },
        status=200,
    )


@require_http_methods(["GET"])
def auth_me(request):
    if not request.user.is_authenticated or _is_admin_only_user(request.user):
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
def auth_logout(request):
    django_logout(request)
    return JsonResponse({"ok": True}, status=200)


@csrf_exempt
@require_http_methods(["POST"])
def user_sync(request):
    if not request.user.is_authenticated:
        return JsonResponse({"ok": False, "error": "Harus login terlebih dahulu untuk menyinkronkan profil."}, status=401)
    if _is_admin_only_user(request.user):
        return JsonResponse({"ok": False, "error": "Akun admin/superuser tidak digunakan sebagai profil mahasiswa."}, status=403)

    data, err = _parse_json_body(request)
    if err:
        return JsonResponse({"ok": False, "error": err}, status=400)

    user_payload = data.get("user")
    if not isinstance(user_payload, dict) or not _s(user_payload.get("name")):
        return JsonResponse({"ok": False, "error": "Data profil user tidak valid."}, status=400)

    user = request.user
    profile = _get_or_create_profile_for_user(
        user,
        defaults={
            "name": _s(user_payload.get("name"))[:150],
            "auth_provider": _s(user_payload.get("authProvider")) or "email",
        },
    )

    profile.name = _s(user_payload.get("name"))[:150] or profile.name
    profile.univ = _s(user_payload.get("univ"))[:150] or profile.univ
    profile.major = _s(user_payload.get("major"))[:150] or profile.major
    profile.batch = _s(user_payload.get("batch"))[:20] or profile.batch

    if "bio" in user_payload and isinstance(user_payload.get("bio"), str):
        profile.bio = user_payload["bio"].strip()[:400]

    if "photoUrl" in user_payload:
        safe_photo = _safe_photo_url(user_payload.get("photoUrl"))
        if safe_photo or user_payload.get("photoUrl") == "":
            profile.photo_url = safe_photo

    if "photoOriginalUrl" in user_payload:
        safe_orig = _safe_photo_url(user_payload.get("photoOriginalUrl"))
        if safe_orig or user_payload.get("photoOriginalUrl") == "":
            profile.photo_original_url = safe_orig

    if "avatarAccent" in user_payload:
        profile.avatar_accent = _sanitize_avatar_accent(user_payload.get("avatarAccent"))

    if "avatarFrame" in user_payload:
        profile.avatar_frame = _sanitize_avatar_frame(user_payload.get("avatarFrame"))

    if "links" in user_payload or any(k in user_payload for k in ("linkedin", "github", "portfolio")):
        profile.links = _sanitize_profile_links(user_payload.get("links"), fallback_obj=user_payload)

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
    """Hanya ambil identitas dari Django session user yang benar-benar terautentikasi."""
    if getattr(request, "user", None) and request.user.is_authenticated and request.user.email:
        return request.user.email.strip().lower()
    return ""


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


def _safe_registration_url(raw):
    val = _s(raw)[:500]
    if not val:
        return ""
    if val.startswith("https://") or val.startswith("http://"):
        return val
    return None


def _initials_from_name(name: str) -> str:
    parts = [p for p in (name or "").strip().split() if p]
    if not parts:
        return "MH"
    return "".join(p[0].upper() for p in parts[:2])


def _build_opp_room_openers(opp: Opportunity, profile_map: dict | None = None) -> list:
    open_rooms = list(opp.rooms.filter(status="open").order_by("-created_at")[:12])
    if not open_rooms:
        return []
    emails = [r.leader_email.strip().lower() for r in open_rooms if r.leader_email]
    if profile_map is None:
        profile_map = {}
        if emails:
            for prof in StudentProfile.objects.select_related("user").filter(user__email__in=emails):
                profile_map[prof.user.email.strip().lower()] = prof

    palette = ("#4f46e5", "#7c3aed", "#0ea5e9", "#10b981", "#f59e0b")
    openers = []
    seen = set()
    for idx, room in enumerate(open_rooms):
        email = (room.leader_email or "").strip().lower()
        key = email or f"room-{room.id}"
        if key in seen:
            continue
        seen.add(key)
        prof = profile_map.get(email)
        name = (
            prof.name
            if prof and prof.name
            else (email.split("@")[0].replace(".", " ").title() if email else "Ketua Tim")
        )
        univ = prof.univ if prof and prof.univ else "Universitas Indonesia"
        photo_url = prof.photo_url if prof and prof.photo_url else ""
        first_role = room.needed_roles[0] if isinstance(room.needed_roles, list) and room.needed_roles else room.title
        openers.append(
            {
                "roomId": str(room.id),
                "name": name,
                "email": email,
                "univ": univ,
                "role": first_role,
                "initials": _initials_from_name(name),
                "photoUrl": photo_url,
                "color": palette[idx % len(palette)],
            }
        )
    return openers


VALID_ATTENDANCE_MODES = {"online", "offline", "hybrid"}
VALID_FEE_TYPES = {"gratis", "berbayar"}


def _infer_attendance_mode(raw_mode="", raw_format="") -> str:
    mode = _s(raw_mode).lower()
    if mode in VALID_ATTENDANCE_MODES:
        return mode
    fmt = _s(raw_format).lower()
    if "hybrid" in fmt or "hibrid" in fmt:
        return "hybrid"
    if "offline" in fmt or "luring" in fmt:
        return "offline"
    if "online" in fmt or "daring" in fmt:
        return "online"
    return ""


def _infer_fee_type(raw_fee="", raw_format="") -> str:
    fee = _s(raw_fee).lower()
    if fee in VALID_FEE_TYPES:
        return fee
    if fee in ("free", "tidak berbayar"):
        return "gratis"
    if fee in ("paid", "bayar"):
        return "berbayar"
    fmt = _s(raw_format).lower()
    if "berbayar" in fmt or "paid" in fmt or "bayar" in fmt:
        return "berbayar"
    if "gratis" in fmt or "free" in fmt:
        return "gratis"
    return ""


def _compose_format_label(mode: str, fee: str, raw_format: str = "") -> str:
    mode_labels = {"online": "Online", "offline": "Offline", "hybrid": "Hybrid"}
    fee_labels = {"gratis": "Gratis", "berbayar": "Berbayar"}
    parts = []
    if mode in mode_labels:
        parts.append(mode_labels[mode])
    if fee in fee_labels:
        parts.append(fee_labels[fee])
    if parts:
        return " • ".join(parts)
    return _s(raw_format)[:100]


def _is_competitive_category(category: str) -> bool:
    cat = _s(category).lower()
    return cat in ("lomba & kompetisi", "competition", "lomba", "kompetisi")


def _compute_saved_counts_map() -> dict:
    """Hitung jumlah user berbeda yang menyimpan (save) tiap opportunity ID."""
    counts = {}
    for saved_ids in StudentProfile.objects.exclude(ADMIN_ONLY_PROFILE_Q).values_list("saved_ids", flat=True):
        if not isinstance(saved_ids, list):
            continue
        for oid in {str(x).strip() for x in saved_ids if x is not None and str(x).strip()}:
            counts[oid] = counts.get(oid, 0) + 1
    return counts


def _serialize_opportunity(opp: Opportunity, profile_map: dict | None = None, saved_counts: dict | None = None) -> dict:
    expired = opp.is_expired
    effective_status = "expired" if (expired and opp.status == "published") else opp.status
    reg_url = (opp.registration_url or "").strip()
    mode = _infer_attendance_mode(opp.attendance_mode, opp.format)
    fee = _infer_fee_type(opp.fee_type, opp.format)
    fmt_label = _compose_format_label(mode, fee, opp.format) or (opp.format or "")
    views_count = len(opp.viewed_by) if isinstance(opp.viewed_by, list) else 0
    if saved_counts is None:
        saved_counts = _compute_saved_counts_map()
    interested_count = int(saved_counts.get(str(opp.id), 0))
    is_competitive = _is_competitive_category(opp.category)
    return {
        "id": opp.id,
        "title": opp.title,
        "category": opp.category,
        "organizer": opp.organizer,
        "summary": opp.summary,
        "description": opp.description,
        "format": fmt_label,
        "attendance_mode": mode,
        "attendanceMode": mode,
        "fee_type": fee,
        "feeType": fee,
        "benefits": opp.benefits,
        "registration_url": reg_url,
        "registrationUrl": reg_url,
        "views_count": views_count,
        "viewsCount": views_count,
        "interested_count": interested_count,
        "interestedCount": interested_count,
        "is_competitive": is_competitive,
        "isCompetitive": is_competitive,
        "roomOpeners": _build_opp_room_openers(opp, profile_map=profile_map) if is_competitive else [],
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
        mode_param = request.GET.get("mode", "").strip().lower()
        fee_param = request.GET.get("fee", "").strip().lower()
        sort_param = request.GET.get("sort", "latest").strip().lower()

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

        saved_counts = _compute_saved_counts_map()
        items = [_serialize_opportunity(opp, saved_counts=saved_counts) for opp in qs]

        if mode_param in VALID_ATTENDANCE_MODES:
            items = [it for it in items if it.get("attendance_mode") == mode_param]
        if fee_param in VALID_FEE_TYPES:
            items = [it for it in items if it.get("fee_type") == fee_param]

        if sort_param == "popular":
            items.sort(
                key=lambda it: (
                    -(it.get("views_count") or 0),
                    -(it.get("interested_count") or 0),
                    -(it.get("id") or 0),
                )
            )
        elif sort_param == "deadline":
            items.sort(key=lambda it: (it.get("deadline") is None, it.get("deadline") or "9999"))

        return JsonResponse({"count": len(items), "results": items}, status=200)

    # POST /api/opportunities
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Kamu harus login untuk mempublikasikan peluang baru."}, status=401)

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

    raw_reg_url = data.get("registration_url") if "registration_url" in data else data.get("registrationUrl", "")
    reg_url = _safe_registration_url(raw_reg_url)
    if reg_url is None:
        return JsonResponse({"error": "Link pendaftaran harus berupa URL http:// atau https:// yang valid."}, status=400)

    raw_format = _s(data.get("format"))[:100]
    raw_mode = data.get("attendance_mode") if "attendance_mode" in data else data.get("attendanceMode", "")
    raw_fee = data.get("fee_type") if "fee_type" in data else data.get("feeType", "")
    attendance_mode = _infer_attendance_mode(raw_mode, raw_format)
    fee_type = _infer_fee_type(raw_fee, raw_format)
    format_label = _compose_format_label(attendance_mode, fee_type, raw_format)

    actor_email = _get_actor_email(request)
    user = request.user

    opp = Opportunity.objects.create(
        title=title,
        category=_s(data.get("category")) or "competition",
        organizer=_s(data.get("organizer")),
        summary=_s(data.get("summary")),
        description=_s(data.get("description")),
        format=format_label,
        attendance_mode=attendance_mode,
        fee_type=fee_type,
        benefits=benefits,
        registration_url=reg_url,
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

    if "registration_url" in data or "registrationUrl" in data:
        raw_reg = data.get("registration_url") if "registration_url" in data else data.get("registrationUrl")
        if raw_reg is None:
            raw_reg = ""
        if not isinstance(raw_reg, str):
            return JsonResponse({"error": "Field 'registration_url' harus berupa teks URL."}, status=400)
        reg_url = _safe_registration_url(raw_reg)
        if reg_url is None:
            return JsonResponse({"error": "Link pendaftaran harus berupa URL http:// atau https:// yang valid."}, status=400)
        updates["registration_url"] = reg_url

    if "attendance_mode" in data or "attendanceMode" in data or "fee_type" in data or "feeType" in data or "format" in data:
        next_format = updates.get("format", opp.format)
        raw_mode = data.get("attendance_mode") if "attendance_mode" in data else data.get("attendanceMode")
        raw_fee = data.get("fee_type") if "fee_type" in data else data.get("feeType")
        next_mode = (
            _infer_attendance_mode(raw_mode, next_format)
            if raw_mode is not None
            else _infer_attendance_mode(opp.attendance_mode, next_format)
        )
        next_fee = (
            _infer_fee_type(raw_fee, next_format)
            if raw_fee is not None
            else _infer_fee_type(opp.fee_type, next_format)
        )
        updates["attendance_mode"] = next_mode
        updates["fee_type"] = next_fee
        updates["format"] = _compose_format_label(next_mode, next_fee, next_format)

    if "deadline" in data:
        if data["deadline"] in (None, ""):
            updates["deadline"] = None
        else:
            parsed, err = _parse_deadline(data["deadline"])
            if err:
                return JsonResponse({"error": err}, status=400)
            updates["deadline"] = parsed
            # Jika tenggat diperpanjang ke masa depan dan status belum diubah manual, buka kembali opportunity yang sempat auto-closed
            if "status" not in updates and opp.status == "closed" and parsed > timezone.now():
                updates["status"] = "published"

    if updates:
        for field, val in updates.items():
            setattr(opp, field, val)
        opp.save()

    return JsonResponse(_serialize_opportunity(opp), status=200)


@csrf_exempt
@require_http_methods(["POST"])
def opportunity_track_view(request, opp_id: int):
    """
    POST /api/opportunities/<opp_id>/view
    Catat klik/kunjungan unik per user (email untuk user login, session_key untuk guest)
    agar pengurutan 'Terpopuler (Most Popular)' menghitung jumlah user berbeda.
    """
    opp = Opportunity.objects.filter(pk=opp_id).first()
    if not opp:
        return JsonResponse({"error": "Opportunity tidak ditemukan."}, status=404)

    actor = _get_actor_email(request)
    if actor:
        viewer_key = f"user:{actor}"
    else:
        if not request.session.session_key:
            request.session.create()
        viewer_key = f"guest:{request.session.session_key}"

    viewers = list(opp.viewed_by) if isinstance(opp.viewed_by, list) else []
    is_new_view = viewer_key not in viewers
    if is_new_view:
        viewers.append(viewer_key)
        opp.viewed_by = viewers
        opp.save(update_fields=["viewed_by"])

    count = len(viewers)
    return JsonResponse(
        {
            "ok": True,
            "isNewView": is_new_view,
            "views_count": count,
            "viewsCount": count,
        },
        status=200,
    )

def _serialize_user_mini(u) -> dict:
    profile = StudentProfile.objects.filter(user=u).first()
    return {
        "id": u.id,
        "email": u.email,
        "name": (profile.name if profile and profile.name else (u.get_full_name() or u.username)),
        "univ": profile.univ if profile and profile.univ else "Universitas Indonesia",
        "major": profile.major if profile and profile.major else "Mahasiswa",
        "batch": profile.batch if profile and profile.batch else "2024",
        "bio": (profile.bio or "")[:400] if profile else "",
        "photoUrl": profile.photo_url if profile else "",
        "photoOriginalUrl": profile.photo_original_url if profile else "",
        "avatarAccent": _sanitize_avatar_accent(profile.avatar_accent) if profile else "indigo",
        "avatarFrame": _sanitize_avatar_frame(profile.avatar_frame) if profile else "circle",
        "links": _sanitize_profile_links(profile.links) if profile else {"linkedin": "", "github": "", "portfolio": ""},
        "interests": profile.interests if (profile and isinstance(profile.interests, list)) else [],
        "skills": profile.skills if (profile and isinstance(profile.skills, list)) else [],
        "achievements": profile.achievements if (profile and isinstance(profile.achievements, list)) else [],
        "authProvider": profile.auth_provider if profile else "sso_ui",
        "verified": bool(profile and profile.auth_provider == "sso_ui"),
    }


@require_http_methods(["GET"])
def api_friends(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Login dulu untuk melihat teman."}, status=401)
    if _is_admin_only_user(request.user):
        return JsonResponse({"error": "Akun admin/superuser tidak digunakan di fitur pertemanan mahasiswa."}, status=403)

    accepted = (
        Friendship.objects.filter(status=Friendship.Status.ACCEPTED)
        .filter(Q(from_user=request.user) | Q(to_user=request.user))
        .select_related("from_user", "to_user")
    )

    friends = []
    for item in accepted:
        other = item.to_user if item.from_user_id == request.user.id else item.from_user
        if _is_admin_only_user(other):
            continue
        friends.append(_serialize_user_mini(other))

    incoming = Friendship.objects.filter(
        to_user=request.user,
        status=Friendship.Status.PENDING,
    ).select_related("from_user")

    pending_requests = [
        {
            "request_id": req.id,
            "from_user": _serialize_user_mini(req.from_user),
            "created_at": req.created_at.isoformat() if req.created_at else None,
        }
        for req in incoming
        if not _is_admin_only_user(req.from_user)
    ]

    outgoing = Friendship.objects.filter(
        from_user=request.user,
        status=Friendship.Status.PENDING,
    ).select_related("to_user")

    sent_requests = [
        {
            "request_id": req.id,
            "to_user": _serialize_user_mini(req.to_user),
            "created_at": req.created_at.isoformat() if req.created_at else None,
        }
        for req in outgoing
        if not _is_admin_only_user(req.to_user)
    ]

    return JsonResponse({
        "friends": friends,
        "pending_requests": pending_requests,
        "sent_requests": sent_requests,
    }, status=200)


@csrf_exempt
@require_http_methods(["POST"])
def api_friend_request(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Harus punya akun dan login dulu."}, status=401)
    if _is_admin_only_user(request.user):
        return JsonResponse({"error": "Akun admin/superuser tidak dapat mengirim permintaan pertemanan mahasiswa."}, status=403)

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

    if not target_user or _is_admin_only_user(target_user):
        return JsonResponse({"error": "Akun tujuan tidak ditemukan di database."}, status=404)

    if target_user.id == request.user.id:
        return JsonResponse({"error": "Tidak bisa add diri sendiri."}, status=400)

    already_accepted = Friendship.objects.filter(
        status=Friendship.Status.ACCEPTED
    ).filter(
        Q(from_user=request.user, to_user=target_user)
        | Q(from_user=target_user, to_user=request.user)
    ).first()
    if already_accepted:
        return JsonResponse({
            "request_id": already_accepted.id,
            "status": "accepted",
            "created": False,
            "friend": _serialize_user_mini(target_user),
        }, status=200)

    sender_info = _serialize_user_mini(request.user)

    reverse_pending = Friendship.objects.filter(
        from_user=target_user,
        to_user=request.user,
        status=Friendship.Status.PENDING,
    ).first()
    if reverse_pending:
        reverse_pending.status = Friendship.Status.ACCEPTED
        reverse_pending.save(update_fields=["status", "updated_at"])
        if target_user.email:
            Notification.objects.create(
                recipient_email=target_user.email.strip().lower(),
                notif_type="request_accepted",
                title="Permintaan Pertemanan Diterima",
                body=f"{sender_info['name']} menerima permintaan pertemananmu.",
            )
        return JsonResponse({
            "request_id": reverse_pending.id,
            "status": "accepted",
            "friend": _serialize_user_mini(target_user),
        }, status=200)

    friendship, created = Friendship.objects.get_or_create(
        from_user=request.user,
        to_user=target_user,
        defaults={"status": Friendship.Status.PENDING},
    )

    resent = False
    if not created and friendship.status == Friendship.Status.REJECTED:
        friendship.status = Friendship.Status.PENDING
        friendship.save(update_fields=["status", "updated_at"])
        resent = True

    if (created or resent) and target_user.email:
        Notification.objects.create(
            recipient_email=target_user.email.strip().lower(),
            notif_type="friend_request",
            title="Permintaan Pertemanan Baru",
            body=f"{sender_info['name']} mengirimkan permintaan pertemanan.",
        )

    return JsonResponse({
        "request_id": friendship.id,
        "status": friendship.status,
        "created": created or resent,
        "target": _serialize_user_mini(target_user),
    }, status=201 if (created or resent) else 200)


@csrf_exempt
@require_http_methods(["POST"])
def api_friend_accept(request, request_id: int):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Harus login dulu."}, status=401)

    friendship = get_object_or_404(Friendship, id=request_id, to_user=request.user)
    if friendship.status != Friendship.Status.PENDING:
        return JsonResponse(
            {"error": f"Permintaan pertemanan sudah berstatus '{friendship.status}'."},
            status=409,
        )

    friendship.status = Friendship.Status.ACCEPTED
    friendship.save(update_fields=["status", "updated_at"])

    accepter_info = _serialize_user_mini(request.user)
    if friendship.from_user.email:
        Notification.objects.create(
            recipient_email=friendship.from_user.email.strip().lower(),
            notif_type="request_accepted",
            title="Permintaan Pertemanan Diterima",
            body=f"{accepter_info['name']} menerima permintaan pertemananmu.",
        )

    return JsonResponse({
        "request_id": friendship.id,
        "status": "accepted",
        "friend": _serialize_user_mini(friendship.from_user),
    }, status=200)


@csrf_exempt
@require_http_methods(["POST"])
def api_friend_reject(request, request_id: int):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Harus login dulu."}, status=401)

    friendship = get_object_or_404(Friendship, id=request_id, to_user=request.user)
    if friendship.status != Friendship.Status.PENDING:
        return JsonResponse(
            {"error": f"Permintaan pertemanan sudah berstatus '{friendship.status}'."},
            status=409,
        )

    friendship.status = Friendship.Status.REJECTED
    friendship.save(update_fields=["status", "updated_at"])

    rejecter_info = _serialize_user_mini(request.user)
    if friendship.from_user.email:
        Notification.objects.create(
            recipient_email=friendship.from_user.email.strip().lower(),
            notif_type="request_rejected",
            title="Permintaan Pertemanan Ditolak",
            body=f"{rejecter_info['name']} menolak permintaan pertemananmu.",
        )

    return JsonResponse({
        "request_id": friendship.id,
        "status": "rejected",
        "from_user": _serialize_user_mini(friendship.from_user),
    }, status=200)


@csrf_exempt
@require_http_methods(["POST", "DELETE"])
def api_friend_remove(request, user_id: int):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Harus login dulu."}, status=401)

    deleted_count, _ = Friendship.objects.filter(
        Q(from_user=request.user, to_user_id=user_id)
        | Q(from_user_id=user_id, to_user=request.user)
    ).delete()

    if deleted_count == 0:
        return JsonResponse({"error": "Relasi pertemanan tidak ditemukan."}, status=404)

    return JsonResponse({"ok": True, "removed_user_id": user_id}, status=200)


@csrf_exempt
@require_http_methods(["POST", "DELETE"])
def api_friend_remove_compat(request):
    """Kompatibilitas fallback POST /api/friends/remove berbasis email/friendKey."""
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Harus login dulu."}, status=401)
    data, err = _parse_json_body(request)
    if err:
        return JsonResponse({"error": err}, status=400)
    friend_key = _s(data.get("friendKey") or data.get("email")).lower()
    if not friend_key:
        return JsonResponse({"error": "Parameter 'friendKey' atau 'email' wajib diisi."}, status=400)
    target = User.objects.filter(email__iexact=friend_key).first()
    if not target:
        return JsonResponse({"error": "Relasi pertemanan tidak ditemukan."}, status=404)
    return api_friend_remove(request, target.id)