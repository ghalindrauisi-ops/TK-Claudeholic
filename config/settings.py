"""
Django settings for config project.
Siap untuk development lokal (SQLite) maupun produksi di Vercel (WhiteNoise + PostgreSQL / Supabase).
"""

import importlib.util
import os
from pathlib import Path

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent

# Muat file .env jika tersedia
try:
    from dotenv import load_dotenv
    load_dotenv(BASE_DIR / ".env")
except ImportError:
    _env_file = BASE_DIR / ".env"
    if _env_file.exists():
        for _raw_line in _env_file.read_text(encoding="utf-8").splitlines():
            _line = _raw_line.strip()
            if not _line or _line.startswith("#") or "=" not in _line:
                continue
            _k, _v = _line.split("=", 1)
            os.environ.setdefault(_k.strip(), _v.strip().strip('"').strip("'"))

IS_VERCEL = bool(os.environ.get("VERCEL"))
VERCEL_URL = os.environ.get("VERCEL_URL", "").strip()
VERCEL_PROJECT_PRODUCTION_URL = os.environ.get("VERCEL_PROJECT_PRODUCTION_URL", "").strip()

# Keamanan dasar (override lewat .env / Environment Variables di Vercel)
SECRET_KEY = os.environ.get(
    "SECRET_KEY",
    "django-insecure-=g&9#fwrv-(gkd9%-btee@pib!%$n@dn9&5grbjza!tun(y0@c",
).strip()

_debug_env = os.environ.get("DEBUG")
if _debug_env is not None and _debug_env.strip() != "":
    DEBUG = _debug_env.strip().lower() in ("1", "true", "yes")
else:
    DEBUG = not IS_VERCEL

_hosts_env = os.environ.get("ALLOWED_HOSTS", "").strip()
if _hosts_env:
    ALLOWED_HOSTS = [h.strip() for h in _hosts_env.split(",") if h.strip()]
elif DEBUG:
    ALLOWED_HOSTS = ["*"]
else:
    ALLOWED_HOSTS = [".vercel.app", "127.0.0.1", "localhost"]

for _extra_host in (VERCEL_URL, VERCEL_PROJECT_PRODUCTION_URL):
    if _extra_host and _extra_host not in ALLOWED_HOSTS and "*" not in ALLOWED_HOSTS:
        ALLOWED_HOSTS.append(_extra_host)

CSRF_TRUSTED_ORIGINS = [
    origin.strip()
    for origin in os.environ.get("CSRF_TRUSTED_ORIGINS", "").split(",")
    if origin.strip()
]
if IS_VERCEL:
    if "https://*.vercel.app" not in CSRF_TRUSTED_ORIGINS:
        CSRF_TRUSTED_ORIGINS.append("https://*.vercel.app")
    for _vercel_host in (VERCEL_URL, VERCEL_PROJECT_PRODUCTION_URL):
        if _vercel_host:
            _vercel_origin = f"https://{_vercel_host}"
            if _vercel_origin not in CSRF_TRUSTED_ORIGINS:
                CSRF_TRUSTED_ORIGINS.append(_vercel_origin)
    SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")

# Application definition
INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "core",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
]
if importlib.util.find_spec("whitenoise") is not None:
    MIDDLEWARE.append("whitenoise.middleware.WhiteNoiseMiddleware")

