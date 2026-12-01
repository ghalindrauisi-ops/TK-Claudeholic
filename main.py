"""
SINFO. — Backend Utama Python (Flask + SQLite + Google Auth API + Jinja2)
Tugas Proyek DDP1 — Tim ClaudeHolic

Seluruh logika utama (autentikasi Google/SSO, database SQLite, matchmaking tim,
countdown deadline, filter & sorting, pertemanan, serta admin dashboard)
dijalankan di sisi Python.
"""

import os
import re
import secrets
import time
import urllib.parse

from flask import (
    Flask,
    jsonify,
    redirect,
    render_template,
    request,
    send_from_directory,
    session,
    url_for,
)
from werkzeug.middleware.proxy_fix import ProxyFix

# Muat file .env (memakai python-dotenv bila terpasang, atau parser bawaan Python)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
try:
    from dotenv import load_dotenv
    load_dotenv(os.path.join(BASE_DIR, ".env"))
except ImportError:
    env_file = os.path.join(BASE_DIR, ".env")
    if os.path.exists(env_file):
        with open(env_file, "r", encoding="utf-8") as f:
            for raw_line in f:
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))

import database as db
from google_auth import HAS_GOOGLE_AUTH_SDK, verify_google_id_token
from seed_data import DEFAULT_SKILLS, DEMO_USER_TEMPLATE, SINFO_CONFIG
from sinfo_logic import (
    enrich_snapshot,
    filter_dan_urutkan_posts,
    format_deadline_label,
)

GOOGLE_CLIENT_ID = os.environ.get("GOOGLE_CLIENT_ID", "").strip()
ADMIN_KEY = os.environ.get("ADMIN_KEY", "").strip()
ALLOWED_EMAIL_DOMAINS = [
    d.strip().lower()
    for d in os.environ.get("ALLOWED_EMAIL_DOMAINS", "").split(",")
    if d.strip()
]

app = Flask(__name__, static_folder=BASE_DIR, static_url_path="", template_folder="templates")
app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1, x_host=1)
app.secret_key = os.environ.get("FLASK_SECRET_KEY", "").strip() or "sinfo-dev-secret-change-in-production"

IS_PROD = (
    os.environ.get("RENDER") == "true"
    or os.environ.get("FLASK_ENV") == "production"
    or bool(os.environ.get("PYTHONANYWHERE_DOMAIN"))
)
app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    SESSION_COOKIE_SECURE=IS_PROD,
)

# Inisialisasi seluruh tabel SQLite & seed data awal
db.init_db()


# ============================================================================
# HELPER SESSION & SNAPSHOT APLIKASI (100% PYTHON)
# ============================================================================
def get_current_user():
    user_id = session.get("user_id")
    if not user_id:
        return None
    user = db.get_user_by_id(user_id)
    if not user:
        session.pop("user_id", None)
    return user


def build_state_snapshot():
    """Menyusun seluruh state aplikasi dari SQLite + hasil perhitungan logika Python."""
    current_user = get_current_user()
    return enrich_snapshot(
        current_user=current_user,
        students=db.get_all_students(),
        posts=db.get_all_posts(),
        applicants=db.get_all_applicants(),
        friend_requests=db.get_all_friend_requests(),
        config=SINFO_CONFIG,
    )


def is_admin_authorized():
    if not IS_PROD and not ADMIN_KEY:
        return True
    if not ADMIN_KEY:
        return False
    provided = (request.args.get("key") or request.headers.get("X-Admin-Key") or "").strip()
    return bool(provided) and secrets.compare_digest(provided, ADMIN_KEY)


@app.after_request
def add_security_headers(response):
    # Mengizinkan popup Google Identity Services berkomunikasi dengan halaman
    response.headers.setdefault("Cross-Origin-Opener-Policy", "same-origin-allow-popups")
    return response


# ============================================================================
# 01. API AUTENTIKASI (GOOGLE AUTH API + CAMPUS SSO + SESSION)
# ============================================================================
@app.route("/api/health", methods=["GET"])
def api_health():
    return jsonify(
        {
            "status": "ok",
            "googleAuthEnabled": bool(GOOGLE_CLIENT_ID),
            "googleAuthSdk": HAS_GOOGLE_AUTH_SDK,
        }
    )


