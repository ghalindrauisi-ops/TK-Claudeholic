import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import http from 'http';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';
import { WebSocketServer } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const publicDir = path.join(__dirname, 'public');
const gsapDir = path.join(__dirname, 'node_modules', 'gsap', 'dist');
const lenisDir = path.join(__dirname, 'node_modules', 'lenis', 'dist');
const dataDir = path.join(__dirname, 'data');
const storeFile = path.join(dataDir, 'sinfo-store.json');

const DAY_MS = 86400000;
const HOUR_MS = 3600000;

function createSeedStore() {
  const now = Date.now();
  return {
    opportunities: [
      {
        id: 'opp-1',
        title: 'GEMASTIK XVIII — Divisi Pengembangan Perangkat Lunak & UX',
        category: 'Lomba & Kompetisi',
        organizer: 'Kemendikbudristek & Puspresnas',
        format: 'Hybrid • Gratis',
        attendanceMode: 'hybrid',
        feeType: 'gratis',
        deadline: now + 4 * DAY_MS + 11 * HOUR_MS,
        registrationUrl: 'https://gemastik.kemdiktisaintek.go.id/',
        description: 'Pagelaran Mahasiswa Nasional bidang TIK resmi Kemdiktisaintek untuk inovasi perangkat lunak, UI/UX, keamanan siber, dan data mining.',
        benefits: [
          'Sertifikat Nasional & Rekomendasi Talenta Nasional',
          'Total Uang Pembinaan Rp 45.000.000',
          'Fast-track magang mitra teknologi BUMN'
        ],
        roomOpeners: [
          { name: 'Nadia Putri', univ: 'Universitas Indonesia', role: 'UI/UX Designer', initials: 'NP', color: '#4f46e5', email: 'nadia.putri@ui.ac.id' },
          { name: 'Dimas Arya', univ: 'ITB', role: 'Fullstack Dev', initials: 'DA', color: '#9333ea', email: 'dimas.arya@itb.ac.id' },
          { name: 'Salsa Aulia', univ: 'UGM', role: 'Product Researcher', initials: 'SA', color: '#db2777', email: 'salsa.aulia@ugm.ac.id' },
          { name: 'Rizky Fadillah', univ: 'ITS', role: 'Backend Engineer', initials: 'RF', color: '#0284c7', email: 'rizky.f@its.ac.id' },
          { name: 'Clara Wijaya', univ: 'Binus University', role: 'Pitching & Deck', initials: 'CW', color: '#059669', email: 'clara.w@binus.ac.id' }
        ]
      },
      {
        id: 'opp-2',
        title: 'National Business Case Competition: Sustainable Green Economy',
        category: 'Lomba & Kompetisi',
        organizer: 'FEB Universitas Indonesia',
        format: 'Offline Depok • Rp 150.000/tim',
        attendanceMode: 'offline',
        feeType: 'berbayar',
        deadline: now + 6 * DAY_MS + 5 * HOUR_MS,
        registrationUrl: 'https://infolomba.id/',
        description: 'Kompetisi studi kasus bisnis berkelanjutan bagi mahasiswa lintas jurusan untuk merancang strategi ESG dan ekonomi hijau.',
        benefits: [
          'Mentoring eksklusif konsultan McKinsey & BCG',
          'Hadiah Utama Rp 25.000.000 + Trofi',
          'Networking Dinner bersama C-Level'
        ],
        roomOpeners: [
          { name: 'Farhan Hakim', univ: 'Universitas Indonesia', role: 'Financial Modeler', initials: 'FH', color: '#4f46e5', email: 'farhan.hakim@ui.ac.id' },
          { name: 'Alya Kartika', univ: 'Unair', role: 'Market Strategy', initials: 'AK', color: '#db2777', email: 'alya.k@unair.ac.id' },
          { name: 'Kevin Tan', univ: 'UGM', role: 'Slide & Storytelling', initials: 'KT', color: '#9333ea', email: 'kevin.tan@ugm.ac.id' },
          { name: 'Mira Lestari', univ: 'Undip', role: 'ESG Analyst', initials: 'ML', color: '#0d9488', email: 'mira.l@undip.ac.id' }
        ]
      },
      {
        id: 'opp-3',
        title: 'Intensive Workshop: Applied AI & LLM Product Engineering',
        category: 'Workshop & Seminar',
        organizer: 'Google Developer Groups Indonesia',
        format: 'Online Live • Gratis',
        attendanceMode: 'online',
        feeType: 'gratis',
        deadline: now + 2 * DAY_MS + 14 * HOUR_MS,
        registrationUrl: 'https://gdg.community.dev/',
        description: 'Workshop praktik membangun aplikasi AI modern berbasis LLM, RAG, dan cloud deployment bersama komunitas developer kampus.',
        benefits: [
          'E-Sertifikat Resmi & Kredit Cloud $50',
          'Hands-on membangun aplikasi RAG & Agent',
          'Portfolio Project Review langsung oleh GDE'
        ],
        roomOpeners: [
          { name: 'Bima Sakti', univ: 'ITB', role: 'ML Enthusiast', initials: 'BS', color: '#7c3aed', email: 'bima.sakti@itb.ac.id' },
          { name: 'Putri Maharani', univ: 'Universitas Brawijaya', role: 'Frontend Dev', initials: 'PM', color: '#db2777', email: 'putri.m@ub.ac.id' }
        ]
      },
      {
        id: 'opp-4',
        title: 'Seminar Nasional Karier & Beasiswa LPDP Lintas Disiplin',
        category: 'Workshop & Seminar',
        organizer: 'BEM Universitas Gadjah Mada & LPDP',
        format: 'Hybrid Yogyakarta • Gratis',
        attendanceMode: 'hybrid',
        feeType: 'gratis',
        deadline: now + 5 * DAY_MS + 9 * HOUR_MS,
        registrationUrl: 'https://beasiswalpdp.kemenkeu.go.id/',
        description: 'Sesi persiapan studi lanjut dalam dan luar negeri bersama awardee LPDP meliputi strategi esai, LoA, dan wawancara substansi.',
        benefits: [
          'Bedah Esai & Simulasi Wawancara Beasiswa',
          'Sertifikat SKP & Modul Panduan Studi',
          'Sesi Tanya Jawab Awardee Top 20 Dunia'
        ],
        roomOpeners: [
          { name: 'Zahra Nabila', univ: 'UGM', role: 'Peserta Study Group', initials: 'ZN', color: '#4f46e5', email: 'zahra.n@ugm.ac.id' }
        ]
      },
      {
        id: 'opp-5',
        title: 'UI Innovation & Startup Career Expo 2026',
        category: 'Events',
        organizer: 'Direktorat Inovasi & Science Techno Park',
        format: 'Offline Balairung • Gratis',
        attendanceMode: 'offline',
        feeType: 'gratis',
        deadline: now + 8 * DAY_MS + 3 * HOUR_MS,
        registrationUrl: 'https://digistartelkom.id/',
        description: 'Pameran karier teknologi, demo day startup mahasiswa, serta sesi rekrutmen magang dan full-time dari puluhan perusahaan mitra.',
        benefits: [
          'Walk-in Interview 45+ Perusahaan Teknologi',
          'Demo Day Startup Mahasiswa & Booth Inkubator',
          'Free CV Review & LinkedIn Headshot Studio'
        ],
        roomOpeners: [
          { name: 'Gilang Ramadhan', univ: 'Universitas Indonesia', role: 'Co-Founder Hunt', initials: 'GR', color: '#0284c7', email: 'gilang.r@ui.ac.id' },
          { name: 'Tasya Kamila', univ: 'Telkom University', role: 'UI Designer', initials: 'TK', color: '#db2777', email: 'tasya.k@telkomuniversity.ac.id' },
          { name: 'Bagas Kara', univ: 'IPB University', role: 'AgriTech Builder', initials: 'BK', color: '#059669', email: 'bagas.k@ipb.ac.id' },
          { name: 'Dina Oktaviani', univ: 'UNPAD', role: 'Business Dev', initials: 'DO', color: '#9333ea', email: 'dina.o@unpad.ac.id' }
        ]
      },
      {
        id: 'opp-6',
        title: 'Indonesia Student Tech Summit & Hackathon Showcase',
        category: 'Events',
        organizer: 'Komunitas Mahasiswa Teknologi Nusantara',
        format: 'Offline Jakarta • Gratis',
        attendanceMode: 'offline',
        feeType: 'gratis',
        deadline: now + 10 * DAY_MS + 18 * HOUR_MS,
        registrationUrl: 'https://www.its.ac.id/',
        description: 'Konferensi tahunan mahasiswa teknologi se-Indonesia berisi panel industri, pameran proyek inovatif, dan jejaring kolaborasi riset.',
        benefits: [
          'Akses Seluruh Keynote Panel & Tech Talk',
          'Merchandise Eksklusif & E-Certificate',
          'Kolaborasi Lintas Kampus Se-Indonesia'
        ],
        roomOpeners: [
          { name: 'Arif Budiman', univ: 'ITS', role: 'Cloud Architect', initials: 'AB', color: '#4f46e5', email: 'arif.b@its.ac.id' },
          { name: 'Siti Rahma', univ: 'Universitas Indonesia', role: 'Data Analyst', initials: 'SR', color: '#db2777', email: 'siti.r@ui.ac.id' }
        ]
      },
      {
        id: 'opp-7',
        title: 'COMPFEST — Business-IT Case, AI Innovation & Software Engineering',
        category: 'Lomba & Kompetisi',
        organizer: 'Fasilkom Universitas Indonesia',
        format: 'Hybrid Depok • Gratis',
        attendanceMode: 'hybrid',
        feeType: 'gratis',
        deadline: now + 7 * DAY_MS + 10 * HOUR_MS,
        registrationUrl: 'https://compfest.id/',
        description: 'Ajang IT mahasiswa terbesar di Indonesia oleh Fasilkom UI dengan cabang Business-IT Case, AI Innovation Challenge, CTF, Data Analytics, dan Software Engineering.',
        benefits: [
          'Hadiah Puluhan Juta Rupiah & Sertifikat Nasional',
          'Mentoring Teknis dari Praktisi Tech Unicorn',
          'Akses Academy & Networking Eksklusif COMPFEST'
        ],
        roomOpeners: [
          { name: 'Nadia Putri', univ: 'Universitas Indonesia', role: 'UI/UX Designer', initials: 'NP', color: '#4f46e5', email: 'nadia.putri@ui.ac.id' },
          { name: 'Dimas Arya', univ: 'ITB', role: 'Fullstack Dev', initials: 'DA', color: '#9333ea', email: 'dimas.arya@itb.ac.id' }
        ]
      },
      {
        id: 'opp-8',
        title: 'ARKAVIDIA — Hackvidia, Datavidia & UXvidia Nasional',
        category: 'Lomba & Kompetisi',
        organizer: 'HMIF Institut Teknologi Bandung (ITB)',
        format: 'Hybrid Bandung • Gratis',
        attendanceMode: 'hybrid',
        feeType: 'gratis',
        deadline: now + 9 * DAY_MS + 14 * HOUR_MS,
        registrationUrl: 'https://arkavidia.com/',
        description: 'Festival dan kompetisi IT nasional dari Himpunan Mahasiswa Informatika ITB mencakup hackathon Hackvidia, sains data Datavidia, serta desain UI/UX UXvidia.',
        benefits: [
          'Total Hadiah Kompetisi Nasional & Trofi HMIF ITB',
          'Workshop Persiapan & Feedback Juri Industri',
          'Sertifikat Finalis dan Pemenang Nasional'
        ],
        roomOpeners: [
          { name: 'Dimas Arya', univ: 'ITB', role: 'Fullstack Dev', initials: 'DA', color: '#9333ea', email: 'dimas.arya@itb.ac.id' },
          { name: 'Bima Sakti', univ: 'ITB', role: 'ML Enthusiast', initials: 'BS', color: '#7c3aed', email: 'bima.sakti@itb.ac.id' }
        ]
      },
      {
        id: 'opp-9',
        title: 'FIND IT! UGM — Hackathon, Data Analytics & UX Competition',
        category: 'Lomba & Kompetisi',
        organizer: 'Ilmu Komputer & KMTETI FMIPA UGM',
        format: 'Hybrid Yogyakarta • Gratis',
        attendanceMode: 'hybrid',
        feeType: 'gratis',
        deadline: now + 11 * DAY_MS + 8 * HOUR_MS,
        registrationUrl: 'https://www.find-it.id/',
        description: 'Future Innovation and Discovery IT (FIND IT!) UGM menghadirkan kompetisi nasional Hackathon, Data Analytics, Competitive Programming, dan UX Design.',
        benefits: [
          'Uang Pembinaan Jutaan Rupiah & E-Sertifikat',
          'Webinar Persiapan Karier & Teknologi Gratis',
          'Babak Final Luring di Kampus UGM Yogyakarta'
        ],
        roomOpeners: [
          { name: 'Salsa Aulia', univ: 'UGM', role: 'Product Researcher', initials: 'SA', color: '#db2777', email: 'salsa.aulia@ugm.ac.id' },
          { name: 'Zahra Nabila', univ: 'UGM', role: 'Data Storyteller', initials: 'ZN', color: '#4f46e5', email: 'zahra.n@ugm.ac.id' }
        ]
      },
      {
        id: 'opp-10',
        title: 'SCHEMATICS ITS — National Programming & Logic Competition',
        category: 'Lomba & Kompetisi',
        organizer: 'HMTC Teknik Informatika ITS Surabaya',
        format: 'Hybrid Surabaya • Rp 120.000/tim',
        attendanceMode: 'hybrid',
        feeType: 'berbayar',
        deadline: now + 12 * DAY_MS + 15 * HOUR_MS,
        registrationUrl: 'https://schematics-its.com/',
        description: 'Ajang kompetisi algoritmik, pemrograman (NPC), logika (NLC), dan business startup (BST) berskala nasional dari Teknik Informatika ITS.',
        benefits: [
          'Total Hadiah Nasional & Golden Ticket Informatika',
          'Tryout & Pembahasan Soal Pemrograman Kompetitif',
          'Akses Rangkaian Seminar Teknologi Schematics REEVA'
        ],
        roomOpeners: [
          { name: 'Rizky Fadillah', univ: 'ITS', role: 'Backend Engineer', initials: 'RF', color: '#0284c7', email: 'rizky.f@its.ac.id' },
          { name: 'Arif Budiman', univ: 'ITS', role: 'Algorithm Lead', initials: 'AB', color: '#4f46e5', email: 'arif.b@its.ac.id' }
        ]
      },
      {
        id: 'opp-11',
        title: 'Garuda Hacks — National Student Hackathon Indonesia',
        category: 'Lomba & Kompetisi',
        organizer: 'Garuda Hacks Indonesia',
        format: 'Hybrid Jakarta • Gratis',
        attendanceMode: 'hybrid',
        feeType: 'gratis',
        deadline: now + 13 * DAY_MS + 12 * HOUR_MS,
        registrationUrl: 'https://garudahacks.com/',
        description: 'Hackathon mahasiswa independen berskala internasional di Indonesia untuk membangun purwarupa produk digital berdampak sosial dalam 36 jam.',
        benefits: [
          'Hadiah Utama & Sponsor Track Prizes',
          'Mentorship 1-on-1 bersama Engineer Global',
          'Gratis Makan, Swag Eksklusif & Sertifikat'
        ],
        roomOpeners: [
          { name: 'Clara Wijaya', univ: 'Binus University', role: 'Pitching & Deck', initials: 'CW', color: '#059669', email: 'clara.w@binus.ac.id' },
          { name: 'Gilang Ramadhan', univ: 'Universitas Indonesia', role: 'Product Builder', initials: 'GR', color: '#0284c7', email: 'gilang.r@ui.ac.id' }
        ]
      },
      {
        id: 'opp-12',
        title: 'AI Talent Factory & Digital Talent Scholarship (DTS)',
        category: 'Workshop & Seminar',
        organizer: 'BPSDM Kementerian Komdigi RI x UGM',
        format: 'Online Live • Gratis',
        attendanceMode: 'online',
        feeType: 'gratis',
        deadline: now + 3 * DAY_MS + 16 * HOUR_MS,
        registrationUrl: 'https://digitalent.komdigi.go.id/',
        description: 'Program pelatihan intensif talenta digital dan kecerdasan artifisial resmi Kementerian Komunikasi dan Digital RI jalur Data Science, Deep Learning, dan LLM.',
        benefits: [
          'Pelatihan Gratis & Sertifikat Resmi Komdigi RI',
          'Kurikulum AI, Cloud & Data Engineering Berstandar Industri',
          'Peluang Konversi SKS & Jejaring Rekrutmen Mitra'
        ],
        roomOpeners: [
          { name: 'Bima Sakti', univ: 'ITB', role: 'ML Enthusiast', initials: 'BS', color: '#7c3aed', email: 'bima.sakti@itb.ac.id' }
        ]
      },
      {
        id: 'opp-13',
        title: 'Digistar Connect — Workshop Karier Digital, AI & Product',
        category: 'Workshop & Seminar',
        organizer: 'Telkom Indonesia x Kampus Nusantara',
        format: 'Hybrid Nasional • Gratis',
        attendanceMode: 'hybrid',
        feeType: 'gratis',
        deadline: now + 7 * DAY_MS + 4 * HOUR_MS,
        registrationUrl: 'https://digistartelkom.id/',
        description: 'Rangkaian seminar karier digital, mentoring mahasiswa, dan workshop pengembangan produk teknologi bersama praktisi Telkom Indonesia.',
        benefits: [
          'E-Sertifikat Resmi Program Digistar Telkom',
          'Akses Komunitas Talenta Muda & Peluang Magang',
          'Sesi Bedah Portofolio UI/UX, Data, & Software'
        ],
        roomOpeners: [
          { name: 'Tasya Kamila', univ: 'Telkom University', role: 'UI Designer', initials: 'TK', color: '#db2777', email: 'tasya.k@telkomuniversity.ac.id' },
          { name: 'Alya Kartika', univ: 'Unair', role: 'Product Strategy', initials: 'AK', color: '#db2777', email: 'alya.k@unair.ac.id' }
        ]
      },
      {
        id: 'opp-14',
        title: 'TechInsight AI — Seminar & Workshop Kecerdasan Artifisial Mahasiswa',
        category: 'Workshop & Seminar',
        organizer: 'Himatech Vokasi Universitas Airlangga (UNAIR)',
        format: 'Hybrid Surabaya • Gratis',
        attendanceMode: 'hybrid',
        feeType: 'gratis',
        deadline: now + 9 * DAY_MS + 6 * HOUR_MS,
        registrationUrl: 'https://vokasi.unair.ac.id/',
        description: 'Seminar nasional dan workshop praktik AI terapan dari Fakultas Vokasi Universitas Airlangga untuk membekali mahasiswa menghadapi transformasi digital.',
        benefits: [
          'Sertifikat Seminar Nasional & Modul AI Terapan',
          'Studi Kasus Implementasi AI untuk Industri Indonesia',
          'Sesi Diskusi Terbuka dengan Praktisi & Akademisi'
        ],
        roomOpeners: [
          { name: 'Alya Kartika', univ: 'Unair', role: 'Event Participant', initials: 'AK', color: '#db2777', email: 'alya.k@unair.ac.id' }
        ]
      },
      {
        id: 'opp-15',
        title: 'BNCC TechnoScape — Hackathon, TechnoSummit & Tech Workshop',
        category: 'Events',
        organizer: 'Bina Nusantara Computer Club (BNCC)',
        format: 'Hybrid Jakarta • Gratis',
        attendanceMode: 'hybrid',
        feeType: 'gratis',
        deadline: now + 14 * DAY_MS + 10 * HOUR_MS,
        registrationUrl: 'https://technoscape.id/',
        description: 'Event teknologi tahunan terbesar BNCC yang menggabungkan konferensi TechnoSummit, Developer Workshop, dan Hackathon inovasi fintech & AI.',
        benefits: [
          'Akses Konferensi TechnoSummit & Networking Booth',
          'Sertifikat Resmi & Rekaman Sesi Pembicara Industri',
          'Peluang Kolaborasi Tim Hackathon Lintas Kampus'
        ],
        roomOpeners: [
          { name: 'Clara Wijaya', univ: 'Binus University', role: 'Tech Ambassador', initials: 'CW', color: '#059669', email: 'clara.w@binus.ac.id' },
          { name: 'Putri Maharani', univ: 'Universitas Brawijaya', role: 'Frontend Dev', initials: 'PM', color: '#db2777', email: 'putri.m@ub.ac.id' }
        ]
      },
      {
        id: 'opp-16',
        title: 'Innovative Academy UGM — Startup Incubation & Demo Day Showcase',
        category: 'Events',
        organizer: 'Innovative Academy Universitas Gadjah Mada',
        format: 'Hybrid Yogyakarta • Gratis',
        attendanceMode: 'hybrid',
        feeType: 'gratis',
        deadline: now + 15 * DAY_MS + 14 * HOUR_MS,
        registrationUrl: 'https://iaugm.id/',
        description: 'Program inkubasi startup digital mahasiswa dan showcase Demo Day oleh Innovative Academy UGM lengkap dengan mentoring founder dan validasi pasar.',
        benefits: [
          'Inkubasi Bisnis & Mentoring Ekosistem Startup UGM',
          'Kesempatan Pitching di Hadapan Angel Investor & Mitra',
          'Akses Co-Working Space & Jejaring Founder Kampus'
        ],
        roomOpeners: [
          { name: 'Kevin Tan', univ: 'UGM', role: 'Startup Pitcher', initials: 'KT', color: '#9333ea', email: 'kevin.tan@ugm.ac.id' },
          { name: 'Bagas Kara', univ: 'IPB University', role: 'AgriTech Builder', initials: 'BK', color: '#059669', email: 'bagas.k@ipb.ac.id' }
        ]
      },
      {
        id: 'opp-17',
        title: 'Nusantara Smart Campus UI/UX & Product Design Challenge',
        category: 'Lomba & Kompetisi',
        organizer: 'Aliansi Mahasiswa Desain & Teknologi Indonesia',
        format: 'Online Nasional • Gratis',
        attendanceMode: 'online',
        feeType: 'gratis',
        deadline: now + 16 * DAY_MS + 11 * HOUR_MS,
        registrationUrl: 'https://infolomba.id/',
        description: 'Kompetisi perancangan antarmuka aplikasi kampus pintar (Smart Campus) berbasis riset pengguna, prototipe Figma interaktif, dan aksesibilitas.',
        benefits: [
          'Total Hadiah Rp 15.000.000 & Trophy Juara',
          'Portfolio Review oleh Senior Product Designer',
          'Sertifikat Nasional Seluruh Peserta Terdaftar'
        ],
        roomOpeners: [
          { name: 'Nadia Putri', univ: 'Universitas Indonesia', role: 'UI/UX Designer', initials: 'NP', color: '#4f46e5', email: 'nadia.putri@ui.ac.id' },
          { name: 'Dina Oktaviani', univ: 'UNPAD', role: 'Product Research', initials: 'DO', color: '#9333ea', email: 'dina.o@unpad.ac.id' }
        ]
      },
      {
        id: 'opp-18',
        title: 'Festival Riset, Inovasi Sosial & Expo UKM Kampus Indonesia',
        category: 'Events',
        organizer: 'Forum Riset & Inkubator Mahasiswa Nasional',
        format: 'Offline Bandung • Gratis',
        attendanceMode: 'offline',
        feeType: 'gratis',
        deadline: now + 18 * DAY_MS + 9 * HOUR_MS,
        registrationUrl: 'https://itb.ac.id/',
        description: 'Pameran poster riset terapan, bazar inovasi sosial mahasiswa, dan temu komunitas riset lintas fakultas untuk membuka peluang kolaborasi PKM & hibah.',
        benefits: [
          'Pameran Proyek Riset & Booth Kolaborasi Lintas Kampus',
          'Sesi Klinik Proposal Hibah & Pengabdian Masyarakat',
          'E-Sertifikat Partisipasi & Networking Dinner'
        ],
        roomOpeners: [
          { name: 'Mira Lestari', univ: 'Undip', role: 'Social Impact Lead', initials: 'ML', color: '#0d9488', email: 'mira.l@undip.ac.id' },
          { name: 'Siti Rahma', univ: 'Universitas Indonesia', role: 'Research Analyst', initials: 'SR', color: '#db2777', email: 'siti.r@ui.ac.id' }
        ]
      }
    ],
    rooms: [
      {
        id: 'room-101',
        oppId: 'opp-1',
        oppTitle: 'GEMASTIK XVIII — Divisi Pengembangan Perangkat Lunak & UX',
        category: 'Lomba & Kompetisi',
        roomName: 'Tim Garuda UX & AI',
        leaderName: 'Nadia Putri',
        leaderUniv: 'Universitas Indonesia',
        leaderEmail: 'nadia.putri@ui.ac.id',
        neededRoles: ['Backend Engineer', 'Pitching & Deck'],
        slotsFilled: 2,
        slotsTotal: 3,
        note: 'Sudah ada UI/UX dan Frontend. Mencari 1 backend / pitch deck yang siap sprint 2 minggu!',
        bio: 'Sudah ada UI/UX dan Frontend. Mencari 1 backend / pitch deck yang siap sprint 2 minggu!',
        chatOpen: true,
        joinedEmails: [],
        joinRequests: [],
        invitedKeys: []
      },
      {
        id: 'room-102',
        oppId: 'opp-2',
        oppTitle: 'National Business Case Competition: Sustainable Green Economy',
        category: 'Lomba & Kompetisi',
        roomName: 'Astra Green Strategy',
        leaderName: 'Farhan Hakim',
        leaderUniv: 'Universitas Indonesia',
        leaderEmail: 'farhan.hakim@ui.ac.id',
        neededRoles: ['ESG Analyst', 'Slide Designer'],
        slotsFilled: 2,
        slotsTotal: 3,
        note: 'Fokus pada solusi transisi energi kampus & industri manufaktur.',
        bio: 'Fokus pada solusi transisi energi kampus & industri manufaktur.',
        chatOpen: false,
        joinedEmails: [],
        joinRequests: [],
        invitedKeys: []
      },
      {
        id: 'room-103',
        oppId: 'opp-3',
        oppTitle: 'Intensive Workshop: Applied AI & LLM Product Engineering',
        category: 'Workshop & Seminar',
        roomName: 'Study Buddy LLM Builder',
        leaderName: 'Bima Sakti',
        leaderUniv: 'ITB',
        leaderEmail: 'bima.sakti@itb.ac.id',
        neededRoles: ['Frontend Dev', 'Prompt Engineer'],
        slotsFilled: 1,
        slotsTotal: 4,
        note: 'Yuk bareng-bareng kerjakan capstone project workshop biar lolos review GDE!',
        bio: 'Yuk bareng-bareng kerjakan capstone project workshop biar lolos review GDE!',
        chatOpen: false,
        joinedEmails: [],
        joinRequests: [],
        invitedKeys: []
      },
      {
        id: 'room-104',
        oppId: 'opp-7',
        oppTitle: 'COMPFEST — Business-IT Case, AI Innovation & Software Engineering',
        category: 'Lomba & Kompetisi',
        roomName: 'Fasilkom x ITB AI Innovation Squad',
        leaderName: 'Dimas Arya',
        leaderUniv: 'ITB',
        leaderEmail: 'dimas.arya@itb.ac.id',
        neededRoles: ['UI/UX Designer', 'Business Strategist'],
        slotsFilled: 1,
        slotsTotal: 3,
        note: 'Menyiapkan solusi AI Innovation Challenge COMPFEST, terbuka untuk rekan UI/UX atau Business Case.',
        bio: 'Menyiapkan solusi AI Innovation Challenge COMPFEST, terbuka untuk rekan UI/UX atau Business Case.',
        chatOpen: true,
        joinedEmails: [],
        joinRequests: [],
        invitedKeys: []
      },
      {
        id: 'room-105',
        oppId: 'opp-8',
        oppTitle: 'ARKAVIDIA — Hackvidia, Datavidia & UXvidia Nasional',
        category: 'Lomba & Kompetisi',
        roomName: 'Tim Datavidia & Hackvidia ITB-UGM',
        leaderName: 'Salsa Aulia',
        leaderUniv: 'UGM',
        leaderEmail: 'salsa.aulia@ugm.ac.id',
        neededRoles: ['Data Scientist', 'Backend Engineer'],
        slotsFilled: 1,
        slotsTotal: 3,
        note: 'Yuk kolaborasi cabang Hackvidia/UXvidia Arkavidia! Sudah siap konsep riset awal dan wireframe.',
        bio: 'Yuk kolaborasi cabang Hackvidia/UXvidia Arkavidia! Sudah siap konsep riset awal dan wireframe.',
        chatOpen: true,
        joinedEmails: [],
        joinRequests: [],
        invitedKeys: []
      }
    ],
    roomMessages: {
      'room-101': [
        {
          id: 'msg-seed-1',
          roomId: 'room-101',
          senderName: 'Nadia Putri',
          senderEmail: 'nadia.putri@ui.ac.id',
          senderUniv: 'Universitas Indonesia',
          senderInitials: 'NP',
          text: 'Halo teman-teman! Kita lagi nyiapin wireframe untuk GEMASTIK XVIII, yang minat di Backend atau Pitch Deck langsung chat di sini ya.',
          createdAt: new Date(now - 2 * HOUR_MS).toISOString()
        },
        {
          id: 'msg-seed-2',
          roomId: 'room-101',
          senderName: 'Dimas Arya',
          senderEmail: 'dimas.arya@itb.ac.id',
          senderUniv: 'ITB',
          senderInitials: 'DA',
          text: 'Siap Nadia! Nanti malam jam 20.00 WIB kita bahas arsitektur API-nya bareng.',
          createdAt: new Date(now - 45 * 60000).toISOString()
        }
      ],
      'room-102': [
        {
          id: 'msg-seed-3',
          roomId: 'room-102',
          senderName: 'Farhan Hakim',
          senderEmail: 'farhan.hakim@ui.ac.id',
          senderUniv: 'Universitas Indonesia',
          senderInitials: 'FH',
          text: 'Selamat datang di room Astra Green Strategy! Kita butuh tambahan ESG Analyst dan Slide Designer.',
          createdAt: new Date(now - 3 * HOUR_MS).toISOString()
        }
      ],
      'room-103': [],
      'room-104': [],
      'room-105': []
    },
    friendsByUser: {},
    friendships: [],
    matchInvites: [],
    dmMessages: {},
    usersByEmail: {
      'nadia.putri@ui.ac.id': {
        id: 101,
        email: 'nadia.putri@ui.ac.id',
        name: 'Nadia Putri',
        univ: 'Universitas Indonesia',
        major: 'Sistem Informasi',
        batch: '2023',
        photoUrl: '',
        interests: ['Lomba & Kompetisi', 'UI/UX Design'],
        skills: ['UI/UX Design', 'User Research', 'Figma Prototyping'],
        achievements: [{ id: 'ach-seed-1', title: 'Finalis GEMASTIK XVII', meta: 'UI • 2024' }],
        savedIds: [],
        authProvider: 'google',
        onboardingCompleted: true
      },
      'dimas.arya@itb.ac.id': {
        id: 102,
        email: 'dimas.arya@itb.ac.id',
        name: 'Dimas Arya',
        univ: 'Institut Teknologi Bandung',
        major: 'Teknik Informatika',
        batch: '2023',
        photoUrl: '',
        interests: ['Lomba & Kompetisi', 'Software Engineering', 'AI & Data Science'],
        skills: ['Fullstack React', 'Node.js', 'AI Integration'],
        achievements: [{ id: 'ach-seed-2', title: 'Juara 1 Hackathon Nasional', meta: 'ITB • 2024' }],
        savedIds: [],
        authProvider: 'google',
        onboardingCompleted: true
      },
      'alya.k@unair.ac.id': {
        id: 103,
        email: 'alya.k@unair.ac.id',
        name: 'Alya Kartika',
        univ: 'Universitas Airlangga',
        major: 'Manajemen',
        batch: '2024',
        photoUrl: '',
        interests: ['Workshop & Seminar', 'Lomba & Kompetisi', 'Business Case'],
        skills: ['Business Model', 'Pitch Deck', 'Public Speaking'],
        achievements: [{ id: 'ach-seed-3', title: 'Best Speaker Business Case', meta: 'Unair • 2025' }],
        savedIds: [],
        authProvider: 'google',
        onboardingCompleted: true
      },
      'gilang.r@ui.ac.id': {
        id: 104,
        email: 'gilang.r@ui.ac.id',
        name: 'Gilang Ramadhan',
        univ: 'Universitas Indonesia',
        major: 'Teknik Elektro',
        batch: '2023',
        photoUrl: '',
        interests: ['Events', 'Product Management'],
        skills: ['IoT Hardware', 'Product Management', 'Networking'],
        achievements: [],
        savedIds: [],
        authProvider: 'google',
        onboardingCompleted: true
      },
      'farhan.hakim@ui.ac.id': {
        id: 105,
        email: 'farhan.hakim@ui.ac.id',
        name: 'Farhan Hakim',
        univ: 'Universitas Indonesia',
        major: 'Akuntansi',
        batch: '2023',
        photoUrl: '',
        interests: ['Lomba & Kompetisi', 'Business Case'],
        skills: ['Financial Modeler', 'ESG Strategy'],
        achievements: [],
        savedIds: [],
        authProvider: 'google',
        onboardingCompleted: true
      },
      'bima.sakti@itb.ac.id': {
        id: 106,
        email: 'bima.sakti@itb.ac.id',
        name: 'Bima Sakti',
        univ: 'ITB',
        major: 'Teknik Informatika',
        batch: '2024',
        photoUrl: '',
        interests: ['Workshop & Seminar', 'AI & Data Science'],
        skills: ['ML Enthusiast', 'Python', 'LLM Engineering'],
        achievements: [],
        savedIds: [],
        authProvider: 'google',
        onboardingCompleted: true
      }
    },
    notifications: [],
    roomInvites: [],
    roomReadMarkers: {},
    feedbacks: [
      {
        id: 'fb-seed-1',
        name: 'Raka Pratama — Fasilkom UI',
        message: 'Tampilan panda & fitur Team Room-nya ngebantu banget buat nyari partner lomba lintas fakultas!',
        createdAt: new Date(now - 5 * HOUR_MS).toISOString()
      }
    ]
  };
}

