"""
Layer database SQLite dalam Python untuk seluruh data SINFO.:
- users (Google Auth + SSO)
- students (rekan mahasiswa & status pertemanan)
- posts (Lomba, Workshop, Event, slot tim & bookmark)
- applicants (pelamar tim)
- friend_requests (permintaan pertemanan)
- feedbacks (masukan dari halaman ClaudeHolic)
"""

from datetime import datetime, timezone
import json
import os
import sqlite3
import urllib.parse

from seed_data import (
    DEFAULT_SKILLS,
    INITIAL_APPLICANTS,
    INITIAL_FRIEND_REQUESTS,
    INITIAL_POSTS,
    INITIAL_STUDENTS,
)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))


def get_db_path():
    return os.environ.get("DB_PATH", os.path.join(BASE_DIR, "sinfo_auth.db"))


def get_db():
    conn = sqlite3.connect(get_db_path())
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    """Membuat seluruh tabel SQLite dan mengisi data awal (seed) bila masih kosong."""
    conn = get_db()
    try:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                google_sub TEXT UNIQUE,
                email TEXT UNIQUE NOT NULL,
                name TEXT NOT NULL,
                nim TEXT DEFAULT '',
                faculty TEXT DEFAULT 'Universitas Indonesia',
                major TEXT DEFAULT 'Mahasiswa Aktif',
                headline TEXT DEFAULT 'Mahasiswa & Kolaborator SINFO.',
                bio TEXT DEFAULT '',
                avatar TEXT DEFAULT '',
                verified INTEGER DEFAULT 1,
                auth_provider TEXT DEFAULT 'google',
                skills_json TEXT DEFAULT '[]',
                experiences_json TEXT DEFAULT '[]',
                achievements_json TEXT DEFAULT '[]',
                created_at TEXT NOT NULL,
                last_login_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS students (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                faculty TEXT NOT NULL,
                major TEXT NOT NULL,
                headline TEXT NOT NULL,
                bio TEXT DEFAULT '',
                avatar TEXT DEFAULT '',
                verified INTEGER DEFAULT 1,
                friend_status TEXT DEFAULT 'none',
                skills_json TEXT DEFAULT '[]',
                experiences_json TEXT DEFAULT '[]',
                achievements_json TEXT DEFAULT '[]'
            );

            CREATE TABLE IF NOT EXISTS posts (
                id TEXT PRIMARY KEY,
                type TEXT NOT NULL,
                category TEXT NOT NULL,
                title TEXT NOT NULL,
                organizer TEXT NOT NULL,
                deadline TEXT NOT NULL,
                deadline_label TEXT NOT NULL,
                location TEXT NOT NULL,
                prize TEXT NOT NULL,
                description TEXT NOT NULL,
                max_slots INTEGER DEFAULT 4,
                member_ids_json TEXT DEFAULT '[]',
                needed_roles_json TEXT DEFAULT '[]',
                saved INTEGER DEFAULT 0,
                created_order INTEGER DEFAULT 0
            );

            CREATE TABLE IF NOT EXISTS applicants (
                id TEXT PRIMARY KEY,
                applicant_id TEXT NOT NULL,
                post_id TEXT NOT NULL,
                role_applied TEXT NOT NULL,
                pitch TEXT NOT NULL,
                time_ago TEXT DEFAULT 'Baru saja',
                status TEXT DEFAULT 'pending'
            );

            CREATE TABLE IF NOT EXISTS friend_requests (
                id TEXT PRIMARY KEY,
                from_user_id TEXT NOT NULL,
                note TEXT DEFAULT '',
                time_ago TEXT DEFAULT 'Baru saja'
            );

            CREATE TABLE IF NOT EXISTS feedbacks (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            """
        )

        # Seed tabel students jika masih kosong
        if conn.execute("SELECT COUNT(*) FROM students").fetchone()[0] == 0:
            for s in INITIAL_STUDENTS:
                conn.execute(
                    """
                    INSERT INTO students (
                        id, name, faculty, major, headline, bio, avatar, verified,
                        friend_status, skills_json, experiences_json, achievements_json
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        s["id"],
                        s["name"],
                        s["faculty"],
                        s["major"],
                        s["headline"],
                        s["bio"],
                        s["avatar"],
                        1 if s.get("verified", True) else 0,
                        s.get("friendStatus", "none"),
                        json.dumps(s.get("skills", [])),
                        json.dumps(s.get("experiences", [])),
                        json.dumps(s.get("achievements", [])),
                    ),
                )

        # Seed tabel posts jika masih kosong
        if conn.execute("SELECT COUNT(*) FROM posts").fetchone()[0] == 0:
            for idx, p in enumerate(INITIAL_POSTS):
                conn.execute(
                    """
                    INSERT INTO posts (
                        id, type, category, title, organizer, deadline, deadline_label,
                        location, prize, description, max_slots, member_ids_json,
                        needed_roles_json, saved, created_order
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        p["id"],
                        p["type"],
                        p["category"],
                        p["title"],
                        p["organizer"],
                        p["deadline"],
                        p["deadlineLabel"],
                        p["location"],
                        p["prize"],
                        p["description"],
                        int(p.get("maxSlots", 4)),
                        json.dumps(p.get("memberIds", [])),
                        json.dumps(p.get("neededRoles", [])),
                        1 if p.get("saved") else 0,
                        len(INITIAL_POSTS) - idx,
                    ),
                )

        # Seed tabel applicants jika masih kosong
        if conn.execute("SELECT COUNT(*) FROM applicants").fetchone()[0] == 0:
            for a in INITIAL_APPLICANTS:
                conn.execute(
                    """
                    INSERT INTO applicants (id, applicant_id, post_id, role_applied, pitch, time_ago, status)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        a["id"],
                        a["applicantId"],
                        a["postId"],
                        a["roleApplied"],
                        a["pitch"],
                        a["timeAgo"],
                        a["status"],
                    ),
                )

        # Seed tabel friend_requests jika masih kosong
        if conn.execute("SELECT COUNT(*) FROM friend_requests").fetchone()[0] == 0:
            for fr in INITIAL_FRIEND_REQUESTS:
                conn.execute(
                    """
                    INSERT INTO friend_requests (id, from_user_id, note, time_ago)
                    VALUES (?, ?, ?, ?)
                    """,
                    (fr["id"], fr["fromUserId"], fr["note"], fr["timeAgo"]),
                )

        conn.commit()
    finally:
        conn.close()