@app.route("/api/auth/config", methods=["GET"])
def api_auth_config():
    return jsonify(
        {
            "googleClientId": GOOGLE_CLIENT_ID,
            "googleAuthEnabled": bool(GOOGLE_CLIENT_ID),
            "allowedDomains": ALLOWED_EMAIL_DOMAINS,
        }
    )


@app.route("/api/auth/me", methods=["GET"])
def api_auth_me():
    user = get_current_user()
    return jsonify({"authenticated": bool(user), "user": user})


@app.route("/api/auth/google", methods=["POST"])
def api_auth_google():
    data = request.get_json(silent=True) or {}
    credential = (data.get("credential") or "").strip()
    if not credential:
        return jsonify({"ok": False, "error": "Google ID token (credential) tidak ditemukan."}), 400

    try:
        idinfo = verify_google_id_token(credential, GOOGLE_CLIENT_ID, ALLOWED_EMAIL_DOMAINS)
    except ValueError as err:
        return jsonify({"ok": False, "error": str(err)}), 401
    except Exception as err:
        return jsonify({"ok": False, "error": f"Verifikasi Google gagal: {err}"}), 401

    google_sub = idinfo["sub"]
    email = idinfo["email"].strip().lower()
    name = (idinfo.get("name") or email.split("@")[0]).strip()
    picture = (idinfo.get("picture") or "").strip()

    user = db.upsert_user(
        {
            "id": f"u-google-{google_sub[:16]}",
            "google_sub": google_sub,
            "email": email,
            "name": name,
            "nim": "",
            "faculty": "Universitas Indonesia" if email.endswith("ui.ac.id") else "Mahasiswa Kampus",
            "major": "Terverifikasi Google Auth",
            "headline": f"Mahasiswa & Kolaborator SINFO. ({email})",
            "bio": f"Masuk melalui Google Account ({email}) di platform kolaborasi mahasiswa SINFO.",
            "avatar": picture,
            "verified": True,
            "auth_provider": "google",
            "skills": DEFAULT_SKILLS,
            "experiences": [],
            "achievements": ["Akun Terverifikasi via Google Auth API"],
        }
    )

    session["user_id"] = user["id"]
    return jsonify({"ok": True, "user": user, "snapshot": build_state_snapshot()})


@app.route("/api/auth/sso", methods=["POST"])
def api_auth_sso():
    data = request.get_json(silent=True) or {}
    mode = (data.get("mode") or "demo").strip().lower()

    if mode == "demo":
        user = db.upsert_user(dict(DEMO_USER_TEMPLATE))
        session["user_id"] = user["id"]
        return jsonify({"ok": True, "user": user, "snapshot": build_state_snapshot()})

    if mode == "custom":
        name = (data.get("name") or "").strip()
        nim = (data.get("nim") or "").strip()
        faculty = (data.get("faculty") or "Universitas Indonesia").strip()

        if not name or not nim:
            return jsonify({"ok": False, "error": "Nama lengkap dan NPM/NIM wajib diisi."}), 400

        slug = re.sub(r"[^a-z0-9]+", ".", name.lower()).strip(".") or "mahasiswa"
        email = f"{slug}.{nim}@ui.ac.id"
        user_id = f"u-sso-{re.sub(r'[^a-zA-Z0-9]', '', nim) or secrets.token_hex(4)}"

        custom_user = dict(DEMO_USER_TEMPLATE)
        custom_user.update(
            {
                "id": user_id,
                "google_sub": None,
                "name": name,
                "nim": nim,
                "faculty": faculty,
                "email": email,
                "major": faculty,
                "headline": f"Mahasiswa {faculty} | SINFO.",
                "avatar": f"https://api.dicebear.com/9.x/initials/svg?seed={urllib.parse.quote(name)}",
                "auth_provider": "custom",
            }
        )
        user = db.upsert_user(custom_user)
        session["user_id"] = user["id"]
        return jsonify({"ok": True, "user": user, "snapshot": build_state_snapshot()})

    return jsonify({"ok": False, "error": "Mode login tidak dikenali."}), 400


@app.route("/api/auth/logout", methods=["POST"])
def api_auth_logout():
    session.clear()
    return jsonify({"ok": True, "snapshot": build_state_snapshot()})


# ============================================================================
# 02. API STATE, POSTS, TIM, PROFIL, PERTEMANAN, PELAMAR & FEEDBACK (PYTHON)
# ============================================================================
@app.route("/api/state", methods=["GET"])
def api_state():
    return jsonify({"ok": True, "snapshot": build_state_snapshot()})