function normalizeRoomRecord(room) {
  const bioText = String(room.bio || room.note || '').trim();
  const defaultOpen = room.id === 'room-101';
  const joinedEmails = Array.isArray(room.joinedEmails)
    ? Array.from(new Set(room.joinedEmails.map((e) => String(e).toLowerCase().trim()).filter(Boolean)))
    : Array.isArray(room.member_emails)
      ? Array.from(new Set(room.member_emails.map((e) => String(e).toLowerCase().trim()).filter(Boolean)))
      : [];
  const neededRoles = Array.isArray(room.neededRoles)
    ? room.neededRoles
    : Array.isArray(room.needed_roles)
      ? room.needed_roles
      : [];
  const slotsTotal = Math.max(1, Number(room.slotsTotal ?? room.slots_total ?? 4) || 4);
  const slotsFilled = Math.max(1, Math.min(slotsTotal, Number(room.slotsFilled ?? room.slots_filled ?? 1) || 1));
  const status = room.status === 'closed' ? 'closed' : 'open';
  const roomName = String(room.roomName || room.title || 'Team Room').trim();

  return {
    ...room,
    roomName,
    title: roomName,
    oppId: room.oppId ?? room.opportunity_id ?? '',
    note: bioText,
    bio: bioText,
    description: bioText,
    neededRoles,
    slotsFilled,
    slotsTotal,
    status,
    chatOpen: typeof room.chatOpen === 'boolean' ? room.chatOpen : defaultOpen,
    joinedEmails,
    joinRequests: Array.isArray(room.joinRequests) ? room.joinRequests : [],
    invitedKeys: Array.isArray(room.invitedKeys) ? room.invitedKeys : [],
    invitedList: Array.isArray(room.invitedList) ? room.invitedList : []
  };
}

function loadStore() {
  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(storeFile)) {
      const seed = createSeedStore();
      fs.writeFileSync(storeFile, JSON.stringify(seed, null, 2), 'utf8');
      return seed;
    }
    const raw = fs.readFileSync(storeFile, 'utf8');
    const parsed = JSON.parse(raw);
    const seed = createSeedStore();
    const rawRooms = Array.isArray(parsed.rooms) ? parsed.rooms : seed.rooms;
    const rawOpps = Array.isArray(parsed.opportunities) ? parsed.opportunities : seed.opportunities;
    const seedOppMap = new Map(seed.opportunities.map((o) => [String(o.id), o]));
    let storeChanged = false;

    const mergedOpps = rawOpps.map((o) => {
      const seedMatch = seedOppMap.get(String(o.id));
      if (!seedMatch) return o;
      const patch = {};
      if (!o.isApiCreated) {
        const dl = typeof o.deadline === 'number' ? o.deadline : Date.parse(o.deadline || '');
        if (!Number.isFinite(dl) || dl < Date.now() || o.status === 'closed') {
          patch.deadline = seedMatch.deadline;
          patch.status = 'published';
          storeChanged = true;
        }
      }
      if (!o.registrationUrl && !o.registration_url && seedMatch.registrationUrl) {
        patch.registrationUrl = seedMatch.registrationUrl;
        storeChanged = true;
      }
      if (!o.description && seedMatch.description) {
        patch.description = seedMatch.description;
        storeChanged = true;
      }
      if (!o.attendanceMode && seedMatch.attendanceMode) {
        patch.attendanceMode = seedMatch.attendanceMode;
        storeChanged = true;
      }
      if (!o.feeType && seedMatch.feeType) {
        patch.feeType = seedMatch.feeType;
        storeChanged = true;
      }
      return Object.keys(patch).length ? { ...o, ...patch } : o;
    });

    const existingOppIds = new Set(mergedOpps.map((o) => String(o.id)));
    for (const seedOpp of seed.opportunities) {
      if (!existingOppIds.has(String(seedOpp.id))) {
        mergedOpps.push(seedOpp);
        existingOppIds.add(String(seedOpp.id));
        storeChanged = true;
      }
    }

    const mergedRooms = rawRooms.map(normalizeRoomRecord);
    const existingRoomIds = new Set(mergedRooms.map((r) => String(r.id)));
    for (const seedRoom of seed.rooms) {
      if (!existingRoomIds.has(String(seedRoom.id))) {
        mergedRooms.push(normalizeRoomRecord(seedRoom));
        existingRoomIds.add(String(seedRoom.id));
        storeChanged = true;
      }
    }

    const mergedRoomMessages =
      parsed.roomMessages && typeof parsed.roomMessages === 'object' ? { ...parsed.roomMessages } : { ...seed.roomMessages };
    for (const [rmId, rmMsgs] of Object.entries(seed.roomMessages || {})) {
      if (!Array.isArray(mergedRoomMessages[rmId])) {
        mergedRoomMessages[rmId] = rmMsgs;
        storeChanged = true;
      }
    }

    const mergedUsers = { ...seed.usersByEmail, ...(parsed.usersByEmail && typeof parsed.usersByEmail === 'object' ? parsed.usersByEmail : {}) };
    const nextStore = {
      opportunities: mergedOpps,
      rooms: mergedRooms,
      roomMessages: mergedRoomMessages,
      friendsByUser: parsed.friendsByUser && typeof parsed.friendsByUser === 'object' ? parsed.friendsByUser : {},
      friendships: Array.isArray(parsed.friendships) ? parsed.friendships : [],
      matchInvites: Array.isArray(parsed.matchInvites) ? parsed.matchInvites : [],
      dmMessages: parsed.dmMessages && typeof parsed.dmMessages === 'object' ? parsed.dmMessages : {},
      usersByEmail: mergedUsers,
      notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
      roomInvites: Array.isArray(parsed.roomInvites) ? parsed.roomInvites : [],
      roomReadMarkers: parsed.roomReadMarkers && typeof parsed.roomReadMarkers === 'object' ? parsed.roomReadMarkers : {},
      feedbacks: Array.isArray(parsed.feedbacks) ? parsed.feedbacks : seed.feedbacks
    };
    if (storeChanged) {
      try {
        fs.writeFileSync(storeFile, JSON.stringify(nextStore, null, 2), 'utf8');
      } catch (writeErr) {
        console.warn('Could not persist merged seed updates:', writeErr?.message || writeErr);
      }
    }
    return nextStore;
  } catch (err) {
    console.error('Failed to load store, resetting seed:', err);
    return createSeedStore();
  }
}

let store = loadStore();

function ensureUserIds() {
  let maxId = 100;
  for (const u of Object.values(store.usersByEmail || {})) {
    if (Number.isInteger(u?.id) && u.id > maxId) maxId = u.id;
  }
  for (const [email, u] of Object.entries(store.usersByEmail || {})) {
    if (u && !Number.isInteger(u.id)) {
      maxId += 1;
      u.id = maxId;
      u.email = String(u.email || email).toLowerCase().trim();
    }
  }
}
ensureUserIds();

