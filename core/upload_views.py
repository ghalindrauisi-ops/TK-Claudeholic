"""
Upload File Media (Avatar & Sertifikat) dengan validasi ekstensi, MIME, magic bytes,
dan batas ukuran maksimal (default 2 MB).
"""

import base64
import os
from pathlib import Path
import uuid

from django.conf import settings
from django.core.files.storage import FileSystemStorage
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .views import _get_or_create_profile_for_user, _is_admin_only_user, _s

AVATAR_EXT_TO_MIMES = {
    ".png": {"image/png"},
    ".jpg": {"image/jpeg", "image/jpg"},
    ".jpeg": {"image/jpeg", "image/jpg"},
    ".webp": {"image/webp"},
}

CERTIFICATE_EXT_TO_MIMES = {
    **AVATAR_EXT_TO_MIMES,
    ".pdf": {"application/pdf"},
}


def _detect_magic_format(header: bytes):
    """Deteksi format file asli dari magic bytes awal file."""
    if header.startswith(b"\x89PNG\r\n\x1a\n"):
        return ".png", "image/png"
    if header.startswith(b"\xff\xd8\xff"):
        return ".jpg", "image/jpeg"
    if len(header) >= 12 and header[:4] == b"RIFF" and header[8:12] == b"WEBP":
        return ".webp", "image/webp"
    if header.startswith(b"%PDF-"):
        return ".pdf", "application/pdf"
    return None, None


def _validate_upload(uploaded_file, allowed_ext_map: dict, allowed_label: str):
    """
    Validasi ukuran, ekstensi, content-type, dan magic bytes.
    Return: (normalized_ext, detected_mime, error_message)
    """
    if uploaded_file is None:
        return None, None, "File tidak ditemukan. Kirim file melalui form-data field 'file'."

    max_bytes = int(getattr(settings, "MAX_UPLOAD_SIZE_BYTES", 2 * 1024 * 1024))
    if uploaded_file.size <= 0:
        return None, None, "File kosong tidak diperbolehkan."
    if uploaded_file.size > max_bytes:
        max_mb = max_bytes / (1024 * 1024)
        return None, None, f"Ukuran file melebihi batas maksimal ({max_mb:.0f} MB)."

    ext = Path(uploaded_file.name or "").suffix.lower()
    if ext not in allowed_ext_map:
        return None, None, f"Format file tidak didukung. Gunakan: {allowed_label}."

    declared_mime = (uploaded_file.content_type or "").split(";")[0].strip().lower()
    if declared_mime and declared_mime != "application/octet-stream":
        if declared_mime not in allowed_ext_map[ext]:
            return None, None, f"Tipe MIME '{declared_mime}' tidak cocok dengan ekstensi '{ext}'."

    pos = uploaded_file.tell() if hasattr(uploaded_file, "tell") else 0
    header = uploaded_file.read(16)
    if hasattr(uploaded_file, "seek"):
        uploaded_file.seek(pos)

    magic_ext, magic_mime = _detect_magic_format(header)
    if not magic_ext:
        return None, None, f"Isi file tidak valid atau rusak. Pastikan file asli ({allowed_label})."

    # Pastikan magic bytes cocok dengan kelompok ekstensi yang diizinkan
    canonical_ext = ".jpg" if ext == ".jpeg" else ext
    if magic_ext != canonical_ext or magic_ext not in allowed_ext_map:
        return None, None, f"Isi file tidak sesuai dengan ekstensi '{ext}'."

    return canonical_ext, magic_mime, None


def _encode_as_data_url(uploaded_file, mime: str) -> str:
    """Encode file upload tervalidasi menjadi Data URL Base64 permanen untuk database (serverless Vercel)."""
    pos = uploaded_file.tell() if hasattr(uploaded_file, "tell") else 0
    if hasattr(uploaded_file, "seek"):
        uploaded_file.seek(0)
    raw = uploaded_file.read()
    if hasattr(uploaded_file, "seek"):
        uploaded_file.seek(pos)
    b64 = base64.b64encode(raw).decode("ascii")
    return f"data:{mime};base64,{b64}"


def _save_media_file(uploaded_file, subdir: str, user_id: int, ext: str):
    media_root = Path(getattr(settings, "MEDIA_ROOT", settings.BASE_DIR / "media"))
    media_url = getattr(settings, "MEDIA_URL", "/media/")
    if not media_url.endswith("/"):
        media_url += "/"

    target_dir = media_root / subdir
    os.makedirs(target_dir, exist_ok=True)

    storage = FileSystemStorage(location=str(target_dir), base_url=f"{media_url}{subdir}/")
    unique_name = f"u{user_id}_{uuid.uuid4().hex}{ext}"
    saved_name = storage.save(unique_name, uploaded_file)
    return saved_name, storage.url(saved_name)