@app.route("/api/posts", methods=["GET"])
def api_list_posts():
    post_type = request.args.get("type", "")
    query = request.args.get("q", "")
    sort_mode = request.args.get("sort", "default")
    snapshot = build_state_snapshot()
    filtered = filter_dan_urutkan_posts(snapshot["posts"], post_type, query, sort_mode)
    return jsonify({"ok": True, "posts": filtered})


@app.route("/api/posts", methods=["POST"])
def api_create_post():
    user = get_current_user()
    if not user or not user.get("verified"):
        return jsonify({"ok": False, "error": "Silakan login terlebih dahulu."}), 401

    data = request.get_json(silent=True) or {}
    post_type = (data.get("type") or "Lomba").strip()
    title = (data.get("title") or "").strip()
    if not title:
        return jsonify({"ok": False, "error": "Judul kegiatan wajib diisi."}), 400

    deadline = (data.get("deadline") or "").strip()
    roles_raw = (data.get("roles") or "").strip()
    needed_roles = [r.strip() for r in roles_raw.split(",") if r.strip()] or ["Anggota Tim"]
    max_slots = int(data.get("maxSlots") or 4) if post_type == "Lomba" else 1

    new_post = {
        "id": f"post-{int(time.time() * 1000)}",
        "type": post_type,
        "category": (data.get("category") or "Umum").strip(),
        "title": title,
        "organizer": (data.get("organizer") or user["faculty"]).strip(),
        "deadline": deadline,
        "deadlineLabel": format_deadline_label(deadline),
        "location": (data.get("location") or "Depok / Online").strip(),
        "prize": (data.get("prize") or "Sertifikat & Pengalaman").strip(),
        "description": (data.get("description") or "").strip(),
        "maxSlots": max(1, min(8, max_slots)),
        "memberIds": [user["id"]],
        "neededRoles": needed_roles,
        "saved": True,
    }
    db.create_post(new_post)
    return jsonify({"ok": True, "post": new_post, "snapshot": build_state_snapshot()})


@app.route("/api/posts/<post_id>/bookmark", methods=["POST"])
def api_toggle_bookmark(post_id):
    saved = db.toggle_post_bookmark(post_id)
    if saved is None:
        return jsonify({"ok": False, "error": "Kegiatan tidak ditemukan."}), 404
    return jsonify({"ok": True, "saved": saved, "snapshot": build_state_snapshot()})


@app.route("/api/posts/<post_id>/join", methods=["POST"])
def api_join_team(post_id):
    user = get_current_user()
    if not user:
        return jsonify({"ok": False, "error": "Silakan login terlebih dahulu."}), 401

    ok, msg = db.add_member_to_post(post_id, user["id"], auto_save=True)
    if not ok:
        return jsonify({"ok": False, "error": msg}), 400
    return jsonify({"ok": True, "message": msg, "snapshot": build_state_snapshot()})


@app.route("/api/profile/me", methods=["PUT"])
def api_update_profile():
    user = get_current_user()
    if not user:
        return jsonify({"ok": False, "error": "Silakan login terlebih dahulu."}), 401

    data = request.get_json(silent=True) or {}
    updated = db.update_user_profile(user["id"], data)
    return jsonify({"ok": True, "user": updated, "snapshot": build_state_snapshot()})


@app.route("/api/profile/<user_id>/endorse", methods=["POST"])
def api_endorse_skill(user_id):
    data = request.get_json(silent=True) or {}
    skill_index = int(data.get("skillIndex", -1))
    ok = db.toggle_skill_endorsement(user_id, skill_index)
    if not ok:
        return jsonify({"ok": False, "error": "Keahlian tidak ditemukan."}), 404
    return jsonify({"ok": True, "snapshot": build_state_snapshot()})


@app.route("/api/friends/request", methods=["POST"])
def api_send_friend_request():
    if not get_current_user():
        return jsonify({"ok": False, "error": "Silakan login terlebih dahulu."}), 401
    data = request.get_json(silent=True) or {}
    target_id = (data.get("userId") or "").strip()
    db.send_friend_request(target_id)
    return jsonify({"ok": True, "snapshot": build_state_snapshot()})


