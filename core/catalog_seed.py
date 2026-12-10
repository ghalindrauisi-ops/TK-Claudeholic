"""
Katalog awal 18 peluang mahasiswa SI INFO (Lomba & Kompetisi, Workshop & Seminar, Events)
untuk di-seed secara idempoten ke database PostgreSQL (Supabase) / SQLite.
Judul diselaraskan persis dengan FALLBACK_OPPORTUNITIES di public/app.js agar
deduplikasi di frontend otomatis memetakan semua kartu Explore ke record DB nyata.
"""

from datetime import timedelta

from django.utils import timezone

from .models import Opportunity

# Offset +14 hari agar seluruh katalog awal aktif penuh selama masa penggunaan/demo
# sambil tetap mempertahankan urutan tenggat relatif antar kegiatan.
_DEADLINE_BUFFER_DAYS = 14

INITIAL_CATALOG_OPPORTUNITIES = [
    {
        "fallback_id": "opp-1",
        "title": "GEMASTIK XVIII — Divisi Pengembangan Perangkat Lunak & UX",
        "category": "Lomba & Kompetisi",
        "organizer": "Kemendikbudristek & Puspresnas",
        "format": "Hybrid • Gratis",
        "attendance_mode": "hybrid",
        "fee_type": "gratis",
        "days_from_now": 4,
        "hours_from_now": 11,
        "registration_url": "https://gemastik.kemdiktisaintek.go.id/",
        "description": "Pagelaran Mahasiswa Nasional bidang TIK resmi Kemdiktisaintek untuk inovasi perangkat lunak, UI/UX, keamanan siber, dan data mining.",
        "benefits": [
            "Sertifikat Nasional & Rekomendasi Talenta Nasional",
            "Total Uang Pembinaan Rp 45.000.000",
            "Fast-track magang mitra teknologi BUMN",
        ],
    },
    {
        "fallback_id": "opp-2",
        "title": "National Business Case Competition: Sustainable Green Economy",
        "category": "Lomba & Kompetisi",
        "organizer": "FEB Universitas Indonesia",
        "format": "Offline Depok • Rp 150.000/tim",
        "attendance_mode": "offline",
        "fee_type": "berbayar",
        "days_from_now": 6,
        "hours_from_now": 5,
        "registration_url": "https://infolomba.id/",
        "description": "Kompetisi studi kasus bisnis berkelanjutan bagi mahasiswa lintas jurusan untuk merancang strategi ESG dan ekonomi hijau.",
        "benefits": [
            "Mentoring eksklusif konsultan McKinsey & BCG",
            "Hadiah Utama Rp 25.000.000 + Trofi",
            "Networking Dinner bersama C-Level",
        ],
    },
    {
        "fallback_id": "opp-3",
        "title": "Intensive Workshop: Applied AI & LLM Product Engineering",
        "category": "Workshop & Seminar",
        "organizer": "Google Developer Groups Indonesia",
        "format": "Online Live • Gratis",
        "attendance_mode": "online",
        "fee_type": "gratis",
        "days_from_now": 2,
        "hours_from_now": 14,
        "registration_url": "https://gdg.community.dev/",
        "description": "Workshop praktik membangun aplikasi AI modern berbasis LLM, RAG, dan cloud deployment bersama komunitas developer kampus.",
        "benefits": [
            "E-Sertifikat Resmi & Kredit Cloud $50",
            "Hands-on membangun aplikasi RAG & Agent",
            "Portfolio Project Review langsung oleh GDE",
        ],
    },
    {
        "fallback_id": "opp-4",
        "title": "Seminar Nasional Karier & Beasiswa LPDP Lintas Disiplin",
        "category": "Workshop & Seminar",
        "organizer": "BEM Universitas Gadjah Mada & LPDP",
        "format": "Hybrid Yogyakarta • Gratis",
        "attendance_mode": "hybrid",
        "fee_type": "gratis",
        "days_from_now": 5,
        "hours_from_now": 9,
        "registration_url": "https://beasiswalpdp.kemenkeu.go.id/",
        "description": "Sesi persiapan studi lanjut dalam dan luar negeri bersama awardee LPDP meliputi strategi esai, LoA, dan wawancara substansi.",
        "benefits": [
            "Bedah Esai & Simulasi Wawancara Beasiswa",
            "Sertifikat SKP & Modul Panduan Studi",
            "Sesi Tanya Jawab Awardee Top 20 Dunia",
        ],
    },
    {
        "fallback_id": "opp-5",
        "title": "UI Innovation & Startup Career Expo 2026",
        "category": "Events",
        "organizer": "Direktorat Inovasi & Science Techno Park",
        "format": "Offline Balairung • Gratis",
        "attendance_mode": "offline",
        "fee_type": "gratis",
        "days_from_now": 8,
        "hours_from_now": 3,
        "registration_url": "https://digistartelkom.id/",
        "description": "Pameran karier teknologi, demo day startup mahasiswa, serta sesi rekrutmen magang dan full-time dari puluhan perusahaan mitra.",
        "benefits": [
            "Walk-in Interview 45+ Perusahaan Teknologi",
            "Demo Day Startup Mahasiswa & Booth Inkubator",
            "Free CV Review & LinkedIn Headshot Studio",
        ],
    },
    {
        "fallback_id": "opp-6",
        "title": "Indonesia Student Tech Summit & Hackathon Showcase",
        "category": "Events",
        "organizer": "Komunitas Mahasiswa Teknologi Nusantara",
        "format": "Offline Jakarta • Gratis",
        "attendance_mode": "offline",
        "fee_type": "gratis",
        "days_from_now": 10,
        "hours_from_now": 18,
        "registration_url": "https://www.its.ac.id/",
        "description": "Konferensi tahunan mahasiswa teknologi se-Indonesia berisi panel industri, pameran proyek inovatif, dan jejaring kolaborasi riset.",
        "benefits": [
            "Akses Seluruh Keynote Panel & Tech Talk",
            "Merchandise Eksklusif & E-Certificate",
            "Kolaborasi Lintas Kampus Se-Indonesia",
        ],
    },
    {
        "fallback_id": "opp-7",
        "title": "COMPFEST — Business-IT Case, AI Innovation & Software Engineering",
        "category": "Lomba & Kompetisi",
        "organizer": "Fasilkom Universitas Indonesia",
        "format": "Hybrid Depok • Gratis",
        "attendance_mode": "hybrid",
        "fee_type": "gratis",
        "days_from_now": 7,
        "hours_from_now": 10,
        "registration_url": "https://compfest.id/",
        "description": "Ajang IT mahasiswa terbesar di Indonesia oleh Fasilkom UI dengan cabang Business-IT Case, AI Innovation Challenge, CTF, Data Analytics, dan Software Engineering.",
        "benefits": [
            "Hadiah Puluhan Juta Rupiah & Sertifikat Nasional",
            "Mentoring Teknis dari Praktisi Tech Unicorn",
            "Akses Academy & Networking Eksklusif COMPFEST",
        ],
    },
    {
        "fallback_id": "opp-8",
        "title": "ARKAVIDIA — Hackvidia, Datavidia & UXvidia Nasional",
        "category": "Lomba & Kompetisi",
        "organizer": "HMIF Institut Teknologi Bandung (ITB)",
        "format": "Hybrid Bandung • Gratis",
        "attendance_mode": "hybrid",
        "fee_type": "gratis",
        "days_from_now": 9,
        "hours_from_now": 14,
        "registration_url": "https://arkavidia.com/",
        "description": "Festival dan kompetisi IT nasional dari Himpunan Mahasiswa Informatika ITB mencakup hackathon Hackvidia, sains data Datavidia, serta desain UI/UX UXvidia.",
        "benefits": [
            "Total Hadiah Kompetisi Nasional & Trofi HMIF ITB",
            "Workshop Persiapan & Feedback Juri Industri",
            "Sertifikat Finalis dan Pemenang Nasional",
        ],
    },
    {
        "fallback_id": "opp-9",
        "title": "FIND IT! UGM — Hackathon, Data Analytics & UX Competition",
        "category": "Lomba & Kompetisi",
        "organizer": "Ilmu Komputer & KMTETI FMIPA UGM",
        "format": "Hybrid Yogyakarta • Gratis",
        "attendance_mode": "hybrid",
        "fee_type": "gratis",
        "days_from_now": 11,
        "hours_from_now": 8,
        "registration_url": "https://www.find-it.id/",
        "description": "Future Innovation and Discovery IT (FIND IT!) UGM menghadirkan kompetisi nasional Hackathon, Data Analytics, Competitive Programming, dan UX Design.",
        "benefits": [
            "Uang Pembinaan Jutaan Rupiah & E-Sertifikat",
            "Webinar Persiapan Karier & Teknologi Gratis",
            "Babak Final Luring di Kampus UGM Yogyakarta",
        ],
    },
    {
        "fallback_id": "opp-10",
        "title": "SCHEMATICS ITS — National Programming & Logic Competition",
        "category": "Lomba & Kompetisi",
        "organizer": "HMTC Teknik Informatika ITS Surabaya",
        "format": "Hybrid Surabaya • Rp 120.000/tim",
        "attendance_mode": "hybrid",
        "fee_type": "berbayar",
        "days_from_now": 12,
        "hours_from_now": 15,
        "registration_url": "https://schematics-its.com/",
        "description": "Ajang kompetisi algoritmik, pemrograman (NPC), logika (NLC), dan business startup (BST) berskala nasional dari Teknik Informatika ITS.",
        "benefits": [
            "Total Hadiah Nasional & Golden Ticket Informatika",
            "Tryout & Pembahasan Soal Pemrograman Kompetitif",
            "Akses Rangkaian Seminar Teknologi Schematics REEVA",
        ],
    },
    {
        "fallback_id": "opp-11",
        "title": "Garuda Hacks — National Student Hackathon Indonesia",
        "category": "Lomba & Kompetisi",
        "organizer": "Garuda Hacks Indonesia",
        "format": "Hybrid Jakarta • Gratis",
        "attendance_mode": "hybrid",
        "fee_type": "gratis",
        "days_from_now": 13,
        "hours_from_now": 12,
        "registration_url": "https://garudahacks.com/",
        "description": "Hackathon mahasiswa independen berskala internasional di Indonesia untuk membangun purwarupa produk digital berdampak sosial dalam 36 jam.",
        "benefits": [
            "Hadiah Utama & Sponsor Track Prizes",
            "Mentorship 1-on-1 bersama Engineer Global",
            "Gratis Makan, Swag Eksklusif & Sertifikat",
        ],
    },
    {
        "fallback_id": "opp-12",
        "title": "AI Talent Factory & Digital Talent Scholarship (DTS)",
        "category": "Workshop & Seminar",
        "organizer": "BPSDM Kementerian Komdigi RI x UGM",
        "format": "Online Live • Gratis",
        "attendance_mode": "online",
        "fee_type": "gratis",
        "days_from_now": 3,
        "hours_from_now": 16,
        "registration_url": "https://digitalent.komdigi.go.id/",
        "description": "Program pelatihan intensif talenta digital dan kecerdasan artifisial resmi Kementerian Komunikasi dan Digital RI jalur Data Science, Deep Learning, dan LLM.",
        "benefits": [
            "Pelatihan Gratis & Sertifikat Resmi Komdigi RI",
            "Kurikulum AI, Cloud & Data Engineering Berstandar Industri",
            "Peluang Konversi SKS & Jejaring Rekrutmen Mitra",
        ],
    },
    {
        "fallback_id": "opp-13",
        "title": "Digistar Connect — Workshop Karier Digital, AI & Product",
        "category": "Workshop & Seminar",
        "organizer": "Telkom Indonesia x Kampus Nusantara",
        "format": "Hybrid Nasional • Gratis",
        "attendance_mode": "hybrid",
        "fee_type": "gratis",
        "days_from_now": 7,
        "hours_from_now": 4,
        "registration_url": "https://digistartelkom.id/",
        "description": "Rangkaian seminar karier digital, mentoring mahasiswa, dan workshop pengembangan produk teknologi bersama praktisi Telkom Indonesia.",
        "benefits": [
            "E-Sertifikat Resmi Program Digistar Telkom",
            "Akses Komunitas Talenta Muda & Peluang Magang",
            "Sesi Bedah Portofolio UI/UX, Data, & Software",
        ],
    },
    {
        "fallback_id": "opp-14",
        "title": "TechInsight AI — Seminar & Workshop Kecerdasan Artifisial Mahasiswa",
        "category": "Workshop & Seminar",
        "organizer": "Himatech Vokasi Universitas Airlangga (UNAIR)",
        "format": "Hybrid Surabaya • Gratis",
        "attendance_mode": "hybrid",
        "fee_type": "gratis",
        "days_from_now": 9,
        "hours_from_now": 6,
        "registration_url": "https://vokasi.unair.ac.id/",
        "description": "Seminar nasional dan workshop praktik AI terapan dari Fakultas Vokasi Universitas Airlangga untuk membekali mahasiswa menghadapi transformasi digital.",
        "benefits": [
            "Sertifikat Seminar Nasional & Modul AI Terapan",
            "Studi Kasus Implementasi AI untuk Industri Indonesia",
            "Sesi Diskusi Terbuka dengan Praktisi & Akademisi",
        ],
    },
    {
        "fallback_id": "opp-15",
        "title": "BNCC TechnoScape — Hackathon, TechnoSummit & Tech Workshop",
        "category": "Events",
        "organizer": "Bina Nusantara Computer Club (BNCC)",
        "format": "Hybrid Jakarta • Gratis",
        "attendance_mode": "hybrid",
        "fee_type": "gratis",
        "days_from_now": 14,
        "hours_from_now": 10,
        "registration_url": "https://technoscape.id/",
        "description": "Event teknologi tahunan terbesar BNCC yang menggabungkan konferensi TechnoSummit, Developer Workshop, dan Hackathon inovasi fintech & AI.",
        "benefits": [
            "Akses Konferensi TechnoSummit & Networking Booth",
            "Sertifikat Resmi & Rekaman Sesi Pembicara Industri",
            "Peluang Kolaborasi Tim Hackathon Lintas Kampus",
        ],
    },
    {
        "fallback_id": "opp-16",
        "title": "Innovative Academy UGM — Startup Incubation & Demo Day Showcase",
        "category": "Events",
        "organizer": "Innovative Academy Universitas Gadjah Mada",
        "format": "Hybrid Yogyakarta • Gratis",
        "attendance_mode": "hybrid",
        "fee_type": "gratis",
        "days_from_now": 15,
        "hours_from_now": 14,
        "registration_url": "https://iaugm.id/",
        "description": "Program inkubasi startup digital mahasiswa dan showcase Demo Day oleh Innovative Academy UGM lengkap dengan mentoring founder dan validasi pasar.",
        "benefits": [
            "Inkubasi Bisnis & Mentoring Ekosistem Startup UGM",
            "Kesempatan Pitching di Hadapan Angel Investor & Mitra",
            "Akses Co-Working Space & Jejaring Founder Kampus",
        ],
    },
    {
        "fallback_id": "opp-17",
        "title": "Nusantara Smart Campus UI/UX & Product Design Challenge",
        "category": "Lomba & Kompetisi",
        "organizer": "Aliansi Mahasiswa Desain & Teknologi Indonesia",
        "format": "Online Nasional • Gratis",
        "attendance_mode": "online",
        "fee_type": "gratis",
        "days_from_now": 16,
        "hours_from_now": 11,
        "registration_url": "https://infolomba.id/",
        "description": "Kompetisi perancangan antarmuka aplikasi kampus pintar (Smart Campus) berbasis riset pengguna, prototipe Figma interaktif, dan aksesibilitas.",
        "benefits": [
            "Total Hadiah Rp 15.000.000 & Trophy Juara",
            "Portfolio Review oleh Senior Product Designer",
            "Sertifikat Nasional Seluruh Peserta Terdaftar",
        ],
    },
    {
        "fallback_id": "opp-18",
        "title": "Festival Riset, Inovasi Sosial & Expo UKM Kampus Indonesia",
        "category": "Events",
        "organizer": "Forum Riset & Inkubator Mahasiswa Nasional",
        "format": "Offline Bandung • Gratis",
        "attendance_mode": "offline",
        "fee_type": "gratis",
        "days_from_now": 18,
        "hours_from_now": 9,
        "registration_url": "https://itb.ac.id/",
        "description": "Pameran poster riset terapan, bazar inovasi sosial mahasiswa, dan temu komunitas riset lintas fakultas untuk membuka peluang kolaborasi PKM & hibah.",
        "benefits": [
            "Pameran Proyek Riset & Booth Kolaborasi Lintas Kampus",
            "Sesi Klinik Proposal Hibah & Pengabdian Masyarakat",
            "E-Sertifikat Partisipasi & Networking Dinner",
        ],
    },
]

