// =====================================================================
// SI INFO — Student Information & Collaboration Hub | by Claude Holic
// =====================================================================

const NOW = Date.now();
const DAY_MS = 86400000;
const HOUR_MS = 3600000;

const FALLBACK_OPPORTUNITIES = [
  {
    id: "opp-1",
    title: "GEMASTIK XVIII — Divisi Pengembangan Perangkat Lunak & UX",
    category: "Lomba & Kompetisi",
    organizer: "Kemendikbudristek & Puspresnas",
    format: "Hybrid • Gratis",
    attendanceMode: "hybrid",
    feeType: "gratis",
    deadline: NOW + 4 * DAY_MS + 11 * HOUR_MS,
    registrationUrl: "https://gemastik.kemdiktisaintek.go.id/",
    description: "Pagelaran Mahasiswa Nasional bidang TIK resmi Kemdiktisaintek untuk inovasi perangkat lunak, UI/UX, keamanan siber, dan data mining.",
    benefits: [
      "Sertifikat Nasional & Rekomendasi Talenta Nasional",
      "Total Uang Pembinaan Rp 45.000.000",
      "Fast-track magang mitra teknologi BUMN"
    ],
  },
  {
    id: "opp-2",
    title: "National Business Case Competition: Sustainable Green Economy",
    category: "Lomba & Kompetisi",
    organizer: "FEB Universitas Indonesia",
    format: "Offline Depok • Rp 150.000/tim",
    attendanceMode: "offline",
    feeType: "berbayar",
    deadline: NOW + 6 * DAY_MS + 5 * HOUR_MS,
    registrationUrl: "https://infolomba.id/",
    description: "Kompetisi studi kasus bisnis berkelanjutan bagi mahasiswa lintas jurusan untuk merancang strategi ESG dan ekonomi hijau.",
    benefits: [
      "Mentoring eksklusif konsultan McKinsey & BCG",
      "Hadiah Utama Rp 25.000.000 + Trofi",
      "Networking Dinner bersama C-Level"
    ],
  },
  {
    id: "opp-3",
    title: "Intensive Workshop: Applied AI & LLM Product Engineering",
    category: "Workshop & Seminar",
    organizer: "Google Developer Groups Indonesia",
    format: "Online Live • Gratis",
    attendanceMode: "online",
    feeType: "gratis",
    deadline: NOW + 2 * DAY_MS + 14 * HOUR_MS,
    registrationUrl: "https://gdg.community.dev/",
    description: "Workshop praktik membangun aplikasi AI modern berbasis LLM, RAG, dan cloud deployment bersama komunitas developer kampus.",
    benefits: [
      "E-Sertifikat Resmi & Kredit Cloud $50",
      "Hands-on membangun aplikasi RAG & Agent",
      "Portfolio Project Review langsung oleh GDE"
    ],
  },
  {
    id: "opp-4",
    title: "Seminar Nasional Karier & Beasiswa LPDP Lintas Disiplin",
    category: "Workshop & Seminar",
    organizer: "BEM Universitas Gadjah Mada & LPDP",
    format: "Hybrid Yogyakarta • Gratis",
    attendanceMode: "hybrid",
    feeType: "gratis",
    deadline: NOW + 5 * DAY_MS + 9 * HOUR_MS,
    registrationUrl: "https://beasiswalpdp.kemenkeu.go.id/",
    description: "Sesi persiapan studi lanjut dalam dan luar negeri bersama awardee LPDP meliputi strategi esai, LoA, dan wawancara substansi.",
    benefits: [
      "Bedah Esai & Simulasi Wawancara Beasiswa",
      "Sertifikat SKP & Modul Panduan Studi",
      "Sesi Tanya Jawab Awardee Top 20 Dunia"
    ],
  },
  {
    id: "opp-5",
    title: "UI Innovation & Startup Career Expo 2026",
    category: "Events",
    organizer: "Direktorat Inovasi & Science Techno Park",
    format: "Offline Balairung • Gratis",
    attendanceMode: "offline",
    feeType: "gratis",
    deadline: NOW + 8 * DAY_MS + 3 * HOUR_MS,
    registrationUrl: "https://digistartelkom.id/",
    description: "Pameran karier teknologi, demo day startup mahasiswa, serta sesi rekrutmen magang dan full-time dari puluhan perusahaan mitra.",
    benefits: [
      "Walk-in Interview 45+ Perusahaan Teknologi",
      "Demo Day Startup Mahasiswa & Booth Inkubator",
      "Free CV Review & LinkedIn Headshot Studio"
    ],
  },
  {
    id: "opp-6",
    title: "Indonesia Student Tech Summit & Hackathon Showcase",
    category: "Events",
    organizer: "Komunitas Mahasiswa Teknologi Nusantara",
    format: "Offline Jakarta • Gratis",
    attendanceMode: "offline",
    feeType: "gratis",
    deadline: NOW + 10 * DAY_MS + 18 * HOUR_MS,
    registrationUrl: "https://www.its.ac.id/",
    description: "Konferensi tahunan mahasiswa teknologi se-Indonesia berisi panel industri, pameran proyek inovatif, dan jejaring kolaborasi riset.",
    benefits: [
      "Akses Seluruh Keynote Panel & Tech Talk",
      "Merchandise Eksklusif & E-Certificate",
      "Kolaborasi Lintas Kampus Se-Indonesia"
    ],
  },
  {
    id: "opp-7",
    title: "COMPFEST — Business-IT Case, AI Innovation & Software Engineering",
    category: "Lomba & Kompetisi",
    organizer: "Fasilkom Universitas Indonesia",
    format: "Hybrid Depok • Gratis",
    attendanceMode: "hybrid",
    feeType: "gratis",
    deadline: NOW + 7 * DAY_MS + 10 * HOUR_MS,
    registrationUrl: "https://compfest.id/",
    description: "Ajang IT mahasiswa terbesar di Indonesia oleh Fasilkom UI dengan cabang Business-IT Case, AI Innovation Challenge, CTF, Data Analytics, dan Software Engineering.",
    benefits: [
      "Hadiah Puluhan Juta Rupiah & Sertifikat Nasional",
      "Mentoring Teknis dari Praktisi Tech Unicorn",
      "Akses Academy & Networking Eksklusif COMPFEST"
    ],
  },
  {
    id: "opp-8",
    title: "ARKAVIDIA — Hackvidia, Datavidia & UXvidia Nasional",
    category: "Lomba & Kompetisi",
    organizer: "HMIF Institut Teknologi Bandung (ITB)",
    format: "Hybrid Bandung • Gratis",
    attendanceMode: "hybrid",
    feeType: "gratis",
    deadline: NOW + 9 * DAY_MS + 14 * HOUR_MS,
    registrationUrl: "https://arkavidia.com/",
    description: "Festival dan kompetisi IT nasional dari Himpunan Mahasiswa Informatika ITB mencakup hackathon Hackvidia, sains data Datavidia, serta desain UI/UX UXvidia.",
    benefits: [
      "Total Hadiah Kompetisi Nasional & Trofi HMIF ITB",
      "Workshop Persiapan & Feedback Juri Industri",
      "Sertifikat Finalis dan Pemenang Nasional"
    ],
  },
  {
    id: "opp-9",
    title: "FIND IT! UGM — Hackathon, Data Analytics & UX Competition",
    category: "Lomba & Kompetisi",
    organizer: "Ilmu Komputer & KMTETI FMIPA UGM",
    format: "Hybrid Yogyakarta • Gratis",
    attendanceMode: "hybrid",
    feeType: "gratis",
    deadline: NOW + 11 * DAY_MS + 8 * HOUR_MS,
    registrationUrl: "https://www.find-it.id/",
    description: "Future Innovation and Discovery IT (FIND IT!) UGM menghadirkan kompetisi nasional Hackathon, Data Analytics, Competitive Programming, dan UX Design.",
    benefits: [
      "Uang Pembinaan Jutaan Rupiah & E-Sertifikat",
      "Webinar Persiapan Karier & Teknologi Gratis",
      "Babak Final Luring di Kampus UGM Yogyakarta"
    ],
  },
  {
    id: "opp-10",
    title: "SCHEMATICS ITS — National Programming & Logic Competition",
    category: "Lomba & Kompetisi",
    organizer: "HMTC Teknik Informatika ITS Surabaya",
    format: "Hybrid Surabaya • Rp 120.000/tim",
    attendanceMode: "hybrid",
    feeType: "berbayar",
    deadline: NOW + 12 * DAY_MS + 15 * HOUR_MS,
    registrationUrl: "https://schematics-its.com/",
    description: "Ajang kompetisi algoritmik, pemrograman (NPC), logika (NLC), dan business startup (BST) berskala nasional dari Teknik Informatika ITS.",
    benefits: [
      "Total Hadiah Nasional & Golden Ticket Informatika",
      "Tryout & Pembahasan Soal Pemrograman Kompetitif",
      "Akses Rangkaian Seminar Teknologi Schematics REEVA"
    ],
  },
  {
    id: "opp-11",
    title: "Garuda Hacks — National Student Hackathon Indonesia",
    category: "Lomba & Kompetisi",
    organizer: "Garuda Hacks Indonesia",
    format: "Hybrid Jakarta • Gratis",
    attendanceMode: "hybrid",
    feeType: "gratis",
    deadline: NOW + 13 * DAY_MS + 12 * HOUR_MS,
    registrationUrl: "https://garudahacks.com/",
    description: "Hackathon mahasiswa independen berskala internasional di Indonesia untuk membangun purwarupa produk digital berdampak sosial dalam 36 jam.",
    benefits: [
      "Hadiah Utama & Sponsor Track Prizes",
      "Mentorship 1-on-1 bersama Engineer Global",
      "Gratis Makan, Swag Eksklusif & Sertifikat"
    ],
  },
  {
    id: "opp-12",
    title: "AI Talent Factory & Digital Talent Scholarship (DTS)",
    category: "Workshop & Seminar",
    organizer: "BPSDM Kementerian Komdigi RI x UGM",
    format: "Online Live • Gratis",
    attendanceMode: "online",
    feeType: "gratis",
    deadline: NOW + 3 * DAY_MS + 16 * HOUR_MS,
    registrationUrl: "https://digitalent.komdigi.go.id/",
    description: "Program pelatihan intensif talenta digital dan kecerdasan artifisial resmi Kementerian Komunikasi dan Digital RI jalur Data Science, Deep Learning, dan LLM.",
    benefits: [
      "Pelatihan Gratis & Sertifikat Resmi Komdigi RI",
      "Kurikulum AI, Cloud & Data Engineering Berstandar Industri",
      "Peluang Konversi SKS & Jejaring Rekrutmen Mitra"
    ],
  },
  {
    id: "opp-13",
    title: "Digistar Connect — Workshop Karier Digital, AI & Product",
    category: "Workshop & Seminar",
    organizer: "Telkom Indonesia x Kampus Nusantara",
    format: "Hybrid Nasional • Gratis",
    attendanceMode: "hybrid",
    feeType: "gratis",
    deadline: NOW + 7 * DAY_MS + 4 * HOUR_MS,
    registrationUrl: "https://digistartelkom.id/",
    description: "Rangkaian seminar karier digital, mentoring mahasiswa, dan workshop pengembangan produk teknologi bersama praktisi Telkom Indonesia.",
    benefits: [
      "E-Sertifikat Resmi Program Digistar Telkom",
      "Akses Komunitas Talenta Muda & Peluang Magang",
      "Sesi Bedah Portofolio UI/UX, Data, & Software"
    ],
  },
  {
    id: "opp-14",
    title: "TechInsight AI — Seminar & Workshop Kecerdasan Artifisial Mahasiswa",
    category: "Workshop & Seminar",
    organizer: "Himatech Vokasi Universitas Airlangga (UNAIR)",
    format: "Hybrid Surabaya • Gratis",
    attendanceMode: "hybrid",
    feeType: "gratis",
    deadline: NOW + 9 * DAY_MS + 6 * HOUR_MS,
    registrationUrl: "https://vokasi.unair.ac.id/",
    description: "Seminar nasional dan workshop praktik AI terapan dari Fakultas Vokasi Universitas Airlangga untuk membekali mahasiswa menghadapi transformasi digital.",
    benefits: [
      "Sertifikat Seminar Nasional & Modul AI Terapan",
      "Studi Kasus Implementasi AI untuk Industri Indonesia",
      "Sesi Diskusi Terbuka dengan Praktisi & Akademisi"
    ],
  },
  {
    id: "opp-15",
    title: "BNCC TechnoScape — Hackathon, TechnoSummit & Tech Workshop",
    category: "Events",
    organizer: "Bina Nusantara Computer Club (BNCC)",
    format: "Hybrid Jakarta • Gratis",
    attendanceMode: "hybrid",
    feeType: "gratis",
    deadline: NOW + 14 * DAY_MS + 10 * HOUR_MS,
    registrationUrl: "https://technoscape.id/",
    description: "Event teknologi tahunan terbesar BNCC yang menggabungkan konferensi TechnoSummit, Developer Workshop, dan Hackathon inovasi fintech & AI.",
    benefits: [
      "Akses Konferensi TechnoSummit & Networking Booth",
      "Sertifikat Resmi & Rekaman Sesi Pembicara Industri",
      "Peluang Kolaborasi Tim Hackathon Lintas Kampus"
    ],
  },
  {
    id: "opp-16",
    title: "Innovative Academy UGM — Startup Incubation & Demo Day Showcase",
    category: "Events",
    organizer: "Innovative Academy Universitas Gadjah Mada",
    format: "Hybrid Yogyakarta • Gratis",
    attendanceMode: "hybrid",
    feeType: "gratis",
    deadline: NOW + 15 * DAY_MS + 14 * HOUR_MS,
    registrationUrl: "https://iaugm.id/",
    description: "Program inkubasi startup digital mahasiswa dan showcase Demo Day oleh Innovative Academy UGM lengkap dengan mentoring founder dan validasi pasar.",
    benefits: [
      "Inkubasi Bisnis & Mentoring Ekosistem Startup UGM",
      "Kesempatan Pitching di Hadapan Angel Investor & Mitra",
      "Akses Co-Working Space & Jejaring Founder Kampus"
    ],
  },
  {
    id: "opp-17",
    title: "Nusantara Smart Campus UI/UX & Product Design Challenge",
    category: "Lomba & Kompetisi",
    organizer: "Aliansi Mahasiswa Desain & Teknologi Indonesia",
    format: "Online Nasional • Gratis",
    attendanceMode: "online",
    feeType: "gratis",
    deadline: NOW + 16 * DAY_MS + 11 * HOUR_MS,
    registrationUrl: "https://infolomba.id/",
    description: "Kompetisi perancangan antarmuka aplikasi kampus pintar (Smart Campus) berbasis riset pengguna, prototipe Figma interaktif, dan aksesibilitas.",
    benefits: [
      "Total Hadiah Rp 15.000.000 & Trophy Juara",
      "Portfolio Review oleh Senior Product Designer",
      "Sertifikat Nasional Seluruh Peserta Terdaftar"
    ],
  },
  {
    id: "opp-18",
    title: "Festival Riset, Inovasi Sosial & Expo UKM Kampus Indonesia",
    category: "Events",
    organizer: "Forum Riset & Inkubator Mahasiswa Nasional",
    format: "Offline Bandung • Gratis",
    attendanceMode: "offline",
    feeType: "gratis",
    deadline: NOW + 18 * DAY_MS + 9 * HOUR_MS,
    registrationUrl: "https://itb.ac.id/",
    description: "Pameran poster riset terapan, bazar inovasi sosial mahasiswa, dan temu komunitas riset lintas fakultas untuk membuka peluang kolaborasi PKM & hibah.",
    benefits: [
      "Pameran Proyek Riset & Booth Kolaborasi Lintas Kampus",
      "Sesi Klinik Proposal Hibah & Pengabdian Masyarakat",
      "E-Sertifikat Partisipasi & Networking Dinner"
    ],
  }
];



const USER_SESSION_KEY = "sinfo_user_session";
const ENABLE_BACKEND_SYNC = true;

function escapeHTML(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function sanitizeExternalUrl(raw) {
  const value = String(raw || "").trim();
  if (!value) return "";
  const candidate = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(value) ? value : `https://${value}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch (_err) {}
  return "";
}

function svgIcon(name, size = 14) {
  const s = Number(size) || 14;
  const attrs = `class="ui-ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
  switch (name) {
    case "starFilled":
      return `<svg class="ui-ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    case "star":
      return `<svg ${attrs}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    case "edit":
      return `<svg ${attrs}><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>`;
    case "lock":
      return `<svg ${attrs}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
    case "unlock":
      return `<svg ${attrs}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>`;
    case "chat":
      return `<svg ${attrs}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
    case "mail":
      return `<svg ${attrs}><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
    case "clock":
      return `<svg ${attrs}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
    case "check":
      return `<svg ${attrs}><polyline points="20 6 9 17 4 12"/></svg>`;
    case "close":
      return `<svg ${attrs}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
    case "camera":
      return `<svg ${attrs}><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`;
    case "search":
      return `<svg ${attrs}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;
    case "users":
      return `<svg ${attrs}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
    case "award":
      return `<svg ${attrs}><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`;
    case "trash":
      return `<svg ${attrs}><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;
    case "leave":
      return "";
    default:
      return "";
  }
}

function inferAttendanceMode(rawMode = "", rawFormat = "") {
  const m = String(rawMode || "").toLowerCase().trim();
  if (m === "online" || m === "offline" || m === "hybrid") return m;
  const f = String(rawFormat || "").toLowerCase();
  if (f.includes("hybrid") || f.includes("hibrid")) return "hybrid";
  if (f.includes("offline") || f.includes("luring")) return "offline";
  if (f.includes("online") || f.includes("daring")) return "online";
  return "";
}

function inferFeeType(rawFee = "", rawFormat = "") {
  const fee = String(rawFee || "").toLowerCase().trim();
  if (fee === "gratis" || fee === "berbayar") return fee;
  if (fee === "free" || fee === "tidak berbayar") return "gratis";
  if (fee === "paid" || fee === "bayar") return "berbayar";
  const f = String(rawFormat || "").toLowerCase();
  if (f.includes("berbayar") || f.includes("paid") || f.includes("bayar")) return "berbayar";
  if (f.includes("gratis") || f.includes("free")) return "gratis";
  return "";
}

function composeFormatLabel(mode = "", fee = "", fallback = "") {
  const modeMap = { online: "Online", offline: "Offline", hybrid: "Hybrid" };
  const feeMap = { gratis: "Gratis", berbayar: "Berbayar" };
  const parts = [];
  if (modeMap[mode]) parts.push(modeMap[mode]);
  if (feeMap[fee]) parts.push(feeMap[fee]);
  return parts.length ? parts.join(" • ") : (fallback || "-");
}

function isCompetitiveOpportunity(opp) {
  if (!opp) return false;
  if (typeof opp.isCompetitive === "boolean") return opp.isCompetitive;
  if (typeof opp.is_competitive === "boolean") return opp.is_competitive;
  const cat = String(opp.category || "").toLowerCase().trim();
  return cat === "lomba & kompetisi" || cat === "competition" || cat === "lomba" || cat === "kompetisi";
}

function adjustInterestedCount(oppId, delta, extraOpp = null) {
  const targetId = String(oppId || "");
  if (!targetId || !delta) return;
  const targets = new Set();
  [state.opportunities, state.allOpportunities].forEach((list) => {
    const item = (list || []).find((o) => String(o.id) === targetId);
    if (item) targets.add(item);
  });
  if (extraOpp && String(extraOpp.id) === targetId) targets.add(extraOpp);
  targets.forEach((item) => {
    item.interestedCount = Math.max(0, Number(item.interestedCount || 0) + delta);
  });
}

async function trackOpportunityView(opp) {
  if (!ENABLE_BACKEND_SYNC || !opp) return;
  const rawId = opp.apiId ?? opp.id;
  if (rawId == null || !/^\d+$/.test(String(rawId))) return;
  try {
    const res = await fetch(`/api/opportunities/${encodeURIComponent(rawId)}/view`, {
      method: "POST",
      credentials: "same-origin"
    });
    if (!res.ok) return;
    const data = await res.json().catch(() => null);
    if (data && typeof data.viewsCount === "number") {
      const targets = new Set([opp]);
      [state.opportunities, state.allOpportunities].forEach((list) => {
        const item = (list || []).find((o) => String(o.id) === String(opp.id));
        if (item) targets.add(item);
      });
      targets.forEach((item) => {
        item.viewsCount = data.viewsCount;
      });
      const viewsEl = document.getElementById("detail-views-pill");
      if (viewsEl) viewsEl.textContent = `${data.viewsCount} dilihat`;
    }
  } catch (_err) {}
}

function fromApiOpportunity(api) {
  const deadlineMs =
    typeof api.deadline === "number"
      ? api.deadline
      : api.deadline
      ? Date.parse(api.deadline)
      : NaN;
  const createdMs = api.created_at ? Date.parse(api.created_at) : NaN;
  const regUrl = sanitizeExternalUrl(api.registration_url || api.registrationUrl || "");
  const rawId = api.id ?? api.apiId;
  const id = rawId != null ? String(rawId) : "";
  const attendanceMode = inferAttendanceMode(api.attendance_mode || api.attendanceMode, api.format);
  const feeType = inferFeeType(api.fee_type || api.feeType, api.format);
  const formattedLabel = composeFormatLabel(attendanceMode, feeType, api.format);
  const isCompetitive =
    typeof api.is_competitive === "boolean"
      ? api.is_competitive
      : typeof api.isCompetitive === "boolean"
      ? api.isCompetitive
      : isCompetitiveOpportunity({ category: api.category });
  return {
    id,
    apiId: api.apiId ?? rawId,
    createdBy: (api.createdBy || api.created_by_email || "").toLowerCase(),
    createdAtMs: Number.isNaN(createdMs) ? Number(rawId) || 0 : createdMs,
    title: api.title,
    category: api.category,
    organizer: api.organizer || "-",
    description: api.description || api.summary || "",
    format: formattedLabel,
    attendanceMode,
    feeType,
    viewsCount: Number(api.views_count ?? api.viewsCount ?? 0) || 0,
    interestedCount: Number(api.interested_count ?? api.interestedCount ?? 0) || 0,
    isCompetitive,
    deadline: Number.isNaN(deadlineMs) ? NOW + 365 * DAY_MS : deadlineMs,
    benefits: Array.isArray(api.benefits) ? api.benefits : [],
    registrationUrl: regUrl,
    status: api.status || "active",
    isExpired: Boolean(api.is_expired ?? api.isExpired),
    roomOpeners: isCompetitive && Array.isArray(api.roomOpeners)
      ? api.roomOpeners.map((op) => ({
          ...op,
          photoUrl: op.photoUrl || op.photo_url || ""
        }))
      : []
  };
}

function normalizeChatMessage(m) {
  if (!m || typeof m !== "object") return null;
  const senderEmail = String(m.senderEmail || m.sender_email || "").toLowerCase().trim();
  const fallbackName = senderEmail ? senderEmail.split("@")[0] : "Mahasiswa";
  const senderName = String(m.senderName || m.sender_name || fallbackName);
  const text = m.text ?? m.content ?? "";
  const createdAt = m.createdAt || m.created_at || new Date().toISOString();
  const isSystem = Boolean(m.isSystem || senderEmail === "system");
  const rawRoomId = m.roomId ?? m.room_id;
  const cachedSender = findCachedProfileByEmail(senderEmail);
  const senderPhotoUrl =
    (typeof m.senderPhotoUrl === "string" && m.senderPhotoUrl) ||
    (typeof m.sender_photo === "string" && m.sender_photo) ||
    (cachedSender && typeof cachedSender.photoUrl === "string" ? cachedSender.photoUrl : "");
  return {
    ...m,
    id: m.id != null ? String(m.id) : `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    roomId: rawRoomId != null ? String(rawRoomId) : undefined,
    senderEmail,
    senderName,
    senderInitials: m.senderInitials || getInitials(senderName),
    senderPhotoUrl,
    text: String(text),
    createdAt,
    isSystem
  };
}

function normalizeFriendItem(f) {
  if (!f || typeof f !== "object") return null;
  const email = String(f.email || (String(f.friendKey || "").includes("@") ? f.friendKey : "")).toLowerCase().trim();
  const rawId = f.user_id ?? f.id ?? null;
  const friendKey = String(f.friendKey || email || (rawId != null ? rawId : "") || f.name || "")
    .toLowerCase()
    .trim();
  const name = String(f.name || (email ? email.split("@")[0] : "Mahasiswa"));
  return {
    ...f,
    id: rawId,
    userId: rawId,
    email,
    friendKey,
    name,
    univ: f.univ || "Universitas Indonesia",
    major: f.major || "Mahasiswa",
    batch: f.batch || "",
    skills: Array.isArray(f.skills) ? f.skills : [],
    interests: Array.isArray(f.interests) ? f.interests : [],
    initials: f.initials || getInitials(name),
    photoUrl: typeof f.photoUrl === "string" ? f.photoUrl : ""
  };
}

function findCachedProfileByEmail(email) {
  const target = String(email || "").toLowerCase().trim();
  if (!target) return null;
  if (state?.user?.email && state.user.email.toLowerCase().trim() === target) {
    return state.user;
  }
  const candidates = [];
  const pushIfMatch = (obj, emailVal, nameVal, photoVal, extra = {}) => {
    const e = String(emailVal || "").toLowerCase().trim();
    if (e !== target) return;
    candidates.push({
      email: e,
      name: nameVal || obj?.name || "",
      univ: extra.univ || obj?.univ || "",
      major: extra.major || obj?.major || "",
      photoUrl: typeof photoVal === "string" ? photoVal : "",
      ...obj
    });
  };

  [...(state?.friends || []), ...(state?.discoveredApiUsers || []), ...(state?.matchCandidates || [])].forEach((u) => {
    if (!u) return;
    pushIfMatch(u, u.email || u.friendKey, u.name, u.photoUrl);
  });

  (state?.rooms || []).forEach((r) => {
    if (!r) return;
    pushIfMatch({}, r.leaderEmail, r.leaderName, r.leaderPhotoUrl, { univ: r.leaderUniv });
    const mProfiles = Array.isArray(r.memberProfiles) ? r.memberProfiles : Array.isArray(r.member_profiles) ? r.member_profiles : [];
    mProfiles.forEach((mp) => {
      if (mp) pushIfMatch(mp, mp.email, mp.name, mp.photoUrl);
    });
    const joinReqs = Array.isArray(r.joinRequests) ? r.joinRequests : [];
    joinReqs.forEach((rq) => {
      if (rq) pushIfMatch(rq, rq.email || rq.requester_email, rq.name || rq.requester_name, rq.photoUrl || rq.applicant_photo_url);
    });
  });

  [...(state?.allOpportunities || []), ...(state?.opportunities || [])].forEach((opp) => {
    (opp?.roomOpeners || []).forEach((op) => {
      if (op) pushIfMatch(op, op.email, op.name, op.photoUrl);
    });
  });

  (state?.pendingFriendRequests || []).forEach((req) => {
    const fu = req?.from_user;
    if (fu) pushIfMatch(fu, fu.email, fu.name, fu.photoUrl);
  });

  (state?.incomingMatchInvites || []).forEach((inv) => {
    const fu = inv?.from_user;
    if (fu) pushIfMatch(fu, fu.email, fu.name, fu.photoUrl);
  });

  (state?.pendingInvites || []).forEach((inv) => {
    if (inv) pushIfMatch({}, inv.invited_by_email, inv.leader_name || inv.invited_by_name, inv.leader_photo_url || inv.invited_by_photo_url);
  });

  if (!candidates.length) return null;
  return candidates.find((c) => c.photoUrl && isSafeAvatarSrc(c.photoUrl)) || candidates[0];
}

function normalizeClientRoom(r) {
  if (!r || typeof r !== "object") return null;
  const existing = Array.isArray(state?.rooms) ? state.rooms.find((x) => x.id === String(r.id)) : null;
  const joinedEmails = Array.isArray(r.joinedEmails)
    ? r.joinedEmails
    : Array.isArray(r.member_emails)
    ? r.member_emails
    : [];
  const neededRoles = Array.isArray(r.neededRoles)
    ? r.neededRoles
    : Array.isArray(r.needed_roles)
    ? r.needed_roles
    : [];
  const slotsFilled =
    typeof r.slots_filled === "number"
      ? r.slots_filled
      : typeof r.slotsFilled === "number"
      ? r.slotsFilled
      : Math.max(1, joinedEmails.length || 1);
  const slotsTotal =
    typeof r.slots_total === "number"
      ? r.slots_total
      : typeof r.slotsTotal === "number"
      ? r.slotsTotal
      : Math.max(slotsFilled, neededRoles.length + 1);
  const rawOppId = r.oppId ?? r.opportunity_id;
  const oppId = rawOppId != null && rawOppId !== "" ? String(rawOppId) : "";
  const oppPool = [...(state?.allOpportunities || []), ...(state?.opportunities || [])];
  const matchedOpp = oppId
    ? oppPool.find((o) => String(o.id) === oppId || String(o.apiId ?? "") === oppId)
    : null;
  const leaderEmail = String(r.leaderEmail || r.leader_email || "").toLowerCase().trim();
  const leaderProfile = findCachedProfileByEmail(leaderEmail);
  const derivedLeaderName = leaderEmail
    ? leaderEmail
        .split("@")[0]
        .replace(/[._-]+/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
    : "Ketua Tim";
  const roomName = r.roomName || r.title || "Team Room";
  const bio = r.bio || r.note || r.description || "";
  return {
    ...r,
    id: String(r.id),
    oppId,
    oppTitle: r.oppTitle || matchedOpp?.title || (oppId ? "" : "Kolaborasi Tim Umum"),
    category: r.category || matchedOpp?.category || "Lomba & Kompetisi",
    roomName,
    title: roomName,
    leaderName: r.leaderName || leaderProfile?.name || derivedLeaderName,
    leaderUniv: r.leaderUniv || leaderProfile?.univ || "Kampus",
    leaderPhotoUrl: r.leaderPhotoUrl || leaderProfile?.photoUrl || "",
    leaderEmail,
    neededRoles,
    needed_roles: neededRoles,
    slotsFilled,
    slots_filled: slotsFilled,
    slotsTotal,
    slots_total: slotsTotal,
    status: r.status === "closed" ? "closed" : "open",
    note: bio,
    bio,
    description: bio,
    chatOpen: Boolean(r.chatOpen ?? r.chat_open),
    joinedEmails,
    member_emails: joinedEmails,
    joinRequests: Array.isArray(r.joinRequests) ? r.joinRequests : existing?.joinRequests || [],
    invitedKeys: Array.isArray(r.invitedKeys)
      ? r.invitedKeys.map((e) => String(e).toLowerCase().trim()).filter(Boolean)
      : Array.isArray(r.invited_emails)
      ? r.invited_emails.map((e) => String(e).toLowerCase().trim()).filter(Boolean)
      : existing?.invitedKeys || [],
    invitedList: Array.isArray(r.invitedList)
      ? r.invitedList
      : Array.isArray(r.invited_emails)
      ? r.invited_emails
      : existing?.invitedList || [],
    pendingRequesterEmails: Array.isArray(r.pending_requester_emails)
      ? r.pending_requester_emails.map((e) => String(e).toLowerCase().trim()).filter(Boolean)
      : existing?.pendingRequesterEmails || []
  };
}

function syncAllOpportunitiesPool(mappedList, isFiltered) {
  if (!isFiltered) {
    state.allOpportunities = [...mappedList];
    return;
  }
  if (!state.allOpportunities.length) {
    state.allOpportunities = [...mappedList];
    return;
  }
  const map = new Map(state.allOpportunities.map((o) => [String(o.id), o]));
  mappedList.forEach((o) => map.set(String(o.id), o));
  state.allOpportunities = Array.from(map.values());
}

function getOpportunityPoolForSave() {
  return state.allOpportunities.length ? state.allOpportunities : state.opportunities;
}

function getSavedOpportunities() {
  if (!state.user) return [];
  const pool = getOpportunityPoolForSave();
  return pool.filter((o) => state.savedIds.has(String(o.id)));
}

function getSavedCount() {
  if (!state.user) return 0;
  const pool = getOpportunityPoolForSave();
  if (pool.length > 0 || state.opportunitiesLoadedFromApi) {
    return getSavedOpportunities().length;
  }
  return state.savedIds.size;
}

function getPreparedFallbackOpportunities() {
  return FALLBACK_OPPORTUNITIES.map((o) => {
    const attendanceMode = inferAttendanceMode(o.attendanceMode, o.format);
    const feeType = inferFeeType(o.feeType, o.format);
    return {
      ...o,
      attendanceMode,
      feeType,
      format: composeFormatLabel(attendanceMode, feeType, o.format),
      isCompetitive: isCompetitiveOpportunity(o),
      status: "published"
    };
  });
}

function mergeOpportunitiesWithFallback(apiList) {
  const list = Array.isArray(apiList) ? [...apiList] : [];
  const seenIds = new Set(list.map((o) => String(o.id)));
  const seenTitles = new Set(
    list.map((o) => String(o.title || "").trim().toLowerCase()).filter(Boolean)
  );
  for (const fb of getPreparedFallbackOpportunities()) {
    const fbId = String(fb.id);
    const fbTitle = String(fb.title || "").trim().toLowerCase();
    if (!seenIds.has(fbId) && !seenTitles.has(fbTitle)) {
      list.push(fb);
      seenIds.add(fbId);
      if (fbTitle) seenTitles.add(fbTitle);
    }
  }
  return list;
}

async function loadOpportunitiesFromApi() {
  if (!ENABLE_BACKEND_SYNC) {
    state.opportunities = getPreparedFallbackOpportunities();
    state.allOpportunities = [...state.opportunities];
    return;
  }
  try {
    const params = new URLSearchParams();
    params.set("active", "true");
    const hasCategoryFilter = Boolean(state.selectedCategory && state.selectedCategory !== "Semua");
    const hasSearchFilter = Boolean(state.searchQuery && state.searchQuery.trim());
    const hasModeFilter = Boolean(state.selectedMode && state.selectedMode !== "all");
    const hasFeeFilter = Boolean(state.selectedFee && state.selectedFee !== "all");
    if (hasCategoryFilter) {
      params.set("category", state.selectedCategory);
    }
    if (hasSearchFilter) {
      params.set("q", state.searchQuery.trim());
    }
    if (hasModeFilter) {
      params.set("mode", state.selectedMode);
    }
    if (hasFeeFilter) {
      params.set("fee", state.selectedFee);
    }
    if (state.selectedSort && state.selectedSort !== "latest") {
      params.set("sort", state.selectedSort);
    }
    const res = await fetch(`/api/opportunities?${params.toString()}`);
    if (!res.ok) {
      if (!state.opportunities.length) {
        state.opportunities = getPreparedFallbackOpportunities();
        state.allOpportunities = [...state.opportunities];
      }
      return;
    }
    const data = await res.json();
    const list = Array.isArray(data)
      ? data
      : Array.isArray(data.results)
      ? data.results
      : Array.isArray(data.opportunities)
      ? data.opportunities
      : [];

    const mapped = list.map((item) => fromApiOpportunity(item));
    const merged = mergeOpportunitiesWithFallback(mapped);
    state.opportunities = merged;
    state.opportunitiesLoadedFromApi = true;
    syncAllOpportunitiesPool(merged, hasCategoryFilter || hasSearchFilter || hasModeFilter || hasFeeFilter);

    if (typeof syncNavbarAuthUI === "function") {
      syncNavbarAuthUI();
    }
    if (typeof renderOpportunities === "function" && state.activeTab === "explore") {
      renderOpportunities();
    }
    if (state.activeTab === "save" && typeof renderSaved === "function") {
      renderSaved();
    }
    if (state.activeTab === "calendar" && typeof renderCalendar === "function") {
      renderCalendar();
    }
  } catch (_err) {
    if (!state.opportunitiesLoadedFromApi && !state.opportunities.length) {
      state.opportunities = getPreparedFallbackOpportunities();
      state.allOpportunities = [...state.opportunities];
      if (typeof syncNavbarAuthUI === "function") syncNavbarAuthUI();
      if (state.activeTab === "explore") renderOpportunities();
    }
  }
}

let editingOppId = null;

function canManageOpp(opp) {
  return Boolean(
    state.user && opp && (opp.apiId || opp.id) && opp.createdBy && opp.createdBy === state.user.email.toLowerCase()
  );
}

function toLocalYmd(dateObj) {
  const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
  if (Number.isNaN(d.getTime())) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function toLocalHm(dateObj) {
  const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
  if (Number.isNaN(d.getTime())) return "23:59";
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function formatDeadlineBadgeText(ms) {
  if (!ms || Number.isNaN(ms)) return "Belum dipilih";
  const d = new Date(ms);
  const datePart = d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  const timePart = toLocalHm(d);
  const diffDays = Math.ceil((ms - Date.now()) / DAY_MS);
  const rel = diffDays > 0 ? `${diffDays} hari lagi` : diffDays === 0 ? "Hari ini" : "Sudah lewat";
  return `${datePart}, ${timePart} WIB · ${rel}`;
}

function createDeadlineCalendarController({
  calendarBoxId,
  dateInputId,
  dateDisplayId,
  timeInputId,
  previewId
}) {
  const today = new Date();
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();

  const renderCalendar = () => {
    const box = document.getElementById(calendarBoxId);
    const dateInput = document.getElementById(dateInputId);
    const dateDisplayEl = dateDisplayId ? document.getElementById(dateDisplayId) : null;
    const timeInput = document.getElementById(timeInputId);
    const previewEl = document.getElementById(previewId);
    if (!box || !dateInput) return;

    const selectedYmd = dateInput.value || toLocalYmd(new Date(Date.now() + 7 * DAY_MS));
    if (!dateInput.value) dateInput.value = selectedYmd;
    const timeVal = timeInput?.value || "23:59";
    const parsedTarget = new Date(`${selectedYmd}T${timeVal}:00`);
    if (!Number.isNaN(parsedTarget.getTime())) {
      if (dateDisplayEl) {
        dateDisplayEl.textContent = parsedTarget.toLocaleDateString("id-ID", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric"
        });
      }
      if (previewEl) {
        previewEl.textContent = formatDeadlineBadgeText(parsedTarget.getTime());
      }
    }

    const monthStart = new Date(viewYear, viewMonth, 1);
    const monthLabel = monthStart.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
    const startWeekday = monthStart.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const todayYmd = toLocalYmd(new Date());

    const cells = [];
    for (let i = 0; i < startWeekday; i++) {
      cells.push(`<span class="inline-cal-day is-empty" aria-hidden="true"></span>`);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const ymd = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const isPast = ymd < todayYmd;
      const isSelected = ymd === selectedYmd;
      const isToday = ymd === todayYmd;
      cells.push(
        `<button type="button" class="inline-cal-day ${isToday ? "is-today" : ""} ${isSelected ? "is-selected" : ""} ${
          isPast ? "is-past" : ""
        }" data-inline-cal-ymd="${ymd}" ${isPast ? "disabled" : ""}>${day}</button>`
      );
    }

    box.innerHTML = `
      <div class="inline-cal-head">
        <button type="button" class="inline-cal-nav" data-inline-cal-nav="-1" aria-label="Bulan sebelumnya">Sebelumnya</button>
        <span class="inline-cal-month">${escapeHTML(monthLabel)}</span>
        <button type="button" class="inline-cal-nav" data-inline-cal-nav="1" aria-label="Bulan berikutnya">Berikutnya</button>
      </div>
      <div class="inline-cal-weekdays"><span>Min</span><span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span></div>
      <div class="inline-cal-grid">${cells.join("")}</div>
    `;

    box.querySelectorAll("[data-inline-cal-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const delta = Number(btn.dataset.inlineCalNav || 0);
        const next = new Date(viewYear, viewMonth + delta, 1);
        viewYear = next.getFullYear();
        viewMonth = next.getMonth();
        renderCalendar();
      });
    });

    box.querySelectorAll("[data-inline-cal-ymd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ymd = btn.dataset.inlineCalYmd;
        if (!ymd) return;
        dateInput.value = ymd;
        renderCalendar();
      });
    });
  };

  const setDateFromMs = (ms) => {
    const d = new Date(ms || Date.now() + 7 * DAY_MS);
    const dateInput = document.getElementById(dateInputId);
    const timeInput = document.getElementById(timeInputId);
    if (dateInput) dateInput.value = toLocalYmd(d);
    if (timeInput) timeInput.value = toLocalHm(d);
    viewYear = d.getFullYear();
    viewMonth = d.getMonth();
    renderCalendar();
  };

  const setDateFromYmd = (ymd, timeStr = "23:59") => {
    const dateInput = document.getElementById(dateInputId);
    const timeInput = document.getElementById(timeInputId);
    if (dateInput && ymd) dateInput.value = ymd;
    if (timeInput && timeStr) timeInput.value = timeStr;
    const parts = String(ymd || "").split("-").map(Number);
    if (parts.length === 3 && parts[0] && parts[1]) {
      viewYear = parts[0];
      viewMonth = parts[1] - 1;
    }
    renderCalendar();
  };

  const getDeadlineDate = () => {
    const dateVal = document.getElementById(dateInputId)?.value || "";
    const timeVal = document.getElementById(timeInputId)?.value || "23:59";
    if (!dateVal) return null;
    const parsed = new Date(`${dateVal}T${timeVal}:00`);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  };

  const bindInputs = () => {
    const timeInput = document.getElementById(timeInputId);
    if (timeInput && !timeInput.dataset.calBound) {
      timeInput.dataset.calBound = "1";
      timeInput.addEventListener("change", renderCalendar);
      timeInput.addEventListener("input", renderCalendar);
    }
  };

  return { renderCalendar, setDateFromMs, setDateFromYmd, getDeadlineDate, bindInputs };
}

const postDeadlinePicker = createDeadlineCalendarController({
  calendarBoxId: "post-deadline-calendar-box",
  dateInputId: "post-deadline-date",
  dateDisplayId: "post-deadline-date-display",
  timeInputId: "post-deadline-time",
  previewId: "post-deadline-preview"
});

const editorDeadlinePicker = createDeadlineCalendarController({
  calendarBoxId: "deadline-editor-calendar-box",
  dateInputId: "deadline-editor-date",
  dateDisplayId: "deadline-editor-date-display",
  timeInputId: "deadline-editor-time",
  previewId: "deadline-editor-preview"
});

function resetPostFormMode(defaultYmd = null) {
  editingOppId = null;
  document.getElementById("form-post-info").reset();
  document.querySelector("#modal-post-info .modal-title").textContent = "Posting Informasi Kegiatan Baru";
  document.querySelector("#form-post-info button[type='submit']").textContent = "Publikasikan ke Explore";
  postDeadlinePicker.bindInputs();
  if (defaultYmd) {
    postDeadlinePicker.setDateFromYmd(defaultYmd, "23:59");
  } else {
    const defaultDate = new Date(Date.now() + 7 * DAY_MS);
    defaultDate.setHours(23, 59, 0, 0);
    postDeadlinePicker.setDateFromMs(defaultDate.getTime());
  }
}

function openEditOpportunityModal(opp) {
  resetPostFormMode();
  editingOppId = opp.id;
  document.getElementById("post-title").value = opp.title;
  document.getElementById("post-category").value = opp.category;
  document.getElementById("post-organizer").value = opp.organizer;
  postDeadlinePicker.setDateFromMs(Math.max(Date.now() + HOUR_MS, Number(opp.deadline || Date.now() + 7 * DAY_MS)));
  const modeSelect = document.getElementById("post-mode");
  if (modeSelect) modeSelect.value = opp.attendanceMode || inferAttendanceMode("", opp.format) || "hybrid";
  const feeSelect = document.getElementById("post-fee");
  if (feeSelect) feeSelect.value = opp.feeType || inferFeeType("", opp.format) || "gratis";
  const descInput = document.getElementById("post-description");
  if (descInput) descInput.value = opp.description || "";
  document.getElementById("post-benefits").value = (opp.benefits || []).join(", ");
  const regUrlInput = document.getElementById("post-registration-url");
  if (regUrlInput) regUrlInput.value = opp.registrationUrl || "";
  document.querySelector("#modal-post-info .modal-title").textContent = "Edit Informasi Kegiatan";
  document.querySelector("#form-post-info button[type='submit']").textContent = "Simpan Perubahan";
  openModal("modal-post-info");
}

function openDeadlineEditorModal(opp) {
  if (!opp || !canManageOpp(opp)) return;
  const oppIdInput = document.getElementById("deadline-editor-opp-id");
  const subEl = document.getElementById("deadline-editor-subtitle");
  if (oppIdInput) oppIdInput.value = String(opp.id);
  if (subEl) subEl.innerHTML = `Kegiatan: <strong>${escapeHTML(opp.title)}</strong>`;
  editorDeadlinePicker.bindInputs();
  editorDeadlinePicker.setDateFromMs(Math.max(Date.now() + HOUR_MS, Number(opp.deadline || Date.now() + 7 * DAY_MS)));
  openModal("modal-deadline-editor");
}

function showDeleteConfirmModal(title, heading = "HAPUS INFO", bodyMessage = null) {
  return new Promise((resolve) => {
    let modal = document.getElementById("modal-confirm-delete");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "modal-confirm-delete";
      modal.className = "modal-backdrop hidden";
      modal.setAttribute("data-lenis-prevent", "");
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML = `
        <div class="modal-card modal-sm" style="text-align: center;">
          <button type="button" class="modal-close" id="btn-close-delete-modal" aria-label="Tutup">&times;</button>
          <div class="modal-brand-top" style="justify-content: center;">
            <span class="modal-brand-word" id="confirm-delete-brand">HAPUS INFO</span>
          </div>
          <h3 class="modal-title">Yakin Mau Dihapus?</h3>
          <p id="confirm-delete-text" class="modal-subtitle" style="margin-bottom: 1.35rem;"></p>
          <div style="display: flex; gap: 0.7rem; justify-content: center;">
            <button type="button" id="btn-cancel-delete" class="btn-save-card" style="flex: 1; justify-content: center;">Batal</button>
            <button type="button" id="btn-confirm-delete" class="btn-save-card" style="flex: 1; justify-content: center; background: rgba(239, 68, 68, 0.88); border-color: rgba(252, 165, 165, 0.45); color: #ffffff;">Ya, Hapus</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    const brandEl = document.getElementById("confirm-delete-brand");
    if (brandEl) brandEl.textContent = heading;
    document.getElementById("confirm-delete-text").textContent =
      bodyMessage || `Info "${title}" akan dihapus permanen. Lanjutkan proses penghapusan sekarang?`;

    const cleanupAndClose = () => {
      modal.classList.add("hidden");
      modal.classList.remove("open", "active");
      modal.style.display = "none";
      document.body.classList.remove("modal-scroll-locked");
    };

    const finishWith = (confirmed) => {
      cleanupAndClose();
      resolve(confirmed);
    };

    modal.style.display = "flex";
    modal.classList.remove("hidden");
    modal.classList.add("open", "active");
    document.body.classList.add("modal-scroll-locked");

    document.getElementById("btn-cancel-delete").onclick = () => finishWith(false);
    document.getElementById("btn-close-delete-modal").onclick = () => finishWith(false);
    document.getElementById("btn-confirm-delete").onclick = () => finishWith(true);

    modal.onclick = (e) => {
      if (e.target === modal) finishWith(false);
    };
  });
}

function triggerDeletePandaLoader(onComplete) {
  const titleText = "Menghapus Info Lomba...";
  const subText = "Panda lagi beresin data info yang dihapus biar tetap rapi...";

  if (typeof triggerPandaTransition === "function") {
    triggerPandaTransition("delete", titleText, onComplete, {
      subtitle: subText
    });
    return;
  }

  if (typeof onComplete === "function") onComplete();
}

async function deleteOpportunity(opp) {
  if (!canManageOpp(opp)) return;
  const confirmed = await showDeleteConfirmModal(opp.title);
  if (!confirmed) return;

  const targetId = opp.apiId ?? opp.id;

  try {
    const res = await fetch(`/api/opportunities/${encodeURIComponent(targetId)}`, {
      method: "DELETE",
      headers: {
        ...(state.user?.email ? { "X-User-Email": state.user.email } : {})
      }
    });

    if (!res.ok && res.status !== 404) {
      const d = await res.json().catch(() => ({}));
      showToast(d.error || `Gagal menghapus (status ${res.status}).`);
      return;
    }
  } catch (_err) {
    showToast("Gagal terhubung ke server.");
    return;
  }

  state.opportunities = state.opportunities.filter(
    (o) => o.id !== opp.id && String(o.apiId ?? "") !== String(targetId)
  );
  state.allOpportunities = state.allOpportunities.filter(
    (o) => o.id !== opp.id && String(o.apiId ?? "") !== String(targetId)
  );
  state.savedIds.delete(String(opp.id));
  syncUserToServer();
  syncNavbarAuthUI();

  triggerDeletePandaLoader(async () => {
    await loadOpportunitiesFromApi();
    showToast("Info lomba berhasil dihapus.");
    if (state.activeTab === "opp-detail") {
      switchTab(state.returnTab || "explore", false);
    } else if (state.activeTab === "save") {
      renderSaved();
    } else if (state.activeTab === "calendar") {
      renderCalendar();
    } else {
      renderOpportunities();
    }
  });
}

function normalizeUserSession(raw) {
  if (!raw || typeof raw !== "object" || !raw.email || !raw.name) return null;
  const interests = Array.isArray(raw.interests)
    ? raw.interests.map((x) => String(x).trim()).filter(Boolean)
    : ["Lomba & Kompetisi"];
  const skills = Array.isArray(raw.skills)
    ? raw.skills.map((x) => String(x).trim()).filter(Boolean)
    : ["Kolaborasi Tim"];
  const achievements = Array.isArray(raw.achievements)
    ? raw.achievements
        .map((a, idx) =>
          typeof a === "string"
            ? { id: `ach-${idx}-${Date.now()}`, title: a.trim(), meta: "" }
            : {
                ...a,
                id: a?.id || `ach-${idx}-${Date.now()}`,
                title: String(a?.title || "").trim(),
                meta: String(a?.meta || "").trim()
              }
        )
        .filter((a) => a.title)
    : [];

  const validAccents = ["indigo", "violet", "sky", "emerald", "rose"];
  const rawAccent = String(raw.avatarAccent || "indigo").toLowerCase().trim();
  const avatarAccent = validAccents.includes(rawAccent) ? rawAccent : "indigo";
  const avatarFrame = raw.avatarFrame === "rounded" ? "rounded" : "circle";
  const rawLinks = raw.links && typeof raw.links === "object" ? raw.links : {};
  const links = {
    linkedin: sanitizeExternalUrl(rawLinks.linkedin || raw.linkedin || ""),
    github: sanitizeExternalUrl(rawLinks.github || raw.github || ""),
    portfolio: sanitizeExternalUrl(rawLinks.portfolio || raw.portfolio || "")
  };

  return {
    id: raw.id ?? raw.user_id ?? null,
    email: String(raw.email),
    name: String(raw.name),
    univ: String(raw.univ || "Universitas Indonesia"),
    major: String(raw.major || "Mahasiswa"),
    batch: String(raw.batch || "2024"),
    bio: typeof raw.bio === "string" ? raw.bio.trim().slice(0, 400) : "",
    photoUrl: typeof raw.photoUrl === "string" ? raw.photoUrl : "",
    photoOriginalUrl: typeof raw.photoOriginalUrl === "string" ? raw.photoOriginalUrl : "",
    avatarAccent,
    avatarFrame,
    links,
    authProvider: String(raw.authProvider || "demo"),
    verified: Boolean(raw.verified),
    interests,
    skills,
    achievements
  };
}

function loadUserSession() {
  try {
    const raw = localStorage.getItem(USER_SESSION_KEY);
    if (!raw) return null;
    return normalizeUserSession(JSON.parse(raw));
  } catch (_err) {
    return null;
  }
}

function syncUserToServer() {
  if (!ENABLE_BACKEND_SYNC || !state.user) return Promise.resolve();
  return fetch("/api/user/sync", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user: state.user,
      savedIds: Array.from(state.savedIds)
    })
  }).catch(() => {});
}

// =====================================================================
// SSO UI AUTHENTICATION (CAS 2.0 VIA DJANGO)
// =====================================================================
const authConfigState = {
  ssoUiEnabled: true,
  ssoLoginUrl: "/api/auth/sso/login",
  realtimeWs: false
};

function showAuthError(msg) {
  const errEl = document.getElementById("google-auth-error");
  if (!errEl) return;
  if (!msg) {
    errEl.classList.add("hidden");
    errEl.textContent = "";
    return;
  }
  errEl.textContent = msg;
  errEl.classList.remove("hidden");
}

async function initAuthConfig() {
  try {
    const res = await fetch("/api/auth/config", { credentials: "same-origin" });
    if (!res.ok) return;
    const cfg = await res.json();
    authConfigState.ssoUiEnabled = cfg.ssoUiEnabled !== false;
    authConfigState.ssoLoginUrl = cfg.ssoLoginUrl || "/api/auth/sso/login";
    authConfigState.realtimeWs = Boolean(cfg.realtimeWs);
    const ssoBtn = document.getElementById("sso-ui-login-btn");
    if (ssoBtn && authConfigState.ssoLoginUrl) {
      ssoBtn.setAttribute("href", authConfigState.ssoLoginUrl);
    }
  } catch (_err) {
    // Abaikan jika backend belum merespons
  }
}

async function hydrateSessionFromDjango() {
  const urlParams = new URLSearchParams(window.location.search);
  const fromSso = urlParams.get("sso") === "1";
  const ssoError = urlParams.get("sso_error");
  if (fromSso || ssoError) {
    urlParams.delete("sso");
    urlParams.delete("sso_error");
    const nextSearch = urlParams.toString();
    const cleanUrl = window.location.pathname + (nextSearch ? `?${nextSearch}` : "") + window.location.hash;
    window.history.replaceState({}, document.title, cleanUrl);
  }

  if (ssoError) {
    openModal("modal-google-login");
    showAuthError(ssoError);
    showToast(ssoError);
  }

  try {
    const res = await fetch("/api/auth/me", { credentials: "same-origin" });
    if (!res.ok) return;
    const data = await res.json();
    if (data.authenticated && data.user) {
      if (data.needsOnboarding) {
        sessionStorage.setItem("sinfo_temp_email", data.user.email || "");
        sessionStorage.setItem("sinfo_temp_photo", data.user.photoUrl || "");
        sessionStorage.setItem("sinfo_temp_provider", data.user.authProvider || "sso_ui");
        if (typeof prepareOnboardingForm === "function") {
          prepareOnboardingForm(data.user);
        }
        if (fromSso) {
          openModal("modal-onboarding");
          showToast("SSO UI terverifikasi! Sesuaikan profil akademikmu dulu ya.");
        }
        return;
      }
      state.user = normalizeUserSession(data.user);
      state.savedIds = new Set(Array.isArray(data.savedIds) ? data.savedIds.map(String) : []);
      try {
        localStorage.setItem(USER_SESSION_KEY, JSON.stringify(state.user));
      } catch (_err) {}
      syncNavbarAuthUI();
      await bootstrapFromServer();
      loadFriendsFromApi();
      loadInvitesFromApi();
      loadSmartMatchFromApi();
      fetchNotifications();
      fetchChatUnread();
      if (fromSso) {
        enterDashboard("Semua", "explore");
        showToast(`Selamat datang, ${state.user.name}! Masuk via SSO UI.`);
      }
      if (state.activeTab === "profile") renderProfile();
      if (state.activeTab === "friends") renderFriendsPage();
      if (state.activeTab === "match") renderSmartMatch();
      if (state.activeTab === "rooms") renderRooms();
    } else if (data.authenticated === false && state.user) {
      state.user = null;
      state.savedIds = new Set();
      try {
        localStorage.removeItem(USER_SESSION_KEY);
      } catch (_err) {}
      syncNavbarAuthUI();
    }
  } catch (_err) {
    // Fallback ke localStorage
  }
}

function saveUserSession() {
  try {
    if (state.user) {
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(state.user));
      return syncUserToServer();
    } else {
      localStorage.removeItem(USER_SESSION_KEY);
    }
  } catch (_err) {
    // Ignore storage quota errors
  }
  return Promise.resolve();
}

const REQUESTED_OPENERS_KEY = "sinfo_requested_openers";

function loadRequestedOpenerKeys() {
  try {
    const raw = localStorage.getItem(REQUESTED_OPENERS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.map(String)) : new Set();
  } catch (_err) {
    return new Set();
  }
}

function saveRequestedOpenerKeys() {
  try {
    localStorage.setItem(REQUESTED_OPENERS_KEY, JSON.stringify(Array.from(state.requestedOpenerKeys)));
  } catch (_err) {}
}

// Application State
const FILTER_STORAGE_KEY = "siinfo_opp_filters_v1";

function loadSavedFilters() {
  try {
    return JSON.parse(localStorage.getItem(FILTER_STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveCurrentFilters() {
  try {
    localStorage.setItem(
      FILTER_STORAGE_KEY,
      JSON.stringify({
        category: state.selectedCategory,
        mode: state.selectedMode,
        fee: state.selectedFee,
        sort: state.selectedSort,
        query: state.searchQuery || ""
      })
    );
  } catch {}
}

const savedFilters = loadSavedFilters();

const state = {
  user: loadUserSession(), // hydrated from localStorage when logged in
  activeTab: "explore",
  returnTab: "explore",
  chatReturnTab: "rooms",
  profileReturnTarget: null,
  selectedOppId: null,
  selectedCategory: savedFilters.category || "Semua",
  selectedMode: savedFilters.mode || "all",
  selectedFee: savedFilters.fee || "all",
  selectedSort: savedFilters.sort || "latest",
  searchQuery: savedFilters.query || "",
  opportunities: getPreparedFallbackOpportunities(),
  allOpportunities: getPreparedFallbackOpportunities(),
  opportunitiesLoadedFromApi: false,
  rooms: [],
  roomsLoadedFromApi: false,
  roomMessages: {},
  friends: [],
  pendingFriendRequests: [],
  sentFriendRequests: [],
  dmMessages: {},
  notifications: [],
  unreadNotificationsCount: 0,
  pendingInvites: [],
  matchCandidates: [],
  matchLoadedFromApi: false,
  matchLoading: false,
  incomingMatchInvites: [],
  sentMatchInvites: [],
  unreadRooms: {},
  unreadDms: {},
  discoveredApiUsers: [],
  savedIds: new Set(),
  joinedRoomIds: new Set(),
  pendingRoomIds: new Set(),
  requestedOpenerKeys: loadRequestedOpenerKeys(),
  connectedCandidateIds: new Set(),
  pendingPostLoginAction: null,
  activeChat: null, // { type: "room"|"dm", targetId, title, subtitle }
  chatPagination: { limit: 30, offset: 0, total: 0, hasMore: false, loadingOlder: false },
  calendarYear: new Date().getFullYear(),
  calendarMonth: new Date().getMonth(),
  calendarSelectedYmd: toLocalYmd(new Date()),
  calendarScope: "all"
};

const LAST_PAGE_STATE_KEY = "sinfo_last_page_state";

function saveLastPageState() {
  try {
    const isDashboardVisible = !document.getElementById("dashboard-view")?.classList.contains("hidden");
    const persistedTab =
      state.activeTab === "chat"
        ? state.chatReturnTab || "rooms"
        : state.activeTab === "user-profile"
        ? (state.profileReturnTarget?.tab === "chat"
            ? state.chatReturnTab || "rooms"
            : state.profileReturnTarget?.tab || state.returnTab || "explore")
        : state.activeTab || "explore";
    const payload = {
      inDashboard: Boolean(isDashboardVisible),
      activeTab: persistedTab,
      returnTab: state.returnTab || "explore",
      selectedOppId: state.selectedOppId || null,
      selectedCategory: state.selectedCategory || "Semua"
    };
    localStorage.setItem(LAST_PAGE_STATE_KEY, JSON.stringify(payload));
  } catch (_err) {}
}

function getLastPageState() {
  try {
    const raw = localStorage.getItem(LAST_PAGE_STATE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (_err) {
    return null;
  }
}

let pendingJoinTarget = null; // { type: "room"|"opener", roomId, oppId, opener, onDone }
let activeInviteRoomId = null;
const expandedRequestsRoomIds = new Set();

function formatShortLeaderName(fullName) {
  const parts = String(fullName || "Ketua").trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return parts[0] || "Ketua";
  if (parts.length === 2) return `${parts[0]} ${parts[1][0].toUpperCase()}.`;
  return `${parts[0]} ${parts[1][0].toUpperCase()}. ${parts[parts.length - 1][0].toUpperCase()}.`;
}

function formatShortUniv(univ) {
  const raw = String(univ || "Kampus").trim();
  const map = {
    "universitas indonesia": "UI",
    "institut teknologi bandung": "ITB",
    "universitas gadjah mada": "UGM",
    "institut teknologi sepuluh nopember": "ITS",
    "universitas airlangga": "Unair",
    "universitas diponegoro": "Undip",
    "universitas brawijaya": "UB",
    "universitas padjadjaran": "UNPAD",
    "binus university": "Binus",
    "telkom university": "Telkom",
    "ipb university": "IPB"
  };
  const mapped = map[raw.toLowerCase()];
  if (mapped) return mapped;
  return raw.length > 20 ? `${raw.slice(0, 18)}…` : raw;
}

function resolveLeaderPhoto(email, explicitPhoto) {
  if (explicitPhoto && isSafeAvatarSrc(explicitPhoto)) return explicitPhoto;
  if (state.user && email && state.user.email.toLowerCase() === String(email).toLowerCase() && state.user.photoUrl) {
    return isSafeAvatarSrc(state.user.photoUrl) ? state.user.photoUrl : "";
  }
  if (email) {
    const cached = findCachedProfileByEmail(email);
    if (cached && cached.photoUrl && isSafeAvatarSrc(cached.photoUrl)) {
      return cached.photoUrl;
    }
  }
  return "";
}

function renderLeaderAvatarHTML(name, photoUrl, bgColor = "#0E1B48", email = "") {
  const resolved = resolveLeaderPhoto(email, photoUrl);
  const safePhoto = resolved && isSafeAvatarSrc(resolved) ? resolved : "";
  if (safePhoto) {
    return `<span class="room-leader-avatar has-photo" style="background:${escapeHTML(bgColor)}"><img src="${escapeHTML(safePhoto)}" alt="${escapeHTML(name)}" /></span>`;
  }
  return `<span class="room-leader-avatar" style="background:${escapeHTML(bgColor)}">${escapeHTML(getInitials(name))}</span>`;
}

function renderSmallAvatarHTML(name, photoUrl, { bgColor = "#0E1B48", className = "opener-avatar", email = "", style = "" } = {}) {
  const resolved = resolveLeaderPhoto(email, photoUrl);
  const safePhoto = resolved && isSafeAvatarSrc(resolved) ? resolved : "";
  const profileAttr = email ? ` data-view-user-profile="${escapeHTML(email)}" title="Lihat profil ${escapeHTML(name)}"` : ` title="${escapeHTML(name)}"`;
  const clickClass = email ? " is-profile-clickable" : "";
  const extraStyle = style ? ` ${style}` : "";
  if (safePhoto) {
    return `<span class="${className}${clickClass} has-photo" style="background:${escapeHTML(bgColor)};${extraStyle}"${profileAttr}><img src="${escapeHTML(safePhoto)}" alt="${escapeHTML(name)}" /></span>`;
  }
  return `<span class="${className}${clickClass}" style="background:${escapeHTML(bgColor)};${extraStyle}"${profileAttr}>${escapeHTML(getInitials(name || "MH"))}</span>`;
}

function renderProfileModalContent(u, { loading = false } = {}) {
  const body = document.getElementById("view-profile-body");
  const badge = document.getElementById("view-profile-badge");
  if (!body || !u) return;

  const email = String(u.email || u.friendKey || "").toLowerCase().trim();
  const name = u.name || (email ? email.split("@")[0] : "Mahasiswa");
  const univ = u.univ || "Universitas Indonesia";
  const major = u.major || "Mahasiswa";
  const batch = u.batch || "";
  const bio = typeof u.bio === "string" ? u.bio.trim() : "";
  const validAccents = ["indigo", "violet", "sky", "emerald", "rose"];
  const rawAccent = String(u.avatarAccent || "indigo").toLowerCase().trim();
  const avatarAccent = validAccents.includes(rawAccent) ? rawAccent : "indigo";
  const frameClass = u.avatarFrame === "rounded" ? "profile-avatar-rounded" : "profile-avatar-circle";
  const links = u.links && typeof u.links === "object" ? u.links : {};
  const linkedinUrl = sanitizeExternalUrl(links.linkedin || "");
  const githubUrl = sanitizeExternalUrl(links.github || "");
  const portfolioUrl = sanitizeExternalUrl(links.portfolio || "");
  const photoUrl = resolveLeaderPhoto(email, u.photoUrl || u.photo_url || "");
  const hasPhoto = isSafeAvatarSrc(photoUrl);
  const interests = Array.isArray(u.interests) ? u.interests : [];
  const skills = Array.isArray(u.skills) ? u.skills : [];
  const achievements = Array.isArray(u.achievements) ? u.achievements : [];
  const isSelf = Boolean(state.user?.email && email && state.user.email.toLowerCase().trim() === email);

  const profileCardEl = document.querySelector("#tab-user-profile .profile-card");
  if (profileCardEl) {
    validAccents.forEach((a) => profileCardEl.classList.remove(`profile-accent-${a}`));
    profileCardEl.classList.add(`profile-accent-${avatarAccent}`);
  }

  if (badge) {
    badge.textContent = u.verified ? "Terverifikasi SSO UI" : "Identitas Akademik";
  }

  let actionBarHTML = "";
  if (!isSelf && email) {
    const personObj = { email, friendKey: email, name, univ, major, photoUrl, skills, interests };
    const btnState = getFriendActionHtmlAndClass(personObj, { friendLabel: "Chat Langsung", showUnread: false });
    actionBarHTML = `
      <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-top:0.85rem;">
        <button type="button" class="btn-friend-mini ${btnState.extraClass}" id="view-profile-friend-action" ${btnState.disabledAttr}>
          ${btnState.html}
        </button>
      </div>
    `;
  }

  const linksHtml = [
    linkedinUrl ? `<a href="${escapeHTML(linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="profile-link-chip">LinkedIn</a>` : "",
    githubUrl ? `<a href="${escapeHTML(githubUrl)}" target="_blank" rel="noopener noreferrer" class="profile-link-chip">GitHub</a>` : "",
    portfolioUrl ? `<a href="${escapeHTML(portfolioUrl)}" target="_blank" rel="noopener noreferrer" class="profile-link-chip">Portfolio</a>` : ""
  ]
    .filter(Boolean)
    .join("");

  body.innerHTML = `
    <div class="profile-avatar-header" style="margin-top:0.15rem;margin-bottom:1.15rem;">
      <div class="profile-avatar-frame">
        <div class="profile-avatar-btn ${frameClass}" style="cursor:default;">
          ${
            hasPhoto
              ? `<img src="${escapeHTML(photoUrl)}" alt="Foto ${escapeHTML(name)}" class="profile-avatar-img" />`
              : `<span>${escapeHTML(getInitials(name))}</span>`
          }
        </div>
      </div>
      <div style="min-width:0;flex:1;">
        <h2 id="view-profile-title" class="section-title" style="margin-bottom:0.15rem;" data-tab-heading>${escapeHTML(name)}</h2>
        <p class="section-desc" style="margin-bottom:0.15rem;">${escapeHTML(email || "-")}</p>
        ${actionBarHTML}
      </div>
    </div>

    ${
      bio
        ? `<div class="benefits-section">
            <p class="benefits-label">Tentang</p>
            <p class="profile-bio-text">${escapeHTML(bio)}</p>
          </div>`
        : ""
    }

    <div class="benefits-section">
      <p class="benefits-label">Identitas Akademik</p>
      <p class="profile-detail-line"><strong>Universitas:</strong> ${escapeHTML(univ)}</p>
      <p class="profile-detail-line"><strong>Jurusan${batch ? " &amp; Angkatan" : ""}:</strong> ${escapeHTML(major)}${batch ? ` • Angkatan ${escapeHTML(batch)}` : ""}</p>
      ${linksHtml ? `<div class="profile-links-row" style="margin-top:0.55rem;">${linksHtml}</div>` : ""}
    </div>

    ${
      skills.length
        ? `<div class="benefits-section">
            <p class="benefits-label">Keahlian / Role Tim (${skills.length})</p>
            <div class="skills-wrap">
              ${skills.map((s) => `<span class="skill-tag">${escapeHTML(s)}</span>`).join("")}
            </div>
          </div>`
        : ""
    }

    ${
      interests.length
        ? `<div class="benefits-section">
            <p class="benefits-label">Minat &amp; Ketertarikan (${interests.length})</p>
            <div class="skills-wrap">
              ${interests.map((it) => `<span class="skill-tag">${escapeHTML(it)}</span>`).join("")}
            </div>
          </div>`
        : ""
    }

    <div class="benefits-section">
      <p class="benefits-label">Pencapaian &amp; Achievement (${achievements.length})</p>
      ${
        achievements.length
          ? `<div class="ach-list" style="max-height:240px;">
              ${achievements
                .map((ach) => {
                  const title = typeof ach === "string" ? ach : ach?.title || "Pencapaian";
                  const meta = typeof ach === "object" && ach?.meta ? ach.meta : "";
                  const certSrc = typeof ach === "object" ? ach?.certData || ach?.certUrl || "" : "";
                  const hasCert = isSafeCertSrc(certSrc);
                  return `
                    <div class="ach-item">
                      <div class="ach-item-main">
                        <p class="ach-title">${escapeHTML(title)}</p>
                        ${meta ? `<p class="ach-meta">${escapeHTML(meta)}</p>` : ""}
                      </div>
                      ${
                        hasCert
                          ? `<button type="button" class="btn-inline-add" data-view-profile-cert="${escapeHTML(certSrc)}" data-cert-title="${escapeHTML(title)}" data-cert-meta="${escapeHTML(meta)}">Lihat Sertifikat</button>`
                          : ""
                      }
                    </div>
                  `;
                })
                .join("")}
            </div>`
          : `<p class="empty-state-text" style="padding:0.25rem 0;">${loading ? "Memuat profil lengkap..." : "Belum ada pencapaian yang ditambahkan."}</p>`
      }
    </div>
  `;

  body.querySelector("#view-profile-friend-action")?.addEventListener("click", async () => {
    const personObj = { email, friendKey: email, name, univ, major, photoUrl, skills, interests };
    const rel = getFriendRelationship(personObj);
    if (rel.status === "accepted") {
      openFriendChatModal(rel.friend || personObj);
      return;
    }
    await handleFriendActionClick(personObj);
    renderProfileModalContent(u, { loading: false });
  });

  body.querySelectorAll("[data-view-profile-cert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCertPreview({
        title: btn.dataset.certTitle || "Sertifikat Achievement",
        meta: btn.dataset.certMeta || "",
        certData: btn.dataset.viewProfileCert
      });
    });
  });
}

async function openUserProfileModal(email, fallbackData = null, opts = {}) {
  const targetEmail = String(email || "").toLowerCase().trim();
  if (!targetEmail) return;

  if (state.activeTab !== "user-profile") {
    state.profileReturnTarget = {
      tab: state.activeTab || state.returnTab || "explore",
      activeChat: state.activeTab === "chat" ? state.activeChat : null
    };
  }

  ["modal-room-detail", "modal-friends", "modal-invite-friends"].forEach((mid) => {
    const mEl = document.getElementById(mid);
    if (mEl && !mEl.classList.contains("hidden")) closeModal(mid);
  });

  const cached = findCachedProfileByEmail(targetEmail);
  const initialUser = {
    email: targetEmail,
    name: fallbackData?.name || cached?.name || targetEmail.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    univ: fallbackData?.univ || cached?.univ || "Universitas Indonesia",
    major: fallbackData?.major || cached?.major || "Mahasiswa",
    batch: fallbackData?.batch || cached?.batch || "",
    bio: fallbackData?.bio || cached?.bio || "",
    links: fallbackData?.links || cached?.links || {},
    avatarAccent: fallbackData?.avatarAccent || cached?.avatarAccent || "indigo",
    avatarFrame: fallbackData?.avatarFrame || cached?.avatarFrame || "circle",
    photoUrl: resolveLeaderPhoto(targetEmail, fallbackData?.photoUrl || fallbackData?.photo_url || cached?.photoUrl || ""),
    skills: fallbackData?.skills || cached?.skills || [],
    interests: fallbackData?.interests || cached?.interests || [],
    achievements: fallbackData?.achievements || cached?.achievements || [],
    verified: Boolean(fallbackData?.verified ?? cached?.verified)
  };

  const fetchAndShowProfile = async () => {
    renderProfileModalContent(initialUser, { loading: true });
    switchTab("user-profile", false);
    try {
      const res = await fetch(`/api/users/profile?email=${encodeURIComponent(targetEmail)}`, {
        credentials: "same-origin"
      });
      if (!res.ok) {
        renderProfileModalContent(initialUser, { loading: false });
        return;
      }
      const data = await res.json();
      if (data && data.ok && data.user) {
        renderProfileModalContent(data.user, { loading: false });
      } else {
        renderProfileModalContent(initialUser, { loading: false });
      }
    } catch (_err) {
      renderProfileModalContent(initialUser, { loading: false });
    }
  };

  if (opts.withLoader === false) {
    await fetchAndShowProfile();
    return;
  }

  triggerPandaTransition("user-profile", `Membuka Profil ${initialUser.name}`, fetchAndShowProfile, {
    subtitle: `Lagi ngebuka kartu portofolio & rekam kolaborasi ${initialUser.name}...`
  });
}

function leaveChatPage() {
  state.activeChat = null;
  setChatComposerError("");
  const target = state.chatReturnTab || "rooms";
  if (target === "opp-detail" && state.selectedOppId) {
    const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
    if (opp) {
      openOpportunityDetailPage(opp, { withLoader: true, scrollToRooms: true });
      return;
    }
  }
  switchTab(target === "chat" || target === "user-profile" ? "rooms" : target, true);
}

function leaveUserProfilePage() {
  const target = state.profileReturnTarget;
  state.profileReturnTarget = null;
  if (target?.tab === "chat" && target.activeChat) {
    const returnChat = target.activeChat;
    const enterChatBack = () => {
      state.activeChat = returnChat;
      if (returnChat.type === "room") {
        const room = state.rooms.find((r) => r.id === returnChat.targetId) || null;
        syncRoomChatLockUI(room);
      } else {
        syncRoomChatLockUI(null);
      }
      switchTab("chat", false);
      renderActiveChatMessages();
    };
    triggerPandaTransition("chat", `Kembali ke ${returnChat.title || "Chatroom"}`, enterChatBack, {
      subtitle: "Pasang headset! Lagi balik ke ruang percakapan tim..."
    });
    return;
  }
  if (target?.tab === "opp-detail" && state.selectedOppId) {
    const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
    if (opp) {
      openOpportunityDetailPage(opp, { withLoader: true });
      return;
    }
  }
  const fallbackTab =
    target?.tab && target.tab !== "chat" && target.tab !== "user-profile"
      ? target.tab
      : state.returnTab || "explore";
  switchTab(fallbackTab, true);
}

// =====================================================================
// 1. GENERATE PIXEL STARS
// =====================================================================
function initPixelStars() {
  const container = document.getElementById("starfield-layer");
  if (!container) return;
  const starCount = 68;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    const isCross = i % 9 === 0;
    const size = isCross ? 3 : (i % 3 === 0 ? 3 : 2);
    star.className = isCross ? "pixel-star cross" : "pixel-star";
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${(i * 37 + 11) % 99}%`;
    star.style.top = `${(i * 53 + 7) % 98}%`;
    star.style.setProperty("--dur", `${2.2 + (i % 5) * 0.65}s`);
    star.style.setProperty("--delay", `${(i % 7) * 0.35}s`);
    container.appendChild(star);
  }
}

// =====================================================================
// 2. MULTI-MODE PIXEL PANDA LOADING TRANSITION
// =====================================================================
function triggerPandaTransition(modeOrLabel, labelOrCb, maybeCb, maybeOpts) {
  let mode = "explore";
  let labelText = modeOrLabel;
  let callback = labelOrCb;
  let options = maybeOpts || {};

  if (typeof maybeCb === "function" || (typeof labelOrCb === "string" && !maybeCb)) {
    mode = modeOrLabel || "explore";
    labelText = labelOrCb;
    callback = maybeCb;
  }

  // Pastikan elemen panda loader selalu ter-reset & tampil
  const loader = document.getElementById("panda-loader");
  const label = document.getElementById("panda-loader-label");
  const subLabel = document.getElementById("panda-loader-sub");

  if (window.SinfoMotion && typeof window.SinfoMotion.playPandaTransition === "function") {
    try {
      window.SinfoMotion.playPandaTransition(mode, labelText, callback, options);
      return;
    } catch (err) {
      console.warn("Fallback panda loader:", err);
    }
  }

  if (label) label.textContent = labelText || "Memuat ruang...";
  if (subLabel) {
    subLabel.textContent = options.subtitle || "Panda lagi menyiapkan halaman untukmu...";
  }
  const loaderCard = document.getElementById("panda-loader-card");
  if (loaderCard) {
    loaderCard.className = `panda-loader-card mode-${mode}`;
  }
  if (loader) {
    loader.classList.remove("hidden");
    loader.classList.add("panda-css-animate");
    loader.style.setProperty("--panda-hold", "1.2s");
    loader.style.display = "flex";
    loader.style.opacity = "1";
    loader.style.visibility = "visible";
  }

  setTimeout(() => {
    if (typeof callback === "function") callback();
    if (loader && !options.keepOpen) {
      loader.classList.remove("panda-css-animate");
      loader.classList.add("hidden");
      loader.style.display = "";
    }
  }, 1200);
}

// =====================================================================
// 3. TOAST & MODAL HELPERS
// =====================================================================
let toastTimer = null;
function showToast(msg) {
  const box = document.getElementById("toast-box");
  box.textContent = msg;
  box.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    box.classList.add("hidden");
  }, 3200);
}

function syncModalScrollLock() {
  const openModals = Array.from(document.querySelectorAll(".modal-backdrop")).filter(
    (m) => !m.classList.contains("hidden")
  );
  const hasOpenModal = openModals.length > 0;
  document.body.classList.toggle("modal-scroll-locked", hasOpenModal);
  if (window.SinfoMotion && typeof window.SinfoMotion.setSmoothScrollPaused === "function") {
    window.SinfoMotion.setSmoothScrollPaused(hasOpenModal);
  }
}

function closeAllPagePopups() {
  state.activeChat = null;
  state.profileReturnTarget = null;
  setChatComposerError("");
}

function openModal(id) {
  hideRoomHoverPopoutImmediate();
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("hidden");
  syncModalScrollLock();
  if (id === "modal-google-login") {
    showAuthError("");
  }
}

let pendingSmartMatchWarningResolve = null;

function settleSmartMatchWarning(result) {
  const resolver = pendingSmartMatchWarningResolve;
  pendingSmartMatchWarningResolve = null;
  if (typeof resolver === "function") {
    resolver(Boolean(result));
  }
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("hidden");
  if (id === "modal-smartmatch-warning") {
    settleSmartMatchWarning(false);
  }
  syncModalScrollLock();
}

function requireAuth(reasonMessage, afterLoginCallback) {
  if (state.user) {
    afterLoginCallback();
    return;
  }
  state.pendingPostLoginAction = afterLoginCallback;
  const reasonEl = document.getElementById("login-modal-reason");
  if (reasonEl) {
    reasonEl.textContent = reasonMessage || "Masuk dengan akun SSO UI untuk melanjutkan aksi ini.";
  }
  openModal("modal-google-login");
}

// =====================================================================
// 4. VIEW & AUTH UI SYNC
// =====================================================================
function enterDashboard(categoryFilter = "Semua", targetTab = "explore") {
  state.selectedCategory = categoryFilter;
  state.activeTab = targetTab;

  document.getElementById("hero-view").classList.add("hidden");
  document.getElementById("dashboard-view").classList.remove("hidden");
  document.body.classList.add("dashboard-active");
  if (window.SinfoMotion) window.SinfoMotion.scrollToTopImmediate();
  syncNavbarAuthUI();
  syncFilterChips();
  switchTab(targetTab, false);
  saveLastPageState();
}

function isSafeAvatarSrc(src) {
  if (!src || typeof src !== "string") return false;
  const trimmed = src.trim();
  return (
    trimmed.startsWith("data:image/") ||
    trimmed.startsWith("/media/") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://")
  );
}

function compressAvatarFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      return reject(new Error("Pilih file gambar (PNG, JPG, atau WebP)."));
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const targetSize = 320;
        const side = Math.min(img.width, img.height);
        const sx = Math.round((img.width - side) / 2);
        const sy = Math.round((img.height - side) / 2);
        const canvas = document.createElement("canvas");
        canvas.width = targetSize;
        canvas.height = targetSize;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, targetSize, targetSize);
        ctx.drawImage(img, sx, sy, side, side, 0, 0, targetSize, targetSize);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = () => reject(new Error("Gagal memproses foto profil."));
      img.src = String(reader.result || "");
    };
    reader.onerror = () => reject(new Error("Gagal membaca file foto."));
    reader.readAsDataURL(file);
  });
}

function renderAvatarButtonContent(btn, initialsSpan, photoUrl, initials, altName) {
  if (!btn) return;
  let img = btn.querySelector("img.profile-avatar-img");
  if (isSafeAvatarSrc(photoUrl)) {
    if (initialsSpan) initialsSpan.classList.add("hidden");
    if (!img) {
      img = document.createElement("img");
      img.className = "profile-avatar-img";
      btn.appendChild(img);
    }
    img.src = photoUrl;
    img.alt = `Foto ${altName || "Profil"}`;
  } else {
    if (img) img.remove();
    if (initialsSpan) {
      initialsSpan.classList.remove("hidden");
      initialsSpan.textContent = initials;
    }
  }
}

function syncNavbarAuthUI() {
  const loginBtn = document.getElementById("btn-nav-login");
  const profileBtn = document.getElementById("btn-profile-icon");
  const guestBanner = document.getElementById("guest-mode-banner");
  const initialsSpan = document.getElementById("nav-avatar-initials");
  const dashAddAchBtn = document.getElementById("dash-btn-add-ach");
  const notifBellWrap = document.getElementById("notif-bell-wrap");

  const heroAddAchBtn = document.getElementById("hero-btn-add-ach");
  const heroProfileBtn = document.getElementById("hero-profile-btn");
  const heroInitialsSpan = document.getElementById("hero-avatar-initials");
  const heroLoginBtn = document.getElementById("hero-google-btn");
  const heroExploreLabel = document.querySelector("#hero-explore-btn span");

  const heroMobileAddAch = document.getElementById("hero-mobile-add-ach");
  const dashMobileAuth = document.getElementById("dash-mobile-auth-actions");

  if (state.user) {
    const initials = getInitials(state.user.name);
    const photoUrl = state.user.photoUrl || "";
    if (loginBtn) loginBtn.classList.add("hidden");
    if (heroLoginBtn) heroLoginBtn.classList.add("hidden");
    if (heroExploreLabel) heroExploreLabel.textContent = "Explore";
    if (profileBtn) profileBtn.classList.remove("hidden");
    if (guestBanner) guestBanner.classList.add("hidden");
    renderAvatarButtonContent(profileBtn, initialsSpan, photoUrl, initials, state.user.name);
    if (dashAddAchBtn) dashAddAchBtn.classList.remove("hidden");
    if (notifBellWrap) notifBellWrap.classList.remove("hidden");
    if (heroAddAchBtn) heroAddAchBtn.classList.remove("hidden");
    if (heroProfileBtn) heroProfileBtn.classList.remove("hidden");
    renderAvatarButtonContent(heroProfileBtn, heroInitialsSpan, photoUrl, initials, state.user.name);
    if (heroMobileAddAch) heroMobileAddAch.classList.remove("hidden");
    if (dashMobileAuth) dashMobileAuth.classList.remove("hidden");
  } else {
    if (loginBtn) loginBtn.classList.remove("hidden");
    if (heroLoginBtn) heroLoginBtn.classList.remove("hidden");
    if (heroExploreLabel) heroExploreLabel.textContent = "Explore";
    if (profileBtn) profileBtn.classList.add("hidden");
    if (guestBanner) guestBanner.classList.remove("hidden");
    if (dashAddAchBtn) dashAddAchBtn.classList.add("hidden");
    if (notifBellWrap) notifBellWrap.classList.add("hidden");
    if (heroAddAchBtn) heroAddAchBtn.classList.add("hidden");
    if (heroProfileBtn) heroProfileBtn.classList.add("hidden");
    if (heroMobileAddAch) heroMobileAddAch.classList.add("hidden");
    if (dashMobileAuth) dashMobileAuth.classList.add("hidden");
  }
  const savedCount = getSavedCount();
  const countPill = document.getElementById("saved-count-pill");
  if (countPill) countPill.textContent = savedCount;
  const mobileCountPill = document.getElementById("mobile-saved-count-pill");
  if (mobileCountPill) mobileCountPill.textContent = savedCount;

  const navFriendsPill = document.getElementById("nav-friends-count-pill");
  if (navFriendsPill) navFriendsPill.textContent = state.friends.length;
  const mobileFriendsPill = document.getElementById("mobile-friends-count-pill");
  if (mobileFriendsPill) mobileFriendsPill.textContent = state.friends.length;
  const friendsModalTabCount = document.getElementById("my-friends-tab-count");
  if (friendsModalTabCount) friendsModalTabCount.textContent = state.friends.length;

  renderNotificationsUI();
}

function closeMobileDrawers() {
  [
    ["hero-mobile-drawer", "hero-mobile-menu-btn"],
    ["dash-mobile-drawer", "dash-mobile-menu-btn"],
    ["mobile-nav-drawer", "mobile-menu-toggle"]
  ].forEach(([drawerId, btnId]) => {
    const drawer = document.getElementById(drawerId);
    const btn = document.getElementById(btnId);
    if (drawer) drawer.classList.add("hidden");
    if (btn) btn.setAttribute("aria-expanded", "false");
  });
}

function switchTab(tabName, withLoader = true) {
  hideRoomHoverPopoutImmediate();
  const prevTab = state.activeTab;
  state.activeTab = tabName;
  saveLastPageState();

  const executeSwitch = () => {
    if (tabName !== "opp-detail" && window.SinfoMotion && typeof window.SinfoMotion.destroyOppOtherPinnedScroll === "function") {
      window.SinfoMotion.destroyOppOtherPinnedScroll();
    }
    if (tabName !== "chat" && tabName !== "user-profile") {
      state.activeChat = null;
      state.profileReturnTarget = null;
      setChatComposerError("");
    }
    if (tabName === "profile" && prevTab !== "profile" && prevTab !== "opp-detail") {
      state.returnTab = ["explore", "rooms", "friends", "match", "save", "calendar"].includes(prevTab)
        ? prevTab
        : "explore";
    }
    state.activeTab = tabName;
    saveLastPageState();
    closeMobileDrawers();
    closeNotificationsPopover();

    let navMatchTab = tabName;
    if (tabName === "opp-detail") {
      navMatchTab = state.returnTab || "explore";
    } else if (tabName === "chat") {
      navMatchTab =
        state.activeChat?.type === "room"
          ? "rooms"
          : state.activeChat?.type === "dm"
          ? "friends"
          : state.chatReturnTab || "rooms";
    } else if (tabName === "user-profile") {
      const parentTab = state.profileReturnTarget?.tab;
      if (parentTab === "chat") {
        navMatchTab = state.activeChat?.type === "room" ? "rooms" : "friends";
      } else if (parentTab && parentTab !== "user-profile" && parentTab !== "opp-detail") {
        navMatchTab = parentTab;
      } else {
        navMatchTab = state.returnTab || "explore";
      }
    }

    document.querySelectorAll(".tab-section").forEach((sec) => {
      sec.classList.add("hidden");
    });

    const targetSection = document.getElementById(`tab-${tabName}`);
    if (targetSection) {
      targetSection.classList.remove("hidden");
    }

    document.querySelectorAll(".dash-nav-btn[data-tab], .mobile-drawer-link[data-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === navMatchTab);
    });

    const mobilePill = document.getElementById("mobile-active-tab-pill");
    const tabLabels = {
      explore: "Explore",
      rooms: "Team Rooms",
      friends: "Teman",
      match: "Smart Match",
      save: "Save",
      calendar: "Kalender",
      profile: "Profil"
    };
    if (mobilePill && tabLabels[navMatchTab]) {
      mobilePill.textContent = tabLabels[navMatchTab];
    }

    document.querySelector(".dashboard-container")?.classList.toggle("opp-detail-active", tabName === "opp-detail");

    const activeSec = document.getElementById(`tab-${tabName}`);
    if (activeSec && window.SinfoMotion && typeof window.SinfoMotion.revealWordsNow === "function") {
      const heading = activeSec.querySelector("[data-tab-heading]");
      if (heading) window.SinfoMotion.revealWordsNow(heading);
    }

    if (tabName === "explore" && typeof renderOpportunities === "function") renderOpportunities();
    if (tabName === "rooms") {
      if (typeof loadInvitesFromApi === "function") loadInvitesFromApi();
      if (typeof loadLeaderRoomRequestsFromApi === "function") loadLeaderRoomRequestsFromApi();
      if (typeof renderRooms === "function") renderRooms();
      if (typeof bootstrapFromServer === "function") {
        bootstrapFromServer().then(() => {
          if (state.activeTab === "rooms" && typeof renderRooms === "function") {
            renderRooms({ animate: false });
          }
        });
      }
    }
    if (tabName === "friends") {
      if (typeof loadFriendsFromApi === "function") loadFriendsFromApi();
      if (typeof loadDiscoverableUsersFromApi === "function") {
        loadDiscoverableUsersFromApi(document.getElementById("friends-page-find-search")?.value || "");
      }
      if (typeof renderFriendsPage === "function") renderFriendsPage();
      if (typeof renderIncomingFriendRequests === "function") renderIncomingFriendRequests();
    }
    if (tabName === "match") {
      if (typeof loadSmartMatchFromApi === "function") loadSmartMatchFromApi();
      if (typeof renderSmartMatch === "function") renderSmartMatch();
    }
    if (tabName === "save" && typeof renderSaved === "function") renderSaved();
    if (tabName === "calendar" && typeof renderCalendar === "function") renderCalendar();
    if (tabName === "profile" && typeof renderProfile === "function") renderProfile();
    if (tabName === "chat" && typeof renderActiveChatMessages === "function") renderActiveChatMessages();

    if (tabName !== "opp-detail" && window.SinfoMotion) {
      if (typeof window.SinfoMotion.destroyOppOtherPinnedScroll === "function") {
        window.SinfoMotion.destroyOppOtherPinnedScroll();
      }
      if (typeof window.SinfoMotion.scrollToTopImmediate === "function") {
        window.SinfoMotion.scrollToTopImmediate();
      }
      if (typeof window.SinfoMotion.refreshScrollTrigger === "function") {
        requestAnimationFrame(() => window.SinfoMotion.refreshScrollTrigger());
      }
    }
  };

  if (withLoader) {
    const tabMeta = {
      explore: ["Nyam nyam... Membuka Explore", "Lagi makan sate sambil menyiapkan info terbaru..."],
      rooms: ["Tok tok... Masuk ke Team Rooms", "Menyiapkan daftar Team Room & kolaborasi tim..."],
      friends: ["Hai teman! Membuka Jaringan", "Menyiapkan daftar teman dan rekan mahasiswa..."],
      match: ["Memindai radar... Smart Match", "Mencocokkan keahlian dan minat tim terbaik untukmu..."],
      save: ["Menjaga tenggat... Membuka Save", "Mengumpulkan daftar info tersimpan & hitung mundur..."],
      calendar: ["Membuka Kalender Tenggat", "Menyusun jadwal tenggat lomba, workshop, dan event..."],
      profile: ["Cek kartu... Membuka Profil", "Menyiapkan profil akademik dan portofoliomu..."]
    };
    const [title, subtitle] = tabMeta[tabName] || ["Memuat ruang...", "Panda lagi menyiapkan halaman untukmu..."];
    triggerPandaTransition(tabName, title, executeSwitch, { subtitle });
  } else {
    executeSwitch();
  }
}

function syncFilterChips() {
  document.querySelectorAll(".filter-chip[data-cat]").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.cat === state.selectedCategory);
  });
}

// =====================================================================
// 5. LIVE DEADLINE FORMATTER
// =====================================================================
function formatCountdown(deadlineMs) {
  const diff = deadlineMs - Date.now();
  if (diff <= 0) return "Pendaftaran Ditutup";
  const days = Math.floor(diff / DAY_MS);
  const hours = Math.floor((diff % DAY_MS) / HOUR_MS);
  const mins = Math.floor((diff % HOUR_MS) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return `${days}h ${String(hours).padStart(2, "0")}j ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}d`;
}

setInterval(() => {
  document.querySelectorAll("[data-deadline]").forEach((el) => {
    const dl = Number(el.dataset.deadline);
    el.textContent = formatCountdown(dl);
  });
}, 1000);

// =====================================================================
// 6. RENDER CARDS (EXPLORE & SAVE)
// =====================================================================
function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");
}

function getCategoryClass(category) {
  if (category === "Lomba & Kompetisi") return "cat-lomba";
  if (category === "Workshop & Seminar") return "cat-workshop";
  return "cat-events";
}

function createOpportunityCardHTML(opp) {
  const isSaved = Boolean(state.user && state.savedIds.has(String(opp.id)));
  const regUrl = sanitizeExternalUrl(opp.registrationUrl);
  const competitive = isCompetitiveOpportunity(opp);
  const interestedCount = Number(opp.interestedCount || 0);
  const palette = ["#0E1B48", "#27425D", "#7A426E", "#3B5A7A", "#5B4468"];

  let bottomInfoRowHTML = "";
  if (competitive) {
    const { activeRooms, extraOpeners } = getRoomEntriesForOpp(opp);
    const openers = [
      ...activeRooms.map((r, idx) => ({
        name: r.leaderName || "Ketua Tim",
        email: r.leaderEmail || "",
        univ: r.leaderUniv || "Universitas Indonesia",
        initials: getInitials(r.leaderName || "KT"),
        photoUrl: resolveLeaderPhoto(r.leaderEmail, r.leaderPhotoUrl),
        color: palette[idx % palette.length]
      })),
      ...extraOpeners
    ];
    const visibleOpeners = openers.slice(0, 3);
    const extraCount = Math.max(0, openers.length - 3);
    const openerLabel =
      openers.length === 0
        ? "Belum ada pembuka room"
        : extraCount > 0
        ? `+${extraCount} membuka room`
        : `${openers.length} membuka room`;

    bottomInfoRowHTML = `
        <!-- PROFIL PEMBUKA ROOM TEPAT DI BAWAH APA YANG DIDAPAT -->
        <div class="room-openers-row" data-room-hover-opp="${escapeHTML(opp.id)}">
          <div class="avatar-stack-wrap" data-view-openers="${escapeHTML(opp.id)}" title="Lihat daftar pembuka room">
            <div class="avatar-stack">
              ${visibleOpeners
                .map((op) =>
                  renderSmallAvatarHTML(
                    op.name,
                    resolveLeaderPhoto(op.email, op.photoUrl || op.photo_url || ""),
                    {
                      bgColor: op.color || "#0E1B48",
                      className: "opener-avatar",
                      email: op.email || ""
                    }
                  )
                )
                .join("")}
            </div>
            <span class="opener-text">${escapeHTML(openerLabel)}</span>
          </div>
          <button type="button" class="btn-open-room-mini" data-create-room-for="${escapeHTML(opp.id)}">+ Buka Room</button>
        </div>
    `;
  } else {
    const interestLabel =
      interestedCount === 0
        ? "Belum ada yang tertarik"
        : `${interestedCount} orang tertarik`;
    bottomInfoRowHTML = `
        <!-- INDIKATOR MINAT UNTUK WORKSHOP / SEMINAR / EVENTS (TERINTEGRASI DENGAN SAVE) -->
        <div class="room-openers-row">
          <span class="opener-text">${escapeHTML(interestLabel)}</span>
        </div>
    `;
  }

  return `
    <article class="opp-card motion-card" data-opp-card="${escapeHTML(opp.id)}">
      <div>
        <div class="card-meta-line">
          <span class="cat-kicker ${getCategoryClass(opp.category)}">${escapeHTML(opp.category)}</span>
          <span class="meta-sep" aria-hidden="true">·</span>
          <span class="format-text">${escapeHTML(opp.format)}</span>
        </div>

        <h3 class="opp-title">${escapeHTML(opp.title)}</h3>
        <p class="opp-organizer">Penyelenggara: ${escapeHTML(opp.organizer)}</p>
        ${opp.description ? `<p class="opp-card-desc">${escapeHTML(opp.description)}</p>` : ""}

        <!-- APA YANG DIDAPAT -->
        <div class="benefits-section">
          <p class="benefits-label">Apa yang didapat</p>
          <ul class="benefits-list">
            ${opp.benefits.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}
          </ul>
          <span class="opp-card-detail-cue">${competitive ? "Klik kartu untuk info &amp; Request to Join" : "Klik kartu untuk lihat detail kegiatan"}</span>
        </div>

        ${bottomInfoRowHTML}
      </div>

      <!-- LIVE DEADLINE COUNTER DI SAMPING TOMBOL DAFTAR & SAVE -->
      <div class="card-bottom-bar">
        <div class="deadline-counter-box">
          <span class="deadline-caption">Tenggat: ${escapeHTML(formatShortDeadlineDate(opp.deadline) || "-")}</span>
          <span class="deadline-timer" data-deadline="${opp.deadline}">${formatCountdown(opp.deadline)}</span>
        </div>

        <div class="card-bottom-actions">
          ${
            regUrl
              ? `<a href="${escapeHTML(regUrl)}" target="_blank" rel="noopener noreferrer" class="btn-register-card">Daftar</a>`
              : ""
          }
          <button type="button" class="btn-save-card ${isSaved ? "saved" : ""}" data-toggle-save="${escapeHTML(opp.id)}">
            <span>${isSaved ? "Tersimpan" : "Save"}</span>
          </button>
        </div>
      </div>
      ${
        canManageOpp(opp)
          ? `<div style="display:flex;gap:0.5rem;justify-content:flex-end;flex-wrap:wrap;">
               <button type="button" class="btn-inline-add" data-edit-deadline="${escapeHTML(opp.id)}">Atur Tenggat</button>
               <button type="button" class="btn-inline-add" data-edit-opp="${escapeHTML(opp.id)}">Edit</button>
               <button type="button" class="profile-photo-remove-btn" data-delete-opp="${escapeHTML(opp.id)}">Hapus</button>
             </div>`
          : ""
      }
    </article>
  `;
}

function renderOpportunities() {
  const grid = document.getElementById("opportunities-grid");
  const q = state.searchQuery.toLowerCase().trim();
  const filtered = state.opportunities.filter((opp) => {
    const matchCat = state.selectedCategory === "Semua" || opp.category === state.selectedCategory;
    const oppMode = opp.attendanceMode || inferAttendanceMode("", opp.format);
    const oppFee = opp.feeType || inferFeeType("", opp.format);
    const matchMode = !state.selectedMode || state.selectedMode === "all" || oppMode === state.selectedMode;
    const matchFee = !state.selectedFee || state.selectedFee === "all" || oppFee === state.selectedFee;
    const matchQ =
      !q ||
      opp.title.toLowerCase().includes(q) ||
      opp.organizer.toLowerCase().includes(q) ||
      opp.category.toLowerCase().includes(q) ||
      (opp.description || "").toLowerCase().includes(q);
    return matchCat && matchMode && matchFee && matchQ;
  });

  if (state.selectedSort === "popular") {
    filtered.sort(
      (a, b) =>
        (Number(b.viewsCount || 0) - Number(a.viewsCount || 0)) ||
        (Number(b.interestedCount || 0) - Number(a.interestedCount || 0)) ||
        (Number(b.createdAtMs || 0) - Number(a.createdAtMs || 0))
    );
  } else if (state.selectedSort === "deadline") {
    filtered.sort((a, b) => (Number(a.deadline || Infinity) - Number(b.deadline || Infinity)));
  } else {
    filtered.sort((a, b) => (Number(b.createdAtMs || 0) - Number(a.createdAtMs || 0)));
  }

  if (filtered.length === 0) {
    const isUnfilteredEmptyDb =
      state.opportunitiesLoadedFromApi &&
      state.opportunities.length === 0 &&
      !q &&
      state.selectedCategory === "Semua" &&
      (!state.selectedMode || state.selectedMode === "all") &&
      (!state.selectedFee || state.selectedFee === "all");
    grid.innerHTML = `
      <div class="empty-state-clean">
        <p>${
          isUnfilteredEmptyDb
            ? "Belum ada informasi kegiatan yang dipublikasikan. Klik tombol <strong>+ Posting Info</strong> untuk membagikan lomba, workshop, atau event pertama!"
            : "Tidak ada kegiatan yang cocok dengan filter pencarianmu."
        }</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(createOpportunityCardHTML).join("");
  bindCardEvents(grid);
  if (window.SinfoMotion) window.SinfoMotion.animateCards(grid, ".motion-card", true);
}

function formatShortDeadlineDate(ms) {
  if (!ms || Number.isNaN(Number(ms))) return "";
  try {
    return new Date(Number(ms)).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  } catch (_err) {
    return "";
  }
}

function renderSaved() {
  const grid = document.getElementById("saved-grid");
  if (!grid) return;
  if (!state.user) {
    grid.innerHTML = `
      <div class="empty-state-clean">
        <p>Masuk dengan akunmu terlebih dahulu untuk menyimpan dan melihat daftar informasi kegiatan yang tersimpan.</p>
      </div>
    `;
    return;
  }
  const savedItems = getSavedOpportunities();
  if (savedItems.length === 0) {
    grid.innerHTML = `
      <div class="empty-state-clean">
        <p>Belum ada informasi yang disimpan pada akunmu. Klik tombol <strong>Save</strong> pada kartu di menu Explore.</p>
      </div>
    `;
    return;
  }
  grid.innerHTML = savedItems.map(createOpportunityCardHTML).join("");
  bindCardEvents(grid);
  if (window.SinfoMotion) window.SinfoMotion.animateCards(grid, ".motion-card", true);
}

function renderCalendar() {
  const monthTitleEl = document.getElementById("cal-month-title");
  const daysGridEl = document.getElementById("cal-days-grid");
  const selectedTitleEl = document.getElementById("cal-selected-date-title");
  const agendaListEl = document.getElementById("cal-agenda-list");
  if (!monthTitleEl || !daysGridEl || !agendaListEl) return;

  document.querySelectorAll("[data-cal-scope]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.calScope === (state.calendarScope || "all"));
  });

  const pool = state.allOpportunities.length ? state.allOpportunities : state.opportunities;
  const scopedOpps = pool.filter((opp) => {
    if (!opp || !opp.deadline) return false;
    if (state.calendarScope === "saved") return Boolean(state.user && state.savedIds.has(String(opp.id)));
    if (state.calendarScope === "mine") return canManageOpp(opp);
    return true;
  });

  const byDateMap = new Map();
  scopedOpps.forEach((opp) => {
    const ymd = toLocalYmd(Number(opp.deadline));
    if (!ymd) return;
    if (!byDateMap.has(ymd)) byDateMap.set(ymd, []);
    byDateMap.get(ymd).push(opp);
  });

  const year = state.calendarYear;
  const month = state.calendarMonth;
  const monthStart = new Date(year, month, 1);
  monthTitleEl.textContent = monthStart.toLocaleDateString("id-ID", { month: "long", year: "numeric" });

  const startWeekday = monthStart.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayYmd = toLocalYmd(new Date());
  const selectedYmd = state.calendarSelectedYmd || todayYmd;

  const dayCells = [];
  for (let i = 0; i < startWeekday; i++) {
    dayCells.push(`<div class="cal-cell is-empty" aria-hidden="true"></div>`);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const ymd = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const items = byDateMap.get(ymd) || [];
    const isToday = ymd === todayYmd;
    const isSelected = ymd === selectedYmd;
    const dotsHTML = items
      .slice(0, 3)
      .map((item) => `<span class="cal-dot ${getCategoryClass(item.category)}" title="${escapeHTML(item.title)}"></span>`)
      .join("");
    const extraBadge = items.length > 3 ? `<span class="cal-dot-more">+${items.length - 3}</span>` : "";

    dayCells.push(`
      <button type="button" class="cal-cell ${isToday ? "is-today" : ""} ${isSelected ? "is-selected" : ""} ${
        items.length ? "has-deadlines" : ""
      }" data-cal-day="${ymd}" aria-label="${day} ${monthTitleEl.textContent}${items.length ? `, ${items.length} tenggat` : ""}">
        <span class="cal-day-num">${day}</span>
        ${items.length ? `<span class="cal-dots-row">${dotsHTML}${extraBadge}</span>` : ""}
      </button>
    `);
  }

  daysGridEl.innerHTML = dayCells.join("");

  daysGridEl.querySelectorAll("[data-cal-day]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.calendarSelectedYmd = btn.dataset.calDay;
      renderCalendar();
    });
  });

  if (selectedTitleEl) {
    const parsedSel = new Date(`${selectedYmd}T12:00:00`);
    selectedTitleEl.textContent = Number.isNaN(parsedSel.getTime())
      ? selectedYmd
      : parsedSel.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }

  const postBtn = document.getElementById("cal-post-on-date-btn");
  if (postBtn) {
    const isPastDate = selectedYmd < todayYmd;
    postBtn.disabled = isPastDate;
    postBtn.title = isPastDate ? "Pilih tanggal hari ini atau mendatang untuk posting info baru" : "Posting kegiatan baru dengan tenggat di tanggal ini";
  }

  const selectedItems = (byDateMap.get(selectedYmd) || []).slice().sort((a, b) => Number(a.deadline) - Number(b.deadline));
  const monthPrefix = `${year}-${String(month + 1).padStart(2, "0")}-`;
  const monthUpcoming = scopedOpps
    .filter((opp) => toLocalYmd(Number(opp.deadline)).startsWith(monthPrefix) && toLocalYmd(Number(opp.deadline)) !== selectedYmd)
    .sort((a, b) => Number(a.deadline) - Number(b.deadline));

  const renderAgendaItem = (opp) => {
    const isSaved = Boolean(state.user && state.savedIds.has(String(opp.id)));
    const canManage = canManageOpp(opp);
    const timeStr = toLocalHm(Number(opp.deadline));
    const dateStr = formatShortDeadlineDate(opp.deadline);
    return `
      <div class="cal-agenda-item" data-cal-opp-id="${escapeHTML(opp.id)}">
        <div class="cal-agenda-item-top">
          <span class="cat-kicker ${getCategoryClass(opp.category)}">${escapeHTML(opp.category)}</span>
          <span class="cal-agenda-time">${escapeHTML(dateStr)} · ${escapeHTML(timeStr)} WIB</span>
        </div>
        <h4 class="cal-agenda-item-title">${escapeHTML(opp.title)}</h4>
        <p class="cal-agenda-item-org">${escapeHTML(opp.organizer)} · <span class="cal-agenda-countdown" data-deadline="${opp.deadline}">${formatCountdown(opp.deadline)}</span></p>
        <div class="cal-agenda-actions">
          <button type="button" class="btn-friend-mini" data-cal-open-opp="${escapeHTML(opp.id)}">Lihat Info</button>
          <button type="button" class="btn-friend-mini ${isSaved ? "is-friend" : ""}" data-cal-toggle-save="${escapeHTML(opp.id)}">${isSaved ? "Tersimpan" : "Save"}</button>
          ${
            canManage
              ? `<button type="button" class="btn-inline-add" data-cal-edit-deadline="${escapeHTML(opp.id)}">Atur Tenggat</button>`
              : ""
          }
        </div>
      </div>
    `;
  };

  let agendaHTML = "";
  if (selectedItems.length) {
    agendaHTML += `<div class="cal-agenda-group">${selectedItems.map(renderAgendaItem).join("")}</div>`;
  } else {
    agendaHTML += `<p class="empty-state-text cal-empty-day">Tidak ada tenggat pada tanggal ini${
      state.calendarScope === "mine" ? " untuk info yang kamu buat" : state.calendarScope === "saved" ? " di daftar Save" : ""
    }.</p>`;
  }

  if (monthUpcoming.length) {
    agendaHTML += `
      <div class="cal-upcoming-divider">
        <span>Jadwal Lain di ${escapeHTML(monthTitleEl.textContent)} (${monthUpcoming.length})</span>
      </div>
      <div class="cal-agenda-group">${monthUpcoming.map(renderAgendaItem).join("")}</div>
    `;
  } else if (!selectedItems.length && !scopedOpps.length) {
    agendaHTML += `<p class="empty-state-text" style="margin-top:0.5rem;">Belum ada kegiatan terjadwal pada filter ini.</p>`;
  }

  agendaListEl.innerHTML = agendaHTML;

  agendaListEl.querySelectorAll("[data-cal-open-opp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = pool.find((o) => String(o.id) === String(btn.dataset.calOpenOpp));
      if (target) openOpportunityDetailPage(target);
    });
  });

  agendaListEl.querySelectorAll("[data-cal-toggle-save]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = String(btn.dataset.calToggleSave || "");
      requireAuth("Masuk dengan SSO UI untuk menyimpan informasi kegiatan ke daftar Save.", () => {
        if (state.savedIds.has(id)) {
          state.savedIds.delete(id);
          adjustInterestedCount(id, -1);
          showToast("Dihapus dari daftar Save.");
        } else {
          state.savedIds.add(id);
          adjustInterestedCount(id, 1);
          showToast("Berhasil disimpan ke daftar Save!");
        }
        syncUserToServer();
        syncNavbarAuthUI();
        renderCalendar();
      });
    });
  });

  agendaListEl.querySelectorAll("[data-cal-edit-deadline]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = pool.find((o) => String(o.id) === String(btn.dataset.calEditDeadline));
      if (target) openDeadlineEditorModal(target);
    });
  });
}

function bindCardEvents(container) {
  container.querySelectorAll("[data-edit-deadline]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const opp = state.opportunities.find((o) => o.id === btn.dataset.editDeadline);
      if (opp && canManageOpp(opp)) openDeadlineEditorModal(opp);
    });
  });
  container.querySelectorAll("[data-edit-opp]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const opp = state.opportunities.find((o) => o.id === btn.dataset.editOpp);
      if (opp && canManageOpp(opp)) openEditOpportunityModal(opp);
    });
  });
  container.querySelectorAll("[data-delete-opp]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const opp = state.opportunities.find((o) => o.id === btn.dataset.deleteOpp);
      if (opp) deleteOpportunity(opp);
    });
  });
  container.querySelectorAll("[data-toggle-save]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = String(btn.dataset.toggleSave || "");
      requireAuth("Masuk dengan SSO UI untuk menyimpan informasi kegiatan ke daftar Save.", () => {
        if (state.savedIds.has(id)) {
          state.savedIds.delete(id);
          adjustInterestedCount(id, -1);
          showToast("Dihapus dari daftar Save.");
        } else {
          state.savedIds.add(id);
          adjustInterestedCount(id, 1);
          showToast("Berhasil disimpan ke daftar Save!");
        }
        syncUserToServer();
        syncNavbarAuthUI();
        if (state.activeTab === "save") renderSaved();
        else renderOpportunities();
      });
    });
  });

  container.querySelectorAll("[data-view-openers]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      hideRoomHoverPopoutImmediate();
      const opp = state.opportunities.find((o) => o.id === el.dataset.viewOpeners);
      if (!opp) return;
      openOpportunityDetailPage(opp, { scrollToRooms: true });
    });
  });

  container.querySelectorAll("[data-create-room-for]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      hideRoomHoverPopoutImmediate();
      const opp = state.opportunities.find((o) => o.id === btn.dataset.createRoomFor);
      if (!opp) return;
      requireAuth("Masuk dengan SSO UI untuk membuka Team Room pada kegiatan ini.", () => {
        openCreateRoomModal(opp);
      });
    });
  });

  // Hover pop-out pembuka room khusus user yang sudah login
  container.querySelectorAll("[data-room-hover-opp]").forEach((row) => {
    row.addEventListener("mouseenter", () => {
      if (!state.user) return;
      const opp = state.opportunities.find((o) => o.id === row.dataset.roomHoverOpp);
      if (!opp) return;
      showRoomHoverPopout(row, opp);
    });
    row.addEventListener("mouseleave", () => {
      scheduleHideRoomHoverPopout();
    });
  });

  // Klik card info lomba -> langsung menuju halaman Info Lomba (bukan pop out lagi)
  container.querySelectorAll("[data-opp-card]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("button, a, [data-toggle-save], [data-create-room-for], [data-view-openers]")) {
        return;
      }
      const opp = state.opportunities.find((o) => o.id === card.dataset.oppCard);
      if (!opp) return;
      hideRoomHoverPopoutImmediate();
      openOpportunityDetailPage(opp);
    });
  });
}

// =====================================================================
// 6B. FRIENDS, DISCOVERY & TEAM / DM CHAT HELPERS
// =====================================================================
function getFriendKey(person) {
  if (!person) return "";
  return String(person.friendKey || person.email || person.id || person.name || "")
    .toLowerCase()
    .trim();
}

function getFriendRelationship(personOrKey) {
  const key = typeof personOrKey === "string" ? personOrKey.toLowerCase().trim() : getFriendKey(personOrKey);
  if (!key) return { status: "none", requestId: null, userId: null, email: "", friend: null };

  const existingFriend = state.friends.find(
    (f) => f.friendKey === key || (f.email && f.email === key) || (f.id != null && String(f.id) === key)
  );
  if (existingFriend) {
    return {
      status: "accepted",
      requestId: null,
      userId: existingFriend.userId ?? existingFriend.id ?? null,
      email: existingFriend.email || "",
      friend: existingFriend
    };
  }

  const incoming = (state.pendingFriendRequests || []).find((req) => {
    const from = req.from_user || {};
    const fEmail = String(from.email || "").toLowerCase().trim();
    const fId = from.id != null ? String(from.id) : "";
    return fEmail === key || fId === key;
  });
  if (incoming) {
    return {
      status: "pending_received",
      requestId: incoming.request_id ?? incoming.id ?? null,
      userId: incoming.from_user?.id ?? null,
      email: String(incoming.from_user?.email || "").toLowerCase().trim(),
      friend: null
    };
  }

  const sent = (state.sentFriendRequests || []).find((req) => {
    const to = req.to_user || {};
    const tEmail = String(to.email || "").toLowerCase().trim();
    const tId = to.id != null ? String(to.id) : "";
    return tEmail === key || tId === key;
  });
  if (sent) {
    return {
      status: "pending_sent",
      requestId: sent.request_id ?? sent.id ?? null,
      userId: sent.to_user?.id ?? null,
      email: String(sent.to_user?.email || "").toLowerCase().trim(),
      friend: null
    };
  }

  const cached = [...(state.discoveredApiUsers || []), ...(state.matchCandidates || [])].find((u) => {
    const uEmail = String(u?.email || u?.friendKey || "").toLowerCase().trim();
    const uId = u?.user_id != null ? String(u.user_id) : u?.id != null ? String(u.id) : "";
    return uEmail === key || (uId && uId === key);
  });
  if (cached && cached.friend_status && cached.friend_status !== "none") {
    return {
      status: cached.friend_status,
      requestId: cached.friend_request_id ?? null,
      userId: cached.user_id ?? cached.id ?? null,
      email: String(cached.email || "").toLowerCase().trim(),
      friend: null
    };
  }

  return {
    status: "none",
    requestId: null,
    userId: typeof personOrKey === "object" ? personOrKey?.user_id ?? personOrKey?.userId ?? personOrKey?.id ?? null : null,
    email: typeof personOrKey === "object" ? String(personOrKey?.email || "").toLowerCase().trim() : "",
    friend: null
  };
}

function isFriend(personOrKey) {
  return getFriendRelationship(personOrKey).status === "accepted";
}

function getDmThreadKey(idA, idB) {
  return [String(idA).toLowerCase().trim(), String(idB).toLowerCase().trim()].sort().join("__");
}

function getDiscoverablePeers() {
  const map = new Map();
  const myEmail = state.user?.email?.toLowerCase().trim() || "";

  const register = (peer) => {
    const key = getFriendKey(peer);
    if (!key || (myEmail && key === myEmail)) return;
    const resolvedPhoto = resolveLeaderPhoto(peer.email || key, peer.photoUrl || peer.photo_url || "");
    if (!map.has(key)) {
      map.set(key, {
        friendKey: key,
        userId: peer.userId ?? peer.user_id ?? (typeof peer.id === "number" ? peer.id : null),
        email: peer.email || (key.includes("@") ? key : ""),
        name: peer.name,
        univ: peer.univ || "Universitas Indonesia",
        major: peer.major || peer.role || "Mahasiswa",
        skills: Array.isArray(peer.skills) ? peer.skills : peer.role ? [peer.role] : [],
        initials: peer.initials || getInitials(peer.name || "MH"),
        photoUrl: resolvedPhoto,
        friend_status: peer.friend_status || "none",
        friend_request_id: peer.friend_request_id ?? null
      });
    } else if (resolvedPhoto && !map.get(key).photoUrl) {
      map.get(key).photoUrl = resolvedPhoto;
    }
  };

  (state.discoveredApiUsers || []).forEach((u) =>
    register({
      friendKey: u.friendKey || u.email,
      userId: u.user_id ?? u.id ?? null,
      email: u.email,
      name: u.name,
      univ: u.univ,
      major: u.major,
      skills: u.skills || [],
      initials: u.initials,
      photoUrl: u.photoUrl,
      friend_status: u.friend_status,
      friend_request_id: u.friend_request_id
    })
  );

  (state.matchCandidates || []).forEach((c) =>
    register({
      friendKey: c.email || c.user_id || c.id,
      userId: c.user_id ?? c.id ?? null,
      email: c.email,
      name: c.name,
      univ: c.univ,
      major: c.major,
      skills: c.skills || [],
      photoUrl: c.photoUrl || "",
      friend_status: c.friend_status,
      friend_request_id: c.friend_request_id
    })
  );

  // Saat login dengan backend aktif, tampilkan hanya akun mahasiswa terdaftar nyata dari database
  // (bukan kandidat dummy atau data pembuka room non-user yang tidak bisa di-Add Friend)
  if (!ENABLE_BACKEND_SYNC || !state.user) {
    if (!state.discoveredApiUsers.length && typeof SMART_MATCH_CANDIDATES !== "undefined") {
      SMART_MATCH_CANDIDATES.forEach((c) =>
        register({
          friendKey: c.id,
          name: c.name,
          univ: c.univ,
          major: c.major,
          skills: c.skills
        })
      );
    }

    state.rooms.forEach((r) =>
      register({
        friendKey: r.leaderEmail || r.leaderName,
        email: r.leaderEmail,
        name: r.leaderName,
        univ: r.leaderUniv,
        major: `Ketua Room: ${r.roomName}`,
        skills: r.neededRoles || []
      })
    );

    state.opportunities.forEach((opp) => {
      (opp.roomOpeners || []).forEach((op) =>
        register({
          friendKey: op.email || op.name,
          email: op.email,
          name: op.name,
          univ: op.univ,
          major: op.role,
          skills: [op.role],
          initials: op.initials
        })
      );
    });
  }

  return Array.from(map.values());
}

let friendsApiHydrated = false;

async function loadFriendsFromApi({ silent = false } = {}) {
  if (!ENABLE_BACKEND_SYNC || !state.user?.email) {
    const hadData =
      friendsApiHydrated ||
      (state.friends && state.friends.length > 0) ||
      (state.pendingFriendRequests && state.pendingFriendRequests.length > 0) ||
      (state.sentFriendRequests && state.sentFriendRequests.length > 0);
    friendsApiHydrated = false;
    state.friends = [];
    state.pendingFriendRequests = [];
    state.sentFriendRequests = [];
    if (hadData) {
      renderIncomingFriendRequests();
    }
    return;
  }
  try {
    const res = await fetch(`/api/friends/?email=${encodeURIComponent(state.user.email)}`, {
      credentials: "same-origin"
    });
    if (!res.ok) return;
    const data = await res.json();
    const prevFriendsSnap = JSON.stringify(state.friends || []);
    const prevPendingSnap = JSON.stringify(state.pendingFriendRequests || []);
    const prevSentSnap = JSON.stringify(state.sentFriendRequests || []);

    const nextFriends = Array.isArray(data.friends)
      ? data.friends.map(normalizeFriendItem).filter(Boolean)
      : state.friends || [];
    const nextPending = Array.isArray(data.pending_requests) ? data.pending_requests : [];
    const nextSent = Array.isArray(data.sent_requests) ? data.sent_requests : [];

    let dmChanged = false;
    if (data.messagesByFriend && typeof data.messagesByFriend === "object") {
      Object.entries(data.messagesByFriend).forEach(([k, arr]) => {
        if (!Array.isArray(arr)) return;
        const threadKey = getDmThreadKey(state.user.email, k);
        const prevLen = Array.isArray(state.dmMessages[threadKey]) ? state.dmMessages[threadKey].length : 0;
        const merged = mergeChatMessagesUnique(
          arr.map(normalizeChatMessage).filter(Boolean),
          []
        );
        state.dmMessages[threadKey] = merged;
        if (merged.length !== prevLen) dmChanged = true;
      });
    }

    const friendsChanged =
      prevFriendsSnap !== JSON.stringify(nextFriends) ||
      prevPendingSnap !== JSON.stringify(nextPending) ||
      prevSentSnap !== JSON.stringify(nextSent);

    state.friends = nextFriends;
    state.pendingFriendRequests = nextPending;
    state.sentFriendRequests = nextSent;

    const shouldRender = !friendsApiHydrated || friendsChanged || dmChanged;
    friendsApiHydrated = true;
    if (shouldRender) {
      syncNavbarAuthUI();
      renderIncomingFriendRequests();
      refreshFriendAwareViews({ animate: !silent });
    }
  } catch (_err) {}
}

async function loadDiscoverableUsersFromApi(query = "") {
  if (!ENABLE_BACKEND_SYNC) return;
  try {
    const params = new URLSearchParams();
    if (query && query.trim()) params.set("q", query.trim());
    if (state.user?.email) params.set("exclude", state.user.email);
    const res = await fetch(`/api/users/search?${params.toString()}`, { credentials: "same-origin" });
    if (!res.ok) return;
    const data = await res.json();
    const nextUsers = Array.isArray(data.results) ? data.results : [];
    const changed = JSON.stringify(state.discoveredApiUsers || []) !== JSON.stringify(nextUsers);
    state.discoveredApiUsers = nextUsers;
    if (!changed) return;
    if (state.activeTab === "friends") renderFriendsPage();
    const friendsModal = document.getElementById("modal-friends");
    if (friendsModal && !friendsModal.classList.contains("hidden")) {
      renderFriendsModalContent();
    }
  } catch (_err) {}
}

function getDmUnreadCount(friendKey) {
  const key = String(friendKey || "").toLowerCase().trim();
  return Number(state.unreadDms?.[key] || 0);
}

function getRoomUnreadCount(roomId) {
  const key = String(roomId || "").trim();
  return Number(state.unreadRooms?.[key] || 0);
}

async function fetchChatUnread() {
  if (!ENABLE_BACKEND_SYNC || !state.user?.email) {
    state.unreadRooms = {};
    state.unreadDms = {};
    return;
  }
  try {
    const res = await fetch(`/api/chat/unread?email=${encodeURIComponent(state.user.email)}`, {
      credentials: "same-origin"
    });
    if (!res.ok) return;
    const data = await res.json();
    const nextRoomUnread = data.roomUnread && typeof data.roomUnread === "object" ? data.roomUnread : {};
    const nextDmUnread = data.dmUnread && typeof data.dmUnread === "object" ? data.dmUnread : {};
    const changed =
      JSON.stringify(state.unreadRooms || {}) !== JSON.stringify(nextRoomUnread) ||
      JSON.stringify(state.unreadDms || {}) !== JSON.stringify(nextDmUnread);
    state.unreadRooms = nextRoomUnread;
    state.unreadDms = nextDmUnread;
    if (changed) {
      refreshUnreadAwareViews();
    }
  } catch (_err) {}
}

function refreshUnreadAwareViews() {
  if (state.activeTab === "rooms") renderRooms({ animate: false });
  if (state.activeTab === "friends") renderFriendsPage();
  if (state.activeTab === "profile") renderProfile();
  if (state.activeTab === "opp-detail" && state.selectedOppId) {
    const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
    if (opp && typeof refreshOppRoomsSectionOnly === "function") refreshOppRoomsSectionOnly(opp);
  }
  const friendsModal = document.getElementById("modal-friends");
  if (friendsModal && !friendsModal.classList.contains("hidden")) {
    renderFriendsModalContent();
  }
}

async function fetchNotifications({ forceRender = false } = {}) {
  if (!ENABLE_BACKEND_SYNC || !state.user?.email) {
    const hadNotifs =
      (Array.isArray(state.notifications) && state.notifications.length > 0) ||
      Number(state.unreadNotificationsCount || 0) > 0;
    state.notifications = [];
    state.unreadNotificationsCount = 0;
    if (hadNotifs || forceRender) {
      renderNotificationsUI();
    }
    return;
  }
  try {
    const res = await fetch(`/api/notifications?email=${encodeURIComponent(state.user.email)}&limit=30`, {
      credentials: "same-origin"
    });
    if (!res.ok) return;
    const data = await res.json();
    const nextNotifications = Array.isArray(data.results) ? data.results : [];
    const nextUnreadCount =
      typeof data.unread_count === "number"
        ? data.unread_count
        : nextNotifications.filter((n) => !n.is_read).length;
    const changed =
      Number(state.unreadNotificationsCount || 0) !== nextUnreadCount ||
      JSON.stringify(state.notifications || []) !== JSON.stringify(nextNotifications);
    state.notifications = nextNotifications;
    state.unreadNotificationsCount = nextUnreadCount;
    if (changed || forceRender) {
      renderNotificationsUI();
    }
  } catch (_err) {}
}

function closeNotificationsPopover() {
  const pop = document.getElementById("notifications-popover");
  const btn = document.getElementById("btn-notifications");
  if (pop) pop.classList.add("hidden");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function formatRelativeTime(isoStr) {
  try {
    const diffMs = Date.now() - Date.parse(isoStr);
    if (Number.isNaN(diffMs)) return "";
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return "Baru saja";
    if (mins < 60) return `${mins}m lalu`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}j lalu`;
    const days = Math.floor(hours / 24);
    return `${days}h lalu`;
  } catch (_err) {
    return "";
  }
}

function renderNotificationsUI() {
  const badge = document.getElementById("notif-unread-badge");
  const listEl = document.getElementById("notifications-list");
  const count = Number(state.unreadNotificationsCount || 0);

  if (badge) {
    badge.textContent = count > 99 ? "99+" : String(count);
    badge.classList.toggle("hidden", count <= 0);
  }

  if (!listEl) return;
  if (!state.user) {
    listEl.innerHTML = `<p class="empty-state-text">Masuk terlebih dahulu untuk melihat notifikasi.</p>`;
    return;
  }

  if (!state.notifications.length) {
    listEl.innerHTML = `<p class="empty-state-text" style="padding:1rem;">Belum ada notifikasi baru.</p>`;
    return;
  }

  listEl.innerHTML = state.notifications
    .map(
      (n) => `
      <button type="button" class="notif-item ${n.is_read ? "" : "is-unread"}" data-notif-id="${escapeHTML(n.id)}" data-notif-type="${escapeHTML(n.type || "")}">
        <div class="notif-item-top">
          <span class="notif-item-title">${escapeHTML(n.title || "Notifikasi")}</span>
          ${n.is_read ? "" : `<span class="notif-unread-dot" aria-label="Belum dibaca"></span>`}
        </div>
        <p class="notif-item-body">${escapeHTML(n.body || "")}</p>
        <span class="notif-item-time">${escapeHTML(formatRelativeTime(n.created_at))}</span>
      </button>
    `
    )
    .join("");

  listEl.querySelectorAll("[data-notif-id]").forEach((el) => {
    el.addEventListener("click", async () => {
      const nid = String(el.dataset.notifId || "");
      const ntype = el.dataset.notifType || "";
      const notifObj = state.notifications.find((x) => String(x.id) === nid);
      if (nid && notifObj && !notifObj.is_read) {
        await markNotificationsRead({ ids: [notifObj.id] });
      }
      closeNotificationsPopover();
      const targetTab = String(notifObj?.meta?.targetTab || "").toLowerCase().trim();
      const notifText = `${notifObj?.title || ""} ${notifObj?.body || ""}`;

      if (ntype === "dm_received" || ntype === "direct_message") {
        const senderEmail = notifObj?.meta?.senderEmail;
        if (senderEmail) {
          const friend =
            state.friends.find((f) => f.friendKey === senderEmail.toLowerCase()) ||
            getDiscoverablePeers().find((p) => p.friendKey === senderEmail.toLowerCase()) || {
              friendKey: senderEmail.toLowerCase(),
              name: notifObj?.meta?.senderName || senderEmail,
              univ: "Kampus",
              major: "Mahasiswa"
            };
          openFriendChatModal(friend);
        } else {
          loadFriendsFromApi();
          switchTab("friends", false);
        }
      } else if (
        targetTab === "friends" ||
        ntype === "friend_request" ||
        ntype === "friend_accepted" ||
        ntype === "friend_rejected" ||
        ((ntype === "request_accepted" || ntype === "request_rejected") && /pertemanan/i.test(notifText))
      ) {
        loadFriendsFromApi();
        loadDiscoverableUsersFromApi(document.getElementById("friends-page-find-search")?.value || "");
        switchTab("friends", false);
      } else if (
        targetTab === "rooms" ||
        [
          "room_invite",
          "room_invite_declined",
          "request_accepted",
          "request_rejected",
          "join_request",
          "room_joined",
          "room_left",
          "room_kicked"
        ].includes(ntype)
      ) {
        loadInvitesFromApi();
        loadLeaderRoomRequestsFromApi();
        switchTab("rooms", false);
      } else if (
        targetTab === "match" ||
        ntype === "match_invite" ||
        ntype === "match_accepted" ||
        ntype === "match_rejected" ||
        ((ntype === "request_accepted" || ntype === "request_rejected") && /kolaborasi/i.test(notifText))
      ) {
        loadSmartMatchFromApi();
        switchTab("match", false);
      }
    });
  });
}

async function markNotificationsRead({ all = false, ids = [] } = {}) {
  if (!state.user?.email) return;
  try {
    const coercedIds = (Array.isArray(ids) ? ids : []).map((x) =>
      /^\d+$/.test(String(x)) ? Number(x) : x
    );
    const res = await fetch("/api/notifications/read", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userEmail: state.user.email,
        all,
        ids: coercedIds
      })
    });
    if (res.ok) {
      const data = await res.json();
      if (all) {
        state.notifications = state.notifications.map((n) => ({ ...n, is_read: true }));
      } else if (Array.isArray(ids) && ids.length) {
        const idSet = new Set(ids.map((x) => String(x)));
        state.notifications = state.notifications.map((n) => (idSet.has(String(n.id)) ? { ...n, is_read: true } : n));
      }
      state.unreadNotificationsCount =
        typeof data.unread_count === "number"
          ? data.unread_count
          : state.notifications.filter((n) => !n.is_read).length;
      renderNotificationsUI();
    }
  } catch (_err) {}
}

function renderIncomingFriendRequests() {
  const sec = document.getElementById("friend-requests-incoming-section");
  const listEl = document.getElementById("incoming-friend-requests-list");
  const countEl = document.getElementById("incoming-friend-requests-count");
  if (!sec || !listEl) return;

  const pending = Array.isArray(state.pendingFriendRequests) ? state.pendingFriendRequests : [];
  if (!state.user || !pending.length) {
    sec.classList.add("hidden");
    listEl.innerHTML = "";
    if (countEl) countEl.textContent = "0";
    return;
  }

  sec.classList.remove("hidden");
  if (countEl) countEl.textContent = String(pending.length);

  listEl.innerHTML = pending
    .map((req) => {
      const from = req.from_user || {};
      const reqId = req.request_id ?? req.id ?? "";
      const fromName = from.name || from.email || "Mahasiswa";
      const fromEmail = from.email || "";
      const fromPhoto = resolveLeaderPhoto(fromEmail, from.photoUrl || from.photo_url || "");
      return `
      <div class="invite-row" data-friend-req-id="${escapeHTML(reqId)}">
        <div class="invite-row-info-with-avatar ${fromEmail ? "is-profile-clickable" : ""}" ${fromEmail ? `data-view-user-profile="${escapeHTML(fromEmail)}"` : ""}>
          ${renderSmallAvatarHTML(fromName, fromPhoto, {
            bgColor: "#0E1B48",
            className: "opener-avatar",
            email: fromEmail,
            style: "margin-left:0;width:38px;height:38px;font-size:0.8rem;"
          })}
          <div class="invite-row-info">
            <p class="invite-row-title">${escapeHTML(fromName)}</p>
            <p class="invite-row-meta">${escapeHTML(from.univ || "Kampus")} • ${escapeHTML(from.major || "Mahasiswa")}</p>
          </div>
        </div>
        <div class="invite-row-actions">
          <button type="button" class="btn-letter-accept" data-respond-friend-req="accept" data-friend-req-id="${escapeHTML(reqId)}">Terima</button>
          <button type="button" class="btn-letter-reject" data-respond-friend-req="reject" data-friend-req-id="${escapeHTML(reqId)}">Tolak</button>
        </div>
      </div>
    `;
    })
    .join("");

  listEl.querySelectorAll("[data-respond-friend-req]").forEach((btn) => {
    btn.addEventListener("click", () => {
      respondFriendRequest(btn.dataset.friendReqId, btn.dataset.respondFriendReq);
    });
  });
}

async function respondFriendRequest(requestId, action) {
  if (!state.user || !requestId) return;
  const endpointAction = action === "accept" ? "accept" : "reject";
  try {
    const res = await fetch(
      `/api/friends/${encodeURIComponent(requestId)}/${endpointAction}/`,
      {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail: state.user.email })
      }
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showToast(data.error || "Gagal memproses permintaan pertemanan.");
      return;
    }
    await loadFriendsFromApi();
    await loadDiscoverableUsersFromApi(document.getElementById("friends-page-find-search")?.value || "");
    fetchNotifications();
    showToast(
      endpointAction === "accept"
        ? "Permintaan pertemanan diterima!"
        : "Permintaan pertemanan ditolak."
    );
  } catch (_err) {
    showToast("Gagal terhubung ke server.");
  }
}

async function addFriendPerson(person) {
  requireAuth("Masuk dengan SSO UI untuk menambahkan teman kampus ke jaringanmu.", async () => {
    const friendKey = getFriendKey(person);
    if (!friendKey) return;
    const rel = getFriendRelationship(person);
    if (rel.status === "pending_received" && rel.requestId != null) {
      await respondFriendRequest(rel.requestId, "accept");
      return;
    }
    const targetEmail = String(person.email || (friendKey.includes("@") ? friendKey : "")).toLowerCase().trim();
    const targetUserId = person.user_id ?? person.userId ?? (typeof person.id === "number" ? person.id : null);
    try {
      const payload = {
        userEmail: state.user.email,
        ...(targetUserId != null ? { user_id: targetUserId } : {}),
        ...(targetEmail ? { email: targetEmail } : {}),
        friend: {
          friendKey,
          name: person.name,
          univ: person.univ || "Universitas Indonesia",
          major: person.major || person.role || "Mahasiswa",
          skills: person.skills || []
        }
      };
      const res = await fetch("/api/friends/request/", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data.error || "Gagal mengirim permintaan pertemanan.");
        return;
      }
      await loadFriendsFromApi();
      await loadDiscoverableUsersFromApi(document.getElementById("friends-page-find-search")?.value || "");
      if (data.status === "accepted") {
        showToast(`${person.name} sekarang berteman denganmu!`);
      } else {
        showToast(`Permintaan pertemanan terkirim ke ${person.name}!`);
      }
      refreshFriendAwareViews();
    } catch (_err) {
      showToast("Gagal menambahkan teman. Coba lagi.");
    }
  });
}

async function removeFriendByKey(friendKey) {
  if (!state.user) return;
  const target = state.friends.find((f) => f.friendKey === friendKey);
  const friendName = target?.name || friendKey;
  const confirmed = await showDeleteConfirmModal(
    friendName,
    "HAPUS TEMAN",
    `Yakin ingin menghapus ${friendName} dari daftar temanmu?`
  );
  if (!confirmed) return;
  const targetUserId = target?.userId ?? target?.id;
  try {
    let res;
    if (targetUserId != null && /^\d+$/.test(String(targetUserId))) {
      res = await fetch(`/api/friends/${encodeURIComponent(targetUserId)}/remove/`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail: state.user.email, friendKey })
      });
    } else {
      res = await fetch("/api/friends/remove", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail: state.user.email, friendKey })
      });
    }
    if (!res.ok) throw new Error("Failed");
    await loadFriendsFromApi();
    await loadDiscoverableUsersFromApi(document.getElementById("friends-page-find-search")?.value || "");
    syncNavbarAuthUI();
    showToast("Dihapus dari daftar teman.");
    refreshFriendAwareViews();
  } catch (_err) {
    showToast("Gagal menghapus teman.");
  }
}

function refreshFriendAwareViews({ animate = false } = {}) {
  renderIncomingFriendRequests();
  if (state.activeTab === "friends") renderFriendsPage();
  if (state.activeTab === "match") renderSmartMatch({ animate });
  if (state.activeTab === "rooms") renderRooms({ animate });
  if (state.activeTab === "profile") renderProfile();
  if (state.activeTab === "opp-detail" && state.selectedOppId) {
    const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
    if (opp) refreshOppRoomsSectionOnly(opp);
  }
  const friendsModal = document.getElementById("modal-friends");
  if (friendsModal && !friendsModal.classList.contains("hidden")) {
    renderFriendsModalContent();
  }
  const inviteModal = document.getElementById("modal-invite-friends");
  if (inviteModal && !inviteModal.classList.contains("hidden")) {
    renderInviteFriendsList();
  }
}

function formatChatTime(isoStr) {
  try {
    return new Date(isoStr).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  } catch (_err) {
    return "";
  }
}

function setChatComposerError(msg = "") {
  const errEl = document.getElementById("chat-composer-error");
  if (!errEl) return;
  if (!msg) {
    errEl.textContent = "";
    errEl.classList.add("hidden");
    return;
  }
  errEl.textContent = msg;
  errEl.classList.remove("hidden");
}

function mergeChatMessagesUnique(older, current) {
  const seen = new Set();
  const merged = [];
  [...(older || []), ...(current || [])].forEach((m) => {
    if (!m || !m.id || seen.has(m.id)) return;
    seen.add(m.id);
    merged.push(m);
  });
  merged.sort((a, b) => Date.parse(a.createdAt || 0) - Date.parse(b.createdAt || 0));
  return merged;
}

function renderActiveChatMessages(opts = {}) {
  const box = document.getElementById("chat-messages-box");
  if (!box || !state.activeChat) return;

  const prevHeight = box.scrollHeight;
  const prevTop = box.scrollTop;

  let msgs = [];
  if (state.activeChat.type === "room") {
    msgs = state.roomMessages[state.activeChat.targetId] || [];
  } else if (state.activeChat.type === "dm" && state.user) {
    const threadKey = getDmThreadKey(state.user.email, state.activeChat.targetId);
    msgs = state.dmMessages[threadKey] || [];
  }

  if (!msgs.length && !state.chatPagination.hasMore) {
    box.innerHTML = `<div class="chat-empty-state">Belum ada pesan di percakapan ini. Mulai sapa dan koordinasikan kolaborasi timmu!</div>`;
    return;
  }

  const loadOlderBtnHTML = state.chatPagination.hasMore
    ? `<div class="chat-load-older-wrap"><button type="button" id="btn-chat-load-older" class="chat-load-older-btn" ${
        state.chatPagination.loadingOlder ? "disabled" : ""
      }>${state.chatPagination.loadingOlder ? "Memuat riwayat..." : "Muat pesan sebelumnya"}</button></div>`
    : "";

  const myEmail = state.user?.email?.toLowerCase().trim() || "";
  const msgsHTML = msgs
    .map((m) => {
      if (m.isSystem) {
        return `<div class="chat-msg-row system"><span class="chat-msg-system-pill">${escapeHTML(m.text)}</span></div>`;
      }
      const isOwn = myEmail && String(m.senderEmail || "").toLowerCase().trim() === myEmail;
      const senderEmail = String(m.senderEmail || "").toLowerCase().trim();
      const cachedProfile = findCachedProfileByEmail(senderEmail);
      const avatarPhoto =
        m.senderPhotoUrl ||
        m.sender_photo ||
        (isOwn ? state.user?.photoUrl || "" : cachedProfile?.photoUrl || "");
      const avatarHTML = renderSmallAvatarHTML(m.senderName || "Mahasiswa", avatarPhoto, {
        bgColor: isOwn ? "#0E1B48" : "#7A426E",
        className: "chat-msg-avatar",
        email: senderEmail
      });
      return `
        <div class="chat-msg-row ${isOwn ? "own" : ""}">
          ${avatarHTML}
          <div class="chat-msg-bubble">
            <div class="chat-msg-meta">
              <span class="chat-msg-sender ${senderEmail ? "is-profile-clickable" : ""}" ${senderEmail ? `data-view-user-profile="${escapeHTML(senderEmail)}" title="Lihat profil ${escapeHTML(m.senderName || "Mahasiswa")}"` : ""}>${escapeHTML(m.senderName || "Mahasiswa")}</span>
              <span class="chat-msg-time">${escapeHTML(formatChatTime(m.createdAt))}</span>
            </div>
            <p class="chat-msg-text">${escapeHTML(m.text)}</p>
          </div>
        </div>
      `;
    })
    .join("");

  box.innerHTML = loadOlderBtnHTML + msgsHTML;

  document.getElementById("btn-chat-load-older")?.addEventListener("click", () => {
    loadOlderChatMessages();
  });

  if (opts.preserveScroll) {
    box.scrollTop = Math.max(0, box.scrollHeight - prevHeight + prevTop);
  } else {
    box.scrollTop = box.scrollHeight;
  }
}

async function loadOlderChatMessages() {
  if (!state.activeChat || !state.user || state.chatPagination.loadingOlder || !state.chatPagination.hasMore) return;
  const nextOffset = state.chatPagination.offset + state.chatPagination.limit;
  state.chatPagination.loadingOlder = true;
  renderActiveChatMessages({ preserveScroll: true });

  try {
    let url = "";
    if (state.activeChat.type === "room") {
      url = `/api/rooms/${encodeURIComponent(state.activeChat.targetId)}/messages?email=${encodeURIComponent(
        state.user.email
      )}&limit=${state.chatPagination.limit}&offset=${nextOffset}`;
    } else {
      url = `/api/friends/dm?userEmail=${encodeURIComponent(state.user.email)}&friendKey=${encodeURIComponent(
        state.activeChat.targetId
      )}&limit=${state.chatPagination.limit}&offset=${nextOffset}`;
    }

    const res = await fetch(url, { credentials: "same-origin" });
    if (res.ok) {
      const data = await res.json();
      const rawOlder = Array.isArray(data.results) ? data.results : Array.isArray(data.messages) ? data.messages : [];
      const olderMsgs = rawOlder.map(normalizeChatMessage).filter(Boolean);
      state.chatPagination.offset = nextOffset;
      state.chatPagination.total = Number(data.count || 0);
      state.chatPagination.hasMore = Boolean(
        data.has_more ?? (nextOffset + olderMsgs.length < Number(data.count || 0))
      );

      if (state.activeChat.type === "room") {
        state.roomMessages[state.activeChat.targetId] = mergeChatMessagesUnique(
          olderMsgs,
          state.roomMessages[state.activeChat.targetId] || []
        );
      } else {
        const threadKey = getDmThreadKey(state.user.email, state.activeChat.targetId);
        state.dmMessages[threadKey] = mergeChatMessagesUnique(olderMsgs, state.dmMessages[threadKey] || []);
      }
    }
  } catch (_err) {
    setChatComposerError("Gagal memuat riwayat pesan sebelumnya.");
  } finally {
    state.chatPagination.loadingOlder = false;
    renderActiveChatMessages({ preserveScroll: true });
  }
}

function syncRoomChatLockUI(room) {
  const banner = document.getElementById("chat-lock-banner");
  const iconEl = document.getElementById("chat-lock-icon");
  const titleEl = document.getElementById("chat-lock-title");
  const descEl = document.getElementById("chat-lock-desc");
  const toggleBtn = document.getElementById("btn-toggle-room-chat");
  const inviteBtn = document.getElementById("btn-chat-invite-friends");
  const inputEl = document.getElementById("chat-message-input");
  const sendBtn = document.getElementById("chat-send-btn");
  const composer = document.getElementById("form-send-chat");
  const subbadge = document.getElementById("chat-modal-subbadge");

  if (!state.activeChat || state.activeChat.type !== "room" || !room) {
    banner?.classList.add("hidden");
    toggleBtn?.classList.add("hidden");
    inviteBtn?.classList.add("hidden");
    composer?.classList.remove("is-locked");
    if (inputEl) inputEl.disabled = false;
    if (sendBtn) sendBtn.disabled = false;
    return;
  }

  const isOpen = Boolean(room.chatOpen);
  const isSelfLeader =
    Boolean(state.user && room.leaderEmail && room.leaderEmail.toLowerCase() === state.user.email.toLowerCase());

  banner?.classList.remove("hidden");
  banner?.classList.toggle("is-unlocked", isOpen);
  banner?.classList.toggle("is-locked", !isOpen);

  if (subbadge) {
    subbadge.textContent = isOpen ? "Chat Terbuka" : "Chat Terkunci";
  }

  if (isOpen) {
    if (iconEl) iconEl.innerHTML = svgIcon("unlock", 16);
    if (titleEl) titleEl.textContent = "Group Room Chat Terbuka";
    if (descEl) descEl.textContent = "Seluruh anggota tim bisa berkomunikasi secara real-time di room ini.";
    if (inputEl) {
      inputEl.disabled = false;
      inputEl.placeholder = `Tulis pesan untuk ${room.roomName}...`;
    }
    if (sendBtn) sendBtn.disabled = false;
    composer?.classList.remove("is-locked");
  } else {
    if (iconEl) iconEl.innerHTML = svgIcon("lock", 16);
    if (titleEl) titleEl.textContent = `Fitur Chat Dikunci oleh ${formatShortLeaderName(room.leaderName)}`;
    if (descEl) {
      descEl.textContent = isSelfLeader
        ? "Kamu adalah Ketua tim ini. Klik Buka Chat agar anggota bisa mulai mengirim pesan."
        : "Ketua tim belum membuka fitur chat. Pesan tidak bisa dikirim sampai Ketua membukanya.";
    }
    if (inputEl) {
      inputEl.disabled = true;
      inputEl.value = "";
      inputEl.placeholder = "Chat dikunci oleh Ketua Tim — belum bisa mengirim pesan";
    }
    if (sendBtn) sendBtn.disabled = true;
    composer?.classList.add("is-locked");
  }

  if (isSelfLeader) {
    if (toggleBtn) {
      toggleBtn.classList.remove("hidden");
      toggleBtn.classList.toggle("is-unlock", !isOpen);
      toggleBtn.textContent = isOpen ? "Kunci Chat" : "Buka Chat";
    }
    if (inviteBtn) {
      inviteBtn.classList.remove("hidden");
    }
  } else {
    toggleBtn?.classList.add("hidden");
    inviteBtn?.classList.add("hidden");
  }
}

async function toggleRoomChatAccess(roomId) {
  const room = state.rooms.find((r) => r.id === roomId);
  if (!room) return;
  requireAuth("Masuk dengan SSO UI untuk mengatur fitur chat Team Room.", async () => {
    try {
      const res = await fetch(`/api/rooms/${encodeURIComponent(roomId)}/chat-toggle`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: state.user.email,
          chatOpen: !room.chatOpen,
          chat_open: !room.chatOpen
        })
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Gagal mengubah status fitur chat.");
        return;
      }
      if (data.room) {
        const normalized = normalizeClientRoom(data.room);
        const idx = state.rooms.findIndex((r) => r.id === normalized.id);
        if (idx >= 0) state.rooms[idx] = normalized;
      } else {
        room.chatOpen = Boolean(data.chatOpen ?? data.chat_open ?? !room.chatOpen);
      }
      if (Array.isArray(data.messages)) {
        state.roomMessages[roomId] = mergeChatMessagesUnique(
          data.messages.map(normalizeChatMessage).filter(Boolean),
          []
        );
      }
      const updatedRoom = state.rooms.find((r) => r.id === roomId) || room;
      if (state.activeChat?.type === "room" && state.activeChat.targetId === roomId) {
        syncRoomChatLockUI(updatedRoom);
        renderActiveChatMessages();
      }
      if (state.activeTab === "rooms") renderRooms();
      if (state.activeTab === "opp-detail" && state.selectedOppId) {
        const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
        if (opp) refreshOppRoomsSectionOnly(opp);
      }
      showToast(updatedRoom.chatOpen ? "Group Room Chat dibuka untuk tim." : "Group Room Chat dikunci.");
    } catch (_err) {
      showToast("Gagal terhubung ke server.");
    }
  });
}

async function openRoomChatModal(roomId) {
  const room = state.rooms.find((r) => r.id === roomId);
  if (!room) return;
  requireAuth("Masuk dengan SSO UI untuk membuka Group Room Chat tim.", async () => {
    setChatComposerError("");
    state.chatPagination = { limit: 30, offset: 0, total: 0, hasMore: false, loadingOlder: false };
    state.activeChat = {
      type: "room",
      targetId: room.id,
      title: room.roomName,
      subtitle: `${room.oppTitle} · Ketua: ${room.leaderName}`
    };
    state.unreadRooms[room.id] = 0;

    const badge = document.getElementById("chat-modal-badge");
    const titleEl = document.getElementById("chat-modal-title");
    const subEl = document.getElementById("chat-modal-subtitle");
    const avatarWrap = document.getElementById("chat-modal-avatar-wrap");
    const viewProfileBtn = document.getElementById("btn-chat-view-profile");

    if (badge) badge.textContent = "Group Room Chat";
    if (titleEl) titleEl.textContent = room.roomName;
    if (subEl) subEl.textContent = `${room.oppTitle} • Ketua: ${formatShortLeaderName(room.leaderName)}`;
    if (avatarWrap) {
      avatarWrap.innerHTML = renderSmallAvatarHTML(room.leaderName || room.roomName, resolveLeaderPhoto(room.leaderEmail, room.leaderPhotoUrl), {
        bgColor: "#0E1B48",
        className: "opener-avatar",
        email: room.leaderEmail || "",
        style: "width:40px;height:40px;margin-left:0;font-size:0.84rem;"
      });
      avatarWrap.classList.remove("hidden");
    }
    if (viewProfileBtn) {
      if (room.leaderEmail) {
        viewProfileBtn.classList.remove("hidden");
        viewProfileBtn.textContent = "Profil Ketua";
        viewProfileBtn.onclick = () => openUserProfileModal(room.leaderEmail, { name: room.leaderName, univ: room.leaderUniv, photoUrl: room.leaderPhotoUrl });
      } else {
        viewProfileBtn.classList.add("hidden");
      }
    }

    const enterRoomChatNow = async () => {
      syncRoomChatLockUI(room);
      switchTab("chat", false);
      renderActiveChatMessages();

      try {
        const res = await fetch(
          `/api/rooms/${encodeURIComponent(room.id)}/messages?email=${encodeURIComponent(
            state.user.email
          )}&limit=${state.chatPagination.limit}&offset=0`,
          { credentials: "same-origin" }
        );
        if (res.ok) {
          const data = await res.json();
          const rawMsgs = Array.isArray(data.results) ? data.results : Array.isArray(data.messages) ? data.messages : [];
          const msgs = mergeChatMessagesUnique(rawMsgs.map(normalizeChatMessage).filter(Boolean), []);
          state.roomMessages[room.id] = msgs;
          state.chatPagination.total = Number(data.count || msgs.length);
          state.chatPagination.hasMore = Boolean(
            data.has_more ?? (msgs.length < Number(data.count || 0))
          );
          renderActiveChatMessages();
          refreshUnreadAwareViews();
        } else {
          const errData = await res.json().catch(() => ({}));
          setChatComposerError(errData.error || "Gagal memuat pesan room.");
        }
      } catch (_err) {}
    };

    if (state.activeTab !== "chat" && state.activeTab !== "user-profile") {
      state.chatReturnTab = state.activeTab || "rooms";
    }
    triggerPandaTransition("chat", `Masuk Chat: ${room.roomName}`, enterRoomChatNow, {
      subtitle: `Pasang headset! Menghubungkan ke Group Room Chat ${room.roomName}...`
    });
  });
}

async function openFriendChatModal(friend) {
  requireAuth("Masuk dengan SSO UI untuk mengirim pesan langsung ke teman.", async () => {
    setChatComposerError("");
    state.chatPagination = { limit: 30, offset: 0, total: 0, hasMore: false, loadingOlder: false };
    const friendKey = getFriendKey(friend);
    const threadKey = getDmThreadKey(state.user.email, friendKey);
    state.activeChat = {
      type: "dm",
      targetId: friendKey,
      title: friend.name,
      subtitle: `${friend.univ || "Kampus"} • ${friend.major || "Mahasiswa"}`
    };
    state.unreadDms[friendKey] = 0;
    const partnerEmailLower = String(friend.email || friendKey || "").toLowerCase().trim();
    if (Array.isArray(state.notifications) && state.notifications.length) {
      let clearedCount = 0;
      state.notifications = state.notifications.map((n) => {
        const sender = String(n?.meta?.senderEmail || "").toLowerCase().trim();
        if (
          !n.is_read &&
          (n.type === "dm_received" || n.type === "direct_message") &&
          sender &&
          (sender === partnerEmailLower || sender === friendKey)
        ) {
          clearedCount += 1;
          return { ...n, is_read: true };
        }
        return n;
      });
      if (clearedCount > 0) {
        state.unreadNotificationsCount = state.notifications.filter((n) => !n.is_read).length;
        renderNotificationsUI();
      }
    }

    const badge = document.getElementById("chat-modal-badge");
    const subbadge = document.getElementById("chat-modal-subbadge");
    const titleEl = document.getElementById("chat-modal-title");
    const subEl = document.getElementById("chat-modal-subtitle");
    const inputEl = document.getElementById("chat-message-input");
    const avatarWrap = document.getElementById("chat-modal-avatar-wrap");
    const viewProfileBtn = document.getElementById("btn-chat-view-profile");
    const partnerEmail = String(friend.email || friendKey || "").toLowerCase().trim();
    const cachedPartner = findCachedProfileByEmail(partnerEmail);
    const partnerPhoto = resolveLeaderPhoto(partnerEmail, friend.photoUrl || friend.photo_url || cachedPartner?.photoUrl || "");

    if (badge) badge.textContent = "Direct Chat Teman";
    if (subbadge) subbadge.textContent = "Tersimpan & Live";
    if (titleEl) titleEl.textContent = friend.name;
    if (subEl) subEl.textContent = `${friend.univ || "Universitas Indonesia"} • ${friend.major || "Mahasiswa"}`;
    if (avatarWrap) {
      avatarWrap.innerHTML = renderSmallAvatarHTML(friend.name, partnerPhoto, {
        bgColor: "#0E1B48",
        className: "opener-avatar",
        email: partnerEmail,
        style: "width:40px;height:40px;margin-left:0;font-size:0.84rem;"
      });
      avatarWrap.classList.remove("hidden");
    }
    if (viewProfileBtn) {
      if (partnerEmail) {
        viewProfileBtn.classList.remove("hidden");
        viewProfileBtn.textContent = "Lihat Profil";
        viewProfileBtn.onclick = () => openUserProfileModal(partnerEmail, friend);
      } else {
        viewProfileBtn.classList.add("hidden");
      }
    }
    syncRoomChatLockUI(null);
    if (inputEl) inputEl.placeholder = `Kirim pesan ke ${friend.name}...`;

    if (state.activeTab !== "chat" && state.activeTab !== "user-profile") {
      state.chatReturnTab = state.activeTab || "friends";
    }

    const enterFriendChatNow = async () => {
      switchTab("chat", false);
      renderActiveChatMessages();
      try {
        const res = await fetch(
          `/api/friends/dm?userEmail=${encodeURIComponent(state.user.email)}&friendKey=${encodeURIComponent(
            friendKey
          )}&limit=${state.chatPagination.limit}&offset=0`,
          { credentials: "same-origin" }
        );
        if (res.ok) {
          const data = await res.json();
          const rawMsgs = Array.isArray(data.results) ? data.results : Array.isArray(data.messages) ? data.messages : [];
          const msgs = mergeChatMessagesUnique(rawMsgs.map(normalizeChatMessage).filter(Boolean), []);
          state.dmMessages[threadKey] = msgs;
          state.chatPagination.total = Number(data.count || msgs.length);
          state.chatPagination.hasMore = Boolean(
            data.has_more ?? (msgs.length < Number(data.count || 0))
          );
          renderActiveChatMessages();
          refreshUnreadAwareViews();
        }
      } catch (_err) {}
    };

    triggerPandaTransition("chat", `Direct Chat: ${friend.name}`, enterFriendChatNow, {
      subtitle: `Pasang headset! Membuka obrolan pribadi bersama ${friend.name}...`
    });
  });
}

// =====================================================================
// 7. TEAM ROOMS, SMART MATCH & PROFILE VIEWS
// =====================================================================
function getFriendActionHtmlAndClass(personOrKey, { friendLabel = "Chat Teman", showUnread = true } = {}) {
  const rel = getFriendRelationship(personOrKey);
  const key = rel.email || (typeof personOrKey === "string" ? personOrKey.toLowerCase().trim() : getFriendKey(personOrKey));
  const unreadDm = showUnread && rel.status === "accepted" ? getDmUnreadCount(key) : 0;
  if (rel.status === "accepted") {
    return {
      rel,
      extraClass: "is-friend",
      disabledAttr: "",
      html: `<span>${escapeHTML(friendLabel)}</span>${unreadDm > 0 ? `<span class="chat-unread-badge">${unreadDm}</span>` : ""}`
    };
  }
  if (rel.status === "pending_sent") {
    return {
      rel,
      extraClass: "requested",
      disabledAttr: "disabled",
      html: `<span>Menunggu</span>`
    };
  }
  if (rel.status === "pending_received") {
    return {
      rel,
      extraClass: "is-pending-received",
      disabledAttr: "",
      html: `<span>Terima Teman</span>`
    };
  }
  return {
    rel,
    extraClass: "",
    disabledAttr: "",
    html: "+ Add Friend"
  };
}

function handleFriendActionClick(person) {
  const rel = getFriendRelationship(person);
  if (rel.status === "accepted") {
    openFriendChatModal(rel.friend || person);
    return Promise.resolve();
  }
  if (rel.status === "pending_sent") {
    showToast("Permintaan pertemanan sedang menunggu konfirmasi.");
    return Promise.resolve();
  }
  if (rel.status === "pending_received" && rel.requestId != null) {
    return respondFriendRequest(rel.requestId, "accept");
  }
  return addFriendPerson(person);
}

function buildElongatedActiveRoomCardHTML(room, { showTargetOpp = false } = {}) {
  const joined = isRoomJoinedByUser(room);
  const pending = isRoomPendingByUser(room);
  const leaderPerson = {
    email: room.leaderEmail,
    friendKey: room.leaderEmail || room.leaderName,
    name: room.leaderName
  };
  const leaderBtnState = getFriendActionHtmlAndClass(leaderPerson, {
    friendLabel: "Chat Teman",
    showUnread: false
  });
  const isSelfLeader = Boolean(
    state.user && room.leaderEmail && room.leaderEmail.toLowerCase() === state.user.email.toLowerCase()
  );
  const msgCount = (state.roomMessages[room.id] || []).length;
  const unreadCount = getRoomUnreadCount(room.id);
  const bioText = room.bio || room.note || "Mencari rekan tim yang siap berkolaborasi.";
  const shortLeader = formatShortLeaderName(room.leaderName);
  const shortUniv = formatShortUniv(room.leaderUniv);
  const leaderPhoto = resolveLeaderPhoto(room.leaderEmail, room.leaderPhotoUrl);
  const joinRequests = Array.isArray(room.joinRequests) ? room.joinRequests : [];
  const pendingRequestsCount = joinRequests.filter((rq) => (rq.status || "pending") === "pending").length;
  const invitedList = Array.isArray(room.invitedList) ? room.invitedList : [];
  const isExpanded = expandedRequestsRoomIds.has(room.id);
  const chatOpen = Boolean(room.chatOpen);
  const isClosed = room.status === "closed";

  const joinedEmails = Array.isArray(room.joinedEmails) ? room.joinedEmails : [];
  const kickableMembers = joinedEmails.filter(
    (e) => e && (!room.leaderEmail || e.toLowerCase() !== room.leaderEmail.toLowerCase())
  );

  const memberProfilesList = Array.isArray(room.memberProfiles)
    ? room.memberProfiles
    : Array.isArray(room.member_profiles)
    ? room.member_profiles
    : [];

  const memberDisplayName = (email) => {
    const lower = String(email || "").toLowerCase().trim();
    const mp = memberProfilesList.find((m) => String(m.email || "").toLowerCase().trim() === lower);
    if (mp?.name) return mp.name;
    const cached = findCachedProfileByEmail(lower);
    if (cached?.name) return cached.name;
    const req = joinRequests.find((rq) => String(rq.email || "").toLowerCase() === lower);
    if (req?.name) return req.name;
    const inv = invitedList.find((iv) => String(iv.friendKey || "").toLowerCase() === lower);
    if (inv?.name) return inv.name;
    return String(email).split("@")[0];
  };

  const memberPhoto = (email) => {
    const lower = String(email || "").toLowerCase().trim();
    const mp = memberProfilesList.find((m) => String(m.email || "").toLowerCase().trim() === lower);
    return resolveLeaderPhoto(lower, mp?.photoUrl || "");
  };

  return `
    <article class="room-elongated-card motion-card" data-room-card="${escapeHTML(room.id)}">
      <div class="room-elongated-main">
        <div class="room-elongated-avatar-col ${room.leaderEmail ? "is-profile-clickable" : ""}" ${room.leaderEmail ? `data-view-user-profile="${escapeHTML(room.leaderEmail)}"` : ""} title="Lihat profil ${escapeHTML(room.leaderName)} (${escapeHTML(room.leaderUniv)})">
          ${renderLeaderAvatarHTML(room.leaderName, leaderPhoto, "#0E1B48", room.leaderEmail)}
        </div>

        <div class="room-elongated-info">
          <div class="room-elongated-top" style="justify-content: flex-start; align-items: center; gap: 0.65rem; flex-wrap: wrap;">
            <div class="room-elongated-title-wrap">
              <h3 class="room-elongated-name">${escapeHTML(room.roomName)}</h3>
              <span class="room-elongated-leader-inline ${room.leaderEmail ? "is-profile-clickable" : ""}" ${room.leaderEmail ? `data-view-user-profile="${escapeHTML(room.leaderEmail)}"` : ""} title="Lihat profil ${escapeHTML(room.leaderName)}">
                Ketua: <strong>${escapeHTML(shortLeader)}</strong> · ${escapeHTML(shortUniv)}
              </span>
            </div>

            <div class="room-elongated-badges">
              ${
                showTargetOpp && room.category
                  ? `<span class="cat-kicker ${getCategoryClass(room.category)}">${escapeHTML(room.category)}</span>`
                  : ""
              }
              <span class="opp-detail-slot-pill">Slot ${room.slotsFilled}/${room.slotsTotal}</span>
              ${isClosed ? `<span class="room-chat-status-pill is-locked">Room Ditutup</span>` : ""}
              <span class="room-chat-status-pill ${chatOpen ? "is-open" : "is-locked"}">
                <span>${chatOpen ? "Chat Terbuka" : "Chat Terkunci"}</span>
              </span>
            </div>
          </div>

          ${
            showTargetOpp && room.oppTitle
              ? `<p class="room-elongated-target">Lomba/Event: <strong>${escapeHTML(room.oppTitle)}</strong></p>`
              : ""
          }

          <p class="room-elongated-bio">${escapeHTML(bioText)}</p>

          <div class="room-elongated-roles-row">
            <span class="room-roles-label">Dicari:</span>
            <div class="skills-wrap" style="margin:0;">
              ${(room.neededRoles || []).map((r) => `<span class="skill-tag">${escapeHTML(r)}</span>`).join("")}
            </div>
            ${
              invitedList.length
                ? `<span class="room-invited-pill">${invitedList.length} Diundang</span>`
                : ""
            }
          </div>

          ${
            isSelfLeader && kickableMembers.length
              ? `
                <div class="room-members-manage-box">
                  <p class="room-members-manage-label">Anggota Tim (${kickableMembers.length})</p>
                  <div class="room-member-chips">
                    ${kickableMembers
                      .map(
                        (mEmail) => `
                        <span class="room-member-chip">
                          ${renderSmallAvatarHTML(memberDisplayName(mEmail), memberPhoto(mEmail), {
                            bgColor: "#0E1B48",
                            className: "room-member-chip-avatar",
                            email: mEmail
                          })}
                          <span class="is-profile-clickable" data-view-user-profile="${escapeHTML(mEmail)}" title="Lihat profil ${escapeHTML(memberDisplayName(mEmail))}">${escapeHTML(memberDisplayName(mEmail))}</span>
                          <button type="button" class="btn-kick-member" data-room-kick-member="${escapeHTML(room.id)}" data-member-email="${escapeHTML(mEmail)}" title="Keluarkan ${escapeHTML(memberDisplayName(mEmail))}">Keluarkan</button>
                        </span>
                      `
                      )
                      .join("")}
                  </div>
                </div>
              `
              : ""
          }

          ${
            isSelfLeader && joinRequests.length
              ? `
                <div class="room-requests-drawer">
                  <button type="button" class="btn-toggle-letters" data-toggle-room-letters="${escapeHTML(room.id)}" aria-expanded="${isExpanded ? "true" : "false"}">
                    <span>${pendingRequestsCount ? `${pendingRequestsCount} Permintaan Masuk` : `${joinRequests.length} Riwayat Cover Letter`}</span>
                    <span class="letters-toggle-arrow">
                      <span class="letters-toggle-label">${isExpanded ? "Tutup" : "Lihat"}</span>
                      <svg class="dropdown-chevron-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                    </span>
                  </button>
                  <div class="room-letters-list ${isExpanded ? "" : "hidden"}">
                    ${joinRequests
                      .map((req) => {
                        const reqStatus = String(req.status || "pending").toLowerCase();
                        const isDecided = reqStatus === "accepted" || reqStatus === "rejected";
                        return `
                      <div class="room-letter-item">
                        <div class="room-letter-head">
                          <div class="friend-row-info ${req.email ? "is-profile-clickable" : ""}" ${req.email ? `data-view-user-profile="${escapeHTML(req.email)}"` : ""}>
                            ${renderSmallAvatarHTML(req.name, req.photoUrl || findCachedProfileByEmail(req.email)?.photoUrl || "", {
                              bgColor: "#7A426E",
                              className: "opener-avatar",
                              email: req.email,
                              style: "margin-left:0;"
                            })}
                            <div>
                              <strong>${escapeHTML(req.name)}</strong>
                              <span style="display:block;">${escapeHTML(formatShortUniv(req.univ))} • ${escapeHTML(req.role || "Anggota")}</span>
                            </div>
                          </div>
                          ${
                            req.email
                              ? `<button type="button" class="btn-inline-add" data-view-user-profile="${escapeHTML(req.email)}">Lihat Profil</button>`
                              : ""
                          }
                        </div>
                        <p class="room-letter-body">"${escapeHTML(req.letter)}"</p>
                        <div class="room-letter-actions">
                          ${
                            isDecided
                              ? `<span class="room-letter-status-pill is-${escapeHTML(reqStatus)}">${reqStatus === "accepted" ? "Disetujui" : "Ditolak"}</span>`
                              : `
                                <button type="button" class="btn-letter-accept" data-decide-room-req="accepted" data-room-id="${escapeHTML(room.id)}" data-req-id="${escapeHTML(req.id || "")}">Setujui</button>
                                <button type="button" class="btn-letter-reject" data-decide-room-req="rejected" data-room-id="${escapeHTML(room.id)}" data-req-id="${escapeHTML(req.id || "")}">Tolak</button>
                              `
                          }
                        </div>
                      </div>
                    `;
                      })
                      .join("")}
                  </div>
                </div>
              `
              : ""
          }
        </div>
      </div>

      <div class="room-elongated-actions">
        <button type="button" class="btn-chat-room ${chatOpen ? "" : "is-locked-btn"}" data-room-chat-btn="${escapeHTML(room.id)}">
          <span>Group Chat</span>
          ${
            unreadCount > 0
              ? `<span class="chat-unread-badge" title="Pesan belum dibaca">${unreadCount}</span>`
              : `<span class="chat-badge-count">${msgCount}</span>`
          }
        </button>
        ${
          isSelfLeader
            ? `
              <button type="button" class="btn-chat-lock-toggle ${chatOpen ? "" : "is-unlock"}" data-room-toggle-chat="${escapeHTML(room.id)}">
                <span>${chatOpen ? "Kunci Chat" : "Buka Chat"}</span>
              </button>
              <button type="button" class="btn-friend-mini" data-room-invite-btn="${escapeHTML(room.id)}">+ Invite Teman</button>
              <button type="button" class="btn-room-role-action" data-room-edit-btn="${escapeHTML(room.id)}">Edit Room</button>
              <button type="button" class="btn-room-role-action is-danger" data-room-delete-btn="${escapeHTML(room.id)}">Hapus</button>
            `
            : `
           ${
             joined
               ? `<button type="button" class="btn-room-role-action is-danger" data-room-leave-btn="${escapeHTML(room.id)}">Keluar Room</button>`
               : `<button type="button" class="btn-request-join ${pending ? "requested" : ""}" data-room-join-btn="${escapeHTML(room.id)}" ${pending ? "disabled" : ""}>
                   ${pending ? "Menunggu Persetujuan" : "Request to Join"}
                 </button>`
           }
         `
        }
      </div>
    </article>
  `;
}

function openEditRoomModal(roomId) {
  const room = state.rooms.find((r) => r.id === roomId);
  if (!room) return;
  requireAuth("Masuk dengan SSO UI untuk mengedit Team Room.", () => {
    const errEl = document.getElementById("edit-room-error");
    if (errEl) {
      errEl.textContent = "";
      errEl.classList.add("hidden");
    }
    document.getElementById("edit-room-id").value = room.id;
    document.getElementById("edit-room-name").value = room.roomName || "";
    document.getElementById("edit-room-roles").value = (room.neededRoles || []).join(", ");
    document.getElementById("edit-room-slots").value = String(room.slotsTotal || 3);
    document.getElementById("edit-room-status").value = room.status === "closed" ? "closed" : "open";
    document.getElementById("edit-room-bio").value = room.bio || room.note || "";
    openModal("modal-edit-room");
  });
}

async function deleteRoom(roomId) {
  const room = state.rooms.find((r) => r.id === roomId);
  if (!room || !state.user) return;
  const confirmed = await showDeleteConfirmModal(
    room.roomName,
    "HAPUS ROOM",
    `Team Room "${room.roomName}" beserta seluruh riwayat pesannya akan dihapus permanen. Lanjutkan?`
  );
  if (!confirmed) return;

  try {
    const res = await fetch(
      `/api/rooms/${encodeURIComponent(roomId)}?email=${encodeURIComponent(state.user.email)}`,
      {
        method: "DELETE",
        credentials: "same-origin",
        headers: { "X-User-Email": state.user.email }
      }
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showToast(data.error || "Gagal menghapus Team Room.");
      return;
    }
    state.rooms = state.rooms.filter((r) => r.id !== roomId);
    state.joinedRoomIds.delete(roomId);
    state.pendingRoomIds.delete(roomId);
    delete state.roomMessages[roomId];
    if (state.activeChat?.type === "room" && state.activeChat.targetId === roomId) {
      leaveChatPage();
    }
    showToast("Team Room berhasil dihapus.");
    triggerPandaTransition(
      "delete",
      "Menghapus Team Room...",
      () => {
        renderRooms();
        renderOpportunities();
        if (state.activeTab === "opp-detail" && state.selectedOppId) {
          const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
          if (opp && typeof refreshOppRoomsSectionOnly === "function") refreshOppRoomsSectionOnly(opp);
        }
        fetchNotifications();
      },
      { subtitle: `Panda lagi beresin data room "${room.roomName}"...` }
    );
  } catch (_err) {
    showToast("Gagal terhubung ke server.");
  }
}

async function kickRoomMember(roomId, memberEmail, onUpdated) {
  if (!state.user || !roomId || !memberEmail) return;
  const confirmed = await showDeleteConfirmModal(
    memberEmail,
    "KELUARKAN ANGGOTA",
    `Keluarkan ${memberEmail} dari Team Room ini?`
  );
  if (!confirmed) return;

  try {
    const res = await fetch(`/api/rooms/${encodeURIComponent(roomId)}/kick`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        leaderEmail: state.user.email,
        email: memberEmail,
        memberEmail
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showToast(data.error || "Gagal mengeluarkan anggota.");
      return;
    }
    const rawRoom = data.room || (data.id && data.title ? data : null);
    if (rawRoom) {
      const normalized = normalizeClientRoom(rawRoom);
      const idx = state.rooms.findIndex((r) => r.id === normalized.id);
      if (idx >= 0) state.rooms[idx] = normalized;
    } else {
      await bootstrapFromServer();
    }
    if (Array.isArray(data.messages)) {
      state.roomMessages[roomId] = mergeChatMessagesUnique(
        data.messages.map(normalizeChatMessage).filter(Boolean),
        []
      );
    }
    showToast("Anggota telah dikeluarkan dan jumlah slot diperbarui.");
    fetchNotifications();
    if (typeof onUpdated === "function") onUpdated();
    if (state.activeTab === "rooms" && onUpdated !== renderRooms) renderRooms();
    if (state.activeTab === "opp-detail" && state.selectedOppId) {
      const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
      if (opp && typeof refreshOppRoomsSectionOnly === "function") refreshOppRoomsSectionOnly(opp);
    }
  } catch (_err) {
    showToast("Gagal terhubung ke server.");
  }
}

async function leaveRoom(roomId, onUpdated) {
  if (!state.user || !roomId) return;
  const room = state.rooms.find((r) => r.id === roomId);
  const confirmed = await showDeleteConfirmModal(
    room?.roomName || "Team Room",
    "KELUAR ROOM",
    `Yakin ingin keluar dari Team Room "${room?.roomName || ""}"?`
  );
  if (!confirmed) return;

  try {
    const res = await fetch(`/api/rooms/${encodeURIComponent(roomId)}/leave`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userEmail: state.user.email })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showToast(data.error || "Gagal keluar dari room.");
      return;
    }
    state.joinedRoomIds.delete(roomId);
    state.pendingRoomIds.delete(roomId);
    const rawRoom = data.room || (data.id && data.title ? data : null);
    if (rawRoom) {
      const normalized = normalizeClientRoom(rawRoom);
      const idx = state.rooms.findIndex((r) => r.id === normalized.id);
      if (idx >= 0) state.rooms[idx] = normalized;
    } else {
      await bootstrapFromServer();
    }
    if (Array.isArray(data.messages)) {
      state.roomMessages[roomId] = mergeChatMessagesUnique(
        data.messages.map(normalizeChatMessage).filter(Boolean),
        []
      );
    }
    if (state.activeChat?.type === "room" && state.activeChat.targetId === roomId) {
      leaveChatPage();
    }
    showToast("Kamu telah keluar dari Team Room.");
    fetchNotifications();
    if (typeof onUpdated === "function") onUpdated();
    if (state.activeTab === "rooms" && onUpdated !== renderRooms) renderRooms();
    if (state.activeTab === "opp-detail" && state.selectedOppId) {
      const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
      if (opp && typeof refreshOppRoomsSectionOnly === "function") refreshOppRoomsSectionOnly(opp);
    }
  } catch (_err) {
    showToast("Gagal terhubung ke server.");
  }
}

async function loadLeaderRoomRequestsFromApi() {
  if (!ENABLE_BACKEND_SYNC || !state.user?.email) return;
  const myEmail = state.user.email.toLowerCase().trim();
  const leaderRooms = state.rooms.filter(
    (r) => String(r.leaderEmail || "").toLowerCase().trim() === myEmail
  );
  if (!leaderRooms.length) return;
  try {
    let updated = false;
    await Promise.all(
      leaderRooms.map(async (room) => {
        try {
          const res = await fetch(
            `/api/rooms/${encodeURIComponent(room.id)}/requests?email=${encodeURIComponent(state.user.email)}`,
            { credentials: "same-origin" }
          );
          if (!res.ok) return;
          const data = await res.json();
          const reqs = Array.isArray(data.results) ? data.results : Array.isArray(data) ? data : [];
          const nextRequests = reqs.map((rq) => ({
            id: rq.id != null ? String(rq.id) : "",
            email: String(rq.applicant_email || rq.requester_email || rq.email || "").toLowerCase().trim(),
            name:
              rq.applicant_name ||
              rq.requester_name ||
              rq.name ||
              String(rq.applicant_email || rq.requester_email || "Mahasiswa").split("@")[0],
            univ: rq.applicant_univ || rq.univ || "Universitas Indonesia",
            photoUrl: rq.applicant_photo_url || "",
            role: rq.desired_role || rq.role || "Anggota",
            letter: rq.cover_letter || rq.letter || "",
            status: rq.status || "pending"
          }));
          if (JSON.stringify(room.joinRequests || []) !== JSON.stringify(nextRequests)) {
            room.joinRequests = nextRequests;
            updated = true;
          }
        } catch (_err) {}
      })
    );
    if (updated) {
      if (state.activeTab === "rooms") renderRooms({ animate: false });
      if (state.activeTab === "opp-detail" && state.selectedOppId) {
        const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
        if (opp && typeof refreshOppRoomsSectionOnly === "function") refreshOppRoomsSectionOnly(opp);
      }
    }
  } catch (_err) {}
}

async function loadInvitesFromApi() {
  if (!ENABLE_BACKEND_SYNC || !state.user?.email) {
    state.pendingInvites = [];
    renderIncomingInvites();
    return;
  }
  try {
    const res = await fetch(
      `/api/invites?email=${encodeURIComponent(state.user.email)}&status=pending`,
      { credentials: "same-origin" }
    );
    if (!res.ok) return;
    const data = await res.json();
    const nextInvites = Array.isArray(data.results) ? data.results : Array.isArray(data) ? data : [];
    if (JSON.stringify(state.pendingInvites || []) !== JSON.stringify(nextInvites)) {
      state.pendingInvites = nextInvites;
      renderIncomingInvites();
    }
  } catch (_err) {}
}

function renderIncomingInvites() {
  const sec = document.getElementById("invites-incoming-section");
  const listEl = document.getElementById("incoming-invites-list");
  const countEl = document.getElementById("incoming-invites-count");
  if (!sec || !listEl) return;

  const pending = Array.isArray(state.pendingInvites)
    ? state.pendingInvites.filter((i) => (i.status || "pending") === "pending")
    : [];

  if (!state.user || !pending.length) {
    sec.classList.add("hidden");
    listEl.innerHTML = "";
    if (countEl) countEl.textContent = "0";
    return;
  }

  sec.classList.remove("hidden");
  if (countEl) countEl.textContent = String(pending.length);

  listEl.innerHTML = pending
    .map((inv) => {
      const inviterEmail = inv.invited_by_email || "";
      const inviterName = inv.leader_name || inv.invited_by_name || inviterEmail || inv.invited_by || "Ketua Tim";
      const inviterPhoto = resolveLeaderPhoto(inviterEmail, inv.leader_photo_url || inv.invited_by_photo_url || "");
      return `
      <div class="invite-row" data-invite-id="${escapeHTML(inv.id)}">
        <div class="invite-row-info-with-avatar ${inviterEmail ? "is-profile-clickable" : ""}" ${inviterEmail ? `data-view-user-profile="${escapeHTML(inviterEmail)}"` : ""}>
          ${renderSmallAvatarHTML(inviterName, inviterPhoto, {
            bgColor: "#0E1B48",
            className: "opener-avatar",
            email: inviterEmail,
            style: "margin-left:0;width:38px;height:38px;font-size:0.8rem;"
          })}
          <div class="invite-row-info">
            <p class="invite-row-title">${escapeHTML(inv.room_title || inv.room_name || "Team Room")}</p>
            <p class="invite-row-meta">Diundang oleh <strong>${escapeHTML(inviterName)}</strong> • ${escapeHTML(inv.room_opp_title || inv.opp_title || "Kompetisi")}</p>
          </div>
        </div>
        <div class="invite-row-actions">
          <button type="button" class="btn-letter-accept" data-respond-invite="accept" data-invite-id="${escapeHTML(inv.id)}">Terima</button>
          <button type="button" class="btn-letter-reject" data-respond-invite="decline" data-invite-id="${escapeHTML(inv.id)}">Tolak</button>
        </div>
      </div>
    `;
    })
    .join("");

  listEl.querySelectorAll("[data-respond-invite]").forEach((btn) => {
    btn.addEventListener("click", () => {
      respondToInvite(btn.dataset.inviteId, btn.dataset.respondInvite);
    });
  });
}

async function respondToInvite(inviteId, action) {
  if (!state.user || !inviteId) return;
  const normalizedAction = action === "accept" ? "accept" : "decline";
  try {
    const res = await fetch(`/api/invites/${encodeURIComponent(inviteId)}/respond`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userEmail: state.user.email,
        action: normalizedAction
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showToast(data.error || "Gagal memproses undangan room.");
      return;
    }
    state.pendingInvites = state.pendingInvites.filter((i) => String(i.id) !== String(inviteId));
    if (data.room) {
      const normalized = normalizeClientRoom(data.room);
      const idx = state.rooms.findIndex((r) => r.id === normalized.id);
      if (idx >= 0) state.rooms[idx] = normalized;
      else state.rooms.unshift(normalized);
      if (normalizedAction === "accept") {
        state.joinedRoomIds.add(normalized.id);
        state.pendingRoomIds.delete(normalized.id);
      }
    } else if (normalizedAction === "accept") {
      if (data.room_id != null) {
        state.joinedRoomIds.add(String(data.room_id));
        state.pendingRoomIds.delete(String(data.room_id));
      }
      await bootstrapFromServer();
    }
    renderIncomingInvites();
    renderRooms();
    fetchNotifications();
    if (state.activeTab === "opp-detail" && state.selectedOppId) {
      const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
      if (opp && typeof refreshOppRoomsSectionOnly === "function") refreshOppRoomsSectionOnly(opp);
    }
    showToast(
      normalizedAction === "accept"
        ? data.already_member
          ? "Kamu sudah tergabung di Team Room ini!"
          : "Undangan diterima! Kamu telah bergabung ke Team Room."
        : "Undangan ditolak."
    );
  } catch (_err) {
    showToast("Gagal terhubung ke server.");
  }
}

async function decideRoomJoinRequest(roomId, reqId, decision, onUpdated) {
  if (!state.user || !roomId || !reqId) return;
  try {
    const res = await fetch(`/api/rooms/${encodeURIComponent(roomId)}/requests/${encodeURIComponent(reqId)}/decide`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        leaderEmail: state.user.email,
        action: decision,
        decision
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showToast(data.error || "Gagal memproses permintaan bergabung.");
      return;
    }
    if (data.room) {
      const normalized = normalizeClientRoom(data.room);
      const idx = state.rooms.findIndex((r) => r.id === normalized.id);
      if (idx >= 0) state.rooms[idx] = normalized;
    } else {
      await bootstrapFromServer();
      await loadLeaderRoomRequestsFromApi();
    }
    if (Array.isArray(data.messages)) {
      state.roomMessages[roomId] = mergeChatMessagesUnique(
        data.messages.map(normalizeChatMessage).filter(Boolean),
        []
      );
    }
    showToast(decision === "accepted" ? "Anggota disetujui & masuk ke Team Room!" : "Permintaan bergabung ditolak.");
    fetchNotifications();
    if (typeof onUpdated === "function") onUpdated();
    if (state.activeTab === "rooms" && onUpdated !== renderRooms) renderRooms();
    if (state.activeTab === "opp-detail" && state.selectedOppId) {
      const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
      if (opp && typeof refreshOppRoomsSectionOnly === "function") refreshOppRoomsSectionOnly(opp);
    }
  } catch (_err) {
    showToast("Gagal terhubung ke server.");
  }
}

function bindElongatedRoomCardEvents(container, onUpdated) {
  if (!container) return;

  container.querySelectorAll("[data-room-join-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sendJoinRoomRequest(btn.dataset.roomJoinBtn, onUpdated);
    });
  });

  container.querySelectorAll("[data-room-chat-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openRoomChatModal(btn.dataset.roomChatBtn);
    });
  });

  container.querySelectorAll("[data-room-toggle-chat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleRoomChatAccess(btn.dataset.roomToggleChat);
    });
  });

  container.querySelectorAll("[data-room-invite-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openInviteFriendsModal(btn.dataset.roomInviteBtn);
    });
  });

  container.querySelectorAll("[data-room-edit-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openEditRoomModal(btn.dataset.roomEditBtn);
    });
  });

  container.querySelectorAll("[data-room-delete-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      deleteRoom(btn.dataset.roomDeleteBtn);
    });
  });

  container.querySelectorAll("[data-room-kick-member]").forEach((btn) => {
    btn.addEventListener("click", () => {
      kickRoomMember(btn.dataset.roomKickMember, btn.dataset.memberEmail, onUpdated);
    });
  });

  container.querySelectorAll("[data-room-leave-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      leaveRoom(btn.dataset.roomLeaveBtn, onUpdated);
    });
  });

  container.querySelectorAll("[data-toggle-room-letters]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.toggleRoomLetters;
      const willExpand = !expandedRequestsRoomIds.has(id);
      if (willExpand) expandedRequestsRoomIds.add(id);
      else expandedRequestsRoomIds.delete(id);

      const drawer = btn.closest(".room-requests-drawer");
      const listEl = drawer?.querySelector(".room-letters-list");
      const labelEl = btn.querySelector(".letters-toggle-label");
      const arrowEl = btn.querySelector(".letters-toggle-arrow");
      btn.setAttribute("aria-expanded", willExpand ? "true" : "false");
      if (listEl) {
        listEl.classList.toggle("hidden", !willExpand);
        if (labelEl) labelEl.textContent = willExpand ? "Tutup" : "Lihat";
        else if (arrowEl) arrowEl.textContent = willExpand ? "Tutup" : "Lihat";
      } else if (typeof onUpdated === "function") {
        onUpdated();
      }
    });
  });

  container.querySelectorAll("[data-decide-room-req]").forEach((btn) => {
    btn.addEventListener("click", () => {
      decideRoomJoinRequest(btn.dataset.roomId, btn.dataset.reqId, btn.dataset.decideRoomReq, onUpdated);
    });
  });

  container.querySelectorAll("[data-room-friend-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const room = state.rooms.find((r) => r.id === btn.dataset.roomFriendBtn);
      if (!room) return;
      const leaderPerson = {
        email: room.leaderEmail,
        friendKey: room.leaderEmail || room.leaderName,
        name: room.leaderName,
        univ: room.leaderUniv,
        major: `Ketua Room: ${room.roomName}`,
        skills: room.neededRoles || []
      };
      handleFriendActionClick(leaderPerson);
    });
  });
}

function renderRooms({ animate = true } = {}) {
  renderIncomingInvites();
  const grid = document.getElementById("rooms-grid");
  if (!grid) return;
  grid.classList.add("rooms-list-elongated");
  if (!state.user) {
    grid.innerHTML = `<p class="empty-state-text">Masuk dengan SSO UI terlebih dahulu untuk melihat Team Room yang sudah disetujui untuk akunmu.</p>`;
    return;
  }

  const approvedRooms = state.rooms.filter((room) => isRoomApprovedForUser(room));
  grid.innerHTML = approvedRooms.length
    ? approvedRooms.map((room) => buildElongatedActiveRoomCardHTML(room, { showTargetOpp: true })).join("")
    : `
      <div class="empty-state-clean">
        <p>Belum ada Team Room yang disetujui untuk akunmu. Ajukan Request to Join pada detail lomba atau buat room baru.</p>
      </div>
    `;

  if (animate && window.SinfoMotion) window.SinfoMotion.animateCards(grid, ".motion-card", true);
  bindElongatedRoomCardEvents(grid, () => renderRooms({ animate: false }));
}

function renderFriendsPage() {
  const myList = document.getElementById("friends-page-my-list");
  const findList = document.getElementById("friends-page-find-list");
  const totalCountEl = document.getElementById("friends-page-total-count");
  const myBadgeEl = document.getElementById("friends-page-my-badge");

  if (totalCountEl) totalCountEl.textContent = String(state.friends.length);
  if (myBadgeEl) myBadgeEl.textContent = String(state.friends.length);

  if (myList) {
    let nextMyHtml = "";
    if (!state.user) {
      nextMyHtml = `<p class="empty-state-text">Masuk dengan SSO UI untuk menyimpan dan mengelola daftar temanmu.</p>`;
    } else {
      const myQuery = (document.getElementById("friends-page-my-search")?.value || "").toLowerCase().trim();
      const filteredFriends = state.friends.filter(
        (f) =>
          !myQuery ||
          f.name.toLowerCase().includes(myQuery) ||
          (f.univ || "").toLowerCase().includes(myQuery) ||
          (f.major || "").toLowerCase().includes(myQuery) ||
          (f.skills || []).some((s) => s.toLowerCase().includes(myQuery))
      );

      nextMyHtml = filteredFriends.length
        ? filteredFriends
            .map((f) => {
              const unreadDm = getDmUnreadCount(f.friendKey);
              return `
              <div class="friend-row-card">
                <div class="friend-row-info is-profile-clickable" data-view-user-profile="${escapeHTML(f.email || f.friendKey)}" title="Lihat profil ${escapeHTML(f.name)}">
                  ${renderSmallAvatarHTML(f.name, f.photoUrl, {
                    bgColor: "#0E1B48",
                    className: "opener-avatar",
                    email: f.email || f.friendKey,
                    style: "margin-left:0;width:36px;height:36px;font-size:0.78rem;"
                  })}
                  <div>
                    <p class="friend-row-name">${escapeHTML(f.name)}</p>
                    <p class="friend-row-sub">${escapeHTML(f.univ)} • ${escapeHTML(f.major)}${f.batch ? ` • ${escapeHTML(f.batch)}` : ""}</p>
                  </div>
                </div>
                <div class="friend-row-actions">
                  <button type="button" class="btn-friend-mini" data-view-user-profile="${escapeHTML(f.email || f.friendKey)}">Profil</button>
                  <button type="button" class="btn-friend-mini" data-page-chat-friend="${escapeHTML(f.friendKey)}">
                    <span>Chat</span>${unreadDm > 0 ? `<span class="chat-unread-badge">${unreadDm}</span>` : ""}
                  </button>
                  <button type="button" class="ach-delete-btn" data-page-remove-friend="${escapeHTML(f.friendKey)}" aria-label="Hapus teman">&times;</button>
                </div>
              </div>
            `;
            })
            .join("")
        : `<p class="empty-state-text">${
            state.friends.length
              ? "Tidak ada teman yang cocok dengan kata kunci pencarianmu."
              : "Belum ada teman ditambahkan. Cari mahasiswa pada panel di samping untuk mulai terhubung."
          }</p>`;
    }

    if (myList._lastRenderHtml !== nextMyHtml) {
      const prevScroll = myList.scrollTop;
      myList.innerHTML = nextMyHtml;
      myList._lastRenderHtml = nextMyHtml;
      myList.scrollTop = prevScroll;

      myList.querySelectorAll("[data-page-chat-friend]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const f = state.friends.find((x) => x.friendKey === btn.dataset.pageChatFriend);
          if (f) openFriendChatModal(f);
        });
      });

      myList.querySelectorAll("[data-page-remove-friend]").forEach((btn) => {
        btn.addEventListener("click", () => {
          removeFriendByKey(btn.dataset.pageRemoveFriend);
        });
      });
    }
  }

  if (findList) {
    const query = (document.getElementById("friends-page-find-search")?.value || "").toLowerCase().trim();
    const peers = getDiscoverablePeers().filter((p) => {
      if (isFriend(p.friendKey) || p.friend_status === "accepted") return false;
      return (
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.univ.toLowerCase().includes(query) ||
        p.major.toLowerCase().includes(query) ||
        p.friendKey.toLowerCase().includes(query) ||
        (p.skills || []).some((s) => s.toLowerCase().includes(query))
      );
    });

    const nextFindHtml = peers.length
      ? peers
          .map((p) => {
            const btnState = getFriendActionHtmlAndClass(p, { friendLabel: "Chat", showUnread: true });
            return `
              <div class="friend-row-card">
                <div class="friend-row-info is-profile-clickable" data-view-user-profile="${escapeHTML(p.email || p.friendKey)}" title="Lihat profil ${escapeHTML(p.name)}">
                  ${renderSmallAvatarHTML(p.name, p.photoUrl, {
                    bgColor: "#7A426E",
                    className: "opener-avatar",
                    email: p.email || p.friendKey,
                    style: "margin-left:0;width:36px;height:36px;font-size:0.78rem;"
                  })}
                  <div>
                    <p class="friend-row-name">${escapeHTML(p.name)}</p>
                    <p class="friend-row-sub">${escapeHTML(p.univ)} • ${escapeHTML(p.major)}</p>
                  </div>
                </div>
                <div class="friend-row-actions">
                  <button type="button" class="btn-friend-mini" data-view-user-profile="${escapeHTML(p.email || p.friendKey)}">Profil</button>
                  <button type="button" class="btn-friend-mini ${btnState.extraClass}" data-page-add-peer="${escapeHTML(p.friendKey)}" ${btnState.disabledAttr}>
                    ${btnState.html}
                  </button>
                </div>
              </div>
            `;
          })
          .join("")
      : `<p class="empty-state-text">Tidak ditemukan rekan mahasiswa yang sesuai.</p>`;

    if (findList._lastRenderHtml !== nextFindHtml) {
      const prevScroll = findList.scrollTop;
      findList.innerHTML = nextFindHtml;
      findList._lastRenderHtml = nextFindHtml;
      findList.scrollTop = prevScroll;

      findList.querySelectorAll("[data-page-add-peer]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const peer = getDiscoverablePeers().find((p) => p.friendKey === btn.dataset.pageAddPeer);
          if (!peer) return;
          handleFriendActionClick(peer);
        });
      });
    }
  }
}

async function loadSmartMatchFromApi({ silent = false } = {}) {
  if (!ENABLE_BACKEND_SYNC || !state.user?.email) {
    state.matchLoadedFromApi = false;
    state.matchLoading = false;
    state.matchCandidates = [];
    state.incomingMatchInvites = [];
    state.sentMatchInvites = [];
    renderIncomingMatchInvites();
    return;
  }
  const wasLoaded = Boolean(state.matchLoadedFromApi);
  if (!wasLoaded) {
    state.matchLoading = true;
  }
  const prevCandidatesSnap = JSON.stringify(state.matchCandidates || []);
  const prevIncomingSnap = JSON.stringify(state.incomingMatchInvites || []);
  const prevSentSnap = JSON.stringify(state.sentMatchInvites || []);
  const prevConnectedSnap = JSON.stringify(Array.from(state.connectedCandidateIds || []).sort());
  let fetchSucceeded = false;
  try {
    const [matchRes, invitesRes] = await Promise.all([
      fetch(`/api/match?email=${encodeURIComponent(state.user.email)}`, { credentials: "same-origin" }),
      fetch(`/api/match/invites?email=${encodeURIComponent(state.user.email)}`, { credentials: "same-origin" })
    ]);
    if (matchRes.ok) {
      const mData = await matchRes.json();
      state.matchCandidates = Array.isArray(mData.results) ? mData.results : [];
      state.matchLoadedFromApi = true;
      fetchSucceeded = true;
    }
    if (invitesRes.ok) {
      const iData = await invitesRes.json();
      const incomingList = Array.isArray(iData.received)
        ? iData.received
        : Array.isArray(iData.incoming)
        ? iData.incoming
        : [];
      state.incomingMatchInvites = incomingList;
      state.sentMatchInvites = Array.isArray(iData.sent) ? iData.sent : [];
      state.connectedCandidateIds = new Set();
      state.sentMatchInvites.forEach((inv) => {
        if ((inv.status || "pending") !== "pending") return;
        const toEmail = String(inv.to_email || inv.to_user?.email || "").toLowerCase().trim();
        const toId = inv.to_user?.id != null ? String(inv.to_user.id) : "";
        if (toEmail) state.connectedCandidateIds.add(toEmail);
        if (toId) state.connectedCandidateIds.add(toId);
      });
      fetchSucceeded = true;
    } else if (matchRes.ok) {
      state.connectedCandidateIds = new Set();
      state.matchCandidates.forEach((c) => {
        if (c.match_invite_status !== "pending") return;
        const cEmail = String(c.email || "").toLowerCase().trim();
        const cId = c.user_id != null ? String(c.user_id) : c.id != null ? String(c.id) : "";
        if (cEmail) state.connectedCandidateIds.add(cEmail);
        if (cId) state.connectedCandidateIds.add(cId);
      });
    }
  } catch (_err) {
  } finally {
    state.matchLoading = false;
    const changed =
      !wasLoaded ||
      prevCandidatesSnap !== JSON.stringify(state.matchCandidates || []) ||
      prevIncomingSnap !== JSON.stringify(state.incomingMatchInvites || []) ||
      prevSentSnap !== JSON.stringify(state.sentMatchInvites || []) ||
      prevConnectedSnap !== JSON.stringify(Array.from(state.connectedCandidateIds || []).sort());
    if (changed || (!fetchSucceeded && !wasLoaded)) {
      renderIncomingMatchInvites();
      if (state.activeTab === "match") {
        renderSmartMatch({ animate: !silent && !wasLoaded });
      }
    }
  }
}

function renderIncomingMatchInvites() {
  const sec = document.getElementById("match-invites-incoming-section");
  const listEl = document.getElementById("incoming-match-invites-list");
  const countEl = document.getElementById("incoming-match-invites-count");
  if (!sec || !listEl) return;

  const pending = (Array.isArray(state.incomingMatchInvites) ? state.incomingMatchInvites : []).filter(
    (inv) => (inv.status || "pending") === "pending"
  );
  if (!state.user || !pending.length) {
    sec.classList.add("hidden");
    listEl.innerHTML = "";
    if (countEl) countEl.textContent = "0";
    return;
  }

  sec.classList.remove("hidden");
  if (countEl) countEl.textContent = String(pending.length);

  listEl.innerHTML = pending
    .map((inv) => {
      const from = inv.from_user || {};
      const fromName = from.name || inv.from_email || "Mahasiswa";
      const fromEmail = from.email || inv.from_email || "";
      const fromPhoto = resolveLeaderPhoto(fromEmail, from.photoUrl || from.photo_url || "");
      const fromMeta = [from.univ || "", from.major || ""].filter(Boolean).join(" • ") || "Kolaborasi Tim";
      const oppTitle = inv.opp_title ? ` • ${inv.opp_title}` : "";
      const noteText = inv.message ? `"${inv.message}"` : "Mengajak kamu berkolaborasi di tim lomba/kegiatan.";
      return `
      <div class="invite-row" data-match-invite-id="${escapeHTML(inv.id)}">
        <div class="invite-row-info-with-avatar ${fromEmail ? "is-profile-clickable" : ""}" ${fromEmail ? `data-view-user-profile="${escapeHTML(fromEmail)}"` : ""}>
          ${renderSmallAvatarHTML(fromName, fromPhoto, {
            bgColor: "#7A426E",
            className: "opener-avatar",
            email: fromEmail,
            style: "margin-left:0;width:38px;height:38px;font-size:0.8rem;"
          })}
          <div class="invite-row-info">
            <p class="invite-row-title">${escapeHTML(fromName)}${escapeHTML(oppTitle)}</p>
            <p class="invite-row-meta">${escapeHTML(fromMeta)} — ${escapeHTML(noteText)}</p>
          </div>
        </div>
        <div class="invite-row-actions">
          <button type="button" class="btn-letter-accept" data-respond-match-invite="accept" data-match-invite-id="${escapeHTML(inv.id)}">Terima</button>
          <button type="button" class="btn-letter-reject" data-respond-match-invite="decline" data-match-invite-id="${escapeHTML(inv.id)}">Tolak</button>
        </div>
      </div>
    `;
    })
    .join("");

  listEl.querySelectorAll("[data-respond-match-invite]").forEach((btn) => {
    btn.addEventListener("click", () => {
      respondMatchInvite(btn.dataset.matchInviteId, btn.dataset.respondMatchInvite);
    });
  });
}

async function respondMatchInvite(inviteId, action) {
  if (!state.user || !inviteId) return;
  const normalizedAction = action === "accept" ? "accept" : "decline";
  try {
    const res = await fetch(`/api/match/invites/${encodeURIComponent(inviteId)}/respond`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userEmail: state.user.email,
        action: normalizedAction
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showToast(data.error || "Gagal memproses ajakan kolaborasi.");
      return;
    }
    state.incomingMatchInvites = state.incomingMatchInvites.filter((i) => String(i.id) !== String(inviteId));
    renderIncomingMatchInvites();

    let createdRoom = null;
    if (normalizedAction === "accept") {
      if (data.room) {
        createdRoom = normalizeClientRoom(data.room);
        if (createdRoom) {
          if (!state.rooms.some((r) => r.id === createdRoom.id)) {
            state.rooms.unshift(createdRoom);
          }
          state.joinedRoomIds.add(createdRoom.id);
          if (Array.isArray(data.messages)) {
            state.roomMessages[createdRoom.id] = mergeChatMessagesUnique(
              data.messages.map(normalizeChatMessage).filter(Boolean),
              []
            );
          }
        }
      }
      await Promise.all([loadSmartMatchFromApi(), loadFriendsFromApi()]);
      loadInvitesFromApi();
      loadLeaderRoomRequestsFromApi();
      fetchNotifications();
      fetchChatUnread();
      const friendAdded = data.friendAdded !== false;
      showToast(
        createdRoom
          ? friendAdded
            ? `Ajakan diterima! Otomatis berteman & tim "${createdRoom.roomName}" dibuat.`
            : `Ajakan diterima! Tim baru "${createdRoom.roomName}" telah dibuat.`
          : friendAdded
          ? "Ajakan kolaborasi diterima & otomatis berteman!"
          : "Ajakan kolaborasi diterima & tim baru dibuat!"
      );
      if (createdRoom) {
        switchTab("rooms", false);
      }
    } else {
      await loadSmartMatchFromApi();
      fetchNotifications();
      showToast("Ajakan kolaborasi ditolak.");
    }
  } catch (_err) {
    showToast("Gagal terhubung ke server.");
  }
}

function openSmartMatchWarningDialog({ cand, alreadyFriends }) {
  const modal = document.getElementById("modal-smartmatch-warning");
  if (!modal) {
    return Promise.resolve(true);
  }

  // Cancel any previous unresolved dialog cleanly before opening a new one
  settleSmartMatchWarning(false);

  const candName = String(cand?.name || "Kandidat").trim() || "Kandidat";
  const candUniv = String(cand?.univ || "").trim();

  const windowTitleEl = document.getElementById("sm-warn-window-title");
  const bubbleTextEl = document.getElementById("sm-warn-bubble-text");
  const statusChipEl = document.getElementById("sm-warn-status-chip");
  const targetNameEl = document.getElementById("sm-warn-target-name");
  const cancelBtn = document.getElementById("sm-warn-cancel-btn");
  const confirmBtn = document.getElementById("sm-warn-confirm-btn");
  const closeXBtn = document.getElementById("sm-warn-close-x");

  if (windowTitleEl) windowTitleEl.textContent = "Panda Warning";

  if (alreadyFriends) {
    if (bubbleTextEl) {
      bubbleTextEl.textContent = `Kalian sudah berteman! Jika ${candName} menerima ajakan, sistem langsung membuat Team Room baru~`;
    }
    if (statusChipEl) {
      statusChipEl.classList.add("is-friend");
      statusChipEl.textContent = "Status: Sudah Berteman";
    }
    if (confirmBtn) confirmBtn.textContent = "Kirim Ajakan & Buat Room";
  } else {
    if (bubbleTextEl) {
      bubbleTextEl.textContent = `Belum berteman dengan ${candName}! Jika diterima, kalian otomatis add teman & dibuatkan Team Room baru!`;
    }
    if (statusChipEl) {
      statusChipEl.classList.remove("is-friend");
      statusChipEl.textContent = "Status: Belum Berteman";
    }
    if (confirmBtn) confirmBtn.textContent = "Setuju, Add Teman & Ajak";
  }

  if (targetNameEl) {
    targetNameEl.textContent = candUniv ? `${candName} • ${candUniv}` : candName;
  }

  return new Promise((resolve) => {
    pendingSmartMatchWarningResolve = resolve;

    const finish = (accepted) => {
      if (confirmBtn) confirmBtn.onclick = null;
      if (cancelBtn) cancelBtn.onclick = null;
      if (closeXBtn) closeXBtn.onclick = null;
      settleSmartMatchWarning(accepted);
      if (!modal.classList.contains("hidden")) {
        closeModal("modal-smartmatch-warning");
      }
    };

    if (confirmBtn) confirmBtn.onclick = () => finish(true);
    if (cancelBtn) cancelBtn.onclick = () => finish(false);
    if (closeXBtn) closeXBtn.onclick = () => finish(false);

    openModal("modal-smartmatch-warning");

    const dialogWin = modal.querySelector(".tk-dialog-window");
    const bubbleEl = document.getElementById("sm-warn-panda-bubble");
    const stageEl = modal.querySelector(".tk-panda-stage");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (dialogWin && window.gsap && !reduced) {
      window.gsap.fromTo(
        dialogWin,
        { opacity: 0, y: 18, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: "back.out(1.4)", clearProps: "transform,opacity" }
      );
      if (bubbleEl) {
        window.gsap.fromTo(
          bubbleEl,
          { opacity: 0, y: 8, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.34, delay: 0.08, ease: "back.out(1.7)", clearProps: "transform,opacity" }
        );
      }
      if (stageEl) {
        window.gsap.fromTo(
          stageEl,
          { opacity: 0, y: 10, scale: 0.88 },
          { opacity: 1, y: 0, scale: 1, duration: 0.36, delay: 0.05, ease: "back.out(1.6)", clearProps: "transform,opacity" }
        );
      }
    }

    if (confirmBtn) {
      setTimeout(() => confirmBtn.focus({ preventScroll: true }), 40);
    }
  });
}

async function sendMatchCollaborationInvite(cand) {
  requireAuth("Masuk dengan SSO UI untuk mengajak rekan tim berkolaborasi.", async () => {
    const candKey = String(cand.email || cand.user_id || cand.id || "").toLowerCase().trim();
    if (!candKey) return;

    const pendingIncoming = (Array.isArray(state.incomingMatchInvites) ? state.incomingMatchInvites : []).find((inv) => {
      if ((inv.status || "pending") !== "pending") return false;
      const fromEmail = String(inv.from_user?.email || inv.from_email || "").toLowerCase().trim();
      const fromId = inv.from_user?.id != null ? String(inv.from_user.id) : "";
      return fromEmail === candKey || (cand.user_id != null && fromId === String(cand.user_id));
    }) || (cand.incoming_match_invite_status === "pending" && cand.incoming_match_invite_id ? { id: cand.incoming_match_invite_id } : null);

    if (pendingIncoming?.id) {
      await respondMatchInvite(pendingIncoming.id, "accept");
      return;
    }

    const rel = getFriendRelationship(cand);
    const alreadyFriends =
      rel.status === "accepted" ||
      cand.friend_status === "accepted" ||
      isFriend(cand.email || cand.user_id || cand.id);

    const confirmed = await openSmartMatchWarningDialog({ cand, alreadyFriends });
    if (!confirmed) return;

    try {
      const targetUserId = cand.user_id ?? (typeof cand.id === "number" ? cand.id : null);
      const res = await fetch("/api/match/invite", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: state.user.email,
          ...(targetUserId != null ? { user_id: targetUserId } : {}),
          ...(cand.email ? { email: cand.email } : {}),
          message: `Halo ${cand.name}, yuk kolaborasi tim bersama!`
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data.error || "Gagal mengirim ajakan kolaborasi.");
        if (res.status === 409) {
          await loadSmartMatchFromApi();
          renderSmartMatch();
        }
        return;
      }
      state.connectedCandidateIds.add(candKey);
      if (cand.id != null) state.connectedCandidateIds.add(String(cand.id));
      showToast(`Undangan kolaborasi tim terkirim ke ${cand.name}!`);
      await loadSmartMatchFromApi();
      renderSmartMatch();
    } catch (_err) {
      showToast("Gagal terhubung ke server.");
    }
  });
}

function renderSmartMatch({ animate = true } = {}) {
  renderIncomingMatchInvites();
  const grid = document.getElementById("match-grid");
  if (!grid) return;

  const usingApi = Boolean(state.user && state.matchLoadedFromApi);
  const candidates = usingApi
    ? state.matchCandidates.map((c) => {
        const uid = c.user_id ?? c.id;
        const emailKey = String(c.email || "").toLowerCase().trim();
        const reasons = Array.isArray(c.match_reasons) ? c.match_reasons.filter(Boolean) : [];
        return {
          id: emailKey || String(uid || c.name),
          user_id: uid,
          email: emailKey,
          name: c.name || "Mahasiswa",
          univ: c.univ || "Kampus",
          major: [c.major, c.batch].filter(Boolean).join(" • ") || "Mahasiswa",
          category: c.match_label || (c.interests && c.interests[0]) || "Smart Match",
          matchScore: `${c.match_score ?? 75}% Cocok`,
          skills: Array.isArray(c.skills) ? c.skills : [],
          goal: reasons.length ? reasons.join(" · ") : "Siap berkolaborasi lintas kampus untuk lomba dan event.",
          photoUrl: resolveLeaderPhoto(emailKey, c.photoUrl || c.photo_url || ""),
          friend_status: c.friend_status || "none",
          friend_request_id: c.friend_request_id ?? null,
          match_invite_status: c.match_invite_status || "none",
          match_invite_id: c.match_invite_id ?? null,
          incoming_match_invite_status: c.incoming_match_invite_status || "none",
          incoming_match_invite_id: c.incoming_match_invite_id ?? null
        };
      })
    : (typeof SMART_MATCH_CANDIDATES !== "undefined" ? SMART_MATCH_CANDIDATES : []);

  if (state.user && !state.matchLoadedFromApi && state.matchLoading) {
    grid.innerHTML = `
      <div class="empty-state-clean">
        <p>Memuat rekomendasi Smart Match...</p>
      </div>
    `;
    return;
  }

  if (!candidates.length) {
    grid.innerHTML = `
      <div class="empty-state-clean">
        <p>${
          usingApi
            ? "Belum ada kandidat mahasiswa lain yang terdaftar untuk dicocokkan saat ini."
            : state.user
            ? "Belum dapat memuat rekomendasi Smart Match saat ini. Silakan muat ulang halaman."
            : "Masuk dengan SSO UI untuk melihat rekomendasi Smart Match yang dipersonalisasi."
        }</p>
      </div>
    `;
    return;
  }

  const pendingIncomingByKey = new Map();
  (Array.isArray(state.incomingMatchInvites) ? state.incomingMatchInvites : []).forEach((inv) => {
    if ((inv.status || "pending") !== "pending") return;
    const fEmail = String(inv.from_user?.email || inv.from_email || "").toLowerCase().trim();
    const fId = inv.from_user?.id != null ? String(inv.from_user.id) : "";
    if (fEmail) pendingIncomingByKey.set(fEmail, inv);
    if (fId) pendingIncomingByKey.set(fId, inv);
  });

  grid.innerHTML = candidates
    .map((cand) => {
      const candKey = String(cand.email || cand.id || "").toLowerCase().trim();
      const pendingIncoming =
        pendingIncomingByKey.get(candKey) ||
        (cand.user_id != null ? pendingIncomingByKey.get(String(cand.user_id)) : null) ||
        (cand.incoming_match_invite_status === "pending" && cand.incoming_match_invite_id
          ? { id: cand.incoming_match_invite_id }
          : null);
      const isPendingSent =
        !pendingIncoming &&
        (cand.match_invite_status === "pending" ||
          state.connectedCandidateIds.has(candKey) ||
          state.connectedCandidateIds.has(String(cand.id)));
      const friendBtn = getFriendActionHtmlAndClass(
        {
          email: cand.email,
          user_id: cand.user_id,
          id: cand.user_id ?? cand.id,
          friendKey: cand.email || cand.id,
          name: cand.name,
          friend_status: cand.friend_status,
          friend_request_id: cand.friend_request_id
        },
        { friendLabel: "Chat Teman", showUnread: false }
      );
      return `
      <article class="match-card motion-card">
        <div>
          <div class="card-meta-line">
            <span class="cat-kicker ${getCategoryClass(cand.category)}">${escapeHTML(cand.category)}</span>
            <span class="match-score-text">${escapeHTML(cand.matchScore)}</span>
          </div>
          <div class="match-card-profile-row">
            ${renderSmallAvatarHTML(cand.name, cand.photoUrl, {
              bgColor: "#0E1B48",
              className: "match-card-avatar",
              email: cand.email || ""
            })}
            <div style="min-width:0;flex:1;">
              <h3 class="opp-title ${cand.email ? "is-profile-clickable" : ""}" style="margin-bottom:0.15rem;" ${cand.email ? `data-view-user-profile="${escapeHTML(cand.email)}" title="Lihat profil ${escapeHTML(cand.name)}"` : ""}>${escapeHTML(cand.name)}</h3>
              <p class="opp-organizer" style="margin-bottom:0;">${escapeHTML(cand.univ)} • ${escapeHTML(cand.major)}</p>
            </div>
          </div>
          <p class="card-note-text">${escapeHTML(cand.goal)}</p>
          <div class="skills-wrap">
            ${(cand.skills || []).map((s) => `<span class="skill-tag">${escapeHTML(s)}</span>`).join("")}
          </div>
        </div>
        <div class="match-card-actions">
          <button type="button" class="btn-add-friend ${friendBtn.extraClass}" data-friend-cand="${escapeHTML(String(cand.id))}" ${friendBtn.disabledAttr}>
            ${friendBtn.html}
          </button>
          ${
            pendingIncoming
              ? `<button type="button" class="btn-primary-indigo is-accept-match-invite" data-accept-match-cand="${escapeHTML(String(cand.id))}" data-match-invite-id="${escapeHTML(String(pendingIncoming.id))}">Setujui Ajakan</button>`
              : `<button type="button" class="btn-primary-indigo" data-connect-cand="${escapeHTML(String(cand.id))}" ${isPendingSent ? "disabled" : ""}>${isPendingSent ? "Undangan Terkirim" : "Ajak Kolaborasi"}</button>`
          }
        </div>
      </article>
    `;
    })
    .join("");

  if (animate && window.SinfoMotion) window.SinfoMotion.animateCards(grid, ".motion-card", true);

  grid.querySelectorAll("[data-friend-cand]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cand = candidates.find((c) => String(c.id) === btn.dataset.friendCand);
      if (!cand) return;
      handleFriendActionClick({
        friendKey: cand.email || cand.id,
        email: cand.email,
        user_id: cand.user_id,
        name: cand.name,
        univ: cand.univ,
        major: cand.major,
        photoUrl: cand.photoUrl || "",
        skills: cand.skills,
        friend_status: cand.friend_status,
        friend_request_id: cand.friend_request_id
      });
    });
  });

  grid.querySelectorAll("[data-accept-match-cand]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const inviteId = btn.dataset.matchInviteId;
      if (inviteId) respondMatchInvite(inviteId, "accept");
    });
  });

  grid.querySelectorAll("[data-connect-cand]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cand = candidates.find((c) => String(c.id) === btn.dataset.connectCand);
      if (cand) sendMatchCollaborationInvite(cand);
    });
  });
}

function renderProfile() {
  const wrap = document.getElementById("profile-card-container");
  if (!state.user) {
    switchTab("explore", false);
    return;
  }
  const u = state.user;
  const achievements = u.achievements || [];
  const interests = u.interests || [];
  const hasPhoto = isSafeAvatarSrc(u.photoUrl);
  const accent = ["indigo", "violet", "sky", "emerald", "rose"].includes(u.avatarAccent)
    ? u.avatarAccent
    : "indigo";
  const frameClass = u.avatarFrame === "rounded" ? "profile-avatar-rounded" : "profile-avatar-circle";
  const links = u.links && typeof u.links === "object" ? u.links : {};
  const linkedinUrl = sanitizeExternalUrl(links.linkedin || "");
  const githubUrl = sanitizeExternalUrl(links.github || "");
  const portfolioUrl = sanitizeExternalUrl(links.portfolio || "");
  const linksHtml = [
    linkedinUrl ? `<a href="${escapeHTML(linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="profile-link-chip">LinkedIn</a>` : "",
    githubUrl ? `<a href="${escapeHTML(githubUrl)}" target="_blank" rel="noopener noreferrer" class="profile-link-chip">GitHub</a>` : "",
    portfolioUrl ? `<a href="${escapeHTML(portfolioUrl)}" target="_blank" rel="noopener noreferrer" class="profile-link-chip">Portfolio</a>` : ""
  ]
    .filter(Boolean)
    .join("");

  wrap.innerHTML = `
    <div class="profile-page-shell">
      <div class="opp-detail-page-topbar">
        <button type="button" id="profile-page-back-btn" class="btn-opp-back">
          <span>Kembali</span>
        </button>
        <div class="opp-page-breadcrumb">
          <span>Beranda</span>
          <span aria-hidden="true">/</span>
          <span class="cat-kicker cat-lomba">Profil Mahasiswa</span>
        </div>
      </div>

      <div class="profile-card motion-card profile-accent-${escapeHTML(accent)}">
      <div class="profile-header-top-actions">
        <span class="creator-badge creator-badge-sm">Profil</span>
        <button type="button" id="profile-btn-edit-manual" class="btn-primary-indigo" style="padding:0.42rem 0.9rem;font-size:0.78rem;">Edit Profil</button>
      </div>
      <div class="profile-avatar-header">
        <div class="profile-avatar-frame">
          <button type="button" id="profile-avatar-trigger" class="profile-avatar-btn ${frameClass}" title="Ubah atau Sesuaikan Foto Profil" aria-label="Ubah atau Sesuaikan Foto Profil">
            ${
              hasPhoto
                ? `<img src="${escapeHTML(u.photoUrl)}" alt="Foto ${escapeHTML(u.name)}" class="profile-avatar-img" />`
                : `<span>${escapeHTML(getInitials(u.name))}</span>`
            }
          </button>
          <button type="button" id="profile-photo-badge-trigger" class="profile-photo-badge-btn" title="Unggah Foto Profil" aria-label="Unggah Foto Profil">+</button>
        </div>
        <div style="min-width:0;flex:1;">
          <h3 class="section-title">${escapeHTML(u.name)}</h3>
          <p class="section-desc">${escapeHTML(u.email)}</p>
          <div class="profile-photo-actions">
            <button type="button" id="profile-btn-upload-photo" class="btn-inline-add">${hasPhoto ? "Ganti Foto" : "+ Tambah Foto Profil"}</button>
            ${
              hasPhoto
                ? `<button type="button" id="profile-btn-adjust-photo" class="btn-inline-add">Sesuaikan Foto</button>
                   <button type="button" id="profile-btn-remove-photo" class="profile-photo-remove-btn">Hapus Foto</button>`
                : ""
            }
          </div>
        </div>
      </div>

      ${
        u.bio
          ? `<div class="benefits-section">
              <p class="benefits-label">Tentang Saya</p>
              <p class="profile-bio-text">${escapeHTML(u.bio)}</p>
            </div>`
          : ""
      }

      <div class="benefits-section">
        <div class="profile-section-head">
          <p class="benefits-label" style="margin-bottom:0;">Identitas Akademik Mahasiswa</p>
          <button type="button" class="btn-inline-add" data-open-edit-profile>Sesuaikan Identitas</button>
        </div>
        <p class="profile-detail-line"><strong>Universitas:</strong> ${escapeHTML(u.univ)}</p>
        <p class="profile-detail-line"><strong>Jurusan &amp; Angkatan:</strong> ${escapeHTML(u.major)} • Angkatan ${escapeHTML(u.batch)}</p>
        ${linksHtml ? `<div class="profile-links-row" style="margin-top:0.55rem;">${linksHtml}</div>` : ""}
      </div>

      <div class="benefits-section">
        <div class="profile-section-head">
          <p class="benefits-label" style="margin-bottom:0;">Minat &amp; Ketertarikan (${interests.length})</p>
          <button type="button" class="btn-inline-add" data-open-ach-modal="interest">+ Tambah Minat</button>
        </div>
        ${
          interests.length
            ? `<div class="skills-wrap">
                ${interests
                  .map(
                    (interest, idx) =>
                      `<span class="skill-tag skill-tag-removable">
                        <span>${escapeHTML(interest)}</span>
                        <button type="button" class="tag-remove-x" data-remove-interest="${idx}" aria-label="Hapus minat ${escapeHTML(interest)}">&times;</button>
                      </span>`
                  )
                  .join("")}
              </div>`
            : `<p class="empty-state-text">Belum ada minat yang dipilih. Klik <strong>+ Tambah Minat</strong> untuk menambahkan.</p>`
        }
      </div>

      <div class="benefits-section">
        <div class="profile-section-head">
          <p class="benefits-label" style="margin-bottom:0;">Pencapaian &amp; Achievement (${achievements.length})</p>
          <button type="button" class="btn-inline-add" data-open-ach-modal="achievement">+ Tambah Achievement</button>
        </div>
        ${
          achievements.length
            ? `<div class="ach-list" style="max-height:none;">
                ${achievements
                  .map((ach) => {
                    const src = ach.certData || ach.certUrl || "";
                    const hasCert = isSafeCertSrc(src);
                    const isImg =
                      hasCert &&
                      (ach.certType === "image" ||
                        src.startsWith("data:image/") ||
                        /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(src));
                    return `
                    <div class="ach-item ach-item-col">
                      <div class="ach-item-top">
                        <div class="ach-item-main">
                          <span class="ach-medal" aria-hidden="true">${svgIcon("starFilled", 14)}</span>
                          <div>
                            <p class="ach-title">${escapeHTML(ach.title)}</p>
                            ${ach.meta ? `<p class="ach-meta">${escapeHTML(ach.meta)}</p>` : ""}
                          </div>
                        </div>
                        <button type="button" class="ach-delete-btn" data-remove-ach="${escapeHTML(ach.id)}" aria-label="Hapus achievement">&times;</button>
                      </div>
                      <div class="ach-cert-profile-box">
                        ${
                          hasCert
                            ? isImg
                              ? `<button type="button" class="ach-cert-thumb-btn" data-view-cert="${escapeHTML(ach.id)}">
                                   <img src="${escapeHTML(src)}" alt="Sertifikat ${escapeHTML(ach.title)}" class="ach-cert-thumb" loading="lazy" />
                                   <span>Lihat Sertifikat</span>
                                 </button>`
                              : `<button type="button" class="ach-cert-pill-btn" data-view-cert="${escapeHTML(ach.id)}">Lihat Sertifikat</button>`
                            : `<button type="button" class="ach-cert-attach-btn" data-attach-cert="${escapeHTML(ach.id)}">+ Lampirkan Sertifikat</button>`
                        }
                      </div>
                    </div>
                  `;
                  })
                  .join("")}
              </div>`
            : `<p class="empty-state-text">Belum ada achievement tercatat. Tambahkan prestasi lomba, sertifikasi, atau pengalaman organisasimu.</p>`
        }
      </div>

      <div class="benefits-section">
        <div class="profile-section-head">
          <p class="benefits-label" style="margin-bottom:0;">Keahlian &amp; Role Tim (${u.skills.length})</p>
          <button type="button" class="btn-inline-add" data-open-edit-profile>Atur Keahlian</button>
        </div>
        <div class="skills-wrap">
          ${u.skills.map((s) => `<span class="skill-tag">${escapeHTML(s)}</span>`).join("")}
        </div>
      </div>

      <div class="benefits-section">
        <div class="profile-section-head">
          <p class="benefits-label" style="margin-bottom:0;">Teman &amp; Rekan Kampus (${state.friends.length})</p>
          <button type="button" class="btn-inline-add" id="profile-btn-manage-friends">Buka Halaman Teman</button>
        </div>
        ${
          state.friends.length
            ? `<div class="friends-panel-list">
                ${state.friends
                  .slice(0, 4)
                  .map((f) => {
                    const unreadDm = getDmUnreadCount(f.friendKey);
                    return `
                  <div class="friend-row-card">
                    <div class="friend-row-info is-profile-clickable" data-view-user-profile="${escapeHTML(f.email || f.friendKey)}" title="Lihat profil ${escapeHTML(f.name)}">
                      ${renderSmallAvatarHTML(f.name, f.photoUrl, {
                        bgColor: "#0E1B48",
                        className: "opener-avatar",
                        email: f.email || f.friendKey,
                        style: "margin-left:0;width:36px;height:36px;font-size:0.78rem;"
                      })}
                      <div>
                        <p class="friend-row-name">${escapeHTML(f.name)}</p>
                        <p class="friend-row-sub">${escapeHTML(f.univ)} • ${escapeHTML(f.major)}</p>
                      </div>
                    </div>
                    <button type="button" class="btn-friend-mini" data-profile-chat-friend="${escapeHTML(f.friendKey)}">
                      <span>Chat</span>${unreadDm > 0 ? `<span class="chat-unread-badge">${unreadDm}</span>` : ""}
                    </button>
                  </div>
                `;
                  })
                  .join("")}
              </div>`
            : `<p class="empty-state-text">Belum ada teman ditambahkan. Buka halaman <strong>Teman</strong> untuk mencari dan menambahkan rekan kampus.</p>`
        }
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;padding-top:0.85rem;border-top:1px solid var(--surface-hairline);">
        <button type="button" class="btn-inline-add" data-open-edit-profile>Sesuaikan Profil Lengkap</button>
        <button type="button" id="btn-logout-account" class="btn-danger-outline">Keluar Akun</button>
      </div>
    </div>
    </div>
  `;

  if (window.SinfoMotion) window.SinfoMotion.animateCards(wrap, ".motion-card", true);

  document.getElementById("profile-page-back-btn")?.addEventListener("click", () => {
    switchTab(state.returnTab || "explore", true);
  });

  document.getElementById("profile-btn-edit-manual")?.addEventListener("click", () => {
    openEditProfileModal();
  });
  wrap.querySelectorAll("[data-open-edit-profile]").forEach((btn) => {
    btn.addEventListener("click", () => openEditProfileModal());
  });

  const triggerPhotoPicker = () => {
    const picker = document.getElementById("profile-photo-file-input");
    if (picker) {
      picker.value = "";
      picker.click();
    }
  };
  document.getElementById("profile-avatar-trigger")?.addEventListener("click", triggerPhotoPicker);
  document.getElementById("profile-photo-badge-trigger")?.addEventListener("click", triggerPhotoPicker);
  document.getElementById("profile-btn-upload-photo")?.addEventListener("click", triggerPhotoPicker);

  document.getElementById("profile-btn-adjust-photo")?.addEventListener("click", () => {
    const src = u.photoOriginalUrl || u.photoUrl;
    if (!isSafeAvatarSrc(src)) {
      triggerPhotoPicker();
      return;
    }
    openAvatarAdjustModal({
      srcOrFile: src,
      frameShape: u.avatarFrame || "circle",
      onApply: async (croppedDataUrl, originalDataUrl) => {
        if (!state.user) return;
        const uploaded = await uploadMediaFile("/api/upload/avatar", croppedDataUrl, {
          originalDataUrl
        });
        state.user.photoUrl = uploaded?.url || croppedDataUrl;
        if (originalDataUrl) state.user.photoOriginalUrl = originalDataUrl;
        await saveUserSession();
        syncNavbarAuthUI();
        renderProfile();
        showToast("Posisi foto profil berhasil disesuaikan!");
      }
    });
  });

  document.getElementById("profile-btn-remove-photo")?.addEventListener("click", async () => {
    if (!state.user) return;
    state.user.photoUrl = "";
    state.user.photoOriginalUrl = "";
    await saveUserSession();
    syncNavbarAuthUI();
    renderProfile();
    showToast("Foto profil dihapus.");
  });

  document.getElementById("profile-btn-manage-friends")?.addEventListener("click", () => {
    switchTab("friends", true);
  });

  wrap.querySelectorAll("[data-profile-chat-friend]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = state.friends.find((x) => x.friendKey === btn.dataset.profileChatFriend);
      if (f) openFriendChatModal(f);
    });
  });

  wrap.querySelectorAll("[data-open-ach-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openAchIntModal(btn.dataset.openAchModal || "achievement");
    });
  });

  wrap.querySelectorAll("[data-view-cert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = (state.user?.achievements || []).find((a) => a.id === btn.dataset.viewCert);
      if (found) openCertPreview(found);
    });
  });

  wrap.querySelectorAll("[data-attach-cert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      pendingAttachAchId = btn.dataset.attachCert || null;
      const picker = document.getElementById("profile-attach-cert-input");
      if (picker) {
        picker.value = "";
        picker.click();
      }
    });
  });

  wrap.querySelectorAll("[data-remove-ach]").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeAchievementById(btn.dataset.removeAch);
    });
  });

  wrap.querySelectorAll("[data-remove-interest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeInterestByIndex(Number(btn.dataset.removeInterest));
    });
  });

  document.getElementById("btn-logout-account").addEventListener("click", async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
    } catch (_err) {}
    sessionStorage.removeItem("sinfo_temp_email");
    sessionStorage.removeItem("sinfo_temp_photo");
    sessionStorage.removeItem("sinfo_temp_provider");
    state.user = null;
    state.friends = [];
    state.pendingFriendRequests = [];
    state.sentFriendRequests = [];
    state.matchCandidates = [];
    state.matchLoadedFromApi = false;
    state.matchLoading = false;
    state.incomingMatchInvites = [];
    state.sentMatchInvites = [];
    state.connectedCandidateIds = new Set();
    state.joinedRoomIds = new Set();
    state.pendingRoomIds = new Set();
    state.savedIds = new Set();
    state.notifications = [];
    state.unreadNotificationsCount = 0;
    state.pendingInvites = [];
    state.unreadRooms = {};
    state.unreadDms = {};
    closeNotificationsPopover();
    saveUserSession();
    syncNavbarAuthUI();
    showToast("Kamu telah keluar dari akun.");
    switchTab("explore", true);
  });
}

// =====================================================================
// 7A-2. MANUAL AVATAR ADJUSTER STUDIO & PROFILE FORM HELPERS
// =====================================================================
const avatarAdjustState = {
  img: null,
  originalDataUrl: "",
  zoom: 1,
  rotation: 0,
  offsetX: 0,
  offsetY: 0,
  frameShape: "circle",
  isDragging: false,
  dragStartX: 0,
  dragStartY: 0,
  onApply: null,
  bound: false
};

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error("File tidak ditemukan."));
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Gagal membaca file."));
    reader.readAsDataURL(file);
  });
}

function drawAvatarAdjustCanvas(targetCanvas, size = 280) {
  if (!targetCanvas || !avatarAdjustState.img) return;
  const ctx = targetCanvas.getContext("2d");
  if (!ctx) return;
  const img = avatarAdjustState.img;
  const w = img.naturalWidth || img.width || 1;
  const h = img.naturalHeight || img.height || 1;

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = "#0E1F2F";
  ctx.fillRect(0, 0, size, size);

  const baseScale = Math.max(size / w, size / h);
  const effectiveScale = baseScale * avatarAdjustState.zoom;
  const scaleRatio = size / 280;

  ctx.save();
  ctx.translate(
    size / 2 + avatarAdjustState.offsetX * scaleRatio,
    size / 2 + avatarAdjustState.offsetY * scaleRatio
  );
  ctx.rotate((avatarAdjustState.rotation * Math.PI) / 180);
  ctx.scale(effectiveScale, effectiveScale);
  ctx.drawImage(img, -w / 2, -h / 2, w, h);
  ctx.restore();
}

function syncAvatarAdjustReadouts() {
  const zoomRange = document.getElementById("adjust-zoom-range");
  const zoomVal = document.getElementById("adjust-zoom-val");
  const rotRange = document.getElementById("adjust-rot-range");
  const rotVal = document.getElementById("adjust-rot-val");
  const guide = document.getElementById("avatar-adjust-guide");

  if (zoomRange) zoomRange.value = String(avatarAdjustState.zoom);
  if (zoomVal) zoomVal.textContent = `${avatarAdjustState.zoom.toFixed(2)}x`;
  if (rotRange) {
    const sliderRot = Math.max(-45, Math.min(45, avatarAdjustState.rotation));
    rotRange.value = String(sliderRot);
  }
  if (rotVal) rotVal.textContent = `${Math.round(avatarAdjustState.rotation)}°`;
  if (guide) {
    guide.classList.toggle("is-circle", avatarAdjustState.frameShape !== "rounded");
    guide.classList.toggle("is-rounded", avatarAdjustState.frameShape === "rounded");
  }
  drawAvatarAdjustCanvas(document.getElementById("avatar-adjust-canvas"), 280);
}

function bindAvatarAdjustControlsOnce() {
  if (avatarAdjustState.bound) return;
  avatarAdjustState.bound = true;

  const stage = document.getElementById("avatar-adjust-stage");
  const zoomRange = document.getElementById("adjust-zoom-range");
  const rotRange = document.getElementById("adjust-rot-range");

  stage?.addEventListener("pointerdown", (e) => {
    if (!avatarAdjustState.img) return;
    avatarAdjustState.isDragging = true;
    avatarAdjustState.dragStartX = e.clientX - avatarAdjustState.offsetX;
    avatarAdjustState.dragStartY = e.clientY - avatarAdjustState.offsetY;
    stage.setPointerCapture?.(e.pointerId);
  });

  stage?.addEventListener("pointermove", (e) => {
    if (!avatarAdjustState.isDragging) return;
    avatarAdjustState.offsetX = Math.max(-220, Math.min(220, e.clientX - avatarAdjustState.dragStartX));
    avatarAdjustState.offsetY = Math.max(-220, Math.min(220, e.clientY - avatarAdjustState.dragStartY));
    drawAvatarAdjustCanvas(document.getElementById("avatar-adjust-canvas"), 280);
  });

  const endDrag = (e) => {
    if (!avatarAdjustState.isDragging) return;
    avatarAdjustState.isDragging = false;
    stage?.releasePointerCapture?.(e.pointerId);
  };
  stage?.addEventListener("pointerup", endDrag);
  stage?.addEventListener("pointercancel", endDrag);

  stage?.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.08 : -0.08;
      avatarAdjustState.zoom = Math.max(1, Math.min(3, Number((avatarAdjustState.zoom + delta).toFixed(2))));
      syncAvatarAdjustReadouts();
    },
    { passive: false }
  );

  zoomRange?.addEventListener("input", () => {
    avatarAdjustState.zoom = Math.max(1, Math.min(3, Number(zoomRange.value) || 1));
    syncAvatarAdjustReadouts();
  });
  document.getElementById("adjust-zoom-in")?.addEventListener("click", () => {
    avatarAdjustState.zoom = Math.min(3, Number((avatarAdjustState.zoom + 0.15).toFixed(2)));
    syncAvatarAdjustReadouts();
  });
  document.getElementById("adjust-zoom-out")?.addEventListener("click", () => {
    avatarAdjustState.zoom = Math.max(1, Number((avatarAdjustState.zoom - 0.15).toFixed(2)));
    syncAvatarAdjustReadouts();
  });

  rotRange?.addEventListener("input", () => {
    avatarAdjustState.rotation = Number(rotRange.value) || 0;
    syncAvatarAdjustReadouts();
  });
  document.getElementById("adjust-rot-left")?.addEventListener("click", () => {
    avatarAdjustState.rotation = avatarAdjustState.rotation - 90;
    syncAvatarAdjustReadouts();
  });
  document.getElementById("adjust-rot-right")?.addEventListener("click", () => {
    avatarAdjustState.rotation = avatarAdjustState.rotation + 90;
    syncAvatarAdjustReadouts();
  });

  document.getElementById("adjust-reset-btn")?.addEventListener("click", () => {
    avatarAdjustState.zoom = 1;
    avatarAdjustState.rotation = 0;
    avatarAdjustState.offsetX = 0;
    avatarAdjustState.offsetY = 0;
    syncAvatarAdjustReadouts();
  });

  document.getElementById("adjust-apply-btn")?.addEventListener("click", async () => {
    if (!avatarAdjustState.img) return;
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = 360;
    exportCanvas.height = 360;
    drawAvatarAdjustCanvas(exportCanvas, 360);
    const croppedDataUrl = exportCanvas.toDataURL("image/jpeg", 0.88);
    const cb = avatarAdjustState.onApply;
    closeModal("modal-avatar-adjust");
    if (typeof cb === "function") {
      await cb(croppedDataUrl, avatarAdjustState.originalDataUrl || croppedDataUrl);
    }
  });
}

async function openAvatarAdjustModal({ srcOrFile, frameShape = "circle", onApply }) {
  bindAvatarAdjustControlsOnce();
  let sourceUrl = "";
  try {
    if (srcOrFile instanceof File || srcOrFile instanceof Blob) {
      if (srcOrFile.type && !srcOrFile.type.startsWith("image/")) {
        showToast("Pilih file gambar (PNG, JPG, atau WebP).");
        return;
      }
      sourceUrl = await readFileAsDataUrl(srcOrFile);
    } else if (typeof srcOrFile === "string") {
      sourceUrl = srcOrFile.trim();
    }
  } catch (err) {
    showToast(err?.message || "Gagal memuat foto.");
    return;
  }

  if (!sourceUrl) {
    showToast("Pilih foto profil terlebih dahulu.");
    return;
  }

  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    avatarAdjustState.img = img;
    avatarAdjustState.originalDataUrl = sourceUrl.startsWith("data:image/") ? sourceUrl : sourceUrl;
    avatarAdjustState.zoom = 1;
    avatarAdjustState.rotation = 0;
    avatarAdjustState.offsetX = 0;
    avatarAdjustState.offsetY = 0;
    avatarAdjustState.frameShape = frameShape === "rounded" ? "rounded" : "circle";
    avatarAdjustState.onApply = onApply;
    openModal("modal-avatar-adjust");
    syncAvatarAdjustReadouts();
  };
  img.onerror = () => {
    showToast("Gagal memuat pratinjau foto untuk disesuaikan.");
  };
  img.src = sourceUrl;
}

const onboardingDraft = {
  photoUrl: "",
  photoOriginalUrl: "",
  skills: ["UI/UX Design", "Frontend React", "Pitching"]
};

const editProfileDraft = {
  photoUrl: "",
  photoOriginalUrl: "",
  skills: []
};

function renderAvatarPreviewElement(previewEl, initialsEl, photoUrl, name, frameShape = "circle") {
  if (!previewEl) return;
  previewEl.classList.toggle("profile-avatar-rounded", frameShape === "rounded");
  previewEl.classList.toggle("profile-avatar-circle", frameShape !== "rounded");
  renderAvatarButtonContent(previewEl, initialsEl, photoUrl, getInitials(name || "Mahasiswa"), name || "Profil");
}

function renderSkillChipBuilder(containerId, skillsArr, onRemove) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;
  wrap.innerHTML = skillsArr.length
    ? skillsArr
        .map(
          (skill, idx) => `
          <span class="skill-tag skill-tag-removable">
            <span>${escapeHTML(skill)}</span>
            <button type="button" class="tag-remove-x" data-skill-rm-idx="${idx}" aria-label="Hapus keahlian ${escapeHTML(skill)}">&times;</button>
          </span>
        `
        )
        .join("")
    : `<span class="empty-state-text" style="padding:0.2rem 0;">Tambahkan minimal 1 keahlian / role tim di bawah.</span>`;

  wrap.querySelectorAll("[data-skill-rm-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.skillRmIdx);
      if (!Number.isNaN(idx)) onRemove(idx);
    });
  });
}

function prepareOnboardingForm(prefillUser = {}) {
  const nameInput = document.getElementById("ob-name");
  const univInput = document.getElementById("ob-univ");
  const majorInput = document.getElementById("ob-major");
  const batchSelect = document.getElementById("ob-batch");
  const batchCustom = document.getElementById("ob-batch-custom");
  const bioInput = document.getElementById("ob-bio");
  const accentSelect = document.getElementById("ob-accent");
  const frameSelect = document.getElementById("ob-frame");
  const linkedinInput = document.getElementById("ob-linkedin");
  const githubInput = document.getElementById("ob-github");

  const tempPhoto = prefillUser.photoUrl || sessionStorage.getItem("sinfo_temp_photo") || "";
  onboardingDraft.photoUrl = tempPhoto;
  onboardingDraft.photoOriginalUrl = prefillUser.photoOriginalUrl || tempPhoto;
  onboardingDraft.skills = Array.isArray(prefillUser.skills) && prefillUser.skills.length
    ? [...prefillUser.skills]
    : ["UI/UX Design", "Frontend React", "Pitching"];

  if (nameInput && prefillUser.name) nameInput.value = prefillUser.name;
  if (univInput && prefillUser.univ) univInput.value = prefillUser.univ;
  if (majorInput && prefillUser.major && prefillUser.major !== "Mahasiswa") majorInput.value = prefillUser.major;
  if (bioInput) bioInput.value = prefillUser.bio || "";
  if (accentSelect) accentSelect.value = prefillUser.avatarAccent || "indigo";
  if (frameSelect) frameSelect.value = prefillUser.avatarFrame || "circle";
  if (linkedinInput) linkedinInput.value = prefillUser.links?.linkedin || "";
  if (githubInput) githubInput.value = prefillUser.links?.github || "";

  if (batchSelect && prefillUser.batch) {
    const valStr = String(prefillUser.batch);
    const hasOpt = Array.from(batchSelect.options).some((opt) => opt.value === valStr && opt.value !== "custom");
    if (hasOpt) {
      batchSelect.value = valStr;
      batchCustom?.classList.add("hidden");
    } else {
      batchSelect.value = "custom";
      if (batchCustom) {
        batchCustom.value = valStr;
        batchCustom.classList.remove("hidden");
      }
    }
  }

  const obSkillsHidden = document.getElementById("ob-skills");
  if (obSkillsHidden) obSkillsHidden.value = onboardingDraft.skills.join(", ");

  const syncObPreview = () => {
    const frame = frameSelect?.value || "circle";
    const nm = nameInput?.value.trim() || prefillUser.name || "Mahasiswa";
    renderAvatarPreviewElement(
      document.getElementById("ob-avatar-preview"),
      document.getElementById("ob-avatar-initials"),
      onboardingDraft.photoUrl,
      nm,
      frame
    );
    const hasImg = isSafeAvatarSrc(onboardingDraft.photoUrl);
    document.getElementById("ob-btn-adjust-photo")?.classList.toggle("hidden", !hasImg);
    document.getElementById("ob-btn-remove-photo")?.classList.toggle("hidden", !hasImg);
  };

  const renderObChips = () => {
    if (obSkillsHidden) obSkillsHidden.value = onboardingDraft.skills.join(", ");
    renderSkillChipBuilder("ob-skills-chips", onboardingDraft.skills, (idx) => {
      onboardingDraft.skills.splice(idx, 1);
      renderObChips();
    });
  };

  syncObPreview();
  renderObChips();
}

function openEditProfileModal() {
  if (!state.user) return;
  const u = state.user;
  editProfileDraft.photoUrl = u.photoUrl || "";
  editProfileDraft.photoOriginalUrl = u.photoOriginalUrl || u.photoUrl || "";
  editProfileDraft.skills = Array.isArray(u.skills) ? [...u.skills] : [];

  const epName = document.getElementById("ep-name");
  const epUniv = document.getElementById("ep-univ");
  const epMajor = document.getElementById("ep-major");
  const epBatch = document.getElementById("ep-batch");
  const epBatchCustom = document.getElementById("ep-batch-custom");
  const epBio = document.getElementById("ep-bio");
  const epAccent = document.getElementById("ep-accent");
  const epFrame = document.getElementById("ep-frame");
  const epLinkedin = document.getElementById("ep-linkedin");
  const epGithub = document.getElementById("ep-github");
  const epPortfolio = document.getElementById("ep-portfolio");

  if (epName) epName.value = u.name || "";
  if (epUniv) epUniv.value = u.univ || "";
  if (epMajor) epMajor.value = u.major || "";
  if (epBio) epBio.value = u.bio || "";
  if (epAccent) epAccent.value = u.avatarAccent || "indigo";
  if (epFrame) epFrame.value = u.avatarFrame || "circle";
  if (epLinkedin) epLinkedin.value = u.links?.linkedin || "";
  if (epGithub) epGithub.value = u.links?.github || "";
  if (epPortfolio) epPortfolio.value = u.links?.portfolio || "";

  if (epBatch) {
    const valStr = String(u.batch || "2024");
    const hasOpt = Array.from(epBatch.options).some((opt) => opt.value === valStr && opt.value !== "custom");
    if (hasOpt) {
      epBatch.value = valStr;
      epBatchCustom?.classList.add("hidden");
    } else {
      epBatch.value = "custom";
      if (epBatchCustom) {
        epBatchCustom.value = valStr;
        epBatchCustom.classList.remove("hidden");
      }
    }
  }

  window.syncEditProfileAvatarPreview?.();
  window.renderEditProfileSkillsChips?.();
  openModal("modal-edit-profile");
}

// =====================================================================
// 7B. ACHIEVEMENT & INTEREST QUICK-ADD MODAL (ACCESSIBLE ANYWHERE)
// =====================================================================
let pendingAchCert = null;
let pendingAttachAchId = null;

function isSafeCertSrc(src) {
  if (!src || typeof src !== "string") return false;
  const trimmed = src.trim();
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/media/") ||
    trimmed.startsWith("data:image/") ||
    trimmed.startsWith("data:application/pdf")
  );
}

async function uploadMediaFile(endpoint, fileOrDataUrl, extraFields = {}) {
  if (!ENABLE_BACKEND_SYNC || !fileOrDataUrl || !state.user) return null;
  try {
    let dataUrl = "";
    let fileName = extraFields.name || "media";
    if (typeof fileOrDataUrl === "string") {
      dataUrl = fileOrDataUrl;
    } else if (fileOrDataUrl instanceof Blob) {
      fileName = fileOrDataUrl.name || fileName;
      dataUrl = await readFileAsDataUrl(fileOrDataUrl);
    }
    if (!dataUrl) return null;

    const payload = {
      dataUrl,
      email: state.user.email,
      name: fileName,
      ...extraFields
    };
    const res = await fetch(endpoint, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    if (data && data.url) return data;
  } catch (_err) {}
  return null;
}

function compressCertFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null);
    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (isPdf) {
      if (file.size > 1.5 * 1024 * 1024) {
        return reject(new Error("Ukuran file PDF maksimal 1.5 MB."));
      }
      const reader = new FileReader();
      reader.onload = () =>
        resolve({ type: "pdf", data: String(reader.result || ""), name: file.name });
      reader.onerror = () => reject(new Error("Gagal membaca file PDF."));
      reader.readAsDataURL(file);
      return;
    }

    if (!file.type.startsWith("image/")) {
      return reject(new Error("Format sertifikat harus gambar (PNG/JPG/WebP) atau PDF."));
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 1100;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          const ratio = Math.min(maxSide / width, maxSide / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL("image/jpeg", 0.82);
        resolve({ type: "image", data: compressed, name: file.name });
      };
      img.onerror = () => reject(new Error("Gagal memproses gambar sertifikat."));
      img.src = String(reader.result || "");
    };
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.readAsDataURL(file);
  });
}

function openCertPreview(ach) {
  const titleEl = document.getElementById("cert-preview-title");
  const metaEl = document.getElementById("cert-preview-meta");
  const stageEl = document.getElementById("cert-preview-stage");
  if (!stageEl || !ach) return;

  if (titleEl) titleEl.textContent = ach.title || "Sertifikat Achievement";
  if (metaEl) metaEl.textContent = ach.meta || ach.certName || "";

  const src = ach.certData || ach.certUrl || "";
  if (!isSafeCertSrc(src)) {
    stageEl.innerHTML = `<p class="error-text">Tautan sertifikat tidak valid.</p>`;
  } else if (
    ach.certType === "image" ||
    src.startsWith("data:image/") ||
    /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(src)
  ) {
    stageEl.innerHTML = `
      <img src="${escapeHTML(src)}" alt="Sertifikat ${escapeHTML(ach.title)}" />
      <div class="cert-preview-actions">
        <a href="${escapeHTML(src)}" download="${escapeHTML(ach.certName || "sertifikat.jpg")}" target="_blank" rel="noopener noreferrer" class="btn-primary-indigo" style="text-decoration:none;font-size:0.78rem;padding:0.45rem 0.9rem;">Unduh / Buka Penuh</a>
      </div>
    `;
  } else if (ach.certType === "pdf" || src.startsWith("data:application/pdf")) {
    stageEl.innerHTML = `
      <iframe src="${escapeHTML(src)}" title="Sertifikat PDF"></iframe>
      <div class="cert-preview-actions">
        <a href="${escapeHTML(src)}" download="${escapeHTML(ach.certName || "sertifikat.pdf")}" class="btn-primary-indigo" style="text-decoration:none;font-size:0.78rem;padding:0.45rem 0.9rem;">Unduh PDF</a>
      </div>
    `;
  } else {
    stageEl.innerHTML = `
      <div style="padding:1.5rem 1rem;text-align:center;">
        <p class="ach-title" style="margin-bottom:0.35rem;">Tautan Sertifikat Eksternal</p>
        <p class="ach-meta" style="word-break:break-all;margin-bottom:0.9rem;">${escapeHTML(src)}</p>
        <a href="${escapeHTML(src)}" target="_blank" rel="noopener noreferrer" class="btn-primary-indigo" style="text-decoration:none;font-size:0.8rem;padding:0.5rem 1rem;">Buka Sertifikat</a>
      </div>
    `;
  }

  openModal("modal-cert-preview");
}

function switchAchIntModalTab(tabName) {
  document.querySelectorAll("[data-ach-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.achTab === tabName);
  });
  const achForm = document.getElementById("form-add-achievement");
  const intForm = document.getElementById("form-add-interest");
  if (achForm && intForm) {
    achForm.classList.toggle("hidden", tabName !== "achievement");
    intForm.classList.toggle("hidden", tabName !== "interest");
  }
}

function renderAchIntModalLists() {
  if (!state.user) return;
  const achievements = state.user.achievements || [];
  const interests = state.user.interests || [];

  const achCount = document.getElementById("ach-modal-count");
  const achList = document.getElementById("ach-modal-list");
  if (achCount) achCount.textContent = achievements.length;
  if (achList) {
    achList.innerHTML = achievements.length
      ? achievements
          .map((ach) => {
            const hasCert = isSafeCertSrc(ach.certData || ach.certUrl || "");
            return `
            <div class="ach-item">
              <div class="ach-item-main">
                <span class="ach-medal" aria-hidden="true">${svgIcon("starFilled", 14)}</span>
                <div>
                  <p class="ach-title">${escapeHTML(ach.title)}</p>
                  ${ach.meta ? `<p class="ach-meta">${escapeHTML(ach.meta)}</p>` : ""}
                  ${
                    hasCert
                      ? `<button type="button" class="ach-cert-pill-btn" style="margin-top:0.3rem;" data-modal-view-cert="${escapeHTML(ach.id)}">Lihat Sertifikat</button>`
                      : ""
                  }
                </div>
              </div>
              <button type="button" class="ach-delete-btn" data-modal-remove-ach="${escapeHTML(ach.id)}" aria-label="Hapus achievement">&times;</button>
            </div>
          `;
          })
          .join("")
      : `<p class="empty-state-text">Belum ada pencapaian ditambahkan.</p>`;

    achList.querySelectorAll("[data-modal-view-cert]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = (state.user?.achievements || []).find((a) => a.id === btn.dataset.modalViewCert);
        if (found) openCertPreview(found);
      });
    });

    achList.querySelectorAll("[data-modal-remove-ach]").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeAchievementById(btn.dataset.modalRemoveAch);
      });
    });
  }

  const intCount = document.getElementById("int-modal-count");
  const intList = document.getElementById("int-modal-list");
  if (intCount) intCount.textContent = interests.length;
  if (intList) {
    intList.innerHTML = interests.length
      ? interests
          .map(
            (interest, idx) => `
            <span class="skill-tag skill-tag-removable">
              <span>${escapeHTML(interest)}</span>
              <button type="button" class="tag-remove-x" data-modal-remove-int="${idx}" aria-label="Hapus minat ${escapeHTML(interest)}">&times;</button>
            </span>
          `
          )
          .join("")
      : `<p class="empty-state-text">Belum ada minat ditambahkan.</p>`;

    intList.querySelectorAll("[data-modal-remove-int]").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeInterestByIndex(Number(btn.dataset.modalRemoveInt));
      });
    });
  }

  const lowerInterests = new Set(interests.map((i) => i.toLowerCase()));
  document.querySelectorAll("[data-pick-interest]").forEach((btn) => {
    const val = btn.dataset.pickInterest || "";
    const isSelected = lowerInterests.has(val.toLowerCase());
    btn.classList.toggle("selected", isSelected);
    btn.textContent = isSelected ? `Terpilih: ${val}` : `+ ${val}`;
  });
}

function openAchIntModal(defaultTab = "achievement") {
  requireAuth("Masuk dengan SSO UI untuk menambahkan achievement dan minatmu.", () => {
    switchAchIntModalTab(defaultTab);
    renderAchIntModalLists();
    openModal("modal-add-ach-int");
  });
}

async function addAchievementItem(title, meta = "", certFileObj = null, certUrlRaw = "") {
  if (!state.user || !title.trim()) return;
  if (!Array.isArray(state.user.achievements)) state.user.achievements = [];

  const achId = `ach-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const entry = {
    id: achId,
    title: title.trim(),
    meta: meta.trim()
  };

  if (certFileObj?.rawFile) {
    const uploaded = await uploadMediaFile("/api/upload/certificate", certFileObj.rawFile, {
      achievement_id: achId
    });
    if (uploaded && uploaded.url && isSafeCertSrc(uploaded.url)) {
      entry.certType = uploaded.certType || certFileObj.type || "image";
      entry.certUrl = uploaded.url;
      entry.certName = uploaded.original_name || certFileObj.name || "Sertifikat";
    }
  }

  if (!entry.certUrl && !entry.certData && certFileObj && isSafeCertSrc(certFileObj.data)) {
    entry.certType = certFileObj.type;
    entry.certData = certFileObj.data;
    entry.certName = certFileObj.name;
  } else if (!entry.certUrl && certUrlRaw && isSafeCertSrc(certUrlRaw)) {
    entry.certType = /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(certUrlRaw) ? "image" : "url";
    entry.certUrl = certUrlRaw.trim();
    entry.certName = "Tautan Sertifikat";
  }

  state.user.achievements.unshift(entry);
  saveUserSession();
  renderAchIntModalLists();
  if (state.activeTab === "profile") renderProfile();
  showToast(
    entry.certData || entry.certUrl
      ? "Achievement & sertifikat berhasil disimpan ke profilmu!"
      : "Achievement baru berhasil disimpan ke profilmu!"
  );
}

function removeAchievementById(id) {
  if (!state.user || !Array.isArray(state.user.achievements)) return;
  state.user.achievements = state.user.achievements.filter((a) => a.id !== id);
  saveUserSession();
  renderAchIntModalLists();
  if (state.activeTab === "profile") renderProfile();
  showToast("Achievement dihapus dari profil.");
}

function addInterestsFromText(rawText) {
  if (!state.user || !rawText) return 0;
  if (!Array.isArray(state.user.interests)) state.user.interests = [];
  const candidates = String(rawText)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  let addedCount = 0;
  candidates.forEach((item) => {
    const exists = state.user.interests.some((i) => i.toLowerCase() === item.toLowerCase());
    if (!exists) {
      state.user.interests.push(item);
      addedCount++;
    }
  });
  if (addedCount > 0) {
    saveUserSession();
    renderAchIntModalLists();
    if (state.activeTab === "profile") renderProfile();
  }
  return addedCount;
}

function toggleInterestValue(value) {
  if (!state.user || !value) return;
  if (!Array.isArray(state.user.interests)) state.user.interests = [];
  const idx = state.user.interests.findIndex((i) => i.toLowerCase() === value.toLowerCase());
  if (idx >= 0) {
    state.user.interests.splice(idx, 1);
    showToast(`Minat "${value}" dihapus.`);
  } else {
    state.user.interests.push(value);
    showToast(`Minat "${value}" ditambahkan!`);
  }
  saveUserSession();
  renderAchIntModalLists();
  if (state.activeTab === "profile") renderProfile();
}

function removeInterestByIndex(idx) {
  if (!state.user || !Array.isArray(state.user.interests)) return;
  if (idx >= 0 && idx < state.user.interests.length) {
    state.user.interests.splice(idx, 1);
    saveUserSession();
    renderAchIntModalLists();
    if (state.activeTab === "profile") renderProfile();
    showToast("Minat dihapus dari profil.");
  }
}

// =====================================================================
// 8. ROOM HOVER POP-OUT, INFO LOMBA DETAIL + REQUEST TO JOIN & ROOMS
// =====================================================================
let roomPopoutHideTimer = null;

function getRoomEntriesForOpp(opp) {
  const activeRooms = state.rooms.filter((r) => r.oppId === opp.id);
  const leaderSignatures = new Set(
    activeRooms.map((r) => (r.leaderEmail || r.leaderName || "").toLowerCase().trim()).filter(Boolean)
  );
  const extraOpeners = (opp.roomOpeners || []).filter((op) => {
    const sigEmail = (op.email || "").toLowerCase().trim();
    const sigName = (op.name || "").toLowerCase().trim();
    return !(sigEmail && leaderSignatures.has(sigEmail)) && !(sigName && leaderSignatures.has(sigName));
  });
  return { activeRooms, extraOpeners };
}

function isRoomJoinedByUser(room) {
  if (!room) return false;
  if (state.joinedRoomIds.has(room.id)) return true;
  if (!state.user) return false;
  const email = state.user.email.toLowerCase().trim();
  if (room.leaderEmail && String(room.leaderEmail).toLowerCase().trim() === email) return true;
  if (Array.isArray(room.joinedEmails) && room.joinedEmails.some((e) => String(e).toLowerCase().trim() === email)) {
    return true;
  }
  if (
    Array.isArray(room.joinRequests) &&
    room.joinRequests.some((rq) => String(rq.email || "").toLowerCase().trim() === email && rq.status === "accepted")
  ) {
    return true;
  }
  return false;
}

function isRoomPendingByUser(room) {
  if (!room || isRoomJoinedByUser(room)) return false;
  if (state.pendingRoomIds.has(String(room.id))) return true;
  if (!state.user) return false;
  const email = state.user.email.toLowerCase().trim();
  if (
    Array.isArray(room.pendingRequesterEmails) &&
    room.pendingRequesterEmails.some((e) => String(e).toLowerCase().trim() === email)
  ) {
    return true;
  }
  return (
    Array.isArray(room.joinRequests) &&
    room.joinRequests.some(
      (rq) => String(rq.email || "").toLowerCase().trim() === email && (rq.status || "pending") === "pending"
    )
  );
}

function isRoomApprovedForUser(room) {
  if (!room || !state.user) return false;
  const email = state.user.email.toLowerCase().trim();
  if (room.leaderEmail && String(room.leaderEmail).toLowerCase().trim() === email) return true;
  if (Array.isArray(room.joinedEmails) && room.joinedEmails.some((e) => String(e).toLowerCase().trim() === email)) {
    return true;
  }
  if (
    Array.isArray(room.joinRequests) &&
    room.joinRequests.some((rq) => String(rq.email || "").toLowerCase().trim() === email && rq.status === "accepted")
  ) {
    return true;
  }
  return false;
}

function getOpenerRequestKey(oppId, opener) {
  return `${oppId}::${String(opener.email || opener.name || "").toLowerCase().trim()}`;
}

function updateJoinLetterCounter() {
  const textEl = document.getElementById("join-letter-text");
  const counterEl = document.getElementById("join-letter-counter");
  if (!textEl || !counterEl) return;
  const len = textEl.value.trim().length;
  counterEl.textContent = len < 10 ? `${len} / min. 10 karakter` : `${len} karakter — siap dikirim`;
  counterEl.classList.toggle("is-ready", len >= 10);
}

function openJoinLetterModal(target) {
  pendingJoinTarget = target;
  const box = document.getElementById("join-letter-target-box");
  const roleInput = document.getElementById("join-letter-role");
  const picksWrap = document.getElementById("join-letter-role-picks");
  const textEl = document.getElementById("join-letter-text");
  const errEl = document.getElementById("join-letter-error");

  if (errEl) {
    errEl.textContent = "";
    errEl.classList.add("hidden");
  }
  if (textEl) textEl.value = "";
  updateJoinLetterCounter();

  let targetTitle = "";
  let targetMeta = "";
  let roles = [];
  let targetLeaderName = "Ketua Tim";
  let targetLeaderEmail = "";
  let targetLeaderPhoto = "";

  if (target.type === "room" && target.room) {
    targetTitle = target.room.roomName;
    targetMeta = `Ketua: ${formatShortLeaderName(target.room.leaderName)} (${formatShortUniv(target.room.leaderUniv)}) · ${target.room.oppTitle}`;
    roles = Array.isArray(target.room.neededRoles) ? target.room.neededRoles : [];
    targetLeaderName = target.room.leaderName || "Ketua Tim";
    targetLeaderEmail = target.room.leaderEmail || "";
    targetLeaderPhoto = resolveLeaderPhoto(targetLeaderEmail, target.room.leaderPhotoUrl || "");
  } else if (target.type === "opener" && target.opener && target.opp) {
    targetTitle = `Tim ${formatShortLeaderName(target.opener.name)}`;
    targetMeta = `${formatShortUniv(target.opener.univ)} · ${target.opp.title}`;
    roles = target.opener.role ? [target.opener.role] : [];
    targetLeaderName = target.opener.name || "Pembuka Tim";
    targetLeaderEmail = target.opener.email || "";
    targetLeaderPhoto = resolveLeaderPhoto(targetLeaderEmail, target.opener.photoUrl || "");
  }

  if (box) {
    box.innerHTML = `
      ${renderSmallAvatarHTML(targetLeaderName, targetLeaderPhoto, {
        bgColor: "#0E1B48",
        className: "opener-avatar",
        email: targetLeaderEmail,
        style: "margin-left:0;width:38px;height:38px;font-size:0.8rem;"
      })}
      <div style="min-width:0;flex:1;">
        <p class="join-target-title">${escapeHTML(targetTitle)}</p>
        <p class="join-target-meta">${escapeHTML(targetMeta)}</p>
      </div>
    `;
  }

  if (roleInput) {
    roleInput.value = roles[0] || (state.user?.skills && state.user.skills[0]) || "Anggota Tim";
  }

  if (picksWrap) {
    const suggestedRoles = Array.from(new Set([...roles, ...(state.user?.skills || []).slice(0, 2)])).slice(0, 5);
    picksWrap.innerHTML = suggestedRoles
      .map(
        (r) =>
          `<button type="button" class="pill-pick-btn" data-pick-join-role="${escapeHTML(r)}">+ ${escapeHTML(r)}</button>`
      )
      .join("");
    picksWrap.querySelectorAll("[data-pick-join-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (roleInput) roleInput.value = btn.dataset.pickJoinRole;
      });
    });
  }

  openModal("modal-join-letter");
}

async function submitPendingJoinWithLetter() {
  if (!pendingJoinTarget || !state.user) return;
  const roleInput = document.getElementById("join-letter-role");
  const textEl = document.getElementById("join-letter-text");
  const errEl = document.getElementById("join-letter-error");

  const desiredRole = roleInput?.value.trim() || "Anggota Tim";
  const letter = textEl?.value.trim() || "";

  if (letter.length < 10) {
    if (errEl) {
      errEl.textContent = "Harap tuliskan cover letter minimal 10 karakter terlebih dahulu sebelum bergabung.";
      errEl.classList.remove("hidden");
    }
    return;
  }

  errEl?.classList.add("hidden");

  if (pendingJoinTarget.type === "room" && pendingJoinTarget.room) {
    const roomId = pendingJoinTarget.room.id;
    let alreadyJoined = false;
    try {
      const res = await fetch(`/api/rooms/${encodeURIComponent(roomId)}/join`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: state.user.email,
          userName: state.user.name,
          userUniv: state.user.univ,
          desiredRole,
          letter
        })
      });
      const data = await res.json();
      if (!res.ok) {
        if (errEl) {
          errEl.textContent = data.error || "Gagal mengirim Request to Join.";
          errEl.classList.remove("hidden");
        }
        return;
      }
      alreadyJoined = Boolean(data.alreadyJoined || data.status === "accepted");
      if (data.room) {
        const normalized = normalizeClientRoom(data.room);
        const idx = state.rooms.findIndex((r) => r.id === normalized.id);
        if (idx >= 0) state.rooms[idx] = normalized;
      }
      if (Array.isArray(data.messages)) {
        state.roomMessages[roomId] = mergeChatMessagesUnique(
          data.messages.map(normalizeChatMessage).filter(Boolean),
          []
        );
      }
    } catch (_err) {}

    if (alreadyJoined) {
      state.joinedRoomIds.add(roomId);
      state.pendingRoomIds.delete(roomId);
    } else {
      state.pendingRoomIds.add(roomId);
    }
    fetchNotifications();
    const roomName = pendingJoinTarget.room.roomName;
    const doneCb = pendingJoinTarget.onDone;
    pendingJoinTarget = null;
    closeModal("modal-join-letter");
    showToast(
      alreadyJoined
        ? `Kamu sudah tergabung di Team Room ${roomName}!`
        : `Request to Join dikirim ke ${roomName}! Room akan tampil di menu Team Room setelah disetujui Ketua Tim.`
    );
    if (state.activeTab === "rooms") renderRooms();
    if (typeof doneCb === "function") doneCb();
    return;
  }

  if (pendingJoinTarget.type === "opener" && pendingJoinTarget.opp && pendingJoinTarget.opener) {
    const { opp, opener, onDone } = pendingJoinTarget;
    const reqKey = getOpenerRequestKey(opp.id, opener);
    state.requestedOpenerKeys.add(reqKey);
    saveRequestedOpenerKeys();

    const friendKey = getFriendKey({ email: opener.email, name: opener.name });
    const requestText = `[Request to Join • ${opp.title}]\nRole: ${desiredRole}\nLetter: "${letter}"\n— ${state.user.name} (${state.user.univ})`;
    try {
      const res = await fetch("/api/friends/dm", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: state.user.email,
          senderName: state.user.name,
          sender_name: state.user.name,
          senderUniv: state.user.univ,
          friendKey,
          content: requestText,
          text: requestText
        })
      });
      if (res.ok) {
        const data = await res.json();
        const threadKey = getDmThreadKey(state.user.email, friendKey);
        if (!Array.isArray(state.dmMessages[threadKey])) state.dmMessages[threadKey] = [];
        const normMsg = normalizeChatMessage(data.message || (data.id ? data : null));
        if (normMsg && !state.dmMessages[threadKey].some((m) => m.id === normMsg.id)) {
          state.dmMessages[threadKey].push(normMsg);
        }
        fetchNotifications();
      }
    } catch (_err) {}

    pendingJoinTarget = null;
    closeModal("modal-join-letter");
    showToast(`Cover letter & Request to Join terkirim ke ${opener.name}!`);
    if (typeof onDone === "function") onDone();
  }
}

function sendJoinRoomRequest(roomId, onDone) {
  requireAuth("Masuk dengan SSO UI untuk mengirim Request to Join ke Team Room.", () => {
    const room = state.rooms.find((r) => r.id === roomId);
    if (!room) return;
    if (isRoomJoinedByUser(room)) {
      showToast("Kamu sudah bergabung di room ini.");
      if (typeof onDone === "function") onDone();
      return;
    }
    if (isRoomPendingByUser(room)) {
      showToast("Request to Join kamu masih menunggu persetujuan Ketua Tim.");
      if (typeof onDone === "function") onDone();
      return;
    }
    openJoinLetterModal({ type: "room", room, onDone });
  });
}

function sendJoinOpenerRequest(opp, opener, onDone) {
  requireAuth("Masuk dengan SSO UI untuk mengirim Request to Join tim.", () => {
    const reqKey = getOpenerRequestKey(opp.id, opener);
    if (state.requestedOpenerKeys.has(reqKey)) {
      showToast(`Kamu sudah mengirim Request to Join ke ${opener.name}.`);
      if (typeof onDone === "function") onDone();
      return;
    }
    openJoinLetterModal({ type: "opener", opp, opener, onDone });
  });
}

async function inviteFriendToRoom(roomId, friend) {
  const room = state.rooms.find((r) => r.id === roomId);
  if (!room || !state.user) return;
  const fKey = getFriendKey(friend);
  const fEmail = String(friend.email || (fKey.includes("@") ? fKey : "")).toLowerCase().trim();
  try {
    const res = await fetch(`/api/rooms/${encodeURIComponent(roomId)}/invite`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        leaderEmail: state.user.email,
        email: fEmail || fKey,
        friend: {
          friendKey: fKey,
          email: fEmail || fKey,
          name: friend.name,
          univ: friend.univ || "Kampus",
          major: friend.major || "Mahasiswa"
        }
      })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Gagal mengundang teman.");
      return;
    }
    if (data.room) {
      const normalized = normalizeClientRoom(data.room);
      const idx = state.rooms.findIndex((r) => r.id === normalized.id);
      if (idx >= 0) state.rooms[idx] = normalized;
    } else {
      if (!Array.isArray(room.invitedKeys)) room.invitedKeys = [];
      if (!room.invitedKeys.includes(fKey)) room.invitedKeys.push(fKey);
      if (!Array.isArray(room.invitedList)) room.invitedList = [];
      if (!room.invitedList.some((x) => x.friendKey === fKey)) {
        room.invitedList.push({ friendKey: fKey, name: friend.name });
      }
    }
    if (Array.isArray(data.messages)) {
      state.roomMessages[roomId] = mergeChatMessagesUnique(
        data.messages.map(normalizeChatMessage).filter(Boolean),
        []
      );
    }
    fetchNotifications();
    renderInviteFriendsList();
    if (state.activeTab === "rooms") renderRooms();
    if (state.activeTab === "opp-detail" && state.selectedOppId) {
      const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
      if (opp) refreshOppRoomsSectionOnly(opp);
    }
    if (state.activeChat?.type === "room" && state.activeChat.targetId === roomId) {
      renderActiveChatMessages();
    }
    showToast(
      data.alreadyInvited
        ? `${friend.name} sudah diundang ke tim ini.`
        : `${friend.name} berhasil diundang ke "${room.roomName}"!`
    );
  } catch (_err) {
    showToast("Gagal mengirim undangan teman.");
  }
}

function renderInviteFriendsList() {
  const listEl = document.getElementById("invite-friends-list");
  if (!listEl || !activeInviteRoomId) return;
  const room = state.rooms.find((r) => r.id === activeInviteRoomId);
  if (!room) return;

  const query = (document.getElementById("invite-friends-search")?.value || "").toLowerCase().trim();
  const invitedSet = new Set(
    (Array.isArray(room.invitedKeys) ? room.invitedKeys : []).map((e) => String(e).toLowerCase().trim())
  );
  const joinedSet = new Set(
    (Array.isArray(room.joinedEmails) ? room.joinedEmails : []).map((e) => String(e).toLowerCase().trim())
  );

  const matchedFriends = state.friends.filter(
    (f) =>
      !query ||
      f.name.toLowerCase().includes(query) ||
      (f.univ || "").toLowerCase().includes(query) ||
      (f.major || "").toLowerCase().includes(query) ||
      (f.skills || []).some((s) => s.toLowerCase().includes(query))
  );

  const nonFriendPeers = getDiscoverablePeers().filter(
    (p) =>
      !isFriend(p.friendKey) &&
      (!query ||
        p.name.toLowerCase().includes(query) ||
        p.univ.toLowerCase().includes(query) ||
        p.major.toLowerCase().includes(query) ||
        (p.skills || []).some((s) => s.toLowerCase().includes(query)))
  );

  const friendsSectionHTML = `
    <div class="invite-section-block">
      <p class="invite-section-label">Connections Kamu (${matchedFriends.length})</p>
      ${
        matchedFriends.length
          ? matchedFriends
              .map((f) => {
                const key = getFriendKey(f);
                const emailLower = String(f.email || key).toLowerCase().trim();
                const isJoined = joinedSet.has(key) || joinedSet.has(emailLower);
                const isInvited = isJoined || invitedSet.has(key) || invitedSet.has(emailLower);
                const label = isJoined ? "Sudah Bergabung" : "Sudah Diundang";
                return `
                  <div class="friend-row-card">
                    <div class="friend-row-info is-profile-clickable" data-view-user-profile="${escapeHTML(emailLower)}">
                      ${renderSmallAvatarHTML(f.name, f.photoUrl, {
                        bgColor: "#0E1B48",
                        className: "opener-avatar",
                        email: emailLower,
                        style: "margin-left:0;"
                      })}
                      <div>
                        <p class="friend-row-name">${escapeHTML(f.name)}</p>
                        <p class="friend-row-sub">${escapeHTML(f.univ)} • ${escapeHTML(f.major)}</p>
                      </div>
                    </div>
                    <button type="button" class="btn-request-join ${isInvited ? "requested" : ""}" data-invite-friend-key="${escapeHTML(key)}" ${isInvited ? "disabled" : ""}>
                      ${isInvited ? escapeHTML(label) : "Invite ke Tim"}
                    </button>
                  </div>
                `;
              })
              .join("")
          : `<p class="empty-state-text" style="padding:0.45rem 0;">${
              state.friends.length
                ? "Tidak ada teman di daftar Connections yang cocok dengan pencarianmu."
                : "Kamu belum memiliki daftar Connections. Tambahkan mahasiswa di bawah terlebih dahulu!"
            }</p>`
      }
    </div>
  `;

  const discoverSectionHTML = nonFriendPeers.length
    ? `
      <div class="invite-section-block" style="margin-top:0.9rem;">
        <p class="invite-section-label">Cari Connections Baru &amp; Undang (${nonFriendPeers.length})</p>
        ${nonFriendPeers
          .slice(0, 6)
          .map((p) => {
            const btnState = getFriendActionHtmlAndClass(p, { friendLabel: "Chat", showUnread: false });
            return `
          <div class="friend-row-card">
            <div class="friend-row-info ${p.email || p.friendKey ? "is-profile-clickable" : ""}" ${p.email || p.friendKey ? `data-view-user-profile="${escapeHTML(p.email || p.friendKey)}"` : ""}>
              ${renderSmallAvatarHTML(p.name, p.photoUrl, {
                bgColor: "#7A426E",
                className: "opener-avatar",
                email: p.email || p.friendKey,
                style: "margin-left:0;"
              })}
              <div>
                <p class="friend-row-name">${escapeHTML(p.name)}</p>
                <p class="friend-row-sub">${escapeHTML(p.univ)} • ${escapeHTML(p.major)}</p>
              </div>
            </div>
            <button type="button" class="btn-friend-mini ${btnState.extraClass}" data-invite-add-peer="${escapeHTML(p.friendKey)}" ${btnState.disabledAttr}>
              ${btnState.html}
            </button>
          </div>
        `;
          })
          .join("")}
      </div>
    `
    : "";

  listEl.innerHTML = friendsSectionHTML + discoverSectionHTML;

  listEl.querySelectorAll("[data-invite-friend-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = state.friends.find((x) => getFriendKey(x) === btn.dataset.inviteFriendKey);
      if (f) inviteFriendToRoom(room.id, f);
    });
  });

  listEl.querySelectorAll("[data-invite-add-peer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = nonFriendPeers.find((x) => x.friendKey === btn.dataset.inviteAddPeer);
      if (p) handleFriendActionClick(p);
    });
  });
}

function openInviteFriendsModal(roomId) {
  const room = state.rooms.find((r) => r.id === roomId);
  if (!room) return;
  requireAuth("Masuk dengan SSO UI untuk mengundang teman ke Team Room.", () => {
    activeInviteRoomId = roomId;
    const subEl = document.getElementById("invite-friends-subtitle");
    const searchEl = document.getElementById("invite-friends-search");
    if (subEl) subEl.textContent = `Undang teman (Connections) untuk bergabung ke "${room.roomName}" (${room.oppTitle}).`;
    if (searchEl) searchEl.value = "";
    renderInviteFriendsList();
    openModal("modal-invite-friends");
  });
}

function hideRoomHoverPopoutImmediate() {
  clearTimeout(roomPopoutHideTimer);
  const pop = document.getElementById("room-hover-popout");
  if (!pop) return;
  pop.classList.add("hidden");
  pop.setAttribute("aria-hidden", "true");
}

function scheduleHideRoomHoverPopout() {
  clearTimeout(roomPopoutHideTimer);
  roomPopoutHideTimer = setTimeout(() => {
    hideRoomHoverPopoutImmediate();
  }, 140);
}

function showRoomHoverPopout(anchorEl, opp) {
  if (!state.user || !anchorEl || !opp) return;
  const pop = document.getElementById("room-hover-popout");
  if (!pop) return;
  clearTimeout(roomPopoutHideTimer);

  const { activeRooms, extraOpeners } = getRoomEntriesForOpp(opp);
  const totalOpeners = activeRooms.length + extraOpeners.length;

  const entries = [
    ...activeRooms.map((r) => ({
      name: r.leaderName,
      email: r.leaderEmail || "",
      photoUrl: resolveLeaderPhoto(r.leaderEmail, r.leaderPhotoUrl),
      sub: `${r.roomName} · ${r.leaderUniv}`,
      tag: `Slot ${r.slotsFilled}/${r.slotsTotal}`,
      initials: getInitials(r.leaderName),
      color: "#0E1B48"
    })),
    ...extraOpeners.map((op) => ({
      name: op.name,
      email: op.email || "",
      photoUrl: resolveLeaderPhoto(op.email, op.photoUrl),
      sub: `${op.univ} · ${op.role}`,
      tag: "Buka Room",
      initials: op.initials || getInitials(op.name),
      color: op.color || "#27425D"
    }))
  ];

  const previewItems = entries.slice(0, 5);
  const moreCount = Math.max(0, entries.length - previewItems.length);

  pop.innerHTML = `
    <div class="room-popout-head">
      <span class="room-popout-title">Siapa Saja yang Membuka Room</span>
      <span class="room-popout-count">${totalOpeners} terbuka</span>
    </div>
    ${
      previewItems.length === 0
        ? `<p class="room-popout-empty">Belum ada yang membuka room untuk kegiatan ini. Klik <strong>+ Buka Room</strong> untuk memulai tim!</p>`
        : `<div class="room-popout-list">
            ${previewItems
              .map(
                (item) => `
                  <div class="room-popout-item">
                    ${renderSmallAvatarHTML(item.name, item.photoUrl, {
                      bgColor: item.color,
                      className: "room-popout-avatar",
                      email: item.email
                    })}
                    <div class="room-popout-info">
                      <p class="room-popout-name">${escapeHTML(item.name)}</p>
                      <p class="room-popout-sub">${escapeHTML(item.sub)}</p>
                    </div>
                    <span class="room-popout-tag">${escapeHTML(item.tag)}</span>
                  </div>
                `
              )
              .join("")}
            ${moreCount > 0 ? `<p class="room-popout-sub" style="padding:0.15rem 0.25rem;">+${moreCount} pembuka room lainnya...</p>` : ""}
          </div>`
    }
    <div class="room-popout-foot">
      <span>Lihat detail &amp; Request to Join</span>
    </div>
  `;

  pop.querySelectorAll(".room-popout-item, .room-popout-foot").forEach((el) => {
    el.addEventListener("click", () => {
      hideRoomHoverPopoutImmediate();
      openOpportunityDetailPage(opp, { scrollToRooms: true });
    });
  });

  pop.classList.remove("hidden");
  pop.setAttribute("aria-hidden", "false");

  const anchorRect = anchorEl.getBoundingClientRect();
  const popRect = pop.getBoundingClientRect();
  const margin = 12;

  let top = anchorRect.top - popRect.height - 10;
  if (top < 76) {
    top = Math.min(window.innerHeight - popRect.height - margin, anchorRect.bottom + 10);
  }
  let left = anchorRect.left;
  if (left + popRect.width > window.innerWidth - margin) {
    left = window.innerWidth - popRect.width - margin;
  }
  left = Math.max(margin, left);

  pop.style.top = `${Math.round(top)}px`;
  pop.style.left = `${Math.round(left)}px`;
}

function buildOppRoomsHTML(opp) {
  const { activeRooms, extraOpeners } = getRoomEntriesForOpp(opp);
  const totalRoomsCount = activeRooms.length + extraOpeners.length;

  const activeRoomCardsHTML = activeRooms
    .map((room) => buildElongatedActiveRoomCardHTML(room, { showTargetOpp: false }))
    .join("");

  const extraOpenerCardsHTML = extraOpeners
    .map((op, idx) => {
      const reqKey = getOpenerRequestKey(opp.id, op);
      const requested = state.requestedOpenerKeys.has(reqKey);
      const isSelf = state.user && op.email && op.email.toLowerCase() === state.user.email.toLowerCase();
      const opPerson = { email: op.email, friendKey: op.email || op.name, name: op.name };
      const opFriendBtn = getFriendActionHtmlAndClass(opPerson, { friendLabel: "Chat Teman", showUnread: false });
      const shortName = formatShortLeaderName(op.name);
      const shortUniv = formatShortUniv(op.univ);
      const opPhoto = resolveLeaderPhoto(op.email, op.photoUrl);

return `
        <article class="room-elongated-card room-elongated-opener">
          <div class="room-elongated-main">
            <div class="room-elongated-avatar-col ${op.email ? "is-profile-clickable" : ""}" ${op.email ? `data-view-user-profile="${escapeHTML(op.email)}"` : ""} title="${escapeHTML(op.name)} (${escapeHTML(op.univ)})">
              ${renderLeaderAvatarHTML(op.name, opPhoto, op.color || "#27425D", op.email)}
            </div>

            <div class="room-elongated-info">
              <div class="room-elongated-top" style="justify-content: flex-start; align-items: center; gap: 0.65rem; flex-wrap: wrap;">
                <div class="room-elongated-title-wrap">
                  <h3 class="room-elongated-name">Tim ${escapeHTML(shortName)}</h3>
                  <span class="room-elongated-leader-inline ${op.email ? "is-profile-clickable" : ""}" ${op.email ? `data-view-user-profile="${escapeHTML(op.email)}"` : ""} title="${escapeHTML(op.name)} • ${escapeHTML(op.univ)}">
                    Ketua: <strong>${escapeHTML(shortName)}</strong> · ${escapeHTML(shortUniv)}
                  </span>
                </div>
                <span class="opp-detail-slot-pill">Mencari Tim</span>
              </div>

              <p class="room-elongated-bio">Terbuka untuk kolaborasi tim dan penyusunan strategi di kegiatan ini.</p>

              <div class="room-elongated-roles-row">
                <span class="room-roles-label">Role:</span>
                <div class="skills-wrap" style="margin:0;">
                  <span class="skill-tag">${escapeHTML(op.role || "Anggota Tim")}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="room-elongated-actions">
            ${
              !isSelf
                ? `
                  <button type="button" class="btn-request-join ${requested ? "requested" : ""}" data-detail-request-opener="${idx}">
                    ${requested ? "Sudah Request" : "Request to Join"}
                  </button>
                `
                : `<span class="skill-tag">Profil Kamu</span>`
            }
          </div>
        </article>
      `;
    })
    .join("");

  return {
    totalRoomsCount,
    extraOpeners,
    html: `
      <div class="opp-detail-rooms-head">
        <div>
          <h2 class="opp-detail-rooms-heading">Room Orang-Orang yang Mencari Tim (${totalRoomsCount})</h2>
          <p class="opp-detail-rooms-sub">Pilih tim di bawah, tulis cover letter singkat via <strong>Request to Join</strong>, atau berdiskusi di Group Room Chat saat dibuka Ketua.</p>
        </div>
        <button type="button" class="btn-open-room-mini" id="rooms-sec-create-btn">+ Buat Room Baru</button>
      </div>

      <div class="opp-detail-rooms-list rooms-list-elongated">
        ${
          totalRoomsCount === 0
            ? `<p class="empty-state-text">Belum ada yang membuka room untuk kegiatan ini. Klik <strong>+ Buat Room Baru</strong> untuk menjadi yang pertama mencari rekan tim!</p>`
            : activeRoomCardsHTML + extraOpenerCardsHTML
        }
      </div>
    `
  };
}

function bindOppRoomsSectionEvents(opp, extraOpeners) {
  const roomsSec = document.getElementById("opp-detail-rooms-section");
  if (!roomsSec) return;

  document.getElementById("rooms-sec-create-btn")?.addEventListener("click", () => {
    requireAuth("Masuk dengan SSO UI untuk membuka Team Room baru.", () => {
      openCreateRoomModal(opp);
    });
  });

  bindElongatedRoomCardEvents(roomsSec, () => refreshOppRoomsSectionOnly(opp));

  roomsSec.querySelectorAll("[data-detail-request-opener]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const op = extraOpeners[Number(btn.dataset.detailRequestOpener)];
      if (!op) return;
      sendJoinOpenerRequest(opp, op, () => {
        refreshOppRoomsSectionOnly(opp);
      });
    });
  });

  roomsSec.querySelectorAll("[data-detail-friend-opener]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const op = extraOpeners[Number(btn.dataset.detailFriendOpener)];
      if (!op) return;
      const person = {
        email: op.email,
        friendKey: op.email || op.name,
        name: op.name,
        univ: op.univ,
        major: op.role,
        skills: [op.role]
      };
      handleFriendActionClick(person).then(() => {
        if (state.user) refreshOppRoomsSectionOnly(opp);
      });
    });
  });
}

function refreshOppRoomsSectionOnly(opp) {
  const roomsSec = document.getElementById("opp-detail-rooms-section");
  if (!roomsSec || !opp) return;
  const { extraOpeners, html } = buildOppRoomsHTML(opp);
  roomsSec.innerHTML = html;
  bindOppRoomsSectionEvents(opp, extraOpeners);
  if (window.SinfoMotion && typeof window.SinfoMotion.refreshScrollTrigger === "function") {
    requestAnimationFrame(() => window.SinfoMotion.refreshScrollTrigger());
  }
}

function openOpportunityDetailPage(opp, opts = {}) {
  if (!opp) return;
  const container = document.getElementById("opp-detail-page-container");
  if (!container) return;

  const renderDetailPageNow = () => {
    hideRoomHoverPopoutImmediate();
    if (window.SinfoMotion && typeof window.SinfoMotion.destroyOppOtherPinnedScroll === "function") {
      window.SinfoMotion.destroyOppOtherPinnedScroll();
    }

    if (state.activeTab !== "opp-detail") {
      state.returnTab = ["explore", "rooms", "friends", "match", "save", "calendar"].includes(state.activeTab)
        ? state.activeTab
        : "explore";
    }
    state.selectedOppId = opp.id;

    const heroView = document.getElementById("hero-view");
    const dashView = document.getElementById("dashboard-view");
    if (heroView && dashView && dashView.classList.contains("hidden")) {
      heroView.classList.add("hidden");
      dashView.classList.remove("hidden");
      document.body.classList.add("dashboard-active");
    }

    const isSaved = Boolean(state.user && state.savedIds.has(String(opp.id)));
    const competitive = isCompetitiveOpportunity(opp);
    const { extraOpeners, html: roomsHTML } = competitive
      ? buildOppRoomsHTML(opp)
      : { extraOpeners: [], html: "" };
    const otherOpps = state.opportunities.filter((o) => o.id !== opp.id);
    trackOpportunityView(opp);

    const otherCardsHTML = otherOpps
      .map((other) => {
        const otherCompetitive = isCompetitiveOpportunity(other);
        const { activeRooms: oRooms, extraOpeners: oOpeners } = otherCompetitive
          ? getRoomEntriesForOpp(other)
          : { activeRooms: [], extraOpeners: [] };
        const openersCount = oRooms.length + oOpeners.length;
        const otherInterested = Number(other.interestedCount || 0);
        const footStatLabel = otherCompetitive
          ? `${openersCount} Room Terbuka`
          : `${otherInterested} Orang Tertarik`;
        const previewBenefits = (other.benefits || []).slice(0, 3);
        const shortDeadline = formatShortDeadlineDate(other.deadline);
        return `
          <article class="opp-other-card" data-other-opp-id="${escapeHTML(other.id)}" tabindex="0" role="button" aria-label="Buka info ${escapeHTML(other.title)}">
            <div class="opp-other-card-top">
              <span class="cat-kicker ${getCategoryClass(other.category)}">${escapeHTML(other.category)}</span>
              <span class="opp-other-hover-badge">Sedang Disorot</span>
            </div>
            <div class="opp-other-card-main">
              <h4 class="opp-other-card-title">${escapeHTML(other.title)}</h4>
              <p class="opp-other-card-org">${escapeHTML(other.organizer)} · ${escapeHTML(other.format)}${shortDeadline ? ` · Tenggat ${escapeHTML(shortDeadline)}` : ""}</p>
              ${other.description ? `<p class="opp-other-card-desc">${escapeHTML(other.description)}</p>` : ""}
              <ul class="opp-other-card-benefits">
                ${previewBenefits.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}
              </ul>
            </div>
            <div class="opp-other-card-foot">
              <span class="opp-other-card-rooms">${escapeHTML(footStatLabel)}</span>
              <span class="opp-other-card-cta">Lihat Info</span>
            </div>
          </article>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="opp-detail-page-topbar">
        <button type="button" id="opp-page-back-btn" class="btn-opp-back">
          <span>Kembali ke Beranda</span>
        </button>
        <div class="opp-page-breadcrumb">
          <span>Explore</span>
          <span aria-hidden="true">/</span>
          <span class="cat-kicker ${getCategoryClass(opp.category)}">${escapeHTML(opp.category)}</span>
        </div>
      </div>

      <article class="opp-detail-page-hero">
        <div class="opp-detail-top-bar" style="padding-right:0;">
          <div class="card-meta-line" style="margin-bottom:0;">
            <span class="cat-kicker ${getCategoryClass(opp.category)}">${escapeHTML(opp.category)}</span>
            <span class="meta-sep" aria-hidden="true">·</span>
            <span class="format-text">${escapeHTML(opp.format)}</span>
          </div>
          <div class="deadline-counter-box">
            <span class="deadline-caption">Tenggat: ${escapeHTML(formatShortDeadlineDate(opp.deadline) || "-")}</span>
            <span class="deadline-timer" data-deadline="${opp.deadline}">${formatCountdown(opp.deadline)}</span>
          </div>
        </div>

        <h1 class="opp-detail-page-title" data-tab-heading>${escapeHTML(opp.title)}</h1>
        <p class="opp-detail-organizer">Penyelenggara: <strong>${escapeHTML(opp.organizer)}</strong></p>
        ${opp.description ? `<p class="opp-detail-desc">${escapeHTML(opp.description)}</p>` : ""}

        <div class="benefits-section">
          <p class="benefits-label">Apa yang didapat</p>
          <ul class="benefits-list">
            ${(opp.benefits || []).map((b) => `<li>${escapeHTML(b)}</li>`).join("")}
          </ul>
        </div>

        <div class="opp-detail-actions">
          ${
            sanitizeExternalUrl(opp.registrationUrl)
              ? `<a href="${escapeHTML(sanitizeExternalUrl(opp.registrationUrl))}" target="_blank" rel="noopener noreferrer" class="btn-register-card">Daftar</a>`
              : ""
          }
          <button type="button" class="btn-save-card ${isSaved ? "saved" : ""}" id="detail-btn-save">
            <span>${isSaved ? "Tersimpan" : "Save Info Ini"}</span>
          </button>
          ${
            competitive
              ? `<button type="button" class="btn-primary-indigo" id="detail-btn-create-room">+ Buka Room Baru</button>`
              : `<span id="detail-interested-pill" class="opp-detail-slot-pill">${Number(opp.interestedCount || 0)} orang tertarik</span>`
          }
          <span id="detail-views-pill" class="opp-detail-slot-pill">${Number(opp.viewsCount || 0)} dilihat</span>
          ${
            canManageOpp(opp)
              ? `<button type="button" class="btn-inline-add" id="detail-btn-deadline">Atur Tenggat</button>
                 <button type="button" class="btn-inline-add" id="detail-btn-edit">Edit Info</button>
                 <button type="button" class="profile-photo-remove-btn" id="detail-btn-delete">Hapus Info</button>`
              : ""
          }
        </div>
      </article>

      ${
        competitive
          ? `<section class="opp-detail-rooms-section opp-detail-rooms-panel" id="opp-detail-rooms-section">
               ${roomsHTML}
             </section>`
          : ""
      }

      ${
        otherOpps.length
          ? `
        <section id="opp-other-pinned-section" class="opp-other-pinned-section" aria-label="Lomba-Lomba Lainnya">
          <div class="opp-other-pinned-stage">
            <div class="opp-other-head">
              <div>
                <span class="opp-other-kicker">Lanjutkan Eksplorasi</span>
                <h3 class="opp-other-heading">Info Lomba &amp; Kegiatan Lainnya</h3>
                <p class="opp-other-sub">Section terkunci saat kamu scroll — terus gulir ke bawah atau klik tombol navigasi untuk menggeser kartu secara horizontal.</p>
              </div>
              <div class="opp-other-controls-cluster">
                <div class="opp-other-nav-btns">
                  <button type="button" id="opp-other-prev-btn" class="opp-other-arrow-btn" aria-label="Kartu sebelumnya">Sebelumnya</button>
                  <button type="button" id="opp-other-next-btn" class="opp-other-arrow-btn" aria-label="Kartu berikutnya">Berikutnya</button>
                </div>
                <div class="opp-other-progress-wrap">
                  <span id="opp-other-active-counter" class="opp-other-counter">1 / ${otherOpps.length}</span>
                  <div class="opp-other-progress-track">
                    <div id="opp-other-progress-fill" class="opp-other-progress-fill"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="opp-other-viewport" id="opp-other-viewport">
              <div class="opp-other-track" id="opp-other-track">
                ${otherCardsHTML}
              </div>
            </div>

            <div class="opp-other-stage-foot">
              <div class="opp-other-dots" id="opp-other-dots" role="tablist" aria-label="Pilih kartu peluang">
                ${otherOpps
                  .map(
                    (other, idx) =>
                      `<button type="button" class="opp-other-dot ${idx === 0 ? "active" : ""}" data-opp-dot-idx="${idx}" aria-label="${escapeHTML(other.title)}" title="${escapeHTML(other.title)}"></button>`
                  )
                  .join("")}
              </div>
              <span class="opp-other-scroll-hint">Scroll ke bawah untuk menggeser</span>
            </div>
          </div>
        </section>
        `
          : ""
      }
    `;

    switchTab("opp-detail", false);

    if (opts.scrollToRooms) {
      requestAnimationFrame(() => {
        document.getElementById("opp-detail-rooms-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else if (window.SinfoMotion && typeof window.SinfoMotion.scrollToTopImmediate === "function") {
      window.SinfoMotion.scrollToTopImmediate();
    }

    // Bind Topbar Back to Beranda
    document.getElementById("opp-page-back-btn")?.addEventListener("click", () => {
      const backTarget = state.returnTab || "explore";
      switchTab(backTarget, true);
    });

    // Bind Hero Actions
    document.getElementById("detail-btn-save")?.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const oid = String(opp.id);
      requireAuth("Masuk dengan SSO UI untuk menyimpan informasi kegiatan ke daftar Save.", () => {
        if (state.savedIds.has(oid)) {
          state.savedIds.delete(oid);
          adjustInterestedCount(oid, -1, opp);
          btn.classList.remove("saved");
          btn.innerHTML = `<span>Save Info Ini</span>`;
          showToast("Dihapus dari daftar Save.");
        } else {
          state.savedIds.add(oid);
          adjustInterestedCount(oid, 1, opp);
          btn.classList.add("saved");
          btn.innerHTML = `<span>Tersimpan</span>`;
          showToast("Berhasil disimpan ke daftar Save!");
        }
        const intPill = document.getElementById("detail-interested-pill");
        if (intPill) {
          intPill.textContent = `${Number(opp.interestedCount || 0)} orang tertarik`;
        }
        syncUserToServer();
        syncNavbarAuthUI();
        if (state.activeTab === "save") renderSaved();
      });
    });

    if (competitive) {
      document.getElementById("detail-btn-create-room")?.addEventListener("click", () => {
        requireAuth("Masuk dengan SSO UI untuk membuka Team Room baru.", () => {
          openCreateRoomModal(opp);
        });
      });
    }

    document.getElementById("detail-btn-deadline")?.addEventListener("click", () => {
      if (canManageOpp(opp)) openDeadlineEditorModal(opp);
    });

    document.getElementById("detail-btn-edit")?.addEventListener("click", () => {
      if (canManageOpp(opp)) openEditOpportunityModal(opp);
    });

    document.getElementById("detail-btn-delete")?.addEventListener("click", () => {
      deleteOpportunity(opp);
    });

    if (competitive) {
      bindOppRoomsSectionEvents(opp, extraOpeners);
    }

    // Bind clicking any other competition card in the pinned horizontal deck
    container.querySelectorAll("[data-other-opp-id]").forEach((cardEl) => {
      const openTarget = () => {
        const targetOpp = state.opportunities.find((o) => o.id === cardEl.dataset.otherOppId);
        if (targetOpp) openOpportunityDetailPage(targetOpp);
      };
      cardEl.addEventListener("click", openTarget);
      cardEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openTarget();
        }
      });
    });

    if (otherOpps.length && window.SinfoMotion && typeof window.SinfoMotion.initOppOtherPinnedScroll === "function") {
      requestAnimationFrame(() => {
        window.SinfoMotion.initOppOtherPinnedScroll();
      });
    }
  };

  if (opts.withLoader === false) {
    renderDetailPageNow();
    return;
  }

  const shortOppTitle = opp.title.length > 56 ? `${opp.title.slice(0, 53)}...` : opp.title;
  const loaderMode = opts.scrollToRooms ? "rooms" : "opp-detail";
  const loaderLabel = opts.scrollToRooms
    ? "Tok tok... Masuk ke Daftar Room"
    : "Membuka Gulungan Info Kegiatan";
  triggerPandaTransition(loaderMode, loaderLabel, renderDetailPageNow, {
    subtitle: `Menyiapkan info lengkap & room tim untuk ${shortOppTitle}`
  });
}

function openOpportunityDetailModal(opp, opts = {}) {
  openOpportunityDetailPage(opp, opts);
}

function openRoomOpenersModal(opp) {
  openOpportunityDetailPage(opp, { scrollToRooms: true });
}

function openCreateRoomModal(opp = null) {
  const body = document.getElementById("room-modal-body");
  const allOpps = (state.allOpportunities.length ? state.allOpportunities : state.opportunities).filter(
    isCompetitiveOpportunity
  );
  const validDefaultOpp = opp && isCompetitiveOpportunity(opp) ? opp : null;
  const defaultOppId = validDefaultOpp && validDefaultOpp.id != null ? String(validDefaultOpp.id) : "";
  const oppOptionsHTML = [
    `<option value="" ${!defaultOppId ? "selected" : ""}>Kolaborasi Tim Umum (Tanpa Lomba)</option>`,
    ...allOpps.map(
      (o) =>
        `<option value="${escapeHTML(String(o.id))}" ${String(o.id) === defaultOppId ? "selected" : ""}>${escapeHTML(
          o.title
        )}</option>`
    )
  ].join("");

  body.innerHTML = `
    <h3 class="modal-title">Buka Team Room Baru</h3>
    <p class="modal-subtitle">${
      opp ? `Kegiatan: <strong>${escapeHTML(opp.title)}</strong>` : "Pilih kegiatan lomba/event atau buat tim kolaborasi umum."
    }</p>
    <form id="form-create-room" class="modal-form">
      <label class="form-label">
        <span>Target Kegiatan / Lomba</span>
        <select id="new-room-opp-id">${oppOptionsHTML}</select>
      </label>
      <label class="form-label">
        <span>Nama Tim / Room</span>
        <input type="text" id="new-room-name" required placeholder="Contoh: Tim Nusantara Innovators" />
      </label>
      <div class="form-row-2">
        <label class="form-label">
          <span>Role yang Dibutuhkan (pisahkan koma)</span>
          <input type="text" id="new-room-roles" required value="UI/UX Designer, Backend Developer" />
        </label>
        <label class="form-label">
          <span>Total Slot Tim</span>
          <input type="number" id="new-room-slots" min="2" max="50" value="4" required />
        </label>
      </div>
      <label class="form-label">
        <span>Bio / Deskripsi Singkat Tim</span>
        <textarea id="new-room-note" rows="3" required>Mencari rekan tim yang berkomitmen hingga tahap final dan siap sprint bareng!</textarea>
      </label>
      <label class="pill-check room-chat-toggle-check">
        <input type="checkbox" id="new-room-chat-open" />
        <span>Langsung buka Group Room Chat agar anggota bisa mengirim pesan sekarang</span>
      </label>
      <p class="modal-subtitle" style="margin-bottom:0.2rem;font-size:0.75rem;">
        Otomatis membuat Group Room Chat tim &amp; kamu bisa langsung mengundang teman setelah room terbit.
      </p>
      <button type="submit" class="btn-primary-indigo btn-full">Publikasikan Team Room</button>
    </form>
  `;
  openModal("modal-room-detail");

  document.getElementById("form-create-room").addEventListener("submit", async (e) => {
    e.preventDefault();
    const selectedOppId = (document.getElementById("new-room-opp-id")?.value || "").trim();
    const selectedOpp = allOpps.find((o) => String(o.id) === selectedOppId) || opp || null;
    const roomName = document.getElementById("new-room-name").value.trim();
    const roles = document
      .getElementById("new-room-roles")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const slotsTotal = Math.max(2, Math.min(50, Number(document.getElementById("new-room-slots")?.value) || roles.length + 1 || 4));
    const note = document.getElementById("new-room-note").value.trim();
    const chatOpen = Boolean(document.getElementById("new-room-chat-open")?.checked);
    const numericOppId = /^\d+$/.test(selectedOppId) ? Number(selectedOppId) : null;

    let createdRoomId = null;

    try {
      const payload = {
        ...(selectedOppId ? { oppId: selectedOppId } : {}),
        ...(numericOppId !== null ? { opportunity_id: numericOppId } : {}),
        ...(selectedOpp?.title ? { oppTitle: selectedOpp.title } : {}),
        title: roomName,
        roomName,
        needed_roles: roles,
        neededRoles: roles,
        description: note,
        note,
        bio: note,
        slots_total: slotsTotal,
        slotsTotal,
        chatOpen,
        leader: {
          name: state.user.name,
          univ: state.user.univ,
          email: state.user.email,
          photoUrl: state.user.photoUrl || "",
          role: state.user.skills[0] || "Team Leader"
        }
      };
      const res = await fetch("/api/rooms", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data.error || "Gagal membuat Team Room di server.");
        return;
      }
      const rawRoom = data.room || (data.id ? data : null);
      if (rawRoom) {
        let normalized = normalizeClientRoom(rawRoom);
        if (chatOpen && !normalized.chatOpen) {
          try {
            const toggleRes = await fetch(`/api/rooms/${encodeURIComponent(normalized.id)}/chat-toggle`, {
              method: "POST",
              credentials: "same-origin",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                leaderEmail: state.user.email,
                chat_open: true,
                chatOpen: true
              })
            });
            if (toggleRes.ok) {
              normalized.chatOpen = true;
            }
          } catch (_err) {}
        }
        createdRoomId = normalized.id;
        state.joinedRoomIds.add(normalized.id);
        if (!state.rooms.some((r) => r.id === normalized.id)) {
          state.rooms.unshift(normalized);
        }
      }
      if (data.opportunity) {
        const mappedOpp = fromApiOpportunity(data.opportunity);
        const idx = state.opportunities.findIndex((o) => o.id === mappedOpp.id);
        if (idx >= 0) state.opportunities[idx] = mappedOpp;
      }
      if (createdRoomId && Array.isArray(data.messages)) {
        state.roomMessages[createdRoomId] = mergeChatMessagesUnique(
          data.messages.map(normalizeChatMessage).filter(Boolean),
          []
        );
      }
    } catch (_err) {
      showToast("Gagal terhubung ke server untuk membuat Team Room.");
      return;
    }

    closeModal("modal-room-detail");
    showToast("Team Room & Group Room Chat berhasil dibuat!");
    fetchNotifications();
    renderOpportunities();
    renderRooms();
    if (selectedOpp && state.activeTab === "opp-detail" && state.selectedOppId === selectedOpp.id) {
      const currentOpp = state.opportunities.find((o) => o.id === selectedOpp.id) || selectedOpp;
      refreshOppRoomsSectionOnly(currentOpp);
    }
    if (createdRoomId && state.friends.length) {
      openInviteFriendsModal(createdRoomId);
    }
  });
}

function switchFriendsModalTab(tabName) {
  document.querySelectorAll("[data-friends-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.friendsTab === tabName);
  });
  document.getElementById("panel-my-friends")?.classList.toggle("hidden", tabName !== "my-friends");
  document.getElementById("panel-find-friends")?.classList.toggle("hidden", tabName !== "find-friends");
}

function renderFriendsModalContent() {
  const myList = document.getElementById("my-friends-list");
  const findList = document.getElementById("find-friends-list");
  const countSpan = document.getElementById("my-friends-tab-count");
  if (countSpan) countSpan.textContent = state.friends.length;

  if (myList) {
    const myQuery = (document.getElementById("my-friends-search")?.value || "").toLowerCase().trim();
    const filteredFriends = state.friends.filter(
      (f) =>
        !myQuery ||
        f.name.toLowerCase().includes(myQuery) ||
        (f.univ || "").toLowerCase().includes(myQuery) ||
        (f.major || "").toLowerCase().includes(myQuery) ||
        (f.skills || []).some((s) => s.toLowerCase().includes(myQuery))
    );

    myList.innerHTML = filteredFriends.length
      ? filteredFriends
          .map((f) => {
            const unreadDm = getDmUnreadCount(f.friendKey);
            return `
          <div class="friend-row-card">
            <div class="friend-row-info is-profile-clickable" data-view-user-profile="${escapeHTML(f.email || f.friendKey)}">
              ${renderSmallAvatarHTML(f.name, f.photoUrl, {
                bgColor: "#0E1B48",
                className: "opener-avatar",
                email: f.email || f.friendKey,
                style: "margin-left:0;"
              })}
              <div>
                <p class="friend-row-name">${escapeHTML(f.name)}</p>
                <p class="friend-row-sub">${escapeHTML(f.univ)} • ${escapeHTML(f.major)}</p>
              </div>
            </div>
            <div class="friend-row-actions">
              <button type="button" class="btn-friend-mini" data-view-user-profile="${escapeHTML(f.email || f.friendKey)}">Profil</button>
              <button type="button" class="btn-friend-mini" data-modal-chat-friend="${escapeHTML(f.friendKey)}">
                <span>Chat</span>${unreadDm > 0 ? `<span class="chat-unread-badge">${unreadDm}</span>` : ""}
              </button>
              <button type="button" class="ach-delete-btn" data-modal-remove-friend="${escapeHTML(f.friendKey)}" aria-label="Hapus teman">&times;</button>
            </div>
          </div>
        `;
          })
          .join("")
      : `<p class="empty-state-text">${
          state.friends.length
            ? "Tidak ada connections yang cocok dengan kata kunci pencarianmu."
            : "Belum ada teman ditambahkan. Buka tab <strong>+ Cari &amp; Add Friend</strong> untuk mulai terhubung!"
        }</p>`;

    myList.querySelectorAll("[data-modal-chat-friend]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = state.friends.find((x) => x.friendKey === btn.dataset.modalChatFriend);
        if (f) {
          closeModal("modal-friends");
          openFriendChatModal(f);
        }
      });
    });

    myList.querySelectorAll("[data-modal-remove-friend]").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFriendByKey(btn.dataset.modalRemoveFriend);
      });
    });
  }

  if (findList) {
    const query = (document.getElementById("find-friends-search")?.value || "").toLowerCase().trim();
    const peers = getDiscoverablePeers().filter((p) => {
      if (isFriend(p.friendKey) || p.friend_status === "accepted") return false;
      return (
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.univ.toLowerCase().includes(query) ||
        p.major.toLowerCase().includes(query) ||
        p.friendKey.toLowerCase().includes(query) ||
        (p.skills || []).some((s) => s.toLowerCase().includes(query))
      );
    });

    findList.innerHTML = peers.length
      ? peers
          .map((p) => {
            const btnState = getFriendActionHtmlAndClass(p, { friendLabel: "Chat", showUnread: true });
            return `
              <div class="friend-row-card">
                <div class="friend-row-info is-profile-clickable" data-view-user-profile="${escapeHTML(p.email || p.friendKey)}">
                  ${renderSmallAvatarHTML(p.name, p.photoUrl, {
                    bgColor: "#7A426E",
                    className: "opener-avatar",
                    email: p.email || p.friendKey,
                    style: "margin-left:0;"
                  })}
                  <div>
                    <p class="friend-row-name">${escapeHTML(p.name)}</p>
                    <p class="friend-row-sub">${escapeHTML(p.univ)} • ${escapeHTML(p.major)}</p>
                  </div>
                </div>
                <div class="friend-row-actions">
                  <button type="button" class="btn-friend-mini" data-view-user-profile="${escapeHTML(p.email || p.friendKey)}">Profil</button>
                  <button type="button" class="btn-friend-mini ${btnState.extraClass}" data-modal-add-peer="${escapeHTML(p.friendKey)}" ${btnState.disabledAttr}>
                    ${btnState.html}
                  </button>
                </div>
              </div>
            `;
          })
          .join("")
      : `<p class="empty-state-text">Tidak ditemukan rekan mahasiswa baru yang bisa ditambahkan.</p>`;

    findList.querySelectorAll("[data-modal-add-peer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const peer = peers.find((p) => p.friendKey === btn.dataset.modalAddPeer);
        if (!peer) return;
        const rel = getFriendRelationship(peer);
        if (rel.status === "accepted") {
          closeModal("modal-friends");
          openFriendChatModal(rel.friend || peer);
        } else {
          handleFriendActionClick(peer);
        }
      });
    });
  }
}

function openFriendsModal(defaultTab = "my-friends") {
  requireAuth("Masuk dengan SSO UI untuk melihat daftar teman dan menambahkan rekan kampus.", () => {
    switchFriendsModalTab(defaultTab);
    loadFriendsFromApi();
    loadDiscoverableUsersFromApi(document.getElementById("find-friends-search")?.value || "");
    renderFriendsModalContent();
    openModal("modal-friends");
  });
}

// =====================================================================
// 8B. SERVER BOOTSTRAP & REAL-TIME WEBSOCKET SYNC
// =====================================================================
async function bootstrapFromServer() {
  if (!ENABLE_BACKEND_SYNC) return;
  try {
    const emailParam = state.user?.email ? `?email=${encodeURIComponent(state.user.email)}` : "";
    const res = await fetch(`/api/bootstrap${emailParam}`, { credentials: "same-origin" });
    if (!res.ok) return;
    const data = await res.json();

    if (Array.isArray(data.opportunities)) {
      const mappedAll = data.opportunities.map((o) => fromApiOpportunity(o));
      const activeMapped = mappedAll.filter((o) => o.status !== "closed" && o.deadline > Date.now());
      state.allOpportunities = mergeOpportunitiesWithFallback(activeMapped);
      if (!state.opportunitiesLoadedFromApi) {
        state.opportunities = [...state.allOpportunities];
      }
    }
    if (Array.isArray(data.rooms)) {
      state.rooms = data.rooms.map(normalizeClientRoom).filter(Boolean);
      state.roomsLoadedFromApi = true;
    }
    if (data.roomMessages && typeof data.roomMessages === "object") {
      const normalizedMap = {};
      Object.entries(data.roomMessages).forEach(([rid, arr]) => {
        if (!Array.isArray(arr)) return;
        normalizedMap[rid] = mergeChatMessagesUnique(
          arr.map(normalizeChatMessage).filter(Boolean),
          []
        );
      });
      state.roomMessages = normalizedMap;
    }
    if (Array.isArray(data.friends)) {
      state.friends = data.friends.map(normalizeFriendItem).filter(Boolean);
    }
    if (!state.user) {
      state.savedIds = new Set();
    } else if (data.savedProfile && Array.isArray(data.savedProfile.savedIds)) {
      state.savedIds = new Set(data.savedProfile.savedIds.map(String));
    } else if (data.savedProfile) {
      state.savedIds = new Set();
    }
    if (Array.isArray(data.notifications)) {
      state.notifications = data.notifications;
      state.unreadNotificationsCount =
        typeof data.unreadNotificationsCount === "number"
          ? data.unreadNotificationsCount
          : data.notifications.filter((n) => !n.is_read).length;
    }
    if (Array.isArray(data.pendingInvites)) {
      state.pendingInvites = data.pendingInvites;
    }
    if (Array.isArray(data.pendingRoomIds)) {
      state.pendingRoomIds = new Set(data.pendingRoomIds.map(String));
    }
    if (Array.isArray(data.joinedRoomIds)) {
      state.joinedRoomIds = new Set(data.joinedRoomIds.map(String));
    }

    if (state.user?.email) {
      fetchChatUnread();
      loadLeaderRoomRequestsFromApi();
    }

    syncNavbarAuthUI();
    if (state.activeTab === "explore") renderOpportunities();
    if (state.activeTab === "rooms") renderRooms();
    if (state.activeTab === "friends") renderFriendsPage();
    if (state.activeTab === "match") renderSmartMatch();
    if (state.activeTab === "save") renderSaved();
    if (state.activeTab === "profile") renderProfile();
  } catch (_err) {
    if (!state.roomsLoadedFromApi && !state.rooms.length) {
      const fallbackRooms = typeof FALLBACK_ROOMS !== "undefined" ? FALLBACK_ROOMS : [];
      state.rooms = fallbackRooms.map(normalizeClientRoom).filter(Boolean);
      if (state.activeTab === "rooms") renderRooms();
    }
  }
}

let activeRealtimeWs = null;
let wsReconnectTimer = null;
let wsHeartbeatTimer = null;
let wsEverConnected = false;
let wsUnsupported = false;
let realtimePollTimer = null;
let lastRealtimeSyncAt = 0;
let realtimeLifecycleBound = false;

async function syncActiveChatFromServer() {
  if (!ENABLE_BACKEND_SYNC || !state.user?.email || !state.activeChat) return;
  if (state.activeChat.type === "room") {
    try {
      const roomId = state.activeChat.targetId;
      const res = await fetch(
        `/api/rooms/${encodeURIComponent(roomId)}/messages?email=${encodeURIComponent(state.user.email)}&limit=30&offset=0`,
        { credentials: "same-origin" }
      );
      if (res.ok) {
        const data = await res.json();
        const rawMsgs = Array.isArray(data.results) ? data.results : Array.isArray(data.messages) ? data.messages : [];
        const incoming = rawMsgs.map(normalizeChatMessage).filter(Boolean);
        const existing = state.roomMessages[roomId] || [];
        const merged = mergeChatMessagesUnique(existing, incoming);
        state.unreadRooms[roomId] = 0;
        if (merged.length !== existing.length) {
          state.roomMessages[roomId] = merged;
          renderActiveChatMessages({ preserveScroll: true });
        }
      }
    } catch (_err) {}
  } else if (state.activeChat.type === "dm") {
    try {
      const friendKey = state.activeChat.targetId;
      const threadKey = getDmThreadKey(state.user.email, friendKey);
      const res = await fetch(
        `/api/friends/dm?userEmail=${encodeURIComponent(state.user.email)}&friendKey=${encodeURIComponent(friendKey)}&limit=30&offset=0`,
        { credentials: "same-origin" }
      );
      if (res.ok) {
        const data = await res.json();
        const rawMsgs = Array.isArray(data.results) ? data.results : Array.isArray(data.messages) ? data.messages : [];
        const incoming = rawMsgs.map(normalizeChatMessage).filter(Boolean);
        const existing = state.dmMessages[threadKey] || [];
        const merged = mergeChatMessagesUnique(existing, incoming);
        state.unreadDms[friendKey] = 0;
        if (merged.length !== existing.length) {
          state.dmMessages[threadKey] = merged;
          renderActiveChatMessages({ preserveScroll: true });
        }
      }
    } catch (_err) {}
  }
}

async function syncRealtimeState({ force = false } = {}) {
  if (!ENABLE_BACKEND_SYNC || !state.user?.email) return;
  const now = Date.now();
  if (!force && now - lastRealtimeSyncAt < 1800) return;
  lastRealtimeSyncAt = now;

  fetchNotifications();
  fetchChatUnread();
  if (state.activeTab === "friends") loadFriendsFromApi({ silent: true });
  if (state.activeTab === "rooms") {
    loadInvitesFromApi();
    loadLeaderRoomRequestsFromApi();
  }
  if (state.activeTab === "match") loadSmartMatchFromApi({ silent: true });
  await syncActiveChatFromServer();
}

function bindRealtimeLifecycleEvents() {
  if (realtimeLifecycleBound) return;
  realtimeLifecycleBound = true;
  window.addEventListener("focus", () => {
    syncRealtimeState({ force: false });
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      syncRealtimeState({ force: false });
      if (
        ENABLE_BACKEND_SYNC &&
        authConfigState.realtimeWs &&
        !wsUnsupported &&
        (!activeRealtimeWs || activeRealtimeWs.readyState > WebSocket.OPEN)
      ) {
        connectRealtimeSocket();
      }
    }
  });
}

function startRealtimePolling() {
  if (realtimePollTimer) return;
  realtimePollTimer = setInterval(async () => {
    if (document.visibilityState !== "visible" || !state.user?.email) return;
    const isWsOpen = Boolean(activeRealtimeWs && activeRealtimeWs.readyState === WebSocket.OPEN && !wsUnsupported);
    if (isWsOpen && Date.now() - lastRealtimeSyncAt < 20000) return;
    await syncRealtimeState({ force: true });
  }, 4000);
}

function connectRealtimeSocket() {
  if (!ENABLE_BACKEND_SYNC) return;
  bindRealtimeLifecycleEvents();
  startRealtimePolling();
  if (!authConfigState.realtimeWs || wsUnsupported) {
    wsUnsupported = true;
    return;
  }
  if (
    activeRealtimeWs &&
    (activeRealtimeWs.readyState === WebSocket.OPEN || activeRealtimeWs.readyState === WebSocket.CONNECTING)
  ) {
    return;
  }
  if (wsReconnectTimer) {
    clearTimeout(wsReconnectTimer);
    wsReconnectTimer = null;
  }

  try {
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    const ws = new WebSocket(`${proto}//${window.location.host}/ws`);
    activeRealtimeWs = ws;

    ws.addEventListener("open", () => {
      const isReconnect = wsEverConnected;
      wsEverConnected = true;
      if (wsHeartbeatTimer) clearInterval(wsHeartbeatTimer);
      wsHeartbeatTimer = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
          try {
            ws.send(JSON.stringify({ type: "ping" }));
          } catch (_err) {}
        }
      }, 25000);
      if (isReconnect) {
        syncRealtimeState({ force: true });
      }
    });

    ws.addEventListener("message", (evt) => {
      try {
        const frame = JSON.parse(evt.data);
        const { type, payload } = frame || {};

        if (type === "opportunity:created" && payload) {
          const mappedOpp = fromApiOpportunity(payload);
          if (!state.allOpportunities.some((o) => o.id === mappedOpp.id || (mappedOpp.apiId && o.apiId === mappedOpp.apiId))) {
            state.allOpportunities.unshift(mappedOpp);
          }
          if (!state.opportunities.some((o) => o.id === mappedOpp.id || (mappedOpp.apiId && o.apiId === mappedOpp.apiId))) {
            state.opportunities.unshift(mappedOpp);
            if (state.activeTab === "explore") renderOpportunities();
          }
          syncNavbarAuthUI();
        } else if (type === "opportunity:updated" && payload) {
          const mappedOpp = fromApiOpportunity(payload);
          const allIdx = state.allOpportunities.findIndex(
            (o) => o.id === mappedOpp.id || (mappedOpp.apiId && String(o.apiId) === String(mappedOpp.apiId))
          );
          if (allIdx >= 0) state.allOpportunities[allIdx] = mappedOpp;
          const idx = state.opportunities.findIndex(
            (o) => o.id === mappedOpp.id || (mappedOpp.apiId && String(o.apiId) === String(mappedOpp.apiId))
          );
          if (idx >= 0) state.opportunities[idx] = mappedOpp;
          syncNavbarAuthUI();
          if (state.activeTab === "explore") renderOpportunities();
          if (state.activeTab === "save") renderSaved();
          if (state.activeTab === "opp-detail" && state.selectedOppId === mappedOpp.id) {
            openOpportunityDetailPage(mappedOpp, { withLoader: false });
          }
        } else if (type === "opportunity:deleted" && payload?.id != null) {
          const delId = String(payload.id);
          state.opportunities = state.opportunities.filter(
            (o) => o.id !== delId && String(o.apiId ?? "") !== delId
          );
          state.allOpportunities = state.allOpportunities.filter(
            (o) => o.id !== delId && String(o.apiId ?? "") !== delId
          );
          state.savedIds.delete(delId);
          syncNavbarAuthUI();
          if (state.activeTab === "explore") renderOpportunities();
          if (state.activeTab === "save") renderSaved();
          if (state.activeTab === "opp-detail" && String(state.selectedOppId) === delId) {
            switchTab(state.returnTab || "explore", false);
          }
        } else if (type === "room:created" && payload?.room) {
          const normalized = normalizeClientRoom(payload.room);
          if (normalized && !state.rooms.some((r) => r.id === normalized.id)) {
            state.rooms.unshift(normalized);
          }
          if (normalized && state.user?.email && isRoomJoinedByUser(normalized)) {
            state.joinedRoomIds.add(normalized.id);
          }
          if (payload.opportunity) {
            const mappedOpp = fromApiOpportunity(payload.opportunity);
            const idx = state.opportunities.findIndex((o) => o.id === mappedOpp.id);
            if (idx >= 0) state.opportunities[idx] = mappedOpp;
          }
          if (normalized && Array.isArray(payload.messages)) {
            state.roomMessages[normalized.id] = mergeChatMessagesUnique(
              payload.messages.map(normalizeChatMessage).filter(Boolean),
              []
            );
          }
          if (state.activeTab === "explore") renderOpportunities();
          if (state.activeTab === "rooms") renderRooms({ animate: false });
          if (normalized && state.activeTab === "opp-detail" && normalized.oppId === state.selectedOppId) {
            const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
            if (opp) refreshOppRoomsSectionOnly(opp);
          }
        } else if (type === "room:updated" && payload?.room) {
          const normalized = normalizeClientRoom(payload.room);
          if (normalized) {
            const idx = state.rooms.findIndex((r) => r.id === normalized.id);
            if (idx >= 0) state.rooms[idx] = normalized;
            else state.rooms.unshift(normalized);
            if (Array.isArray(payload.messages)) {
              state.roomMessages[normalized.id] = payload.messages;
            }
            if (state.user?.email) {
              loadInvitesFromApi();
            }
            if (state.activeTab === "rooms") renderRooms();
            if (state.activeTab === "opp-detail" && normalized.oppId === state.selectedOppId) {
              const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
              if (opp) refreshOppRoomsSectionOnly(opp);
            }
            if (state.activeChat?.type === "room" && state.activeChat.targetId === normalized.id) {
              syncRoomChatLockUI(normalized);
              renderActiveChatMessages();
            }
            const inviteModal = document.getElementById("modal-invite-friends");
            if (inviteModal && !inviteModal.classList.contains("hidden") && activeInviteRoomId === normalized.id) {
              renderInviteFriendsList();
            }
          }
        } else if (type === "room:deleted" && (payload?.roomId || payload?.id)) {
          const delRoomId = String(payload.roomId || payload.id);
          state.rooms = state.rooms.filter((r) => r.id !== delRoomId);
          state.joinedRoomIds.delete(delRoomId);
          state.pendingRoomIds.delete(delRoomId);
          delete state.roomMessages[delRoomId];
          if (state.activeChat?.type === "room" && state.activeChat.targetId === delRoomId) {
            leaveChatPage();
          }
          if (state.activeTab === "rooms") renderRooms();
          if (state.activeTab === "explore") renderOpportunities();
          if (state.activeTab === "opp-detail" && state.selectedOppId) {
            const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
            if (opp) refreshOppRoomsSectionOnly(opp);
          }
        } else if (type === "pong") {
          return;
        } else if (type === "room:message" && payload?.roomId) {
          const normMsg = normalizeChatMessage(payload);
          if (normMsg) {
            if (!Array.isArray(state.roomMessages[payload.roomId])) {
              state.roomMessages[payload.roomId] = [];
            }
            if (!state.roomMessages[payload.roomId].some((m) => m.id === normMsg.id)) {
              state.roomMessages[payload.roomId].push(normMsg);
              const isViewingThisRoom =
                state.activeTab === "chat" &&
                state.activeChat?.type === "room" &&
                state.activeChat.targetId === payload.roomId;
              const myEmail = state.user?.email?.toLowerCase().trim() || "";
              const isFromSelf = myEmail && String(normMsg.senderEmail || "").toLowerCase() === myEmail;
              const targetRoom = state.rooms.find((r) => r.id === payload.roomId);
              const isMember = Boolean(targetRoom && isRoomJoinedByUser(targetRoom));
              if (isViewingThisRoom) {
                state.unreadRooms[payload.roomId] = 0;
                renderActiveChatMessages();
                if (!isFromSelf && myEmail) {
                  fetch(
                    `/api/rooms/${encodeURIComponent(payload.roomId)}/messages?email=${encodeURIComponent(myEmail)}&limit=1&offset=0`,
                    { credentials: "same-origin" }
                  ).catch(() => {});
                }
              } else if (isMember && !isFromSelf && !normMsg.isSystem) {
                state.unreadRooms[payload.roomId] = getRoomUnreadCount(payload.roomId) + 1;
                showToast(`Pesan baru di ${targetRoom?.roomName || "Team Room"}: ${normMsg.senderName || "Teman"}`);
              }
              if (state.activeTab === "rooms") renderRooms({ animate: false });
              if (state.activeTab === "opp-detail" && state.selectedOppId) {
                const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
                if (opp) refreshOppRoomsSectionOnly(opp);
              }
            }
          }
        } else if (type === "dm:message" && payload?.threadKey) {
          const normMsg = normalizeChatMessage(payload);
          if (normMsg) {
            const myEmail = state.user?.email?.toLowerCase().trim() || "";
            const senderLower = String(normMsg.senderEmail || "").toLowerCase().trim();
            const recipientLower = String(payload.recipientEmail || normMsg.recipientEmail || "").toLowerCase().trim();
            const threadParts = String(payload.threadKey || "").toLowerCase().split("__");
            const involvesMe = Boolean(
              myEmail && (senderLower === myEmail || recipientLower === myEmail || threadParts.includes(myEmail))
            );
            if (!involvesMe) return;

            if (!Array.isArray(state.dmMessages[payload.threadKey])) {
              state.dmMessages[payload.threadKey] = [];
            }
            if (!state.dmMessages[payload.threadKey].some((m) => m.id === normMsg.id)) {
              state.dmMessages[payload.threadKey].push(normMsg);
              const currentThread =
                state.activeChat?.type === "dm" && state.user
                  ? getDmThreadKey(state.user.email, state.activeChat.targetId)
                  : "";
              const isViewingThisDm = state.activeTab === "chat" && currentThread === payload.threadKey;
              const partnerKey =
                senderLower === myEmail
                  ? recipientLower || String(state.activeChat?.targetId || "").toLowerCase().trim()
                  : senderLower;
              if (isViewingThisDm) {
                if (partnerKey) state.unreadDms[partnerKey] = 0;
                renderActiveChatMessages();
                if (senderLower !== myEmail && partnerKey) {
                  fetch(
                    `/api/friends/dm?userEmail=${encodeURIComponent(state.user.email)}&friendKey=${encodeURIComponent(partnerKey)}&limit=1&offset=0`,
                    { credentials: "same-origin" }
                  ).catch(() => {});
                  let changedNotif = false;
                  state.notifications = state.notifications.map((n) => {
                    const nSender = String(n?.meta?.senderEmail || "").toLowerCase().trim();
                    if (!n.is_read && (n.type === "dm_received" || n.type === "direct_message") && nSender === partnerKey) {
                      changedNotif = true;
                      return { ...n, is_read: true };
                    }
                    return n;
                  });
                  if (changedNotif) {
                    state.unreadNotificationsCount = state.notifications.filter((n) => !n.is_read).length;
                    renderNotificationsUI();
                  }
                }
              } else if (senderLower !== myEmail && partnerKey) {
                state.unreadDms[partnerKey] = getDmUnreadCount(partnerKey) + 1;
                refreshUnreadAwareViews();
                showToast(`Pesan baru dari ${normMsg.senderName || "Teman"}`);
              }
            }
          }
        } else if (type === "notification:new" && payload) {
          const notif =
            payload.notification && typeof payload.notification === "object"
              ? payload.notification
              : payload;
          const recipient = String(
            payload.recipient_email || payload.recipientEmail || notif.recipient_email || ""
          )
            .toLowerCase()
            .trim();
          const myEmail = state.user?.email?.toLowerCase().trim() || "";
          if (myEmail && (!recipient || recipient === myEmail) && notif && notif.id != null) {
            const notifSender = String(notif?.meta?.senderEmail || "").toLowerCase().trim();
            const activePartner =
              state.activeTab === "chat" && state.activeChat?.type === "dm"
                ? String(state.activeChat.targetId || "").toLowerCase().trim()
                : "";
            const isViewingSenderDm =
              Boolean(activePartner && notifSender && activePartner === notifSender) &&
              (notif.type === "dm_received" || notif.type === "direct_message");

            const normalizedNotif = isViewingSenderDm ? { ...notif, is_read: true } : notif;
            if (!state.notifications.some((n) => String(n.id) === String(normalizedNotif.id))) {
              state.notifications.unshift(normalizedNotif);
              if (!normalizedNotif.is_read) {
                state.unreadNotificationsCount = Number(state.unreadNotificationsCount || 0) + 1;
              }
              renderNotificationsUI();
            }
            if (isViewingSenderDm && !notif.is_read) {
              markNotificationsRead({ ids: [notif.id] });
            }

            if (["friend_request", "friend_accepted", "friend_rejected"].includes(notif.type)) {
              loadFriendsFromApi();
              if (state.activeTab === "friends") {
                loadDiscoverableUsersFromApi(document.getElementById("friends-page-find-search")?.value || "");
              }
            } else if (["match_invite", "match_accepted", "match_rejected"].includes(notif.type)) {
              loadSmartMatchFromApi();
              if (notif.type === "match_accepted") {
                loadFriendsFromApi();
                if (typeof bootstrapFromServer === "function") {
                  bootstrapFromServer().then(() => {
                    if (state.activeTab === "rooms" && typeof renderRooms === "function") {
                      renderRooms({ animate: false });
                    }
                  });
                }
              }
            } else if (
              [
                "room_invite",
                "room_invite_declined",
                "join_request",
                "request_accepted",
                "request_rejected",
                "room_joined",
                "room_left",
                "room_kicked"
              ].includes(notif.type)
            ) {
              loadInvitesFromApi();
              loadLeaderRoomRequestsFromApi();
            }
          }
        } else if (type === "friends:updated") {
          const myEmail = state.user?.email?.toLowerCase().trim() || "";
          const targetEmails = Array.isArray(payload?.emails)
            ? payload.emails.map((e) => String(e || "").toLowerCase().trim())
            : [];
          if (myEmail && (!targetEmails.length || targetEmails.includes(myEmail))) {
            loadFriendsFromApi();
            if (state.activeTab === "friends") {
              loadDiscoverableUsersFromApi(document.getElementById("friends-page-find-search")?.value || "");
            }
          }
        } else if (type === "match:updated") {
          const myEmail = state.user?.email?.toLowerCase().trim() || "";
          const targetEmails = Array.isArray(payload?.emails)
            ? payload.emails.map((e) => String(e || "").toLowerCase().trim())
            : [];
          if (myEmail && (!targetEmails.length || targetEmails.includes(myEmail))) {
            loadSmartMatchFromApi();
          }
        }
      } catch (_err) {}
    });

    ws.addEventListener("error", () => {
      if (wsHeartbeatTimer) {
        clearInterval(wsHeartbeatTimer);
        wsHeartbeatTimer = null;
      }
      if (!wsEverConnected) {
        wsUnsupported = true;
      }
      startRealtimePolling();
    });

    ws.addEventListener("close", () => {
      if (wsHeartbeatTimer) {
        clearInterval(wsHeartbeatTimer);
        wsHeartbeatTimer = null;
      }
      if (activeRealtimeWs === ws) {
        activeRealtimeWs = null;
      }
      startRealtimePolling();
      if (wsUnsupported || !wsEverConnected) {
        return;
      }
      if (!wsReconnectTimer) {
        wsReconnectTimer = setTimeout(connectRealtimeSocket, 4000);
      }
    });
  } catch (_err) {
    wsUnsupported = true;
    startRealtimePolling();
  }
}

// =====================================================================
// 9. EVENT LISTENERS INITIALIZATION
// =====================================================================
document.addEventListener("DOMContentLoaded", async () => {
  initPixelStars();
  const initialSavedPage = getLastPageState();
  if ((initialSavedPage && initialSavedPage.inDashboard) || (!initialSavedPage && state.user)) {
    document.getElementById("hero-view")?.classList.add("hidden");
    document.getElementById("dashboard-view")?.classList.remove("hidden");
    document.body.classList.add("dashboard-active");
  }
  syncNavbarAuthUI();
  await initAuthConfig();
  await hydrateSessionFromDjango();
  await bootstrapFromServer();
  await loadOpportunitiesFromApi();
  connectRealtimeSocket();

  const savedPage = getLastPageState();
  if (savedPage && savedPage.inDashboard) {
    const targetTab = savedPage.activeTab || "explore";
    state.selectedCategory = savedPage.selectedCategory || "Semua";
    state.returnTab = savedPage.returnTab || "explore";

    document.getElementById("hero-view")?.classList.add("hidden");
    document.getElementById("dashboard-view")?.classList.remove("hidden");
    document.body.classList.add("dashboard-active");
    syncNavbarAuthUI();
    syncFilterChips();

    if (targetTab === "opp-detail" && savedPage.selectedOppId) {
      const targetOpp =
        state.opportunities.find((o) => String(o.id) === String(savedPage.selectedOppId)) ||
        state.allOpportunities.find((o) => String(o.id) === String(savedPage.selectedOppId));
      if (targetOpp) {
        openOpportunityDetailPage(targetOpp, { withLoader: false });
      } else {
        switchTab("explore", false);
      }
    } else if (targetTab === "save" && !state.user) {
      switchTab("explore", false);
    } else {
      switchTab(targetTab, false);
    }
  } else if (!savedPage && state.user) {
    enterDashboard("Semua", "explore");
  } else {
    // Jika berada di Hero View, pastikan Panda Companion tetap aktif & terlihat
    window.SinfoMotion?.initHeroPandaCompanion?.();
  }

  if (window.SinfoMotion) {
    window.SinfoMotion.initSmoothScroll();
    window.SinfoMotion.initWordReveals();
    window.SinfoMotion.initHeroEntrance();
    window.SinfoMotion.initSvgLines();
    window.SinfoMotion.initHeroPandaCompanion();
    window.SinfoMotion.animateCards(document.getElementById("how-cards-grid"), ".how-card", true);
  }

  window.addEventListener("storage", (e) => {
    if (e.key === USER_SESSION_KEY) {
      state.user = loadUserSession();
      if (!state.user) hideRoomHoverPopoutImmediate();
      syncNavbarAuthUI();
      if (state.activeTab === "profile") renderProfile();
    }
  });

  // Hover pop-out interactions & hide on scroll
  const roomHoverPopout = document.getElementById("room-hover-popout");
  if (roomHoverPopout) {
    roomHoverPopout.addEventListener("mouseenter", () => {
      clearTimeout(roomPopoutHideTimer);
    });
    roomHoverPopout.addEventListener("mouseleave", () => {
      scheduleHideRoomHoverPopout();
    });
  }
 window.addEventListener("scroll", hideRoomHoverPopoutImmediate, { passive: true });


// Floating Action Button (+ Posting khusus Mobile)
document.getElementById("mobile-fab-post")?.addEventListener("click", () => {
  closeAllPagePopups();
  closeMobileDrawers();
  requireAuth("Masuk dengan SSO UI untuk mempublikasikan informasi kegiatan baru.", () => {
    resetPostFormMode();
    openModal("modal-post-info");
  });
});

  // Mobile compact navbar drawer toggles
  [
    ["hero-mobile-menu-btn", "hero-mobile-drawer"],
    ["dash-mobile-menu-btn", "dash-mobile-drawer"]
  ].forEach(([btnId, drawerId]) => {
    const btn = document.getElementById(btnId);
    const drawer = document.getElementById(drawerId);
    if (!btn || !drawer) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = drawer.classList.contains("hidden");
      closeMobileDrawers();
      if (willOpen) {
        drawer.classList.remove("hidden");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".white-glass-navbar")) {
      closeMobileDrawers();
    }
    if (!e.target.closest("#notif-bell-wrap")) {
      closeNotificationsPopover();
    }
  });

  // Hero category links (desktop + mobile drawer)
  document.querySelectorAll("[data-hero-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.heroCat;
      closeMobileDrawers();
      triggerPandaTransition("explore", `Nyam nyam... Membuka ${cat}`, () => {
        enterDashboard(cat, "explore");
      });
    });
  });

  // Workflow "Cara Kerja" step cards -> jump directly into the corresponding tab with distinct Panda animation
  document.querySelectorAll("[data-jump-tab]").forEach((card) => {
    card.addEventListener("click", () => {
      const tab = card.dataset.jumpTab;
      if (tab === "save") {
        requireAuth("Masuk dengan SSO UI untuk melihat daftar kegiatan yang kamu simpan.", () => {
          triggerPandaTransition("save", "Menjaga tenggat... Membuka Daftar Save", () => {
            enterDashboard("Semua", "save");
          });
        });
        return;
      }
      const labels = {
        explore: "Nyam nyam... Membuka Explore",
        rooms: "Tok tok... Masuk ke Team Rooms",
        match: "Memindai radar... Mencocokkan Rekan Tim"
      };
      triggerPandaTransition(tab, labels[tab] || "Memuat ruang...", () => {
        enterDashboard("Semua", tab);
      });
    });
  });

  // Hero "Explore" button (Guest Read-Only)
  document.getElementById("hero-explore-btn").addEventListener("click", () => {
    triggerPandaTransition("explore", "Nyam nyam... Membuka Mode Explore", () => {
      enterDashboard("Semua", "explore");
    });
  });

  // Hero "Masuk dengan SSO UI" button
  document.getElementById("hero-google-btn").addEventListener("click", () => {
    if (state.user) {
      triggerPandaTransition("explore", "Nyam nyam... Menyiapkan Beranda SI INFO", () => {
        enterDashboard("Semua", "explore");
      });
      return;
    }
    window.location.href = authConfigState.ssoLoginUrl || "/api/auth/sso/login";
  });

  // Dashboard Brand -> Back to Hero
  document.getElementById("dash-brand-btn").addEventListener("click", () => {
    closeAllPagePopups();
    triggerPandaTransition(
      "explore",
      "Nyam nyam... Kembali ke Halaman Utama",
      () => {
        if (window.SinfoMotion && typeof window.SinfoMotion.destroyOppOtherPinnedScroll === "function") {
          window.SinfoMotion.destroyOppOtherPinnedScroll();
        }
        document.getElementById("dashboard-view").classList.add("hidden");
        document.getElementById("hero-view").classList.remove("hidden");
        document.body.classList.remove("dashboard-active");
        saveLastPageState();
        if (window.SinfoMotion) {
          window.SinfoMotion.scrollToTopImmediate?.();
          window.SinfoMotion.refreshScrollTrigger?.();
          window.SinfoMotion.initHeroPandaCompanion?.();
        }
      },
      { subtitle: "Lagi makan sate sambil membawamu kembali ke beranda awal SI INFO..." }
    );
  });

  // Dashboard Navigation Tabs
  document.querySelectorAll(".dash-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      if (tab === "save") {
        requireAuth("Masuk dengan SSO UI untuk melihat daftar kegiatan yang kamu simpan.", () => {
          switchTab("save", true);
        });
        return;
      }
      switchTab(tab, true);
    });
  });

  // Profile Avatar Button -> Profile View
  document.getElementById("btn-profile-icon").addEventListener("click", () => {
    if (state.user) switchTab("profile", true);
  });

  // Profile Photo Upload Handler -> Opens interactive Manual Adjuster before saving
  document.getElementById("profile-photo-file-input")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !state.user) return;
    openAvatarAdjustModal({
      srcOrFile: file,
      frameShape: state.user.avatarFrame || "circle",
      onApply: async (croppedDataUrl, originalDataUrl) => {
        if (!state.user) return;
        const uploaded = await uploadMediaFile("/api/upload/avatar", croppedDataUrl, {
          originalDataUrl
        });
        if (uploaded && uploaded.url && isSafeAvatarSrc(uploaded.url)) {
          state.user.photoUrl = uploaded.url;
        } else if (isSafeAvatarSrc(croppedDataUrl)) {
          state.user.photoUrl = croppedDataUrl;
        } else {
          showToast("Gagal memproses foto profil.");
          return;
        }
        if (originalDataUrl) state.user.photoOriginalUrl = originalDataUrl;
        await saveUserSession();
        syncNavbarAuthUI();
        if (state.activeTab === "profile") renderProfile();
        if (state.activeTab === "explore") renderOpportunities();
        if (state.activeTab === "rooms") renderRooms({ animate: false });
        if (state.activeTab === "calendar") renderCalendar();
        showToast("Foto profil berhasil disesuaikan & diperbarui!");
      }
    });
  });

  // Hero Avatar Button -> Jump to Profile View
  document.getElementById("hero-profile-btn").addEventListener("click", () => {
    if (!state.user) return;
    triggerPandaTransition("profile", "Cek kartu... Membuka Profil Mahasiswa", () => {
      enterDashboard("Semua", "profile");
    });
  });

  // Notification Bell Popover & Mark All Read
  document.getElementById("btn-notifications")?.addEventListener("click", (e) => {
    e.stopPropagation();
    const pop = document.getElementById("notifications-popover");
    const btn = document.getElementById("btn-notifications");
    if (!pop) return;
    const willOpen = pop.classList.contains("hidden");
    closeMobileDrawers();
    pop.classList.toggle("hidden", !willOpen);
    btn?.setAttribute("aria-expanded", willOpen ? "true" : "false");
    if (willOpen) {
      renderNotificationsUI();
      fetchNotifications();
    }
  });

  document.getElementById("btn-mark-all-notifs-read")?.addEventListener("click", () => {
    markNotificationsRead({ all: true });
  });

  // Dedicated Teman Page & Friends Modal Search
  let userSearchDebounce = null;
  document.getElementById("friends-page-my-search")?.addEventListener("input", () => {
    renderFriendsPage();
  });
  document.getElementById("friends-page-find-search")?.addEventListener("input", (e) => {
    renderFriendsPage();
    clearTimeout(userSearchDebounce);
    userSearchDebounce = setTimeout(() => {
      loadDiscoverableUsersFromApi(e.target.value || "");
    }, 240);
  });

  // Quick-add Achievement & Interest buttons (mobile drawers)
  document.getElementById("hero-mobile-add-ach")?.addEventListener("click", () => {
    closeMobileDrawers();
    openAchIntModal("achievement");
  });
  document.getElementById("dash-mobile-add-ach-btn")?.addEventListener("click", () => {
    closeMobileDrawers();
    openAchIntModal("achievement");
  });
  document.querySelectorAll("[data-friends-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchFriendsModalTab(btn.dataset.friendsTab);
      renderFriendsModalContent();
    });
  });
  document.getElementById("my-friends-search")?.addEventListener("input", () => {
    renderFriendsModalContent();
  });
  document.getElementById("find-friends-search")?.addEventListener("input", (e) => {
    renderFriendsModalContent();
    clearTimeout(userSearchDebounce);
    userSearchDebounce = setTimeout(() => {
      loadDiscoverableUsersFromApi(e.target.value || "");
    }, 240);
  });
  document.getElementById("invite-friends-search")?.addEventListener("input", () => {
    renderInviteFriendsList();
  });

  // Edit Team Room Form (Ketua Tim)
  document.getElementById("form-edit-room")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state.user) return;
    const roomId = document.getElementById("edit-room-id").value;
    const roomName = document.getElementById("edit-room-name").value.trim();
    const roles = document
      .getElementById("edit-room-roles")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const slotsTotal = Number(document.getElementById("edit-room-slots").value) || 3;
    const status = document.getElementById("edit-room-status").value === "closed" ? "closed" : "open";
    const bio = document.getElementById("edit-room-bio").value.trim();
    const errEl = document.getElementById("edit-room-error");
    if (errEl) {
      errEl.textContent = "";
      errEl.classList.add("hidden");
    }

    try {
      const res = await fetch(`/api/rooms/${encodeURIComponent(roomId)}`, {
        method: "PATCH",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leaderEmail: state.user.email,
          title: roomName,
          roomName,
          needed_roles: roles,
          neededRoles: roles,
          slots_total: slotsTotal,
          slotsTotal,
          status,
          description: bio,
          bio
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (errEl) {
          errEl.textContent = data.error || "Gagal menyimpan perubahan Team Room.";
          errEl.classList.remove("hidden");
        }
        return;
      }
      const rawRoom = data.room || (data.id && data.title ? data : null);
      if (rawRoom) {
        const normalized = normalizeClientRoom(rawRoom);
        const idx = state.rooms.findIndex((r) => r.id === normalized.id);
        if (idx >= 0) state.rooms[idx] = normalized;
        if (state.activeChat?.type === "room" && state.activeChat.targetId === normalized.id) {
          syncRoomChatLockUI(normalized);
        }
      } else {
        await bootstrapFromServer();
      }
      closeModal("modal-edit-room");
      showToast("Perubahan Team Room berhasil disimpan!");
      fetchNotifications();
      renderRooms();
      renderOpportunities();
      if (state.activeTab === "opp-detail" && state.selectedOppId) {
        const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
        if (opp) refreshOppRoomsSectionOnly(opp);
      }
    } catch (_err) {
      if (errEl) {
        errEl.textContent = "Gagal terhubung ke server.";
        errEl.classList.remove("hidden");
      }
    }
  });

  // Mandatory Cover Letter Modal Events
  document.getElementById("join-letter-text")?.addEventListener("input", updateJoinLetterCounter);
  document.getElementById("form-join-letter")?.addEventListener("submit", (e) => {
    e.preventDefault();
    submitPendingJoinWithLetter();
  });

  // Leader Chat Lock/Unlock & Invite shortcuts inside Group Room Chat Modal
  document.getElementById("btn-toggle-room-chat")?.addEventListener("click", () => {
    if (state.activeChat?.type === "room") {
      toggleRoomChatAccess(state.activeChat.targetId);
    }
  });
  document.getElementById("btn-chat-invite-friends")?.addEventListener("click", () => {
    if (state.activeChat?.type === "room") {
      openInviteFriendsModal(state.activeChat.targetId);
    }
  });

  // Team Room & Direct Chat Composer Form (Validation & Error UI)
  document.getElementById("form-send-chat")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state.activeChat || !state.user) return;
    setChatComposerError("");
    const inputEl = document.getElementById("chat-message-input");
    const rawValue = inputEl ? inputEl.value : "";
    const text = rawValue.trim();

    if (!text) {
      setChatComposerError("Pesan tidak boleh kosong.");
      inputEl?.focus();
      return;
    }
    if (text.length > 600) {
      setChatComposerError(`Pesan melebihi batas maksimal 600 karakter (${text.length}/600).`);
      inputEl?.focus();
      return;
    }

    if (state.activeChat.type === "room") {
      const roomId = state.activeChat.targetId;
      const room = state.rooms.find((r) => r.id === roomId);
      if (room && !room.chatOpen) {
        syncRoomChatLockUI(room);
        setChatComposerError("Fitur chat room saat ini sedang dikunci oleh Ketua Tim.");
        return;
      }
      try {
        const res = await fetch(`/api/rooms/${encodeURIComponent(roomId)}/messages`, {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            senderName: state.user.name,
            sender_name: state.user.name,
            senderEmail: state.user.email,
            senderUniv: state.user.univ,
            content: text,
            text
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          if (res.status === 403 && room) {
            room.chatOpen = false;
            syncRoomChatLockUI(room);
          }
          setChatComposerError(data.error || "Gagal mengirim pesan ke room.");
          return;
        }
        if (inputEl) inputEl.value = "";
        if (!Array.isArray(state.roomMessages[roomId])) state.roomMessages[roomId] = [];
        const normMsg = normalizeChatMessage(data.message || (data.id ? data : null));
        if (normMsg && !state.roomMessages[roomId].some((m) => m.id === normMsg.id)) {
          state.roomMessages[roomId].push(normMsg);
        }
        renderActiveChatMessages();
        if (state.activeTab === "rooms") renderRooms();
        if (state.activeTab === "opp-detail" && state.selectedOppId) {
          const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
          if (opp) refreshOppRoomsSectionOnly(opp);
        }
      } catch (_err) {
        setChatComposerError("Gagal terhubung ke server untuk mengirim pesan.");
      }
    } else if (state.activeChat.type === "dm") {
      const friendKey = state.activeChat.targetId;
      const threadKey = getDmThreadKey(state.user.email, friendKey);
      try {
        const res = await fetch("/api/friends/dm", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userEmail: state.user.email,
            senderName: state.user.name,
            sender_name: state.user.name,
            senderUniv: state.user.univ,
            friendKey,
            content: text,
            text
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setChatComposerError(data.error || "Gagal mengirim pesan langsung.");
          return;
        }
        if (inputEl) inputEl.value = "";
        if (!Array.isArray(state.dmMessages[threadKey])) state.dmMessages[threadKey] = [];
        const normMsg = normalizeChatMessage(data.message || (data.id ? data : null));
        if (normMsg && !state.dmMessages[threadKey].some((m) => m.id === normMsg.id)) {
          state.dmMessages[threadKey].push(normMsg);
        }
        renderActiveChatMessages();
        fetchNotifications();
      } catch (_err) {
        setChatComposerError("Gagal terhubung ke server untuk mengirim pesan.");
      }
    }
  });

  // Quick-add Achievement & Interest buttons (Hero + Dashboard)
  document.getElementById("hero-btn-add-ach").addEventListener("click", () => {
    openAchIntModal("achievement");
  });
  document.getElementById("dash-btn-add-ach").addEventListener("click", () => {
    openAchIntModal("achievement");
  });

  // Modal Achievement / Interest tabs & forms
  document.querySelectorAll("[data-ach-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchAchIntModalTab(btn.dataset.achTab);
    });
  });

  const achCertInput = document.getElementById("ach-cert-file-input");
  const achCertChip = document.getElementById("ach-cert-file-chip");
  const achCertName = document.getElementById("ach-cert-file-name");
  const achCertClear = document.getElementById("ach-cert-file-clear");

  achCertInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      pendingAchCert = await compressCertFile(file);
      if (pendingAchCert) pendingAchCert.rawFile = file;
      if (achCertName) achCertName.textContent = pendingAchCert.name;
      achCertChip?.classList.remove("hidden");
    } catch (err) {
      pendingAchCert = null;
      e.target.value = "";
      showToast(err.message || "Gagal memuat file sertifikat.");
    }
  });

  achCertClear?.addEventListener("click", () => {
    pendingAchCert = null;
    if (achCertInput) achCertInput.value = "";
    achCertChip?.classList.add("hidden");
  });

  document.getElementById("profile-attach-cert-input")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file || !pendingAttachAchId || !state.user) return;
    try {
      const target = (state.user.achievements || []).find((a) => a.id === pendingAttachAchId);
      const uploaded = await uploadMediaFile("/api/upload/certificate", file, {
        achievement_id: pendingAttachAchId
      });
      if (target && uploaded && uploaded.url && isSafeCertSrc(uploaded.url)) {
        target.certType =
          uploaded.certType || (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf") ? "pdf" : "image");
        target.certUrl = uploaded.url;
        delete target.certData;
        target.certName = uploaded.original_name || file.name;
        saveUserSession();
        renderAchIntModalLists();
        if (state.activeTab === "profile") renderProfile();
        showToast("Sertifikat berhasil ditambahkan ke profilmu!");
      } else {
        const certObj = await compressCertFile(file);
        if (target && certObj && isSafeCertSrc(certObj.data)) {
          target.certType = certObj.type;
          target.certData = certObj.data;
          target.certName = certObj.name;
          saveUserSession();
          renderAchIntModalLists();
          if (state.activeTab === "profile") renderProfile();
          showToast("Sertifikat berhasil ditambahkan ke profilmu!");
        }
      }
    } catch (err) {
      showToast(err.message || "Gagal melampirkan sertifikat.");
    } finally {
      pendingAttachAchId = null;
      e.target.value = "";
    }
  });

  document.getElementById("form-add-achievement").addEventListener("submit", (e) => {
    e.preventDefault();
    const titleEl = document.getElementById("ach-title-input");
    const metaEl = document.getElementById("ach-meta-input");
    const urlEl = document.getElementById("ach-cert-url-input");
    if (!titleEl.value.trim()) return;
    addAchievementItem(titleEl.value, metaEl.value, pendingAchCert, urlEl?.value || "");
    titleEl.value = "";
    metaEl.value = "";
    if (urlEl) urlEl.value = "";
    pendingAchCert = null;
    if (achCertInput) achCertInput.value = "";
    achCertChip?.classList.add("hidden");
  });

  document.querySelectorAll("[data-pick-interest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleInterestValue(btn.dataset.pickInterest);
    });
  });

  document.getElementById("form-add-interest").addEventListener("submit", (e) => {
    e.preventDefault();
    const inputEl = document.getElementById("int-custom-input");
    const rawVal = inputEl.value.trim();
    if (!rawVal) return;
    const count = addInterestsFromText(rawVal);
    inputEl.value = "";
    if (count > 0) {
      showToast(`${count} minat baru berhasil ditambahkan!`);
    } else {
      showToast("Minat tersebut sudah ada di profilmu.");
    }
  });

  // Navbar & Banner Login Buttons (langsung ke SSO UI)
  document.getElementById("btn-nav-login").addEventListener("click", () => {
    window.location.href = authConfigState.ssoLoginUrl || "/api/auth/sso/login";
  });

  document.getElementById("banner-login-btn").addEventListener("click", () => {
    window.location.href = authConfigState.ssoLoginUrl || "/api/auth/sso/login";
  });

  // Page Back Buttons (Chat & View Profile)
  document.getElementById("chat-page-back-btn")?.addEventListener("click", () => {
    leaveChatPage();
  });
  document.getElementById("view-profile-back-btn")?.addEventListener("click", () => {
    leaveUserProfilePage();
  });

  // Save Tab -> Open Kalender Tenggat
  document.getElementById("btn-save-open-calendar")?.addEventListener("click", () => {
    state.calendarScope = "saved";
    switchTab("calendar", true);
  });

  // Kalender Tenggat Controls
  document.querySelectorAll("[data-cal-scope]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.calendarScope = btn.dataset.calScope || "all";
      renderCalendar();
    });
  });

  document.getElementById("cal-prev-month")?.addEventListener("click", () => {
    const d = new Date(state.calendarYear, state.calendarMonth - 1, 1);
    state.calendarYear = d.getFullYear();
    state.calendarMonth = d.getMonth();
    renderCalendar();
  });

  document.getElementById("cal-next-month")?.addEventListener("click", () => {
    const d = new Date(state.calendarYear, state.calendarMonth + 1, 1);
    state.calendarYear = d.getFullYear();
    state.calendarMonth = d.getMonth();
    renderCalendar();
  });

  document.getElementById("cal-today-btn")?.addEventListener("click", () => {
    const now = new Date();
    state.calendarYear = now.getFullYear();
    state.calendarMonth = now.getMonth();
    state.calendarSelectedYmd = toLocalYmd(now);
    renderCalendar();
  });

  document.getElementById("cal-post-on-date-btn")?.addEventListener("click", () => {
    requireAuth("Masuk dengan SSO UI untuk mempublikasikan kegiatan pada tanggal tersebut.", () => {
      resetPostFormMode(state.calendarSelectedYmd || toLocalYmd(new Date()));
      openModal("modal-post-info");
    });
  });

  // Deadline Editor Form Submit (via Kalender / Card)
  document.getElementById("form-deadline-editor")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const oppId = document.getElementById("deadline-editor-opp-id")?.value || "";
    const pool = state.allOpportunities.length ? state.allOpportunities : state.opportunities;
    const target = pool.find((o) => String(o.id) === String(oppId));
    if (!target || !canManageOpp(target)) {
      showToast("Kamu tidak berhak mengubah tenggat info ini.");
      return;
    }
    const nextDate = editorDeadlinePicker.getDeadlineDate();
    if (!nextDate || nextDate.getTime() <= Date.now()) {
      showToast("Pilih tanggal dan jam tenggat di masa mendatang.");
      return;
    }
    const patchId = target.apiId ?? target.id;
    try {
      const res = await fetch(`/api/opportunities/${encodeURIComponent(patchId)}`, {
        method: "PATCH",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", "X-User-Email": state.user.email },
        body: JSON.stringify({
          deadline: nextDate.toISOString()
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data.error || "Gagal memperbarui tanggal tenggat.");
        return;
      }
      const updatedOpp = fromApiOpportunity(data);
      const idx = state.opportunities.findIndex((o) => o.id === target.id);
      if (idx >= 0) state.opportunities[idx] = updatedOpp;
      const allIdx = state.allOpportunities.findIndex((o) => o.id === target.id);
      if (allIdx >= 0) state.allOpportunities[allIdx] = updatedOpp;
      state.calendarYear = nextDate.getFullYear();
      state.calendarMonth = nextDate.getMonth();
      state.calendarSelectedYmd = toLocalYmd(nextDate);
      closeModal("modal-deadline-editor");
      showToast("Tanggal tenggat berhasil diperbarui!");
      await loadOpportunitiesFromApi();
      if (state.activeTab === "calendar") renderCalendar();
      else if (state.activeTab === "save") renderSaved();
      else if (state.activeTab === "opp-detail" && state.selectedOppId === target.id) {
        const refreshed = state.opportunities.find((o) => o.id === updatedOpp.id) || updatedOpp;
        openOpportunityDetailPage(refreshed, { withLoader: false });
      } else {
        renderOpportunities();
      }
    } catch (_err) {
      showToast("Gagal terhubung ke server.");
    }
  });

  // + Posting Info Button
  document.getElementById("btn-post-info").addEventListener("click", () => {
    closeAllPagePopups();
    requireAuth("Masuk dengan SSO UI untuk mempublikasikan informasi kegiatan baru.", () => {
      resetPostFormMode();
      openModal("modal-post-info");
    });
  });

  // + Buat Team Room Top Button
  document.getElementById("btn-create-room-top").addEventListener("click", () => {
    requireAuth("Masuk dengan SSO UI untuk membuat Team Room baru.", () => {
      openCreateRoomModal(state.opportunities.find(isCompetitiveOpportunity) || null);
    });
  });

  // Category Filter Chips (Full backend filter sync)
  document.querySelectorAll(".filter-chip[data-cat]").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.selectedCategory = chip.dataset.cat;
      saveCurrentFilters(); 
      syncFilterChips();
      renderOpportunities();
      loadOpportunitiesFromApi();
    });
  });

  // Format (Online/Offline/Hybrid), Biaya (Gratis/Berbayar), & Sort (Latest/Popular/Deadline)
  const modeSelect = document.getElementById("explore-filter-mode");
  const feeSelect = document.getElementById("explore-filter-fee");
  const sortSelect = document.getElementById("explore-sort-by");

  if (modeSelect) modeSelect.value = state.selectedMode;
  if (feeSelect) feeSelect.value = state.selectedFee;
  if (sortSelect) sortSelect.value = state.selectedSort;

  modeSelect?.addEventListener("change", (e) => {
    state.selectedMode = e.target.value || "all";
    saveCurrentFilters();
    renderOpportunities();
    loadOpportunitiesFromApi();
  });

  feeSelect?.addEventListener("change", (e) => {
    state.selectedFee = e.target.value || "all";
    saveCurrentFilters();
    renderOpportunities();
    loadOpportunitiesFromApi();
  });

  sortSelect?.addEventListener("change", (e) => {
    state.selectedSort = e.target.value || "latest";
    saveCurrentFilters();
    renderOpportunities();
    loadOpportunitiesFromApi();
  });

  // Search Input (Full backend search sync)
  const exploreSearchInput = document.getElementById("explore-search");
  if (exploreSearchInput && state.searchQuery) {
    exploreSearchInput.value = state.searchQuery;
  }
  let oppSearchDebounce = null;
  exploreSearchInput?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    saveCurrentFilters(); // <-- tambahkan baris ini
    renderOpportunities();
    clearTimeout(oppSearchDebounce);
    oppSearchDebounce = setTimeout(() => {
      loadOpportunitiesFromApi();
    }, 220);
  });

  // Onboarding Manual Profile Controls (Photo + Adjust + Custom Batch + Skills Chips)
  const obBatchSelect = document.getElementById("ob-batch");
  const obBatchCustom = document.getElementById("ob-batch-custom");
  const obFrameSelect = document.getElementById("ob-frame");
  const obNameInput = document.getElementById("ob-name");
  const obSkillAdder = document.getElementById("ob-skill-adder");
  const syncObPreviewUI = () => {
    const frame = obFrameSelect?.value || "circle";
    const nm = obNameInput?.value.trim() || "Mahasiswa";
    renderAvatarPreviewElement(
      document.getElementById("ob-avatar-preview"),
      document.getElementById("ob-avatar-initials"),
      onboardingDraft.photoUrl,
      nm,
      frame
    );
    const hasImg = isSafeAvatarSrc(onboardingDraft.photoUrl);
    document.getElementById("ob-btn-adjust-photo")?.classList.toggle("hidden", !hasImg);
    document.getElementById("ob-btn-remove-photo")?.classList.toggle("hidden", !hasImg);
  };
  const renderObSkillChipsUI = () => {
    const hiddenEl = document.getElementById("ob-skills");
    if (hiddenEl) hiddenEl.value = onboardingDraft.skills.join(", ");
    renderSkillChipBuilder("ob-skills-chips", onboardingDraft.skills, (idx) => {
      onboardingDraft.skills.splice(idx, 1);
      renderObSkillChipsUI();
    });
  };
  const addObSkill = () => {
    const raw = (obSkillAdder?.value || "").trim();
    if (!raw) return;
    raw.split(",").map((s) => s.trim()).filter(Boolean).forEach((s) => {
      if (!onboardingDraft.skills.some((x) => x.toLowerCase() === s.toLowerCase())) {
        onboardingDraft.skills.push(s);
      }
    });
    if (obSkillAdder) obSkillAdder.value = "";
    renderObSkillChipsUI();
  };
  obBatchSelect?.addEventListener("change", () => {
    const isCustom = obBatchSelect.value === "custom";
    obBatchCustom?.classList.toggle("hidden", !isCustom);
    if (isCustom) obBatchCustom?.focus();
  });
  obFrameSelect?.addEventListener("change", syncObPreviewUI);
  obNameInput?.addEventListener("input", syncObPreviewUI);
  document.getElementById("ob-skill-add-btn")?.addEventListener("click", addObSkill);
  obSkillAdder?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addObSkill();
    }
  });
  document.getElementById("ob-btn-pick-photo")?.addEventListener("click", () => {
    const inp = document.getElementById("ob-photo-file-input");
    if (inp) {
      inp.value = "";
      inp.click();
    }
  });
  document.getElementById("ob-photo-file-input")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    openAvatarAdjustModal({
      srcOrFile: file,
      frameShape: obFrameSelect?.value || "circle",
      onApply: (croppedDataUrl, originalDataUrl) => {
        onboardingDraft.photoUrl = croppedDataUrl;
        onboardingDraft.photoOriginalUrl = originalDataUrl;
        syncObPreviewUI();
        showToast("Foto profil siap disimpan!");
      }
    });
  });
  document.getElementById("ob-btn-adjust-photo")?.addEventListener("click", () => {
    const src = onboardingDraft.photoOriginalUrl || onboardingDraft.photoUrl;
    if (!src) return;
    openAvatarAdjustModal({
      srcOrFile: src,
      frameShape: obFrameSelect?.value || "circle",
      onApply: (croppedDataUrl, originalDataUrl) => {
        onboardingDraft.photoUrl = croppedDataUrl;
        onboardingDraft.photoOriginalUrl = originalDataUrl;
        syncObPreviewUI();
      }
    });
  });
  document.getElementById("ob-btn-remove-photo")?.addEventListener("click", () => {
    onboardingDraft.photoUrl = "";
    onboardingDraft.photoOriginalUrl = "";
    syncObPreviewUI();
  });
  renderObSkillChipsUI();

  // Edit Profile Modal Controls (Manual Identity, Bio, Links, Skills Chips, Photo + Adjust)
  const epBatchSelect = document.getElementById("ep-batch");
  const epBatchCustom = document.getElementById("ep-batch-custom");
  const epFrameSelect = document.getElementById("ep-frame");
  const epNameInput = document.getElementById("ep-name");
  const epSkillAdder = document.getElementById("ep-skill-adder");

  window.syncEditProfileAvatarPreview = () => {
    const frame = epFrameSelect?.value || "circle";
    const nm = epNameInput?.value.trim() || state.user?.name || "Mahasiswa";
    renderAvatarPreviewElement(
      document.getElementById("ep-avatar-preview"),
      document.getElementById("ep-avatar-initials"),
      editProfileDraft.photoUrl,
      nm,
      frame
    );
    const hasImg = isSafeAvatarSrc(editProfileDraft.photoUrl);
    document.getElementById("ep-btn-adjust-photo")?.classList.toggle("hidden", !hasImg);
    document.getElementById("ep-btn-remove-photo")?.classList.toggle("hidden", !hasImg);
  };
  window.renderEditProfileSkillsChips = () => {
    renderSkillChipBuilder("ep-skills-chips", editProfileDraft.skills, (idx) => {
      editProfileDraft.skills.splice(idx, 1);
      window.renderEditProfileSkillsChips();
    });
  };
  const addEpSkill = (customText = null) => {
    const raw = (customText !== null ? customText : epSkillAdder?.value || "").trim();
    if (!raw) return;
    raw.split(",").map((s) => s.trim()).filter(Boolean).forEach((s) => {
      if (!editProfileDraft.skills.some((x) => x.toLowerCase() === s.toLowerCase())) {
        editProfileDraft.skills.push(s);
      }
    });
    if (customText === null && epSkillAdder) epSkillAdder.value = "";
    window.renderEditProfileSkillsChips();
  };
  epBatchSelect?.addEventListener("change", () => {
    const isCustom = epBatchSelect.value === "custom";
    epBatchCustom?.classList.toggle("hidden", !isCustom);
    if (isCustom) epBatchCustom?.focus();
  });
  epFrameSelect?.addEventListener("change", () => window.syncEditProfileAvatarPreview());
  epNameInput?.addEventListener("input", () => window.syncEditProfileAvatarPreview());
  document.getElementById("ep-skill-add-btn")?.addEventListener("click", () => addEpSkill(null));
  epSkillAdder?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addEpSkill(null);
    }
  });
  document.querySelectorAll("[data-ep-suggest-skill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      addEpSkill(btn.dataset.epSuggestSkill || "");
    });
  });
  document.getElementById("ep-btn-pick-photo")?.addEventListener("click", () => {
    const inp = document.getElementById("ep-photo-file-input");
    if (inp) {
      inp.value = "";
      inp.click();
    }
  });
  document.getElementById("ep-photo-file-input")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    openAvatarAdjustModal({
      srcOrFile: file,
      frameShape: epFrameSelect?.value || "circle",
      onApply: (croppedDataUrl, originalDataUrl) => {
        editProfileDraft.photoUrl = croppedDataUrl;
        editProfileDraft.photoOriginalUrl = originalDataUrl;
        window.syncEditProfileAvatarPreview();
        showToast("Foto berhasil disesuaikan!");
      }
    });
  });
  document.getElementById("ep-btn-adjust-photo")?.addEventListener("click", () => {
    const src = editProfileDraft.photoOriginalUrl || editProfileDraft.photoUrl;
    if (!src) return;
    openAvatarAdjustModal({
      srcOrFile: src,
      frameShape: epFrameSelect?.value || "circle",
      onApply: (croppedDataUrl, originalDataUrl) => {
        editProfileDraft.photoUrl = croppedDataUrl;
        editProfileDraft.photoOriginalUrl = originalDataUrl;
        window.syncEditProfileAvatarPreview();
      }
    });
  });
  document.getElementById("ep-btn-remove-photo")?.addEventListener("click", () => {
    editProfileDraft.photoUrl = "";
    editProfileDraft.photoOriginalUrl = "";
    window.syncEditProfileAvatarPreview();
  });

  document.getElementById("form-edit-profile")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state.user) return;
    const name = document.getElementById("ep-name")?.value.trim() || state.user.name;
    const univ = document.getElementById("ep-univ")?.value.trim() || state.user.univ;
    const major = document.getElementById("ep-major")?.value.trim() || state.user.major;
    const rawBatch = document.getElementById("ep-batch")?.value || "2024";
    const batch =
      rawBatch === "custom"
        ? (document.getElementById("ep-batch-custom")?.value.trim() || state.user.batch || "2024")
        : rawBatch;
    const bio = document.getElementById("ep-bio")?.value.trim() || "";
    const avatarAccent = document.getElementById("ep-accent")?.value || "indigo";
    const avatarFrame = document.getElementById("ep-frame")?.value || "circle";

    const rawLn = document.getElementById("ep-linkedin")?.value.trim() || "";
    const rawGh = document.getElementById("ep-github")?.value.trim() || "";
    const rawPf = document.getElementById("ep-portfolio")?.value.trim() || "";
    const linkedin = sanitizeExternalUrl(rawLn);
    const github = sanitizeExternalUrl(rawGh);
    const portfolio = sanitizeExternalUrl(rawPf);
    if ((rawLn && !linkedin) || (rawGh && !github) || (rawPf && !portfolio)) {
      showToast("Pastikan URL LinkedIn, GitHub, dan Portfolio valid (http/https).");
      return;
    }

    if (epSkillAdder?.value.trim()) addEpSkill(null);

    state.user = normalizeUserSession({
      ...state.user,
      name,
      univ,
      major,
      batch,
      bio,
      photoUrl: editProfileDraft.photoUrl,
      photoOriginalUrl: editProfileDraft.photoOriginalUrl,
      avatarAccent,
      avatarFrame,
      links: { linkedin, github, portfolio },
      skills: editProfileDraft.skills.length ? [...editProfileDraft.skills] : ["Kolaborasi Tim"]
    });

    await saveUserSession();
    syncNavbarAuthUI();
    closeModal("modal-edit-profile");
    if (state.activeTab === "profile") renderProfile();
    if (state.activeTab === "match") loadSmartMatchFromApi();
    showToast("Profil berhasil diperbarui & disesuaikan!");
  });

  // Onboarding Form Submit
  document.getElementById("form-onboarding").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = sessionStorage.getItem("sinfo_temp_email") || "mahasiswa@ui.ac.id";
    const tempPhoto = onboardingDraft.photoUrl || sessionStorage.getItem("sinfo_temp_photo") || "";
    const tempProvider = sessionStorage.getItem("sinfo_temp_provider") || "sso_ui";
    const name = document.getElementById("ob-name").value.trim();
    const univ = document.getElementById("ob-univ").value.trim();
    const major = document.getElementById("ob-major").value.trim();
    const rawBatch = document.getElementById("ob-batch").value;
    const batch =
      rawBatch === "custom"
        ? (document.getElementById("ob-batch-custom")?.value.trim() || "2024")
        : rawBatch;
    const bio = (document.getElementById("ob-bio")?.value || "").trim();
    const avatarAccent = document.getElementById("ob-accent")?.value || "indigo";
    const avatarFrame = document.getElementById("ob-frame")?.value || "circle";
    const linkedin = sanitizeExternalUrl(document.getElementById("ob-linkedin")?.value.trim() || "");
    const github = sanitizeExternalUrl(document.getElementById("ob-github")?.value.trim() || "");

    if (obSkillAdder?.value.trim()) addObSkill();
    const interests = Array.from(document.querySelectorAll('input[name="ob-interest"]:checked')).map((i) => i.value);
    const skills = onboardingDraft.skills.length
      ? [...onboardingDraft.skills]
      : document
          .getElementById("ob-skills")
          .value.split(",")
          .map((s) => s.trim())
          .filter(Boolean);
    const rawAchievements = (document.getElementById("ob-achievements")?.value || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    state.user = normalizeUserSession({
      email,
      name,
      univ,
      major,
      batch,
      bio,
      photoUrl: tempPhoto,
      photoOriginalUrl: onboardingDraft.photoOriginalUrl || tempPhoto,
      avatarAccent,
      avatarFrame,
      links: { linkedin, github, portfolio: "" },
      authProvider: tempProvider,
      verified: tempProvider === "sso_ui",
      interests: interests.length ? interests : ["Lomba & Kompetisi"],
      skills: skills.length ? skills : ["Kolaborasi Tim"],
      achievements: rawAchievements.map((title, idx) => ({
        id: `ach-${Date.now()}-${idx}`,
        title,
        meta: univ
      }))
    });

    state.savedIds = new Set();
    state.friends = [];
    sessionStorage.removeItem("sinfo_temp_photo");
    sessionStorage.removeItem("sinfo_temp_provider");
    await saveUserSession();
    await bootstrapFromServer();
    await Promise.allSettled([
      loadOpportunitiesFromApi(),
      loadFriendsFromApi(),
      loadInvitesFromApi()
    ]);
    closeModal("modal-onboarding");
    syncNavbarAuthUI();
    showToast(`Selamat datang di SI INFO, ${name}!`);

    const nextAction = state.pendingPostLoginAction;
    state.pendingPostLoginAction = null;
    if (typeof nextAction === "function") {
      nextAction();
    } else {
      renderOpportunities();
    }
  });

  // Posting Info Form Submit (Persisted on server across reloads)
  document.getElementById("form-post-info").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("post-title").value.trim();
    const category = document.getElementById("post-category").value;
    const organizer = document.getElementById("post-organizer").value.trim();
    const deadlineDate = postDeadlinePicker.getDeadlineDate();
    if (!deadlineDate || deadlineDate.getTime() <= Date.now()) {
      showToast("Pilih tanggal & jam tenggat pendaftaran di masa mendatang.");
      return;
    }
    const deadlineIso = deadlineDate.toISOString();
    const attendanceMode = document.getElementById("post-mode")?.value || "hybrid";
    const feeType = document.getElementById("post-fee")?.value || "gratis";
    const format = composeFormatLabel(attendanceMode, feeType, "Hybrid • Gratis");
    const description = (document.getElementById("post-description")?.value || "").trim();
    const benefits = document
      .getElementById("post-benefits")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const rawRegUrl = (document.getElementById("post-registration-url")?.value || "").trim();
    const registrationUrl = sanitizeExternalUrl(rawRegUrl);
    if (rawRegUrl && !registrationUrl) {
      showToast("Link pendaftaran harus berupa URL http/https yang valid.");
      return;
    }

    if (editingOppId) {
      const target = state.opportunities.find((o) => o.id === editingOppId);
      if (!target || !canManageOpp(target)) {
        showToast("Kamu tidak berhak mengubah info ini.");
        return;
      }
      const patchId = target.apiId ?? target.id;
      let updatedOpp = target;
      try {
        const res = await fetch(`/api/opportunities/${encodeURIComponent(patchId)}`, {
          method: "PATCH",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json", "X-User-Email": state.user.email },
          body: JSON.stringify({
            title,
            category,
            organizer,
            description,
            format,
            attendance_mode: attendanceMode,
            fee_type: feeType,
            benefits,
            registrationUrl,
            registration_url: registrationUrl,
            deadline: deadlineIso
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          showToast(data.error || "Gagal menyimpan perubahan.");
          return;
        }
        updatedOpp = fromApiOpportunity(data);
        const idx = state.opportunities.findIndex((o) => o.id === target.id);
        if (idx >= 0) state.opportunities[idx] = updatedOpp;
      } catch (_err) {
        showToast("Gagal terhubung ke server.");
        return;
      }
      resetPostFormMode();
      closeModal("modal-post-info");
      showToast("Perubahan berhasil disimpan!");
      await loadOpportunitiesFromApi();
      syncNavbarAuthUI();
      if (state.activeTab === "save") renderSaved();
      else if (state.activeTab === "calendar") renderCalendar();
      else if (state.activeTab === "opp-detail" && state.selectedOppId === target.id) {
        const refreshed = state.opportunities.find((o) => o.id === updatedOpp.id) || updatedOpp;
        openOpportunityDetailPage(refreshed, { withLoader: false });
      } else {
        renderOpportunities();
      }
      return;
    }

    try {
      const res = await fetch("/api/opportunities", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          ...(state.user ? { "X-User-Email": state.user.email } : {})
        },
        body: JSON.stringify({
          title,
          category,
          organizer,
          description,
          format,
          attendance_mode: attendanceMode,
          fee_type: feeType,
          benefits,
          registrationUrl,
          registration_url: registrationUrl,
          deadline: deadlineIso
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data.error || "Gagal mempublikasikan informasi kegiatan.");
        return;
      }
      const opp = fromApiOpportunity(data);
      if (!state.opportunities.some((o) => o.id === opp.id || (opp.apiId && o.apiId === opp.apiId))) {
        state.opportunities.unshift(opp);
      }
      await loadOpportunitiesFromApi();
    } catch (_err) {
      showToast("Gagal terhubung ke server.");
      return;
    }

    e.target.reset();
    closeModal("modal-post-info");
    showToast("Informasi kegiatan berhasil dipublikasikan & tersimpan permanen!");
    if (state.activeTab === "calendar") {
      renderCalendar();
    } else {
      switchTab("explore", true);
    }
  });

  // Fallback otomatis ke inisial nama jika gambar avatar lama gagal dimuat (404)
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (!img || img.tagName !== "IMG") return;
      const parent = img.parentElement;
      if (!parent) return;
      const isAvatarBox =
        parent.classList.contains("opener-avatar") ||
        parent.classList.contains("chat-msg-avatar") ||
        parent.classList.contains("room-leader-avatar") ||
        parent.classList.contains("match-card-avatar") ||
        parent.classList.contains("room-popout-avatar") ||
        parent.classList.contains("room-member-chip-avatar") ||
        parent.classList.contains("profile-avatar-btn");
      if (!isAvatarBox) return;

      const labelName = String(img.alt || "").replace(/^Foto\s+/i, "").trim() || "MH";
      const initials = getInitials(labelName);
      if (parent.classList.contains("profile-avatar-btn")) {
        img.remove();
        let span = parent.querySelector("span");
        if (!span) {
          span = document.createElement("span");
          parent.appendChild(span);
        }
        span.classList.remove("hidden");
        span.textContent = initials;
      } else {
        parent.classList.remove("has-photo");
        parent.textContent = initials;
      }
    },
    true
  );

  // Delegated global handler: klik avatar/nama/tombol [data-view-user-profile] untuk lihat profil mahasiswa
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-view-user-profile]");
    if (!trigger) return;
    const email = (trigger.dataset.viewUserProfile || "").trim();
    if (!email) return;
    e.stopPropagation();
    openUserProfileModal(email);
  });

  // Close Modals (button & backdrop click)
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeModal(btn.dataset.closeModal);
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop && backdrop.id !== "modal-onboarding") {
        closeModal(backdrop.id);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const openList = Array.from(document.querySelectorAll(".modal-backdrop")).filter(
        (m) => !m.classList.contains("hidden") && m.id !== "modal-onboarding"
      );
      if (openList.length) {
        const topMost = openList[openList.length - 1];
        closeModal(topMost.id);
      }
    }
    
  });
});

(function initMobileNavDropdown() {
  const toggleBtn = document.getElementById("mobile-menu-toggle") || document.getElementById("dash-mobile-menu-btn");
  const drawer = document.getElementById("mobile-nav-drawer") || document.getElementById("dash-mobile-drawer");
  const activePill = document.getElementById("mobile-active-tab-pill") || document.getElementById("dash-mobile-active-label");

  if (!toggleBtn || !drawer) return;

  function setDrawerOpen(isOpen) {
    drawer.classList.toggle("hidden", !isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  }

  toggleBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const currentlyOpen = !drawer.classList.contains("hidden");
    setDrawerOpen(!currentlyOpen);
  });

  drawer.querySelectorAll("[data-tab]").forEach((linkBtn) => {
    linkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const targetTab = linkBtn.dataset.tab;
      const labelText = linkBtn.textContent.trim();

      drawer.querySelectorAll("[data-tab]").forEach((b) => b.classList.remove("active"));
      linkBtn.classList.add("active");
      if (activePill) activePill.textContent = labelText;

      setDrawerOpen(false);

      const isDashVisible = !document.getElementById("dashboard-view")?.classList.contains("hidden");
      const openTab = (tab) => {
        if (!isDashVisible) {
          enterDashboard(state.selectedCategory || "Semua", tab);
        } else {
          switchTab(tab, true);
        }
      };

      if (targetTab === "save") {
        requireAuth("Masuk dengan SSO UI untuk melihat daftar kegiatan yang kamu simpan.", () => {
          openTab("save");
        });
        return;
      }

      openTab(targetTab);
    });
  });

  const drawerPostBtn = document.getElementById("mobile-drawer-post") || document.getElementById("dash-mobile-post-btn");
  if (drawerPostBtn) {
    drawerPostBtn.addEventListener("click", () => {
      setDrawerOpen(false);
      document.getElementById("btn-post-info")?.click();
    });
  }

  const drawerAchBtn = document.getElementById("mobile-drawer-ach") || document.getElementById("dash-mobile-add-ach-btn");
  if (drawerAchBtn) {
    drawerAchBtn.addEventListener("click", () => {
      setDrawerOpen(false);
      openAchIntModal("achievement");
    });
  }

  document.addEventListener("click", (e) => {
    if (!drawer.classList.contains("hidden") && !drawer.contains(e.target) && !toggleBtn.contains(e.target)) {
      setDrawerOpen(false);
    }
  });
})();