// Untuk pengendali ClaudeHolic Page
const CH_USER_SESSION_KEY = "sinfo_user_session";

function escapeHtmlSafe(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getChUserSession() {
  try {
    const raw = localStorage.getItem(CH_USER_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.email || !parsed.name) return null;
    if (!Array.isArray(parsed.interests)) parsed.interests = [];
    if (!Array.isArray(parsed.achievements)) parsed.achievements = [];
    return parsed;
  } catch (_err) {
    return null;
  }
}

function saveChUserSession(userObj) {
  try {
    if (userObj) {
      localStorage.setItem(CH_USER_SESSION_KEY, JSON.stringify(userObj));
      fetch("/api/user/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user: userObj })
      }).catch(() => {});
    }
  } catch (_err) {
    // Ignore storage errors
  }
}

function syncChAuthUI() {
  const btn = document.getElementById("ch-btn-add-ach");
  if (!btn) return;
  const user = getChUserSession();
  btn.classList.toggle("hidden", !user);
}

function initClaudeHolicStars() {
  const container = document.getElementById("starfield-layer");
  if (!container) return;
  const starCount = 64;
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

function showCreatorToast(message) {
  const toast = document.getElementById("claudeholic-toast");
  const msgEl = document.getElementById("claudeholic-toast-msg");
  if (!toast || !msgEl) return;
  msgEl.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(window.__creatorToastTimer);
  window.__creatorToastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3200);
}

function renderCreatorsGrid() {
  const grid = document.getElementById("claudeholic-creators-grid");
  const creatorsList = window.CLAUDEHOLIC_CREATORS || (typeof CLAUDEHOLIC_CREATORS !== "undefined" ? CLAUDEHOLIC_CREATORS : []);
  if (!grid || !creatorsList.length) return;

  grid.innerHTML = creatorsList
    .map(
      (creator) => `
      <article class="creator-card motion-card rounded-3xl bg-white/90 dark:bg-[#0e1536]/85 backdrop-blur-xl border border-indigo-200/70 dark:border-indigo-200/15 p-5 sm:p-6 flex flex-col items-center justify-between text-center shadow-[0_14px_34px_rgba(79,70,229,0.09)] dark:shadow-[0_18px_42px_rgba(4,7,26,0.38)]">
        <div class="w-full">
          <div class="w-full aspect-[4/4.2] rounded-2xl p-0.5 bg-gradient-to-br from-indigo-400/70 via-purple-400/60 to-pink-400/60 mb-5 overflow-hidden shadow-lg bg-slate-100 dark:bg-slate-900">
            <img
              src="${escapeHtmlSafe(creator.photo)}"
              referrerpolicy="no-referrer"
              onerror="this.onerror=null;this.src='${escapeHtmlSafe(creator.fallback)}';"
              alt="Foto ${escapeHtmlSafe(creator.name)}"
              loading="lazy"
              class="w-full h-full object-cover object-top rounded-[14px] bg-slate-100 dark:bg-slate-900" />
          </div>
          <h3 class="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white mb-1">
            ${escapeHtmlSafe(creator.name)}
          </h3>
          <p class="text-xs sm:text-sm font-medium text-indigo-600 dark:text-indigo-300 mb-6">
            ${escapeHtmlSafe(creator.role)}
          </p>
        </div>

        <a
          href="${escapeHtmlSafe(creator.instagramUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-indigo-50 hover:bg-gradient-to-r hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 dark:bg-white/10 text-indigo-900 dark:text-slate-100 hover:text-white text-xs sm:text-sm font-bold border border-indigo-200 dark:border-white/15 transition">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
          <span class="truncate">${escapeHtmlSafe(creator.instagram)}</span>
        </a>
      </article>
    `
    )
    .join("");
}

let chFeedbackList = [];

