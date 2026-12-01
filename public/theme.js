// =====================================================================
// SINFO THEME CONTROLLER (Dark / Light Mode Persistence & Toggle)
// =====================================================================
(function () {
  const THEME_KEY = "sinfo_theme";

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_err) {
      // Ignore storage errors
    }
    return "dark";
  }

  function applyTheme(theme) {
    const root = document.documentElement;
    const isLight = theme === "light";
    root.classList.toggle("light", isLight);
    root.classList.toggle("dark", !isLight);

    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_err) {
      // Ignore storage errors
    }

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(isLight));
      btn.setAttribute(
        "title",
        isLight ? "Beralih ke Dark Mode" : "Beralih ke Light Mode"
      );
      const sunIcon = btn.querySelector("[data-icon-sun]");
      const moonIcon = btn.querySelector("[data-icon-moon]");
      if (sunIcon && moonIcon) {
        // Show Moon icon when in Light Mode (click to go Dark), Sun icon when in Dark Mode (click to go Light)
        sunIcon.classList.toggle("hidden", isLight);
        moonIcon.classList.toggle("hidden", !isLight);
      }
    });
  }

  let isThemeTransitioning = false;

  function playFallbackPandaOverlay(mode, onMidpoint) {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !document.body) {
      if (typeof onMidpoint === "function") onMidpoint();
      return;
    }

    isThemeTransitioning = true;
    let overlay = document.getElementById("ch-theme-panda-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "ch-theme-panda-overlay";
      overlay.setAttribute("role", "status");
      overlay.setAttribute("aria-live", "polite");
      overlay.style.cssText =
        "position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.75rem;pointer-events:none;background:rgba(6,10,32,0.56);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);opacity:0;";
      document.body.appendChild(overlay);
    }

    const isSleep = mode === "sleep";
    const title = isSleep ? "Hoaaam... Waktunya mode gelap zZz" : "Hoaaam... Selamat pagi!";
    const sub = isSleep
      ? "Panda naik ke tempat tidur & tarik selimut dulu..."
      : "Panda bangun dari tempat tidur, siap berkarya di Mode Terang!";

    overlay.innerHTML = `
      <div id="ch-tp-bubble" style="padding:0.62rem 1.05rem;border-radius:18px;background:${isSleep ? "rgba(15,23,54,0.9)" : "rgba(255,255,255,0.95)"};color:${isSleep ? "#f8fafc" : "#1e1b4b"};border:1px solid ${isSleep ? "rgba(165,180,252,0.38)" : "rgba(99,102,241,0.3)"};box-shadow:0 12px 28px rgba(4,7,26,0.32);text-align:center;max-width:300px;">
        <p style="font-weight:800;font-size:0.88rem;margin:0 0 0.14rem;">${title}</p>
        <p style="font-size:0.74rem;opacity:0.82;margin:0;">${sub}</p>
      </div>
      <svg id="ch-theme-panda-svg" viewBox="-4 -3 44 35" width="210" height="168" shape-rendering="crispEdges" style="overflow:visible;filter:drop-shadow(0 14px 24px rgba(4,7,26,0.48));">
        <!-- Cozy Pixel Bed Back Layer -->
        <rect x="0" y="29" width="36" height="2" fill="#090D26" opacity="0.5"/>
        <rect x="0" y="7" width="3" height="2" fill="#B45309"/>
        <rect x="0" y="9" width="4" height="18" fill="#78350F"/>
        <rect x="1" y="10" width="2" height="14" fill="#92400E"/>
        <rect x="3" y="12" width="2" height="12" fill="#78350F"/>
        <rect x="31" y="17" width="3" height="2" fill="#B45309"/>
        <rect x="30" y="19" width="4" height="8" fill="#78350F"/>
        <rect x="31" y="20" width="2" height="5" fill="#92400E"/>
        <rect x="3" y="10" width="19" height="9" fill="#C7D2FE"/>
        <rect x="4" y="11" width="17" height="7" fill="#E0E7FF"/>
        <rect x="5" y="12" width="15" height="5" fill="#F8FAFC"/>
        <rect x="3" y="18" width="19" height="1" fill="#A5B4FC"/>
        <rect x="4" y="22" width="27" height="4" fill="#E2E8F0"/>
        <rect x="4" y="22" width="27" height="1" fill="#F8FAFC"/>
        <rect x="0" y="25" width="34" height="3" fill="#78350F"/>
        <rect x="1" y="26" width="32" height="1" fill="#92400E"/>
        <rect x="1" y="28" width="3" height="2" fill="#451A03"/>
        <rect x="30" y="28" width="3" height="2" fill="#451A03"/>

        <!-- Articulated Panda -->
        <g id="ch-tp-panda">
          <g id="ch-tp-head">
            <rect x="6" y="2" width="3" height="1" fill="#09090B"/><rect x="5" y="3" width="4" height="3" fill="#09090B"/>
            <rect x="20" y="2" width="3" height="1" fill="#09090B"/><rect x="20" y="3" width="4" height="3" fill="#09090B"/>
            <rect x="9" y="3" width="11" height="1" fill="#09090B"/><rect x="6" y="4" width="17" height="11" fill="#FFFFFF"/>
            <rect x="5" y="6" width="1" height="6" fill="#09090B"/><rect x="23" y="6" width="1" height="6" fill="#09090B"/>
            <rect x="9" y="14" width="11" height="1" fill="#09090B"/>
            <rect x="8" y="8" width="4" height="3" fill="#09090B"/><rect x="17" y="8" width="4" height="3" fill="#09090B"/>
            <g id="ch-tp-eyes-open" style="opacity:${isSleep ? "1" : "0"};">
              <rect x="10" y="10" width="1" height="1" fill="#FFFFFF"/><rect x="18" y="10" width="1" height="1" fill="#FFFFFF"/>
            </g>
            <g id="ch-tp-eyes-sleep" style="opacity:${isSleep ? "0" : "1"};">
              <rect x="9" y="10" width="3" height="1" fill="#94A3B8"/><rect x="17" y="10" width="3" height="1" fill="#94A3B8"/>
            </g>
            <rect x="7" y="12" width="2" height="1" fill="#F48FB1"/><rect x="20" y="12" width="2" height="1" fill="#F48FB1"/>
            <rect x="13" y="12" width="3" height="1" fill="#09090B"/>
            <g id="ch-tp-mouth-closed"><rect x="14" y="13" width="1" height="1" fill="#FB7185"/></g>
            <g id="ch-tp-mouth-yawn" style="opacity:0;"><rect x="13" y="13" width="3" height="2" fill="#9F1239"/><rect x="14" y="13" width="1" height="1" fill="#FB7185"/></g>
          </g>
          <g id="ch-tp-body">
            <rect x="6" y="15" width="17" height="10" fill="#09090B"/>
            <rect x="9" y="18" width="11" height="6" fill="#FFFFFF"/>
            <rect x="7" y="25" width="4" height="2" fill="#09090B"/><rect x="18" y="25" width="4" height="2" fill="#09090B"/>
            <g id="ch-tp-paws" style="opacity:0;">
              <rect x="3" y="11" width="3" height="6" fill="#18181B"/><rect x="23" y="11" width="3" height="6" fill="#18181B"/>
            </g>
          </g>
        </g>

        <!-- Cozy Pixel Blanket Front Layer (completely covers body up to Panda's chin!) -->
        <g id="ch-tp-blanket">
          <rect x="4" y="17" width="27" height="2" fill="#E0E7FF"/>
          <rect x="5" y="17" width="25" height="1" fill="#FFFFFF"/>
          <rect x="4" y="19" width="27" height="7" fill="#4338CA"/>
          <rect x="5" y="19" width="25" height="6" fill="#4F46E5"/>
          <rect x="6" y="20" width="23" height="4" fill="#6366F1"/>
          <rect x="9" y="21" width="1" height="1" fill="#FDE047"/>
          <rect x="15" y="20" width="2" height="1" fill="#C7D2FE"/>
          <rect x="20" y="22" width="1" height="1" fill="#FDE047"/>
          <rect x="25" y="21" width="2" height="2" fill="#818CF8"/>
          <rect x="4" y="25" width="27" height="1" fill="#312E81"/>
        </g>

        ${
          isSleep
            ? `<g id="ch-tp-moon"><rect x="29" y="1" width="3" height="1" fill="#FDE047"/><rect x="28" y="2" width="2" height="4" fill="#FDE047"/><rect x="29" y="6" width="3" height="1" fill="#FDE047"/></g>
               <g id="ch-tp-zzz">
                 <text class="ch-z" x="20" y="14" fill="#A5B4FC" font-size="3.6" font-weight="800" font-family="monospace">z</text>
                 <text class="ch-z" x="23.5" y="11" fill="#C7D2FE" font-size="4.2" font-weight="800" font-family="monospace">z</text>
                 <text class="ch-z" x="27" y="7.5" fill="#E0E7FF" font-size="4.8" font-weight="800" font-family="monospace">Z</text>
                 <text class="ch-z" x="31" y="4" fill="#FDE047" font-size="5.6" font-weight="800" font-family="monospace">Z</text>
               </g>`
            : `<g id="ch-tp-sun">
                 <rect x="28" y="3" width="5" height="5" fill="#FBBF24"/><rect x="29" y="4" width="3" height="3" fill="#FEF08A"/>
                 <rect x="30" y="0" width="1" height="2" fill="#FDE047"/><rect x="30" y="9" width="1" height="2" fill="#FDE047"/>
                 <rect x="25" y="5" width="2" height="1" fill="#FDE047"/><rect x="34" y="5" width="2" height="1" fill="#FDE047"/>
               </g>`
        }
      </svg>
    `;

    overlay.style.display = "flex";

    if (typeof window.gsap !== "undefined") {
      const panda = document.getElementById("ch-tp-panda");
      const head = document.getElementById("ch-tp-head");
      const body = document.getElementById("ch-tp-body");
      const blanket = document.getElementById("ch-tp-blanket");
      const openG = document.getElementById("ch-tp-eyes-open");
      const sleepG = document.getElementById("ch-tp-eyes-sleep");
      const mouthC = document.getElementById("ch-tp-mouth-closed");
      const mouthY = document.getElementById("ch-tp-mouth-yawn");
      const paws = document.getElementById("ch-tp-paws");
      const bubble = document.getElementById("ch-tp-bubble");

      const tl = window.gsap.timeline({
        onComplete: () => {
          overlay.style.display = "none";
          isThemeTransitioning = false;
        }
      });

      window.gsap.set(overlay, { opacity: 0 });
      if (bubble) window.gsap.set(bubble, { scale: 0.85, y: 8, opacity: 0 });
      tl.to(overlay, { opacity: 1, duration: 0.18 }, 0);
      if (bubble) tl.to(bubble, { scale: 1, y: 0, opacity: 1, duration: 0.3, ease: "back.out(1.7)" }, 0.04);

      if (isSleep) {
        const moon = document.getElementById("ch-tp-moon");
        const zEls = overlay.querySelectorAll(".ch-z");
        window.gsap.set(panda, { x: -1, y: -1, rotation: 0, transformOrigin: "50% 75%" });
        window.gsap.set(head, { rotation: 0, transformOrigin: "50% 80%" });
        window.gsap.set(body, { scaleY: 1, scaleX: 1, y: 0, opacity: 1, transformOrigin: "50% 0%" });
        window.gsap.set(blanket, { y: 6.2, scaleY: 0.36, transformOrigin: "50% 100%" });
        if (moon) window.gsap.set(moon, { y: 5, scale: 0.65, opacity: 0 });
        window.gsap.set(zEls, { y: 5, opacity: 0, scale: 0.65 });

        if (moon) tl.to(moon, { y: 0, scale: 1.08, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 0.12);
        tl.to(mouthC, { opacity: 0, duration: 0.06 }, 0.14)
          .to(mouthY, { opacity: 1, duration: 0.16 }, 0.14)
          .to(mouthY, { opacity: 0, duration: 0.12 }, 0.4)
          .to(mouthC, { opacity: 1, duration: 0.06 }, 0.42)
          .to(panda, { x: -1.5, y: 3.4, rotation: 0, duration: 0.42, ease: "power2.inOut" }, 0.3)
          .to(head, { rotation: -9, duration: 0.42, ease: "power2.inOut" }, 0.3)
          .to(body, { scaleY: 0.45, scaleX: 0.85, y: 0.6, duration: 0.36, ease: "power2.inOut" }, 0.3)
          .to(body, { opacity: 0, duration: 0.14 }, 0.46)
          .to(blanket, { y: 0, scaleY: 1, duration: 0.42, ease: "power2.out" }, 0.32)
          .to(openG, { opacity: 0, duration: 0.12 }, 0.48)
          .to(sleepG, { opacity: 1, duration: 0.15 }, 0.5)
          .to(zEls, { y: -6, x: 2, opacity: 1, scale: 1.1, duration: 0.45, stagger: 0.1 }, 0.56);
      } else {
        const sun = document.getElementById("ch-tp-sun");
        window.gsap.set(panda, { x: -1.5, y: 3.4, rotation: 0, transformOrigin: "50% 75%" });
        window.gsap.set(head, { rotation: -9, transformOrigin: "50% 80%" });
        window.gsap.set(body, { scaleY: 0.45, scaleX: 0.85, y: 0.6, opacity: 0, transformOrigin: "50% 0%" });
        window.gsap.set(blanket, { y: 0, scaleY: 1, transformOrigin: "50% 100%" });
        if (sun) window.gsap.set(sun, { y: 9, scale: 0.6, opacity: 0, transformOrigin: "50% 50%" });

        if (sun) tl.to(sun, { y: 0, scale: 1.12, opacity: 1, rotation: 22, duration: 0.52, ease: "back.out(1.7)" }, 0.12);
        tl.to(blanket, { y: 6.2, scaleY: 0.36, duration: 0.38, ease: "power2.inOut" }, 0.24)
          .to(body, { opacity: 1, duration: 0.14 }, 0.26)
          .to(body, { scaleY: 1, scaleX: 1, y: 0, duration: 0.38, ease: "back.out(1.6)" }, 0.28)
          .to(head, { rotation: 0, duration: 0.36, ease: "back.out(1.6)" }, 0.28)
          .to(panda, { x: 0.3, y: -2.8, rotation: 0, scaleY: 1.04, duration: 0.42, ease: "back.out(1.9)" }, 0.28)
          .to(panda, { x: 0, y: 0, scaleY: 1, duration: 0.24, ease: "bounce.out" }, 0.72)
          .to(paws, { opacity: 1, y: -2, duration: 0.24, ease: "back.out(2)" }, 0.36)
          .to(mouthC, { opacity: 0, duration: 0.06 }, 0.32)
          .to(mouthY, { opacity: 1, duration: 0.16 }, 0.32)
          .to(mouthY, { opacity: 0, duration: 0.12 }, 0.54)
          .to(mouthC, { opacity: 1, duration: 0.06 }, 0.56)
          .to(sleepG, { opacity: 0, duration: 0.1 }, 0.44)
          .to(openG, { opacity: 1, duration: 0.14 }, 0.46);
      }

      tl.add(() => {
        if (typeof onMidpoint === "function") onMidpoint();
      }, 0.62);

      tl.to(overlay, { opacity: 0, duration: 0.24 }, 1.24);
      return;
    }

    requestAnimationFrame(() => {
      overlay.style.transition = "opacity 0.25s ease";
      overlay.style.opacity = "1";
    });
    setTimeout(() => {
      if (typeof onMidpoint === "function") onMidpoint();
    }, 520);
    setTimeout(() => {
      overlay.style.opacity = "0";
      setTimeout(() => {
        overlay.style.display = "none";
        isThemeTransitioning = false;
      }, 260);
    }, 1250);
  }

  function toggleTheme() {
    if (isThemeTransitioning) return;
    const isCurrentlyLight = document.documentElement.classList.contains("light");
    const nextTheme = isCurrentlyLight ? "dark" : "light";
    const mode = nextTheme === "dark" ? "sleep" : "wake";
    const title =
      nextTheme === "dark"
        ? "Hoaaam... Waktunya mode gelap zZz"
        : "Hoaaam... Selamat pagi!";

    if (
      window.SinfoMotion &&
      typeof window.SinfoMotion.playPandaTransition === "function" &&
      document.getElementById("panda-loader")
    ) {
      isThemeTransitioning = true;
      window.SinfoMotion.playPandaTransition(mode, title, () => {
        applyTheme(nextTheme);
      });
      setTimeout(() => {
        isThemeTransitioning = false;
      }, 1500);
      return;
    }

    playFallbackPandaOverlay(mode, () => {
      applyTheme(nextTheme);
    });
  }

  // Apply immediately to avoid FOUC
  applyTheme(getSavedTheme());

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(getSavedTheme());
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", toggleTheme);
    });
  });

  window.SinfoTheme = {
    applyTheme,
    toggleTheme,
    getTheme: getSavedTheme
  };
})();
