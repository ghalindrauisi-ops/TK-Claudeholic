"""
Integrasi Login SSO UI (Universitas Indonesia) menggunakan protokol CAS 2.0.
Endpoint:
- GET /api/auth/sso/login    -> redirect ke https://sso.ui.ac.id/cas2/login?service=...
- GET /api/auth/sso/callback -> validasi ticket ke /serviceValidate, login Django session, redirect ke /
- GET /api/auth/sso/logout   -> logout Django session & redirect ke CAS logout (atau /)
"""

from urllib.parse import urlencode
import xml.etree.ElementTree as ET

import requests
from django.conf import settings
from django.contrib.auth import get_user_model, login as django_login, logout as django_logout
from django.shortcuts import redirect
from django.urls import reverse
from django.views.decorators.http import require_http_methods

from .models import StudentProfile

User = get_user_model()

# Pemetaan kode organisasi (kd_org) UI -> Nama Prodi / Fakultas umum
UI_PRODI_BY_KD_ORG = {
    "01.00.12.01": "Ilmu Komputer",
    "02.00.12.01": "Sistem Informasi",
    "03.00.12.01": "Ilmu Komputer (KKI)",
    "04.00.12.01": "Magister Ilmu Komputer",
    "05.00.12.01": "Magister Teknologi Informasi",
}

UI_FACULTY_BY_CODE = {
    "01": "Fakultas Kedokteran",
    "02": "Fakultas Kedokteran Gigi",
    "03": "FMIPA UI",
    "04": "Fakultas Teknik",
    "05": "Fakultas Hukum",
    "06": "Fakultas Ekonomi dan Bisnis",
    "07": "Fakultas Ilmu Pengetahuan Budaya",
    "08": "Fakultas Psikologi",
    "09": "FISIP UI",
    "10": "Fakultas Kesehatan Masyarakat",
    "12": "Fasilkom UI",
    "13": "Fakultas Ilmu Keperawatan",
    "14": "Program Pendidikan Vokasi",
    "17": "Fakultas Farmasi",
    "18": "Fakultas Ilmu Administrasi",
}


def _cas_base_url() -> str:
    return getattr(settings, "SSO_UI_SERVER_URL", "https://sso.ui.ac.id/cas2").rstrip("/")


def build_sso_service_url(request) -> str:
    """Bangun URL callback CAS yang konsisten antara /login dan /serviceValidate."""
    explicit = getattr(settings, "SSO_UI_CALLBACK_URL", "").strip()
    if explicit:
        return explicit

    url = request.build_absolute_uri(reverse("auth_sso_callback"))
    is_https_proxy = request.headers.get("X-Forwarded-Proto", "").lower() == "https"
    if (getattr(settings, "IS_VERCEL", False) or is_https_proxy) and url.startswith("http://"):
        url = "https://" + url[len("http://") :]
    return url


def _local_tag(tag: str) -> str:
    return tag.split("}", 1)[-1] if "}" in tag else tag


def parse_cas2_response(xml_text: str) -> dict:
    """
    Parse XML respons dari https://sso.ui.ac.id/cas2/serviceValidate.
    Mengembalikan dict {"username": ..., "attributes": {...}} atau raise ValueError.
    """
    if not xml_text or not xml_text.strip():
        raise ValueError("Respons kosong dari server SSO UI.")

    try:
        root = ET.fromstring(xml_text)
    except ET.ParseError as exc:
        raise ValueError("Format respons XML SSO UI tidak valid.") from exc

    success_node = None
    failure_node = None
    for child in root:
        name = _local_tag(child.tag)
        if name == "authenticationSuccess":
            success_node = child
            break
        if name == "authenticationFailure":
            failure_node = child

    if failure_node is not None:
        code = (failure_node.attrib.get("code") or "").strip()
        detail = (failure_node.text or "").strip()
        msg = f"Validasi tiket SSO UI ditolak ({code or 'AUTH_FAILED'})."
        if detail:
            msg = f"{msg} {detail}"
        raise ValueError(msg)

    if success_node is None:
        raise ValueError("Tiket SSO UI tidak valid atau sudah kedaluwarsa.")

    username = ""
    attributes = {}
    for child in success_node:
        name = _local_tag(child.tag)
        if name == "user":
            username = (child.text or "").strip().lower()
        elif name == "attributes":
            for attr in child:
                key = _local_tag(attr.tag)
                val = (attr.text or "").strip()
                if key and val:
                    attributes[key] = val

    if not username:
        raise ValueError("Username tidak ditemukan di respons SSO UI.")

    return {"username": username, "attributes": attributes}


def validate_sso_ui_ticket(ticket: str, service_url: str, cas_base_url: str | None = None) -> dict:
    """Validasi service ticket ke CAS 2.0 serviceValidate SSO UI."""
    base = (cas_base_url or _cas_base_url()).rstrip("/")
    validate_url = f"{base}/serviceValidate"
    try:
        resp = requests.get(
            validate_url,
            params={"service": service_url, "ticket": ticket},
            timeout=12,
            headers={"User-Agent": "SI-INFO-TK-Claudeholic/1.0"},
        )
    except requests.RequestException as exc:
        raise ValueError(f"Gagal menghubungi server SSO UI: {exc}") from exc

    if resp.status_code >= 400:
        raise ValueError(f"Server SSO UI merespons HTTP {resp.status_code}.")

    return parse_cas2_response(resp.text)