function formatFeedbackDate(isoStr) {
  try {
    return new Date(isoStr).toLocaleString("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch (_err) {
    return "Baru saja";
  }
}

function renderFeedbackList(animate = true) {
  const container = document.getElementById("claudeholic-feedback-list");
  if (!container) return;

  if (!chFeedbackList.length) {
    container.innerHTML = `
      <div class="md:col-span-2 rounded-2xl bg-white/80 dark:bg-[#0e1536]/75 border border-indigo-200/70 dark:border-indigo-200/15 p-6 text-center text-sm text-slate-600 dark:text-slate-400">
        Belum ada pesan komunitas. Jadilah yang pertama meninggalkan saran untuk SINFO!
      </div>
    `;
    return;
  }

  container.innerHTML = chFeedbackList
    .map(
      (item) => `
      <article class="feedback-msg-card motion-card rounded-2xl bg-white/90 dark:bg-[#0e1536]/80 backdrop-blur-xl border border-indigo-200/70 dark:border-indigo-200/15 p-5 flex flex-col justify-between gap-3 shadow-[0_12px_28px_rgba(79,70,229,0.07)] dark:shadow-[0_14px_34px_rgba(4,7,26,0.34)]">
        <p class="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">“${escapeHtmlSafe(item.message)}”</p>
        <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-900/10 dark:border-white/10 text-xs">
          <span class="font-bold text-indigo-700 dark:text-indigo-300 truncate">${escapeHtmlSafe(item.name || "Mahasiswa")}</span>
          <span class="font-mono text-[11px] text-slate-500 dark:text-slate-400 shrink-0">${escapeHtmlSafe(formatFeedbackDate(item.createdAt))}</span>
        </div>
      </article>
    `
    )
    .join("");

  if (animate && window.SinfoMotion) {
    window.SinfoMotion.animateCards(container, ".feedback-msg-card", true);
  }
}

async function loadPersistedFeedbacks() {
  try {
    const res = await fetch("/api/feedback");
    if (!res.ok) throw new Error("Failed");
    const data = await res.json();
    chFeedbackList = Array.isArray(data.feedbacks) ? data.feedbacks : [];
  } catch (_err) {
    try {
      chFeedbackList = JSON.parse(localStorage.getItem("sinfo_feedback_list") || "[]");
    } catch (_e2) {
      chFeedbackList = [];
    }
  }
  renderFeedbackList(true);
}

function connectChWebSocket() {
  try {
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    const ws = new WebSocket(`${proto}//${window.location.host}/ws`);
    ws.addEventListener("message", (evt) => {
      try {
        const frame = JSON.parse(evt.data);
        if (frame.type === "feedback:created" && frame.payload) {
          const exists = chFeedbackList.some((f) => f.id === frame.payload.id);
          if (!exists) {
            chFeedbackList.unshift(frame.payload);
            renderFeedbackList(false);
          }
        }
      } catch (_err) {
        // ignore parse errors
      }
    });
  } catch (_err) {
    // ignore ws failure
  }
}

function syncChModalScrollLock() {
  const hasOpen = ["modal-feedback", "modal-ch-ach-int", "modal-ch-cert-preview"].some((id) => {
    const el = document.getElementById(id);
    return el && !el.classList.contains("hidden");
  });
  if (window.SinfoMotion && typeof window.SinfoMotion.setSmoothScrollPaused === "function") {
    window.SinfoMotion.setSmoothScrollPaused(hasOpen);
  }
}

function openFeedbackModal() {
  const modal = document.getElementById("modal-feedback");
  const extLink = document.getElementById("external-form-link");
  const user = getChUserSession();
  const nameInput = document.getElementById("fb-name");
  if (nameInput && !nameInput.value.trim() && user) {
    nameInput.value = `${user.name} — ${user.univ || "Mahasiswa"}`;
  }
  if (extLink && typeof SINFO_CONFIG !== "undefined" && SINFO_CONFIG.saranFormUrl && !SINFO_CONFIG.saranFormUrl.includes("LINK-GOOGLE-FORM-ANDA")) {
    extLink.href = SINFO_CONFIG.saranFormUrl;
    extLink.classList.remove("hidden");
  }
  if (modal) modal.classList.remove("hidden");
  syncChModalScrollLock();
}

function closeFeedbackModal() {
  const modal = document.getElementById("modal-feedback");
  if (modal) modal.classList.add("hidden");
  syncChModalScrollLock();
}

async function submitFeedbackForm(event) {
  event.preventDefault();
  const name = document.getElementById("fb-name")?.value.trim() || "Mahasiswa";
  const message = document.getElementById("fb-message")?.value.trim();
  if (!message) return;

  try {
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message })
    });
    if (!res.ok) throw new Error("Server error");
    const data = await res.json();
    if (data.feedback && !chFeedbackList.some((f) => f.id === data.feedback.id)) {
      chFeedbackList.unshift(data.feedback);
    }
  } catch (_err) {
    const entry = { id: `fb-${Date.now()}`, name, message, createdAt: new Date().toISOString() };
    chFeedbackList.unshift(entry);
    try {
      localStorage.setItem("sinfo_feedback_list", JSON.stringify(chFeedbackList));
    } catch (_e2) {}
  }

  renderFeedbackList(false);
  event.target.reset();
  closeFeedbackModal();
  showCreatorToast(`Terima kasih ${name}, pesanmu tersimpan permanen di SINFO!`);
}