function nextUserId() {
  let maxId = 100;
  for (const u of Object.values(store.usersByEmail || {})) {
    if (Number.isInteger(u?.id) && u.id > maxId) maxId = u.id;
  }
  return maxId + 1;
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPasswordHash(password, storedHash) {
  if (!storedHash || typeof storedHash !== 'string' || !storedHash.includes(':')) return false;
  const [salt, key] = storedHash.split(':');
  const derived = crypto.scryptSync(String(password), salt, 64);
  const keyBuf = Buffer.from(key, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function sanitizePublicProfile(profile) {
  if (!profile || typeof profile !== 'object') return null;
  const { passwordHash: _pw, ...rest } = profile;
  return rest;
}

function findUserByIdOrEmail({ userId, email }) {
  if (userId != null && userId !== '') {
    const numId = Number(userId);
    for (const u of Object.values(store.usersByEmail || {})) {
      if (Number(u?.id) === numId) return u;
    }
  }
  const clean = String(email || '').toLowerCase().trim();
  if (clean && store.usersByEmail[clean]) return store.usersByEmail[clean];
  return null;
}

function serializeUserMini(u) {
  if (!u) return null;
  const email = String(u.email || '').toLowerCase().trim();
  return {
    id: u.id,
    email,
    friendKey: email,
    name: u.name || email.split('@')[0],
    univ: u.univ || 'Universitas Indonesia',
    major: u.major || 'Mahasiswa',
    batch: u.batch || '2024',
    photoUrl: u.photoUrl || '',
    initials: getInitials(u.name || email),
    skills: Array.isArray(u.skills) ? u.skills : []
  };
}

function persistStore() {
  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const tmpFile = storeFile + '.tmp';
    fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tmpFile, storeFile);
  } catch (err) {
    console.error('Failed to persist store:', err);
  }
}

function getDmThreadKey(idA, idB) {
  return [String(idA).toLowerCase().trim(), String(idB).toLowerCase().trim()].sort().join('__');
}

function getInitials(name = 'MH') {
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('') || 'MH';
}

const GOOGLE_CLIENT_ID = String(process.env.GOOGLE_CLIENT_ID || '').trim();
const ALLOWED_EMAIL_DOMAINS = String(process.env.ALLOWED_EMAIL_DOMAINS || '')
  .split(',')
  .map((d) => d.trim().toLowerCase())
  .filter(Boolean);
const SESSION_SECRET =
  String(process.env.SESSION_SECRET || process.env.FLASK_SECRET_KEY || '').trim() ||
  'sinfo-secondchoice-session-secret';
const SESSION_COOKIE_NAME = 'sinfo_session';
const IS_PROD = process.env.NODE_ENV === 'production';

function parseCookies(req) {
  const header = req.headers.cookie;
  if (!header) return {};
  const cookies = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        cookies[key] = decodeURIComponent(val);
      } catch {
        cookies[key] = val;
      }
    }
  }
  return cookies;
}

function signSessionEmail(email) {
  const payload = Buffer.from(String(email).toLowerCase().trim(), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionCookie(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    return Buffer.from(payload, 'base64url').toString('utf8');
  } catch {
    return null;
  }
}

function setSessionCookie(res, email) {
  res.cookie(SESSION_COOKIE_NAME, signSessionEmail(email), {
    httpOnly: true,
    sameSite: 'lax',
    secure: IS_PROD,
    path: '/'
  });
}

function clearSessionCookie(res) {
  res.clearCookie(SESSION_COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: IS_PROD,
    path: '/'
  });
}

function getSessionUser(req) {
  const cookies = parseCookies(req);
  const email = verifySessionCookie(cookies[SESSION_COOKIE_NAME]);
  if (!email) return null;
  return store.usersByEmail[email] || null;
}

function getActorEmail(req) {
  const sessionUser = getSessionUser(req);
  if (sessionUser?.email) return sessionUser.email.toLowerCase().trim();
  return String(req.headers['x-user-email'] || '').toLowerCase().trim();
}

function sanitizePhotoUrl(raw) {
  const str = typeof raw === 'string' ? raw.trim() : '';
  return str.startsWith('data:image/') || str.startsWith('https://') || str.startsWith('http://') || str.startsWith('/media/')
    ? str
    : '';
}

function sanitizeProfileLinks(rawLinks) {
  const obj = rawLinks && typeof rawLinks === 'object' ? rawLinks : {};
  return {
    github: sanitizeExternalUrl(obj.github || ''),
    linkedin: sanitizeExternalUrl(obj.linkedin || ''),
    portfolio: sanitizeExternalUrl(obj.portfolio || '')
  };
}

function sanitizeAvatarAccent(raw) {
  const val = String(raw || '').trim().toLowerCase();
  return ['indigo', 'violet', 'sky', 'emerald', 'rose'].includes(val) ? val : 'indigo';
}

function sanitizeAvatarFrame(raw) {
  const val = String(raw || '').trim().toLowerCase();
  return val === 'rounded' ? 'rounded' : 'circle';
}

function sanitizeExternalUrl(raw) {
  const str = typeof raw === 'string' ? raw.trim() : '';
  if (!str) return '';
  const candidate = /^https?:\/\//i.test(str) ? str : `https://${str}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch {
    // invalid URL
  }
  return '';
}

async function verifyGoogleIdToken(tokenStr) {
  if (!GOOGLE_CLIENT_ID) {
    throw new Error('GOOGLE_CLIENT_ID belum dikonfigurasi di server (.env / Environment Variables).');
  }
  const url = `https://oauth2.googleapis.com/tokeninfo?${new URLSearchParams({ id_token: tokenStr })}`;
  let idinfo;
  try {
    const resp = await fetch(url);
    if (!resp.ok) {
      throw new Error('Token Google tidak valid atau sudah kedaluwarsa.');
    }
    idinfo = await resp.json();
  } catch (err) {
    if (err instanceof Error && err.message.includes('Token Google')) throw err;
    throw new Error('Gagal menghubungi server Google Auth API.');
  }

  if (idinfo.aud !== GOOGLE_CLIENT_ID) {
    throw new Error('Audience token tidak cocok dengan GOOGLE_CLIENT_ID.');
  }
  const exp = Number(idinfo.exp || 0);
  if (exp < Math.floor(Date.now() / 1000)) {
    throw new Error('Token Google sudah kedaluwarsa.');
  }
  const issuer = idinfo.iss || '';
  if (issuer !== 'accounts.google.com' && issuer !== 'https://accounts.google.com') {
    throw new Error('Issuer token bukan berasal dari Google.');
  }
  const email = String(idinfo.email || '').trim().toLowerCase();
  const emailVerified = ['true', '1'].includes(String(idinfo.email_verified ?? '').toLowerCase());
  if (!email || !emailVerified) {
    throw new Error('Email Google belum terverifikasi.');
  }
  if (ALLOWED_EMAIL_DOMAINS.length > 0) {
    const domain = email.split('@').pop() || '';
    if (!ALLOWED_EMAIL_DOMAINS.includes(domain)) {
      throw new Error(`Hanya akun dengan domain (${ALLOWED_EMAIL_DOMAINS.join(', ')}) yang diizinkan.`);
    }
  }
  return { ...idinfo, email };
}

const MAX_CHAT_MESSAGE_LEN = 600;

function createNotification(recipientEmail, type, title, body = '', meta = null) {
  const email = String(recipientEmail || '').toLowerCase().trim();
  if (!email) return null;
  if (!Array.isArray(store.notifications)) store.notifications = [];
  const notif = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    recipient_email: email,
    type: String(type || 'general').trim(),
    title: String(title || '').trim().slice(0, 150),
    body: String(body || '').trim(),
    ...(meta && typeof meta === 'object' ? { meta } : {}),
    is_read: false,
    created_at: new Date().toISOString()
  };
  store.notifications.unshift(notif);
  if (store.notifications.length > 500) {
    store.notifications = store.notifications.slice(0, 500);
  }
  broadcast('notification:new', { recipient_email: email, notification: notif });
  return notif;
}

function serializeRoom(room) {
  const normalized = normalizeRoomRecord(room);
  return {
    ...normalized,
    opportunity_id: normalized.oppId,
    title: normalized.roomName,
    description: normalized.bio,
    needed_roles: normalized.neededRoles,
    slots_total: normalized.slotsTotal,
    slots_filled: normalized.slotsFilled,
    leader_email: normalized.leaderEmail || '',
    member_emails: normalized.joinedEmails
  };
}

function serializeInvite(invite) {
  const room = store.rooms.find((r) => String(r.id) === String(invite.room_id));
  return {
    id: invite.id,
    room_id: invite.room_id,
    room_title: room ? room.roomName : invite.room_title || 'Team Room',
    room_opp_title: room ? room.oppTitle : invite.room_opp_title || '',
    leader_name: room ? room.leaderName : invite.leader_name || '',
    slots_filled: room ? room.slotsFilled : invite.slots_filled || 1,
    slots_total: room ? room.slotsTotal : invite.slots_total || 4,
    room_status: room ? room.status || 'open' : 'closed',
    invited_email: invite.invited_email,
    invited_by_email: invite.invited_by_email,
    status: invite.status,
    created_at: invite.created_at,
    responded_at: invite.responded_at || null
  };
}

function closeExpiredOpportunities() {
  let changed = false;
  const now = Date.now();
  for (const opp of store.opportunities) {
    const dl = typeof opp.deadline === 'number' ? opp.deadline : Date.parse(opp.deadline || '');
    if (Number.isFinite(dl) && dl < now && (opp.status || 'published') === 'published') {
      opp.status = 'closed';
      changed = true;
    }
  }
  if (changed) persistStore();
}

function serializeApiOpportunity(opp) {
  const deadlineMs = typeof opp.deadline === 'number' ? opp.deadline : Date.parse(opp.deadline || '');
  const deadlineIso = Number.isFinite(deadlineMs) ? new Date(deadlineMs).toISOString() : null;
  const expired = Number.isFinite(deadlineMs) ? deadlineMs < Date.now() : false;
  const status = expired && (opp.status || 'published') === 'published' ? 'closed' : opp.status || 'published';
  const regUrl = sanitizeExternalUrl(opp.registrationUrl || opp.registration_url || '');
  return {
    id: opp.id,
    apiId: opp.id,
    isApiCreated: Boolean(opp.isApiCreated),
    title: opp.title,
    category: opp.category,
    organizer: opp.organizer,
    description: opp.description || '',
    format: opp.format || 'Online • Gratis',
    attendance_mode: opp.attendanceMode || '',
    attendanceMode: opp.attendanceMode || '',
    fee_type: opp.feeType || '',
    feeType: opp.feeType || '',
    views_count: Number(opp.viewsCount || 0),
    viewsCount: Number(opp.viewsCount || 0),
    interested_count: Number(opp.interestedCount || 0),
    interestedCount: Number(opp.interestedCount || 0),
    benefits: Array.isArray(opp.benefits) ? opp.benefits : [],
    registration_url: regUrl,
    registrationUrl: regUrl,
    deadline: deadlineIso,
    created_at: opp.createdAt || null,
    is_expired: expired,
    is_active: !expired && ['published', 'open'].includes(status),
    status,
    created_by_email: opp.createdByEmail || '',
    createdBy: (opp.createdByEmail || '').toLowerCase(),
    roomOpeners: Array.isArray(opp.roomOpeners) ? opp.roomOpeners : []
  };
}

app.use((_req, res, next) => {
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  next();
});
app.use(express.json({ limit: '6mb' }));
app.use('/vendor/gsap', express.static(gsapDir));
app.use('/vendor/lenis', express.static(lenisDir));
app.use(express.static(publicDir));

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

function broadcast(eventType, payload) {
  const frame = JSON.stringify({ type: eventType, payload });
  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(frame);
    }
  });
}

wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.on('pong', () => {
    ws.isAlive = true;
  });
  ws.on('message', (raw) => {
    try {
      const msg = JSON.parse(String(raw || ''));
      if (msg && msg.type === 'ping') {
        ws.isAlive = true;
        if (ws.readyState === 1) {
          ws.send(JSON.stringify({ type: 'pong', payload: { ts: Date.now() } }));
        }
      }
    } catch (_err) {}
  });
  ws.send(JSON.stringify({ type: 'ws:connected', payload: { ok: true } }));
});

const wsHeartbeatTimer = setInterval(() => {
  wss.clients.forEach((client) => {
    if (client.isAlive === false) {
      try {
        client.terminate();
      } catch (_err) {}
      return;
    }
    client.isAlive = false;
    try {
      client.ping();
    } catch (_err) {}
  });
}, 25000);
if (typeof wsHeartbeatTimer.unref === 'function') wsHeartbeatTimer.unref();

// -------------------------------------------------------------------
// GOOGLE AUTH & SESSION ENDPOINTS
// -------------------------------------------------------------------
app.get('/api/auth/config', (_req, res) => {
  res.json({
    googleClientId: GOOGLE_CLIENT_ID,
    googleAuthEnabled: Boolean(GOOGLE_CLIENT_ID),
    googleAuthSdk: true,
    realtimeWs: true,
    allowedDomains: ALLOWED_EMAIL_DOMAINS
  });
});

app.get('/api/auth/me', (req, res) => {
  const profile = getSessionUser(req);
  if (!profile) {
    return res.json({ authenticated: false, user: null });
  }
  const needsOnboarding = !(profile.onboardingCompleted || (profile.univ && profile.major));
  res.json({
    authenticated: true,
    user: sanitizePublicProfile(profile),
    needsOnboarding,
    savedIds: Array.isArray(profile.savedIds) ? profile.savedIds.map(String) : []
  });
});

