"""
Data awal (seed data) untuk aplikasi SINFO.
Semua data disimpan dan dikelola di backend Python (SQLite), bukan di JavaScript.
"""

SINFO_CONFIG = {
    "appName": "SINFO.",
    "teamName": "ClaudeHolic",
    "saranFormUrl": "https://forms.gle/LINK-GOOGLE-FORM-ANDA",
    "heroRollingWords": ["Lomba", "Workshop", "Event", "Kompetisi", "Kolaborasi"],
}

DEFAULT_SKILLS = [
    {"name": "Kolaborasi Tim", "endorsements": 1, "endorsedByMe": False},
    {"name": "Problem Solving", "endorsements": 1, "endorsedByMe": False},
]

DEMO_USER_TEMPLATE = {
    "id": "u-me",
    "google_sub": None,
    "email": "raka.pratama@ui.ac.id",
    "name": "Raka Pratama",
    "nim": "2306123456",
    "faculty": "Fakultas Ilmu Komputer",
    "major": "Sistem Informasi '23",
    "headline": "Full-Stack Developer & Product Builder | UI '23",
    "bio": (
        "Mahasiswa Sistem Informasi Universitas Indonesia yang antusias membangun "
        "produk digital berdampak, ikut hackathon nasional, dan berkolaborasi lintas fakultas."
    ),
    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    "verified": True,
    "auth_provider": "demo",
    "skills": [
        {"name": "React & Tailwind", "endorsements": 18, "endorsedByMe": False},
        {"name": "Python & Flask", "endorsements": 14, "endorsedByMe": False},
        {"name": "UI/UX Prototyping", "endorsements": 11, "endorsedByMe": False},
        {"name": "Product Pitching", "endorsements": 9, "endorsedByMe": False},
    ],
    "experiences": [
        {
            "role": "Lead Frontend Engineer",
            "org": "COMPFEST UI — Software Engineering Academy",
            "period": "2025 - Sekarang",
            "desc": "Merancang antarmuka responsif berbasis Tailwind CSS dan mengintegrasikan API Python Flask.",
        },
        {
            "role": "Finalis Hackathon Nasional",
            "org": "GEMASTIK — Divisi Pengembangan Perangkat Lunak",
            "period": "2025",
            "desc": "Membangun solusi smart-campus kolaborasi mahasiswa dalam waktu 48 jam.",
        },
    ],
    "achievements": [
        "Juara 2 Hackathon Inovasi Digital Mahasiswa 2025",
        "Sertifikasi Google UX Design & Cloud Foundations",
        "Terverifikasi SSO Mahasiswa Aktif UI",
    ],
}

