// =====================================================================
// SI INFO — Student Information & Collaboration Hub | by Claude Holic
// =====================================================================

const NOW = Date.now();
const DAY_MS = 86400000;
const HOUR_MS = 3600000;

const INITIAL_OPPORTUNITIES = [
  {
    id: "opp-1",
    title: "GEMASTIK XVIII — Divisi Pengembangan Perangkat Lunak & UX",
    category: "Lomba & Kompetisi",
    organizer: "Kemendikbudristek & Puspresnas",
    format: "Hybrid • Gratis",
    deadline: NOW + 4 * DAY_MS + 11 * HOUR_MS,
    benefits: [
      "Sertifikat Nasional & Rekomendasi Talenta Nasional",
      "Total Uang Pembinaan Rp 45.000.000",
      "Fast-track magang mitra teknologi BUMN"
    ],
    roomOpeners: [
      { name: "Nadia Putri", univ: "Universitas Indonesia", role: "UI/UX Designer", initials: "NP", color: "#4f46e5" },
      { name: "Dimas Arya", univ: "ITB", role: "Fullstack Dev", initials: "DA", color: "#9333ea" },
      { name: "Salsa Aulia", univ: "UGM", role: "Product Researcher", initials: "SA", color: "#db2777" },
      { name: "Rizky Fadillah", univ: "ITS", role: "Backend Engineer", initials: "RF", color: "#0284c7" },
      { name: "Clara Wijaya", univ: "Binus University", role: "Pitching & Deck", initials: "CW", color: "#059669" }
    ]
  },
  {
    id: "opp-2",
    title: "National Business Case Competition: Sustainable Green Economy",
    category: "Lomba & Kompetisi",
    organizer: "FEB Universitas Indonesia",
    format: "Offline Depok • Rp 150.000/tim",
    deadline: NOW + 6 * DAY_MS + 5 * HOUR_MS,
    benefits: [
      "Mentoring eksklusif konsultan McKinsey & BCG",
      "Hadiah Utama Rp 25.000.000 + Trofi",
      "Networking Dinner bersama C-Level"
    ],
    roomOpeners: [
      { name: "Farhan Hakim", univ: "Universitas Indonesia", role: "Financial Modeler", initials: "FH", color: "#4f46e5" },
      { name: "Alya Kartika", univ: "Unair", role: "Market Strategy", initials: "AK", color: "#db2777" },
      { name: "Kevin Tan", univ: "UGM", role: "Slide & Storytelling", initials: "KT", color: "#9333ea" },
      { name: "Mira Lestari", univ: "Undip", role: "ESG Analyst", initials: "ML", color: "#0d9488" }
    ]
  },
  {
    id: "opp-3",
    title: "Intensive Workshop: Applied AI & LLM Product Engineering",
    category: "Workshop & Seminar",
    organizer: "Google Developer Student Clubs Indonesia",
    format: "Online Live • Gratis",
    deadline: NOW + 2 * DAY_MS + 14 * HOUR_MS,
    benefits: [
      "E-Sertifikat Resmi & Kredit Cloud $50",
      "Hands-on membangun aplikasi RAG & Agent",
      "Portfolio Project Review langsung oleh GDE"
    ],
    roomOpeners: [
      { name: "Bima Sakti", univ: "ITB", role: "ML Enthusiast", initials: "BS", color: "#7c3aed" },
      { name: "Putri Maharani", univ: "Universitas Brawijaya", role: "Frontend Dev", initials: "PM", color: "#db2777" }
    ]
  },
  {
    id: "opp-4",
    title: "Seminar Nasional Karier & Beasiswa LPDP Lintas Disiplin",
    category: "Workshop & Seminar",
    organizer: "BEM Universitas Gadjah Mada",
    format: "Hybrid Yogyakarta • Gratis",
    deadline: NOW + 5 * DAY_MS + 9 * HOUR_MS,
    benefits: [
      "Bedah Esai & Simulasi Wawancara Beasiswa",
      "Sertifikat SKP & Modul Panduan Studi",
      "Sesi Tanya Jawab Awardee Top 20 Dunia"
    ],
    roomOpeners: [
      { name: "Zahra Nabila", univ: "UGM", role: "Peserta Study Group", initials: "ZN", color: "#4f46e5" }
    ]
  },
  {
    id: "opp-5",
    title: "UI Innovation & Startup Career Expo 2026",
    category: "Events",
    organizer: "Direktorat Inovasi & Science Techno Park",
    format: "Offline Balairung • Gratis",
    deadline: NOW + 8 * DAY_MS + 3 * HOUR_MS,
    benefits: [
      "Walk-in Interview 45+ Perusahaan Teknologi",
      "Demo Day Startup Mahasiswa & Booth Inkubator",
      "Free CV Review & LinkedIn Headshot Studio"
    ],
    roomOpeners: [
      { name: "Gilang Ramadhan", univ: "Universitas Indonesia", role: "Co-Founder Hunt", initials: "GR", color: "#0284c7" },
      { name: "Tasya Kamila", univ: "Telkom University", role: "UI Designer", initials: "TK", color: "#db2777" },
      { name: "Bagas Kara", univ: "IPB University", role: "AgriTech Builder", initials: "BK", color: "#059669" },
      { name: "Dina Oktaviani", univ: "UNPAD", role: "Business Dev", initials: "DO", color: "#9333ea" }
    ]
  },
  {
    id: "opp-6",
    title: "Indonesia Student Tech Summit & Hackathon Showcase",
    category: "Events",
    organizer: "Komunitas Mahasiswa Teknologi Nusantara",
    format: "Offline Jakarta • Gratis",
    deadline: NOW + 10 * DAY_MS + 18 * HOUR_MS,
    benefits: [
      "Akses Seluruh Keynote Panel & Tech Talk",
      "Merchandise Eksklusif & E-Certificate",
      "Kolaborasi Lintas Kampus Se-Indonesia"
    ],
    roomOpeners: [
      { name: "Arif Budiman", univ: "ITS", role: "Cloud Architect", initials: "AB", color: "#4f46e5" },
      { name: "Siti Rahma", univ: "Universitas Indonesia", role: "Data Analyst", initials: "SR", color: "#db2777" }
    ]
  }
];