# ============================================================================
# KONVERSI ROW SQLITE -> DICT PYTHON
# ============================================================================
def row_to_user(row):
    if not row:
        return None
    return {
        "id": row["id"],
        "email": row["email"],
        "name": row["name"],
        "nim": row["nim"] or "",
        "faculty": row["faculty"] or "Universitas Indonesia",
        "major": row["major"] or "Mahasiswa Aktif",
        "headline": row["headline"] or "Mahasiswa & Kolaborator SINFO.",
        "bio": row["bio"] or "",
        "avatar": row["avatar"]
        or f"https://api.dicebear.com/9.x/initials/svg?seed={urllib.parse.quote(row['name'])}",
        "verified": bool(row["verified"]),
        "authProvider": row["auth_provider"] or "google",
        "skills": json.loads(row["skills_json"] or "[]"),
        "experiences": json.loads(row["experiences_json"] or "[]"),
        "achievements": json.loads(row["achievements_json"] or "[]"),
        "createdAt": row["created_at"],
        "lastLoginAt": row["last_login_at"],
    }


def row_to_student(row):
    return {
        "id": row["id"],
        "name": row["name"],
        "faculty": row["faculty"],
        "major": row["major"],
        "headline": row["headline"],
        "bio": row["bio"] or "",
        "avatar": row["avatar"] or "",
        "verified": bool(row["verified"]),
        "friendStatus": row["friend_status"] or "none",
        "skills": json.loads(row["skills_json"] or "[]"),
        "experiences": json.loads(row["experiences_json"] or "[]"),
        "achievements": json.loads(row["achievements_json"] or "[]"),
    }


def row_to_post(row):
    return {
        "id": row["id"],
        "type": row["type"],
        "category": row["category"],
        "title": row["title"],
        "organizer": row["organizer"],
        "deadline": row["deadline"],
        "deadlineLabel": row["deadline_label"],
        "location": row["location"],
        "prize": row["prize"],
        "description": row["description"],
        "maxSlots": int(row["max_slots"]),
        "memberIds": json.loads(row["member_ids_json"] or "[]"),
        "neededRoles": json.loads(row["needed_roles_json"] or "[]"),
        "saved": bool(row["saved"]),
    }


