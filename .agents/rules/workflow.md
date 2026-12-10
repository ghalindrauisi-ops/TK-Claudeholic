---
trigger: always_on
description: Aturan kerja, guardrails UI/UX, cara edit aman, urutan testing wajib, dan alur Git/Vercel untuk proyek SI INFO (TK-Claudeholic).
---

# SI INFO (TK-Claudeholic) — Aturan Kerja & Workflow Proyek

## 1. Arsitektur & Batasan Produk (Jangan Dilanggar)
- **Stack Produksi:** Django 6 + Supabase PostgreSQL + WhiteNoise di Vercel (`siinfo.vercel.app`, region `sin1`, entrypoint `config/wsgi.py`, `vercel.json`, `pyproject.toml`, `scripts/vercel_build.py`). File Node/Vite lama (`server.js`, `data/sinfo-store.json`, `src/`, `vite.config.ts`) bukan runtime produksi.
- **Autentikasi Khusus SSO UI (CAS 2.0):** Jangan pernah menambahkan kembali tombol/endpoint Google OAuth maupun form login/register email & password.
- **Upload Media Serverless (Vercel):** Filesystem Vercel bersifat read-only kecuali `/tmp` yang sementara. Upload avatar & sertifikat di Vercel (`IS_VERCEL=True`) wajib disimpan sebagai Base64 Data URL di PostgreSQL (Supabase) (avatar dikompresi klien terlebih dahulu, mis. 320×320 JPEG) disertai fallback otomatis ke inisial bila gambar lama gagal dimuat (404).
- **Kategori Kompetitif vs Non-Kompetitif:**
  - `Lomba & Kompetisi` → memiliki fitur Team Rooms.
  - `Workshop & Seminar` dan `Events` → **tidak boleh** menampilkan atau mengizinkan pembuatan Team Rooms (dijaga di frontend & `core/room_views.py`); tampilkan indikator minat (`X orang tertarik` / `Belum ada yang tertarik`) yang tersinkron langsung dari jumlah user yang melakukan **Save** (`saved_ids`).
- **Explore Attributes & Sorting:** Pertahankan atribut terstruktur `attendance_mode` (`Online`/`Offline`/`Hybrid`), `fee_type` (`Gratis`/`Berbayar`), dan urutan `Terbaru` (`latest`), `Terpopuler` (`popular`, berdasarkan unique viewer `viewed_by`), serta `Tenggat Terdekat` (`deadline`).
- **Domain & Environment Vercel:** Jangan hardcode domain di kode. Pastikan `ALLOWED_HOSTS`, `CSRF_TRUSTED_ORIGINS`, dan `SSO_UI_CALLBACK_URL` tetap mendukung perilaku dinamis untuk `*.vercel.app` (atau diperbarui di Vercel Environment Variables + Redeploy jika memakai custom domain).

## 2. Aturan Ketat UI/UX & Frontend (`public/`)
- **Konsistensi Desain 100%:** Wajib mengikuti sistem desain existing di `public/styles.css` (font `Mona Sans`/inherit, pil `.filter-chip`, tombol, modal, kartu, serta dukungan dark mode dan `html.light`). Jangan pernah memperkenalkan font atau gaya komponen yang tidak seragam.
- **Copywriting Ringkas:** Buat teks toast dan label tetap singkat dan natural (contoh: ganti foto profil cukup `"Foto profil berhasil diperbarui!"`, tanpa tambahan berlebihan seperti `"& tersimpan permanen"`).
- **Konfirmasi Aksi Destruktif:** Semua aksi hapus (hapus teman, hapus postingan, hapus room) wajib melalui modal konfirmasi (`showDeleteConfirmModal`) untuk mencegah salah klik.
- **Anti-Flicker & Smooth Scroll:**
  - Toggle UI lokal (seperti drawer `Riwayat Cover Letter`) wajib memanipulasi class/DOM langsung di tempat tanpa merender ulang seluruh grid dan tanpa memutar ulang animasi kartu.
  - Polling background (`fetchChatUnread`, `loadLeaderRoomRequestsFromApi`, `loadInvitesFromApi`, dll.) wajib membandingkan perubahan data terlebih dahulu sebelum memperbarui UI, dan selalu memanggil render tanpa animasi (`{ animate: false }`).
  - Panel list yang bisa di-scroll (mis. daftar teman & cari teman baru) wajib memakai `data-lenis-prevent` dan `overscroll-behavior: contain` agar scroll tidak dibajak Lenis.
- **Shared State Deduplication:** `state.opportunities` dan `state.allOpportunities` dapat berbagi referensi objek yang sama. Saat mengubah counter secara inkremental (seperti `interestedCount`), deduplikasi target objek memakai `Set` agar tidak terjadi double-increment.