@csrf_exempt
@require_http_methods(["POST"])
def api_upload_avatar(request):
    """
    POST /api/upload/avatar
    Upload foto profil (PNG/JPG/WebP, maks 2 MB) dan otomatis update StudentProfile.photo_url.
    Di Vercel serverless (IS_VERCEL=True), disimpan permanen sebagai Data URL Base64 di database PostgreSQL
    agar tidak hilang ketika container /tmp di-reset.
    """
    if not request.user.is_authenticated:
        return JsonResponse({"ok": False, "error": "Login terlebih dahulu untuk mengunggah avatar."}, status=401)
    if _is_admin_only_user(request.user):
        return JsonResponse({"ok": False, "error": "Akun admin/superuser tidak digunakan sebagai profil mahasiswa."}, status=403)

    uploaded = request.FILES.get("file") or request.FILES.get("avatar")
    ext, mime, err = _validate_upload(uploaded, AVATAR_EXT_TO_MIMES, "PNG, JPG, atau WebP")
    if err:
        return JsonResponse({"ok": False, "error": err}, status=400)

    if getattr(settings, "IS_VERCEL", False):
        saved_name = f"u{request.user.id}_{uuid.uuid4().hex}{ext}"
        file_url = _encode_as_data_url(uploaded, mime)
    else:
        saved_name, file_url = _save_media_file(uploaded, "avatars", request.user.id, ext)

    profile = _get_or_create_profile_for_user(request.user)
    profile.photo_url = file_url
    profile.save(update_fields=["photo_url", "updated_at"])

    return JsonResponse(
        {
            "ok": True,
            "url": file_url,
            "filename": saved_name,
            "size": uploaded.size,
            "content_type": mime,
        },
        status=201,
    )


@csrf_exempt
@require_http_methods(["POST"])
def api_upload_certificate(request):
    """
    POST /api/upload/certificate
    Upload sertifikat (PNG/JPG/WebP/PDF, maks 2 MB).
    Di Vercel serverless (IS_VERCEL=True), disimpan permanen sebagai Data URL Base64 di database.
    """
    if not request.user.is_authenticated:
        return JsonResponse({"ok": False, "error": "Login terlebih dahulu untuk mengunggah sertifikat."}, status=401)
    if _is_admin_only_user(request.user):
        return JsonResponse({"ok": False, "error": "Akun admin/superuser tidak digunakan sebagai profil mahasiswa."}, status=403)

    uploaded = request.FILES.get("file") or request.FILES.get("certificate")
    ext, mime, err = _validate_upload(uploaded, CERTIFICATE_EXT_TO_MIMES, "PNG, JPG, WebP, atau PDF")
    if err:
        return JsonResponse({"ok": False, "error": err}, status=400)

    if getattr(settings, "IS_VERCEL", False):
        saved_name = f"u{request.user.id}_{uuid.uuid4().hex}{ext}"
        file_url = _encode_as_data_url(uploaded, mime)
    else:
        saved_name, file_url = _save_media_file(uploaded, "certificates", request.user.id, ext)

    cert_type = "pdf" if ext == ".pdf" else "image"
    orig_name = Path(uploaded.name or saved_name).name[:150]

    achievement_id = _s(request.POST.get("achievement_id"))
    attached = False
    if achievement_id:
        profile = _get_or_create_profile_for_user(request.user)
        achievements = list(profile.achievements or [])
        for item in achievements:
            if isinstance(item, dict) and str(item.get("id")) == achievement_id:
                item["certType"] = cert_type
                item["certUrl"] = file_url
                item["certName"] = orig_name
                if file_url.startswith("data:"):
                    item["certData"] = file_url
                else:
                    item.pop("certData", None)
                attached = True
                break
        if attached:
            profile.achievements = achievements
            profile.save(update_fields=["achievements", "updated_at"])

    return JsonResponse(
        {
            "ok": True,
            "url": file_url,
            "certType": cert_type,
            "filename": saved_name,
            "original_name": orig_name,
            "size": uploaded.size,
            "content_type": mime,
            "attached_to_achievement": attached,
        },
        status=201,
    )