app.post('/api/auth/google', async (req, res) => {
  const credential = String(req.body?.credential || '').trim();
  if (!credential) {
    return res.status(400).json({ ok: false, error: 'Google ID token (credential) tidak ditemukan.' });
  }

  try {
    const idinfo = await verifyGoogleIdToken(credential);
    const googleSub = String(idinfo.sub || '').trim();
    const email = idinfo.email;
    const name = String(idinfo.name || email.split('@')[0]).trim();
    const picture = sanitizePhotoUrl(idinfo.picture);

    const existing = store.usersByEmail[email] || null;
    const photoUrl =
      existing && String(existing.photoUrl || '').startsWith('data:image/')
        ? existing.photoUrl
        : picture || existing?.photoUrl || '';

    const profile = {
      id: existing?.id || nextUserId(),
      email,
      name: existing?.name || name,
      univ: existing?.univ || '',
      major: existing?.major || '',
      batch: existing?.batch || '2024',
      photoUrl,
      interests: Array.isArray(existing?.interests) ? existing.interests : ['Lomba & Kompetisi'],
      skills: Array.isArray(existing?.skills) ? existing.skills : ['Kolaborasi Tim'],
      achievements: Array.isArray(existing?.achievements) ? existing.achievements : [],
      savedIds: Array.isArray(existing?.savedIds) ? existing.savedIds.map(String) : [],
      googleSub,
      passwordHash: existing?.passwordHash || null,
      authProvider: 'google',
      onboardingCompleted: Boolean(existing?.onboardingCompleted || (existing?.univ && existing?.major))
    };

    store.usersByEmail[email] = profile;
    persistStore();
    setSessionCookie(res, email);

    res.json({
      ok: true,
      user: sanitizePublicProfile(profile),
      needsOnboarding: !profile.onboardingCompleted,
      savedIds: profile.savedIds
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Verifikasi Google gagal.';
    res.status(401).json({ ok: false, error: message });
  }
});

app.post('/api/auth/register', (req, res) => {
  const email = String(req.body?.email || '').toLowerCase().trim();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const name = String(req.body?.name || '').trim().slice(0, 150);
  const univ = String(req.body?.univ || '').trim().slice(0, 150);
  const major = String(req.body?.major || '').trim().slice(0, 150);
  const batch = String(req.body?.batch || '2024').trim().slice(0, 20) || '2024';

  if (!email || !email.includes('@') || !email.split('@').pop().includes('.')) {
    return res.status(400).json({ ok: false, error: 'Format email tidak valid.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ ok: false, error: 'Kata sandi minimal 6 karakter.' });
  }
  if (store.usersByEmail[email]) {
    return res.status(409).json({ ok: false, error: 'Email sudah terdaftar. Silakan login.' });
  }

  const displayName = name || email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const interests = Array.isArray(req.body?.interests) && req.body.interests.length
    ? req.body.interests.map((x) => String(x).trim()).filter(Boolean)
    : ['Lomba & Kompetisi'];
  const skills = Array.isArray(req.body?.skills) && req.body.skills.length
    ? req.body.skills.map((x) => String(x).trim()).filter(Boolean)
    : ['Kolaborasi Tim'];

  const profile = {
    id: nextUserId(),
    email,
    name: displayName,
    univ,
    major,
    batch,
    photoUrl: '',
    interests,
    skills,
    achievements: [],
    savedIds: [],
    googleSub: null,
    passwordHash: hashPassword(password),
    authProvider: 'email',
    onboardingCompleted: Boolean(univ && major)
  };
  store.usersByEmail[email] = profile;
  persistStore();
  setSessionCookie(res, email);

  res.status(201).json({
    ok: true,
    user: sanitizePublicProfile(profile),
    needsOnboarding: !profile.onboardingCompleted,
    savedIds: profile.savedIds
  });
});

app.post('/api/auth/login', (req, res) => {
  const email = String(req.body?.email || '').toLowerCase().trim();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!email || !password) {
    return res.status(400).json({ ok: false, error: 'Email dan kata sandi wajib diisi.' });
  }
  const existing = store.usersByEmail[email];
  if (!existing) {
    return res.status(401).json({ ok: false, error: 'Email atau kata sandi salah.' });
  }
  if (existing.passwordHash) {
    if (!verifyPasswordHash(password, existing.passwordHash)) {
      return res.status(401).json({ ok: false, code: 'INVALID_CREDENTIALS', error: 'Kata sandi salah.' });
    }
  } else if (existing.authProvider === 'demo') {
    existing.passwordHash = hashPassword(password);
    persistStore();
  } else {
    return res.status(401).json({ ok: false, code: 'INVALID_CREDENTIALS', error: 'Akun ini terdaftar via Google. Silakan masuk dengan tombol Google atau atur kata sandi.' });
  }
  setSessionCookie(res, email);
  const needsOnboarding = !(existing.onboardingCompleted || (existing.univ && existing.major));
  res.json({
    ok: true,
    user: sanitizePublicProfile(existing),
    needsOnboarding,
    savedIds: Array.isArray(existing.savedIds) ? existing.savedIds.map(String) : []
  });
});

function escapeServerHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

app.get('/api/auth/sso/login', (req, res) => {
  const quickEmail = String(req.query.email || '').toLowerCase().trim();
  if (quickEmail && store.usersByEmail[quickEmail]) {
    setSessionCookie(res, quickEmail);
    return res.redirect('/?sso=1');
  }
  const sampleUsers = Object.values(store.usersByEmail || {})
    .slice(0, 6)
    .map((u) => ({
      email: String(u.email || '').toLowerCase().trim(),
      name: String(u.name || 'Mahasiswa').trim(),
      univ: String(u.univ || 'Universitas Indonesia').trim(),
      major: String(u.major || 'Mahasiswa').trim()
    }));

  const cardsHtml = sampleUsers
    .map(
      (u) => `
        <form method="POST" action="/api/auth/sso/complete" style="margin:0;">
          <input type="hidden" name="email" value="${escapeServerHtml(u.email)}" />
          <input type="hidden" name="mode" value="existing" />
          <button type="submit" class="sso-account-btn">
            <div class="sso-avatar">${escapeServerHtml(getInitials(u.name))}</div>
            <div class="sso-acc-meta">
              <strong>${escapeServerHtml(u.name)}</strong>
              <span>${escapeServerHtml(u.univ)} &bull; ${escapeServerHtml(u.major)}</span>
              <small>${escapeServerHtml(u.email)}</small>
            </div>
            <span class="sso-go-text">Masuk</span>
          </button>
        </form>
      `
    )
    .join('');

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Masuk SSO UI — SI INFO</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      background: linear-gradient(155deg, #070b24 0%, #12164a 45%, #221659 80%, #35165a 100%);
      color: #f8fafc;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    .sso-card {
      width: 100%;
      max-width: 520px;
      background: rgba(15, 23, 56, 0.9);
      border: 1px solid rgba(199, 210, 254, 0.22);
      border-radius: 22px;
      padding: 1.75rem;
      box-shadow: 0 28px 72px rgba(3, 6, 22, 0.72);
    }
    .sso-top { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 1rem; }
    .sso-brand { display: flex; align-items: center; gap: 0.55rem; font-weight: 800; font-size: 1rem; }
    .sso-back { color: #c7d2fe; text-decoration: none; font-size: 0.82rem; font-weight: 700; padding: 0.4rem 0.8rem; border-radius: 10px; border: 1px solid rgba(199,210,254,0.22); background: rgba(255,255,255,0.06); }
    .sso-back:hover { background: rgba(255,255,255,0.14); color: #fff; }
    h1 { font-size: 1.32rem; font-weight: 800; margin-bottom: 0.35rem; }
    p.sub { font-size: 0.86rem; color: #94a3b8; line-height: 1.5; margin-bottom: 1.15rem; }
    .sso-section-title { font-size: 0.76rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #a5b4fc; margin-bottom: 0.55rem; }
    .sso-accounts { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1.25rem; max-height: 250px; overflow-y: auto; }
    .sso-account-btn {
      width: 100%; display: flex; align-items: center; gap: 0.75rem; text-align: left;
      padding: 0.7rem 0.9rem; border-radius: 12px; cursor: pointer;
      background: rgba(255,255,255,0.05); border: 1px solid rgba(199,210,254,0.16); color: #f8fafc;
      transition: all 0.16s ease;
    }
    .sso-account-btn:hover { background: rgba(99,102,241,0.22); border-color: #818cf8; }
    .sso-avatar {
      width: 38px; height: 38px; border-radius: 999px; flex-shrink: 0;
      display: inline-flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.82rem;
      background: linear-gradient(135deg, #4f46e5, #9333ea); color: #fff;
    }
    .sso-acc-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.08rem; }
    .sso-acc-meta strong { font-size: 0.88rem; }
    .sso-acc-meta span, .sso-acc-meta small { font-size: 0.74rem; color: #94a3b8; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .sso-go-text { font-size: 0.78rem; font-weight: 700; color: #c7d2fe; padding: 0.35rem 0.75rem; border-radius: 9px; background: rgba(99,102,241,0.24); }
    .sso-divider { border-top: 1px solid rgba(199,210,254,0.16); padding-top: 1.15rem; margin-top: 0.25rem; }
    .sso-form { display: flex; flex-direction: column; gap: 0.75rem; }
    label { display: flex; flex-direction: column; gap: 0.32rem; font-size: 0.78rem; font-weight: 700; color: #cbd5e1; }
    input { padding: 0.65rem 0.85rem; border-radius: 10px; border: 1px solid rgba(199,210,254,0.24); background: rgba(7,11,32,0.75); color: #f8fafc; font-size: 0.86rem; }
    input:focus { outline: none; border-color: #818cf8; box-shadow: 0 0 0 3px rgba(99,102,241,0.24); }
    .sso-submit {
      padding: 0.75rem 1.2rem; border-radius: 12px; border: none; cursor: pointer;
      background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; font-weight: 700; font-size: 0.88rem;
    }
    .sso-submit:hover { filter: brightness(1.08); }
  </style>
</head>
<body>
  <div class="sso-card">
    <div class="sso-top">
      <div class="sso-brand">SI INFO &bull; Portal SSO Mahasiswa</div>
      <a href="/" class="sso-back">Kembali</a>
    </div>
    <h1>Masuk ke Akun Mahasiswa</h1>
    <p class="sub">Pilih akun mahasiswa aktif untuk masuk instan atau buat profil mahasiswa baru untuk langsung menyesuaikan data profilmu.</p>
    <p class="sso-section-title">Akun Mahasiswa Terdaftar</p>
    <div class="sso-accounts">${cardsHtml}</div>
    <div class="sso-divider">
      <p class="sso-section-title">Atau Buat / Masuk dengan Profil Baru</p>
      <form method="POST" action="/api/auth/sso/complete" class="sso-form">
        <label>
          <span>Nama Lengkap</span>
          <input type="text" name="name" required placeholder="Contoh: Raka Pratama" />
        </label>
        <label>
          <span>Email Kampus / Mahasiswa</span>
          <input type="email" name="email" required placeholder="contoh: raka.pratama@ui.ac.id" />
        </label>
        <button type="submit" class="sso-submit">Lanjutkan &amp; Atur Profil</button>
      </form>
    </div>
  </div>
</body>
</html>`);
});

app.post('/api/auth/sso/complete', express.urlencoded({ extended: false }), (req, res) => {
  const email = String(req.body?.email || '').toLowerCase().trim();
  const name = String(req.body?.name || '').trim().slice(0, 150);
  const acceptsJson = String(req.headers.accept || '').includes('application/json') || req.is('application/json');

  if (!email || !email.includes('@')) {
    if (acceptsJson) return res.status(400).json({ ok: false, error: 'Email tidak valid.' });
    return res.redirect('/?sso_error=' + encodeURIComponent('Format email tidak valid.'));
  }

  let profile = store.usersByEmail[email] || null;
  if (!profile) {
    const displayName = name || email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    profile = {
      id: nextUserId(),
      email,
      name: displayName,
      univ: '',
      major: '',
      batch: '2024',
      bio: '',
      links: { github: '', linkedin: '', portfolio: '' },
      avatarAccent: 'indigo',
      avatarFrame: 'circle',
      photoUrl: '',
      photoOriginalUrl: '',
      interests: ['Lomba & Kompetisi'],
      skills: ['Kolaborasi Tim'],
      achievements: [],
      savedIds: [],
      googleSub: null,
      passwordHash: null,
      authProvider: 'sso_ui',
      onboardingCompleted: false
    };
    store.usersByEmail[email] = profile;
    persistStore();
  }

  setSessionCookie(res, email);
  const needsOnboarding = !(profile.onboardingCompleted || (profile.univ && profile.major));
  if (acceptsJson) {
    return res.json({
      ok: true,
      user: sanitizePublicProfile(profile),
      needsOnboarding,
      savedIds: Array.isArray(profile.savedIds) ? profile.savedIds.map(String) : []
    });
  }
  return res.redirect('/?sso=1');
});

app.post('/api/auth/logout', (_req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

// -------------------------------------------------------------------
// REST API ENDPOINTS
// -------------------------------------------------------------------
function getFriendsForEmail(email) {
  const clean = String(email || '').toLowerCase().trim();
  if (!clean) return [];
  const map = new Map();
  for (const f of store.friendsByUser[clean] || []) {
    const key = String(f.friendKey || f.email || '').toLowerCase().trim();
    if (key) {
      const userObj = store.usersByEmail[key];
      map.set(key, {
        ...f,
        id: f.id || userObj?.id || null,
        email: f.email || userObj?.email || (key.includes('@') ? key : ''),
        photoUrl: f.photoUrl || userObj?.photoUrl || ''
      });
    }
  }
  for (const row of store.friendships || []) {
    if (row.status !== 'accepted') continue;
    if (row.fromEmail !== clean && row.toEmail !== clean) continue;
    const otherEmail = row.fromEmail === clean ? row.toEmail : row.fromEmail;
    if (!otherEmail || map.has(otherEmail)) continue;
    const otherUser = store.usersByEmail[otherEmail];
    map.set(otherEmail, serializeUserMini(otherUser || { email: otherEmail, name: otherEmail.split('@')[0] }));
  }
  return Array.from(map.values());
}

app.get('/api/bootstrap', (req, res) => {
  closeExpiredOpportunities();
  const email = String(req.query.email || getActorEmail(req) || '').toLowerCase().trim();
  const friends = email ? getFriendsForEmail(email) : [];
  const savedProfile = email ? sanitizePublicProfile(store.usersByEmail[email] || null) : null;

  const opportunitiesForBootstrap = store.opportunities.map((o) => {
    const regUrl = sanitizeExternalUrl(o.registrationUrl || o.registration_url || '');
    return {
      ...o,
      apiId: o.id,
      createdBy: (o.createdByEmail || '').toLowerCase(),
      registrationUrl: regUrl,
      registration_url: regUrl
    };
  });

  const roomsForBootstrap = store.rooms.map(serializeRoom);
  const notifications = email
    ? (store.notifications || []).filter((n) => n.recipient_email === email)
    : [];
  const unreadNotificationsCount = notifications.filter((n) => !n.is_read).length;
  const pendingInvites = email
    ? (store.roomInvites || [])
        .filter((inv) => inv.invited_email === email && inv.status === 'pending')
        .map(serializeInvite)
    : [];

  res.json({
    opportunities: opportunitiesForBootstrap,
    rooms: roomsForBootstrap,
    roomMessages: store.roomMessages,
    feedbacks: store.feedbacks,
    friends,
    savedProfile,
    unreadNotificationsCount,
    pendingInvites
  });
});

app.post('/api/user/sync', (req, res) => {
  const user = req.body?.user;
  if (!user || !user.email || !user.name) {
    return res.status(400).json({ error: 'Invalid user payload' });
  }
  const email = String(user.email).toLowerCase().trim();
  const existing = store.usersByEmail[email] || {};
  const savedIds = Array.isArray(req.body?.savedIds)
    ? req.body.savedIds.map(String)
    : Array.isArray(existing.savedIds)
      ? existing.savedIds.map(String)
      : [];
  const safePhoto = sanitizePhotoUrl(user.photoUrl);
  const safeOriginalPhoto = sanitizePhotoUrl(user.photoOriginalUrl);
  const univ = String(user.univ || existing.univ || 'Universitas Indonesia').trim();
  const major = String(user.major || existing.major || 'Mahasiswa').trim();
  const bio = typeof user.bio === 'string' ? user.bio.trim().slice(0, 600) : String(existing.bio || '').trim();
  const links = user.links !== undefined ? sanitizeProfileLinks(user.links) : sanitizeProfileLinks(existing.links);
  const avatarAccent = user.avatarAccent !== undefined ? sanitizeAvatarAccent(user.avatarAccent) : sanitizeAvatarAccent(existing.avatarAccent);
  const avatarFrame = user.avatarFrame !== undefined ? sanitizeAvatarFrame(user.avatarFrame) : sanitizeAvatarFrame(existing.avatarFrame);

  store.usersByEmail[email] = {
    id: existing.id || nextUserId(),
    email,
    name: String(user.name).trim(),
    univ,
    major,
    batch: String(user.batch || existing.batch || '2024').trim(),
    bio,
    links,
    avatarAccent,
    avatarFrame,
    photoUrl: safePhoto || (user.photoUrl === '' ? '' : existing.photoUrl || ''),
    photoOriginalUrl: safeOriginalPhoto || (user.photoUrl === '' ? '' : existing.photoOriginalUrl || ''),
    interests: Array.isArray(user.interests) ? user.interests : existing.interests || ['Lomba & Kompetisi'],
    skills: Array.isArray(user.skills) ? user.skills : existing.skills || ['Kolaborasi Tim'],
    achievements: Array.isArray(user.achievements) ? user.achievements : existing.achievements || [],
    savedIds,
    googleSub: existing.googleSub || null,
    passwordHash: existing.passwordHash || null,
    authProvider: String(user.authProvider || existing.authProvider || 'demo'),
    onboardingCompleted: Boolean(univ && major)
  };
  persistStore();
  setSessionCookie(res, email);
  res.json({ ok: true, user: sanitizePublicProfile(store.usersByEmail[email]) });
});

app.get('/api/users/profile', (req, res) => {
  const targetEmail = String(req.query.email || '').toLowerCase().trim();
  if (!targetEmail) {
    return res.status(400).json({ ok: false, error: 'Parameter email wajib diisi.' });
  }
  const existing = store.usersByEmail[targetEmail];
  if (existing) {
    return res.json({
      ok: true,
      user: {
        ...sanitizePublicProfile(existing),
        verified: existing.authProvider === 'google' || existing.authProvider === 'sso_ui' || Boolean(existing.verified)
      }
    });
  }
  const roomMatch = store.rooms.find((r) => String(r.leaderEmail || '').toLowerCase() === targetEmail);
  if (roomMatch) {
    return res.json({
      ok: true,
      user: {
        email: targetEmail,
        name: roomMatch.leaderName || targetEmail.split('@')[0],
        univ: roomMatch.leaderUniv || 'Universitas Indonesia',
        major: 'Ketua Tim',
        batch: '2024',
        bio: roomMatch.bio || '',
        photoUrl: roomMatch.leaderPhotoUrl || '',
        interests: [roomMatch.category || 'Lomba & Kompetisi'],
        skills: Array.isArray(roomMatch.neededRoles) ? roomMatch.neededRoles : [],
        achievements: [],
        verified: false
      }
    });
  }
  return res.status(404).json({ ok: false, error: 'Profil mahasiswa tidak ditemukan.' });
});

app.post('/api/upload/avatar', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.body?.email || '').toLowerCase().trim();
  const dataUrl = sanitizePhotoUrl(req.body?.dataUrl || req.body?.url || '');
  if (!dataUrl) {
    return res.status(400).json({ ok: false, error: 'Data gambar tidak valid.' });
  }
  if (actorEmail && store.usersByEmail[actorEmail]) {
    store.usersByEmail[actorEmail].photoUrl = dataUrl;
    if (req.body?.originalDataUrl) {
      const safeOrig = sanitizePhotoUrl(req.body.originalDataUrl);
      if (safeOrig) store.usersByEmail[actorEmail].photoOriginalUrl = safeOrig;
    }
    persistStore();
  }
  res.json({ ok: true, url: dataUrl });
});

app.post('/api/upload/certificate', (req, res) => {
  const dataUrl = typeof req.body?.dataUrl === 'string' ? req.body.dataUrl.trim() : '';
  const name = String(req.body?.name || 'sertifikat').trim().slice(0, 120);
  if (
    !dataUrl ||
    (!dataUrl.startsWith('data:image/') && !dataUrl.startsWith('data:application/pdf') && !dataUrl.startsWith('https://') && !dataUrl.startsWith('http://'))
  ) {
    return res.status(400).json({ ok: false, error: 'Format sertifikat tidak valid.' });
  }
  const certType = dataUrl.startsWith('data:application/pdf') ? 'pdf' : 'image';
  res.json({ ok: true, url: dataUrl, certType, original_name: name });
});

app.get('/api/opportunities', (req, res) => {
  closeExpiredOpportunities();
  const category = String(req.query.category || '').trim().toLowerCase();
  const statusParam = String(req.query.status || '').trim().toLowerCase();
  const q = String(req.query.q || '').trim().toLowerCase();
  const activeParam = String(req.query.active || '').trim().toLowerCase();
  const modeParam = String(req.query.mode || '').trim().toLowerCase();
  const feeParam = String(req.query.fee || '').trim().toLowerCase();
  const sortParam = String(req.query.sort || 'latest').trim().toLowerCase();

  const filtered = store.opportunities.filter((o) => {
    if (category && category !== 'all' && category !== 'semua' && String(o.category || '').toLowerCase() !== category) {
      return false;
    }
    const oppStatus = String(o.status || 'published').toLowerCase();
    if (statusParam && statusParam !== 'all' && oppStatus !== statusParam) {
      return false;
    }
    if (modeParam && modeParam !== 'all') {
      const oppMode = String(o.attendanceMode || '').toLowerCase() || (
        String(o.format || '').toLowerCase().includes('hybrid') ? 'hybrid' :
        String(o.format || '').toLowerCase().includes('offline') ? 'offline' :
        String(o.format || '').toLowerCase().includes('online') ? 'online' : ''
      );
      if (oppMode !== modeParam) return false;
    }
    if (feeParam && feeParam !== 'all') {
      const oppFee = String(o.feeType || '').toLowerCase() || (
        String(o.format || '').toLowerCase().includes('berbayar') ? 'berbayar' :
        String(o.format || '').toLowerCase().includes('gratis') ? 'gratis' : ''
      );
      if (oppFee !== feeParam) return false;
    }
    if (q) {
      const benefitsStr = Array.isArray(o.benefits) ? o.benefits.join(' ') : '';
      const hay = `${o.title || ''} ${o.organizer || ''} ${o.category || ''} ${o.description || ''} ${o.format || ''} ${benefitsStr}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (['true', '1', 'yes'].includes(activeParam)) {
      const dl = typeof o.deadline === 'number' ? o.deadline : Date.parse(o.deadline || '');
      if (Number.isFinite(dl) && dl < Date.now()) return false;
      if (oppStatus === 'closed' || oppStatus === 'rejected') return false;
    }
    return true;
  });

  const results = filtered.map(serializeApiOpportunity);
  if (sortParam === 'popular') {
    results.sort((a, b) => (b.viewsCount - a.viewsCount) || (b.interestedCount - a.interestedCount));
  } else if (sortParam === 'deadline') {
    results.sort((a, b) => (Date.parse(a.deadline || '') || Infinity) - (Date.parse(b.deadline || '') || Infinity));
  }
  res.json({ count: results.length, results });
});

app.post('/api/opportunities', (req, res) => {
  const { title, category, organizer, format, days, deadline, benefits, initiator, registrationUrl, registration_url } = req.body || {};
  if (!title || !category || !organizer) {
    return res.status(400).json({ error: 'Judul, kategori, dan penyelenggara wajib diisi.' });
  }

  let deadlineMs;
  if (deadline) {
    const parsed = Date.parse(String(deadline));
    deadlineMs = Number.isNaN(parsed) ? Date.now() + 7 * DAY_MS : parsed;
  } else {
    const cleanDays = Math.max(1, Math.min(365, Number(days) || 7));
    deadlineMs = Date.now() + cleanDays * DAY_MS;
  }

  const actorEmail = getActorEmail(req) || (initiator?.email ? String(initiator.email).toLowerCase().trim() : '');
  const safeRegUrl = sanitizeExternalUrl(registrationUrl || registration_url || '');
  const opp = {
    id: `opp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    isApiCreated: true,
    createdByEmail: actorEmail,
    status: deadlineMs < Date.now() ? 'closed' : 'published',
    title: String(title).trim(),
    category: String(category).trim(),
    organizer: String(organizer).trim(),
    format: String(format || 'Online • Gratis').trim(),
    registrationUrl: safeRegUrl,
    deadline: deadlineMs,
    benefits: Array.isArray(benefits) && benefits.length ? benefits.map((b) => String(b).trim()).filter(Boolean) : ['Sertifikat Peserta'],
    roomOpeners: initiator?.name
      ? [
          {
            name: String(initiator.name).trim(),
            univ: String(initiator.univ || 'Universitas Indonesia').trim(),
            role: 'Inisiator Info',
            initials: getInitials(initiator.name),
            color: '#4f46e5',
            email: actorEmail
          }
        ]
      : []
  };

  store.opportunities.unshift(opp);
  persistStore();
  const serialized = serializeApiOpportunity(opp);
  broadcast('opportunity:created', serialized);
  res.status(201).json({ ...serialized, opportunity: opp });
});

app.patch('/api/opportunities/:oppId', (req, res) => {
  const { oppId } = req.params;
  const opp = store.opportunities.find((o) => String(o.id) === String(oppId));
  if (!opp) {
    return res.status(404).json({ error: 'Opportunity tidak ditemukan.' });
  }
  const actorEmail = getActorEmail(req);
  if (!opp.createdByEmail || actorEmail !== opp.createdByEmail.toLowerCase()) {
    return res.status(403).json({ error: 'Hanya pembuat info yang diizinkan mengubah peluang ini.' });
  }

  const { title, category, organizer, format, benefits, deadline, registrationUrl, registration_url } = req.body || {};
  if (typeof title === 'string' && title.trim()) opp.title = title.trim();
  if (typeof category === 'string' && category.trim()) opp.category = category.trim();
  if (typeof organizer === 'string' && organizer.trim()) opp.organizer = organizer.trim();
  if (typeof format === 'string') opp.format = format.trim();
  if (registrationUrl !== undefined || registration_url !== undefined) {
    opp.registrationUrl = sanitizeExternalUrl(registrationUrl ?? registration_url ?? '');
  }
  if (Array.isArray(benefits)) {
    opp.benefits = benefits.map((b) => String(b).trim()).filter(Boolean);
  }
  if (deadline) {
    const parsed = Date.parse(String(deadline));
    if (!Number.isNaN(parsed)) {
      opp.deadline = parsed;
      opp.status = parsed < Date.now() ? 'closed' : 'published';
    }
  }

  persistStore();
  const serialized = serializeApiOpportunity(opp);
  broadcast('opportunity:updated', serialized);
  res.json(serialized);
});

app.delete('/api/opportunities/:oppId', (req, res) => {
  const { oppId } = req.params;
  const idx = store.opportunities.findIndex((o) => String(o.id) === String(oppId));
  if (idx === -1) {
    return res.status(404).json({ error: 'Opportunity tidak ditemukan.' });
  }
  const opp = store.opportunities[idx];
  const actorEmail = getActorEmail(req);
  if (!opp.createdByEmail || actorEmail !== opp.createdByEmail.toLowerCase()) {
    return res.status(403).json({ error: 'Hanya pembuat info yang diizinkan menghapus peluang ini.' });
  }
  store.opportunities.splice(idx, 1);
  persistStore();
  broadcast('opportunity:deleted', { id: oppId });
  res.json({ message: `Opportunity #${oppId} berhasil dihapus.`, id: oppId });
});

app.get('/api/rooms', (req, res) => {
  const oppParam = String(req.query.opportunity || '').trim();
  const statusParam = String(req.query.status || '').trim().toLowerCase();
  let list = store.rooms;
  if (oppParam) {
    list = list.filter((r) => String(r.oppId) === oppParam);
  }
  if (statusParam === 'open' || statusParam === 'closed') {
    list = list.filter((r) => (r.status || 'open') === statusParam);
  }
  const results = list.map(serializeRoom);
  res.json({ count: results.length, results });
});

app.get('/api/rooms/:roomId', (req, res) => {
  const room = store.rooms.find((r) => String(r.id) === String(req.params.roomId));
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });
  res.json(serializeRoom(room));
});

app.post('/api/rooms', (req, res) => {
  const { oppId, opportunity_id, roomName, title, neededRoles, needed_roles, note, bio, description, slotsTotal, slots_total, chatOpen, leader } = req.body || {};
  const targetOppId = oppId ?? opportunity_id;
  const opp = targetOppId ? store.opportunities.find((o) => String(o.id) === String(targetOppId)) : null;
  const cleanName = String(roomName || title || '').trim();
  const actorEmail = getActorEmail(req) || String(leader?.email || '').toLowerCase().trim();
  const leaderName = String(leader?.name || store.usersByEmail[actorEmail]?.name || 'Ketua Tim').trim();
  if (!cleanName) {
    return res.status(400).json({ error: 'Nama Team Room wajib diisi.' });
  }

  const rawRoles = Array.isArray(neededRoles) ? neededRoles : Array.isArray(needed_roles) ? needed_roles : [];
  const roles = rawRoles.map((r) => String(r).trim()).filter(Boolean);
  const bioText = String(bio || description || note || 'Mencari rekan tim yang berkomitmen hingga tahap final.').trim();
  const safeChatOpen = Boolean(chatOpen);
  const safeSlotsTotal = Math.max(2, Math.min(50, Number(slotsTotal ?? slots_total ?? Math.max(2, roles.length + 1)) || 4));
  const rawLeaderPhoto = typeof leader?.photoUrl === 'string' ? leader.photoUrl.trim() : '';
  const safeLeaderPhoto = sanitizePhotoUrl(rawLeaderPhoto);

  const room = normalizeRoomRecord({
    id: `room-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    oppId: opp ? opp.id : '',
    oppTitle: opp ? opp.title : 'Kolaborasi Umum Mahasiswa',
    category: opp ? opp.category : 'Lomba & Kompetisi',
    roomName: cleanName,
    leaderName,
    leaderUniv: String(leader?.univ || store.usersByEmail[actorEmail]?.univ || 'Universitas Indonesia').trim(),
    leaderEmail: actorEmail,
    leaderPhotoUrl: safeLeaderPhoto,
    neededRoles: roles.length ? roles : ['Anggota Tim'],
    slotsFilled: 1,
    slotsTotal: safeSlotsTotal,
    note: bioText,
    bio: bioText,
    status: 'open',
    chatOpen: safeChatOpen,
    joinedEmails: actorEmail ? [actorEmail] : [],
    joinRequests: [],
    invitedKeys: [],
    invitedList: []
  });

  store.rooms.unshift(room);
  if (opp) {
    if (!Array.isArray(opp.roomOpeners)) opp.roomOpeners = [];
    opp.roomOpeners.unshift({
      name: room.leaderName,
      univ: room.leaderUniv,
      role: leader?.role || 'Team Leader',
      initials: getInitials(room.leaderName),
      color: '#4f46e5',
      email: room.leaderEmail
    });
  }

  if (!store.roomMessages[room.id]) {
    store.roomMessages[room.id] = [
      {
        id: `msg-${Date.now()}`,
        roomId: room.id,
        senderName: room.leaderName,
        senderEmail: room.leaderEmail,
        senderUniv: room.leaderUniv,
        senderInitials: getInitials(room.leaderName),
        isSystem: true,
        text: `Group Room Chat untuk tim "${room.roomName}" otomatis dibuat. ${safeChatOpen ? 'Ketua telah membuka fitur chat.' : 'Fitur chat saat ini dikunci oleh Ketua sampai dibuka.'}`,
        createdAt: new Date().toISOString()
      }
    ];
  }

  persistStore();
  const sRoom = serializeRoom(room);
  broadcast('room:created', { room: sRoom, opportunity: opp, messages: store.roomMessages[room.id] });
  res.status(201).json({ room: sRoom, opportunity: opp, messages: store.roomMessages[room.id] });
});

app.patch('/api/rooms/:roomId', (req, res) => {
  const { roomId } = req.params;
  const room = store.rooms.find((r) => String(r.id) === String(roomId));
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });

  const actorEmail = String(req.body?.leaderEmail || getActorEmail(req) || '').toLowerCase().trim();
  const cleanLeader = String(room.leaderEmail || '').toLowerCase().trim();
  if (!actorEmail || !cleanLeader || actorEmail !== cleanLeader) {
    return res.status(403).json({ error: 'Hanya Ketua Room yang dapat mengubah pengaturan room ini.' });
  }

  const { roomName, title, bio, note, description, neededRoles, needed_roles, slotsTotal, slots_total, status } = req.body || {};
  const nextName = typeof (roomName ?? title) === 'string' ? String(roomName ?? title).trim() : null;
  if (nextName !== null) {
    if (!nextName || nextName.length > 150) {
      return res.status(400).json({ error: 'Nama room wajib diisi dan maksimal 150 karakter.' });
    }
    room.roomName = nextName;
    room.title = nextName;
  }

  const nextBio = bio ?? description ?? note;
  if (typeof nextBio === 'string') {
    room.bio = nextBio.trim();
    room.note = nextBio.trim();
    room.description = nextBio.trim();
  }

  const rawRoles = neededRoles ?? needed_roles;
  if (Array.isArray(rawRoles)) {
    room.neededRoles = rawRoles.map((r) => String(r).trim()).filter(Boolean);
  }

  const rawSlots = slotsTotal ?? slots_total;
  if (rawSlots !== undefined) {
    const parsedSlots = Number(rawSlots);
    if (!Number.isInteger(parsedSlots) || parsedSlots < 1 || parsedSlots > 20) {
      return res.status(400).json({ error: 'Total slot harus angka antara 1 sampai 20.' });
    }
    if (parsedSlots < room.slotsFilled) {
      return res.status(400).json({ error: `Kuota tidak boleh lebih kecil dari jumlah anggota saat ini (${room.slotsFilled}).` });
    }
    room.slotsTotal = parsedSlots;
  }

  if (status !== undefined) {
    if (status !== 'open' && status !== 'closed') {
      return res.status(400).json({ error: 'Status room harus open atau closed.' });
    }
    room.status = status;
  }

  persistStore();
  const sRoom = serializeRoom(room);
  broadcast('room:updated', { room: sRoom, messages: store.roomMessages[roomId] || [] });
  res.json({ ok: true, room: sRoom, ...sRoom });
});

app.delete('/api/rooms/:roomId', (req, res) => {
  const { roomId } = req.params;
  const idx = store.rooms.findIndex((r) => String(r.id) === String(roomId));
  if (idx === -1) return res.status(404).json({ error: 'Room tidak ditemukan.' });
  const room = store.rooms[idx];

  const actorEmail = String(req.body?.leaderEmail || getActorEmail(req) || '').toLowerCase().trim();
  const cleanLeader = String(room.leaderEmail || '').toLowerCase().trim();
  if (!actorEmail || !cleanLeader || actorEmail !== cleanLeader) {
    return res.status(403).json({ error: 'Hanya Ketua Room yang dapat menghapus room ini.' });
  }

  store.rooms.splice(idx, 1);
  delete store.roomMessages[roomId];
  store.roomInvites = (store.roomInvites || []).filter((inv) => String(inv.room_id) !== String(roomId));

  const opp = store.opportunities.find((o) => String(o.id) === String(room.oppId));
  if (opp && Array.isArray(opp.roomOpeners)) {
    opp.roomOpeners = opp.roomOpeners.filter((op) => String(op.email || '').toLowerCase() !== cleanLeader);
  }

  persistStore();
  broadcast('room:deleted', { id: roomId, roomId, oppId: room.oppId });
  res.json({ ok: true, message: `Room "${room.roomName}" berhasil dihapus.`, roomId });
});

app.post('/api/rooms/:roomId/leave', (req, res) => {
  const { roomId } = req.params;
  const room = store.rooms.find((r) => String(r.id) === String(roomId));
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });

  const actorEmail = String(req.body?.userEmail || getActorEmail(req) || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Kamu harus login.' });
  const cleanLeader = String(room.leaderEmail || '').toLowerCase().trim();
  if (actorEmail === cleanLeader) {
    return res.status(400).json({ error: 'Ketua tim tidak bisa keluar. Hapus atau tutup room jika ingin mengakhiri.' });
  }

  if (!Array.isArray(room.joinedEmails)) room.joinedEmails = [];
  const wasMember = room.joinedEmails.includes(actorEmail);
  const hasAcceptedReq = (room.joinRequests || []).some(
    (rq) => String(rq.email || '').toLowerCase() === actorEmail && rq.status === 'accepted'
  );
  if (!wasMember && !hasAcceptedReq) {
    return res.status(400).json({ error: 'Kamu bukan anggota room ini.' });
  }

  room.joinedEmails = room.joinedEmails.filter((e) => e !== actorEmail);
  if (Array.isArray(room.joinRequests)) {
    room.joinRequests = room.joinRequests.map((rq) =>
      String(rq.email || '').toLowerCase() === actorEmail && rq.status === 'accepted'
        ? { ...rq, status: 'left' }
        : rq
    );
  }
  room.slotsFilled = Math.max(1, room.slotsFilled - 1);

  const actorProfile = store.usersByEmail[actorEmail];
  const actorName = actorProfile?.name || actorEmail.split('@')[0];
  if (!Array.isArray(store.roomMessages[roomId])) store.roomMessages[roomId] = [];
  store.roomMessages[roomId].push({
    id: `msg-leave-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    roomId,
    senderName: actorName,
    senderEmail: actorEmail,
    senderUniv: actorProfile?.univ || 'Kampus',
    senderInitials: getInitials(actorName),
    isSystem: true,
    text: `${actorName} keluar dari Team Room "${room.roomName}".`,
    createdAt: new Date().toISOString()
  });

  if (cleanLeader) {
    createNotification(
      cleanLeader,
      'room_left',
      `Anggota keluar dari ${room.roomName}`,
      `${actorName} memutuskan keluar dari tim "${room.roomName}".`,
      { targetTab: 'rooms', roomId: room.id }
    );
  }

  persistStore();
  const sRoom = serializeRoom(room);
  broadcast('room:updated', { room: sRoom, messages: store.roomMessages[roomId] });
  res.json({ ok: true, room: sRoom, messages: store.roomMessages[roomId] });
});

app.post('/api/rooms/:roomId/kick', (req, res) => {
  const { roomId } = req.params;
  const room = store.rooms.find((r) => String(r.id) === String(roomId));
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });

  const actorEmail = String(req.body?.leaderEmail || getActorEmail(req) || '').toLowerCase().trim();
  const cleanLeader = String(room.leaderEmail || '').toLowerCase().trim();
  if (!actorEmail || !cleanLeader || actorEmail !== cleanLeader) {
    return res.status(403).json({ error: 'Hanya Ketua Room yang boleh mengeluarkan anggota.' });
  }

  const targetEmail = String(req.body?.email || req.body?.memberEmail || '').toLowerCase().trim();
  if (!targetEmail) return res.status(400).json({ error: 'Email anggota wajib diisi.' });
  if (targetEmail === cleanLeader) {
    return res.status(400).json({ error: 'Ketua tim tidak bisa dikeluarkan dari room.' });
  }
  if (!Array.isArray(room.joinedEmails) || !room.joinedEmails.includes(targetEmail)) {
    return res.status(404).json({ error: 'Email tersebut bukan anggota room ini.' });
  }

  room.joinedEmails = room.joinedEmails.filter((e) => e !== targetEmail);
  room.invitedKeys = (room.invitedKeys || []).filter((k) => k !== targetEmail);
  room.invitedList = (room.invitedList || []).filter((i) => String(i.friendKey || '').toLowerCase() !== targetEmail);
  if (Array.isArray(room.joinRequests)) {
    room.joinRequests = room.joinRequests.map((rq) =>
      String(rq.email || '').toLowerCase() === targetEmail && rq.status === 'accepted'
        ? { ...rq, status: 'kicked' }
        : rq
    );
  }
  room.slotsFilled = Math.max(1, room.slotsFilled - 1);

  const targetProfile = store.usersByEmail[targetEmail];
  const targetName = targetProfile?.name || targetEmail;
  if (!Array.isArray(store.roomMessages[roomId])) store.roomMessages[roomId] = [];
  store.roomMessages[roomId].push({
    id: `msg-kick-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    roomId,
    senderName: room.leaderName,
    senderEmail: room.leaderEmail,
    senderUniv: room.leaderUniv,
    senderInitials: getInitials(room.leaderName),
    isSystem: true,
    text: `Ketua Tim (${room.leaderName}) mengeluarkan ${targetName} dari Team Room "${room.roomName}".`,
    createdAt: new Date().toISOString()
  });

  createNotification(
    targetEmail,
    'room_kicked',
    `Dikeluarkan dari ${room.roomName}`,
    `Ketua room mengeluarkanmu dari Team Room "${room.roomName}".`,
    { targetTab: 'rooms', roomId: room.id }
  );

  persistStore();
  const sRoom = serializeRoom(room);
  broadcast('room:updated', { room: sRoom, messages: store.roomMessages[roomId] });
  res.json({ ok: true, room: sRoom, messages: store.roomMessages[roomId] });
});

app.post('/api/rooms/:roomId/join', (req, res) => {
  const { roomId } = req.params;
  const { userEmail, userName, userUniv, desiredRole, desired_role, name, letter } = req.body || {};
  const room = store.rooms.find((r) => r.id === roomId);
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });
  if (room.status === 'closed') return res.status(409).json({ error: 'Room sudah ditutup.' });

  const cleanLetter = String(letter || '').trim();
  if (cleanLetter.length < 10 || cleanLetter.length > 500) {
    return res.status(400).json({ error: 'Wajib menuliskan cover letter 10-500 karakter sebelum bergabung ke tim.' });
  }

  const cleanEmail = String(userEmail || getActorEmail(req) || '').toLowerCase().trim();
  const cleanName = String(userName || name || store.usersByEmail[cleanEmail]?.name || 'Mahasiswa').trim();
  const cleanUniv = String(userUniv || store.usersByEmail[cleanEmail]?.univ || 'Universitas Indonesia').trim();
  const cleanRole = String(desiredRole || desired_role || (room.neededRoles && room.neededRoles[0]) || 'Anggota Tim').trim();

  if (!Array.isArray(room.joinedEmails)) room.joinedEmails = [];
  if (!Array.isArray(room.joinRequests)) room.joinRequests = [];

  let alreadyJoined = false;
  let pending = false;

  if (cleanEmail && (room.joinedEmails.includes(cleanEmail) || cleanEmail === String(room.leaderEmail || '').toLowerCase())) {
    alreadyJoined = true;
  } else if (room.slotsFilled >= room.slotsTotal) {
    return res.status(409).json({ error: 'Kuota room sudah penuh.' });
  } else if (
    cleanEmail &&
    room.joinRequests.some((rq) => String(rq.email || '').toLowerCase() === cleanEmail && rq.status === 'pending')
  ) {
    pending = true;
  } else {
    pending = true;
    room.joinRequests.unshift({
      id: `req-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      email: cleanEmail,
      name: cleanName,
      univ: cleanUniv,
      role: cleanRole,
      letter: cleanLetter,
      status: 'pending',
      createdAt: new Date().toISOString()
    });

    if (!Array.isArray(store.roomMessages[roomId])) store.roomMessages[roomId] = [];
    store.roomMessages[roomId].push({
      id: `msg-join-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      roomId,
      senderName: cleanName,
      senderEmail: cleanEmail,
      senderUniv: cleanUniv,
      senderInitials: getInitials(cleanName),
      text: `${cleanName} (${cleanUniv}) mengajukan Request to Join sebagai ${cleanRole} (menunggu persetujuan Ketua) dengan letter: "${cleanLetter}"`,
      isSystem: true,
      createdAt: new Date().toISOString()
    });

    if (room.leaderEmail) {
      createNotification(
        room.leaderEmail,
        'join_request',
        `Permintaan bergabung ke ${room.roomName}`,
        `${cleanName} ingin bergabung sebagai ${cleanRole}.`,
        { targetTab: 'rooms', roomId: room.id }
      );
    }

    persistStore();
    broadcast('room:updated', { room: serializeRoom(room), messages: store.roomMessages[roomId] });
  }

  res.json({ room: serializeRoom(room), alreadyJoined, pending, messages: store.roomMessages[roomId] || [] });
});

function handleJoinDecision(req, res, explicitRoomId = null) {
  const { reqId } = req.params;
  const rawDecision = req.body?.decision ?? req.body?.action;
  const cleanDecision = String(rawDecision || '').trim().toLowerCase();
  const normalizedDecision =
    cleanDecision === 'accept' || cleanDecision === 'accepted'
      ? 'accepted'
      : cleanDecision === 'reject' || cleanDecision === 'rejected'
        ? 'rejected'
        : '';

  if (!normalizedDecision) {
    return res.status(400).json({ error: 'Keputusan harus accepted atau rejected.' });
  }

  let room = explicitRoomId ? store.rooms.find((r) => String(r.id) === String(explicitRoomId)) : null;
  let targetReq = null;
  if (room) {
    targetReq = (room.joinRequests || []).find((rq) => String(rq.id) === String(reqId));
  } else {
    for (const r of store.rooms) {
      const found = (r.joinRequests || []).find((rq) => String(rq.id) === String(reqId));
      if (found) {
        room = r;
        targetReq = found;
        break;
      }
    }
  }

  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });
  if (!targetReq) return res.status(404).json({ error: 'Permintaan bergabung tidak ditemukan.' });

  const cleanRequester = String(req.body?.leaderEmail || getActorEmail(req) || '').toLowerCase().trim();
  const cleanLeader = String(room.leaderEmail || '').toLowerCase().trim();
  if (!cleanRequester || (cleanLeader && cleanRequester !== cleanLeader)) {
    return res.status(403).json({ error: 'Hanya Ketua Room yang dapat menyetujui atau menolak permintaan bergabung.' });
  }
  if (targetReq.status !== 'pending') {
    return res.status(409).json({ error: 'Permintaan ini sudah direspons.' });
  }

  if (!Array.isArray(room.joinRequests)) room.joinRequests = [];
  if (!Array.isArray(room.joinedEmails)) room.joinedEmails = [];

  const applicantEmail = String(targetReq.email || '').toLowerCase().trim();

  if (normalizedDecision === 'accepted') {
    if (room.status === 'closed') return res.status(409).json({ error: 'Room sudah ditutup.' });
    if (applicantEmail && !room.joinedEmails.includes(applicantEmail)) {
      if (room.slotsFilled >= room.slotsTotal) {
        return res.status(409).json({ error: 'Kuota room sudah penuh.' });
      }
      room.joinedEmails.push(applicantEmail);
      room.slotsFilled += 1;
    }
  }

  targetReq.status = normalizedDecision;
  targetReq.respondedAt = new Date().toISOString();

  if (!Array.isArray(store.roomMessages[room.id])) store.roomMessages[room.id] = [];
  store.roomMessages[room.id].push({
    id: `msg-decide-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    roomId: room.id,
    senderName: room.leaderName,
    senderEmail: room.leaderEmail,
    senderUniv: room.leaderUniv,
    senderInitials: getInitials(room.leaderName),
    isSystem: true,
    text:
      normalizedDecision === 'accepted'
        ? `Ketua Tim (${room.leaderName}) menyetujui ${targetReq.name} bergabung ke Team Room "${room.roomName}" sebagai ${targetReq.role || 'Anggota Tim'}.`
        : `Permintaan bergabung dari ${targetReq.name} tidak disetujui oleh Ketua Tim.`,
    createdAt: new Date().toISOString()
  });

  if (applicantEmail) {
    createNotification(
      applicantEmail,
      normalizedDecision === 'accepted' ? 'request_accepted' : 'request_rejected',
      normalizedDecision === 'accepted'
        ? `Permintaan ke ${room.roomName} diterima`
        : `Permintaan ke ${room.roomName} ditolak`,
      normalizedDecision === 'accepted'
        ? `Selamat! Kamu sekarang menjadi anggota "${room.roomName}".`
        : `Ketua room belum bisa menerima permintaanmu untuk bergabung ke "${room.roomName}".`,
      { targetTab: 'rooms', roomId: room.id }
    );
  }

  persistStore();
  const sRoom = serializeRoom(room);
  broadcast('room:updated', { room: sRoom, messages: store.roomMessages[room.id] });
  res.json({ ok: true, room: sRoom, messages: store.roomMessages[room.id] });
}

app.get('/api/rooms/:roomId/requests', (req, res) => {
  const { roomId } = req.params;
  const room = store.rooms.find((r) => String(r.id) === String(roomId));
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });
  const actorEmail = getActorEmail(req) || String(req.query.email || '').toLowerCase().trim();
  const cleanLeader = String(room.leaderEmail || '').toLowerCase().trim();
  if (!actorEmail || (cleanLeader && actorEmail !== cleanLeader)) {
    return res.status(403).json({ error: 'Hanya ketua room atau admin yang boleh melihat permintaan bergabung.' });
  }
  const statusParam = String(req.query.status || '').trim().toLowerCase();
  let list = Array.isArray(room.joinRequests) ? room.joinRequests : [];
  if (statusParam) {
    list = list.filter((rq) => String(rq.status || 'pending').toLowerCase() === statusParam);
  }
  const results = list.map((rq) => ({
    ...rq,
    room_id: room.id,
    room_title: room.roomName,
    requester_email: rq.email,
    requester_name: rq.name,
    desired_role: rq.role
  }));
  res.json({ count: results.length, results });
});

app.post('/api/rooms/:roomId/requests/:reqId/decide', (req, res) => {
  handleJoinDecision(req, res, req.params.roomId);
});

app.post('/api/join-requests/:reqId/respond', (req, res) => {
  handleJoinDecision(req, res, null);
});

app.post('/api/rooms/:roomId/chat-toggle', (req, res) => {
  const { roomId } = req.params;
  const { userEmail, leaderEmail, chatOpen, chat_open } = req.body || {};
  const room = store.rooms.find((r) => r.id === roomId);
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });

  const cleanRequester = String(leaderEmail || userEmail || getActorEmail(req) || '').toLowerCase().trim();
  const cleanLeader = String(room.leaderEmail || '').toLowerCase().trim();
  if (!cleanRequester || (cleanLeader && cleanRequester !== cleanLeader)) {
    return res.status(403).json({ error: 'Hanya Ketua Room yang dapat membuka atau mengunci fitur chat tim.' });
  }

  const nextChatOpen = typeof chatOpen === 'boolean' ? chatOpen : typeof chat_open === 'boolean' ? chat_open : !room.chatOpen;
  room.chatOpen = nextChatOpen;

  if (!Array.isArray(store.roomMessages[roomId])) store.roomMessages[roomId] = [];
  store.roomMessages[roomId].push({
    id: `msg-toggle-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    roomId,
    senderName: room.leaderName,
    senderEmail: room.leaderEmail,
    senderUniv: room.leaderUniv,
    senderInitials: getInitials(room.leaderName),
    isSystem: true,
    text: room.chatOpen
      ? `Ketua Tim (${room.leaderName}) membuka fitur Group Room Chat. Anggota kini dapat mengirim pesan.`
      : `Ketua Tim (${room.leaderName}) mengunci fitur Group Room Chat sementara.`,
    createdAt: new Date().toISOString()
  });

  persistStore();
  const sRoom = serializeRoom(room);
  broadcast('room:updated', { room: sRoom, messages: store.roomMessages[roomId] });
  res.json({ room: sRoom, messages: store.roomMessages[roomId] });
});

app.post('/api/rooms/:roomId/invite', (req, res) => {
  const { roomId } = req.params;
  const { leaderEmail, friend, email } = req.body || {};
  const room = store.rooms.find((r) => r.id === roomId);
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });

  const cleanRequester = String(leaderEmail || getActorEmail(req) || '').toLowerCase().trim();
  const cleanLeader = String(room.leaderEmail || '').toLowerCase().trim();
  if (!cleanRequester || (cleanLeader && cleanRequester !== cleanLeader)) {
    return res.status(403).json({ error: 'Hanya Ketua Room yang dapat mengundang teman ke tim ini.' });
  }
  if (room.status === 'closed') return res.status(409).json({ error: 'Room sudah ditutup.' });
  if (room.slotsFilled >= room.slotsTotal) return res.status(409).json({ error: 'Kuota room sudah penuh.' });

  const targetKey = String(email || friend?.friendKey || friend?.email || friend?.name || '').toLowerCase().trim();
  if (!targetKey) {
    return res.status(400).json({ error: 'Data teman yang diundang tidak valid.' });
  }

  if (!Array.isArray(room.invitedKeys)) room.invitedKeys = [];
  if (!Array.isArray(room.invitedList)) room.invitedList = [];
  if (!Array.isArray(room.joinedEmails)) room.joinedEmails = [];
  if (!Array.isArray(store.roomInvites)) store.roomInvites = [];

  if (room.joinedEmails.includes(targetKey)) {
    return res.status(409).json({ error: 'Orang tersebut sudah menjadi anggota.' });
  }

  const targetName = String(friend?.name || store.usersByEmail[targetKey]?.name || targetKey).trim();
  const targetUniv = String(friend?.univ || store.usersByEmail[targetKey]?.univ || 'Kampus').trim();
  const targetMajor = String(friend?.major || store.usersByEmail[targetKey]?.major || 'Mahasiswa').trim();

  let invite = store.roomInvites.find(
    (inv) => String(inv.room_id) === String(roomId) && inv.invited_email === targetKey
  );
  let alreadyInvited = false;

  if (invite && invite.status === 'pending') {
    alreadyInvited = true;
  } else {
    if (!invite) {
      invite = {
        id: Date.now() + Math.floor(Math.random() * 1000),
        room_id: roomId,
        room_title: room.roomName,
        room_opp_title: room.oppTitle,
        leader_name: room.leaderName,
        slots_filled: room.slotsFilled,
        slots_total: room.slotsTotal,
        invited_email: targetKey,
        invited_by_email: cleanRequester,
        status: 'pending',
        created_at: new Date().toISOString(),
        responded_at: null
      };
      store.roomInvites.unshift(invite);
    } else {
      invite.status = 'pending';
      invite.invited_by_email = cleanRequester;
      invite.responded_at = null;
      invite.created_at = new Date().toISOString();
    }

    if (!room.invitedKeys.includes(targetKey)) {
      room.invitedKeys.push(targetKey);
      room.invitedList.unshift({
        friendKey: targetKey,
        name: targetName,
        univ: targetUniv,
        major: targetMajor,
        invitedAt: new Date().toISOString()
      });
    }

    if (!Array.isArray(store.roomMessages[roomId])) store.roomMessages[roomId] = [];
    store.roomMessages[roomId].push({
      id: `msg-invite-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      roomId,
      senderName: room.leaderName,
      senderEmail: room.leaderEmail,
      senderUniv: room.leaderUniv,
      senderInitials: getInitials(room.leaderName),
      isSystem: true,
      text: `${room.leaderName} mengirim undangan ke ${targetName} (${targetUniv}) untuk bergabung ke Team Room "${room.roomName}".`,
      createdAt: new Date().toISOString()
    });

    createNotification(
      targetKey,
      'room_invite',
      `Undangan ke ${room.roomName}`,
      `${room.leaderName} mengundangmu bergabung ke "${room.roomName}".`,
      { targetTab: 'rooms', roomId: room.id }
    );

    if (cleanRequester) {
      const threadKey = getDmThreadKey(cleanRequester, targetKey);
      if (!Array.isArray(store.dmMessages[threadKey])) store.dmMessages[threadKey] = [];
      const dmMsg = {
        id: `dm-invite-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        threadKey,
        senderEmail: cleanRequester,
        recipientEmail: targetKey,
        senderName: room.leaderName,
        senderUniv: room.leaderUniv,
        senderInitials: getInitials(room.leaderName),
        text: `Halo ${targetName}! Saya mengundang kamu bergabung ke tim "${room.roomName}" untuk "${room.oppTitle}". Silakan cek menu Team Rooms untuk menerima undangan.`,
        is_read: false,
        createdAt: new Date().toISOString()
      };
      store.dmMessages[threadKey].push(dmMsg);
      broadcast('dm:message', dmMsg);
    }

    persistStore();
    broadcast('room:updated', { room: serializeRoom(room), messages: store.roomMessages[roomId] });
  }

  res.status(alreadyInvited ? 200 : 201).json({
    ok: true,
    invite: serializeInvite(invite),
    room: serializeRoom(room),
    alreadyInvited,
    messages: store.roomMessages[roomId] || []
  });
});

app.get('/api/invites', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.query.email || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Kamu harus login.' });
  const statusParam = String(req.query.status || '').trim().toLowerCase();
  let list = (store.roomInvites || []).filter((inv) => inv.invited_email === actorEmail);
  if (statusParam) {
    list = list.filter((inv) => inv.status === statusParam);
  }
  const results = list.map(serializeInvite);
  res.json({ count: results.length, results });
});

app.post('/api/invites/:inviteId/respond', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.body?.userEmail || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Kamu harus login.' });

  const rawAction = String(req.body?.action || '').trim().toLowerCase();
  const action = rawAction === 'reject' ? 'decline' : rawAction;
  if (action !== 'accept' && action !== 'decline') {
    return res.status(400).json({ error: "Field 'action' harus 'accept' atau 'decline'." });
  }

  const invite = (store.roomInvites || []).find((inv) => String(inv.id) === String(req.params.inviteId));
  if (!invite) return res.status(404).json({ error: 'Undangan tidak ditemukan.' });
  if (invite.invited_email !== actorEmail) {
    return res.status(403).json({ error: 'Undangan ini bukan untukmu.' });
  }
  if (invite.status !== 'pending') {
    return res.status(409).json({ error: 'Undangan ini sudah direspons.' });
  }

  const room = store.rooms.find((r) => String(r.id) === String(invite.room_id));
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });

  const actorProfile = store.usersByEmail[actorEmail];
  const actorName = actorProfile?.name || actorEmail.split('@')[0];

  if (action === 'decline') {
    invite.status = 'declined';
    invite.responded_at = new Date().toISOString();
    room.invitedKeys = (room.invitedKeys || []).filter((k) => k !== actorEmail);
    room.invitedList = (room.invitedList || []).filter((i) => String(i.friendKey || '').toLowerCase() !== actorEmail);
    if (room.leaderEmail) {
      createNotification(
        room.leaderEmail,
        'room_invite_declined',
        `Undangan ke ${room.roomName} ditolak`,
        `${actorName} menolak undangan bergabung ke "${room.roomName}".`,
        { targetTab: 'rooms', roomId: room.id }
      );
    }
    persistStore();
    const sRoom = serializeRoom(room);
    broadcast('room:updated', { room: sRoom, messages: store.roomMessages[room.id] || [] });
    return res.json({ ok: true, invite: serializeInvite(invite), room: sRoom });
  }

  if (room.status === 'closed') return res.status(409).json({ error: 'Room sudah ditutup.' });
  if (room.slotsFilled >= room.slotsTotal) return res.status(409).json({ error: 'Kuota room sudah penuh.' });

  if (!Array.isArray(room.joinedEmails)) room.joinedEmails = [];
  if (!room.joinedEmails.includes(actorEmail)) {
    room.joinedEmails.push(actorEmail);
    room.slotsFilled += 1;
  }
  invite.status = 'accepted';
  invite.responded_at = new Date().toISOString();

  if (!Array.isArray(store.roomMessages[room.id])) store.roomMessages[room.id] = [];
  store.roomMessages[room.id].push({
    id: `msg-inv-acc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    roomId: room.id,
    senderName: actorName,
    senderEmail: actorEmail,
    senderUniv: actorProfile?.univ || 'Kampus',
    senderInitials: getInitials(actorName),
    isSystem: true,
    text: `${actorName} menerima undangan dan resmi bergabung ke Team Room "${room.roomName}".`,
    createdAt: new Date().toISOString()
  });

  if (room.leaderEmail) {
    createNotification(
      room.leaderEmail,
      'request_accepted',
      `Undangan ke ${room.roomName} diterima`,
      `${actorName} menerima undanganmu dan bergabung ke "${room.roomName}".`,
      { targetTab: 'rooms', roomId: room.id }
    );
  }

  persistStore();
  const sRoom = serializeRoom(room);
  broadcast('room:updated', { room: sRoom, messages: store.roomMessages[room.id] });
  res.json({ ok: true, invite: serializeInvite(invite), room: sRoom, messages: store.roomMessages[room.id] });
});

app.get('/api/notifications', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.query.email || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Kamu harus login.' });

  let list = (store.notifications || []).filter((n) => n.recipient_email === actorEmail);
  const unreadCount = list.filter((n) => !n.is_read).length;
  if (['true', '1', 'yes'].includes(String(req.query.unread || '').toLowerCase())) {
    list = list.filter((n) => !n.is_read);
  }
  const limit = Math.max(1, Math.min(100, Number(req.query.limit) || 20));
  const offset = Math.max(0, Number(req.query.offset) || 0);
  const total = list.length;
  const results = list.slice(offset, offset + limit);
  res.json({ count: total, unread_count: unreadCount, limit, offset, results });
});

app.post('/api/notifications/read', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.body?.email || req.body?.userEmail || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Kamu harus login.' });

  const { all, ids } = req.body || {};
  let updated = 0;

  if (all === true) {
    for (const n of store.notifications || []) {
      if (n.recipient_email === actorEmail && !n.is_read) {
        n.is_read = true;
        updated += 1;
      }
    }
  } else if (Array.isArray(ids) && ids.length) {
    const idSet = new Set(ids.map((x) => String(x)));
    for (const n of store.notifications || []) {
      if (n.recipient_email === actorEmail && !n.is_read && idSet.has(String(n.id))) {
        n.is_read = true;
        updated += 1;
      }
    }
  } else {
    return res.status(400).json({ error: "Kirim 'ids' (daftar id) atau 'all': true." });
  }

  const unreadCount = (store.notifications || []).filter((n) => n.recipient_email === actorEmail && !n.is_read).length;
  persistStore();
  res.json({ updated, unread_count: unreadCount });
});

app.get('/api/chat/unread', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.query.email || '').toLowerCase().trim();
  if (!actorEmail) return res.json({ roomUnread: {}, dmUnread: {}, totalUnread: 0 });

  const roomUnread = {};
  const userMarkers = store.roomReadMarkers?.[actorEmail] || {};
  for (const room of store.rooms) {
    const isMember =
      String(room.leaderEmail || '').toLowerCase() === actorEmail ||
      (room.joinedEmails || []).includes(actorEmail);
    if (!isMember) continue;
    const lastReadMs = userMarkers[room.id] ? Date.parse(userMarkers[room.id]) : 0;
    const msgs = store.roomMessages[room.id] || [];
    const unread = msgs.filter((m) => {
      if (m.isSystem) return false;
      if (String(m.senderEmail || '').toLowerCase() === actorEmail) return false;
      const msgMs = Date.parse(m.createdAt || '');
      return Number.isFinite(msgMs) && msgMs > lastReadMs;
    }).length;
    if (unread > 0) roomUnread[room.id] = unread;
  }

  const dmUnread = {};
  const friends = store.friendsByUser?.[actorEmail] || [];
  for (const f of friends) {
    const key = getDmThreadKey(actorEmail, f.friendKey);
    const msgs = store.dmMessages[key] || [];
    const unread = msgs.filter(
      (m) => String(m.senderEmail || '').toLowerCase() !== actorEmail && m.is_read === false
    ).length;
    if (unread > 0) dmUnread[f.friendKey] = unread;
  }
  for (const [threadKey, msgs] of Object.entries(store.dmMessages || {})) {
    const parts = threadKey.split('__');
    if (parts.length !== 2 || !parts.includes(actorEmail)) continue;
    const partnerKey = parts[0] === actorEmail ? parts[1] : parts[0];
    if (!partnerKey || dmUnread[partnerKey] !== undefined) continue;
    const unread = (msgs || []).filter(
      (m) => String(m.senderEmail || '').toLowerCase() !== actorEmail && m.is_read === false
    ).length;
    if (unread > 0) dmUnread[partnerKey] = unread;
  }

  const totalUnread =
    Object.values(roomUnread).reduce((a, b) => a + b, 0) +
    Object.values(dmUnread).reduce((a, b) => a + b, 0);
  res.json({ roomUnread, dmUnread, totalUnread });
});