def infer_ui_academic_info(username: str, attrs: dict) -> dict:
    """Ekstrak profil akademik mahasiswa UI dari atribut CAS 2.0 SSO UI."""
    email = username if "@" in username else f"{username}@ui.ac.id"
    raw_name = (attrs.get("nama") or attrs.get("ldap_cn") or "").strip()
    if raw_name:
        # Ubah nama ALL CAPS dari LDAP UI menjadi Title Case rapi
        display_name = raw_name.title() if raw_name.isupper() else raw_name
    else:
        display_name = username.split("@")[0].replace(".", " ").title()

    npm = "".join(ch for ch in (attrs.get("npm") or "") if ch.isdigit())
    batch = ""
    if len(npm) >= 2 and npm[:2].isdigit():
        yy = int(npm[:2])
        if 15 <= yy <= 35:
            batch = f"20{yy:02d}"

    kd_org = (attrs.get("kd_org") or "").strip()
    major = UI_PRODI_BY_KD_ORG.get(kd_org, "")
    if not major and kd_org:
        parts = kd_org.split(".")
        if len(parts) >= 3:
            major = UI_FACULTY_BY_CODE.get(parts[2], "")

    return {
        "email": email.lower(),
        "name": display_name[:150],
        "univ": "Universitas Indonesia",
        "major": major[:150],
        "batch": batch or "2024",
        "npm": npm,
        "kd_org": kd_org,
        "role": (attrs.get("peran_user") or "").strip(),
    }


def _redirect_sso_error(message: str):
    return redirect("/?" + urlencode({"sso_error": message[:240]}))


@require_http_methods(["GET"])
def auth_sso_login(request):
    """Redirect browser ke halaman login resmi SSO UI CAS 2.0."""
    service_url = build_sso_service_url(request)
    login_url = f"{_cas_base_url()}/login?" + urlencode({"service": service_url})
    return redirect(login_url)


@require_http_methods(["GET"])
def auth_sso_callback(request):
    """Callback dari SSO UI: validasi ticket, buat/login User & StudentProfile, redirect ke /."""
    ticket = (request.GET.get("ticket") or "").strip()
    if not ticket:
        return _redirect_sso_error("Tiket login SSO UI tidak ditemukan. Silakan coba login ulang.")

    service_url = build_sso_service_url(request)
    try:
        cas_data = validate_sso_ui_ticket(ticket, service_url)
    except ValueError as exc:
        return _redirect_sso_error(str(exc))

    info = infer_ui_academic_info(cas_data["username"], cas_data.get("attributes") or {})
    email = info["email"]
    display_name = info["name"]

    user = User.objects.filter(email__iexact=email).first()
    if not user:
        base_username = email[:150]
        username = base_username
        if User.objects.filter(username=username).exists():
            username = f"sso_{cas_data['username']}"[:150]
        if User.objects.filter(username=username).exists():
            username = f"sso_{abs(hash(email))}"[:150]
        user = User.objects.create_user(username=username, email=email)
        user.set_unusable_password()
        user.first_name = display_name[:150]
        user.save()
    elif not user.first_name and display_name:
        user.first_name = display_name[:150]
        user.save(update_fields=["first_name"])

    profile, created = StudentProfile.objects.get_or_create(
        user=user,
        defaults={
            "name": display_name,
            "univ": info["univ"],
            "major": info["major"],
            "batch": info["batch"],
            "interests": ["Lomba & Kompetisi"],
            "skills": ["Kolaborasi Tim"],
            "achievements": [],
            "saved_ids": ["opp-1"],
            "onboarding_completed": False,
            "auth_provider": "sso_ui",
        },
    )

    if not created:
        dirty = False
        if profile.auth_provider != "sso_ui":
            profile.auth_provider = "sso_ui"
            dirty = True
        if not profile.name and display_name:
            profile.name = display_name
            dirty = True
        if not profile.univ:
            profile.univ = info["univ"]
            dirty = True
        if not profile.major and info["major"]:
            profile.major = info["major"]
            dirty = True
        if info["batch"] and (not profile.batch or not profile.onboarding_completed):
            profile.batch = info["batch"]
            dirty = True
        if dirty:
            profile.save()

    django_login(request, user, backend="django.contrib.auth.backends.ModelBackend")
    return redirect("/?sso=1")


@require_http_methods(["GET"])
def auth_sso_logout(request):
    """Logout session Django, dan opsional keluar dari SSO UI CAS."""
    django_logout(request)
    if (request.GET.get("local") or "").strip() in ("1", "true"):
        return redirect("/")

    home_url = request.build_absolute_uri("/")
    is_https_proxy = request.headers.get("X-Forwarded-Proto", "").lower() == "https"
    if (getattr(settings, "IS_VERCEL", False) or is_https_proxy) and home_url.startswith("http://"):
        home_url = "https://" + home_url[len("http://") :]
    logout_url = f"{_cas_base_url()}/logout?" + urlencode({"url": home_url})
    return redirect(logout_url)
