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
function fromApiOpportunity(api) {
  const deadlineMs = api.deadline ? Date.parse(api.deadline) : NaN;
  return {
    id: `db-${api.id}`,
    apiId: api.id,
    createdBy: (api.created_by_email || "").toLowerCase(),
    title: api.title,
    category: api.category,
    organizer: api.organizer || "-",
    format: api.format || "-",
    deadline: Number.isNaN(deadlineMs) ? NOW + 365 * DAY_MS : deadlineMs,
    benefits: Array.isArray(api.benefits) ? api.benefits : [],
    roomOpeners: []
  };
}

async function loadOpportunitiesFromApi() {
  if (!ENABLE_BACKEND_SYNC) return;
  try {
    const res = await fetch("/api/opportunities");
    if (!res.ok) return;
    const data = await res.json();
    const list = Array.isArray(data)
      ? data
      : Array.isArray(data.results)
        ? data.results
        : Array.isArray(data.opportunities)
          ? data.opportunities
          : [];

    const mapped = list.map((item) => {
      const parsed = fromApiOpportunity(item);
      // Pastikan id unik dan apiId selalu ada untuk DELETE /api/opportunities/<id>
      const apiId = item.id ?? item.apiId ?? parsed.apiId;
      return {
        ...parsed,
        apiId,
        id: parsed.id || (apiId != null ? `api-${apiId}` : parsed.id)
      };
    });

    if (!mapped.length) return;

    // Gabungkan data dari API dengan data seed lokal yang tidak ada di API,
    // lalu prioritaskan data terbaru dari API agar lomba baru tidak hilang saat refresh
    const apiIds = new Set(mapped.map((o) => String(o.apiId ?? o.id)));
    const localOnly = (state.opportunities || []).filter(
      (o) => !o.apiId && !apiIds.has(String(o.id))
    );

    state.opportunities = [...mapped, ...localOnly];

    if (typeof renderOpportunities === "function") {
      renderOpportunities();
    }
    if (state.activeTab === "save" && typeof renderSaved === "function") {
      renderSaved();
    }
  } catch (_err) {
    // biarkan pakai data seed lokal jika server belum merespons
  }
}

let editingOppId = null;

function canManageOpp(opp) {
  return Boolean(
    state.user && opp.apiId && opp.createdBy && opp.createdBy === state.user.email.toLowerCase()
  );
}

function resetPostFormMode() {
  editingOppId = null;
  document.getElementById("form-post-info").reset();
  document.querySelector("#modal-post-info .modal-title").textContent = "Posting Informasi Kegiatan Baru";
  document.querySelector("#form-post-info button[type='submit']").textContent = "Publikasikan ke Explore";
}

function openEditOpportunityModal(opp) {
  resetPostFormMode();
  editingOppId = opp.id;
  document.getElementById("post-title").value = opp.title;
  document.getElementById("post-category").value = opp.category;
  document.getElementById("post-organizer").value = opp.organizer;
  document.getElementById("post-days").value = Math.min(120, Math.max(1, Math.ceil((opp.deadline - Date.now()) / DAY_MS)));
  document.getElementById("post-format").value = opp.format;
  document.getElementById("post-benefits").value = (opp.benefits || []).join(", ");
  document.querySelector("#modal-post-info .modal-title").textContent = "Edit Informasi Kegiatan";
  document.querySelector("#form-post-info button[type='submit']").textContent = "Simpan Perubahan";
  openModal("modal-post-info");
}