// =====================================================================
// ACHIEVEMENT & INTEREST QUICK-ADD ON CLAUDEHOLIC PAGE (LOGGED-IN USER)
// =====================================================================
function switchChAchTab(tabName) {
  document.querySelectorAll("[data-ch-ach-tab]").forEach((btn) => {
    const isActive = btn.dataset.chAchTab === tabName;
    btn.classList.toggle("bg-indigo-600", isActive);
    btn.classList.toggle("text-white", isActive);
    btn.classList.toggle("text-slate-600", !isActive);
    btn.classList.toggle("dark:text-slate-300", !isActive);
  });
  document.getElementById("ch-form-add-achievement")?.classList.toggle("hidden", tabName !== "achievement");
  document.getElementById("ch-form-add-interest")?.classList.toggle("hidden", tabName !== "interest");
}

let chPendingCert = null;

function isSafeChCertSrc(src) {
  if (!src || typeof src !== "string") return false;
  const trimmed = src.trim();
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("data:image/") ||
    trimmed.startsWith("data:application/pdf")
  );
}

function compressChCertFile(file) {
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
      return reject(new Error("Format file harus gambar (PNG/JPG/WebP) atau PDF."));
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

function openChCertPreview(ach) {
  const modal = document.getElementById("modal-ch-cert-preview");
  const titleEl = document.getElementById("ch-cert-preview-title");
  const metaEl = document.getElementById("ch-cert-preview-meta");
  const bodyEl = document.getElementById("ch-cert-preview-body");
  if (!modal || !bodyEl || !ach) return;

  if (titleEl) titleEl.textContent = ach.title || "Sertifikat Achievement";
  if (metaEl) metaEl.textContent = ach.meta || ach.certName || "";

  const src = ach.certData || ach.certUrl || "";
  if (!isSafeChCertSrc(src)) {
    bodyEl.innerHTML = `<p class="text-xs text-rose-500 p-4">Tautan sertifikat tidak valid.</p>`;
  } else if (ach.certType === "image" || src.startsWith("data:image/") || /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(src)) {
    bodyEl.innerHTML = `
      <img src="${escapeHtmlSafe(src)}" alt="Sertifikat ${escapeHtmlSafe(ach.title)}" class="max-h-[65vh] w-auto object-contain rounded-xl" />
      <div class="w-full flex items-center justify-end gap-2 pt-3 px-1">
        <a href="${escapeHtmlSafe(src)}" download="${escapeHtmlSafe(ach.certName || "sertifikat.jpg")}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">Unduh / Buka Penuh ↗</a>
      </div>
    `;
  } else if (ach.certType === "pdf" || src.startsWith("data:application/pdf")) {
    bodyEl.innerHTML = `
      <iframe src="${escapeHtmlSafe(src)}" title="Sertifikat PDF" class="w-full h-[60vh] rounded-xl border-0 bg-white"></iframe>
      <div class="w-full flex items-center justify-end gap-2 pt-3 px-1">
        <a href="${escapeHtmlSafe(src)}" download="${escapeHtmlSafe(ach.certName || "sertifikat.pdf")}" class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">Unduh PDF ↓</a>
      </div>
    `;
  } else {
    bodyEl.innerHTML = `
      <div class="py-8 px-4 text-center space-y-3">
        <p class="text-sm font-semibold text-slate-700 dark:text-slate-200">Tautan Sertifikat Eksternal</p>
        <p class="text-xs text-slate-500 dark:text-slate-400 break-all">${escapeHtmlSafe(src)}</p>
        <a href="${escapeHtmlSafe(src)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold shadow">Buka Sertifikat ↗</a>
      </div>
    `;
  }
  modal.classList.remove("hidden");
  syncChModalScrollLock();
}

function closeChCertPreview() {
  document.getElementById("modal-ch-cert-preview")?.classList.add("hidden");
  syncChModalScrollLock();
}

function renderChAchIntLists() {
  const user = getChUserSession();
  if (!user) return;
  const achievements = user.achievements || [];
  const interests = user.interests || [];

  const achCount = document.getElementById("ch-ach-count");
  const achList = document.getElementById("ch-ach-list");
  if (achCount) achCount.textContent = achievements.length;
  if (achList) {
    achList.innerHTML = achievements.length
      ? achievements
          .map(
            (ach) => {
              const hasCert = isSafeChCertSrc(ach.certData || ach.certUrl || "");
              return `
          <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-indigo-50/70 dark:bg-white/5 border border-indigo-200/60 dark:border-white/10">
            <div class="min-w-0">
              <p class="text-xs font-bold text-slate-900 dark:text-white truncate">${escapeHtmlSafe(ach.title)}</p>
              ${ach.meta ? `<p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${escapeHtmlSafe(ach.meta)}</p>` : ""}
              ${
                hasCert
                  ? `<button type="button" data-ch-view-cert="${escapeHtmlSafe(ach.id)}" class="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold hover:bg-emerald-500/25 transition">Lihat Sertifikat</button>`
                  : ""
              }
            </div>
            <button type="button" data-ch-remove-ach="${escapeHtmlSafe(ach.id)}" class="w-6 h-6 rounded-full bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-rose-500 hover:text-white text-[11px] font-bold shrink-0" aria-label="Hapus pencapaian">&times;</button>
          </div>
        `;
            }
          )
          .join("")
      : `<p class="text-xs text-slate-500 dark:text-slate-400">Belum ada pencapaian ditambahkan.</p>`;

    achList.querySelectorAll("[data-ch-view-cert]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const u = getChUserSession();
        const found = (u?.achievements || []).find((a) => a.id === btn.dataset.chViewCert);
        if (found) openChCertPreview(found);
      });
    });

    achList.querySelectorAll("[data-ch-remove-ach]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const u = getChUserSession();
        if (!u) return;
        u.achievements = (u.achievements || []).filter((a) => a.id !== btn.dataset.chRemoveAch);
        saveChUserSession(u);
        renderChAchIntLists();
        showCreatorToast("Achievement dihapus dari profil.");
      });
    });
  }

  const intCount = document.getElementById("ch-int-count");
  const intList = document.getElementById("ch-int-list");
  if (intCount) intCount.textContent = interests.length;
  if (intList) {
    intList.innerHTML = interests.length
      ? interests
          .map(
            (item, idx) => `
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-300/40 dark:border-indigo-300/25 text-indigo-800 dark:text-indigo-200 text-xs font-semibold">
            <span>${escapeHtmlSafe(item)}</span>
            <button type="button" data-ch-remove-int="${idx}" class="opacity-70 hover:opacity-100 hover:text-rose-500 font-bold" aria-label="Hapus minat">&times;</button>
          </span>
        `
          )
          .join("")
      : `<p class="text-xs text-slate-500 dark:text-slate-400">Belum ada minat ditambahkan.</p>`;

    intList.querySelectorAll("[data-ch-remove-int]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const u = getChUserSession();
        if (!u) return;
        const idx = Number(btn.dataset.chRemoveInt);
        if (idx >= 0 && idx < u.interests.length) {
          u.interests.splice(idx, 1);
          saveChUserSession(u);
          renderChAchIntLists();
          showCreatorToast("Minat dihapus dari profil.");
        }
      });
    });
  }

  const lower = new Set(interests.map((i) => i.toLowerCase()));
  document.querySelectorAll("[data-ch-pick-interest]").forEach((btn) => {
    const val = btn.dataset.chPickInterest || "";
    const isSelected = lower.has(val.toLowerCase());
    btn.textContent = isSelected ? `Dipilih · ${val}` : `+ ${val}`;
    btn.className = isSelected
      ? "px-3 py-1.5 rounded-full text-xs font-semibold border transition bg-indigo-600 text-white border-indigo-600"
      : "px-3 py-1.5 rounded-full text-xs font-semibold border transition bg-indigo-500/10 dark:bg-white/5 text-indigo-800 dark:text-indigo-200 border-indigo-300/40 dark:border-white/15 hover:bg-indigo-500/20";
  });
}