CATALOG_BY_FALLBACK_ID = {item["fallback_id"]: item for item in INITIAL_CATALOG_OPPORTUNITIES}


def _create_opportunity_from_catalog(item: dict) -> Opportunity:
    now = timezone.now()
    deadline = now + timedelta(
        days=int(item["days_from_now"]) + _DEADLINE_BUFFER_DAYS,
        hours=int(item.get("hours_from_now", 0)),
    )
    return Opportunity.objects.create(
        title=item["title"],
        category=item["category"],
        organizer=item["organizer"],
        summary=item["description"][:280],
        description=item["description"],
        format=item["format"],
        attendance_mode=item["attendance_mode"],
        fee_type=item["fee_type"],
        benefits=list(item["benefits"]),
        registration_url=item["registration_url"],
        deadline=deadline,
        status="published",
        created_by=None,
        created_by_email="kurasi@siinfo.ui.ac.id",
    )


def resolve_or_create_catalog_opportunity(fallback_id: str = "", title: str = "") -> Opportunity | None:
    """
    Cocokkan oppId fallback (mis. 'opp-1') atau judul lomba ke Opportunity nyata di database.
    Jika item katalog belum ada di DB, otomatis dibuatkan agar Team Room selalu tertaut.
    """
    clean_key = (fallback_id or "").strip().lower()
    clean_title = (title or "").strip()

    if clean_title:
        existing = Opportunity.objects.filter(title__iexact=clean_title).first()
        if existing:
            return existing

    catalog_item = CATALOG_BY_FALLBACK_ID.get(clean_key)
    if catalog_item:
        existing = Opportunity.objects.filter(title__iexact=catalog_item["title"]).first()
        if existing:
            return existing
        return _create_opportunity_from_catalog(catalog_item)

    return None


def seed_initial_opportunities(*, only_if_unseeded: bool = False) -> dict:
    """
    Masukkan 18 katalog awal ke tabel core_opportunity secara idempoten.
    Jika only_if_unseeded=True dan minimal 1 judul katalog sudah ada di DB,
    proses dilewati agar penghapusan manual oleh admin tidak ter-reseed ulang.
    """
    catalog_titles = [item["title"] for item in INITIAL_CATALOG_OPPORTUNITIES]
    existing_lower = {
        t.strip().lower()
        for t in Opportunity.objects.values_list("title", flat=True)
        if isinstance(t, str) and t.strip()
    }

    if only_if_unseeded and any(t.strip().lower() in existing_lower for t in catalog_titles):
        return {"created": 0, "skipped": len(INITIAL_CATALOG_OPPORTUNITIES), "already_seeded": True}

    created = 0
    skipped = 0
    for item in INITIAL_CATALOG_OPPORTUNITIES:
        if item["title"].strip().lower() in existing_lower:
            skipped += 1
            continue
        _create_opportunity_from_catalog(item)
        existing_lower.add(item["title"].strip().lower())
        created += 1

    return {"created": created, "skipped": skipped, "already_seeded": False}