app.get('/api/rooms/:roomId/messages', (req, res) => {
  const { roomId } = req.params;
  const room = store.rooms.find((r) => String(r.id) === String(roomId));
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });

  const actorEmail = getActorEmail(req) || String(req.query.userEmail || req.query.email || '').toLowerCase().trim();
  const allMsgs = store.roomMessages[roomId] || [];
  const total = allMsgs.length;
  const limit = Math.max(1, Math.min(100, Number(req.query.limit) || 30));
  const offset = Math.max(0, Number(req.query.offset) || 0);

  const endIdx = Math.max(0, total - offset);
  const startIdx = Math.max(0, endIdx - limit);
  const pageItems = allMsgs.slice(startIdx, endIdx);
  const hasMore = startIdx > 0;

  if (actorEmail && offset === 0) {
    if (!store.roomReadMarkers || typeof store.roomReadMarkers !== 'object') store.roomReadMarkers = {};
    if (!store.roomReadMarkers[actorEmail]) store.roomReadMarkers[actorEmail] = {};
    store.roomReadMarkers[actorEmail][roomId] = new Date().toISOString();
    persistStore();
  }

  res.json({
    room_id: roomId,
    count: total,
    limit,
    offset,
    has_more: hasMore,
    results: pageItems,
    messages: pageItems
  });
});

