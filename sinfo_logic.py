"""
Logika bisnis & algoritma inti SINFO. dalam bahasa Python (DDP1).
Mencakup perhitungan countdown deadline, matchmaking score lintas fakultas,
format tanggal Bahasa Indonesia, serta filter & sorting kegiatan.
"""

from datetime import datetime

BULAN_ID = [
    "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
    "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
]


def parse_iso_datetime(iso_str):
    """Mengubah string ISO datetime menjadi objek datetime Python."""
    if not iso_str:
        return None
    try:
        cleaned = str(iso_str).replace("Z", "")
        return datetime.fromisoformat(cleaned)
    except ValueError:
        return None


def format_deadline_label(iso_str):
    """Memformat tanggal deadline ke bentuk '2 Des 2026 • 23:59 WIB'."""
    dt = parse_iso_datetime(iso_str)
    if not dt:
        return str(iso_str or "Segera")
    bulan = BULAN_ID[dt.month - 1]
    return f"{dt.day} {bulan} {dt.year} • {dt.strftime('%H:%M')} WIB"


def hitung_countdown(deadline_iso):
    """
    Menghitung sisa waktu menuju deadline dan menandai apakah mendesak (<= 72 jam).
    """
    target = parse_iso_datetime(deadline_iso)
    if not target:
        return {"label": "Segera", "urgent": False}

    selisih = target - datetime.now()
    total_detik = int(selisih.total_seconds())
    if total_detik <= 0:
        return {"label": "Tenggat Terlewat", "urgent": True}

    total_jam = total_detik // 3600
    hari = total_jam // 24
    jam = total_jam % 24

    if hari > 0:
        label = f"{hari} hari {jam} jam lagi"
    else:
        label = f"{jam} jam lagi (Mendesak!)"

    return {"label": label, "urgent": total_jam <= 72}


def hitung_match_score(current_user, student):
    """
    Algoritma Matchmaking Tim (Python):
    Menghitung persentase kecocokan kolaborasi (70% - 99%) antara user aktif dan mahasiswa lain.
    - Bonus lintas fakultas (+12) karena tim lomba multidisiplin lebih kuat.
    - Bonus keahlian komplementer (+4 per skill berbeda yang dimiliki rekan).
    - Bonus reputasi endorsement (+1 per 10 endorsement).
    """
    skor = 72

    user_faculty = (current_user or {}).get("faculty", "").strip().lower()
    student_faculty = (student.get("faculty") or "").strip().lower()
    if user_faculty and student_faculty and user_faculty != student_faculty:
        skor += 12

    user_skills = {
        (sk.get("name") or "").strip().lower()
        for sk in (current_user or {}).get("skills", [])
    }
    student_skills = student.get("skills", [])

    total_endorse = 0
    for sk in student_skills:
        nama_skill = (sk.get("name") or "").strip().lower()
        total_endorse += int(sk.get("endorsements") or 0)
        if nama_skill and nama_skill not in user_skills:
            skor += 4

    skor += min(6, total_endorse // 10)
    return max(70, min(99, skor))


def filter_dan_urutkan_posts(posts, post_type="", query="", sort_mode="default"):
    """Menyaring daftar postingan berdasarkan jenis & kata kunci, lalu mengurutkannya."""
    hasil = []
    kata_kunci = (query or "").strip().lower()
    jenis = (post_type or "").strip().lower()

    for post in posts:
        if jenis and post.get("type", "").lower() != jenis:
            continue

        if kata_kunci:
            gabungan = " ".join([
                post.get("title", ""),
                post.get("category", ""),
                post.get("description", ""),
                post.get("organizer", ""),
                " ".join(post.get("neededRoles", [])),
            ]).lower()
            if kata_kunci not in gabungan:
                continue

        hasil.append(post)

    if sort_mode == "deadline":
        hasil.sort(key=lambda p: p.get("deadline") or "9999-12-31")
    elif sort_mode == "slots":
        hasil.sort(
            key=lambda p: max(0, int(p.get("maxSlots", 1)) - len(p.get("memberIds", []))),
            reverse=True,
        )

    return hasil


def enrich_snapshot(current_user, students, posts, applicants, friend_requests, config):
    """
    Melengkapi data mentah dari database dengan hasil perhitungan Python:
    - matchScore tiap mahasiswa
    - countdownInfo tiap lomba/workshop/event
    - ringkasan statistik & notifikasi
    """
    enriched_students = []
    for s in students:
        item = dict(s)
        item["matchScore"] = hitung_match_score(current_user, item)
        enriched_students.append(item)

    enriched_posts = []
    for p in posts:
        item = dict(p)
        item["countdownInfo"] = hitung_countdown(item.get("deadline"))
        enriched_posts.append(item)

    pending_applicants = sum(1 for a in applicants if a.get("status") == "pending")
    saved_posts = sum(1 for p in enriched_posts if p.get("saved"))
    pending_friends = len(friend_requests)

    return {
        "currentUser": current_user,
        "students": enriched_students,
        "posts": enriched_posts,
        "applicants": applicants,
        "friendRequests": friend_requests,
        "config": config,
        "stats": {
            "totalPosts": len(enriched_posts),
            "pendingApplicants": pending_applicants,
            "savedPosts": saved_posts,
            "pendingFriends": pending_friends,
            "totalNotifications": pending_applicants + saved_posts + pending_friends,
        },
    }
