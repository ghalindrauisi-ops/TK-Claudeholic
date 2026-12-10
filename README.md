<div align="center">

# SI INFO — Student Information & Collaboration Hub

**Platform terpusat informasi lomba, workshop, event kampus, dan kolaborasi tim mahasiswa Universitas Indonesia.**  
Dikembangkan oleh **Tim ClaudeHolic** untuk **Tugas Proyek DDP1**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-siinfo.vercel.app-6366f1?style=for-the-badge&logo=vercel&logoColor=white)](https://siinfo.vercel.app)
[![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Django](https://img.shields.io/badge/Django-6.1.3-092E20?style=for-the-badge&logo=django&logoColor=white)](https://www.djangoproject.com/)
[![PostgreSQL](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=0f172a)](https://supabase.com/)
[![Auth](https://img.shields.io/badge/Auth-SSO%20UI%20(CAS%202.0)-FACC15?style=for-the-badge&logoColor=0f172a)](https://sso.ui.ac.id/)

[Live Demo](https://siinfo.vercel.app) • [Fitur Utama](#fitur-utama) • [Arsitektur](#arsitektur--tech-stack) • [Instalasi Lokal](#instalasi--menjalankan-secara-lokal) • [API Endpoints](#ringkasan-api-endpoints) • [Deploy Vercel](#deployment-vercel--supabase-postgresql) • [Tim Kreator](#tim-kreator-claudeholic)

</div>

---

## Ringkasan Proyek

Informasi lomba, hackathon, workshop, dan event mahasiswa sering tersebar di berbagai grup percakapan serta media sosial sehingga tenggat pendaftaran mudah terlewat. Di sisi lain, mencari rekan tim lintas jurusan dengan keahlian yang saling melengkapi masih sulit tanpa direktori portofolio mahasiswa yang terpusat.

**SI INFO** menyatukan kurasi peluang kampus dan kolaborasi tim mahasiswa dalam satu aplikasi web modern berbasis **Django 6 + Supabase PostgreSQL** dengan autentikasi resmi **SSO UI (CAS 2.0)**, antarmuka responsif *frosted glassmorphism* (Dark & Light Mode), dan deployment serverless di **Vercel**.

---

## Fitur Utama

| Modul | Deskripsi |
| :--- | :--- |
| **Autentikasi SSO UI (CAS 2.0)** | Login resmi mahasiswa UI melalui `sso.ui.ac.id/cas2` dengan ekstraksi nama, fakultas/prodi (`kd_org`), dan angkatan otomatis. Sesi Django Admin/superuser non-SSO diisolasi agar tidak tercampur sebagai akun mahasiswa. |
| **Explore Peluang Terstruktur** | Kurasi **Lomba & Kompetisi**, **Workshop & Seminar**, serta **Events** lengkap dengan filter kategori, format kehadiran (`Online` / `Offline` / `Hybrid`), biaya (`Gratis` / `Berbayar`), pencarian teks, pengurutan (`Terbaru`, `Terpopuler` berbasis unique viewer, `Tenggat Terdekat`), auto-close tenggat lewat, dan CRUD peluang. |
| **Competition Team Rooms** | Khusus kategori **Lomba & Kompetisi**: buka room pencarian tim, atur slot & peran yang dicari, ajukan *Request to Join* dengan *cover letter*, terima/tolak pelamar, undang teman, kelola anggota (`kick` / `leave`), serta **Group Room Chat**. Kategori non-kompetitif menampilkan indikator minat real-time (`X orang tertarik`) yang tersinkron dari fitur *Save*. |
| **Smart Teammate Matching** | Algoritma rekomendasi rekan tim (`45%–99% Cocok`) berdasarkan kesamaan minat, keahlian pelengkap (*complementary skills*), kolaborasi lintas jurusan/universitas, dan portofolio prestasi, dilengkapi alur *Panda Warning* serta pengiriman & respons ajakan kolaborasi. |
| **Jaringan Teman, DM & Notifikasi** | Pencarian mahasiswa nyata, sistem pertemanan 2 arah (kirim, terima, tolak, hapus), *Direct Message* (DM) dengan indikator pesan belum dibaca, dan popover notifikasi real-time. |
| **Save & Kalender Tenggat** | Simpan peluang favorit ke daftar pribadi lengkap dengan hitung mundur tenggat langsung dan kalender bulanan interaktif. |
| **Portofolio & Media Serverless** | Profil mahasiswa lengkap (universitas, jurusan, angkatan, bio, tautan LinkedIn/GitHub/Portfolio, kustomisasi frame & aksen avatar, minat, keahlian, prestasi) dengan unggah foto profil (`PNG/JPG/WebP`) & sertifikat (`PNG/JPG/WebP/PDF`, maks. 2 MB) yang disimpan permanen sebagai Base64 Data URL di Supabase PostgreSQL saat berjalan di Vercel. |
| **Halaman Kreator & Feedback** | Halaman `ClaudeHolic.html` yang menampilkan profil tim pengembang beserta papan masukan komunitas tersimpan di database. |

---

## Arsitektur & Tech Stack

```mermaid
flowchart LR
    Client["Browser / Mobile Web<br/>(HTML5, CSS3 Glassmorphism, Vanilla JS,<br/>GSAP, Lenis)"]
    SSO["SSO UI<br/>(CAS 2.0 serviceValidate)"]
    App["Django 6 WSGI App<br/>(Vercel sin1 + WhiteNoise)"]
    DB[("Supabase PostgreSQL<br/>(Prod Pooler) / SQLite (Lokal)")]

    Client -->|"REST JSON + Session Cookie"| App
    Client -->|"Login / Callback"| SSO
    SSO -->|"Ticket Validation"| App
    App -->|"Django ORM + Auto-Migrate"| DB
```

### Stack Teknologi

- **Backend:** Python `3.12`, Django `6.1.3`, WhiteNoise `6.9.0`, `requests`, `dj-database-url`, `python-dotenv`
- **Database:** Supabase PostgreSQL (`psycopg[binary] 3.3.9`, dukungan penuh PgBouncer Transaction Pooler `:6543` & Session Pooler `:5432`) untuk produksi; SQLite (`db.sqlite3`) otomatis untuk development lokal
- **Autentikasi:** SSO UI CAS 2.0 + Django Session Authentication
- **Frontend:** HTML5, CSS3 (*Dark & Light Mode*, responsif semua ukuran layar), Vanilla JavaScript, GSAP + ScrollTrigger, Lenis Smooth Scroll, Tailwind CSS (`ClaudeHolic.html`)
- **Hosting & CI/CD:** Vercel (`framework: django`, region `sin1`, auto-migrate & collectstatic melalui `scripts/vercel_build.py`)

---

## Struktur Direktori

```text
TK-Claudeholic/
├── config/                     # Konfigurasi proyek Django (settings, urls, wsgi, asgi)
├── core/                       # Aplikasi utama backend SI INFO
│   ├── models.py               # 11 model ORM (Opportunity, Room, StudentProfile, Friendship, dll.)
│   ├── views.py                # Auth session, CRUD opportunities, friends, dan isolasi admin
│   ├── sso_ui.py               # Integrasi SSO UI CAS 2.0 (login, callback, logout)
│   ├── room_views.py           # Manajemen Team Rooms & undangan room
│   ├── join_views.py           # Pengajuan & keputusan Request to Join (cover letter)
│   ├── match_views.py          # Smart Teammate Matching & User Discovery
│   ├── chat_views.py           # Group Room Chat & Direct Messages
│   ├── notification_views.py   # Daftar & penandaan notifikasi
│   ├── upload_views.py         # Upload avatar & sertifikat (disk lokal / Base64 DB di Vercel)
│   ├── extra_views.py          # Bootstrap snapshot, feedback komunitas, profil publik, unread DM
│   ├── middleware.py           # Public asset fallback & CORS helper
│   ├── admin.py                # Konfigurasi panel Django Admin
│   ├── urls.py                 # Routing halaman & REST API
│   └── tests.py                # Unit & regression test otomatis
├── public/                     # Aset frontend produksi (index.html, ClaudeHolic.html, app.js, styles.css)
├── scripts/
│   └── vercel_build.py         # Hook build Vercel (migrate --noinput & collectstatic --noinput)
├── manage.py                   # CLI Django
├── pyproject.toml              # Metadata proyek, dependency, & entrypoint Vercel
├── requirements.txt            # Daftar dependency Python (sinkron dengan pyproject.toml)
└── vercel.json                 # Konfigurasi framework & region Vercel (sin1)
```

> **Catatan:** Runtime produksi dikendalikan sepenuhnya oleh **Django (`config/wsgi.py`)** dengan aset frontend di folder `public/`.

### Model Database (`core/models.py`)

`StudentProfile` • `Opportunity` • `Room` • `RoomInvite` • `RoomJoinRequest` • `RoomMessage` • `DirectMessage` • `Friendship` • `MatchInvite` • `Notification` • `Feedback`

---

## Instalasi & Menjalankan Secara Lokal

### Prasyarat

- **Python 3.12** (`>=3.12,<3.13`)
- **Git**

### 1. Clone Repository

```bash
git clone https://github.com/ghalindrauisi-ops/TK-Claudeholic.git
cd TK-Claudeholic
```

### 2. Buat Virtual Environment & Install Dependency

**Windows (PowerShell):**

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

**macOS / Linux:**

```bash
python3.12 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 3. Konfigurasi Environment (`.env`)

Secara default di lokal, aplikasi otomatis menggunakan **SQLite (`db.sqlite3`)** tanpa perlu setup database eksternal. Jika ingin menimpa konfigurasi atau memakai PostgreSQL lokal/Supabase, buat file `.env` di root proyek:

```env
SECRET_KEY=ganti-dengan-secret-key-acak-anda
DEBUG=True
ALLOWED_HOSTS=127.0.0.1,localhost

# Opsional: kosongkan untuk memakai SQLite lokal, atau isi URI Session Pooler Supabase (port 5432)
# DATABASE_URL=postgresql://postgres.<project-ref>:<password>@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres?sslmode=require

# Opsional: konfigurasi SSO UI (default mengarah ke https://sso.ui.ac.id/cas2)
SSO_UI_SERVER_URL=https://sso.ui.ac.id/cas2
# SSO_UI_CALLBACK_URL=http://127.0.0.1:8000/api/auth/sso/callback
```

### 4. Migrasi Database & Jalankan Server

```bash
python manage.py migrate
python manage.py runserver
```

Buka browser di **`http://127.0.0.1:8000/`**.

*(Opsional)* Untuk mengakses Django Admin di `http://127.0.0.1:8000/admin/`:

```bash
python manage.py createsuperuser
```

---

## Ringkasan API Endpoints

<details>
<summary><strong>Lihat daftar lengkap endpoint REST API (<code>core/urls.py</code>)</strong></summary>

| Kategori | Method & Endpoint | Fungsi |
| :--- | :--- | :--- |
| **Autentikasi & Profil** | `GET /api/auth/config`, `GET /api/auth/me`, `POST /api/auth/logout` | Konfigurasi auth, cek sesi aktif, logout |
| | `GET /api/auth/sso/login`, `GET /api/auth/sso/callback`, `GET /api/auth/sso/logout` | Alur login/logout resmi SSO UI CAS 2.0 |
| | `POST /api/user/sync`, `GET /api/users/profile` | Sinkronisasi & tampilan profil mahasiswa |
| **Opportunities** | `GET, POST /api/opportunities` | Daftar (filter/sort/search) & publikasi peluang baru |
| | `GET, PATCH, DELETE /api/opportunities/<id>` | Detail, edit, dan hapus peluang |
| | `POST /api/opportunities/<id>/view` | Pencatatan kunjungan unik untuk urutan *Terpopuler* |
| **Team Rooms** | `GET, POST /api/rooms`, `GET, PATCH, DELETE /api/rooms/<id>` | Kelola room kompetisi |
| | `POST /api/rooms/<id>/join`, `GET /api/rooms/<id>/requests` | Kirim & lihat *cover letter* pelamar |
| | `POST /api/rooms/<id>/requests/<req_id>/decide` | Terima/tolak pelamar oleh ketua room |
| | `POST /api/rooms/<id>/invite`, `GET /api/invites`, `POST /api/invites/<id>/respond` | Undangan room & respons undangan |
| | `POST /api/rooms/<id>/leave`, `POST /api/rooms/<id>/kick`, `POST /api/rooms/<id>/chat-toggle` | Manajemen keanggotaan & buka/tutup chat room |
| **Smart Match & Teman** | `GET /api/match`, `POST /api/match/invite`, `GET /api/match/invites` | Rekomendasi rekan tim & ajakan kolaborasi |
| | `GET /api/users/discover` | Pencarian mahasiswa nyata |
| | `GET /api/friends/`, `POST /api/friends/request/`, `POST /api/friends/<id>/accept\|reject\|remove/`, `POST /api/friends/remove` | Sistem pertemanan 2 arah |
| **Chat & Notifikasi** | `GET, POST /api/rooms/<id>/messages`, `GET, POST /api/dm/<email>`, `GET /api/chat/unread` | Group Room Chat, Direct Message, & counter belum dibaca |
| | `GET /api/notifications`, `POST /api/notifications/read` | Daftar notifikasi & tandai dibaca |
| **Media & Lainnya** | `POST /api/upload/avatar`, `POST /api/upload/certificate` | Unggah foto profil & sertifikat (maks. 2 MB) |
| | `GET /api/bootstrap`, `GET, POST /api/feedback` | Snapshot data awal & pesan masukan komunitas |

</details>

---

## Testing & Verifikasi

Jalankan rangkaian pemeriksaan sebelum melakukan commit atau deploy:

```bash
# 1. Validasi konfigurasi Django & status migrasi
python manage.py check
python manage.py makemigrations --check --dry-run

# 2. Jalankan seluruh unit & regression test
python manage.py test core

# 3. Simulasi pengumpulan static files produksi
python manage.py collectstatic --dry-run --noinput
```

---

## Deployment (Vercel + Supabase PostgreSQL)

Proyek ini dikonfigurasi untuk langsung berjalan di **Vercel** (`vercel.json` + `pyproject.toml`) dengan **Supabase PostgreSQL** (disarankan region `ap-southeast-1` / Singapore agar satu wilayah dengan Vercel `sin1`):

1. Hubungkan repository GitHub ini ke proyek Vercel.
2. Atur **Environment Variables** berikut di Dashboard Vercel:

| Variable | Keterangan |
| :--- | :--- |
| `SECRET_KEY` | Secret key produksi Django yang panjang & acak |
| `DEBUG` | `False` |
| `DATABASE_URL` | URI **Supabase Transaction Pooler (`port 6543`)** atau Session Pooler (`port 5432`) dengan `?sslmode=require` (`config/settings.py` otomatis menyetel `CONN_MAX_AGE=0`, `DISABLE_SERVER_SIDE_CURSORS=True`, dan `prepare_threshold=None` untuk PgBouncer + `psycopg` 3) |
| `DATABASE_URL_UNPOOLED` | URI **Supabase Session Pooler IPv4 (`aws-0-<region>.pooler.supabase.com:5432`)** dengan `?sslmode=require` untuk menjalankan migrasi saat build *(hindari Direct Connection `db.<ref>.supabase.co` yang IPv6-only di container build Vercel)* |
| `ALLOWED_HOSTS` | Opsional (otomatis mendukung `*.vercel.app`; isi jika memakai custom domain) |
| `CSRF_TRUSTED_ORIGINS` | Opsional (otomatis mendukung `https://*.vercel.app`) |
| `SSO_UI_CALLBACK_URL` | Opsional; default dibangun dinamis dari domain aktif |

3. Saat proses build berjalan, Vercel mengeksekusi `[tool.vercel.scripts]` → `python scripts/vercel_build.py` yang otomatis menjalankan:
   - `python manage.py migrate --noinput` (memakai `DATABASE_URL_UNPOOLED` jika ada, fallback ke `DATABASE_URL`)
   - `python manage.py collectstatic --noinput`

---

## Tim Kreator (ClaudeHolic)

| Nama | Peran | Instagram |
| :--- | :--- | :--- |
| **Kisa** | UI/UX Designer & Research | [@kallmtra_](https://www.instagram.com/kallmtra_/) |
| **Cindy** | Product Architect & Frontend | [@chlyvr](https://instagram.com/chlyvr/) |
| **Ghalindra** | Backend & System Integration | [@ghalindra.arkan](https://www.instagram.com/ghalindra.arkan/) |

---

<div align="center">
  Dibuat dengan dedikasi oleh <strong>Tim ClaudeHolic</strong> · Fakultas Ilmu Komputer / Universitas Indonesia
</div>
  