app.post('/api/rooms/:roomId/messages', (req, res) => {
  const { roomId } = req.params;
  const { senderName, senderEmail, senderUniv, text, content } = req.body || {};
  const room = store.rooms.find((r) => r.id === roomId);
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });
  if (!room.chatOpen) {
    return res.status(403).json({ error: 'Fitur chat tim sedang dikunci oleh Ketua Tim.' });
  }

  const actorEmail = String(senderEmail || getActorEmail(req) || '').toLowerCase().trim();
  if (actorEmail) {
    const isMember =
      String(room.leaderEmail || '').toLowerCase() === actorEmail ||
      (room.joinedEmails || []).includes(actorEmail);
    if (!isMember) {
      return res.status(403).json({ error: 'Hanya anggota yang disetujui yang dapat mengirim pesan di room ini.' });
    }
  }

  const rawText = typeof content === 'string' ? content : typeof text === 'string' ? text : '';
  const cleanText = rawText.trim();
  if (!cleanText) return res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
  if (cleanText.length > MAX_CHAT_MESSAGE_LEN) {
    return res.status(400).json({ error: `Pesan maksimal ${MAX_CHAT_MESSAGE_LEN} karakter.` });
  }

  const msg = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    roomId,
    senderName: String(senderName || store.usersByEmail[actorEmail]?.name || 'Mahasiswa').trim(),
    senderEmail: actorEmail,
    senderUniv: String(senderUniv || store.usersByEmail[actorEmail]?.univ || 'Kampus').trim(),
    senderInitials: getInitials(senderName || store.usersByEmail[actorEmail]?.name || 'MH'),
    text: cleanText,
    content: cleanText,
    createdAt: new Date().toISOString()
  };

  if (!Array.isArray(store.roomMessages[roomId])) store.roomMessages[roomId] = [];
  store.roomMessages[roomId].push(msg);
  if (actorEmail) {
    if (!store.roomReadMarkers || typeof store.roomReadMarkers !== 'object') store.roomReadMarkers = {};
    if (!store.roomReadMarkers[actorEmail]) store.roomReadMarkers[actorEmail] = {};
    store.roomReadMarkers[actorEmail][roomId] = msg.createdAt;
  }
  persistStore();
  broadcast('room:message', msg);
  res.status(201).json({ message: msg, ...msg });
});