INITIAL_STUDENTS = [
    {
        "id": "u-1",
        "name": "Nadia Putri",
        "faculty": "Fakultas Ilmu Komputer",
        "major": "Ilmu Komputer '23",
        "headline": "UI/UX Designer & Design System Enthusiast",
        "bio": "Fokus pada user research, Figma prototyping, dan desain produk yang ramah pengguna.",
        "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
        "verified": True,
        "friendStatus": "connected",
        "skills": [
            {"name": "Figma & Prototyping", "endorsements": 24, "endorsedByMe": True},
            {"name": "Design Thinking", "endorsements": 16, "endorsedByMe": False},
            {"name": "Frontend HTML/CSS", "endorsements": 12, "endorsedByMe": False},
        ],
        "experiences": [
            {
                "role": "Product Designer",
                "org": "RISTEK Fasilkom UI",
                "period": "2025 - Sekarang",
                "desc": "Memimpin desain antarmuka untuk platform kemahasiswaan.",
            }
        ],
        "achievements": ["Best UI/UX Design — National Technopreneur 2025"],
    },
    {
        "id": "u-2",
        "name": "Dimas Saputra",
        "faculty": "Fakultas Ekonomi dan Bisnis",
        "major": "Manajemen '22",
        "headline": "Business Strategist & Pitch Deck Specialist",
        "bio": "Berpengalaman menyusun model bisnis, riset pasar, dan pitching untuk kompetisi Business Case.",
        "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        "verified": True,
        "friendStatus": "connected",
        "skills": [
            {"name": "Business Model Canvas", "endorsements": 21, "endorsedByMe": False},
            {"name": "Financial Modeling", "endorsements": 15, "endorsedByMe": False},
            {"name": "Public Speaking", "endorsements": 19, "endorsedByMe": True},
        ],
        "experiences": [
            {
                "role": "Project Manager",
                "org": "UI Business Case Club",
                "period": "2024 - Sekarang",
                "desc": "Koordinator tim kompetisi bisnis tingkat Asia Tenggara.",
            }
        ],
        "achievements": ["1st Winner National Business Plan Competition 2025"],
    },
    {
        "id": "u-3",
        "name": "Alya Rahmadani",
        "faculty": "Fakultas Teknik",
        "major": "Teknik Komputer '23",
        "headline": "AI/ML Engineer & Backend Python Developer",
        "bio": "Membangun model machine learning, REST API cepat dengan Python, dan integrasi IoT.",
        "avatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
        "verified": True,
        "friendStatus": "none",
        "skills": [
            {"name": "Python & FastAPI", "endorsements": 27, "endorsedByMe": False},
            {"name": "Machine Learning", "endorsements": 20, "endorsedByMe": False},
            {"name": "Data Analytics", "endorsements": 14, "endorsedByMe": False},
        ],
        "experiences": [
            {
                "role": "AI Research Assistant",
                "org": "Lab Komputasi Cerdas FTUI",
                "period": "2025 - Sekarang",
                "desc": "Pengembangan model NLP Bahasa Indonesia.",
            }
        ],
        "achievements": ["Finalis GEMASTIK Divisi Data Mining 2025"],
    },
    {
        "id": "u-4",
        "name": "Farhan Wijaya",
        "faculty": "Fakultas Ilmu Komputer",
        "major": "Sistem Informasi '24",
        "headline": "Mobile & Web Developer | Tailwind & React",
        "bio": "Suka membangun aplikasi cepat dan rapi untuk kebutuhan mahasiswa sehari-hari.",
        "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
        "verified": True,
        "friendStatus": "none",
        "skills": [
            {"name": "Tailwind CSS", "endorsements": 17, "endorsedByMe": False},
            {"name": "JavaScript ES6+", "endorsements": 15, "endorsedByMe": False},
            {"name": "Git & DevOps", "endorsements": 10, "endorsedByMe": False},
        ],
        "experiences": [
            {
                "role": "Web Developer",
                "org": "BEM Fasilkom UI",
                "period": "2025 - Sekarang",
                "desc": "Mengelola portal informasi kegiatan mahasiswa.",
            }
        ],
        "achievements": ["Top 10 Web Dev Challenge 2025"],
    },
    {
        "id": "u-5",
        "name": "Salsabila Azzahra",
        "faculty": "Fakultas Ilmu Sosial dan Ilmu Politik",
        "major": "Ilmu Komunikasi '23",
        "headline": "Content Strategist, Branding & Copywriting",
        "bio": "Membantu tim teknologi mengemas ide kompleks menjadi cerita yang mudah dipahami juri.",
        "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
        "verified": True,
        "friendStatus": "none",
        "skills": [
            {"name": "Storytelling & Pitch", "endorsements": 22, "endorsedByMe": False},
            {"name": "Social Media Strategy", "endorsements": 18, "endorsedByMe": False},
            {"name": "UX Writing", "endorsements": 13, "endorsedByMe": False},
        ],
        "experiences": [
            {
                "role": "Creative Lead",
                "org": "UI Innovation Festival",
                "period": "2025",
                "desc": "Mengatur kampanye publikasi untuk 3.000+ peserta.",
            }
        ],
        "achievements": ["Best Presenter — National Social Innovation 2025"],
    },
]