def row_to_applicant(row):
    return {
        "id": row["id"],
        "applicantId": row["applicant_id"],
        "postId": row["post_id"],
        "roleApplied": row["role_applied"],
        "pitch": row["pitch"],
        "timeAgo": row["time_ago"],
        "status": row["status"],
    }


def row_to_friend_request(row):
    return {
        "id": row["id"],
        "fromUserId": row["from_user_id"],
        "note": row["note"],
        "timeAgo": row["time_ago"],
    }


# ============================================================================
# OPERASI CRUD USERS (AUTH & PROFIL)
# ============================================================================
def upsert_user(user_data):
    now = datetime.now(timezone.utc).isoformat()
    conn = get_db()
    try:
        existing = None
        if user_data.get("google_sub"):
            existing = conn.execute(
                "SELECT * FROM users WHERE google_sub = ?", (user_data["google_sub"],)
            ).fetchone()
        if not existing and user_data.get("email"):
            existing = conn.execute(
                "SELECT * FROM users WHERE lower(email) = lower(?)", (user_data["email"],)
            ).fetchone()

        if existing:
            new_avatar = existing["avatar"] or user_data.get("avatar", "")
            if user_data.get("auth_provider") == "google" and user_data.get("avatar"):
                if not (existing["avatar"] or "").startswith("data:image/"):
                    new_avatar = user_data["avatar"]

            conn.execute(
                """
                UPDATE users
                SET google_sub = COALESCE(?, google_sub),
                    name = CASE WHEN ? != '' AND auth_provider = 'custom' THEN ? ELSE name END,
                    avatar = ?,
                    verified = 1,
                    auth_provider = ?,
                    last_login_at = ?
                WHERE id = ?
                """,
                (
                    user_data.get("google_sub"),
                    user_data.get("name", ""),
                    user_data.get("name", ""),
                    new_avatar,
                    user_data.get("auth_provider", existing["auth_provider"]),
                    now,
                    existing["id"],
                ),
            )
            conn.commit()
            updated = conn.execute("SELECT * FROM users WHERE id = ?", (existing["id"],)).fetchone()
            return row_to_user(updated)

        conn.execute(
            """
            INSERT INTO users (
                id, google_sub, email, name, nim, faculty, major, headline, bio,
                avatar, verified, auth_provider, skills_json, experiences_json,
                achievements_json, created_at, last_login_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                user_data["id"],
                user_data.get("google_sub"),
                user_data["email"],
                user_data["name"],
                user_data.get("nim", ""),
                user_data.get("faculty", "Universitas Indonesia"),
                user_data.get("major", "Mahasiswa Aktif"),
                user_data.get("headline", "Mahasiswa & Kolaborator SINFO."),
                user_data.get("bio", ""),
                user_data.get("avatar", ""),
                1 if user_data.get("verified", True) else 0,
                user_data.get("auth_provider", "google"),
                json.dumps(user_data.get("skills", DEFAULT_SKILLS)),
                json.dumps(user_data.get("experiences", [])),
                json.dumps(user_data.get("achievements", [])),
                now,
                now,
            ),
        )
        conn.commit()
        created = conn.execute("SELECT * FROM users WHERE id = ?", (user_data["id"],)).fetchone()
        return row_to_user(created)
    finally:
        conn.close()


def get_user_by_id(user_id):
    if not user_id:
        return None
    conn = get_db()
    try:
        row = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
        return row_to_user(row)
    finally:
        conn.close()


def get_all_users(search_query=""):
    conn = get_db()
    try:
        rows = conn.execute("SELECT * FROM users ORDER BY last_login_at DESC").fetchall()
        users = [row_to_user(r) for r in rows]
        q = (search_query or "").strip().lower()
        if q:
            users = [
                u for u in users
                if q in u["name"].lower()
                or q in u["email"].lower()
                or q in u["faculty"].lower()
                or q in u["nim"].lower()
            ]
        return users
    finally:
        conn.close()


def delete_user_by_id(user_id):
    conn = get_db()
    try:
        cur = conn.execute("DELETE FROM users WHERE id = ?", (user_id,))
        conn.commit()
        return cur.rowcount > 0
    finally:
        conn.close()


def update_user_profile(user_id, data):
    current = get_user_by_id(user_id)
    if not current:
        return None

    name = (data.get("name") or current["name"]).strip()
    headline = (data.get("headline") if data.get("headline") is not None else current["headline"]).strip()
    faculty = (data.get("faculty") if data.get("faculty") is not None else current["faculty"]).strip()
    major = (data.get("major") if data.get("major") is not None else current["major"]).strip()
    bio = (data.get("bio") if data.get("bio") is not None else current["bio"]).strip()
    avatar = (data.get("avatar") if data.get("avatar") is not None else current["avatar"]).strip()
    new_skill = (data.get("newSkill") or "").strip()

    skills = list(current.get("skills") or [])
    if new_skill:
        skills.append({"name": new_skill, "endorsements": 1, "endorsedByMe": True})

    conn = get_db()
    try:
        conn.execute(
            """
            UPDATE users
            SET name = ?, headline = ?, faculty = ?, major = ?, bio = ?, avatar = ?, skills_json = ?
            WHERE id = ?
            """,
            (name, headline, faculty, major, bio, avatar, json.dumps(skills), user_id),
        )
        conn.commit()
    finally:
        conn.close()

    return get_user_by_id(user_id)


# ============================================================================
# OPERASI CRUD STUDENTS, POSTS, TEAMS, FRIENDS, APPLICANTS, FEEDBACK
# ============================================================================
def get_all_students():
    conn = get_db()
    try:
        rows = conn.execute("SELECT * FROM students ORDER BY id ASC").fetchall()
        return [row_to_student(r) for r in rows]
    finally:
        conn.close()


def get_all_posts():
    conn = get_db()
    try:
        rows = conn.execute("SELECT * FROM posts ORDER BY created_order DESC, id DESC").fetchall()
        return [row_to_post(r) for r in rows]
    finally:
        conn.close()


def get_all_applicants():
    conn = get_db()
    try:
        rows = conn.execute("SELECT * FROM applicants ORDER BY id ASC").fetchall()
        return [row_to_applicant(r) for r in rows]
    finally:
        conn.close()


def get_all_friend_requests():
    conn = get_db()
    try:
        rows = conn.execute("SELECT * FROM friend_requests ORDER BY id ASC").fetchall()
        return [row_to_friend_request(r) for r in rows]
    finally:
        conn.close()


def create_post(post_dict):
    conn = get_db()
    try:
        max_order = conn.execute("SELECT COALESCE(MAX(created_order), 0) FROM posts").fetchone()[0]
        conn.execute(
            """
            INSERT INTO posts (
                id, type, category, title, organizer, deadline, deadline_label,
                location, prize, description, max_slots, member_ids_json,
                needed_roles_json, saved, created_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                post_dict["id"],
                post_dict["type"],
                post_dict["category"],
                post_dict["title"],
                post_dict["organizer"],
                post_dict["deadline"],
                post_dict["deadlineLabel"],
                post_dict["location"],
                post_dict["prize"],
                post_dict["description"],
                int(post_dict["maxSlots"]),
                json.dumps(post_dict["memberIds"]),
                json.dumps(post_dict["neededRoles"]),
                1 if post_dict.get("saved", True) else 0,
                max_order + 1,
            ),
        )
        conn.commit()
        return post_dict
    finally:
        conn.close()


