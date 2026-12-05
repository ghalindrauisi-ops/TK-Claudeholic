from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .models import Notification
from .views import _get_actor_email, _parse_json_body, _s


def notify(recipient_email, notif_type, title, body=""):
    """Buat notifikasi. Dipanggil dari view lain; aman kalau email kosong."""
    email = _s(recipient_email).lower()
    if not email:
        return None
    return Notification.objects.create(
        recipient_email=email,
        notif_type=notif_type,
        title=title[:150],
        body=body,
    )


def _serialize_notification(n):
    return {
        "id": n.id,
        "type": n.notif_type,
        "title": n.title,
        "body": n.body,
        "is_read": n.is_read,
        "created_at": n.created_at.isoformat() if n.created_at else None,
    }


def _int_param(request, name, default, low, high):
    try:
        value = int(request.GET.get(name, ""))
    except ValueError:
        return default
    return max(low, min(high, value))


@require_http_methods(["GET"])
def notifications_list(request):
    actor = _get_actor_email(request)
    if not actor:
        return JsonResponse({"error": "Kamu harus login."}, status=401)

    qs = Notification.objects.filter(recipient_email=actor)
    unread_count = qs.filter(is_read=False).count()
    if request.GET.get("unread", "").strip().lower() in ("true", "1", "yes"):
        qs = qs.filter(is_read=False)

    limit = _int_param(request, "limit", 20, 1, 100)
    offset = _int_param(request, "offset", 0, 0, 10**9)
    total = qs.count()
    items = [_serialize_notification(n) for n in qs.order_by("-created_at", "-id")[offset:offset + limit]]
    return JsonResponse(
        {"count": total, "unread_count": unread_count, "limit": limit, "offset": offset, "results": items},
        status=200,
    )


@csrf_exempt
@require_http_methods(["POST"])
def notifications_read(request):
    actor = _get_actor_email(request)
    if not actor:
        return JsonResponse({"error": "Kamu harus login."}, status=401)

    data, err = _parse_json_body(request)
    if err:
        return JsonResponse({"error": err}, status=400)

    qs = Notification.objects.filter(recipient_email=actor, is_read=False)
    if data.get("all") is True:
        updated = qs.update(is_read=True)
    elif "ids" in data:
        ids = data["ids"]
        if (
            not isinstance(ids, list)
            or not ids
            or not all(isinstance(i, int) and not isinstance(i, bool) for i in ids)
        ):
            return JsonResponse({"error": "Field 'ids' harus berupa daftar angka yang tidak kosong."}, status=400)
        updated = qs.filter(pk__in=ids).update(is_read=True)
    else:
        return JsonResponse({"error": "Kirim 'ids' (daftar id) atau 'all': true."}, status=400)

    unread_count = Notification.objects.filter(recipient_email=actor, is_read=False).count()
    return JsonResponse({"updated": updated, "unread_count": unread_count}, status=200)