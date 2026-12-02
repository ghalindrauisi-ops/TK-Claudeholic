import json

from django.db.models import Q
from django.http import JsonResponse
from django.shortcuts import render
from django.utils import timezone
from django.utils.dateparse import parse_datetime
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .models import Opportunity

VALID_STATUSES = {value for value, _ in Opportunity.STATUS_CHOICES}


def home(request):
    return render(request, "index.html")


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