def toggle_post_bookmark(post_id):
    conn = get_db()
    try:
        row = conn.execute("SELECT saved FROM posts WHERE id = ?", (post_id,)).fetchone()
        if not row:
            return None
        new_saved = 0 if row["saved"] else 1
        conn.execute("UPDATE posts SET saved = ? WHERE id = ?", (new_saved, post_id))
        conn.commit()
        return bool(new_saved)
    finally:
        conn.close()


def add_member_to_post(post_id, member_id, auto_save=True):
    conn = get_db()
    try:
        row = conn.execute(
            "SELECT max_slots, member_ids_json, saved FROM posts WHERE id = ?", (post_id,)
        ).fetchone()
        if not row:
            return False, "Kegiatan tidak ditemukan."

        members = json.loads(row["member_ids_json"] or "[]")
        if member_id in members:
            return False, "Sudah tergabung dalam tim ini."
        if len(members) >= int(row["max_slots"]):
            return False, "Slot tim sudah penuh."

        members.append(member_id)
        saved_val = 1 if auto_save else row["saved"]
        conn.execute(
            "UPDATE posts SET member_ids_json = ?, saved = ? WHERE id = ?",
            (json.dumps(members), saved_val, post_id),
        )
        conn.commit()
        return True, "Berhasil bergabung ke tim."
    finally:
        conn.close()