function showDeleteConfirmModal(title) {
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
          <button type="button" class="modal-close" id="btn-close-delete-modal" aria-label="Tutup">✕</button>
          <div class="modal-brand-top" style="justify-content: center;">
            <span class="modal-brand-word">HAPUS INFO</span>
            <span class="creator-badge creator-badge-sm">Konfirmasi</span>
          </div>
          <h3 class="modal-title">Yakin Mau Dihapus?</h3>
          <p id="confirm-delete-text" class="modal-subtitle" style="margin-bottom: 1.35rem;"></p>
          <div style="display: flex; gap: 0.7rem; justify-content: center;">
            <button type="button" id="btn-cancel-delete" class="btn-save-card" style="flex: 1; justify-content: center;">Eh, Gak Jadi</button>
            <button type="button" id="btn-confirm-delete" class="btn-danger-outline" style="flex: 1; background: rgba(239, 68, 68, 0.88); border-color: rgba(252, 165, 165, 0.45); color: #ffffff;">Ya, Hapus</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    document.getElementById("confirm-delete-text").textContent =
      `Info "${title}" akan dihapus permanen. Lanjutkan proses penghapusan sekarang?`;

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

  const targetId = opp.apiId ?? String(opp.id || "").replace(/^(db-|api-|opp-)/, "");

  try {
    const res = await fetch(`/api/opportunities/${encodeURIComponent(targetId)}`, {
      method: "DELETE",
      headers: {
        ...(state.user?.email ? { "X-User-Email": state.user.email } : {})
      }
    });

    // Kalau bukan 200 dan bukan 404 (misal 403 bukan pemilik), baru batalkan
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
  state.savedIds.delete(opp.id);
  syncUserToServer();
  syncNavbarAuthUI();

  triggerDeletePandaLoader(async () => {
    await loadOpportunitiesFromApi();
    showToast("Info lomba berhasil dihapus.");
    if (state.activeTab === "save") renderSaved();
    else renderOpportunities();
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

  return {
    email: String(raw.email),
    name: String(raw.name),
    univ: String(raw.univ || "Universitas Indonesia"),
    major: String(raw.major || "Mahasiswa"),
    batch: String(raw.batch || "2024"),
    photoUrl: typeof raw.photoUrl === "string" ? raw.photoUrl : "",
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
// GOOGLE IDENTITY SERVICES (REAL GOOGLE OAUTH SIGN-IN VIA DJANGO)
// =====================================================================
const googleAuthState = {
  clientId: "",
  enabled: false,
  initialized: false
};

function showGoogleAuthError(msg) {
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

function renderGoogleSignInButton() {
  const btnContainer = document.getElementById("google-signin-btn");
  const setupNote = document.getElementById("google-auth-setup-note");
  if (!btnContainer) return;

  if (!googleAuthState.enabled || !googleAuthState.clientId) {
    btnContainer.innerHTML = "";
    if (setupNote) setupNote.classList.remove("hidden");
    return;
  }

  if (setupNote) setupNote.classList.add("hidden");

  if (!window.google || !window.google.accounts || !window.google.accounts.id) {
    setTimeout(renderGoogleSignInButton, 250);
    return;
  }

  if (!googleAuthState.initialized) {
    window.google.accounts.id.initialize({
      client_id: googleAuthState.clientId,
      callback: handleGoogleCredentialResponse,
      auto_select: false,
      cancel_on_tap_outside: true
    });
    googleAuthState.initialized = true;
  }

  const isLight = document.documentElement.classList.contains("light");
  btnContainer.innerHTML = "";
  window.google.accounts.id.renderButton(btnContainer, {
    type: "standard",
    theme: isLight ? "outline" : "filled_black",
    size: "large",
    text: "continue_with",
    shape: "pill",
    logo_alignment: "left",
    width: Math.min(340, Math.max(240, btnContainer.clientWidth || 320))
  });
}

async function initGoogleAuth() {
  try {
    const res = await fetch("/api/auth/config", { credentials: "same-origin" });
    if (!res.ok) return;
    const cfg = await res.json();
    googleAuthState.clientId = cfg.googleClientId || "";
    googleAuthState.enabled = Boolean(cfg.googleAuthEnabled);
    renderGoogleSignInButton();
  } catch (_err) {
    // Abaikan jika backend Django belum aktif
  }
}

async function hydrateSessionFromDjango() {
  try {
    const res = await fetch("/api/auth/me", { credentials: "same-origin" });
    if (!res.ok) return;
    const data = await res.json();
    if (data.authenticated && data.user) {
      if (data.needsOnboarding) {
        sessionStorage.setItem("sinfo_temp_email", data.user.email || "");
        sessionStorage.setItem("sinfo_temp_photo", data.user.photoUrl || "");
        sessionStorage.setItem("sinfo_temp_provider", "google");
        return;
      }
      state.user = normalizeUserSession(data.user);
      if (Array.isArray(data.savedIds)) {
        state.savedIds = new Set(data.savedIds);
      }
      try {
        localStorage.setItem(USER_SESSION_KEY, JSON.stringify(state.user));
      } catch (_err) {}
      syncNavbarAuthUI();
      if (state.activeTab === "profile") renderProfile();
    }
  } catch (_err) {
    // Fallback ke localStorage
  }
}

async function handleGoogleCredentialResponse(response) {
  showGoogleAuthError("");
  if (!response || !response.credential) {
    showGoogleAuthError("Token login Google tidak diterima. Silakan coba lagi.");
    return;
  }

  try {
    const res = await fetch("/api/auth/google", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ credential: response.credential })
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data || !data.ok || !data.user) {
      const errMsg = (data && data.error) || "Verifikasi login Google gagal di server.";
      showGoogleAuthError(errMsg);
      showToast(errMsg);
      return;
    }

    if (data.needsOnboarding) {
      sessionStorage.setItem("sinfo_temp_email", data.user.email || "");
      sessionStorage.setItem("sinfo_temp_photo", data.user.photoUrl || "");
      sessionStorage.setItem("sinfo_temp_provider", "google");
      const obName = document.getElementById("ob-name");
      if (obName) obName.value = data.user.name || "";
      closeModal("modal-google-login");
      openModal("modal-onboarding");
      showToast("Akun Google terverifikasi! Lengkapi profil akademikmu dulu ya.");
      return;
    }

    state.user = normalizeUserSession(data.user);
    if (Array.isArray(data.savedIds)) {
      state.savedIds = new Set(data.savedIds);
    }
    try {
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(state.user));
    } catch (_err) {}

    closeModal("modal-google-login");
    syncNavbarAuthUI();
    showToast(`Selamat datang, ${state.user.name}! Masuk via Google.`);

    const nextAction = state.pendingPostLoginAction;
    state.pendingPostLoginAction = null;
    if (typeof nextAction === "function") {
      nextAction();
    } else {
      renderOpportunities();
    }
  } catch (_err) {
    showGoogleAuthError("Gagal menghubungi server Django. Pastikan `python manage.py runserver` berjalan.");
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
const state = {
  user: loadUserSession(), // hydrated from localStorage when logged in
  activeTab: "explore",
  returnTab: "explore",
  selectedOppId: null,
  selectedCategory: "Semua",
  searchQuery: "",
  opportunities: [...INITIAL_OPPORTUNITIES],
  rooms: [...INITIAL_ROOMS],
  roomMessages: {},
  friends: [],
  dmMessages: {},
  savedIds: new Set(["opp-1"]),
  joinedRoomIds: new Set(),
  requestedOpenerKeys: loadRequestedOpenerKeys(),
  connectedCandidateIds: new Set(),
  pendingPostLoginAction: null,
  activeChat: null // { type: "room"|"dm", targetId, title, subtitle }
};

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
  return "";
}

function renderLeaderAvatarHTML(name, photoUrl, bgColor = "#4f46e5") {
  const safePhoto = photoUrl && isSafeAvatarSrc(photoUrl) ? photoUrl : "";
  if (safePhoto) {
    return `<span class="room-leader-avatar has-photo" style="background:${escapeHTML(bgColor)}"><img src="${escapeHTML(safePhoto)}" alt="${escapeHTML(name)}" /></span>`;
  }
  return `<span class="room-leader-avatar" style="background:${escapeHTML(bgColor)}">${escapeHTML(getInitials(name))}</span>`;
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

  if (window.SinfoMotion && typeof window.SinfoMotion.playPandaTransition === "function") {
    window.SinfoMotion.playPandaTransition(mode, labelText, callback, options);
    return;
  }
  if (window.SinfoMotion && typeof window.SinfoMotion.playPandaSatayTransition === "function") {
    window.SinfoMotion.playPandaSatayTransition(labelText, callback, options);
    return;
  }
  const loader = document.getElementById("panda-loader");
  const label = document.getElementById("panda-loader-label");
  const subLabel = document.getElementById("panda-loader-sub");
  if (label) label.textContent = labelText || "Memuat ruang...";
  if (subLabel && options.subtitle) subLabel.textContent = options.subtitle;
  if (loader) loader.classList.remove("hidden");

  setTimeout(() => {
    if (typeof callback === "function") callback();
    if (loader && !options.keepOpen) loader.classList.add("hidden");
  }, 1550);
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
  const hasOpenModal = Array.from(document.querySelectorAll(".modal-backdrop")).some(
    (m) => !m.classList.contains("hidden")
  );
  document.body.classList.toggle("modal-scroll-locked", hasOpenModal);
  if (window.SinfoMotion && typeof window.SinfoMotion.setSmoothScrollPaused === "function") {
    window.SinfoMotion.setSmoothScrollPaused(hasOpenModal);
  }
}

function openModal(id) {
  hideRoomHoverPopoutImmediate();
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("hidden");
  syncModalScrollLock();
  if (id === "modal-google-login") {
    showGoogleAuthError("");
    renderGoogleSignInButton();
  }
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("hidden");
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
  document.body.classList.add("dashboard-active");
  if (window.SinfoMotion) window.SinfoMotion.scrollToTopImmediate();
  syncNavbarAuthUI();
  syncFilterChips();
  switchTab(targetTab, false);
}

function isSafeAvatarSrc(src) {
  if (!src || typeof src !== "string") return false;
  const trimmed = src.trim();
  return (
    trimmed.startsWith("data:image/") ||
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
  const dashFriendsBtn = document.getElementById("dash-btn-friends");

  const heroAddAchBtn = document.getElementById("hero-btn-add-ach");
  const heroProfileBtn = document.getElementById("hero-profile-btn");
  const heroInitialsSpan = document.getElementById("hero-avatar-initials");

  const heroMobileAddAch = document.getElementById("hero-mobile-add-ach");
  const dashMobileAuth = document.getElementById("dash-mobile-auth-actions");

  if (state.user) {
    const initials = getInitials(state.user.name);
    const photoUrl = state.user.photoUrl || "";
    if (loginBtn) loginBtn.classList.add("hidden");
    if (profileBtn) profileBtn.classList.remove("hidden");
    if (guestBanner) guestBanner.classList.add("hidden");
    renderAvatarButtonContent(profileBtn, initialsSpan, photoUrl, initials, state.user.name);
    if (dashAddAchBtn) dashAddAchBtn.classList.remove("hidden");
    if (dashFriendsBtn) dashFriendsBtn.classList.remove("hidden");
    if (heroAddAchBtn) heroAddAchBtn.classList.remove("hidden");
    if (heroProfileBtn) heroProfileBtn.classList.remove("hidden");
    renderAvatarButtonContent(heroProfileBtn, heroInitialsSpan, photoUrl, initials, state.user.name);
    if (heroMobileAddAch) heroMobileAddAch.classList.remove("hidden");
    if (dashMobileAuth) dashMobileAuth.classList.remove("hidden");
  } else {
    if (loginBtn) loginBtn.classList.remove("hidden");
    if (profileBtn) profileBtn.classList.add("hidden");
    if (guestBanner) guestBanner.classList.remove("hidden");
    if (dashAddAchBtn) dashAddAchBtn.classList.add("hidden");
    if (dashFriendsBtn) dashFriendsBtn.classList.add("hidden");
    if (heroAddAchBtn) heroAddAchBtn.classList.add("hidden");
    if (heroProfileBtn) heroProfileBtn.classList.add("hidden");
    if (heroMobileAddAch) heroMobileAddAch.classList.add("hidden");
    if (dashMobileAuth) dashMobileAuth.classList.add("hidden");
  }
  const countPill = document.getElementById("saved-count-pill");
  if (countPill) countPill.textContent = state.savedIds.size;
  const mobileCountPill = document.getElementById("mobile-saved-count-pill");
  if (mobileCountPill) mobileCountPill.textContent = state.savedIds.size;

  const friendsPill = document.getElementById("friends-count-pill");
  if (friendsPill) friendsPill.textContent = state.friends.length;
  const mobileFriendsPill = document.getElementById("mobile-friends-count-pill");
  if (mobileFriendsPill) mobileFriendsPill.textContent = state.friends.length;
  const friendsModalTabCount = document.getElementById("my-friends-tab-count");
  if (friendsModalTabCount) friendsModalTabCount.textContent = state.friends.length;
}

function closeMobileDrawers() {
  [
    ["hero-mobile-drawer", "hero-mobile-menu-btn"],
    ["dash-mobile-drawer", "dash-mobile-menu-btn"]
  ].forEach(([drawerId, btnId]) => {
    const drawer = document.getElementById(drawerId);
    const btn = document.getElementById(btnId);
    if (drawer) drawer.classList.add("hidden");
    if (btn) btn.setAttribute("aria-expanded", "false");
  });
}

function switchTab(tabName, withLoader = true) {
  hideRoomHoverPopoutImmediate();
  const executeSwitch = () => {
    if (tabName !== "opp-detail" && window.SinfoMotion && typeof window.SinfoMotion.destroyOppOtherPinnedScroll === "function") {
      window.SinfoMotion.destroyOppOtherPinnedScroll();
    }
    state.activeTab = tabName;
    closeMobileDrawers();
    const navMatchTab = tabName === "opp-detail" ? (state.returnTab || "explore") : tabName;
    document.querySelectorAll(".dash-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === navMatchTab);
    });

    const mobileLabel = document.getElementById("dash-mobile-active-label");
    if (mobileLabel) {
      const labelMap = {
        explore: "Explore",
        rooms: "Rooms",
        match: "Match",
        save: "Save",
        profile: "Profil",
        "opp-detail": "Info Lomba"
      };
      mobileLabel.textContent = labelMap[tabName] || "Menu";
    }

    ["explore", "rooms", "match", "save", "profile", "opp-detail"].forEach((t) => {
      const sec = document.getElementById(`tab-${t}`);
      if (sec) sec.classList.toggle("hidden", t !== tabName);
    });

    document.querySelector(".dashboard-container")?.classList.toggle("opp-detail-active", tabName === "opp-detail");

    const activeSec = document.getElementById(`tab-${tabName}`);
    if (activeSec && window.SinfoMotion) {
      const heading = activeSec.querySelector("[data-tab-heading]");
      if (heading) window.SinfoMotion.revealWordsNow(heading);
    }

    if (tabName === "explore") renderOpportunities();
    if (tabName === "rooms") renderRooms();
    if (tabName === "match") renderSmartMatch();
    if (tabName === "save") renderSaved();
    if (tabName === "profile") renderProfile();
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
    const labels = {
      explore: "Nyam nyam... Membuka Explore",
      rooms: "Mengibarkan bendera... Menyiapkan Team Rooms",
      match: "Memindai radar... Mencocokkan Rekan Tim",
      save: "Menjaga tenggat... Membuka Daftar Save",
      profile: "Nyam nyam... Memuat Profil Mahasiswa"
    };
    triggerPandaTransition(tabName, labels[tabName], executeSwitch);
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
    <article class="opp-card motion-card" data-opp-card="${escapeHTML(opp.id)}">
      <div>
        <div class="card-meta-line">
          <span class="cat-kicker ${getCategoryClass(opp.category)}">${escapeHTML(opp.category)}</span>
          <span class="meta-sep" aria-hidden="true">·</span>
          <span class="format-text">${escapeHTML(opp.format)}</span>
        </div>

        <h3 class="opp-title">${escapeHTML(opp.title)}</h3>
        <p class="opp-organizer">Penyelenggara: ${escapeHTML(opp.organizer)}</p>

        <!-- APA YANG DIDAPAT -->
        <div class="benefits-section">
          <p class="benefits-label">Apa yang didapat</p>
          <ul class="benefits-list">
            ${opp.benefits.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}
          </ul>
          <span class="opp-card-detail-cue">Klik kartu untuk info &amp; Request to Join →</span>
        </div>

        <!-- PROFIL PEMBUKA ROOM TEPAT DI BAWAH APA YANG DIDAPAT -->
        <div class="room-openers-row" data-room-hover-opp="${escapeHTML(opp.id)}">
          <div class="avatar-stack-wrap" data-view-openers="${escapeHTML(opp.id)}" title="Lihat daftar pembuka room">
            <div class="avatar-stack">
              ${visibleOpeners
                .map(
                  (op) =>
                    `<span class="opener-avatar" style="background:${escapeHTML(op.color)}" title="${escapeHTML(op.name)} (${escapeHTML(op.univ)})">${escapeHTML(op.initials)}</span>`
                )
                .join("")}
            </div>
            <span class="opener-text">${escapeHTML(openerLabel)}</span>
          </div>
          <button type="button" class="btn-open-room-mini" data-create-room-for="${escapeHTML(opp.id)}">+ Buka Room</button>
        </div>
      </div>

      <!-- LIVE DEADLINE COUNTER DI SAMPING TOMBOL SAVE -->
      <div class="card-bottom-bar">
        <div class="deadline-counter-box">
          <span class="deadline-caption">Sisa Waktu Daftar</span>
          <span class="deadline-timer" data-deadline="${opp.deadline}">${formatCountdown(opp.deadline)}</span>
        </div>

        <button type="button" class="btn-save-card ${isSaved ? "saved" : ""}" data-toggle-save="${escapeHTML(opp.id)}">
          <span>${isSaved ? "★ Tersimpan" : "☆ Save"}</span>
        </button>
      </div>
      ${
        canManageOpp(opp)
          ? `<div style="display:flex;gap:0.5rem;justify-content:flex-end;">
               <button type="button" class="btn-inline-add" data-edit-opp="${escapeHTML(opp.id)}">✎ Edit</button>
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
    const matchQ =
      !q ||
      opp.title.toLowerCase().includes(q) ||
      opp.organizer.toLowerCase().includes(q) ||
      opp.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="section-header-glass"><p class="empty-state-text">Tidak ada kegiatan yang cocok dengan filter pencarianmu.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(createOpportunityCardHTML).join("");
  bindCardEvents(grid);
  if (window.SinfoMotion) window.SinfoMotion.animateCards(grid, ".motion-card", true);
}

function renderSaved() {
  const grid = document.getElementById("saved-grid");
  const savedItems = state.opportunities.filter((o) => state.savedIds.has(o.id));
  if (savedItems.length === 0) {
    grid.innerHTML = `<div class="section-header-glass"><p class="empty-state-text">Belum ada informasi yang disimpan. Klik tombol <strong>Save</strong> pada kartu di menu Explore.</p></div>`;
    return;
  }
  grid.innerHTML = savedItems.map(createOpportunityCardHTML).join("");
  bindCardEvents(grid);
  if (window.SinfoMotion) window.SinfoMotion.animateCards(grid, ".motion-card", true);
}

function bindCardEvents(container) {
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
      const id = btn.dataset.toggleSave;
      requireAuth("Masuk dengan Google untuk menyimpan informasi kegiatan ke daftar Save.", () => {
        if (state.savedIds.has(id)) {
          state.savedIds.delete(id);
          showToast("Dihapus dari daftar Save.");
        } else {
          state.savedIds.add(id);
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
      requireAuth("Masuk dengan Google untuk membuka Team Room pada kegiatan ini.", () => {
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

function isFriend(personOrKey) {
  const key = typeof personOrKey === "string" ? personOrKey.toLowerCase().trim() : getFriendKey(personOrKey);
  return state.friends.some((f) => f.friendKey === key);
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
    if (!map.has(key)) {
      map.set(key, {
        friendKey: key,
        name: peer.name,
        univ: peer.univ || "Universitas Indonesia",
        major: peer.major || peer.role || "Mahasiswa",
        skills: Array.isArray(peer.skills) ? peer.skills : peer.role ? [peer.role] : [],
        initials: peer.initials || getInitials(peer.name)
      });
    }
  };

  SMART_MATCH_CANDIDATES.forEach((c) =>
    register({
      friendKey: c.id,
      name: c.name,
      univ: c.univ,
      major: c.major,
      skills: c.skills
    })
  );

  state.rooms.forEach((r) =>
    register({
      friendKey: r.leaderEmail || r.leaderName,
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
        name: op.name,
        univ: op.univ,
        major: op.role,
        skills: [op.role],
        initials: op.initials
      })
    );
  });

  return Array.from(map.values());
}

async function addFriendPerson(person) {
  requireAuth("Masuk dengan Google untuk menambahkan teman kampus ke jaringanmu.", async () => {
    const friendKey = getFriendKey(person);
    if (!friendKey) return;
    try {
      const res = await fetch("/api/friends/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: state.user.email,
          friend: {
            friendKey,
            name: person.name,
            univ: person.univ || "Universitas Indonesia",
            major: person.major || person.role || "Mahasiswa",
            skills: person.skills || []
          }
        })
      });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      state.friends = Array.isArray(data.friends) ? data.friends : state.friends;
      syncNavbarAuthUI();
      showToast(data.added ? `${person.name} berhasil ditambahkan sebagai teman!` : `${person.name} sudah ada di daftar temanmu.`);
      refreshFriendAwareViews();
    } catch (_err) {
      showToast("Gagal menambahkan teman. Coba lagi.");
    }
  });
}

async function removeFriendByKey(friendKey) {
  if (!state.user) return;
  try {
    const res = await fetch("/api/friends/remove", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userEmail: state.user.email, friendKey })
    });
    if (!res.ok) throw new Error("Failed");
    const data = await res.json();
    state.friends = Array.isArray(data.friends) ? data.friends : [];
    syncNavbarAuthUI();
    showToast("Dihapus dari daftar teman.");
    refreshFriendAwareViews();
  } catch (_err) {
    showToast("Gagal menghapus teman.");
  }
}

function refreshFriendAwareViews() {
  if (state.activeTab === "match") renderSmartMatch();
  if (state.activeTab === "rooms") renderRooms();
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

function renderActiveChatMessages() {
  const box = document.getElementById("chat-messages-box");
  if (!box || !state.activeChat) return;

  let msgs = [];
  if (state.activeChat.type === "room") {
    msgs = state.roomMessages[state.activeChat.targetId] || [];
  } else if (state.activeChat.type === "dm" && state.user) {
    const threadKey = getDmThreadKey(state.user.email, state.activeChat.targetId);
    msgs = state.dmMessages[threadKey] || [];
  }

  if (!msgs.length) {
    box.innerHTML = `<div class="chat-empty-state">Belum ada pesan di percakapan ini. Mulai sapa dan koordinasikan kolaborasi timmu!</div>`;
    return;
  }

  const myEmail = state.user?.email?.toLowerCase().trim() || "";
  box.innerHTML = msgs
    .map((m) => {
      if (m.isSystem) {
        return `<div class="chat-msg-row system"><span class="chat-msg-system-pill">${escapeHTML(m.text)}</span></div>`;
      }
      const isOwn = myEmail && String(m.senderEmail || "").toLowerCase().trim() === myEmail;
      return `
        <div class="chat-msg-row ${isOwn ? "own" : ""}">
          <span class="chat-msg-avatar">${escapeHTML(m.senderInitials || getInitials(m.senderName || "MH"))}</span>
          <div class="chat-msg-bubble">
            <div class="chat-msg-meta">
              <span class="chat-msg-sender">${escapeHTML(m.senderName || "Mahasiswa")}</span>
              <span class="chat-msg-time">${escapeHTML(formatChatTime(m.createdAt))}</span>
            </div>
            <p class="chat-msg-text">${escapeHTML(m.text)}</p>
          </div>
        </div>
      `;
    })
    .join("");

  box.scrollTop = box.scrollHeight;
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
    subbadge.textContent = isOpen ? "💬 Chat Terbuka" : "🔒 Chat Terkunci";
  }

  if (isOpen) {
    if (iconEl) iconEl.textContent = "💬";
    if (titleEl) titleEl.textContent = "Group Room Chat Terbuka";
    if (descEl) descEl.textContent = "Seluruh anggota tim bisa berkomunikasi secara real-time di room ini.";
    if (inputEl) {
      inputEl.disabled = false;
      inputEl.placeholder = `Tulis pesan untuk ${room.roomName}...`;
    }
    if (sendBtn) sendBtn.disabled = false;
    composer?.classList.remove("is-locked");
  } else {
    if (iconEl) iconEl.textContent = "🔒";
    if (titleEl) titleEl.textContent = `Fitur Chat Dikunci oleh ${formatShortLeaderName(room.leaderName)}`;
    if (descEl) {
      descEl.textContent = isSelfLeader
        ? "Kamu adalah Ketua tim ini. Klik Buka Chat agar anggota bisa mulai mengirim pesan."
        : "Ketua tim belum membuka fitur chat. Pesan tidak bisa dikirim sampai Ketua membukanya.";
    }
    if (inputEl) {
      inputEl.disabled = true;
      inputEl.value = "";
      inputEl.placeholder = "🔒 Chat dikunci oleh Ketua Tim — belum bisa mengirim pesan";
    }
    if (sendBtn) sendBtn.disabled = true;
    composer?.classList.add("is-locked");
  }

  if (isSelfLeader) {
    if (toggleBtn) {
      toggleBtn.classList.remove("hidden");
      toggleBtn.classList.toggle("is-unlock", !isOpen);
      toggleBtn.textContent = isOpen ? "🔒 Kunci Chat" : "🔓 Buka Chat";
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
  requireAuth("Masuk dengan Google untuk mengatur fitur chat Team Room.", async () => {
    try {
      const res = await fetch(`/api/rooms/${encodeURIComponent(roomId)}/chat-toggle`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: state.user.email,
          chatOpen: !room.chatOpen
        })
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Gagal mengubah status fitur chat.");
        return;
      }
      if (data.room) {
        const idx = state.rooms.findIndex((r) => r.id === data.room.id);
        if (idx >= 0) state.rooms[idx] = data.room;
      }
      if (Array.isArray(data.messages)) {
        state.roomMessages[roomId] = data.messages;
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
      showToast(updatedRoom.chatOpen ? "🔓 Group Room Chat dibuka untuk tim!" : "🔒 Group Room Chat dikunci.");
    } catch (_err) {
      showToast("Gagal terhubung ke server.");
    }
  });
}

async function openRoomChatModal(roomId) {
  const room = state.rooms.find((r) => r.id === roomId);
  if (!room) return;
  requireAuth("Masuk dengan Google untuk membuka Group Room Chat tim.", async () => {
    state.activeChat = {
      type: "room",
      targetId: room.id,
      title: room.roomName,
      subtitle: `${room.oppTitle} · Ketua: ${room.leaderName}`
    };

    const badge = document.getElementById("chat-modal-badge");
    const titleEl = document.getElementById("chat-modal-title");
    const subEl = document.getElementById("chat-modal-subtitle");

    if (badge) badge.textContent = "Group Room Chat";
    if (titleEl) titleEl.textContent = room.roomName;
    if (subEl) subEl.textContent = `${room.oppTitle} • Ketua: ${formatShortLeaderName(room.leaderName)}`;

    syncRoomChatLockUI(room);
    openModal("modal-team-chat");
    renderActiveChatMessages();

    try {
      const res = await fetch(`/api/rooms/${encodeURIComponent(room.id)}/messages`);
      if (res.ok) {
        const data = await res.json();
        state.roomMessages[room.id] = Array.isArray(data.messages) ? data.messages : [];
        renderActiveChatMessages();
      }
    } catch (_err) {}
  });
}

async function openFriendChatModal(friend) {
  requireAuth("Masuk dengan Google untuk mengirim pesan langsung ke teman.", async () => {
    const friendKey = getFriendKey(friend);
    const threadKey = getDmThreadKey(state.user.email, friendKey);
    state.activeChat = {
      type: "dm",
      targetId: friendKey,
      title: friend.name,
      subtitle: `${friend.univ || "Kampus"} • ${friend.major || "Mahasiswa"}`
    };

    const badge = document.getElementById("chat-modal-badge");
    const subbadge = document.getElementById("chat-modal-subbadge");
    const titleEl = document.getElementById("chat-modal-title");
    const subEl = document.getElementById("chat-modal-subtitle");
    const inputEl = document.getElementById("chat-message-input");

    if (badge) badge.textContent = "Direct Chat Teman";
    if (subbadge) subbadge.textContent = "Tersimpan & Live";
    if (titleEl) titleEl.textContent = friend.name;
    if (subEl) subEl.textContent = `${friend.univ || "Universitas Indonesia"} • ${friend.major || "Mahasiswa"}`;
    syncRoomChatLockUI(null);
    if (inputEl) inputEl.placeholder = `Kirim pesan ke ${friend.name}...`;

    openModal("modal-team-chat");
    renderActiveChatMessages();

    try {
      const res = await fetch(
        `/api/friends/dm?userEmail=${encodeURIComponent(state.user.email)}&friendKey=${encodeURIComponent(friendKey)}`
      );
      if (res.ok) {
        const data = await res.json();
        state.dmMessages[threadKey] = Array.isArray(data.messages) ? data.messages : [];
        renderActiveChatMessages();
      }
    } catch (_err) {}
  });
}

// =====================================================================
// 7. TEAM ROOMS, SMART MATCH & PROFILE VIEWS
// =====================================================================
function buildElongatedActiveRoomCardHTML(room, { showTargetOpp = false } = {}) {
  const joined = isRoomJoinedByUser(room);
  const leaderKey = getFriendKey({ email: room.leaderEmail, name: room.leaderName });
  const leaderAdded = isFriend(leaderKey);
  const isSelfLeader = Boolean(
    state.user && room.leaderEmail && room.leaderEmail.toLowerCase() === state.user.email.toLowerCase()
  );
  const msgCount = (state.roomMessages[room.id] || []).length;
  const bioText = room.bio || room.note || "Mencari rekan tim yang siap berkolaborasi.";
  const shortLeader = formatShortLeaderName(room.leaderName);
  const shortUniv = formatShortUniv(room.leaderUniv);
  const leaderPhoto = resolveLeaderPhoto(room.leaderEmail, room.leaderPhotoUrl);
  const joinRequests = Array.isArray(room.joinRequests) ? room.joinRequests : [];
  const invitedList = Array.isArray(room.invitedList) ? room.invitedList : [];
  const isExpanded = expandedRequestsRoomIds.has(room.id);
  const chatOpen = Boolean(room.chatOpen);

  return `
    <article class="room-elongated-card motion-card" data-room-card="${escapeHTML(room.id)}">
      <div class="room-elongated-main">
        <div class="room-elongated-avatar-col" title="${escapeHTML(room.leaderName)} (${escapeHTML(room.leaderUniv)})">
          ${renderLeaderAvatarHTML(room.leaderName, leaderPhoto, "#4f46e5")}
        </div>

        <div class="room-elongated-info">
          <div class="room-elongated-top">
            <div class="room-elongated-title-wrap">
              <h3 class="room-elongated-name">${escapeHTML(room.roomName)}</h3>
              <span class="room-elongated-leader-inline" title="${escapeHTML(room.leaderName)} • ${escapeHTML(room.leaderUniv)}">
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
              <span class="room-chat-status-pill ${chatOpen ? "is-open" : "is-locked"}">
                ${chatOpen ? "💬 Chat Terbuka" : "🔒 Chat Terkunci"}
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
                ? `<span class="room-invited-pill">📩 ${invitedList.length} Diundang</span>`
                : ""
            }
          </div>

          ${
            isSelfLeader && joinRequests.length
              ? `
                <div class="room-requests-drawer">
                  <button type="button" class="btn-toggle-letters" data-toggle-room-letters="${escapeHTML(room.id)}">
                    <span>📩 ${joinRequests.length} Cover Letter Masuk</span>
                    <span>${isExpanded ? "▲" : "▼"}</span>
                  </button>
                  ${
                    isExpanded
                      ? `<div class="room-letters-list">
                          ${joinRequests
                            .map(
                              (req) => `
                            <div class="room-letter-item">
                              <div class="room-letter-head">
                                <strong>${escapeHTML(req.name)}</strong>
                                <span>${escapeHTML(formatShortUniv(req.univ))} • ${escapeHTML(req.role || "Anggota")}</span>
                              </div>
                              <p class="room-letter-body">"${escapeHTML(req.letter)}"</p>
                            </div>
                          `
                            )
                            .join("")}
                        </div>`
                      : ""
                  }
                </div>
              `
              : ""
          }
        </div>
      </div>

      <div class="room-elongated-actions">
        <button type="button" class="btn-chat-room ${chatOpen ? "" : "is-locked-btn"}" data-room-chat-btn="${escapeHTML(room.id)}">
          <span>${chatOpen ? "💬 Group Chat" : "🔒 Group Chat"}</span>
          <span class="chat-badge-count">${msgCount}</span>
        </button>
        ${
          isSelfLeader
            ? `
              <button type="button" class="btn-chat-lock-toggle ${chatOpen ? "" : "is-unlock"}" data-room-toggle-chat="${escapeHTML(room.id)}">
                ${chatOpen ? "🔒 Kunci Chat" : "🔓 Buka Chat"}
              </button>
              <button type="button" class="btn-friend-mini" data-room-invite-btn="${escapeHTML(room.id)}">+ Invite Teman</button>
            `
            : `
              <button type="button" class="btn-friend-mini ${leaderAdded ? "is-friend" : ""}" data-room-friend-btn="${escapeHTML(room.id)}">
                ${leaderAdded ? "✓ Chat Teman" : "+ Add Friend"}
              </button>
              <button type="button" class="btn-request-join ${joined ? "requested" : ""}" data-room-join-btn="${escapeHTML(room.id)}">
                ${joined ? "✓ Sudah Bergabung" : "Request to Join"}
              </button>
            `
        }
      </div>
    </article>
  `;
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

  container.querySelectorAll("[data-toggle-room-letters]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.toggleRoomLetters;
      if (expandedRequestsRoomIds.has(id)) expandedRequestsRoomIds.delete(id);
      else expandedRequestsRoomIds.add(id);
      if (typeof onUpdated === "function") onUpdated();
    });
  });

  container.querySelectorAll("[data-room-friend-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const room = state.rooms.find((r) => r.id === btn.dataset.roomFriendBtn);
      if (!room) return;
      const leaderPerson = {
        friendKey: room.leaderEmail || room.leaderName,
        name: room.leaderName,
        univ: room.leaderUniv,
        major: `Ketua Room: ${room.roomName}`,
        skills: room.neededRoles || []
      };
      if (isFriend(leaderPerson)) {
        openFriendChatModal(leaderPerson);
      } else {
        addFriendPerson(leaderPerson);
      }
    });
  });
}

function renderRooms() {
  const grid = document.getElementById("rooms-grid");
  if (!grid) return;
  grid.classList.add("rooms-list-elongated");
  grid.innerHTML = state.rooms.length
    ? state.rooms.map((room) => buildElongatedActiveRoomCardHTML(room, { showTargetOpp: true })).join("")
    : `<p class="empty-state-text">Belum ada Team Room aktif saat ini.</p>`;

  if (window.SinfoMotion) window.SinfoMotion.animateCards(grid, ".motion-card", true);
  bindElongatedRoomCardEvents(grid, renderRooms);
}

function renderSmartMatch() {
  const grid = document.getElementById("match-grid");
  grid.innerHTML = SMART_MATCH_CANDIDATES.map((cand) => {
    const connected = state.connectedCandidateIds.has(cand.id);
    const friendAdded = isFriend(cand.id);
    return `
      <article class="match-card motion-card">
        <div>
          <div class="card-meta-line">
            <span class="cat-kicker ${getCategoryClass(cand.category)}">${escapeHTML(cand.category)}</span>
            <span class="match-score-text">${escapeHTML(cand.matchScore)}</span>
          </div>
          <h3 class="opp-title">${escapeHTML(cand.name)}</h3>
          <p class="opp-organizer">${escapeHTML(cand.univ)} • ${escapeHTML(cand.major)}</p>
          <p class="card-note-text">${escapeHTML(cand.goal)}</p>
          <div class="skills-wrap">
            ${cand.skills.map((s) => `<span class="skill-tag">${escapeHTML(s)}</span>`).join("")}
          </div>
        </div>
        <div class="match-card-actions">
          <button type="button" class="btn-add-friend ${friendAdded ? "is-friend" : ""}" data-friend-cand="${escapeHTML(cand.id)}">
            ${friendAdded ? "✓ Chat Teman" : "+ Add Friend"}
          </button>
          <button type="button" class="btn-primary-indigo" data-connect-cand="${escapeHTML(cand.id)}">
            ${connected ? "✓ Undangan Terkirim" : "Ajak Kolaborasi"}
          </button>
        </div>
      </article>
    `;
  }).join("");

  if (window.SinfoMotion) window.SinfoMotion.animateCards(grid, ".motion-card", true);

  grid.querySelectorAll("[data-friend-cand]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cand = SMART_MATCH_CANDIDATES.find((c) => c.id === btn.dataset.friendCand);
      if (!cand) return;
      if (isFriend(cand.id)) {
        openFriendChatModal({ friendKey: cand.id, name: cand.name, univ: cand.univ, major: cand.major, skills: cand.skills });
      } else {
        addFriendPerson({ friendKey: cand.id, name: cand.name, univ: cand.univ, major: cand.major, skills: cand.skills });
      }
    });
  });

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
  const achievements = u.achievements || [];
  const interests = u.interests || [];
  const hasPhoto = isSafeAvatarSrc(u.photoUrl);

  wrap.innerHTML = `
    <div class="profile-card motion-card">
      <div class="profile-avatar-header">
        <div class="profile-avatar-frame">
          <button type="button" id="profile-avatar-trigger" class="profile-avatar-btn profile-avatar-circle" title="Ubah Foto Profil" aria-label="Ubah Foto Profil">
            ${
              hasPhoto
                ? `<img src="${escapeHTML(u.photoUrl)}" alt="Foto ${escapeHTML(u.name)}" class="profile-avatar-img" />`
                : `<span>${escapeHTML(getInitials(u.name))}</span>`
            }
          </button>
          <button type="button" id="profile-photo-badge-trigger" class="profile-photo-badge-btn" title="Unggah Foto Profil" aria-label="Unggah Foto Profil">📷</button>
        </div>
        <div>
          <h3 class="section-title">${escapeHTML(u.name)}</h3>
          <p class="section-desc">${escapeHTML(u.email)}</p>
          <div class="profile-photo-actions">
            <button type="button" id="profile-btn-upload-photo" class="btn-inline-add">${hasPhoto ? "📷 Ganti Foto" : "+ Tambah Foto Profil"}</button>
            ${
              hasPhoto
                ? `<button type="button" id="profile-btn-remove-photo" class="profile-photo-remove-btn">Hapus Foto</button>`
                : ""
            }
          </div>
        </div>
      </div>

      <div class="benefits-section">
        <p class="benefits-label">Identitas Akademik Mahasiswa</p>
        <p class="profile-detail-line"><strong>Universitas:</strong> ${escapeHTML(u.univ)}</p>
        <p class="profile-detail-line"><strong>Jurusan &amp; Angkatan:</strong> ${escapeHTML(u.major)} • Angkatan ${escapeHTML(u.batch)}</p>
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
                        <button type="button" class="tag-remove-x" data-remove-interest="${idx}" aria-label="Hapus minat ${escapeHTML(interest)}">✕</button>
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
                          <span class="ach-medal" aria-hidden="true">★</span>
                          <div>
                            <p class="ach-title">${escapeHTML(ach.title)}</p>
                            ${ach.meta ? `<p class="ach-meta">${escapeHTML(ach.meta)}</p>` : ""}
                          </div>
                        </div>
                        <button type="button" class="ach-delete-btn" data-remove-ach="${escapeHTML(ach.id)}" aria-label="Hapus achievement">✕</button>
                      </div>
                      <div class="ach-cert-profile-box">
                        ${
                          hasCert
                            ? isImg
                              ? `<button type="button" class="ach-cert-thumb-btn" data-view-cert="${escapeHTML(ach.id)}">
                                   <img src="${escapeHTML(src)}" alt="Sertifikat ${escapeHTML(ach.title)}" class="ach-cert-thumb" loading="lazy" />
                                   <span>🔍 Lihat Sertifikat</span>
                                 </button>`
                              : `<button type="button" class="ach-cert-pill-btn" data-view-cert="${escapeHTML(ach.id)}">🎓 Lihat Sertifikat</button>`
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
        <p class="benefits-label" style="margin-bottom:0.5rem;">Keahlian &amp; Role Tim</p>
        <div class="skills-wrap">
          ${u.skills.map((s) => `<span class="skill-tag">${escapeHTML(s)}</span>`).join("")}
        </div>
      </div>

      <div class="benefits-section">
        <div class="profile-section-head">
          <p class="benefits-label" style="margin-bottom:0;">Teman &amp; Rekan Kampus (${state.friends.length})</p>
          <button type="button" class="btn-inline-add" id="profile-btn-manage-friends">+ Cari / Kelola Teman</button>
        </div>
        ${
          state.friends.length
            ? `<div class="friends-panel-list">
                ${state.friends
                  .slice(0, 4)
                  .map(
                    (f) => `
                  <div class="friend-row-card">
                    <div class="friend-row-info">
                      <span class="opener-avatar" style="margin-left:0;background:#4f46e5;">${escapeHTML(f.initials || getInitials(f.name))}</span>
                      <div>
                        <p class="friend-row-name">${escapeHTML(f.name)}</p>
                        <p class="friend-row-sub">${escapeHTML(f.univ)} • ${escapeHTML(f.major)}</p>
                      </div>
                    </div>
                    <button type="button" class="btn-friend-mini" data-profile-chat-friend="${escapeHTML(f.friendKey)}">💬 Chat</button>
                  </div>
                `
                  )
                  .join("")}
              </div>`
            : `<p class="empty-state-text">Belum ada teman ditambahkan. Tambahkan teman di tab <strong>Smart Match</strong> atau <strong>Team Rooms</strong>.</p>`
        }
      </div>

      <div style="display:flex;justify-content:flex-end;padding-top:0.85rem;border-top:1px solid var(--surface-hairline);">
        <button type="button" id="btn-logout-account" class="btn-danger-outline">Keluar Akun</button>
      </div>
    </div>
  `;

  if (window.SinfoMotion) window.SinfoMotion.animateCards(wrap, ".motion-card", true);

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

  document.getElementById("profile-btn-remove-photo")?.addEventListener("click", () => {
    if (!state.user) return;
    state.user.photoUrl = "";
    saveUserSession();
    syncNavbarAuthUI();
    renderProfile();
    showToast("Foto profil dihapus.");
  });

  document.getElementById("profile-btn-manage-friends")?.addEventListener("click", () => {
    openFriendsModal("find-friends");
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
    if (window.google && window.google.accounts && window.google.accounts.id) {
      window.google.accounts.id.disableAutoSelect();
    }
    sessionStorage.removeItem("sinfo_temp_email");
    sessionStorage.removeItem("sinfo_temp_photo");
    sessionStorage.removeItem("sinfo_temp_provider");
    state.user = null;
    state.friends = [];
    saveUserSession();
    syncNavbarAuthUI();
    showToast("Kamu telah keluar dari akun.");
    switchTab("explore", true);
  });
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
    trimmed.startsWith("data:image/") ||
    trimmed.startsWith("data:application/pdf")
  );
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
        <a href="${escapeHTML(src)}" download="${escapeHTML(ach.certName || "sertifikat.jpg")}" target="_blank" rel="noopener noreferrer" class="btn-primary-indigo" style="text-decoration:none;font-size:0.78rem;padding:0.45rem 0.9rem;">Unduh / Buka Penuh ↗</a>
      </div>
    `;
  } else if (ach.certType === "pdf" || src.startsWith("data:application/pdf")) {
    stageEl.innerHTML = `
      <iframe src="${escapeHTML(src)}" title="Sertifikat PDF"></iframe>
      <div class="cert-preview-actions">
        <a href="${escapeHTML(src)}" download="${escapeHTML(ach.certName || "sertifikat.pdf")}" class="btn-primary-indigo" style="text-decoration:none;font-size:0.78rem;padding:0.45rem 0.9rem;">Unduh PDF ↓</a>
      </div>
    `;
  } else {
    stageEl.innerHTML = `
      <div style="padding:1.5rem 1rem;text-align:center;">
        <p class="ach-title" style="margin-bottom:0.35rem;">Tautan Sertifikat Eksternal</p>
        <p class="ach-meta" style="word-break:break-all;margin-bottom:0.9rem;">${escapeHTML(src)}</p>
        <a href="${escapeHTML(src)}" target="_blank" rel="noopener noreferrer" class="btn-primary-indigo" style="text-decoration:none;font-size:0.8rem;padding:0.5rem 1rem;">Buka Sertifikat ↗</a>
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
                <span class="ach-medal" aria-hidden="true">★</span>
                <div>
                  <p class="ach-title">${escapeHTML(ach.title)}</p>
                  ${ach.meta ? `<p class="ach-meta">${escapeHTML(ach.meta)}</p>` : ""}
                  ${
                    hasCert
                      ? `<button type="button" class="ach-cert-pill-btn" style="margin-top:0.3rem;" data-modal-view-cert="${escapeHTML(ach.id)}">🎓 Lihat Sertifikat</button>`
                      : ""
                  }
                </div>
              </div>
              <button type="button" class="ach-delete-btn" data-modal-remove-ach="${escapeHTML(ach.id)}" aria-label="Hapus achievement">✕</button>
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
              <button type="button" class="tag-remove-x" data-modal-remove-int="${idx}" aria-label="Hapus minat ${escapeHTML(interest)}">✕</button>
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
    btn.textContent = isSelected ? `✓ ${val}` : `+ ${val}`;
  });
}

function openAchIntModal(defaultTab = "achievement") {
  requireAuth("Masuk dengan Google untuk menambahkan achievement dan minatmu.", () => {
    switchAchIntModalTab(defaultTab);
    renderAchIntModalLists();
    openModal("modal-add-ach-int");
  });
}

function addAchievementItem(title, meta = "", certFileObj = null, certUrlRaw = "") {
  if (!state.user || !title.trim()) return;
  if (!Array.isArray(state.user.achievements)) state.user.achievements = [];

  const entry = {
    id: `ach-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: title.trim(),
    meta: meta.trim()
  };

  if (certFileObj && isSafeCertSrc(certFileObj.data)) {
    entry.certType = certFileObj.type;
    entry.certData = certFileObj.data;
    entry.certName = certFileObj.name;
  } else if (certUrlRaw && isSafeCertSrc(certUrlRaw)) {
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
  if (state.user && Array.isArray(room.joinedEmails)) {
    return room.joinedEmails.includes(state.user.email.toLowerCase());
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
  counterEl.textContent = len < 10 ? `${len} / min. 10 karakter` : `${len} karakter — siap dikirim ✓`;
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

  if (target.type === "room" && target.room) {
    targetTitle = target.room.roomName;
    targetMeta = `Ketua: ${formatShortLeaderName(target.room.leaderName)} (${formatShortUniv(target.room.leaderUniv)}) · ${target.room.oppTitle}`;
    roles = Array.isArray(target.room.neededRoles) ? target.room.neededRoles : [];
  } else if (target.type === "opener" && target.opener && target.opp) {
    targetTitle = `Tim ${formatShortLeaderName(target.opener.name)}`;
    targetMeta = `${formatShortUniv(target.opener.univ)} · ${target.opp.title}`;
    roles = target.opener.role ? [target.opener.role] : [];
  }

  if (box) {
    box.innerHTML = `
      <p class="join-target-title">${escapeHTML(targetTitle)}</p>
      <p class="join-target-meta">${escapeHTML(targetMeta)}</p>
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
    try {
      const res = await fetch(`/api/rooms/${encodeURIComponent(roomId)}/join`, {
        method: "POST",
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
      if (data.room) {
        const idx = state.rooms.findIndex((r) => r.id === data.room.id);
        if (idx >= 0) state.rooms[idx] = data.room;
      }
      if (Array.isArray(data.messages)) {
        state.roomMessages[roomId] = data.messages;
      }
    } catch (_err) {}

    state.joinedRoomIds.add(roomId);
    const roomName = pendingJoinTarget.room.roomName;
    const doneCb = pendingJoinTarget.onDone;
    pendingJoinTarget = null;
    closeModal("modal-join-letter");
    showToast(`Letter & Request to Join berhasil dikirim ke ${roomName}!`);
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: state.user.email,
          senderName: state.user.name,
          senderUniv: state.user.univ,
          friendKey,
          text: requestText
        })
      });
      if (res.ok) {
        const data = await res.json();
        const threadKey = getDmThreadKey(state.user.email, friendKey);
        if (!Array.isArray(state.dmMessages[threadKey])) state.dmMessages[threadKey] = [];
        if (data.message && !state.dmMessages[threadKey].some((m) => m.id === data.message.id)) {
          state.dmMessages[threadKey].push(data.message);
        }
      }
    } catch (_err) {}

    pendingJoinTarget = null;
    closeModal("modal-join-letter");
    showToast(`Cover letter & Request to Join terkirim ke ${opener.name}!`);
    if (typeof onDone === "function") onDone();
  }
}

function sendJoinRoomRequest(roomId, onDone) {
  requireAuth("Masuk dengan Google untuk mengirim Request to Join ke Team Room.", () => {
    const room = state.rooms.find((r) => r.id === roomId);
    if (!room) return;
    if (isRoomJoinedByUser(room)) {
      showToast("Kamu sudah bergabung / mengirim Request to Join ke room ini.");
      if (typeof onDone === "function") onDone();
      return;
    }
    openJoinLetterModal({ type: "room", room, onDone });
  });
}

function sendJoinOpenerRequest(opp, opener, onDone) {
  requireAuth("Masuk dengan Google untuk mengirim Request to Join tim.", () => {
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
  try {
    const res = await fetch(`/api/rooms/${encodeURIComponent(roomId)}/invite`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        leaderEmail: state.user.email,
        friend: {
          friendKey: getFriendKey(friend),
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
      const idx = state.rooms.findIndex((r) => r.id === data.room.id);
      if (idx >= 0) state.rooms[idx] = data.room;
    }
    if (Array.isArray(data.messages)) {
      state.roomMessages[roomId] = data.messages;
    }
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
        : `📩 ${friend.name} berhasil diundang ke "${room.roomName}"!`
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
  const invitedSet = new Set(Array.isArray(room.invitedKeys) ? room.invitedKeys : []);
  const joinedSet = new Set(Array.isArray(room.joinedEmails) ? room.joinedEmails : []);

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
                const isInvited = invitedSet.has(key) || joinedSet.has(key);
                return `
                  <div class="friend-row-card">
                    <div class="friend-row-info">
                      <span class="opener-avatar" style="margin-left:0;background:#4f46e5;">${escapeHTML(f.initials || getInitials(f.name))}</span>
                      <div>
                        <p class="friend-row-name">${escapeHTML(f.name)}</p>
                        <p class="friend-row-sub">${escapeHTML(f.univ)} • ${escapeHTML(f.major)}</p>
                      </div>
                    </div>
                    <button type="button" class="btn-request-join ${isInvited ? "requested" : ""}" data-invite-friend-key="${escapeHTML(key)}" ${isInvited ? "disabled" : ""}>
                      ${isInvited ? "✓ Diundang" : "Invite ke Tim"}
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
          .map(
            (p) => `
          <div class="friend-row-card">
            <div class="friend-row-info">
              <span class="opener-avatar" style="margin-left:0;background:#7c3aed;">${escapeHTML(p.initials)}</span>
              <div>
                <p class="friend-row-name">${escapeHTML(p.name)}</p>
                <p class="friend-row-sub">${escapeHTML(p.univ)} • ${escapeHTML(p.major)}</p>
              </div>
            </div>
            <button type="button" class="btn-friend-mini" data-invite-add-peer="${escapeHTML(p.friendKey)}">+ Add Friend</button>
          </div>
        `
          )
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
      if (p) addFriendPerson(p);
    });
  });
}

function openInviteFriendsModal(roomId) {
  const room = state.rooms.find((r) => r.id === roomId);
  if (!room) return;
  requireAuth("Masuk dengan Google untuk mengundang teman ke Team Room.", () => {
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
      sub: `${r.roomName} · ${r.leaderUniv}`,
      tag: `Slot ${r.slotsFilled}/${r.slotsTotal}`,
      initials: getInitials(r.leaderName),
      color: "#4f46e5"
    })),
    ...extraOpeners.map((op) => ({
      name: op.name,
      sub: `${op.univ} · ${op.role}`,
      tag: "Buka Room",
      initials: op.initials || getInitials(op.name),
      color: op.color || "#6366f1"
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
                    <span class="room-popout-avatar" style="background:${escapeHTML(item.color)}">${escapeHTML(item.initials)}</span>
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
      <span>→</span>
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
      const added = isFriend({ email: op.email, name: op.name });
      const shortName = formatShortLeaderName(op.name);
      const shortUniv = formatShortUniv(op.univ);
      const opPhoto = resolveLeaderPhoto(op.email, op.photoUrl);

      return `
        <article class="room-elongated-card room-elongated-opener">
          <div class="room-elongated-main">
            <div class="room-elongated-avatar-col" title="${escapeHTML(op.name)} (${escapeHTML(op.univ)})">
              ${renderLeaderAvatarHTML(op.name, opPhoto, op.color || "#6366f1")}
            </div>

            <div class="room-elongated-info">
              <div class="room-elongated-top">
                <div class="room-elongated-title-wrap">
                  <h3 class="room-elongated-name">Tim ${escapeHTML(shortName)}</h3>
                  <span class="room-elongated-leader-inline" title="${escapeHTML(op.name)} • ${escapeHTML(op.univ)}">
                    Ketua: <strong>${escapeHTML(shortName)}</strong> · ${escapeHTML(shortUniv)}
                  </span>
                </div>
                <div class="room-elongated-badges">
                  <span class="opp-detail-slot-pill">Mencari Tim</span>
                </div>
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
                  <button type="button" class="btn-friend-mini ${added ? "is-friend" : ""}" data-detail-friend-opener="${idx}">
                    ${added ? "✓ Chat Teman" : "+ Add Friend"}
                  </button>
                  <button type="button" class="btn-request-join ${requested ? "requested" : ""}" data-detail-request-opener="${idx}">
                    ${requested ? "✓ Sudah Request" : "Request to Join"}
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
    requireAuth("Masuk dengan Google untuk membuka Team Room baru.", () => {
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
        friendKey: op.email || op.name,
        name: op.name,
        univ: op.univ,
        major: op.role,
        skills: [op.role]
      };
      if (isFriend(person)) {
        openFriendChatModal(person);
      } else {
        addFriendPerson(person).then(() => {
          if (state.user) refreshOppRoomsSectionOnly(opp);
        });
      }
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
      state.returnTab = ["explore", "rooms", "match", "save"].includes(state.activeTab)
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

    const isSaved = state.savedIds.has(opp.id);
    const { extraOpeners, html: roomsHTML } = buildOppRoomsHTML(opp);
    const otherOpps = state.opportunities.filter((o) => o.id !== opp.id);

    const otherCardsHTML = otherOpps
      .map((other) => {
        const { activeRooms: oRooms, extraOpeners: oOpeners } = getRoomEntriesForOpp(other);
        const openersCount = oRooms.length + oOpeners.length;
        const previewBenefits = (other.benefits || []).slice(0, 2);
        return `
          <article class="opp-other-card" data-other-opp-id="${escapeHTML(other.id)}" tabindex="0" role="button" aria-label="Buka info ${escapeHTML(other.title)}">
            <div class="opp-other-card-top">
              <span class="cat-kicker ${getCategoryClass(other.category)}">${escapeHTML(other.category)}</span>
              <span class="opp-other-hover-badge">Sedang Disorot ✦</span>
            </div>
            <h4 class="opp-other-card-title">${escapeHTML(other.title)}</h4>
            <p class="opp-other-card-org">${escapeHTML(other.organizer)} · ${escapeHTML(other.format)}</p>
            <ul class="opp-other-card-benefits">
              ${previewBenefits.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}
            </ul>
            <div class="opp-other-card-foot">
              <span class="opp-other-card-rooms">👥 ${openersCount} Room Terbuka</span>
              <span class="opp-other-card-cta">Lihat Info →</span>
            </div>
          </article>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="opp-detail-page-topbar">
        <button type="button" id="opp-page-back-btn" class="btn-opp-back">
          <span aria-hidden="true">←</span>
          <span>Back ke Beranda</span>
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
            <span class="deadline-caption">Sisa Waktu Daftar</span>
            <span class="deadline-timer" data-deadline="${opp.deadline}">${formatCountdown(opp.deadline)}</span>
          </div>
        </div>

        <h1 class="opp-detail-page-title" data-tab-heading>${escapeHTML(opp.title)}</h1>
        <p class="opp-detail-organizer">Penyelenggara: <strong>${escapeHTML(opp.organizer)}</strong></p>

        <div class="benefits-section">
          <p class="benefits-label">Apa yang didapat</p>
          <ul class="benefits-list">
            ${(opp.benefits || []).map((b) => `<li>${escapeHTML(b)}</li>`).join("")}
          </ul>
        </div>

        <div class="opp-detail-actions">
          <button type="button" class="btn-save-card ${isSaved ? "saved" : ""}" id="detail-btn-save">
            ${isSaved ? "★ Tersimpan" : "☆ Save Info Ini"}
          </button>
          <button type="button" class="btn-primary-indigo" id="detail-btn-create-room">+ Buka Room Baru</button>
        </div>
      </article>

      <section class="opp-detail-rooms-section opp-detail-rooms-panel" id="opp-detail-rooms-section">
        ${roomsHTML}
      </section>

      ${
        otherOpps.length
          ? `
        <section id="opp-other-pinned-section" class="opp-other-pinned-section" aria-label="Lomba-Lomba Lainnya">
          <div class="opp-other-pinned-stage">
            <div class="opp-other-head">
              <div>
                <span class="opp-other-kicker">Lanjutkan Eksplorasi</span>
                <h3 class="opp-other-heading">Info Lomba &amp; Kegiatan Lainnya</h3>
                <p class="opp-other-sub">Section terkunci saat kamu scroll — terus gulir ke bawah atau klik panah untuk menggeser kartu secara horizontal.</p>
              </div>
              <div class="opp-other-controls-cluster">
                <div class="opp-other-nav-btns">
                  <button type="button" id="opp-other-prev-btn" class="opp-other-arrow-btn" aria-label="Kartu sebelumnya">←</button>
                  <button type="button" id="opp-other-next-btn" class="opp-other-arrow-btn" aria-label="Kartu berikutnya">→</button>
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
              <span class="opp-other-scroll-hint">Scroll ke bawah untuk menggeser →</span>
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
      requireAuth("Masuk dengan Google untuk menyimpan informasi kegiatan ke daftar Save.", () => {
        if (state.savedIds.has(opp.id)) {
          state.savedIds.delete(opp.id);
          btn.classList.remove("saved");
          btn.textContent = "☆ Save Info Ini";
          showToast("Dihapus dari daftar Save.");
        } else {
          state.savedIds.add(opp.id);
          btn.classList.add("saved");
          btn.textContent = "★ Tersimpan";
          showToast("Berhasil disimpan ke daftar Save!");
        }
        syncUserToServer();
        syncNavbarAuthUI();
      });
    });

    document.getElementById("detail-btn-create-room")?.addEventListener("click", () => {
      requireAuth("Masuk dengan Google untuk membuka Team Room baru.", () => {
        openCreateRoomModal(opp);
      });
    });

    bindOppRoomsSectionEvents(opp, extraOpeners);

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
  const loaderMode = opts.scrollToRooms ? "rooms" : "explore";
  const loaderLabel = opts.scrollToRooms
    ? "Mengibarkan bendera... Membuka Daftar Room"
    : "Nyam nyam... Membuka Detail Kegiatan";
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

function openCreateRoomModal(opp) {
  const body = document.getElementById("room-modal-body");
  body.innerHTML = `
    <h3 class="modal-title">Buka Team Room Baru</h3>
    <p class="modal-subtitle">Kegiatan: <strong>${escapeHTML(opp.title)}</strong></p>
    <form id="form-create-room" class="modal-form">
      <label class="form-label">
        <span>Nama Tim / Room</span>
        <input type="text" id="new-room-name" required placeholder="Contoh: Tim Nusantara Innovators" />
      </label>
      <label class="form-label">
        <span>Role-Role yang Dibutuhkan (pisahkan koma)</span>
        <input type="text" id="new-room-roles" required value="UI/UX Designer, Backend Developer" />
      </label>
      <label class="form-label">
        <span>Bio / Deskripsi Singkat Tim</span>
        <textarea id="new-room-note" rows="3" required>Mencari rekan tim yang berkomitmen hingga tahap final dan siap sprint bareng!</textarea>
      </label>
      <label class="pill-check room-chat-toggle-check">
        <input type="checkbox" id="new-room-chat-open" />
        <span>🔓 Langsung buka Group Room Chat agar anggota bisa mengirim pesan sekarang</span>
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
    const roomName = document.getElementById("new-room-name").value.trim();
    const roles = document
      .getElementById("new-room-roles")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const note = document.getElementById("new-room-note").value.trim();
    const chatOpen = Boolean(document.getElementById("new-room-chat-open")?.checked);

    let createdRoomId = null;

    try {
      const res = await fetch("/api/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          oppId: opp.id,
          roomName,
          neededRoles: roles,
          note,
          bio: note,
          chatOpen,
          leader: {
            name: state.user.name,
            univ: state.user.univ,
            email: state.user.email,
            photoUrl: state.user.photoUrl || "",
            role: state.user.skills[0] || "Team Leader"
          }
        })
      });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      if (data.room) {
        createdRoomId = data.room.id;
        if (!state.rooms.some((r) => r.id === data.room.id)) {
          state.rooms.unshift(data.room);
        }
      }
      if (data.opportunity) {
        const idx = state.opportunities.findIndex((o) => o.id === data.opportunity.id);
        if (idx >= 0) state.opportunities[idx] = data.opportunity;
      }
      if (data.room && Array.isArray(data.messages)) {
        state.roomMessages[data.room.id] = data.messages;
      }
    } catch (_err) {
      const fallbackId = "room-" + Date.now();
      createdRoomId = fallbackId;
      const fallbackRoom = {
        id: fallbackId,
        oppId: opp.id,
        oppTitle: opp.title,
        category: opp.category,
        roomName,
        leaderName: state.user.name,
        leaderUniv: state.user.univ,
        leaderEmail: state.user.email,
        leaderPhotoUrl: state.user.photoUrl || "",
        neededRoles: roles,
        slotsFilled: 1,
        slotsTotal: roles.length + 1,
        note,
        bio: note,
        chatOpen,
        joinedEmails: [state.user.email.toLowerCase()],
        joinRequests: [],
        invitedKeys: [],
        invitedList: []
      };
      state.rooms.unshift(fallbackRoom);
      opp.roomOpeners.unshift({
        name: state.user.name,
        univ: state.user.univ,
        role: state.user.skills[0] || "Team Leader",
        initials: getInitials(state.user.name),
        color: "#4f46e5",
        email: state.user.email
      });
    }

    closeModal("modal-room-detail");
    showToast("Team Room & Group Room Chat berhasil dibuat!");
    renderOpportunities();
    renderRooms();
    if (state.activeTab === "opp-detail" && state.selectedOppId === opp.id) {
      refreshOppRoomsSectionOnly(opp);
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
          .map(
            (f) => `
          <div class="friend-row-card">
            <div class="friend-row-info">
              <span class="opener-avatar" style="margin-left:0;background:#4f46e5;">${escapeHTML(f.initials || getInitials(f.name))}</span>
              <div>
                <p class="friend-row-name">${escapeHTML(f.name)}</p>
                <p class="friend-row-sub">${escapeHTML(f.univ)} • ${escapeHTML(f.major)}</p>
              </div>
            </div>
            <div class="friend-row-actions">
              <button type="button" class="btn-friend-mini" data-modal-chat-friend="${escapeHTML(f.friendKey)}">💬 Chat</button>
              <button type="button" class="ach-delete-btn" data-modal-remove-friend="${escapeHTML(f.friendKey)}" aria-label="Hapus teman">✕</button>
            </div>
          </div>
        `
          )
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
    const peers = getDiscoverablePeers().filter(
      (p) =>
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.univ.toLowerCase().includes(query) ||
        p.major.toLowerCase().includes(query) ||
        (p.skills || []).some((s) => s.toLowerCase().includes(query))
    );

    findList.innerHTML = peers.length
      ? peers
          .map((p) => {
            const added = isFriend(p.friendKey);
            return `
              <div class="friend-row-card">
                <div class="friend-row-info">
                  <span class="opener-avatar" style="margin-left:0;background:#7c3aed;">${escapeHTML(p.initials)}</span>
                  <div>
                    <p class="friend-row-name">${escapeHTML(p.name)}</p>
                    <p class="friend-row-sub">${escapeHTML(p.univ)} • ${escapeHTML(p.major)}</p>
                  </div>
                </div>
                <button type="button" class="btn-friend-mini ${added ? "is-friend" : ""}" data-modal-add-peer="${escapeHTML(p.friendKey)}">
                  ${added ? "✓ Chat" : "+ Add Friend"}
                </button>
              </div>
            `;
          })
          .join("")
      : `<p class="empty-state-text">Tidak ditemukan rekan mahasiswa yang sesuai.</p>`;

    findList.querySelectorAll("[data-modal-add-peer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const peer = peers.find((p) => p.friendKey === btn.dataset.modalAddPeer);
        if (!peer) return;
        if (isFriend(peer.friendKey)) {
          closeModal("modal-friends");
          openFriendChatModal(peer);
        } else {
          addFriendPerson(peer);
        }
      });
    });
  }
}

function openFriendsModal(defaultTab = "my-friends") {
  requireAuth("Masuk dengan Google untuk melihat daftar teman dan menambahkan rekan kampus.", () => {
    switchFriendsModalTab(defaultTab);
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
    const res = await fetch(`/api/bootstrap${emailParam}`);
    if (!res.ok) return;
    const data = await res.json();

    if (Array.isArray(data.opportunities) && data.opportunities.length) {
      state.opportunities = data.opportunities;
    }
    if (Array.isArray(data.rooms) && data.rooms.length) {
      state.rooms = data.rooms;
    }
    if (data.roomMessages && typeof data.roomMessages === "object") {
      state.roomMessages = data.roomMessages;
    }
    if (Array.isArray(data.friends)) {
      state.friends = data.friends;
    }
    if (data.savedProfile && Array.isArray(data.savedProfile.savedIds)) {
      state.savedIds = new Set(data.savedProfile.savedIds);
    }

    syncNavbarAuthUI();
    if (state.activeTab === "explore") renderOpportunities();
    if (state.activeTab === "rooms") renderRooms();
    if (state.activeTab === "match") renderSmartMatch();
    if (state.activeTab === "save") renderSaved();
    if (state.activeTab === "profile") renderProfile();
  } catch (_err) {
    // Fallback gracefully to local seed
  }
}



let wsReconnectTimer = null;
let wsEverConnected = false;
let wsUnsupported = false;

function connectRealtimeSocket() {
  if (!ENABLE_BACKEND_SYNC || wsUnsupported) return;
  if (wsUnsupported) return;
  if (wsReconnectTimer) {
    clearTimeout(wsReconnectTimer);
    wsReconnectTimer = null;
  }

  try {
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    const ws = new WebSocket(`${proto}//${window.location.host}/ws`);

    ws.addEventListener("open", () => {
      wsEverConnected = true;
    });

    ws.addEventListener("message", (evt) => {
      try {
        const frame = JSON.parse(evt.data);
        const { type, payload } = frame || {};

        if (type === "opportunity:created" && payload) {
          if (!state.opportunities.some((o) => o.id === payload.id)) {
            state.opportunities.unshift(payload);
            if (state.activeTab === "explore") renderOpportunities();
          }
        } else if (type === "room:created" && payload?.room) {
          if (!state.rooms.some((r) => r.id === payload.room.id)) {
            state.rooms.unshift(payload.room);
          }
          if (payload.opportunity) {
            const idx = state.opportunities.findIndex((o) => o.id === payload.opportunity.id);
            if (idx >= 0) state.opportunities[idx] = payload.opportunity;
          }
          if (Array.isArray(payload.messages)) {
            state.roomMessages[payload.room.id] = payload.messages;
          }
          if (state.activeTab === "explore") renderOpportunities();
          if (state.activeTab === "rooms") renderRooms();
          if (state.activeTab === "opp-detail" && payload.room.oppId === state.selectedOppId) {
            const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
            if (opp) refreshOppRoomsSectionOnly(opp);
          }
        } else if (type === "room:updated" && payload?.room) {
          const idx = state.rooms.findIndex((r) => r.id === payload.room.id);
          if (idx >= 0) state.rooms[idx] = payload.room;
          if (Array.isArray(payload.messages)) {
            state.roomMessages[payload.room.id] = payload.messages;
          }
          if (state.activeTab === "rooms") renderRooms();
          if (state.activeTab === "opp-detail" && payload.room.oppId === state.selectedOppId) {
            const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
            if (opp) refreshOppRoomsSectionOnly(opp);
          }
          if (state.activeChat?.type === "room" && state.activeChat.targetId === payload.room.id) {
            syncRoomChatLockUI(payload.room);
            renderActiveChatMessages();
          }
          const inviteModal = document.getElementById("modal-invite-friends");
          if (inviteModal && !inviteModal.classList.contains("hidden") && activeInviteRoomId === payload.room.id) {
            renderInviteFriendsList();
          }
        } else if (type === "room:message" && payload?.roomId) {
          if (!Array.isArray(state.roomMessages[payload.roomId])) {
            state.roomMessages[payload.roomId] = [];
          }
          if (!state.roomMessages[payload.roomId].some((m) => m.id === payload.id)) {
            state.roomMessages[payload.roomId].push(payload);
            if (state.activeTab === "rooms") renderRooms();
            if (state.activeTab === "opp-detail" && state.selectedOppId) {
              const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
              if (opp) refreshOppRoomsSectionOnly(opp);
            }
            if (state.activeChat?.type === "room" && state.activeChat.targetId === payload.roomId) {
              renderActiveChatMessages();
            }
          }
        } else if (type === "dm:message" && payload?.threadKey) {
          if (!Array.isArray(state.dmMessages[payload.threadKey])) {
            state.dmMessages[payload.threadKey] = [];
          }
          if (!state.dmMessages[payload.threadKey].some((m) => m.id === payload.id)) {
            state.dmMessages[payload.threadKey].push(payload);
            if (state.activeChat?.type === "dm" && state.user) {
              const currentThread = getDmThreadKey(state.user.email, state.activeChat.targetId);
              if (currentThread === payload.threadKey) {
                renderActiveChatMessages();
              }
            }
          }
        }
      } catch (_err) {}
    });

    ws.addEventListener("error", () => {
      if (!wsEverConnected) {
        wsUnsupported = true;
      }
    });

    ws.addEventListener("close", () => {
      if (wsUnsupported || !wsEverConnected) return;
      wsReconnectTimer = setTimeout(connectRealtimeSocket, 4000);
    });
  } catch (_err) {
    wsUnsupported = true;
  }
}

// =====================================================================
// 9. EVENT LISTENERS INITIALIZATION
// =====================================================================
document.addEventListener("DOMContentLoaded", () => {
  initPixelStars();
  syncNavbarAuthUI();
  initGoogleAuth();
  hydrateSessionFromDjango();
  bootstrapFromServer();
  loadOpportunitiesFromApi();
  connectRealtimeSocket();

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
        requireAuth("Masuk dengan Google untuk melihat daftar kegiatan yang kamu simpan.", () => {
          triggerPandaTransition("save", "Menjaga tenggat... Membuka Daftar Save", () => {
            enterDashboard("Semua", "save");
          });
        });
        return;
      }
      const labels = {
        explore: "Nyam nyam... Membuka Explore",
        rooms: "Mengibarkan bendera... Menyiapkan Team Rooms",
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

  // Hero "Masuk dengan Google" button
  document.getElementById("hero-google-btn").addEventListener("click", () => {
    state.pendingPostLoginAction = () => {
      triggerPandaTransition("explore", "Nyam nyam... Menyiapkan Beranda SI INFO", () => {
        enterDashboard("Semua", "explore");
      });
    };
    openModal("modal-google-login");
  });

  // Dashboard Brand -> Back to Hero
  document.getElementById("dash-brand-btn").addEventListener("click", () => {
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
        if (window.SinfoMotion) {
          window.SinfoMotion.scrollToTopImmediate();
          window.SinfoMotion.refreshScrollTrigger();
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

  // Profile Photo Upload Handler
  document.getElementById("profile-photo-file-input")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file || !state.user) return;
    try {
      const dataUrl = await compressAvatarFile(file);
      state.user.photoUrl = dataUrl;
      saveUserSession();
      syncNavbarAuthUI();
      if (state.activeTab === "profile") renderProfile();
      showToast("Foto profil berhasil diperbarui!");
    } catch (err) {
      showToast(err.message || "Gagal mengunggah foto profil.");
    } finally {
      e.target.value = "";
    }
  });

  // Hero Avatar Button -> Jump to Profile View
  document.getElementById("hero-profile-btn").addEventListener("click", () => {
    if (!state.user) return;
    triggerPandaTransition("profile", "Nyam nyam... Memuat Profil Mahasiswa", () => {
      enterDashboard("Semua", "profile");
    });
  });

  // Friends Modal Button & Tabs (desktop + mobile drawer)
  document.getElementById("dash-btn-friends")?.addEventListener("click", () => {
    openFriendsModal("my-friends");
  });
  document.getElementById("dash-mobile-friends-btn")?.addEventListener("click", () => {
    closeMobileDrawers();
    openFriendsModal("my-friends");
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
  document.getElementById("find-friends-search")?.addEventListener("input", () => {
    renderFriendsModalContent();
  });
  document.getElementById("invite-friends-search")?.addEventListener("input", () => {
    renderInviteFriendsList();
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

  // Team Room & Direct Chat Composer Form
  document.getElementById("form-send-chat")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state.activeChat || !state.user) return;
    const inputEl = document.getElementById("chat-message-input");
    const text = inputEl?.value.trim();
    if (!text) return;

    if (state.activeChat.type === "room") {
      const roomId = state.activeChat.targetId;
      const room = state.rooms.find((r) => r.id === roomId);
      if (room && !room.chatOpen) {
        syncRoomChatLockUI(room);
        showToast("🔒 Fitur chat masih dikunci oleh Ketua Tim.");
        return;
      }
      inputEl.value = "";
      try {
        const res = await fetch(`/api/rooms/${encodeURIComponent(roomId)}/messages`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            senderName: state.user.name,
            senderEmail: state.user.email,
            senderUniv: state.user.univ,
            text
          })
        });
        if (res.status === 403) {
          const errData = await res.json().catch(() => ({}));
          if (room) room.chatOpen = false;
          syncRoomChatLockUI(room);
          showToast(errData.error || "🔒 Fitur chat dikunci oleh Ketua Tim.");
          return;
        }
        if (res.ok) {
          const data = await res.json();
          if (!Array.isArray(state.roomMessages[roomId])) state.roomMessages[roomId] = [];
          if (data.message && !state.roomMessages[roomId].some((m) => m.id === data.message.id)) {
            state.roomMessages[roomId].push(data.message);
          }
          renderActiveChatMessages();
          if (state.activeTab === "rooms") renderRooms();
          if (state.activeTab === "opp-detail" && state.selectedOppId) {
            const opp = state.opportunities.find((o) => o.id === state.selectedOppId);
            if (opp) refreshOppRoomsSectionOnly(opp);
          }
        }
      } catch (_err) {
        showToast("Gagal mengirim pesan room.");
      }
    } else if (state.activeChat.type === "dm") {
      inputEl.value = "";
      const friendKey = state.activeChat.targetId;
      const threadKey = getDmThreadKey(state.user.email, friendKey);
      try {
        const res = await fetch("/api/friends/dm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userEmail: state.user.email,
            senderName: state.user.name,
            senderUniv: state.user.univ,
            friendKey,
            text
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (!Array.isArray(state.dmMessages[threadKey])) state.dmMessages[threadKey] = [];
          if (data.message && !state.dmMessages[threadKey].some((m) => m.id === data.message.id)) {
            state.dmMessages[threadKey].push(data.message);
          }
          renderActiveChatMessages();
        }
      } catch (_err) {
        showToast("Gagal mengirim pesan teman.");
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
      const certObj = await compressCertFile(file);
      const target = (state.user.achievements || []).find((a) => a.id === pendingAttachAchId);
      if (target && certObj && isSafeCertSrc(certObj.data)) {
        target.certType = certObj.type;
        target.certData = certObj.data;
        target.certName = certObj.name;
        saveUserSession();
        renderAchIntModalLists();
        if (state.activeTab === "profile") renderProfile();
        showToast("Sertifikat berhasil ditambahkan ke profilmu!");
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
      resetPostFormMode();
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

  // Google Login Form Submit (Email & Password -> Restore saved profile or Onboarding)
  document.getElementById("form-google-login").addEventListener("submit", async (e) => {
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
    sessionStorage.setItem("sinfo_temp_email", email);
    sessionStorage.removeItem("sinfo_temp_photo");
    sessionStorage.setItem("sinfo_temp_provider", "demo");

    try {
      const res = await fetch(`/api/bootstrap?email=${encodeURIComponent(email)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.savedProfile && data.savedProfile.name) {
          state.user = normalizeUserSession(data.savedProfile);
          if (Array.isArray(data.friends)) state.friends = data.friends;
          if (Array.isArray(data.savedProfile.savedIds)) state.savedIds = new Set(data.savedProfile.savedIds);
          saveUserSession();
          closeModal("modal-google-login");
          syncNavbarAuthUI();
          showToast(`Selamat datang kembali, ${state.user.name}!`);
          const nextAction = state.pendingPostLoginAction;
          state.pendingPostLoginAction = null;
          if (typeof nextAction === "function") nextAction();
          else renderOpportunities();
          return;
        }
      }
    } catch (_err) {}

    const derivedName = email
      .split("@")[0]
      .replace(/[._-]+/g, " ")
      .replace(/ \w/g, (c) => c.toUpperCase());

    document.getElementById("ob-name").value = derivedName;
    closeModal("modal-google-login");
    openModal("modal-onboarding");
  });

  // Onboarding Form Submit
  document.getElementById("form-onboarding").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = sessionStorage.getItem("sinfo_temp_email") || "mahasiswa@gmail.com";
    const tempPhoto = sessionStorage.getItem("sinfo_temp_photo") || "";
    const tempProvider = sessionStorage.getItem("sinfo_temp_provider") || "demo";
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
    const rawAchievements = (document.getElementById("ob-achievements")?.value || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    state.user = {
      email,
      name,
      univ,
      major,
      batch,
      photoUrl: tempPhoto,
      authProvider: tempProvider,
      verified: tempProvider === "google",
      interests: interests.length ? interests : ["Lomba & Kompetisi"],
      skills: skills.length ? skills : ["Kolaborasi Tim"],
      achievements: rawAchievements.map((title, idx) => ({
        id: `ach-${Date.now()}-${idx}`,
        title,
        meta: univ
      }))
    };

    sessionStorage.removeItem("sinfo_temp_photo");
    sessionStorage.removeItem("sinfo_temp_provider");
    await saveUserSession();
    await bootstrapFromServer();
    await loadOpportunitiesFromApi();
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
    const days = Number(document.getElementById("post-days").value) || 7;
    const format = document.getElementById("post-format").value.trim();
    const benefits = document
      .getElementById("post-benefits")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);

          if (editingOppId) {
      const target = state.opportunities.find((o) => o.id === editingOppId);
      if (!target || !canManageOpp(target)) {
        showToast("Kamu tidak berhak mengubah info ini.");
        return;
      }
      try {
        const res = await fetch(`/api/opportunities/${target.apiId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json", "X-User-Email": state.user.email },
          body: JSON.stringify({
            title,
            category,
            organizer,
            format,
            benefits,
            deadline: new Date(Date.now() + days * DAY_MS).toISOString()
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          showToast(data.error || "Gagal menyimpan perubahan.");
          return;
        }
        const idx = state.opportunities.findIndex((o) => o.id === target.id);
        if (idx >= 0) state.opportunities[idx] = fromApiOpportunity(data);
      } catch (_err) {
        showToast("Gagal terhubung ke server.");
        return;
      }
      resetPostFormMode();
      closeModal("modal-post-info");
      showToast("Perubahan berhasil disimpan!");
      renderOpportunities();
      return;
    }

    try {
      const res = await fetch("/api/opportunities", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(state.user ? { "X-User-Email": state.user.email } : {})
        },
        body: JSON.stringify({
          title,
          category,
          organizer,
          format,
          benefits,
          deadline: new Date(Date.now() + days * DAY_MS).toISOString()
        })
      });
      if (!res.ok) throw new Error("Failed");
      const opp = fromApiOpportunity(await res.json());
      if (!state.opportunities.some((o) => o.id === opp.id)) {
        state.opportunities.unshift(opp);
      }
    }

    catch (_err) {
      state.opportunities.unshift({
        id: "opp-" + Date.now(),
        title,
        category,
        organizer,
        format,
        deadline: Date.now() + days * DAY_MS,
        benefits,
        roomOpeners: state.user
          ? [
              {
                name: state.user.name,
                univ: state.user.univ,
                role: "Inisiator Info",
                initials: getInitials(state.user.name),
                color: "#4f46e5",
                email: state.user.email
              }
            ]
          : []
      });
    }

    e.target.reset();
    closeModal("modal-post-info");
    showToast("Informasi kegiatan berhasil dipublikasikan & tersimpan permanen!");
    switchTab("explore", true);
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
});