## 3. Cara Edit File, Keamanan & Lingkungan Lokal
- **Hormati Mode Tanya/Inspeksi:** Jika user hanya bertanya atau meminta melihat status/update repo (*"nanya dulu, jgn langsung aksi"*, *"mau lihat saja"*), jalankan perintah read-only saja (`git fetch`, `git diff`, baca file) tanpa mengubah file atau melakukan pull/merge.
- **Kerahasiaan & File Pribadi:**
  - **Dilarang** membaca, mencetak, atau meng-commit `.env` maupun kredensial database (`DATABASE_URL`).
  - **Dilarang** meng-stage atau meng-commit file lokal seperti `.vscode/settings.json` atau `db.sqlite3`.
- **Encoding UTF-8 Tanpa BOM:** Semua file proyek—terutama `requirements.txt` dan `pyproject.toml`—wajib UTF-8 **tanpa BOM**. Jangan gunakan redirect PowerShell `>` untuk menulis file teks karena menghasilkan UTF-16 LE BOM yang mematahkan build Vercel.
- **Sinkronisasi Dependency:** Setiap penambahan/perubahan paket Python wajib disinkronkan di **`requirements.txt` dan `pyproject.toml`** secara bersamaan.
- **Konvensi Shell Windows PowerShell 5.1:**
  - Jangan gunakan `&&` atau `||`; pakai `;` dan cek `$LASTEXITCODE`.
  - Jalankan Git melalui `& "C:\Program Files\Git\cmd\git.exe"` bila `git` belum ada di PATH sesi.
  - Untuk skrip Python inline berisi kutip/kurung kurawal, gunakan here-string yang di-pipe: `$code = @' ... '@; $code | .\venv\Scripts\python.exe -`.
  - Saat menyetel `$env:DATABASE_URL` secara manual di PowerShell, bungkus nilai URL dengan tanda kutip tunggal `'...'` agar karakter `&` tidak diparse sebagai operator PowerShell.

## 4. Urutan Testing & Verifikasi Wajib Sebelum Commit
Jalankan berurutan setiap kali menyelesaikan perubahan kode:
1. **Validasi Django & Migrasi:**
   - `.\venv\Scripts\python.exe manage.py check` (harus 0 issues).
   - `.\venv\Scripts\python.exe manage.py makemigrations --check --dry-run` (pastikan tidak ada perubahan model tanpa file migrasi).
2. **Static Check Frontend (`public/index.html`, `public/app.js`, `public/styles.css`):**
   - Pastikan tidak ada pemanggilan fungsi yang belum terdefinisi pada diff `public/app.js` (mencegah `ReferenceError` yang mematikan seluruh tombol saat `DOMContentLoaded`).
   - Pastikan seluruh ID elemen HTML yang dipakai JS benar-benar ada, tidak hilang akibat merge, dan tidak duplikat di `public/index.html`.
   - Verifikasi sintaks & keseimbangan kurung/string JS (`public/app.js`).
3. **Validasi Build Config (bila `pyproject.toml`, `requirements.txt`, atau `scripts/vercel_build.py` berubah):**
   - Pastikan `pyproject.toml` valid dibaca `tomllib`, tanpa BOM, dependency identik dengan `requirements.txt`, dan `scripts/vercel_build.py` berjalan sukses lokal.
4. **Unit Test Penuh & Staticfiles:**
   - `.\venv\Scripts\python.exe manage.py test core` — seluruh test wajib lulus (`OK`), dan tambahkan regression test di `core/tests.py` untuk setiap bug fix atau fitur backend baru.
   - `.\venv\Scripts\python.exe manage.py collectstatic --dry-run --noinput`.

## 5. Alur Git Branch & Deploy Vercel
1. **Fetch & Audit Update Tim:** Sebelum commit atau sync, jalankan `git fetch --all` dan periksa commit terbaru teman di `origin/main` agar tidak ada regresi merge (seperti elemen HTML yang terhapus, tombol Google yang kembali, atau toast yang berubah).
2. **Commit Terkontrol di `secondchoice`:** Stage hanya file yang relevan secara eksplisit (`git add <file1> <file2> ...`, bukan `git add -A` sembarangan), lalu commit di branch `secondchoice`.
3. **Sinkronisasi `main` Tanpa Force-Push:** Gabungkan tree `secondchoice` ke `main` secara bersih di atas `origin/main` (mis. merge / `commit-tree -p origin/main -p secondchoice`), lalu push `origin secondchoice main`.
4. **Migrasi Otomatis di Vercel:** Build Vercel mengeksekusi `scripts/vercel_build.py` melalui `[tool.vercel.scripts]` di `pyproject.toml` untuk menjalankan `manage.py migrate --noinput` (prioritas `DATABASE_URL_UNPOOLED`, fallback `DATABASE_URL`) diikuti `manage.py collectstatic --noinput`.