function openChAchIntModal(defaultTab = "achievement") {
  const user = getChUserSession();
  if (!user) {
    showCreatorToast("Masuk terlebih dahulu di aplikasi SI INFO untuk mengelola achievement & minat.");
    return;
  }
  switchChAchTab(defaultTab);
  renderChAchIntLists();
  document.getElementById("modal-ch-ach-int")?.classList.remove("hidden");
  syncChModalScrollLock();
}

function closeChAchIntModal() {
  document.getElementById("modal-ch-ach-int")?.classList.add("hidden");
  syncChModalScrollLock();
}

function initBambooClimber() {
  const track = document.getElementById("ch-bamboo-track");
  const pandaWrap = document.getElementById("ch-bamboo-panda-wrap");
  const bodyGroup = document.getElementById("ch-p-body-group");
  const armTop = document.getElementById("ch-p-arm-top");
  const armBot = document.getElementById("ch-p-arm-bot");
  const legTop = document.getElementById("ch-p-leg-top");
  const legBot = document.getElementById("ch-p-leg-bot");
  const headGroup = document.getElementById("ch-p-head");
  const eyesAwake = document.getElementById("ch-p-eyes-awake");
  const eyesHappy = document.getElementById("ch-p-eyes-happy");
  const bubble = document.getElementById("ch-bamboo-bubble");
  const msgEl = document.getElementById("ch-bamboo-msg");

  if (!track || !pandaWrap) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let maxTravel = 160;
  function measureTrack() {
    const trackRect = track.getBoundingClientRect();
    const pandaRect = pandaWrap.getBoundingClientRect();
    maxTravel = Math.max(40, trackRect.height - pandaRect.height - 6);
  }
  measureTrack();

  function getScrollProgress() {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    return Math.min(1, Math.max(0, y / maxScroll));
  }

  let targetProgress = getScrollProgress();
  let currentY = maxTravel * (1 - targetProgress);
  let lastScrollY = window.scrollY || 0;
  let climbPhase = 0;
  let limbEnergy = 0;
  let scrollDir = 1; // 1 = scrolling down (climbing up bamboo), -1 = scrolling up
  let lastScrollTime = 0;
  let lastMsg = "";

  function setMsg(text) {
    if (!msgEl || text === lastMsg) return;
    lastMsg = text;
    msgEl.textContent = text;
  }

  function updateStatusUI(progress, isMoving) {
    const atPeak = progress >= 0.94;
    if (eyesAwake && eyesHappy) {
      eyesAwake.classList.toggle("hidden", atPeak);
      eyesHappy.classList.toggle("hidden", !atPeak);
    }

    if (bubble) {
      bubble.style.opacity = isMoving || atPeak ? "0.86" : "0.52";
    }

    if (atPeak) {
      setMsg("Sampai di puncak!");
    } else if (isMoving) {
      if (scrollDir < 0) {
        setMsg("Turun pelan~");
      } else if (progress < 0.35) {
        setMsg("Hup! Naik bambu");
      } else if (progress < 0.72) {
        setMsg("Setengah jalan!");
      } else {
        setMsg("Dikit lagi puncak!");
      }
    } else if (progress < 0.05) {
      setMsg("Siap panjat bambu!");
    } else if (progress < 0.5) {
      setMsg("Istirahat dulu~");
    } else {
      setMsg("Semangat naik!");
    }
  }

  function applyPose(yPx, energy, phase) {
    pandaWrap.style.transform = `translate3d(0, ${yPx.toFixed(2)}px, 0)`;

    if (prefersReduced) return;

    const s = Math.sin(phase) * energy;
    const c = Math.cos(phase) * energy;

    if (armTop) {
      armTop.style.transform = `translate(${(c * 0.9).toFixed(2)}px, ${(s * 2.2).toFixed(2)}px)`;
    }
    if (armBot) {
      armBot.style.transform = `translate(${(-c * 0.9).toFixed(2)}px, ${(-s * 2.2).toFixed(2)}px)`;
    }
    if (legTop) {
      legTop.style.transform = `translate(${(-c * 0.6).toFixed(2)}px, ${(-s * 1.9).toFixed(2)}px)`;
    }
    if (legBot) {
      legBot.style.transform = `translate(${(c * 0.6).toFixed(2)}px, ${(s * 1.9).toFixed(2)}px)`;
    }
    if (headGroup) {
      headGroup.style.transform = `translate(0px, ${(Math.abs(s) * -0.7).toFixed(2)}px)`;
    }
    if (bodyGroup) {
      bodyGroup.style.transform = `rotate(${(s * 2.6).toFixed(2)}deg)`;
    }
  }

  function tick() {
    const now = performance.now();
    const sy = window.scrollY || document.documentElement.scrollTop || 0;
    const delta = sy - lastScrollY;
    lastScrollY = sy;

    if (Math.abs(delta) > 0.25) {
      scrollDir = delta > 0 ? 1 : -1;
      lastScrollTime = now;
      climbPhase += delta * 0.085;
      limbEnergy = Math.min(1, limbEnergy + Math.min(0.45, Math.abs(delta) * 0.03));
    }

    const isMoving = now - lastScrollTime < 190;
    if (!isMoving) {
      limbEnergy *= 0.86;
      if (limbEnergy < 0.015) limbEnergy = 0;
    }

    targetProgress = getScrollProgress();
    const targetY = maxTravel * (1 - targetProgress);
    currentY += (targetY - currentY) * (prefersReduced ? 1 : 0.16);

    applyPose(currentY, limbEnergy, climbPhase);
    updateStatusUI(targetProgress, isMoving);

    requestAnimationFrame(tick);
  }

  window.addEventListener("resize", () => {
    measureTrack();
    targetProgress = getScrollProgress();
    currentY = maxTravel * (1 - targetProgress);
  });

  applyPose(currentY, 0, 0);
  updateStatusUI(targetProgress, false);
  requestAnimationFrame(tick);
}

