"""
Django settings for config project.
Siap untuk development lokal (SQLite) maupun produksi di Vercel / Render (WhiteNoise + PostgreSQL).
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

IS_RENDER = bool(os.environ.get("RENDER"))
RENDER_EXTERNAL_HOSTNAME = os.environ.get("RENDER_EXTERNAL_HOSTNAME", "").strip()
IS_VERCEL = bool(os.environ.get("VERCEL"))
VERCEL_URL = os.environ.get("VERCEL_URL", "").strip()
VERCEL_PROJECT_PRODUCTION_URL = os.environ.get("VERCEL_PROJECT_PRODUCTION_URL", "").strip()
IS_PRODUCTION_HOST = IS_RENDER or IS_VERCEL

# Keamanan dasar (override lewat .env / Environment Variables di Vercel atau Render)
SECRET_KEY = os.environ.get(
    "SECRET_KEY",
    "django-insecure-=g&9#fwrv-(gkd9%-btee@pib!%$n@dn9&5grbjza!tun(y0@c",
).strip()

_debug_env = os.environ.get("DEBUG")
if _debug_env is not None and _debug_env.strip() != "":
    DEBUG = _debug_env.strip().lower() in ("1", "true", "yes")
else:
    DEBUG = not IS_PRODUCTION_HOST

_hosts_env = os.environ.get("ALLOWED_HOSTS", "").strip()
if _hosts_env:
    ALLOWED_HOSTS = [h.strip() for h in _hosts_env.split(",") if h.strip()]
elif DEBUG:
    ALLOWED_HOSTS = ["*"]
else:
    ALLOWED_HOSTS = [".vercel.app", ".onrender.com", "127.0.0.1", "localhost"]

for _extra_host in (RENDER_EXTERNAL_HOSTNAME, VERCEL_URL, VERCEL_PROJECT_PRODUCTION_URL):
    if _extra_host and _extra_host not in ALLOWED_HOSTS and "*" not in ALLOWED_HOSTS:
        ALLOWED_HOSTS.append(_extra_host)

CSRF_TRUSTED_ORIGINS = [
    origin.strip()
    for origin in os.environ.get("CSRF_TRUSTED_ORIGINS", "").split(",")
    if origin.strip()
]
if IS_RENDER:
    if "https://*.onrender.com" not in CSRF_TRUSTED_ORIGINS:
        CSRF_TRUSTED_ORIGINS.append("https://*.onrender.com")
    if RENDER_EXTERNAL_HOSTNAME:
        _render_origin = f"https://{RENDER_EXTERNAL_HOSTNAME}"
        if _render_origin not in CSRF_TRUSTED_ORIGINS:
            CSRF_TRUSTED_ORIGINS.append(_render_origin)
if IS_VERCEL:
    if "https://*.vercel.app" not in CSRF_TRUSTED_ORIGINS:
        CSRF_TRUSTED_ORIGINS.append("https://*.vercel.app")
    for _vercel_host in (VERCEL_URL, VERCEL_PROJECT_PRODUCTION_URL):
        if _vercel_host:
            _vercel_origin = f"https://{_vercel_host}"
            if _vercel_origin not in CSRF_TRUSTED_ORIGINS:
                CSRF_TRUSTED_ORIGINS.append(_vercel_origin)
if IS_PRODUCTION_HOST:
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

# Database: otomatis pakai PostgreSQL (DATABASE_URL) jika diset, fallback ke SQLite lokal
_database_url = os.environ.get("DATABASE_URL", "").strip()
if _database_url and importlib.util.find_spec("dj_database_url") is not None:
    import dj_database_url

    DATABASES = {
        "default": dj_database_url.parse(
            _database_url,
            conn_max_age=0 if IS_VERCEL else 600,
            conn_health_checks=True,
            ssl_require=not DEBUG,
        )
    }
else:
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.sqlite3",
            "NAME": BASE_DIR / "db.sqlite3",
        }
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

# Google Identity Services (Google OAuth Sign-In)
GOOGLE_CLIENT_ID = os.environ.get("GOOGLE_CLIENT_ID", "").strip()
ALLOWED_EMAIL_DOMAINS = [
    d.strip().lower()
    for d in os.environ.get("ALLOWED_EMAIL_DOMAINS", "").split(",")
    if d.strip()
]

# Wajib agar popup Google Sign-In bisa mengirim token balik ke halaman
SECURE_CROSS_ORIGIN_OPENER_POLICY = "same-origin-allow-popups"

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