function getFriendshipStatusMap(actorEmail) {
  const map = new Map();
  if (!actorEmail) return map;
  const legacyFriends = new Set((store.friendsByUser?.[actorEmail] || []).map((f) => String(f.friendKey || f.email || '').toLowerCase()));
  for (const key of legacyFriends) {
    if (key) map.set(key, { status: 'accepted', request_id: null });
  }
  for (const row of store.friendships || []) {
    if (row.fromEmail !== actorEmail && row.toEmail !== actorEmail) continue;
    const isSender = row.fromEmail === actorEmail;
    const other = isSender ? row.toEmail : row.fromEmail;
    const prev = map.get(other);
    if (prev && prev.status === 'accepted') continue;
    let status = 'rejected';
    if (row.status === 'accepted') status = 'accepted';
    else if (row.status === 'pending') status = isSender ? 'pending_sent' : 'pending_received';
    map.set(other, { status, request_id: row.id });
  }
  return map;
}

function getSentMatchInviteMap(actorEmail) {
  const map = new Map();
  if (!actorEmail) return map;
  for (const inv of store.matchInvites || []) {
    if (inv.fromEmail === actorEmail && !map.has(inv.toEmail)) {
      map.set(inv.toEmail, { status: inv.status, invite_id: inv.id });
    }
  }
  return map;
}

function getIncomingMatchInviteMap(actorEmail) {
  const map = new Map();
  if (!actorEmail) return map;
  for (const inv of store.matchInvites || []) {
    if (inv.toEmail === actorEmail && inv.status === 'pending' && !map.has(inv.fromEmail)) {
      map.set(inv.fromEmail, { status: inv.status, invite_id: inv.id });
    }
  }
  return map;
}

function handleUsersDiscover(req, res) {
  const actorEmail = getActorEmail(req) || String(req.query.email || req.query.exclude || '').toLowerCase().trim();
  const q = String(req.query.q || '').trim().toLowerCase();
  const friendshipMap = getFriendshipStatusMap(actorEmail);
  const matchInviteMap = getSentMatchInviteMap(actorEmail);
  const map = new Map();

  for (const [email, user] of Object.entries(store.usersByEmail || {})) {
    const cleanEmail = email.toLowerCase().trim();
    if (!cleanEmail || cleanEmail === actorEmail) continue;
    const fInfo = friendshipMap.get(cleanEmail) || { status: 'none', request_id: null };
    const iInfo = matchInviteMap.get(cleanEmail) || { status: 'none', invite_id: null };
    map.set(cleanEmail, {
      user_id: user.id || null,
      friendKey: cleanEmail,
      email: cleanEmail,
      name: user.name || cleanEmail.split('@')[0],
      univ: user.univ || 'Universitas Indonesia',
      major: user.major || 'Mahasiswa',
      batch: user.batch || '2024',
      interests: Array.isArray(user.interests) ? user.interests : [],
      skills: Array.isArray(user.skills) ? user.skills : [],
      achievements_count: Array.isArray(user.achievements) ? user.achievements.length : 0,
      verified: user.authProvider === 'google',
      photoUrl: user.photoUrl || '',
      bio: user.bio || '',
      links: user.links || { github: '', linkedin: '', portfolio: '' },
      avatarAccent: user.avatarAccent || 'indigo',
      avatarFrame: user.avatarFrame || 'circle',
      initials: getInitials(user.name || cleanEmail),
      friend_status: fInfo.status,
      friend_request_id: fInfo.request_id,
      match_invite_status: iInfo.status,
      match_invite_id: iInfo.invite_id
    });
  }

  for (const room of store.rooms) {
    const key = String(room.leaderEmail || room.leaderName || '').toLowerCase().trim();
    if (!key || key === actorEmail || map.has(key)) continue;
    const fInfo = friendshipMap.get(key) || { status: 'none', request_id: null };
    const iInfo = matchInviteMap.get(key) || { status: 'none', invite_id: null };
    map.set(key, {
      user_id: null,
      friendKey: key,
      email: room.leaderEmail || '',
      name: room.leaderName,
      univ: room.leaderUniv || 'Kampus',
      major: `Ketua Room: ${room.roomName}`,
      batch: '2024',
      interests: [room.category || 'Lomba & Kompetisi'],
      skills: room.neededRoles || [],
      achievements_count: 0,
      verified: false,
      photoUrl: room.leaderPhotoUrl || '',
      initials: getInitials(room.leaderName),
      friend_status: fInfo.status,
      friend_request_id: fInfo.request_id,
      match_invite_status: iInfo.status,
      match_invite_id: iInfo.invite_id
    });
  }

  for (const opp of store.opportunities) {
    for (const op of opp.roomOpeners || []) {
      const key = String(op.email || op.name || '').toLowerCase().trim();
      if (!key || key === actorEmail || map.has(key)) continue;
      const fInfo = friendshipMap.get(key) || { status: 'none', request_id: null };
      const iInfo = matchInviteMap.get(key) || { status: 'none', invite_id: null };
      map.set(key, {
        user_id: null,
        friendKey: key,
        email: op.email || '',
        name: op.name,
        univ: op.univ || 'Kampus',
        major: op.role || 'Mahasiswa',
        batch: '2024',
        interests: [opp.category || 'Lomba & Kompetisi'],
        skills: op.role ? [op.role] : [],
        achievements_count: 0,
        verified: false,
        photoUrl: '',
        initials: op.initials || getInitials(op.name),
        friend_status: fInfo.status,
        friend_request_id: fInfo.request_id,
        match_invite_status: iInfo.status,
        match_invite_id: iInfo.invite_id
      });
    }
  }

  let users = Array.from(map.values());
  if (q) {
    users = users.filter((u) => {
      const hay = `${u.name} ${u.univ} ${u.major} ${(u.skills || []).join(' ')} ${(u.interests || []).join(' ')} ${u.email}`.toLowerCase();
      return hay.includes(q);
    });
  }

  res.json({ count: users.length, results: users, users });
}

app.get('/api/users/search', handleUsersDiscover);
app.get('/api/users/discover', handleUsersDiscover);

// Smart Teammate Matching
app.get('/api/match', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.query.email || '').toLowerCase().trim();
  const me = store.usersByEmail[actorEmail] || { interests: ['Lomba & Kompetisi'], skills: [], univ: '', major: '' };
  const friendshipMap = getFriendshipStatusMap(actorEmail);
  const matchInviteMap = getSentMatchInviteMap(actorEmail);
  const incomingMatchMap = getIncomingMatchInviteMap(actorEmail);
  const myInterests = new Set((me.interests || []).map((x) => String(x).toLowerCase().trim()).filter(Boolean));
  const mySkills = new Set((me.skills || []).map((x) => String(x).toLowerCase().trim()).filter(Boolean));
  const q = String(req.query.q || '').toLowerCase().trim();
  const catFilter = String(req.query.category || '').toLowerCase().trim();

  const results = [];
  for (const [email, cand] of Object.entries(store.usersByEmail || {})) {
    const cleanEmail = email.toLowerCase().trim();
    if (!cleanEmail || cleanEmail === actorEmail) continue;
    const candInterests = Array.isArray(cand.interests) ? cand.interests : [];
    const candSkills = Array.isArray(cand.skills) ? cand.skills : [];
    if (catFilter && catFilter !== 'semua') {
      if (!candInterests.some((i) => String(i).toLowerCase().includes(catFilter))) continue;
    }
    if (q) {
      const hay = `${cand.name} ${cand.univ} ${cand.major} ${candSkills.join(' ')} ${candInterests.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) continue;
    }

    const commonInterests = candInterests.filter((i) => myInterests.has(String(i).toLowerCase().trim()));
    const complementarySkills = candSkills.filter((s) => !mySkills.has(String(s).toLowerCase().trim()));
    const sharedSkills = candSkills.filter((s) => mySkills.has(String(s).toLowerCase().trim()));
    let score = 50;
    const reasons = [];
    if (commonInterests.length) {
      score += Math.min(30, commonInterests.length * 12);
      reasons.push(`${commonInterests.length} minat sama (${commonInterests.slice(0, 2).join(', ')})`);
    }
    if (complementarySkills.length) {
      score += Math.min(21, complementarySkills.length * 7);
      reasons.push(`${complementarySkills.length} skill pelengkap (${complementarySkills.slice(0, 3).join(', ')})`);
    } else if (sharedSkills.length) {
      score -= 4;
    }
    if (me.major && cand.major && me.major.toLowerCase() !== cand.major.toLowerCase()) {
      score += 5;
      reasons.push('Kolaborasi lintas jurusan');
    }
    if (me.univ && cand.univ && me.univ.toLowerCase() !== cand.univ.toLowerCase()) {
      score += 4;
      reasons.push('Kolaborasi lintas kampus');
    }
    if (Array.isArray(cand.achievements) && cand.achievements.length > 0) score += 2;
    const finalScore = Math.max(45, Math.min(99, score));
    const fInfo = friendshipMap.get(cleanEmail) || { status: 'none', request_id: null };
    const iInfo = matchInviteMap.get(cleanEmail) || { status: 'none', invite_id: null };
    const incInfo = incomingMatchMap.get(cleanEmail) || { status: 'none', invite_id: null };

    results.push({
      user_id: cand.id || null,
      email: cleanEmail,
      name: cand.name,
      univ: cand.univ || 'Universitas Indonesia',
      major: cand.major || 'Mahasiswa',
      batch: cand.batch || '2024',
      photoUrl: cand.photoUrl || '',
      interests: candInterests,
      skills: candSkills,
      achievements_count: Array.isArray(cand.achievements) ? cand.achievements.length : 0,
      verified: cand.authProvider === 'google',
      friend_status: fInfo.status,
      friend_request_id: fInfo.request_id,
      match_invite_status: iInfo.status,
      match_invite_id: iInfo.invite_id,
      incoming_match_invite_status: incInfo.status,
      incoming_match_invite_id: incInfo.invite_id,
      match_score: finalScore,
      match_label: `${finalScore}% Cocok`,
      common_interests: commonInterests,
      complementary_skills: complementarySkills,
      shared_skills: sharedSkills,
      match_reasons: reasons
    });
  }
  results.sort((a, b) => b.match_score - a.match_score || a.name.localeCompare(b.name));
  res.json({ count: results.length, results });
});

app.post('/api/match/invite', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.body?.userEmail || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Login terlebih dahulu untuk mengirim ajakan kolaborasi.' });
  const target = findUserByIdOrEmail({ userId: req.body?.user_id, email: req.body?.email });
  if (!target) return res.status(404).json({ error: 'Kandidat tujuan tidak ditemukan.' });
  const targetEmail = String(target.email || '').toLowerCase().trim();
  if (targetEmail === actorEmail) return res.status(400).json({ error: 'Tidak bisa mengundang diri sendiri.' });
  if (!Array.isArray(store.matchInvites)) store.matchInvites = [];
  const reversePending = store.matchInvites.find(
    (i) => i.fromEmail === targetEmail && i.toEmail === actorEmail && i.status === 'pending'
  );
  if (reversePending) {
    return res.status(409).json({
      error: `${target.name || targetEmail} sudah mengajak kamu berkolaborasi. Silakan setujui ajakan yang masuk.`
    });
  }
  const existing = store.matchInvites.find(
    (i) => i.fromEmail === actorEmail && i.toEmail === targetEmail && i.status === 'pending'
  );
  const sender = store.usersByEmail[actorEmail] || { email: actorEmail, name: actorEmail.split('@')[0] };
  const serializeMatchInv = (inv) => ({
    id: inv.id,
    from_user: serializeUserMini(store.usersByEmail[inv.fromEmail] || { email: inv.fromEmail }),
    to_user: serializeUserMini(store.usersByEmail[inv.toEmail] || { email: inv.toEmail }),
    category: inv.category,
    message: inv.message,
    status: inv.status,
    created_at: inv.createdAt,
    responded_at: inv.respondedAt || null
  });
  if (existing) {
    return res.json({ ok: true, created: false, invite: serializeMatchInv(existing) });
  }
  const inv = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    fromEmail: actorEmail,
    toEmail: targetEmail,
    category: String(req.body?.category || '').trim().slice(0, 100),
    message: String(req.body?.message || 'Yuk kolaborasi bareng di kompetisi / kegiatan kampus!').trim().slice(0, 500),
    status: 'pending',
    createdAt: new Date().toISOString(),
    respondedAt: null
  };
  store.matchInvites.unshift(inv);
  createNotification(
    targetEmail,
    'match_invite',
    `Ajakan Kolaborasi dari ${sender.name || actorEmail}`,
    inv.message,
    { targetTab: 'match', senderEmail: actorEmail, senderName: sender.name || actorEmail }
  );
  persistStore();
  broadcast('match:updated', { emails: [actorEmail, targetEmail] });
  res.status(201).json({ ok: true, created: true, invite: serializeMatchInv(inv) });
});

app.get('/api/match/invites', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.query.email || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Login terlebih dahulu.' });
  const statusFilter = String(req.query.status || '').trim().toLowerCase();
  const serializeMatchInv = (inv) => ({
    id: inv.id,
    from_user: serializeUserMini(store.usersByEmail[inv.fromEmail] || { email: inv.fromEmail }),
    to_user: serializeUserMini(store.usersByEmail[inv.toEmail] || { email: inv.toEmail }),
    category: inv.category,
    message: inv.message,
    status: inv.status,
    created_at: inv.createdAt,
    responded_at: inv.respondedAt || null
  });
  const filterStatus = (list) => (statusFilter ? list.filter((i) => i.status === statusFilter) : list);
  const received = filterStatus((store.matchInvites || []).filter((i) => i.toEmail === actorEmail)).map(serializeMatchInv);
  const sent = filterStatus((store.matchInvites || []).filter((i) => i.fromEmail === actorEmail)).map(serializeMatchInv);
  res.json({ received, incoming: received, sent });
});

app.post('/api/match/invites/:inviteId/respond', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.body?.userEmail || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Login terlebih dahulu.' });
  const action = String(req.body?.action || '').trim().toLowerCase();
  if (action !== 'accept' && action !== 'decline') {
    return res.status(400).json({ error: "Field 'action' harus 'accept' atau 'decline'." });
  }
  const inv = (store.matchInvites || []).find((i) => String(i.id) === String(req.params.inviteId) && i.toEmail === actorEmail);
  if (!inv) return res.status(404).json({ error: 'Ajakan kolaborasi tidak ditemukan.' });
  if (inv.status !== 'pending') return res.status(409).json({ error: 'Ajakan kolaborasi sudah direspons sebelumnya.' });
  inv.status = action === 'accept' ? 'accepted' : 'declined';
  inv.respondedAt = new Date().toISOString();
  if (action === 'accept') {
    for (const other of store.matchInvites || []) {
      if (other.id !== inv.id && other.fromEmail === actorEmail && other.toEmail === inv.fromEmail && other.status === 'pending') {
        other.status = 'accepted';
        other.respondedAt = inv.respondedAt;
      }
    }
  }

  const sender = store.usersByEmail[inv.fromEmail] || {
    email: inv.fromEmail,
    name: inv.fromEmail.split('@')[0],
    univ: 'Universitas Indonesia',
    skills: []
  };
  const responder = store.usersByEmail[actorEmail] || {
    email: actorEmail,
    name: actorEmail.split('@')[0],
    univ: 'Universitas Indonesia',
    skills: []
  };

  let friendAdded = false;
  let createdRoom = null;
  let createdRoomMessages = null;

  if (action === 'accept') {
    if (!Array.isArray(store.friendships)) store.friendships = [];
    const alreadyAccepted = store.friendships.find(
      (f) =>
        f.status === 'accepted' &&
        ((f.fromEmail === inv.fromEmail && f.toEmail === actorEmail) ||
          (f.fromEmail === actorEmail && f.toEmail === inv.fromEmail))
    );
    const legacyAccepted =
      (store.friendsByUser?.[actorEmail] || []).some(
        (f) => String(f.friendKey || f.email || '').toLowerCase().trim() === inv.fromEmail
      ) ||
      (store.friendsByUser?.[inv.fromEmail] || []).some(
        (f) => String(f.friendKey || f.email || '').toLowerCase().trim() === actorEmail
      );
    if (!alreadyAccepted && !legacyAccepted) {
      const existingRow = store.friendships.find(
        (f) =>
          (f.fromEmail === inv.fromEmail && f.toEmail === actorEmail) ||
          (f.fromEmail === actorEmail && f.toEmail === inv.fromEmail)
      );
      if (existingRow) {
        existingRow.status = 'accepted';
        existingRow.acceptedAt = new Date().toISOString();
      } else {
        store.friendships.unshift({
          id: Date.now() + Math.floor(Math.random() * 1000),
          fromEmail: inv.fromEmail,
          toEmail: actorEmail,
          status: 'accepted',
          createdAt: new Date().toISOString(),
          acceptedAt: new Date().toISOString()
        });
      }
      friendAdded = true;
    }

    const senderShort = String(sender.name || inv.fromEmail.split('@')[0]).trim().split(/\s+/)[0];
    const responderShort = String(responder.name || actorEmail.split('@')[0]).trim().split(/\s+/)[0];
    const cleanCategory = String(inv.category || '').trim();
    const teamTitle = cleanCategory
      ? `Tim ${cleanCategory}: ${senderShort} & ${responderShort}`
      : `Tim Kolaborasi: ${senderShort} & ${responderShort}`;
    const combinedSkills = Array.from(
      new Set([...(Array.isArray(sender.skills) ? sender.skills : []), ...(Array.isArray(responder.skills) ? responder.skills : [])])
    )
      .map((s) => String(s).trim())
      .filter(Boolean)
      .slice(0, 3);
    const bioText = `Tim kolaborasi otomatis dari Smart Match antara ${sender.name || inv.fromEmail} dan ${responder.name || actorEmail}.${inv.message ? ` Catatan: "${inv.message}"` : ''}`;

    const newRoom = normalizeRoomRecord({
      id: `room-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      oppId: '',
      oppTitle: 'Kolaborasi Smart Match',
      category: cleanCategory || 'Kolaborasi Tim',
      roomName: teamTitle,
      leaderName: sender.name || inv.fromEmail,
      leaderUniv: sender.univ || 'Universitas Indonesia',
      leaderEmail: inv.fromEmail,
      leaderPhotoUrl: sanitizePhotoUrl(sender.photoUrl || ''),
      neededRoles: combinedSkills.length ? combinedSkills : ['Kolaborator', 'Anggota Tim'],
      slotsFilled: 2,
      slotsTotal: 4,
      note: bioText,
      bio: bioText,
      status: 'open',
      chatOpen: true,
      joinedEmails: [inv.fromEmail, actorEmail],
      joinRequests: [],
      invitedKeys: [],
      invitedList: []
    });

    store.rooms.unshift(newRoom);
    store.roomMessages[newRoom.id] = [
      {
        id: `msg-${Date.now()}`,
        roomId: newRoom.id,
        senderName: newRoom.leaderName,
        senderEmail: newRoom.leaderEmail,
        senderUniv: newRoom.leaderUniv,
        senderInitials: getInitials(newRoom.leaderName),
        isSystem: true,
        text: friendAdded
          ? `Team Room "${newRoom.roomName}" otomatis dibuat dari Smart Match bersama ${responder.name || actorEmail}. Kalian otomatis berteman dan Group Room Chat tim sudah aktif!`
          : `Team Room "${newRoom.roomName}" otomatis dibuat dari Smart Match bersama ${responder.name || actorEmail}. Group Room Chat tim sudah aktif!`,
        createdAt: new Date().toISOString()
      }
    ];
    inv.roomId = newRoom.id;
    createdRoom = serializeRoom(newRoom);
    createdRoomMessages = store.roomMessages[newRoom.id];
  }

  createNotification(
    inv.fromEmail,
    action === 'accept' ? 'match_accepted' : 'match_rejected',
    action === 'accept' ? `${responder.name} menerima ajakan kolaborasi!` : `${responder.name} menolak ajakan kolaborasi`,
    action === 'accept' && createdRoom
      ? friendAdded
        ? `Kalian otomatis berteman dan Team Room "${createdRoom.roomName}" telah dibuat.`
        : `Team Room "${createdRoom.roomName}" telah dibuat untuk kolaborasi kalian.`
      : inv.message,
    {
      targetTab: action === 'accept' && createdRoom ? 'rooms' : 'match',
      ...(createdRoom ? { roomId: createdRoom.id } : {}),
      responderEmail: actorEmail,
      responderName: responder.name || actorEmail
    }
  );
  persistStore();
  if (action === 'accept') {
    if (createdRoom) {
      broadcast('room:created', { room: createdRoom, opportunity: null, messages: createdRoomMessages });
    }
    if (friendAdded) {
      broadcast('friends:updated', { emails: [actorEmail, inv.fromEmail] });
    }
  }
  broadcast('match:updated', { emails: [actorEmail, inv.fromEmail] });
  res.json({
    ok: true,
    status: inv.status,
    friendAdded,
    ...(createdRoom ? { room: createdRoom, messages: createdRoomMessages } : {}),
    invite: {
      id: inv.id,
      room_id: inv.roomId || null,
      from_user: serializeUserMini(store.usersByEmail[inv.fromEmail] || { email: inv.fromEmail }),
      to_user: serializeUserMini(store.usersByEmail[inv.toEmail] || { email: inv.toEmail }),
      category: inv.category,
      message: inv.message,
      status: inv.status,
      created_at: inv.createdAt,
      responded_at: inv.respondedAt
    }
  });
});