const INITIAL_ROOMS = [
  {
    id: "room-101",
    oppId: "opp-1",
    oppTitle: "GEMASTIK XVIII — Divisi Pengembangan Perangkat Lunak & UX",
    category: "Lomba & Kompetisi",
    roomName: "Tim Garuda UX & AI",
    leaderName: "Nadia Putri",
    leaderUniv: "Universitas Indonesia",
    neededRoles: ["Backend Engineer", "Pitching & Deck"],
    slotsFilled: 2,
    slotsTotal: 3,
    note: "Sudah ada UI/UX dan Frontend. Mencari 1 backend / pitch deck yang siap sprint 2 minggu!"
  },
  {
    id: "room-102",
    oppId: "opp-2",
    oppTitle: "National Business Case Competition: Sustainable Green Economy",
    category: "Lomba & Kompetisi",
    roomName: "Astra Green Strategy",
    leaderName: "Farhan Hakim",
    leaderUniv: "Universitas Indonesia",
    neededRoles: ["ESG Analyst", "Slide Designer"],
    slotsFilled: 2,
    slotsTotal: 3,
    note: "Fokus pada solusi transisi energi kampus & industri manufaktur."
  },
  {
    id: "room-103",
    oppId: "opp-3",
    oppTitle: "Intensive Workshop: Applied AI & LLM Product Engineering",
    category: "Workshop & Seminar",
    roomName: "Study Buddy LLM Builder",
    leaderName: "Bima Sakti",
    leaderUniv: "ITB",
    neededRoles: ["Frontend Dev", "Prompt Engineer"],
    slotsFilled: 1,
    slotsTotal: 4,
    note: "Yuk bareng-bareng kerjakan capstone project workshop biar lolos review GDE!"
  }
];