def toggle_skill_endorsement(target_user_id, skill_index):
    conn = get_db()
    try:
        # Cek di tabel users dulu, lalu tabel students
        table = "users"
        row = conn.execute("SELECT skills_json FROM users WHERE id = ?", (target_user_id,)).fetchone()
        if not row:
            table = "students"
            row = conn.execute("SELECT skills_json FROM students WHERE id = ?", (target_user_id,)).fetchone()
        if not row:
            return False

        skills = json.loads(row["skills_json"] or "[]")
        if skill_index < 0 or skill_index >= len(skills):
            return False

        sk = skills[skill_index]
        if sk.get("endorsedByMe"):
            sk["endorsedByMe"] = False
            sk["endorsements"] = max(0, int(sk.get("endorsements", 1)) - 1)
        else:
            sk["endorsedByMe"] = True
            sk["endorsements"] = int(sk.get("endorsements", 0)) + 1

        conn.execute(
            f"UPDATE {table} SET skills_json = ? WHERE id = ?",
            (json.dumps(skills), target_user_id),
        )
        conn.commit()
        return True
    finally:
        conn.close()


def send_friend_request(student_id):
    conn = get_db()
    try:
        cur = conn.execute(
            "UPDATE students SET friend_status = 'pending' WHERE id = ? AND friend_status = 'none'",
            (student_id,),
        )
        conn.commit()
        return cur.rowcount > 0
    finally:
        conn.close()


def respond_friend_request(req_id, action):
    conn = get_db()
    try:
        row = conn.execute(
            "SELECT from_user_id FROM friend_requests WHERE id = ?", (req_id,)
        ).fetchone()
        if not row:
            return False
        if action == "accept":
            conn.execute(
                "UPDATE students SET friend_status = 'connected' WHERE id = ?",
                (row["from_user_id"],),
            )
        conn.execute("DELETE FROM friend_requests WHERE id = ?", (req_id,))
        conn.commit()
        return True
    finally:
        conn.close()


def decide_applicant(app_id, decision):
    conn = get_db()
    try:
        row = conn.execute(
            "SELECT applicant_id, post_id FROM applicants WHERE id = ?", (app_id,)
        ).fetchone()
        if not row:
            return False

        conn.execute("UPDATE applicants SET status = ? WHERE id = ?", (decision, app_id))
        if decision == "accepted":
            post_row = conn.execute(
                "SELECT member_ids_json FROM posts WHERE id = ?", (row["post_id"],)
            ).fetchone()
            if post_row:
                members = json.loads(post_row["member_ids_json"] or "[]")
                if row["applicant_id"] not in members:
                    members.append(row["applicant_id"])
                    conn.execute(
                        "UPDATE posts SET member_ids_json = ? WHERE id = ?",
                        (json.dumps(members), row["post_id"]),
                    )
        conn.commit()
        return True
    finally:
        conn.close()


def save_feedback(name, message):
    now = datetime.now(timezone.utc).isoformat()
    conn = get_db()
    try:
        conn.execute(
            "INSERT INTO feedbacks (name, message, created_at) VALUES (?, ?, ?)",
            (name, message, now),
        )
        conn.commit()
    finally:
        conn.close()


def get_all_feedbacks():
    conn = get_db()
    try:
        rows = conn.execute("SELECT * FROM feedbacks ORDER BY id DESC").fetchall()
        return [
            {
                "id": r["id"],
                "name": r["name"],
                "message": r["message"],
                "createdAt": r["created_at"],
            }
            for r in rows
        ]
    finally:
        conn.close()