MIDDLEWARE += [
    "core.middleware.PublicAssetFallbackMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
    "core.middleware.DevCorsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "templates", BASE_DIR / "public"],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"

def _apply_postgres_pooler_options(db_cfg: dict, *, is_vercel: bool = IS_VERCEL) -> dict:
    """
    Terapkan opsi koneksi aman untuk PostgreSQL managed & PgBouncer pooler
    (Supabase Transaction Pooler port 6543 / Session Pooler port 5432, Neon, & Vercel).
    """
    cfg = dict(db_cfg)
    engine = str(cfg.get("ENGINE", "")).lower()
    if "postgresql" not in engine and "postgis" not in engine:
        return cfg

    options = dict(cfg.get("OPTIONS") or {})
    had_pgbouncer_param = options.pop("pgbouncer", None) is not None

    host = str(cfg.get("HOST") or "").lower()
    port = str(cfg.get("PORT") or "").strip()
    is_supabase = "supabase.com" in host or "supabase.co" in host
    is_managed_remote = is_supabase or "neon.tech" in host
    is_pooled = (
        port == "6543"
        or had_pgbouncer_param
        or "pooler.supabase.com" in host
        or "-pooler." in host
    )

    if is_managed_remote:
        options.setdefault("sslmode", "require")

    if is_pooled or is_vercel:
        # Kompatibilitas wajib untuk PgBouncer / Supabase Transaction Pooler (port 6543) + psycopg 3
        cfg["CONN_MAX_AGE"] = 0
        cfg["DISABLE_SERVER_SIDE_CURSORS"] = True
        options.setdefault("prepare_threshold", None)

    if options:
        cfg["OPTIONS"] = options
    else:
        cfg.pop("OPTIONS", None)

    return cfg


def build_database_config(database_url: str, *, is_vercel: bool = IS_VERCEL, debug: bool = DEBUG) -> dict:
    """
    Bangun konfigurasi DATABASES['default'].
    Mendukung PostgreSQL produksi (termasuk Supabase Transaction Pooler port 6543
    dan Session Pooler port 5432 dengan psycopg 3) serta fallback SQLite lokal.
    """
    url = (database_url or "").strip()
    if not url or importlib.util.find_spec("dj_database_url") is None:
        return {
            "ENGINE": "django.db.backends.sqlite3",
            "NAME": BASE_DIR / "db.sqlite3",
        }

    import dj_database_url

    db_cfg = dj_database_url.parse(
        url,
        conn_max_age=0 if is_vercel else 600,
        conn_health_checks=True,
        ssl_require=not debug,
    )
    return _apply_postgres_pooler_options(db_cfg, is_vercel=is_vercel)


# Database: otomatis pakai PostgreSQL (DATABASE_URL) jika diset, fallback ke SQLite lokal
_database_url = os.environ.get("DATABASE_URL", "").strip()
DATABASES = {
    "default": build_database_config(_database_url, is_vercel=IS_VERCEL, debug=DEBUG)
}

# Password validation
AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

# Internationalization
LANGUAGE_CODE = "en-us"
TIME_ZONE = "UTC"
USE_I18N = True
USE_TZ = True

# Static files (CSS, JavaScript, Images)
STATIC_URL = "/static/"
STATICFILES_DIRS = [d for d in (BASE_DIR / "static", BASE_DIR / "public") if d.exists()]
STATIC_ROOT = BASE_DIR / "staticfiles"
WHITENOISE_USE_FINDERS = True

# Media files (Upload Avatar & Sertifikat)
# Filesystem serverless Vercel bersifat read-only kecuali /tmp
MEDIA_URL = "/media/"
MEDIA_ROOT = Path("/tmp/media") if IS_VERCEL else (BASE_DIR / "media")
MAX_UPLOAD_SIZE_BYTES = 2 * 1024 * 1024  # 2 MB

# SSO UI (CAS 2.0 Universitas Indonesia)
SSO_UI_SERVER_URL = os.environ.get("SSO_UI_SERVER_URL", "https://sso.ui.ac.id/cas2").strip().rstrip("/")
SSO_UI_CALLBACK_URL = os.environ.get("SSO_UI_CALLBACK_URL", "").strip()

# Session cookie security
SESSION_COOKIE_HTTPONLY = True
SESSION_COOKIE_SAMESITE = "Lax"
if not DEBUG:
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True

# Email
MAILERS = {
    "default": {
        "BACKEND": "django.core.mail.backends.console.EmailBackend",
    },
}