const SMART_MATCH_CANDIDATES = [
  {
    id: "cand-1",
    name: "Nadia Putri",
    univ: "Universitas Indonesia",
    major: "Sistem Informasi • 2023",
    category: "Lomba & Kompetisi",
    matchScore: "96% Cocok",
    skills: ["UI/UX Design", "User Research", "Figma Prototyping"],
    goal: "Mencari rekan Frontend & Business Analyst untuk GEMASTIK & Hackathon."
  },
  {
    id: "cand-2",
    name: "Dimas Arya",
    univ: "Institut Teknologi Bandung",
    major: "Teknik Informatika • 2023",
    category: "Lomba & Kompetisi",
    matchScore: "93% Cocok",
    skills: ["Fullstack React", "Node.js", "AI Integration"],
    goal: "Terbuka bergabung ke tim lomba software development lintas universitas."
  },
  {
    id: "cand-3",
    name: "Alya Kartika",
    univ: "Universitas Airlangga",
    major: "Manajemen • 2024",
    category: "Workshop & Seminar",
    matchScore: "91% Cocok",
    skills: ["Business Model", "Pitch Deck", "Public Speaking"],
    goal: "Mencari partner riset & desain presentasi untuk Business Case & Seminar."
  },
  {
    id: "cand-4",
    name: "Gilang Ramadhan",
    univ: "Universitas Indonesia",
    major: "Teknik Elektro • 2023",
    category: "Events",
    matchScore: "89% Cocok",
    skills: ["IoT Hardware", "Product Management", "Networking"],
    goal: "Mencari tim untuk mengikuti UI Innovation & Startup Career Expo."
  }
];