INITIAL_POSTS = [
    {
        "id": "post-1",
        "type": "Lomba",
        "category": "Hackathon & Software",
        "title": "GEMASTIK XIX — Pengembangan Perangkat Lunak",
        "organizer": "Kemendikbudristek & Puspresnas",
        "deadline": "2026-12-02T23:59:00",
        "deadlineLabel": "2 Des 2026 • 23:59 WIB",
        "location": "Hybrid / Nasional",
        "prize": "Total Hadiah Rp 75.000.000 + Medali",
        "description": "Tim lintas jurusan mencari 1 Backend Python / AI Engineer untuk menyempurnakan prototipe aplikasi kampus cerdas sebelum babak penyisihan.",
        "maxSlots": 4,
        "memberIds": ["u-1", "u-2", "u-4"],
        "neededRoles": ["Backend Python / AI"],
        "saved": True,
    },
    {
        "id": "post-2",
        "type": "Lomba",
        "category": "UI/UX & Product",
        "title": "COMPFEST UI — UX Design Competition 2026",
        "organizer": "Fasilkom Universitas Indonesia",
        "deadline": "2026-12-05T18:00:00",
        "deadlineLabel": "5 Des 2026 • 18:00 WIB",
        "location": "Depok & Online",
        "prize": "Rp 20.000.000 + Mentoring Industry",
        "description": "Skuad sudah lengkap dengan Researcher & Hustler! Kami sudah punya Raka dan Nadia di tim, siap menuju tahap semifinal.",
        "maxSlots": 3,
        "memberIds": ["u-me", "u-1"],
        "neededRoles": ["UX Writer / Prototyper"],
        "saved": True,
    },
    {
        "id": "post-3",
        "type": "Lomba",
        "category": "Business Case",
        "title": "ASEAN Youth Business Innovation Challenge",
        "organizer": "FEB UI & ASEAN Student Network",
        "deadline": "2026-12-10T23:59:00",
        "deadlineLabel": "10 Des 2026 • 23:59 WIB",
        "location": "Jakarta & Singapura",
        "prize": "USD 3,500 + Full Funded Trip",
        "description": "Mencari anggota yang kuat di analisis finansial dan deck visual untuk solusi green-economy kampus.",
        "maxSlots": 4,
        "memberIds": ["u-2", "u-5"],
        "neededRoles": ["Financial Analyst", "Deck Designer"],
        "saved": False,
    },
    {
        "id": "post-4",
        "type": "Workshop",
        "category": "Web & Cloud",
        "title": "Hands-On Workshop: Tailwind CSS + Python Flask Full-Stack",
        "organizer": "RISTEK x Google Developer Student Club UI",
        "deadline": "2026-12-03T13:00:00",
        "deadlineLabel": "3 Des 2026 • 13:00 WIB",
        "location": "Auditorium Gedung Baru Fasilkom UI",
        "prize": "E-Sertifikat + Starter Kit Deployment",
        "description": "Belajar membangun aplikasi web modern dari nol menggunakan Tailwind CSS dan backend Python Flask hingga siap dipublikasikan online.",
        "maxSlots": 1,
        "memberIds": ["u-3"],
        "neededRoles": ["Peserta Individu (Solo)"],
        "saved": True,
    },
    {
        "id": "post-5",
        "type": "Workshop",
        "category": "AI & Data",
        "title": "Bootcamp Kilat: Membangun AI Assistant Kampus",
        "organizer": "Lab Komputasi Cerdas FTUI",
        "deadline": "2026-12-06T09:00:00",
        "deadlineLabel": "6 Des 2026 • 09:00 WIB",
        "location": "Engineering Center FTUI",
        "prize": "Sertifikat + Akses GPU Cloud",
        "description": "Sesi praktik langsung merancang RAG pipeline dan integrasi API untuk kebutuhan riset mahasiswa.",
        "maxSlots": 1,
        "memberIds": ["u-1"],
        "neededRoles": ["Peserta Individu (Solo)"],
        "saved": False,
    },
    {
        "id": "post-6",
        "type": "Event",
        "category": "Networking & Expo",
        "title": "UI Innovation & Startup Demo Day 2026",
        "organizer": "Direktorat Inovasi & Science Techno Park UI",
        "deadline": "2026-12-04T10:00:00",
        "deadlineLabel": "4 Des 2026 • 10:00 WIB",
        "location": "Balairung Universitas Indonesia",
        "prize": "Gratis + Networking Investor & Inkubator",
        "description": "Pameran 50+ produk karya mahasiswa lintas fakultas, sesi pitching terbuka, dan matchmaking tim untuk kompetisi nasional.",
        "maxSlots": 1,
        "memberIds": ["u-2"],
        "neededRoles": ["Terbuka untuk Semua Mahasiswa"],
        "saved": False,
    },
    {
        "id": "post-7",
        "type": "Event",
        "category": "Tech Talk",
        "title": "Campus Career & Hackathon Kickoff Night",
        "organizer": "BEM UI x Mitra Teknologi",
        "deadline": "2026-12-12T18:30:00",
        "deadlineLabel": "12 Des 2026 • 18:30 WIB",
        "location": "Perpustakaan Pusat UI (Apung)",
        "prize": "Merchandise Eksklusif & Makan Malam",
        "description": "Ngobrol santai bareng alumni juara lomba nasional dan cari partner tim sebelum musim kompetisi semester genap dimulai.",
        "maxSlots": 1,
        "memberIds": ["u-5"],
        "neededRoles": ["Terbuka untuk Semua Mahasiswa"],
        "saved": False,
    },
]

INITIAL_APPLICANTS = [
    {
        "id": "app-101",
        "applicantId": "u-3",
        "postId": "post-2",
        "roleApplied": "UX Writer / Prototyper",
        "pitch": "Halo Raka & Nadia! Saya biasa menyusun alur interaksi aplikasi dan microcopy yang jelas. Boleh ikut gabung melengkapi slot terakhir?",
        "timeAgo": "12 menit lalu",
        "status": "pending",
    },
    {
        "id": "app-102",
        "applicantId": "u-4",
        "postId": "post-2",
        "roleApplied": "Frontend & Interactive Prototype",
        "pitch": "Saya siap bantu bikin prototipe interaktif berbasis Tailwind CSS supaya presentasi ke juri lebih hidup!",
        "timeAgo": "1 jam lalu",
        "status": "pending",
    },
]

INITIAL_FRIEND_REQUESTS = [
    {
        "id": "fr-201",
        "fromUserId": "u-3",
        "note": "Satu angkatan '23, yuk konek buat barengan proyek AI & lomba!",
        "timeAgo": "25 menit lalu",
    },
    {
        "id": "fr-202",
        "fromUserId": "u-5",
        "note": "Halo Raka, aku lihat portofolio frontend kamu keren. Konek yuk!",
        "timeAgo": "3 jam lalu",
    },
]