document.addEventListener("DOMContentLoaded", () => {
  initClaudeHolicStars();
  renderCreatorsGrid();
  syncChAuthUI();
  loadPersistedFeedbacks();
  connectChWebSocket();
  initBambooClimber();

  if (window.SinfoMotion) {
    window.__chLenis = window.SinfoMotion.initSmoothScroll();
    window.SinfoMotion.initWordReveals();
    window.SinfoMotion.initHeroEntrance();
    window.SinfoMotion.initSvgLines();
    window.SinfoMotion.animateCards(document.getElementById("workflow-cards-grid"), ".workflow-card", true);
    window.SinfoMotion.animateCards(document.getElementById("background-points-grid"), ".bg-point-card", true);
    window.SinfoMotion.animateCards(document.getElementById("claudeholic-creators-grid"), ".creator-card", true);
  }

  window.addEventListener("storage", (e) => {
    if (e.key === CH_USER_SESSION_KEY) {
      syncChAuthUI();
      renderChAchIntLists();
    }
  });

  document.querySelectorAll("[data-ch-ach-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchChAchTab(btn.dataset.chAchTab));
  });

  const chCertInput = document.getElementById("ch-ach-cert-file");
  const chCertChip = document.getElementById("ch-ach-cert-file-chip");
  const chCertName = document.getElementById("ch-ach-cert-file-name");
  const chCertClear = document.getElementById("ch-ach-cert-file-clear");

  if (chCertInput) {
    chCertInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        chPendingCert = await compressChCertFile(file);
        if (chCertName) chCertName.textContent = chPendingCert.name;
        chCertChip?.classList.remove("hidden");
      } catch (err) {
        chPendingCert = null;
        e.target.value = "";
        showCreatorToast(err.message || "Gagal memuat file sertifikat.");
      }
    });
  }

  chCertClear?.addEventListener("click", () => {
    chPendingCert = null;
    if (chCertInput) chCertInput.value = "";
    chCertChip?.classList.add("hidden");
  });

  document.getElementById("ch-form-add-achievement")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = getChUserSession();
    if (!u) return;
    const titleEl = document.getElementById("ch-ach-title");
    const metaEl = document.getElementById("ch-ach-meta");
    const urlEl = document.getElementById("ch-ach-cert-url");
    const title = titleEl?.value.trim();
    if (!title) return;

    const certUrlRaw = urlEl?.value.trim() || "";
    const achEntry = {
      id: `ach-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title,
      meta: metaEl?.value.trim() || ""
    };
    if (chPendingCert && isSafeChCertSrc(chPendingCert.data)) {
      achEntry.certType = chPendingCert.type;
      achEntry.certData = chPendingCert.data;
      achEntry.certName = chPendingCert.name;
    } else if (certUrlRaw && isSafeChCertSrc(certUrlRaw)) {
      achEntry.certType = /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(certUrlRaw) ? "image" : "url";
      achEntry.certUrl = certUrlRaw;
      achEntry.certName = "Tautan Sertifikat";
    }

    u.achievements.unshift(achEntry);
    saveChUserSession(u);
    if (titleEl) titleEl.value = "";
    if (metaEl) metaEl.value = "";
    if (urlEl) urlEl.value = "";
    chPendingCert = null;
    if (chCertInput) chCertInput.value = "";
    chCertChip?.classList.add("hidden");
    renderChAchIntLists();
    showCreatorToast("Achievement & sertifikat disimpan ke profil SI INFO!");
  });

  document.querySelectorAll("[data-ch-pick-interest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const u = getChUserSession();
      if (!u) return;
      const val = btn.dataset.chPickInterest || "";
      const idx = u.interests.findIndex((i) => i.toLowerCase() === val.toLowerCase());
      if (idx >= 0) {
        u.interests.splice(idx, 1);
        showCreatorToast(`Minat "${val}" dihapus.`);
      } else {
        u.interests.push(val);
        showCreatorToast(`Minat "${val}" ditambahkan!`);
      }
      saveChUserSession(u);
      renderChAchIntLists();
    });
  });

  document.getElementById("ch-form-add-interest")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = getChUserSession();
    if (!u) return;
    const input = document.getElementById("ch-int-custom");
    const raw = input?.value.trim() || "";
    if (!raw) return;
    const items = raw.split(",").map((s) => s.trim()).filter(Boolean);
    let added = 0;
    items.forEach((item) => {
      if (!u.interests.some((i) => i.toLowerCase() === item.toLowerCase())) {
        u.interests.push(item);
        added++;
      }
    });
    if (input) input.value = "";
    if (added > 0) {
      saveChUserSession(u);
      renderChAchIntLists();
      showCreatorToast(`${added} minat baru ditambahkan ke profil!`);
    } else {
      showCreatorToast("Minat tersebut sudah ada di profilmu.");
    }
  });

  const modal = document.getElementById("modal-feedback");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeFeedbackModal();
    });
  }

  const achModal = document.getElementById("modal-ch-ach-int");
  if (achModal) {
    achModal.addEventListener("click", (e) => {
      if (e.target === achModal) closeChAchIntModal();
    });
  }

  const certModal = document.getElementById("modal-ch-cert-preview");
  if (certModal) {
    certModal.addEventListener("click", (e) => {
      if (e.target === certModal) closeChCertPreview();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeFeedbackModal();
      closeChAchIntModal();
      closeChCertPreview();
    }
  });
});