@app.route("/api/friends/respond", methods=["POST"])
def api_respond_friend_request():
    data = request.get_json(silent=True) or {}
    req_id = (data.get("reqId") or "").strip()
    action = (data.get("action") or "ignore").strip()
    db.respond_friend_request(req_id, action)
    return jsonify({"ok": True, "snapshot": build_state_snapshot()})


@app.route("/api/teams/invite", methods=["POST"])
def api_invite_friend():
    if not get_current_user():
        return jsonify({"ok": False, "error": "Silakan login terlebih dahulu."}), 401
    data = request.get_json(silent=True) or {}
    friend_id = (data.get("userId") or "").strip()
    post_id = (data.get("postId") or "").strip()
    ok, msg = db.add_member_to_post(post_id, friend_id, auto_save=False)
    if not ok:
        return jsonify({"ok": False, "error": msg}), 400
    return jsonify({"ok": True, "message": msg, "snapshot": build_state_snapshot()})


@app.route("/api/applicants/<app_id>/decide", methods=["POST"])
def api_decide_applicant(app_id):
    data = request.get_json(silent=True) or {}
    decision = (data.get("decision") or "rejected").strip()
    if decision not in ("accepted", "rejected"):
        return jsonify({"ok": False, "error": "Keputusan tidak valid."}), 400
    db.decide_applicant(app_id, decision)
    return jsonify({"ok": True, "snapshot": build_state_snapshot()})


@app.route("/api/feedback", methods=["POST"])
def api_save_feedback():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "Mahasiswa").strip()
    message = (data.get("message") or "").strip()
    if not message:
        return jsonify({"ok": False, "error": "Pesan saran tidak boleh kosong."}), 400
    db.save_feedback(name, message)
    return jsonify({"ok": True})


# ============================================================================
# 03. ADMIN DASHBOARD (100% SERVER-SIDE RENDERED PYTHON + JINJA2)
# ============================================================================
@app.route("/api/admin/users", methods=["GET"])
def api_admin_users():
    if not is_admin_authorized():
        return jsonify({"ok": False, "error": "Unauthorized. Tambahkan ?key=ADMIN_KEY"}), 403
    users = db.get_all_users(request.args.get("q", ""))
    return jsonify({"ok": True, "total": len(users), "users": users})


@app.route("/admin/users", methods=["GET"])
def admin_users_page():
    if not is_admin_authorized():
        return (
            """<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Admin Users — SINFO.</title><script src="https://cdn.tailwindcss.com"></script></head>
<body class="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
  <form method="GET" class="bg-white border border-slate-200 rounded-3xl p-6 max-w-sm w-full shadow-sm space-y-4">
    <h1 class="text-xl font-bold text-slate-900">Admin Users — SINFO.</h1>
    <p class="text-xs text-slate-500">Masukkan <code>ADMIN_KEY</code> untuk melihat daftar user yang terdaftar di database.</p>
    <input name="key" type="password" required placeholder="Masukkan ADMIN_KEY..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm" />
    <button type="submit" class="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold">Masuk Dashboard</button>
  </form>
</body></html>""",
            403,
        )

    query = request.args.get("q", "").strip()
    users = db.get_all_users(query)
    all_users = db.get_all_users()
    feedbacks = db.get_all_feedbacks()
    posts = db.get_all_posts()

    stats = {
        "total_users": len(all_users),
        "google_users": sum(1 for u in all_users if u["authProvider"] == "google"),
        "total_posts": len(posts),
        "total_feedbacks": len(feedbacks),
    }

    return render_template(
        "admin_users.html",
        users=users,
        feedbacks=feedbacks,
        stats=stats,
        query=query,
        admin_key=request.args.get("key", ""),
    )


@app.route("/admin/users/<user_id>/delete", methods=["POST"])
def admin_delete_user(user_id):
    if not is_admin_authorized():
        return "Unauthorized", 403
    db.delete_user_by_id(user_id)
    if session.get("user_id") == user_id:
        session.clear()
    key = request.args.get("key", "")
    return redirect(url_for("admin_users_page", key=key) if key else url_for("admin_users_page"))


# ============================================================================
# 04. HALAMAN FRONTEND (CASE-SAFE UNTUK FREE HOSTING LINUX)
# ============================================================================
@app.route("/")
def serve_index():
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/claudeholic")
@app.route("/claudeholic.html")
@app.route("/ClaudeHolic.html")
def serve_claudeholic():
    return send_from_directory(BASE_DIR, "ClaudeHolic.html")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=not IS_PROD)