// Application State
const state = {
  user: null, // null when logged out (Guest mode), object when logged in
  activeTab: "explore",
  selectedCategory: "Semua",
  searchQuery: "",
  opportunities: [...INITIAL_OPPORTUNITIES],
  rooms: [...INITIAL_ROOMS],
  savedIds: new Set(["opp-1"]),
  joinedRoomIds: new Set(),
  connectedCandidateIds: new Set(),
  pendingPostLoginAction: null
};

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
// 2. PANDA EATING SATAY LOADING TRANSITION
// =====================================================================
function triggerPandaTransition(labelText, callback) {
  const loader = document.getElementById("panda-loader");
  const label = document.getElementById("panda-loader-label");
  if (label) label.textContent = labelText || "Nyam nyam... Memuat ruang";
  loader.classList.remove("hidden");

  setTimeout(() => {
    if (typeof callback === "function") callback();
    loader.classList.add("hidden");
  }, 680);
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

function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function requireAuth(reasonMessage, afterLoginCallback) {
  if (state.user) {
    afterLoginCallback();
    return;
  }
  state.pendingPostLoginAction = afterLoginCallback;
  const reasonEl = document.getElementById("login-modal-reason");
  if (reasonEl) {
    reasonEl.textContent = reasonMessage || "Masuk dengan akun Google untuk melanjutkan aksi ini.";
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
  syncNavbarAuthUI();
  syncFilterChips();
  switchTab(targetTab, false);
}

function syncNavbarAuthUI() {
  const loginBtn = document.getElementById("btn-nav-login");
  const profileBtn = document.getElementById("btn-profile-icon");
  const guestBanner = document.getElementById("guest-mode-banner");
  const initialsSpan = document.getElementById("nav-avatar-initials");

  if (state.user) {
    loginBtn.classList.add("hidden");
    profileBtn.classList.remove("hidden");
    guestBanner.classList.add("hidden");
    initialsSpan.textContent = getInitials(state.user.name);
  } else {
    loginBtn.classList.remove("hidden");
    profileBtn.classList.add("hidden");
    guestBanner.classList.remove("hidden");
  }
  document.getElementById("saved-count-pill").textContent = state.savedIds.size;
}

function switchTab(tabName, withLoader = true) {
  const executeSwitch = () => {
    state.activeTab = tabName;
    document.querySelectorAll(".dash-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });

    ["explore", "rooms", "match", "save", "profile"].forEach((t) => {
      const sec = document.getElementById(`tab-${t}`);
      if (sec) sec.classList.toggle("hidden", t !== tabName);
    });

    if (tabName === "explore") renderOpportunities();
    if (tabName === "rooms") renderRooms();
    if (tabName === "match") renderSmartMatch();
    if (tabName === "save") renderSaved();
    if (tabName === "profile") renderProfile();
  };

  if (withLoader) {
    const labels = {
      explore: "Nyam nyam... Membuka Explore",
      rooms: "Nyam nyam... Menyiapkan Team Rooms",
      match: "Nyam nyam... Mencocokkan Rekan Tim",
      save: "Nyam nyam... Membuka Info Tersimpan",
      profile: "Nyam nyam... Memuat Profil Mahasiswa"
    };
    triggerPandaTransition(labels[tabName], executeSwitch);
  } else {
    executeSwitch();
  }
}

function syncFilterChips() {
  document.querySelectorAll(".filter-chip").forEach((chip) => {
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
  const isSaved = state.savedIds.has(opp.id);
  const openers = opp.roomOpeners || [];
  const visibleOpeners = openers.slice(0, 3);
  const extraCount = Math.max(0, openers.length - 3);
  const openerLabel =
    openers.length === 0
      ? "Belum ada pembuka room"
      : extraCount > 0
      ? `+${extraCount} membuka room`
      : `${openers.length} membuka room`;

  return `
    <article class="opp-card">
      <div>
        <div class="card-top-meta">
          <span class="cat-badge ${getCategoryClass(opp.category)}">${opp.category}</span>
          <span class="format-pill">${opp.format}</span>
        </div>

        <h3 class="opp-title">${opp.title}</h3>
        <p class="opp-organizer">Penyelenggara: ${opp.organizer}</p>

        <!-- APA YANG DIDAPAT -->
        <div class="benefits-box">
          <p class="benefits-label">Apa yang didapat</p>
          <ul class="benefits-list">
            ${opp.benefits.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </div>

        <!-- PROFIL PEMBUKA ROOM TEPAT DI BAWAH APA YANG DIDAPAT -->
        <div class="room-openers-row">
          <div class="avatar-stack-wrap" data-view-openers="${opp.id}" title="Lihat daftar pembuka room">
            <div class="avatar-stack">
              ${visibleOpeners
                .map(
                  (op) =>
                    `<span class="opener-avatar" style="background:${op.color}" title="${op.name} (${op.univ})">${op.initials}</span>`
                )
                .join("")}
            </div>
            <span class="opener-text">${openerLabel}</span>
          </div>
          <button type="button" class="btn-open-room-mini" data-create-room-for="${opp.id}">+ Buka Room</button>
        </div>
      </div>

      <!-- LIVE DEADLINE COUNTER DI SAMPING TOMBOL SAVE -->
      <div class="card-bottom-bar">
        <div class="deadline-counter-box">
          <span class="deadline-caption">Sisa Waktu Daftar</span>
          <span class="deadline-timer" data-deadline="${opp.deadline}">${formatCountdown(opp.deadline)}</span>
        </div>

        <button type="button" class="btn-save-card ${isSaved ? "saved" : ""}" data-toggle-save="${opp.id}">
          <span>${isSaved ? "★ Tersimpan" : "☆ Save"}</span>
        </button>
      </div>
    </article>
  `;
}

function renderOpportunities() {
  const grid = document.getElementById("opportunities-grid");
  const q = state.searchQuery.toLowerCase().trim();
  const filtered = state.opportunities.filter((opp) => {
    const matchCat = state.selectedCategory === "Semua" || opp.category === state.selectedCategory;
    const matchQ =
      !q ||
      opp.title.toLowerCase().includes(q) ||
      opp.organizer.toLowerCase().includes(q) ||
      opp.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="section-header-white"><p>Tidak ada kegiatan yang cocok dengan filter pencarianmu.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(createOpportunityCardHTML).join("");
  bindCardEvents(grid);
}

function renderSaved() {
  const grid = document.getElementById("saved-grid");
  const savedItems = state.opportunities.filter((o) => state.savedIds.has(o.id));
  if (savedItems.length === 0) {
    grid.innerHTML = `<div class="section-header-white"><p>Belum ada informasi yang disimpan. Klik tombol <strong>Save</strong> pada kartu di menu Explore.</p></div>`;
    return;
  }
  grid.innerHTML = savedItems.map(createOpportunityCardHTML).join("");
  bindCardEvents(grid);
}

function bindCardEvents(container) {
  container.querySelectorAll("[data-toggle-save]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.toggleSave;
      requireAuth("Masuk dengan Google untuk menyimpan informasi kegiatan ke daftar Save.", () => {
        if (state.savedIds.has(id)) {
          state.savedIds.delete(id);
          showToast("Dihapus dari daftar Save.");
        } else {
          state.savedIds.add(id);
          showToast("Berhasil disimpan ke daftar Save!");
        }
        syncNavbarAuthUI();
        if (state.activeTab === "save") renderSaved();
        else renderOpportunities();
      });
    });
  });

  container.querySelectorAll("[data-view-openers]").forEach((el) => {
    el.addEventListener("click", () => {
      const opp = state.opportunities.find((o) => o.id === el.dataset.viewOpeners);
      if (!opp) return;
      openRoomOpenersModal(opp);
    });
  });

  container.querySelectorAll("[data-create-room-for]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const opp = state.opportunities.find((o) => o.id === btn.dataset.createRoomFor);
      if (!opp) return;
      requireAuth("Masuk dengan Google untuk membuka Team Room pada kegiatan ini.", () => {
        openCreateRoomModal(opp);
      });
    });
  });
}

// =====================================================================
// 7. TEAM ROOMS, SMART MATCH & PROFILE VIEWS
// =====================================================================
function renderRooms() {
  const grid = document.getElementById("rooms-grid");
  grid.innerHTML = state.rooms
    .map((room) => {
      const joined = state.joinedRoomIds.has(room.id);
      return `
        <article class="room-card">
          <div>
            <div class="card-top-meta">
              <span class="cat-badge ${getCategoryClass(room.category)}">${room.category}</span>
              <span class="format-pill">Slot ${room.slotsFilled}/${room.slotsTotal} Terisi</span>
            </div>
            <h3 class="opp-title">${room.roomName}</h3>
            <p class="opp-organizer">Target: <strong>${room.oppTitle}</strong></p>
            <p class="opp-organizer">Ketua Room: ${room.leaderName} (${room.leaderUniv})</p>
            <p style="font-size:0.84rem;color:#334155;margin-bottom:0.85rem;">${room.note}</p>
            <div class="skills-wrap">
              ${room.neededRoles.map((r) => `<span class="skill-tag">Dicari: ${r}</span>`).join("")}
            </div>
          </div>
          <button type="button" class="btn-primary-indigo btn-full" data-join-room="${room.id}">
            ${joined ? "✓ Permintaan Bergabung Terkirim" : "Ajukan Gabung Room"}
          </button>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-join-room]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.joinRoom;
      requireAuth("Masuk dengan Google untuk mengajukan bergabung ke Team Room.", () => {
        if (state.joinedRoomIds.has(id)) {
          showToast("Kamu sudah mengajukan permintaan bergabung ke room ini.");
        } else {
          state.joinedRoomIds.add(id);
          showToast("Permintaan bergabung ke Team Room berhasil dikirim!");
          renderRooms();
        }
      });
    });
  });
}

function renderSmartMatch() {
  const grid = document.getElementById("match-grid");
  grid.innerHTML = SMART_MATCH_CANDIDATES.map((cand) => {
    const connected = state.connectedCandidateIds.has(cand.id);
    return `
      <article class="match-card">
        <div>
          <div class="card-top-meta">
            <span class="cat-badge ${getCategoryClass(cand.category)}">${cand.category}</span>
            <span class="match-score-pill">${cand.matchScore}</span>
          </div>
          <h3 class="opp-title">${cand.name}</h3>
          <p class="opp-organizer">${cand.univ} • ${cand.major}</p>
          <p style="font-size:0.84rem;color:#334155;margin-bottom:0.85rem;">${cand.goal}</p>
          <div class="skills-wrap">
            ${cand.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
          </div>
        </div>
        <button type="button" class="btn-primary-indigo btn-full" data-connect-cand="${cand.id}">
          ${connected ? "✓ Undangan Tim Terkirim" : "Ajak Kolaborasi Tim"}
        </button>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-connect-cand]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.connectCand;
      requireAuth("Masuk dengan Google untuk mengajak rekan tim berkolaborasi.", () => {
        state.connectedCandidateIds.add(id);
        showToast("Undangan kolaborasi tim terkirim!");
        renderSmartMatch();
      });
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
  wrap.innerHTML = `
    <div class="profile-card">
      <div style="display:flex;align-items:center;gap:1rem;">
        <div class="profile-avatar-btn" style="width:56px;height:56px;font-size:1.15rem;cursor:default;">
          ${getInitials(u.name)}
        </div>
        <div>
          <h3 class="section-title">${u.name}</h3>
          <p class="section-desc">${u.email}</p>
        </div>
      </div>

      <div class="benefits-box">
        <p class="benefits-label">Identitas Akademik Mahasiswa</p>
        <p style="font-size:0.88rem;color:#0f172a;margin-bottom:0.35rem;"><strong>Universitas:</strong> ${u.univ}</p>
        <p style="font-size:0.88rem;color:#0f172a;margin-bottom:0.35rem;"><strong>Jurusan &amp; Angkatan:</strong> ${u.major} • Angkatan ${u.batch}</p>
        <p style="font-size:0.88rem;color:#0f172a;"><strong>Minat Kategori:</strong> ${u.interests.join(", ")}</p>
      </div>

      <div>
        <p class="benefits-label" style="margin-bottom:0.5rem;">Keahlian &amp; Role Tim</p>
        <div class="skills-wrap">
          ${u.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;padding-top:0.75rem;border-top:1px solid #e2e8f0;">
        <button type="button" id="btn-logout-account" class="btn-danger-outline">Keluar Akun</button>
      </div>
    </div>
  `;

  document.getElementById("btn-logout-account").addEventListener("click", () => {
    state.user = null;
    syncNavbarAuthUI();
    showToast("Kamu telah keluar dari akun.");
    switchTab("explore", false);
  });
}

// =====================================================================
// 8. ROOM OPENERS & CREATE ROOM MODALS
// =====================================================================
function openRoomOpenersModal(opp) {
  const body = document.getElementById("room-modal-body");
  body.innerHTML = `
    <h3 class="modal-title">Pembuka Room — ${opp.title}</h3>
    <p class="modal-subtitle">Mahasiswa berikut telah membuka room pencarian tim untuk kegiatan ini:</p>
    <div style="display:flex;flex-direction:column;gap:0.65rem;margin-bottom:1.1rem;">
      ${opp.roomOpeners
        .map(
          (op) => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:0.65rem 0.85rem;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;">
          <div style="display:flex;align-items:center;gap:0.65rem;">
            <span class="opener-avatar" style="margin-left:0;background:${op.color}">${op.initials}</span>
            <div>
              <p style="font-size:0.86rem;font-weight:700;color:#0f172a;">${op.name}</p>
              <p style="font-size:0.76rem;color:#64748b;">${op.univ} • ${op.role}</p>
            </div>
          </div>
          <span class="skill-tag">Aktif</span>
        </div>
      `
        )
        .join("")}
    </div>
    <button type="button" id="modal-btn-open-new-room" class="btn-primary-indigo btn-full">+ Buka Room Baru untuk Kegiatan Ini</button>
  `;
  openModal("modal-room-detail");

  document.getElementById("modal-btn-open-new-room").addEventListener("click", () => {
    closeModal("modal-room-detail");
    requireAuth("Masuk dengan Google untuk membuka Team Room baru.", () => {
      openCreateRoomModal(opp);
    });
  });
}

function openCreateRoomModal(opp) {
  const body = document.getElementById("room-modal-body");
  body.innerHTML = `
    <h3 class="modal-title">Buka Team Room Baru</h3>
    <p class="modal-subtitle">Kegiatan: <strong>${opp.title}</strong></p>
    <form id="form-create-room" class="modal-form">
      <label class="form-label">
        <span>Nama Tim / Room</span>
        <input type="text" id="new-room-name" required placeholder="Contoh: Tim Nusantara Innovators" />
      </label>
      <label class="form-label">
        <span>Role Anggota yang Dicari (pisahkan koma)</span>
        <input type="text" id="new-room-roles" required value="UI/UX Designer, Backend Developer" />
      </label>
      <label class="form-label">
        <span>Catatan Singkat untuk Calon Anggota</span>
        <input type="text" id="new-room-note" required value="Mencari rekan tim yang berkomitmen hingga tahap final." />
      </label>
      <button type="submit" class="btn-primary-indigo btn-full">Publikasikan Team Room</button>
    </form>
  `;
  openModal("modal-room-detail");

  document.getElementById("form-create-room").addEventListener("submit", (e) => {
    e.preventDefault();
    const roomName = document.getElementById("new-room-name").value.trim();
    const roles = document
      .getElementById("new-room-roles")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const note = document.getElementById("new-room-note").value.trim();

    state.rooms.unshift({
      id: "room-" + Date.now(),
      oppId: opp.id,
      oppTitle: opp.title,
      category: opp.category,
      roomName,
      leaderName: state.user.name,
      leaderUniv: state.user.univ,
      neededRoles: roles,
      slotsFilled: 1,
      slotsTotal: roles.length + 1,
      note
    });

    // Add logged-in user to roomOpeners stack on the opportunity card
    opp.roomOpeners.unshift({
      name: state.user.name,
      univ: state.user.univ,
      role: state.user.skills[0] || "Team Leader",
      initials: getInitials(state.user.name),
      color: "#4f46e5"
    });

    closeModal("modal-room-detail");
    showToast("Team Room berhasil dibuat & profilmu tampil di kartu info!");
    renderOpportunities();
    renderRooms();
  });
}

// =====================================================================
// 9. EVENT LISTENERS INITIALIZATION
// =====================================================================
document.addEventListener("DOMContentLoaded", () => {
  initPixelStars();

  // Hero category links
  document.querySelectorAll("[data-hero-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.heroCat;
      triggerPandaTransition(`Nyam nyam... Membuka ${cat}`, () => {
        enterDashboard(cat, "explore");
      });
    });
  });

  // Hero "Explore" button (Guest Read-Only)
  document.getElementById("hero-explore-btn").addEventListener("click", () => {
    triggerPandaTransition("Nyam nyam... Membuka Mode Explore", () => {
      enterDashboard("Semua", "explore");
    });
  });

  // Hero "Masuk dengan Google" button
  document.getElementById("hero-google-btn").addEventListener("click", () => {
    state.pendingPostLoginAction = () => enterDashboard("Semua", "explore");
    openModal("modal-google-login");
  });

  // Dashboard Brand -> Back to Hero
  document.getElementById("dash-brand-btn").addEventListener("click", () => {
    document.getElementById("dashboard-view").classList.add("hidden");
    document.getElementById("hero-view").classList.remove("hidden");
  });

  // Dashboard Navigation Tabs
  document.querySelectorAll(".dash-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      if (tab === "save") {
        requireAuth("Masuk dengan Google untuk melihat daftar kegiatan yang kamu simpan.", () => {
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

  // Navbar & Banner Login Buttons
  document.getElementById("btn-nav-login").addEventListener("click", () => {
    state.pendingPostLoginAction = null;
    openModal("modal-google-login");
  });

  document.getElementById("banner-login-btn").addEventListener("click", () => {
    state.pendingPostLoginAction = null;
    openModal("modal-google-login");
  });

  // + Posting Info Button
  document.getElementById("btn-post-info").addEventListener("click", () => {
    requireAuth("Masuk dengan Google untuk mempublikasikan informasi kegiatan baru.", () => {
      openModal("modal-post-info");
    });
  });

  // + Buat Team Room Top Button
  document.getElementById("btn-create-room-top").addEventListener("click", () => {
    requireAuth("Masuk dengan Google untuk membuat Team Room baru.", () => {
      openCreateRoomModal(state.opportunities[0]);
    });
  });

  // Category Filter Chips
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.selectedCategory = chip.dataset.cat;
      syncFilterChips();
      renderOpportunities();
    });
  });

  // Search Input
  document.getElementById("explore-search").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderOpportunities();
  });

  // Google Login Form Submit (Email & Password only -> Onboarding)
  document.getElementById("form-google-login").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const errEl = document.getElementById("login-error-msg");

    if (!email.endsWith("@gmail.com")) {
      errEl.textContent = "Gunakan alamat email Google (@gmail.com) yang valid.";
      errEl.classList.remove("hidden");
      return;
    }
    if (password.length < 6) {
      errEl.textContent = "Kata sandi minimal 6 karakter.";
      errEl.classList.remove("hidden");
      return;
    }

    errEl.classList.add("hidden");
    const derivedName = email
      .split("@")[0]
      .replace(/[._-]+/g, " ")
      .replace(/\w/g, (c) => c.toUpperCase());

    document.getElementById("ob-name").value = derivedName;
    sessionStorage.setItem("sinfo_temp_email", email);

    closeModal("modal-google-login");
    openModal("modal-onboarding");
  });

  // Onboarding Form Submit
  document.getElementById("form-onboarding").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = sessionStorage.getItem("sinfo_temp_email") || "mahasiswa@gmail.com";
    const name = document.getElementById("ob-name").value.trim();
    const univ = document.getElementById("ob-univ").value.trim();
    const major = document.getElementById("ob-major").value.trim();
    const batch = document.getElementById("ob-batch").value;
    const interests = Array.from(document.querySelectorAll('input[name="ob-interest"]:checked')).map((i) => i.value);
    const skills = document
      .getElementById("ob-skills")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    state.user = {
      email,
      name,
      univ,
      major,
      batch,
      interests: interests.length ? interests : ["Lomba & Kompetisi"],
      skills: skills.length ? skills : ["Kolaborasi Tim"]
    };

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

  // Posting Info Form Submit
  document.getElementById("form-post-info").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("post-title").value.trim();
    const category = document.getElementById("post-category").value;
    const organizer = document.getElementById("post-organizer").value.trim();
    const days = Number(document.getElementById("post-days").value) || 7;
    const format = document.getElementById("post-format").value.trim();
    const benefits = document
      .getElementById("post-benefits")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    state.opportunities.unshift({
      id: "opp-" + Date.now(),
      title,
      category,
      organizer,
      format,
      deadline: Date.now() + days * DAY_MS,
      benefits,
      roomOpeners: [
        {
          name: state.user.name,
          univ: state.user.univ,
          role: "Inisiator Info",
          initials: getInitials(state.user.name),
          color: "#4f46e5"
        }
      ]
    });

    closeModal("modal-post-info");
    showToast("Informasi kegiatan berhasil dipublikasikan ke Explore!");
    switchTab("explore", true);
  });

  // Close Modals
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeModal(btn.dataset.closeModal);
    });
  });
});
