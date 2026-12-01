"""
Modul verifikasi Google Auth API (Google Identity Services ID Token).
100% gratis tanpa kartu kredit.
"""

from datetime import datetime, timezone
import json
import urllib.error
import urllib.parse
import urllib.request

try:
    from google.auth.transport import requests as google_auth_requests
    from google.oauth2 import id_token as google_id_token
    HAS_GOOGLE_AUTH_SDK = True
except ImportError:
    HAS_GOOGLE_AUTH_SDK = False


def verify_google_id_token(token_str, client_id, allowed_domains=None):
    """
    Memverifikasi JWT ID Token dari Google Identity Services.
    - Utama: memakai library resmi `google-auth` (verifikasi tanda tangan RS256).
    - Cadangan: memakai endpoint resmi `oauth2.googleapis.com/tokeninfo` (stdlib Python).
    """
    if not client_id:
        raise ValueError(
            "GOOGLE_CLIENT_ID belum dikonfigurasi di server (.env / Environment Variables)."
        )

    if HAS_GOOGLE_AUTH_SDK:
        idinfo = google_id_token.verify_oauth2_token(
            token_str,
            google_auth_requests.Request(),
            client_id,
        )
    else:
        url = "https://oauth2.googleapis.com/tokeninfo?" + urllib.parse.urlencode(
            {"id_token": token_str}
        )
        try:
            with urllib.request.urlopen(url, timeout=8) as resp:
                idinfo = json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as err:
            raise ValueError("Token Google tidak valid atau sudah kedaluwarsa.") from err
        except urllib.error.URLError as err:
            raise ValueError("Gagal menghubungi server Google Auth API.") from err

        if idinfo.get("aud") != client_id:
            raise ValueError("Audience token tidak cocok dengan GOOGLE_CLIENT_ID.")

        exp = int(idinfo.get("exp", 0))
        if exp < int(datetime.now(timezone.utc).timestamp()):
            raise ValueError("Token Google sudah kedaluwarsa.")

    issuer = idinfo.get("iss", "")
    if issuer not in ("accounts.google.com", "https://accounts.google.com"):
        raise ValueError("Issuer token bukan berasal dari Google.")

    email = (idinfo.get("email") or "").strip().lower()
    email_verified = str(idinfo.get("email_verified", "")).lower() in ("true", "1")
    if not email or not email_verified:
        raise ValueError("Email Google belum terverifikasi.")

    domains = allowed_domains or []
    if domains:
        domain = email.split("@")[-1]
        if domain not in domains:
            raise ValueError(f"Hanya akun dengan domain ({', '.join(domains)}) yang diizinkan.")

    return idinfo