// Friends & Direct Chat (2-Way Friendship + Compat)
app.get('/api/friends', (req, res) => {
  const email = String(req.query.email || getActorEmail(req) || '').toLowerCase().trim();
  if (!email) return res.json({ friends: [], pending_requests: [], sent_requests: [], messagesByFriend: {} });
  const friends = getFriendsForEmail(email);
  const pending_requests = (store.friendships || [])
    .filter((f) => f.toEmail === email && f.status === 'pending')
    .map((f) => ({
      request_id: f.id,
      from_user: serializeUserMini(store.usersByEmail[f.fromEmail] || { email: f.fromEmail }),
      created_at: f.createdAt
    }));
  const sent_requests = (store.friendships || [])
    .filter((f) => f.fromEmail === email && f.status === 'pending')
    .map((f) => ({
      request_id: f.id,
      to_user: serializeUserMini(store.usersByEmail[f.toEmail] || { email: f.toEmail }),
      created_at: f.createdAt
    }));
  const messagesByFriend = {};
  friends.forEach((f) => {
    const key = getDmThreadKey(email, f.friendKey || f.email);
    messagesByFriend[f.friendKey || f.email] = store.dmMessages[key] || [];
  });
  res.json({ friends, pending_requests, sent_requests, messagesByFriend });
});

app.post('/api/friends/request', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.body?.userEmail || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Harus punya akun dan login dulu.' });
  const targetUser = findUserByIdOrEmail({ userId: req.body?.user_id, email: req.body?.email || req.body?.friendKey });
  const targetEmail = String(targetUser?.email || req.body?.email || req.body?.friendKey || '').toLowerCase().trim();
  if (!targetEmail) return res.status(400).json({ error: 'Pilih user target (user_id / email).' });
  if (targetEmail === actorEmail) return res.status(400).json({ error: 'Tidak bisa add diri sendiri.' });

  if (!Array.isArray(store.friendships)) store.friendships = [];
  const alreadyAccepted = store.friendships.find(
    (f) => f.status === 'accepted' && ((f.fromEmail === actorEmail && f.toEmail === targetEmail) || (f.fromEmail === targetEmail && f.toEmail === actorEmail))
  );
  if (alreadyAccepted) {
    return res.json({
      request_id: alreadyAccepted.id,
      status: 'accepted',
      created: false,
      friend: serializeUserMini(targetUser || { email: targetEmail })
    });
  }

  const senderUser = store.usersByEmail[actorEmail] || { email: actorEmail, name: actorEmail.split('@')[0] };
  const reversePending = store.friendships.find(
    (f) => f.fromEmail === targetEmail && f.toEmail === actorEmail && f.status === 'pending'
  );
  if (reversePending) {
    reversePending.status = 'accepted';
    createNotification(
      targetEmail,
      'friend_accepted',
      'Permintaan Pertemanan Diterima',
      `${senderUser.name || actorEmail} menerima permintaan pertemananmu.`,
      { targetTab: 'friends', friendEmail: actorEmail, friendName: senderUser.name || actorEmail }
    );
    persistStore();
    broadcast('friends:updated', { emails: [actorEmail, targetEmail] });
    return res.json({
      request_id: reversePending.id,
      status: 'accepted',
      friend: serializeUserMini(targetUser || { email: targetEmail })
    });
  }

  let row = store.friendships.find((f) => f.fromEmail === actorEmail && f.toEmail === targetEmail);
  let created = false;
  if (!row) {
    row = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      fromEmail: actorEmail,
      toEmail: targetEmail,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    store.friendships.unshift(row);
    created = true;
  } else if (row.status === 'rejected') {
    row.status = 'pending';
    created = true;
  }

  if (created && targetEmail.includes('@')) {
    createNotification(
      targetEmail,
      'friend_request',
      'Permintaan Pertemanan Baru',
      `${senderUser.name || actorEmail} mengirimkan permintaan pertemanan.`,
      { targetTab: 'friends', senderEmail: actorEmail, senderName: senderUser.name || actorEmail }
    );
  }
  persistStore();
  if (created) {
    broadcast('friends:updated', { emails: [actorEmail, targetEmail] });
  }
  res.status(created ? 201 : 200).json({
    request_id: row.id,
    status: row.status,
    created,
    target: serializeUserMini(targetUser || { email: targetEmail })
  });
});

app.post('/api/friends/:requestId/accept', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.body?.userEmail || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Harus login dulu.' });
  const row = (store.friendships || []).find((f) => String(f.id) === String(req.params.requestId) && f.toEmail === actorEmail);
  if (!row) return res.status(404).json({ error: 'Permintaan pertemanan tidak ditemukan.' });
  if (row.status !== 'pending') {
    return res.status(409).json({ error: `Permintaan pertemanan sudah berstatus '${row.status}'.` });
  }
  row.status = 'accepted';
  const accepter = store.usersByEmail[actorEmail] || { name: actorEmail };
  createNotification(
    row.fromEmail,
    'friend_accepted',
    'Permintaan Pertemanan Diterima',
    `${accepter.name || actorEmail} menerima permintaan pertemananmu.`,
    { targetTab: 'friends', friendEmail: actorEmail, friendName: accepter.name || actorEmail }
  );
  persistStore();
  broadcast('friends:updated', { emails: [actorEmail, row.fromEmail] });
  res.json({
    request_id: row.id,
    status: 'accepted',
    friend: serializeUserMini(store.usersByEmail[row.fromEmail] || { email: row.fromEmail })
  });
});

app.post('/api/friends/:requestId/reject', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.body?.userEmail || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Harus login dulu.' });
  const row = (store.friendships || []).find((f) => String(f.id) === String(req.params.requestId) && f.toEmail === actorEmail);
  if (!row) return res.status(404).json({ error: 'Permintaan pertemanan tidak ditemukan.' });
  if (row.status !== 'pending') {
    return res.status(409).json({ error: `Permintaan pertemanan sudah berstatus '${row.status}'.` });
  }
  row.status = 'rejected';
  const rejecter = store.usersByEmail[actorEmail] || { name: actorEmail };
  createNotification(
    row.fromEmail,
    'friend_rejected',
    'Permintaan Pertemanan Ditolak',
    `${rejecter.name || actorEmail} menolak permintaan pertemananmu.`,
    { targetTab: 'friends', friendEmail: actorEmail, friendName: rejecter.name || actorEmail }
  );
  persistStore();
  broadcast('friends:updated', { emails: [actorEmail, row.fromEmail] });
  res.json({
    request_id: row.id,
    status: 'rejected',
    from_user: serializeUserMini(store.usersByEmail[row.fromEmail] || { email: row.fromEmail })
  });
});

function handleRemoveFriendshipByParam(req, res) {
  const actorEmail = getActorEmail(req) || String(req.body?.userEmail || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Harus login dulu.' });
  const rawParam = decodeURIComponent(String(req.params.userId || '')).trim();
  const targetUser = findUserByIdOrEmail({ userId: /^\d+$/.test(rawParam) ? Number(rawParam) : null, email: rawParam });
  const targetEmail = String(targetUser?.email || rawParam).toLowerCase().trim();

  const beforeLen = (store.friendships || []).length;
  store.friendships = (store.friendships || []).filter(
    (f) => !((f.fromEmail === actorEmail && f.toEmail === targetEmail) || (f.fromEmail === targetEmail && f.toEmail === actorEmail))
  );
  const legacyList = store.friendsByUser[actorEmail] || [];
  const nextLegacy = legacyList.filter((f) => String(f.friendKey || f.email || '').toLowerCase() !== targetEmail);
  const removedLegacy = legacyList.length !== nextLegacy.length;
  store.friendsByUser[actorEmail] = nextLegacy;

  if (store.friendships.length === beforeLen && !removedLegacy) {
    return res.status(404).json({ error: 'Relasi pertemanan tidak ditemukan.' });
  }
  persistStore();
  broadcast('friends:updated', { emails: [actorEmail, targetEmail] });
  res.json({ ok: true, removed_user_id: rawParam });
}
app.post('/api/friends/:userId/remove', handleRemoveFriendshipByParam);
app.delete('/api/friends/:userId/remove', handleRemoveFriendshipByParam);

app.post('/api/friends/add', (req, res) => {
  const { userEmail, friend } = req.body || {};
  const cleanEmail = String(userEmail || getActorEmail(req) || '').toLowerCase().trim();
  if (!cleanEmail || !friend?.name) {
    return res.status(400).json({ error: 'Data teman tidak valid.' });
  }

  const friendKey = String(friend.friendKey || friend.email || friend.id || friend.name).toLowerCase().trim();
  if (!Array.isArray(store.friendsByUser[cleanEmail])) {
    store.friendsByUser[cleanEmail] = [];
  }

  const exists = store.friendsByUser[cleanEmail].some((f) => f.friendKey === friendKey);
  if (!exists) {
    store.friendsByUser[cleanEmail].unshift({
      friendKey,
      name: String(friend.name).trim(),
      univ: String(friend.univ || 'Universitas Indonesia').trim(),
      major: String(friend.major || friend.role || 'Mahasiswa').trim(),
      skills: Array.isArray(friend.skills) ? friend.skills : [],
      initials: getInitials(friend.name),
      addedAt: new Date().toISOString()
    });
    persistStore();
  }

  res.json({ friends: getFriendsForEmail(cleanEmail), added: !exists });
});

app.post('/api/friends/remove', (req, res) => {
  const { userEmail, friendKey } = req.body || {};
  const cleanEmail = String(userEmail || getActorEmail(req) || '').toLowerCase().trim();
  const cleanKey = String(friendKey || '').toLowerCase().trim();
  if (!cleanEmail || !cleanKey) return res.status(400).json({ error: 'Parameter tidak valid.' });

  store.friendsByUser[cleanEmail] = (store.friendsByUser[cleanEmail] || []).filter((f) => f.friendKey !== cleanKey);
  store.friendships = (store.friendships || []).filter(
    (f) => !((f.fromEmail === cleanEmail && f.toEmail === cleanKey) || (f.fromEmail === cleanKey && f.toEmail === cleanEmail))
  );
  persistStore();
  broadcast('friends:updated', { emails: [cleanEmail, cleanKey] });
  res.json({ friends: getFriendsForEmail(cleanEmail) });
});

function handleGetDm(req, res, actorEmail, partnerKey) {
  if (!actorEmail || !partnerKey) return res.json({ count: 0, limit: 30, offset: 0, has_more: false, results: [], messages: [] });
  const key = getDmThreadKey(actorEmail, partnerKey);
  const allMsgs = store.dmMessages[key] || [];
  const total = allMsgs.length;
  const limit = Math.max(1, Math.min(100, Number(req.query.limit) || 30));
  const offset = Math.max(0, Number(req.query.offset) || 0);

  if (offset === 0) {
    let changed = false;
    for (const m of allMsgs) {
      if (String(m.senderEmail || '').toLowerCase() !== actorEmail && m.is_read === false) {
        m.is_read = true;
        changed = true;
      }
    }
    for (const n of store.notifications || []) {
      if (
        n.recipient_email === actorEmail &&
        !n.is_read &&
        n.type === 'dm_received' &&
        String(n.meta?.senderEmail || '').toLowerCase().trim() === partnerKey
      ) {
        n.is_read = true;
        changed = true;
      }
    }
    if (changed) persistStore();
  }

  const endIdx = Math.max(0, total - offset);
  const startIdx = Math.max(0, endIdx - limit);
  const pageItems = allMsgs.slice(startIdx, endIdx);
  const hasMore = startIdx > 0;

  res.json({
    partner_email: partnerKey,
    count: total,
    limit,
    offset,
    has_more: hasMore,
    results: pageItems,
    messages: pageItems
  });
}

function handlePostDm(req, res, actorEmail, partnerKey) {
  const { senderName, sender_name, senderUniv, text, content } = req.body || {};
  const cleanUser = String(actorEmail || '').toLowerCase().trim();
  const cleanFriend = String(partnerKey || '').toLowerCase().trim();
  if (!cleanUser) return res.status(401).json({ error: 'Kamu harus login.' });
  if (!cleanFriend) return res.status(400).json({ error: 'Penerima DM tidak valid.' });
  if (cleanUser === cleanFriend) return res.status(400).json({ error: 'Tidak bisa mengirim DM ke diri sendiri.' });

  const rawText = typeof content === 'string' ? content : typeof text === 'string' ? text : '';
  const cleanText = rawText.trim();
  if (!cleanText) return res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
  if (cleanText.length > MAX_CHAT_MESSAGE_LEN) {
    return res.status(400).json({ error: `Pesan maksimal ${MAX_CHAT_MESSAGE_LEN} karakter.` });
  }

  const finalName = String(senderName || sender_name || store.usersByEmail[cleanUser]?.name || 'Mahasiswa').trim();
  const threadKey = getDmThreadKey(cleanUser, cleanFriend);
  if (!Array.isArray(store.dmMessages[threadKey])) store.dmMessages[threadKey] = [];
  const msg = {
    id: `dm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    threadKey,
    senderEmail: cleanUser,
    recipientEmail: cleanFriend,
    senderName: finalName,
    senderUniv: String(senderUniv || store.usersByEmail[cleanUser]?.univ || 'Kampus').trim(),
    senderInitials: getInitials(finalName),
    text: cleanText,
    content: cleanText,
    is_read: false,
    createdAt: new Date().toISOString()
  };
  store.dmMessages[threadKey].push(msg);

  if (cleanFriend.includes('@')) {
    createNotification(
      cleanFriend,
      'dm_received',
      `Pesan baru dari ${finalName}`,
      cleanText.slice(0, 140),
      { senderEmail: cleanUser, senderName: finalName }
    );
  }

  persistStore();
  broadcast('dm:message', msg);
  res.status(201).json({ message: msg, ...msg });
}

app.get('/api/friends/dm', (req, res) => {
  const userEmail = String(req.query.userEmail || getActorEmail(req) || '').toLowerCase().trim();
  const friendKey = String(req.query.friendKey || '').toLowerCase().trim();
  handleGetDm(req, res, userEmail, friendKey);
});

app.post('/api/friends/dm', (req, res) => {
  const userEmail = String(req.body?.userEmail || getActorEmail(req) || '').toLowerCase().trim();
  const friendKey = String(req.body?.friendKey || '').toLowerCase().trim();
  handlePostDm(req, res, userEmail, friendKey);
});

app.get('/api/dm/:partnerEmail', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.query.userEmail || '').toLowerCase().trim();
  if (!actorEmail) return res.status(401).json({ error: 'Kamu harus login.' });
  const partner = decodeURIComponent(String(req.params.partnerEmail || '')).toLowerCase().trim();
  handleGetDm(req, res, actorEmail, partner);
});

app.post('/api/dm/:partnerEmail', (req, res) => {
  const actorEmail = getActorEmail(req) || String(req.body?.userEmail || '').toLowerCase().trim();
  const partner = decodeURIComponent(String(req.params.partnerEmail || '')).toLowerCase().trim();
  handlePostDm(req, res, actorEmail, partner);
});

// ClaudeHolic Feedback / Community Messages (Persisted across reloads)
app.get('/api/feedback', (_req, res) => {
  res.json({ feedbacks: store.feedbacks });
});

app.post('/api/feedback', (req, res) => {
  const { name, message } = req.body || {};
  if (!message || !String(message).trim()) {
    return res.status(400).json({ error: 'Saran atau pesan tidak boleh kosong.' });
  }
  const entry = {
    id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: String(name || 'Mahasiswa').trim(),
    message: String(message).trim(),
    createdAt: new Date().toISOString()
  };
  store.feedbacks.unshift(entry);
  persistStore();
  broadcast('feedback:created', entry);
  res.status(201).json({ feedback: entry });
});

const ZIP_CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32Buffer(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    crc = ZIP_CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function toDosTimeDate(date) {
  const year = Math.max(1980, date.getFullYear());
  const dosTime =
    ((date.getHours() & 0x1f) << 11) |
    ((date.getMinutes() & 0x3f) << 5) |
    ((date.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((year - 1980) & 0x7f) << 9) |
    (((date.getMonth() + 1) & 0x0f) << 5) |
    (date.getDate() & 0x1f);
  return { dosTime, dosDate };
}

function collectAllowlistedProjectFiles() {
  const entries = [];
  const rootAllowlist = [
    'server.js',
    'package.json',
    'metadata.json',
    'README.md',
    '.env.example',
    '.gitignore',
    'manage.py',
    'requirements.txt',
    'pyproject.toml',
    'vercel.json',
    'tsconfig.json',
    'vite.config.ts',
    'bun.lock'
  ];

  for (const relName of rootAllowlist) {
    const absPath = path.resolve(__dirname, relName);
    if (!absPath.startsWith(__dirname + path.sep)) continue;
    try {
      const st = fs.lstatSync(absPath);
      if (st.isFile() && !st.isSymbolicLink()) {
        entries.push({ zipPath: `TK-Claudeholic/${relName}`, absPath, mtime: st.mtime });
      }
    } catch {
      // Skip missing optional root files
    }
  }

  const walkAllowlistedDir = (baseDir, dirPath, relPrefix) => {
    let items = [];
    try {
      items = fs.readdirSync(dirPath, { withFileTypes: true });
    } catch {
      return;
    }
    items.sort((a, b) => a.name.localeCompare(b.name));
    for (const item of items) {
      if (item.name.startsWith('.')) continue;
      if (
        item.name === 'node_modules' ||
        item.name === '__pycache__' ||
        item.name.endsWith('.pyc') ||
        item.name.endsWith('.zip') ||
        item.name.endsWith('.log')
      ) {
        continue;
      }
      const absChild = path.resolve(dirPath, item.name);
      if (!absChild.startsWith(baseDir + path.sep)) continue;
      let st;
      try {
        st = fs.lstatSync(absChild);
      } catch {
        continue;
      }
      if (st.isSymbolicLink()) continue;
      const nextRel = `${relPrefix}/${item.name}`;
      if (st.isDirectory()) {
        walkAllowlistedDir(baseDir, absChild, nextRel);
      } else if (st.isFile()) {
        entries.push({ zipPath: `TK-Claudeholic/${nextRel}`, absPath: absChild, mtime: st.mtime });
      }
    }
  };

  for (const dirName of ['public', 'core', 'config', 'scripts', 'src']) {
    const dirAbs = path.join(__dirname, dirName);
    walkAllowlistedDir(dirAbs, dirAbs, dirName);
  }
  return entries;
}

function buildProjectZipBuffer() {
  const files = collectAllowlistedProjectFiles();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const file of files) {
    const raw = fs.readFileSync(file.absPath);
    const deflated = zlib.deflateRawSync(raw);
    const useDeflate = deflated.length < raw.length;
    const compressed = useDeflate ? deflated : raw;
    const method = useDeflate ? 8 : 0;
    const crc = crc32Buffer(raw);
    const { dosTime, dosDate } = toDosTimeDate(file.mtime || new Date());
    const nameBuf = Buffer.from(file.zipPath, 'utf8');

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(raw.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(raw.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    localParts.push(localHeader, nameBuf, compressed);
    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + compressed.length;
  }

  const centralDirBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralDirBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDirBuf, eocd]);
}

app.get('/api/download-project.zip', (_req, res) => {
  try {
    const zipBuffer = buildProjectZipBuffer();
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="TK-Claudeholic.zip"');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Length', String(zipBuffer.length));
    res.send(zipBuffer);
  } catch (err) {
    console.error('Failed to build project zip:', err);
    res.status(500).json({ error: 'Gagal menyiapkan arsip ZIP proyek.' });
  }
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
