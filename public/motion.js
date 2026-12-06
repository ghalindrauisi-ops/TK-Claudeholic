 // =====================================================================
// SINFO MOTION ENGINE — GSAP + ScrollTrigger + Lenis + Proximity + Panda
// =====================================================================
(function () {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lenisInstance = null;
  const proximityRegistries = new Set();
  let pointerListenerAttached = false;
  let lastPointerX = -9999;
  let lastPointerY = -9999;
  let rafScheduled = false;

  function hasGsap() {
    return typeof window.gsap !== "undefined";
  }

  function hasScrollTrigger() {
    return typeof window.ScrollTrigger !== "undefined";
  }

  // -------------------------------------------------------------------
  // 1. LENIS SMOOTH SCROLL + GSAP TICKER SYNC
  // -------------------------------------------------------------------
  function initSmoothScroll() {
    if (prefersReducedMotion || typeof window.Lenis === "undefined") return null;
    if (lenisInstance) return lenisInstance;

    lenisInstance = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      prevent: (node) => {
        if (!node || typeof node.closest !== "function") return false;
        return Boolean(
          node.closest('[data-lenis-prevent], .modal-backdrop, .modal-card, [role="dialog"], .room-hover-popout')
        );
      }
    });

    if (hasGsap()) {
      if (hasScrollTrigger()) {
        window.gsap.registerPlugin(window.ScrollTrigger);
        lenisInstance.on("scroll", window.ScrollTrigger.update);
      }
      window.gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }

    // Smooth anchor navigation via Lenis
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;
        if (targetId === "#top") {
          e.preventDefault();
          lenisInstance.scrollTo(0, { duration: 1.05 });
          return;
        }
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          lenisInstance.scrollTo(targetEl, { offset: -96, duration: 1.1 });
        }
      });
    });

    return lenisInstance;
  }

  function scrollToTopImmediate() {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function setSmoothScrollPaused(paused) {
    if (!lenisInstance) return;
    if (paused) {
      if (typeof lenisInstance.stop === "function") lenisInstance.stop();
    } else {
      if (typeof lenisInstance.start === "function") lenisInstance.start();
    }
  }

  // -------------------------------------------------------------------
  // 2. WORD-BY-WORD SPLIT & REVEAL
  // -------------------------------------------------------------------
  function splitElementIntoWords(el) {
    if (!el || el.dataset.wordsSplitDone === "true") return;
    el.dataset.wordsSplitDone = "true";

    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        if (!text || !text.trim()) {
          return document.createTextNode(text || "");
        }
        const frag = document.createDocumentFragment();
        const parts = text.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const mask = document.createElement("span");
            mask.className = "word-mask";
            const token = document.createElement("span");
            token.className = "word-token";
            token.textContent = part;
            mask.appendChild(token);
            frag.appendChild(mask);
          }
        });
        return frag;
      }

      if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.tagName === "BR") return node.cloneNode(false);
        const clone = node.cloneNode(false);
        Array.from(node.childNodes).forEach((child) => {
          clone.appendChild(walk(child));
        });
        return clone;
      }

      return node.cloneNode(true);
    };

    const children = Array.from(el.childNodes);
    el.innerHTML = "";
    children.forEach((c) => el.appendChild(walk(c)));
  }

  function initWordReveals(root = document) {
    const targets = Array.from(root.querySelectorAll("[data-split-words]"));
    if (!targets.length) return;

    targets.forEach((el) => {
      splitElementIntoWords(el);
      const tokens = el.querySelectorAll(".word-token");
      if (!tokens.length) return;

      if (prefersReducedMotion || !hasGsap()) {
        tokens.forEach((t) => {
          t.style.opacity = "1";
          t.style.transform = "none";
        });
        return;
      }

      const mode = el.dataset.splitMode || "scroll";
      const delay = Number(el.dataset.splitDelay || 0);
      const stagger = Number(el.dataset.splitStagger || 0.042);

      window.gsap.set(tokens, {
        yPercent: 118,
        opacity: 0,
        rotateX: 14,
        transformOrigin: "50% 100%"
      });

      const animConfig = {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.72,
        stagger,
        delay,
        ease: "power4.out",
        clearProps: "transform"
      };

      if (mode === "immediate" || !hasScrollTrigger()) {
        window.gsap.to(tokens, animConfig);
      } else {
        window.gsap.to(tokens, {
          ...animConfig,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        });
      }
    });
  }

  function revealWordsNow(el) {
    if (!el) return;
    splitElementIntoWords(el);
    const tokens = el.querySelectorAll(".word-token");
    if (!tokens.length) return;
    if (prefersReducedMotion || !hasGsap()) {
      tokens.forEach((t) => {
        t.style.opacity = "1";
        t.style.transform = "none";
      });
      return;
    }
    window.gsap.killTweensOf(tokens);
    window.gsap.fromTo(
      tokens,
      { yPercent: 110, opacity: 0, rotateX: 12 },
      {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.58,
        stagger: 0.036,
        ease: "power4.out",
        clearProps: "transform"
      }
    );
  }

  // -------------------------------------------------------------------
  // 3. CARD-BY-CARD SEQUENTIAL ENTRANCE & SCROLL REVEAL (ONE-BY-ONE)
  // -------------------------------------------------------------------
  function animateCards(container, selector = ".motion-card", useScrollTrigger = false) {
    if (!container) return;
    const cards = Array.from(container.querySelectorAll(selector));
    if (!cards.length) return;

    bindProximityCards(selector);

    if (prefersReducedMotion || !hasGsap()) {
      cards.forEach((c) => {
        c.style.opacity = "1";
        c.style.transform = "none";
      });
      return;
    }

    // Kill previous ScrollTriggers bound to these cards before re-animating
    if (hasScrollTrigger()) {
      const cardSet = new Set(cards);
      window.ScrollTrigger.getAll().forEach((st) => {
        if (cardSet.has(st.trigger)) {
          st.kill();
        }
      });
    }

    window.gsap.killTweensOf(cards);
    window.gsap.set(cards, { y: 38, opacity: 0, scale: 0.95 });

    if (useScrollTrigger && hasScrollTrigger()) {
      window.ScrollTrigger.batch(cards, {
        start: "top 92%",
        once: true,
        interval: 0.14,
        batchMax: 3,
        onEnter: (batch) => {
          window.gsap.to(batch, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.62,
            stagger: 0.14,
            ease: "power3.out",
            overwrite: true,
            clearProps: "transform"
          });
        }
      });

      requestAnimationFrame(() => {
        if (hasScrollTrigger()) window.ScrollTrigger.refresh();
      });
    } else {
      window.gsap.to(cards, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.62,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform"
      });
    }
  }

  // -------------------------------------------------------------------
  // 4. ANIMATED SVG ARCHITECTURAL & CONNECTOR LINES
  // -------------------------------------------------------------------
  function initSvgLines(root = document) {
    const lines = Array.from(root.querySelectorAll("[data-draw-line]"));
    if (!lines.length) return;

    lines.forEach((pathEl) => {
      let length = 300;
      try {
        if (typeof pathEl.getTotalLength === "function") {
          length = Math.ceil(pathEl.getTotalLength()) || 300;
        }
      } catch (_err) {
        length = 300;
      }

      if (prefersReducedMotion || !hasGsap()) {
        pathEl.style.strokeDasharray = "none";
        pathEl.style.strokeDashoffset = "0";
        return;
      }

      pathEl.style.strokeDasharray = `${length}`;
      pathEl.style.strokeDashoffset = `${length}`;

      const mode = pathEl.dataset.lineMode || "scroll";
      const duration = Number(pathEl.dataset.lineDuration || 1.45);
      const delay = Number(pathEl.dataset.lineDelay || 0.1);

      const tweenVars = {
        strokeDashoffset: 0,
        duration,
        delay,
        ease: "power2.inOut"
      };

      if (mode === "immediate" || !hasScrollTrigger()) {
        window.gsap.to(pathEl, tweenVars);
      } else {
        window.gsap.to(pathEl, {
          ...tweenVars,
          scrollTrigger: {
            trigger: pathEl.closest("section, .how-section, .line-trigger-scope") || pathEl,
            start: "top 82%",
            once: true
          }
        });
      }
    });

    // Traveling light pulse along workflow connector
    const pulses = Array.from(root.querySelectorAll("[data-line-pulse]"));
    if (pulses.length && !prefersReducedMotion && hasGsap()) {
      pulses.forEach((pulse) => {
        window.gsap.fromTo(
          pulse,
          { attr: { cx: 60 }, opacity: 0 },
          {
            attr: { cx: 1140 },
            opacity: 1,
            duration: 3.4,
            repeat: -1,
            ease: "power1.inOut",
            yoyo: false,
            modifiers: undefined
          }
        );
      });
    }
  }

  // -------------------------------------------------------------------
  // 5. CURSOR PROXIMITY ELEVATION + 3D TILT + SPOTLIGHT
  // -------------------------------------------------------------------
  function updateProximityFrame() {
    rafScheduled = false;
    if (prefersReducedMotion) return;

    const radius = 165;
    proximityRegistries.forEach((selector) => {
      document.querySelectorAll(selector).forEach((card) => {
        // Skip hidden cards
        if (!card.offsetParent && card.offsetWidth === 0) return;

        const rect = card.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        // Distance from pointer to nearest point on card rect
        const clampedX = Math.max(rect.left, Math.min(lastPointerX, rect.right));
        const clampedY = Math.max(rect.top, Math.min(lastPointerY, rect.bottom));
        const dx = lastPointerX - clampedX;
        const dy = lastPointerY - clampedY;
        const dist = Math.hypot(dx, dy);

        const inside = dist === 0;
        const prox = inside ? 1 : Math.max(0, 1 - dist / radius);

        card.style.setProperty("--prox", prox.toFixed(3));

        // Spotlight position in % relative to card (clamped smoothly even when near)
        const relX = ((lastPointerX - rect.left) / rect.width) * 100;
        const relY = ((lastPointerY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", `${Math.max(-20, Math.min(120, relX)).toFixed(1)}%`);
        card.style.setProperty("--my", `${Math.max(-20, Math.min(120, relY)).toFixed(1)}%`);

        if (hasGsap()) {
          if (inside) {
            const normX = (lastPointerX - (rect.left + rect.width / 2)) / (rect.width / 2);
            const normY = (lastPointerY - (rect.top + rect.height / 2)) / (rect.height / 2);
            window.gsap.to(card, {
              y: -8,
              scale: 1.018,
              rotateY: normX * 4.2,
              rotateX: -normY * 4.2,
              transformPerspective: 950,
              duration: 0.28,
              ease: "power2.out",
              overwrite: "auto"
            });
          } else if (prox > 0.04) {
            window.gsap.to(card, {
              y: -prox * 5.5,
              scale: 1 + prox * 0.01,
              rotateX: 0,
              rotateY: 0,
              duration: 0.35,
              ease: "power2.out",
              overwrite: "auto"
            });
          } else {
            window.gsap.to(card, {
              y: 0,
              scale: 1,
              rotateX: 0,
              rotateY: 0,
              duration: 0.45,
              ease: "power3.out",
              overwrite: "auto"
            });
          }
        }
      });
    });
  }

  function bindProximityCards(selector) {
    proximityRegistries.add(selector);
    if (pointerListenerAttached || prefersReducedMotion) return;
    pointerListenerAttached = true;

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        if (!rafScheduled) {
          rafScheduled = true;
          requestAnimationFrame(updateProximityFrame);
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      lastPointerX = -9999;
      lastPointerY = -9999;
      if (!rafScheduled) {
        rafScheduled = true;
        requestAnimationFrame(updateProximityFrame);
      }
    });
  }

  // -------------------------------------------------------------------
  // 6. HERO CHOREOGRAPHY
  // -------------------------------------------------------------------
  function initHeroEntrance() {
    if (prefersReducedMotion || !hasGsap()) return;
    const heroFadeItems = document.querySelectorAll(".hero-fade-in");
    if (heroFadeItems.length) {
      window.gsap.fromTo(
        heroFadeItems,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.1,
          delay: 0.25,
          ease: "power3.out",
          clearProps: "transform"
        }
      );
    }
  }

  // -------------------------------------------------------------------
  // 7. GOD-TIER MULTI-MODE PIXEL PANDA TRANSITION MASTER TIMELINE
  // -------------------------------------------------------------------
  let activePandaTl = null;
  let fallbackPandaTimer = null;
  let isPageNavigating = false;

  function ensureFallbackPageLoader() {
    let existing = document.getElementById("sinfo-fallback-panda-loader");
    if (existing) return existing;
    if (!document.body) return null;

    if (!document.getElementById("sinfo-fallback-panda-style")) {
      const style = document.createElement("style");
      style.id = "sinfo-fallback-panda-style";
      style.textContent = `
        #sinfo-fallback-panda-loader {
          position: fixed;
          inset: 0;
          z-index: 9998;
          background: rgba(6, 10, 32, 0.78);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        html.light #sinfo-fallback-panda-loader {
          background: rgba(228, 236, 255, 0.82);
        }
        #sinfo-fallback-panda-loader.hidden {
          display: none !important;
        }
        #sinfo-fallback-panda-loader .panda-loader-card {
          position: relative;
          text-align: center;
          max-width: 390px;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        #sinfo-fallback-panda-loader .panda-speech-bubble {
          position: relative;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          max-width: 320px;
          padding: 0.62rem 1.05rem;
          margin-bottom: 0.85rem;
          border-radius: 20px;
          background: rgba(15, 23, 56, 0.92);
          border: 1px solid rgba(199, 210, 254, 0.36);
          box-shadow: 0 10px 26px rgba(4, 7, 26, 0.42);
          color: #f8fafc;
        }
        #sinfo-fallback-panda-loader .panda-speech-bubble::after {
          content: "";
          position: absolute;
          bottom: -6px;
          left: 50%;
          width: 11px;
          height: 11px;
          background: rgba(15, 23, 56, 0.94);
          border-right: 1px solid rgba(199, 210, 254, 0.36);
          border-bottom: 1px solid rgba(199, 210, 254, 0.36);
          transform: translateX(-50%) rotate(45deg);
        }
        html.light #sinfo-fallback-panda-loader .panda-speech-bubble {
          background: rgba(255, 255, 255, 0.96);
          border-color: rgba(99, 102, 241, 0.28);
          box-shadow: 0 10px 26px rgba(79, 70, 229, 0.14);
          color: #0f172a;
        }
        html.light #sinfo-fallback-panda-loader .panda-speech-bubble::after {
          background: rgba(255, 255, 255, 0.98);
          border-right-color: rgba(99, 102, 241, 0.28);
          border-bottom-color: rgba(99, 102, 241, 0.28);
        }
        #sinfo-fallback-panda-loader .panda-bubble-title {
          font-size: 0.92rem;
          font-weight: 800;
          margin: 0 0 0.16rem;
          line-height: 1.3;
        }
        #sinfo-fallback-panda-loader .panda-bubble-sub {
          font-size: 0.76rem;
          font-weight: 500;
          opacity: 0.84;
          margin: 0;
          line-height: 1.4;
        }
        #sinfo-fallback-panda-loader .panda-stage {
          position: relative;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 0.65rem;
        }
        #sinfo-fallback-panda-loader .panda-aura-ring {
          position: absolute;
          width: 158px;
          height: 158px;
          top: 8px;
          border-radius: 999px;
          background: radial-gradient(circle, rgba(165, 180, 252, 0.3) 0%, rgba(244, 114, 182, 0.16) 52%, transparent 72%);
          pointer-events: none;
        }
        #sinfo-fallback-panda-loader .panda-pixel-svg {
          position: relative;
          z-index: 1;
          width: 214px;
          height: auto;
          overflow: visible;
          filter: drop-shadow(0 14px 24px rgba(4, 7, 26, 0.52));
        }
        #sinfo-fallback-panda-loader .satay-steam {
          position: relative;
          z-index: 2;
          display: flex;
          gap: 9px;
          margin-bottom: -10px;
        }
        #sinfo-fallback-panda-loader .satay-steam span {
          width: 4px;
          height: 12px;
          background: linear-gradient(180deg, rgba(254, 240, 138, 0.9), rgba(255, 255, 255, 0.25));
          border-radius: 2px;
        }
        #sinfo-fallback-panda-loader .panda-hearts {
          position: absolute;
          top: 6px;
          right: -18px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          z-index: 3;
        }
        #sinfo-fallback-panda-loader .panda-heart-pop {
          color: #f472b6;
          font-size: 0.95rem;
          font-weight: 800;
          text-shadow: 0 0 10px rgba(244, 114, 182, 0.75);
        }
        #sinfo-fallback-panda-loader .panda-heart-pop:nth-child(2) {
          color: #fde047;
          font-size: 0.85rem;
          margin-left: 10px;
        }
        #sinfo-fallback-panda-loader .panda-progress-track {
          width: 210px;
          max-width: 75%;
          height: 4px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.18);
          overflow: hidden;
          margin: 0.2rem auto 0;
        }
        html.light #sinfo-fallback-panda-loader .panda-progress-track {
          background: rgba(79, 70, 229, 0.16);
        }
        #sinfo-fallback-panda-loader .panda-progress-fill {
          width: 100%;
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #6366f1, #c084fc, #f472b6);
          transform: scaleX(0);
        }
        @keyframes sinfoFallbackArm {
          0%, 100% { transform: translateY(3px) rotate(-6deg); }
          22% { transform: translateY(6px) rotate(8deg); }
          45% { transform: translateY(-5px) rotate(-5deg); }
          68% { transform: translateY(-1px) rotate(3deg); }
          85% { transform: translateY(-4px) rotate(-3deg); }
        }
        @keyframes sinfoFallbackMouthOpen {
          0%, 18%, 34%, 52%, 70%, 88%, 100% { opacity: 0; }
          24%, 42%, 60%, 78% { opacity: 1; }
        }
        @keyframes sinfoFallbackMouthClosed {
          0%, 18%, 34%, 52%, 70%, 88%, 100% { opacity: 1; }
          24%, 42%, 60%, 78% { opacity: 0; }
        }
        @keyframes sinfoFallbackBounce {
          0%, 100% { transform: translateY(0) scale(1, 1); }
          35% { transform: translateY(2px) scale(1.03, 0.96); }
          55% { transform: translateY(-4px) scale(0.98, 1.03); }
        }
        @keyframes sinfoFallbackProgress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        #sinfo-fallback-panda-loader.panda-css-animate [data-panda-svg] {
          animation: sinfoFallbackBounce 0.78s ease-in-out infinite;
        }
        #sinfo-fallback-panda-loader.panda-css-animate [data-panda-satay-arm] {
          transform-box: fill-box;
          transform-origin: 50% 75%;
          animation: sinfoFallbackArm 1.05s ease-in-out infinite;
        }
        #sinfo-fallback-panda-loader.panda-css-animate [data-panda-mouth-open] {
          animation: sinfoFallbackMouthOpen 0.95s steps(1) infinite;
        }
        #sinfo-fallback-panda-loader.panda-css-animate [data-panda-mouth-closed] {
          animation: sinfoFallbackMouthClosed 0.95s steps(1) infinite;
        }
        #sinfo-fallback-panda-loader.panda-css-animate [data-panda-eyes-open] {
          opacity: 0 !important;
        }
        #sinfo-fallback-panda-loader.panda-css-animate [data-panda-eyes-happy] {
          opacity: 1 !important;
        }
        #sinfo-fallback-panda-loader.panda-css-animate [data-panda-progress] {
          transform-origin: 0% 50%;
          animation: sinfoFallbackProgress var(--panda-hold, 1.5s) ease-in-out forwards;
        }
      `;
      document.head.appendChild(style);
    }

    existing = document.createElement("div");
    existing.id = "sinfo-fallback-panda-loader";
    existing.className = "hidden";
    existing.setAttribute("role", "status");
    existing.setAttribute("aria-live", "polite");
    existing.innerHTML = `
      <div class="panda-loader-card">
        <div class="panda-speech-bubble panda-loader-bubble" data-panda-bubble>
          <p class="panda-bubble-title" data-panda-label>Nyam nyam~ Memuat halaman</p>
          <p class="panda-bubble-sub" data-panda-sub>Lagi makan sate sambil menyiapkan halaman tujuan...</p>
        </div>
        <div class="panda-stage">
          <div class="panda-aura-ring" aria-hidden="true"></div>
          <div class="satay-steam" data-panda-steam aria-hidden="true">
            <span></span><span></span><span></span>
          </div>
          <svg class="panda-pixel-svg" data-panda-svg viewBox="-4 -3 44 35" width="214" height="170" shape-rendering="crispEdges">
            <rect x="4" y="27" width="28" height="2" fill="#1e1b4b" opacity="0.55"/>
            <g data-panda-ear-l>
              <rect x="6" y="2" width="3" height="1" fill="#09090B"/>
              <rect x="5" y="3" width="4" height="3" fill="#09090B"/>
            </g>
            <g data-panda-ear-r>
              <rect x="20" y="2" width="3" height="1" fill="#09090B"/>
              <rect x="20" y="3" width="4" height="3" fill="#09090B"/>
            </g>
            <rect x="9" y="3" width="11" height="1" fill="#09090B"/>
            <rect x="6" y="4" width="17" height="11" fill="#FFFFFF"/>
            <rect x="5" y="6" width="1" height="6" fill="#09090B"/>
            <rect x="23" y="6" width="1" height="6" fill="#09090B"/>
            <rect x="6" y="5" width="1" height="1" fill="#09090B"/>
            <rect x="22" y="5" width="1" height="1" fill="#09090B"/>
            <rect x="6" y="12" width="1" height="1" fill="#09090B"/>
            <rect x="22" y="12" width="1" height="1" fill="#09090B"/>
            <rect x="7" y="13" width="2" height="1" fill="#09090B"/>
            <rect x="20" y="13" width="2" height="1" fill="#09090B"/>
            <rect x="9" y="14" width="11" height="1" fill="#09090B"/>
            <rect x="9" y="7" width="2" height="1" fill="#09090B"/>
            <rect x="8" y="8" width="4" height="3" fill="#09090B"/>
            <rect x="9" y="11" width="3" height="1" fill="#09090B"/>
            <rect x="18" y="7" width="2" height="1" fill="#09090B"/>
            <rect x="17" y="8" width="4" height="3" fill="#09090B"/>
            <rect x="17" y="11" width="3" height="1" fill="#09090B"/>
            <g data-panda-eyes-open>
              <rect x="10" y="10" width="1" height="1" fill="#FFFFFF"/>
              <rect x="18" y="10" width="1" height="1" fill="#FFFFFF"/>
            </g>
            <g data-panda-eyes-happy opacity="0">
              <rect x="9" y="9" width="2" height="1" fill="#FFFFFF"/>
              <rect x="18" y="9" width="2" height="1" fill="#FFFFFF"/>
            </g>
            <rect data-panda-blush-l x="7" y="12" width="2" height="1" fill="#F48FB1"/>
            <rect data-panda-blush-r x="20" y="12" width="2" height="1" fill="#F48FB1"/>
            <rect x="13" y="12" width="3" height="1" fill="#09090B"/>
            <g data-panda-mouth-closed>
              <rect x="14" y="13" width="1" height="1" fill="#FB7185"/>
            </g>
            <g data-panda-mouth-open opacity="0">
              <rect x="13" y="13" width="3" height="2" fill="#9F1239"/>
              <rect x="14" y="13" width="1" height="1" fill="#FB7185"/>
            </g>
            <rect x="6" y="15" width="17" height="3" fill="#09090B"/>
            <rect x="5" y="17" width="19" height="4" fill="#09090B"/>
            <rect x="6" y="21" width="17" height="5" fill="#09090B"/>
            <rect x="9" y="18" width="11" height="6" fill="#FFFFFF"/>
            <rect x="8" y="20" width="13" height="4" fill="#FFFFFF"/>
            <rect x="7" y="25" width="4" height="2" fill="#09090B"/>
            <rect x="18" y="25" width="4" height="2" fill="#09090B"/>
            <rect x="11" y="25" width="7" height="1" fill="#09090B"/>
            <g data-panda-prop-satay>
              <rect x="24" y="23" width="6" height="3" fill="#CBD5E1"/>
              <rect x="25" y="22" width="4" height="1" fill="#B45309"/>
              <g data-panda-satay-arm>
                <rect x="14" y="12" width="1" height="11" fill="#FDE047"/>
                <rect x="12" y="13" width="5" height="2" fill="#78350F"/>
                <rect x="13" y="13" width="3" height="1" fill="#F59E0B"/>
                <rect x="12" y="16" width="5" height="2" fill="#92400E"/>
                <rect x="13" y="16" width="3" height="1" fill="#D97706"/>
                <rect x="12" y="19" width="5" height="2" fill="#78350F"/>
                <rect x="13" y="19" width="3" height="1" fill="#F59E0B"/>
                <rect x="10" y="18" width="3" height="2" fill="#18181B"/>
                <rect x="16" y="18" width="3" height="2" fill="#18181B"/>
              </g>
              <g>
                <rect class="satay-sparkle" x="10" y="12" width="1" height="1" fill="#FDE047"/>
                <rect class="satay-sparkle" x="18" y="14" width="1" height="1" fill="#FDBA74"/>
                <rect class="satay-sparkle" x="14" y="10" width="1" height="1" fill="#FEF08A"/>
              </g>
            </g>
          </svg>
          <div class="panda-hearts" aria-hidden="true">
            <span class="panda-heart-pop"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6.4 5.5 5.5 0 0 1 21.5 12C19 16.5 12 21 12 21z"/></svg></span>
            <span class="panda-heart-pop"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2"/></svg></span>
            <span class="panda-heart-pop"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6.4 5.5 5.5 0 0 1 21.5 12C19 16.5 12 21 12 21z"/></svg></span>
          </div>
        </div>
        <div class="panda-progress-track" aria-hidden="true">
          <div class="panda-progress-fill" data-panda-progress></div>
        </div>
      </div>
    `;
    document.body.appendChild(existing);
    return existing;
  }

  const VALID_PANDA_MODES = [
    "explore",
    "rooms",
    "friends",
    "match",
    "save",
    "calendar",
    "opp-detail",
    "chat",
    "profile",
    "user-profile",
    "delete",
    "sleep",
    "wake"
  ];

  function playPandaTransition(mode = "explore", labelText, onMidpointCallback, options = {}) {
    // Backwards-compatible signature: playPandaTransition(labelText, callback)
    if (typeof labelText === "function" && !onMidpointCallback) {
      onMidpointCallback = labelText;
      labelText = mode;
      mode = "explore";
    }

    const activeMode = VALID_PANDA_MODES.includes(mode) ? mode : "explore";
    const nativeLoader = document.getElementById("panda-loader");
    const loader = nativeLoader || ensureFallbackPageLoader();
    const isFallbackLoader = !nativeLoader && Boolean(loader);
    const label = loader
      ? loader.querySelector("#panda-loader-label, [data-panda-label]")
      : null;
    const subLabel = loader
      ? loader.querySelector("#panda-loader-sub, [data-panda-sub]")
      : null;
    const bubble = loader
      ? loader.querySelector("#panda-loader-bubble, [data-panda-bubble]")
      : null;
    const card = loader ? loader.querySelector(".panda-loader-card") : null;

    if (!loader) {
      if (typeof onMidpointCallback === "function") onMidpointCallback();
      return;
    }

    const modeSubtitles = {
      explore: "Nyam nyam~ Lagi makan sate sambil siapin info terbaru!",
      rooms: "Tok tok! Pintu Team Room dibuka, panda lagi jalan masuk ruang tim...",
      friends: "Tos dulu! Lagi nyambungin ke daftar teman kolaborasi kampus...",
      match: "Lagi nyecan radar buat nyariin rekan tim yang paling cocok...",
      save: "Tenang! Lagi ngejagain info simpanan & hitung mundur deadline...",
      calendar: "Cek tanggal penting! Lagi nempelin penanda jadwal lomba...",
      "opp-detail": "Gulungan info dibuka! Lagi nyiapin detail & daftar Team Room...",
      chat: "Pasang headset! Lagi nyiapin ruang obrolan & kirim pesan cepat...",
      profile: "Cek kartu mahasiswa! Lagi ngerapihin profil & portofolio kamu...",
      "user-profile": "Lagi ngebuka kartu profil & portofolio kolaborator kampus...",
      delete: "Wush wush~ Lagi bersih-bersih daftar info pilihanmu...",
      sleep: "Hoaaam... Mata panda mulai merem dulu ya di Dark Mode zZz...",
      wake: "Hoaaam... Selamat pagi! Panda bangun segar di Light Mode!"
    };

    const customSubtitle =
      options && typeof options.subtitle === "string" && options.subtitle.trim()
        ? options.subtitle.trim()
        : modeSubtitles[activeMode];
    const keepOpen = Boolean(options && options.keepOpen);
    const isBedModeGlobal = activeMode === "sleep" || activeMode === "wake";
    const defaultHold = isBedModeGlobal ? 1.5 : 1.15;
    const holdDelay =
      options && typeof options.holdDelay === "number" && options.holdDelay >= 0
        ? options.holdDelay
        : defaultHold;

    if (label) label.textContent = labelText || "Memuat ruang...";
    if (subLabel) subLabel.textContent = customSubtitle;
    loader.classList.remove("hidden");

    if (card) {
      VALID_PANDA_MODES.forEach((m) => card.classList.remove(`mode-${m}`));
      card.classList.add(`mode-${activeMode}`);
    }

    if (prefersReducedMotion || !hasGsap() || !card) {
      const effectiveFallbackMode = isFallbackLoader ? "explore" : activeMode;
      const isBedFallback = effectiveFallbackMode === "sleep" || effectiveFallbackMode === "wake";
      const setOp = (sel, val) => {
        const el = loader.querySelector(sel);
        if (el) el.style.opacity = String(val);
      };
      setOp("#panda-prop-satay, [data-panda-prop-satay]", effectiveFallbackMode === "explore" ? 1 : 0);
      setOp("#panda-prop-rooms", effectiveFallbackMode === "rooms" ? 1 : 0);
      setOp("#panda-prop-rooms-paw", effectiveFallbackMode === "rooms" ? 1 : 0);
      setOp("#panda-prop-friends", effectiveFallbackMode === "friends" ? 1 : 0);
      setOp("#panda-prop-match", effectiveFallbackMode === "match" ? 1 : 0);
      setOp("#panda-prop-save", effectiveFallbackMode === "save" ? 1 : 0);
      setOp("#panda-prop-calendar", effectiveFallbackMode === "calendar" ? 1 : 0);
      setOp("#panda-prop-opp-detail", effectiveFallbackMode === "opp-detail" ? 1 : 0);
      setOp("#panda-prop-chat", effectiveFallbackMode === "chat" ? 1 : 0);
      setOp("#panda-chat-headset", effectiveFallbackMode === "chat" ? 1 : 0);
      setOp(
        "#panda-prop-profile",
        effectiveFallbackMode === "profile" || effectiveFallbackMode === "user-profile" ? 1 : 0
      );
      setOp(
        "#panda-profile-glasses",
        effectiveFallbackMode === "profile" || effectiveFallbackMode === "user-profile" ? 1 : 0
      );
      setOp("#panda-prop-delete", effectiveFallbackMode === "delete" ? 1 : 0);
      setOp("#panda-prop-sleep", effectiveFallbackMode === "sleep" ? 1 : 0);
      setOp("#panda-prop-wake", effectiveFallbackMode === "wake" ? 1 : 0);
      setOp("#panda-tab-ground", isBedFallback ? 0 : 0.65);
      setOp("#panda-bed-back", isBedFallback ? 1 : 0);
      setOp("#panda-bed-blanket", isBedFallback ? 1 : 0);
      const fbSteam = loader.querySelector("#satay-steam, [data-panda-steam]");
      if (fbSteam) fbSteam.style.display = effectiveFallbackMode === "explore" ? "flex" : "none";

      loader.style.setProperty("--panda-hold", `${holdDelay}s`);
      loader.classList.remove("panda-css-animate");
      if (!prefersReducedMotion) {
        void loader.offsetWidth;
        loader.classList.add("panda-css-animate");
      }

      clearTimeout(fallbackPandaTimer);
      fallbackPandaTimer = setTimeout(() => {
        if (typeof onMidpointCallback === "function") onMidpointCallback();
        if (!keepOpen) {
          loader.classList.add("hidden");
          loader.classList.remove("panda-css-animate");
        }
      }, Math.round(holdDelay * 1000));
      return;
    }

    clearTimeout(fallbackPandaTimer);
    loader.classList.remove("panda-css-animate");

    if (activePandaTl) {
      activePandaTl.kill();
    }

    const svg = loader.querySelector("#panda-satay-svg, [data-panda-svg]");
    const charRoot = loader.querySelector("#panda-char-root");
    const headGroup = loader.querySelector("#panda-head-group");
    const bodyGroup = loader.querySelector("#panda-body-group");
    const tabGround = loader.querySelector("#panda-tab-ground");
    const bedBack = loader.querySelector("#panda-bed-back");
    const bedBlanket = loader.querySelector("#panda-bed-blanket");
    const wakePaws = loader.querySelector("#panda-wake-paws");
    const earL = loader.querySelector("#panda-ear-l, [data-panda-ear-l]");
    const earR = loader.querySelector("#panda-ear-r, [data-panda-ear-r]");
    const footL = loader.querySelector("#panda-foot-l");
    const footR = loader.querySelector("#panda-foot-r");
    const eyesOpen = loader.querySelector("#panda-eyes-open, [data-panda-eyes-open]");
    const eyesHappy = loader.querySelector("#panda-eyes-happy, [data-panda-eyes-happy]");
    const eyesSleep = loader.querySelector("#panda-eyes-sleep");
    const pupilL = loader.querySelector("#panda-pupil-l");
    const pupilR = loader.querySelector("#panda-pupil-r");
    const mouthOpen = loader.querySelector("#panda-mouth-open, [data-panda-mouth-open]");
    const mouthClosed = loader.querySelector("#panda-mouth-closed, [data-panda-mouth-closed]");
    const blushL = loader.querySelector("#panda-blush-l, [data-panda-blush-l]");
    const blushR = loader.querySelector("#panda-blush-r, [data-panda-blush-r]");
    const hearts = loader.querySelectorAll(".panda-heart-pop");
    const steamWrap = loader.querySelector("#satay-steam, [data-panda-steam]");
    const steamBars = loader.querySelectorAll(".satay-steam span");
    const progressBar = loader.querySelector("#panda-progress-fill, [data-panda-progress]");
    const auraRing = loader.querySelector(".panda-aura-ring");

    // Mode props
    const propSatay = loader.querySelector("#panda-prop-satay, [data-panda-prop-satay]");
    const propRooms = loader.querySelector("#panda-prop-rooms");
    const propRoomsPaw = loader.querySelector("#panda-prop-rooms-paw");
    const propFriends = loader.querySelector("#panda-prop-friends");
    const propMatch = loader.querySelector("#panda-prop-match");
    const propSave = loader.querySelector("#panda-prop-save");
    const propCalendar = loader.querySelector("#panda-prop-calendar");
    const propOppDetail = loader.querySelector("#panda-prop-opp-detail");
    const propChat = loader.querySelector("#panda-prop-chat");
    const propChatHeadset = loader.querySelector("#panda-chat-headset");
    const propProfile = loader.querySelector("#panda-prop-profile");
    const propProfileGlasses = loader.querySelector("#panda-profile-glasses");
    const propDelete = loader.querySelector("#panda-prop-delete");
    const propSleep = loader.querySelector("#panda-prop-sleep");
    const propWake = loader.querySelector("#panda-prop-wake");

    const effectiveMode = isFallbackLoader ? "explore" : activeMode;
    const isBedMode = effectiveMode === "sleep" || effectiveMode === "wake";
    const isProfileMode = effectiveMode === "profile" || effectiveMode === "user-profile";

    // Reset all prop groups visibility & positions
    if (propSatay) window.gsap.set(propSatay, { opacity: effectiveMode === "explore" ? 1 : 0 });
    if (propRooms) window.gsap.set(propRooms, { opacity: effectiveMode === "rooms" ? 1 : 0 });
    if (propRoomsPaw) {
      window.gsap.set(propRoomsPaw, {
        opacity: effectiveMode === "rooms" ? 1 : 0,
        rotation: 0,
        y: 0,
        transformOrigin: "10% 80%"
      });
    }
    if (propFriends) window.gsap.set(propFriends, { opacity: effectiveMode === "friends" ? 1 : 0 });
    if (propMatch) window.gsap.set(propMatch, { opacity: effectiveMode === "match" ? 1 : 0 });
    if (propSave) window.gsap.set(propSave, { opacity: effectiveMode === "save" ? 1 : 0 });
    if (propCalendar) window.gsap.set(propCalendar, { opacity: effectiveMode === "calendar" ? 1 : 0 });
    if (propOppDetail) window.gsap.set(propOppDetail, { opacity: effectiveMode === "opp-detail" ? 1 : 0 });
    if (propChat) window.gsap.set(propChat, { opacity: effectiveMode === "chat" ? 1 : 0 });
    if (propChatHeadset) window.gsap.set(propChatHeadset, { opacity: effectiveMode === "chat" ? 1 : 0, y: 0 });
    if (propProfile) window.gsap.set(propProfile, { opacity: isProfileMode ? 1 : 0 });
    if (propProfileGlasses) window.gsap.set(propProfileGlasses, { opacity: isProfileMode ? 1 : 0, y: 0 });
    if (propDelete) window.gsap.set(propDelete, { opacity: effectiveMode === "delete" ? 1 : 0 });
    if (propSleep) window.gsap.set(propSleep, { opacity: effectiveMode === "sleep" ? 1 : 0 });
    if (propWake) window.gsap.set(propWake, { opacity: effectiveMode === "wake" ? 1 : 0 });
    if (tabGround) window.gsap.set(tabGround, { opacity: isBedMode ? 0 : 0.65 });
    if (bedBack) window.gsap.set(bedBack, { opacity: isBedMode ? 1 : 0 });
    if (bedBlanket) window.gsap.set(bedBlanket, { opacity: isBedMode ? 1 : 0, y: 0, scaleY: 1, transformOrigin: "50% 100%" });
    if (wakePaws) window.gsap.set(wakePaws, { opacity: 0, y: 0 });
    if (steamWrap) steamWrap.style.display = effectiveMode === "explore" ? "flex" : "none";

    window.gsap.set(loader, { opacity: 0 });
    window.gsap.set(card, { scale: 0.88, y: 20, opacity: 0 });
    if (bubble) window.gsap.set(bubble, { scale: 0.72, y: 10, opacity: 0, transformOrigin: "50% 100%" });
    if (svg) window.gsap.set(svg, { x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0 });
    if (charRoot) window.gsap.set(charRoot, { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rotation: 0, opacity: 1, transformOrigin: "50% 75%" });
    if (headGroup) window.gsap.set(headGroup, { x: 0, y: 0, rotation: 0, transformOrigin: "50% 80%" });
    if (bodyGroup) window.gsap.set(bodyGroup, { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1, transformOrigin: "50% 0%" });
    if (footL) window.gsap.set(footL, { y: 0 });
    if (footR) window.gsap.set(footR, { y: 0 });
    if (eyesOpen) window.gsap.set(eyesOpen, { opacity: effectiveMode === "wake" ? 0 : 1 });
    if (eyesHappy) window.gsap.set(eyesHappy, { opacity: 0 });
    if (eyesSleep) window.gsap.set(eyesSleep, { opacity: effectiveMode === "wake" ? 1 : 0 });
    if (pupilL) window.gsap.set(pupilL, { x: 0, y: 0 });
    if (pupilR) window.gsap.set(pupilR, { x: 0, y: 0 });
    if (mouthOpen) window.gsap.set(mouthOpen, { opacity: 0, scaleY: 0.5, transformOrigin: "50% 50%" });
    if (mouthClosed) window.gsap.set(mouthClosed, { opacity: 1 });
    if (progressBar) window.gsap.set(progressBar, { scaleX: 0, transformOrigin: "0% 50%" });
    window.gsap.set(hearts, { y: 8, scale: 0.4, opacity: 0 });

    const tl = window.gsap.timeline({
      onComplete: () => {
        if (!keepOpen) {
          loader.classList.add("hidden");
        }
        activePandaTl = null;
      }
    });
    activePandaTl = tl;

    // 1. Snappy Entrance + Speech Bubble Pop
    tl.to(loader, { opacity: 1, duration: 0.16, ease: "power2.out" }, 0)
      .to(card, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: "back.out(1.7)" }, 0.02);

    if (bubble) {
      tl.to(bubble, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: "back.out(1.8)" }, 0.05);
    }

    if (auraRing) {
      tl.fromTo(
        auraRing,
        { scale: 0.85, opacity: 0.25 },
        { scale: 1.15, opacity: 0.78, duration: 0.58, yoyo: true, repeat: 2, ease: "sine.inOut" },
        0.1
      );
    }

    // 2. Mode-Specific Pixel Choreography
    if (effectiveMode === "explore") {
      const satayArm = loader.querySelector("#panda-satay-arm, [data-panda-satay-arm]");
      const sparkles = loader.querySelectorAll(".satay-sparkle");
      if (satayArm) window.gsap.set(satayArm, { y: 4, rotation: -8, transformOrigin: "50% 75%" });
      window.gsap.set(sparkles, { scale: 0.2, opacity: 0 });

      if (steamBars.length) {
        tl.fromTo(
          steamBars,
          { y: 6, opacity: 0 },
          { y: -12, opacity: 0.9, duration: 0.42, stagger: 0.08, yoyo: true, repeat: 2, ease: "sine.inOut" },
          0.1
        );
      }
      if (satayArm) {
        tl.to(satayArm, { y: 7, rotation: 10, duration: 0.16, ease: "power2.inOut" }, 0.12)
          .to(satayArm, { y: -6, rotation: -6, duration: 0.22, ease: "back.out(1.8)" }, 0.28)
          .to(satayArm, { y: -2, rotation: 3, duration: 0.16, yoyo: true, repeat: 4, ease: "sine.inOut" }, 0.5);
      }
      if (svg) {
        tl.to(svg, { scaleY: 0.95, scaleX: 1.04, y: 2, duration: 0.14, ease: "power1.inOut" }, 0.34)
          .to(svg, { scaleY: 1.03, scaleX: 0.98, y: -4, duration: 0.16, ease: "back.out(2)" }, 0.48)
          .to(svg, { scaleY: 1, scaleX: 1, y: 0, duration: 0.18, ease: "power2.out" }, 0.64)
          .to(svg, { scaleY: 0.96, scaleX: 1.03, y: 1.5, duration: 0.14, ease: "power1.inOut" }, 0.92)
          .to(svg, { scaleY: 1, scaleX: 1, y: 0, duration: 0.18, ease: "power2.out" }, 1.08);
      }
      if (earL && earR) {
        tl.to(earL, { rotation: -10, transformOrigin: "80% 80%", duration: 0.14, yoyo: true, repeat: 5 }, 0.36)
          .to(earR, { rotation: 10, transformOrigin: "20% 80%", duration: 0.14, yoyo: true, repeat: 5 }, 0.36);
      }
      if (eyesOpen && eyesHappy) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.42)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.42);
      }
      if (mouthOpen && mouthClosed) {
        [0.4, 0.6, 0.82, 1.04].forEach((t) => {
          tl.to(mouthClosed, { opacity: 0, duration: 0.05 }, t)
            .to(mouthOpen, { opacity: 1, scaleY: 1.15, duration: 0.08 }, t)
            .to(mouthOpen, { opacity: 0, scaleY: 0.5, duration: 0.07 }, t + 0.09)
            .to(mouthClosed, { opacity: 1, duration: 0.05 }, t + 0.09);
        });
      }
      if (sparkles.length) {
        tl.to(sparkles, { scale: 1.2, opacity: 1, y: -10, duration: 0.3, stagger: 0.07, yoyo: true, repeat: 1, ease: "power2.out" }, 0.36);
      }
    } else if (effectiveMode === "rooms") {
      // TEAM ROOMS: Door Swings Open Glowing Warmth -> Panda Walks/Hops Inside the Door!
      const doorLeaf = loader.querySelector("#panda-room-door-leaf");
      const interior = loader.querySelector("#panda-room-interior");
      const sparks = loader.querySelectorAll(".room-spark");

      if (charRoot) window.gsap.set(charRoot, { x: -4.2, y: 0, scale: 1, opacity: 1 });
      if (doorLeaf) window.gsap.set(doorLeaf, { scaleX: 1, transformOrigin: "100% 50%" });
      if (interior) window.gsap.set(interior, { opacity: 0.35 });
      window.gsap.set(sparks, { scale: 0.3, opacity: 0, transformOrigin: "50% 50%" });

      if (doorLeaf) {
        tl.to(doorLeaf, { scaleX: 0.16, duration: 0.36, ease: "power2.out" }, 0.14);
      }
      if (interior) {
        tl.to(interior, { opacity: 1, duration: 0.32, ease: "power1.out" }, 0.16);
      }
      if (propRoomsPaw) {
        tl.to(propRoomsPaw, { rotation: -22, y: -1.4, duration: 0.15, yoyo: true, repeat: 4, ease: "sine.inOut" }, 0.22);
      }
      if (footL && footR) {
        tl.to(footL, { y: -1.6, duration: 0.13, yoyo: true, repeat: 5, ease: "steps(2)" }, 0.26)
          .to(footR, { y: -1.6, duration: 0.13, yoyo: true, repeat: 5, ease: "steps(2)" }, 0.39);
      }
      if (charRoot) {
        tl.to(charRoot, { x: 0.5, y: -1.4, scale: 0.96, duration: 0.28, ease: "power1.inOut" }, 0.28)
          .to(charRoot, { x: 6.8, y: -0.5, scale: 0.86, duration: 0.38, ease: "power2.inOut" }, 0.56)
          .to(charRoot, { x: 11.2, y: 0.4, scale: 0.72, opacity: 0.12, duration: 0.34, ease: "power2.in" }, 0.94);
      }
      if (earL && earR) {
        tl.to(earL, { rotation: -12, transformOrigin: "80% 80%", duration: 0.14, yoyo: true, repeat: 4 }, 0.24)
          .to(earR, { rotation: 12, transformOrigin: "20% 80%", duration: 0.14, yoyo: true, repeat: 4 }, 0.24);
      }
      if (eyesOpen && eyesHappy) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.45)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.45);
      }
      if (sparks.length) {
        tl.to(sparks, { scale: 1.35, opacity: 1, y: -4, duration: 0.28, stagger: 0.07, yoyo: true, repeat: 2, ease: "back.out(2)" }, 0.28);
      }
    } else if (effectiveMode === "friends") {
      // FRIENDS: Twin Panda High-Five + Floating Pixel Heart
      const paw = loader.querySelector("#panda-friends-paw");
      const buddy = loader.querySelector("#panda-friends-buddy");
      const heart = loader.querySelector("#panda-friends-heart");
      if (paw) window.gsap.set(paw, { y: 2, rotation: 0, transformOrigin: "0% 100%" });
      if (buddy) window.gsap.set(buddy, { x: 5, y: 2, opacity: 0 });
      if (heart) window.gsap.set(heart, { y: 4, scale: 0.3, opacity: 0, transformOrigin: "50% 50%" });

      if (charRoot) {
        tl.to(charRoot, { x: 1.8, y: -1, duration: 0.28, ease: "power2.out" }, 0.18)
          .to(charRoot, { x: 0.8, y: 0, duration: 0.28, ease: "sine.inOut" }, 0.72);
      }
      if (buddy) {
        tl.to(buddy, { x: 0, y: 0, opacity: 1, duration: 0.3, ease: "back.out(1.8)" }, 0.16)
          .to(buddy, { y: -2.5, duration: 0.18, yoyo: true, repeat: 3, ease: "power1.out" }, 0.48);
      }
      if (paw) {
        tl.to(paw, { y: -2.2, rotation: -18, duration: 0.16, ease: "back.out(2)" }, 0.4)
          .to(paw, { y: 0, rotation: 0, duration: 0.18, yoyo: true, repeat: 2 }, 0.58);
      }
      if (heart) {
        tl.to(heart, { y: -2, scale: 1.25, opacity: 1, duration: 0.3, ease: "back.out(2.2)" }, 0.46)
          .to(heart, { y: -5, scale: 1, duration: 0.3, yoyo: true, repeat: 1 }, 0.78);
      }
      if (eyesOpen && eyesHappy) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.46)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.46);
      }
    } else if (effectiveMode === "chat") {
      // CHATROOM: Put on Headset -> Speech Bubbles Alternate -> Paper Airplane Sent!
      const b1 = loader.querySelector("#panda-chat-bubble-1");
      const b2 = loader.querySelector("#panda-chat-bubble-2");
      const plane = loader.querySelector("#panda-chat-plane");
      if (propChatHeadset) window.gsap.set(propChatHeadset, { y: -4, opacity: 0 });
      if (b1) window.gsap.set(b1, { scale: 0.4, opacity: 0, transformOrigin: "0% 100%" });
      if (b2) window.gsap.set(b2, { scale: 0.4, opacity: 0, transformOrigin: "100% 100%" });
      if (plane) window.gsap.set(plane, { x: -4, y: 3, opacity: 0, rotation: -10 });

      if (propChatHeadset) {
        tl.to(propChatHeadset, { y: 0, opacity: 1, duration: 0.24, ease: "back.out(2)" }, 0.14);
      }
      if (b1) {
        tl.to(b1, { scale: 1.05, opacity: 1, duration: 0.24, ease: "back.out(2)" }, 0.26)
          .to(b1, { y: -1.5, duration: 0.22, yoyo: true, repeat: 2 }, 0.54);
      }
      if (b2) {
        tl.to(b2, { scale: 1.05, opacity: 1, duration: 0.24, ease: "back.out(2)" }, 0.46)
          .to(b2, { y: -1.5, duration: 0.22, yoyo: true, repeat: 2 }, 0.74);
      }
      if (plane) {
        tl.to(plane, { x: 0, y: 0, opacity: 1, duration: 0.2, ease: "power2.out" }, 0.52)
          .to(plane, { x: 9, y: -7, opacity: 0.2, rotation: -22, duration: 0.52, ease: "power2.in" }, 0.74);
      }
      if (headGroup) {
        tl.to(headGroup, { rotation: 4, duration: 0.2, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.28);
      }
      if (eyesOpen && eyesHappy) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.56)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.56);
      }
    } else if (effectiveMode === "calendar") {
      // CALENDAR: Calendar Page Flips -> Golden Date Star Stamps!
      const board = loader.querySelector("#panda-cal-board");
      const page = loader.querySelector("#panda-cal-page");
      const calStar = loader.querySelector("#panda-cal-star");
      if (board) window.gsap.set(board, { scale: 0.9, y: 2 });
      if (page) window.gsap.set(page, { y: 0, opacity: 0.9, scaleY: 1, transformOrigin: "50% 0%" });
      if (calStar) window.gsap.set(calStar, { scale: 0.2, opacity: 0, transformOrigin: "50% 50%" });

      if (board) {
        tl.to(board, { scale: 1, y: 0, duration: 0.26, ease: "back.out(1.8)" }, 0.16);
      }
      if (page) {
        tl.to(page, { scaleY: 0.15, y: -4, opacity: 0, duration: 0.36, ease: "power2.in" }, 0.32);
      }
      if (calStar) {
        tl.to(calStar, { scale: 1.45, opacity: 1, duration: 0.24, ease: "back.out(2.4)" }, 0.66)
          .to(calStar, { scale: 1, duration: 0.2, ease: "power2.out" }, 0.9);
      }
      if (svg) {
        tl.to(svg, { y: -2.2, duration: 0.22, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.24);
      }
      if (eyesOpen && eyesHappy) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.68)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.68);
      }
    } else if (effectiveMode === "opp-detail") {
      // OPPORTUNITY DETAIL: Scroll Unfurls + Trophy Seal Rises!
      const scroll = loader.querySelector("#panda-opp-scroll");
      const trophy = loader.querySelector("#panda-opp-trophy");
      if (scroll) window.gsap.set(scroll, { scaleY: 0.2, opacity: 0, transformOrigin: "50% 10%" });
      if (trophy) window.gsap.set(trophy, { y: 6, scale: 0.4, opacity: 0, transformOrigin: "50% 50%" });

      if (scroll) {
        tl.to(scroll, { scaleY: 1, opacity: 1, duration: 0.38, ease: "back.out(1.6)" }, 0.18);
      }
      if (trophy) {
        tl.to(trophy, { y: -1.5, scale: 1.2, opacity: 1, duration: 0.3, ease: "back.out(2.2)" }, 0.48)
          .to(trophy, { y: 0, scale: 1, duration: 0.22, ease: "sine.inOut" }, 0.78);
      }
      if (earL && earR) {
        tl.to(earL, { rotation: -10, transformOrigin: "80% 80%", duration: 0.16, yoyo: true, repeat: 3 }, 0.34)
          .to(earR, { rotation: 10, transformOrigin: "20% 80%", duration: 0.16, yoyo: true, repeat: 3 }, 0.34);
      }
      if (eyesOpen && eyesHappy) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.56)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.56);
      }
    } else if (isProfileMode) {
      // PROFILE / USER PROFILE: Cool Shades Slide On + Student ID Badge Pop + Verified Seal!
      const cardProp = loader.querySelector("#panda-profile-card");
      const seal = loader.querySelector("#panda-profile-seal");
      if (propProfileGlasses) window.gsap.set(propProfileGlasses, { y: -5, opacity: 0 });
      if (cardProp) window.gsap.set(cardProp, { x: 5, scale: 0.82, opacity: 0, transformOrigin: "50% 50%" });
      if (seal) window.gsap.set(seal, { scale: 0.2, opacity: 0, transformOrigin: "50% 50%" });

      if (propProfileGlasses) {
        tl.to(propProfileGlasses, { y: 0, opacity: 1, duration: 0.28, ease: "back.out(2)" }, 0.16);
      }
      if (cardProp) {
        tl.to(cardProp, { x: 0, scale: 1, opacity: 1, duration: 0.32, ease: "back.out(1.8)" }, 0.24);
      }
      if (seal) {
        tl.to(seal, { scale: 1.4, opacity: 1, duration: 0.24, ease: "back.out(2.4)" }, 0.56)
          .to(seal, { scale: 1, duration: 0.18, ease: "power2.out" }, 0.8);
      }
      if (headGroup) {
        tl.to(headGroup, { rotation: -4, duration: 0.2, ease: "sine.inOut" }, 0.26)
          .to(headGroup, { rotation: 0, duration: 0.25, ease: "power2.out" }, 0.65);
      }
    } else if (effectiveMode === "delete") {
      // DELETE: Tidy Broom Sweeping + Sparkles Fade
      const broom = loader.querySelector("#panda-delete-broom");
      const delSparks = loader.querySelectorAll(".del-spark");
      if (broom) window.gsap.set(broom, { rotation: -15, transformOrigin: "30% 25%" });
      window.gsap.set(delSparks, { opacity: 0, scale: 0.5 });

      if (broom) {
        tl.to(broom, { rotation: 22, duration: 0.18, yoyo: true, repeat: 4, ease: "sine.inOut" }, 0.18);
      }
      if (delSparks.length) {
        tl.to(delSparks, { opacity: 1, scale: 1.2, x: 4, y: -3, stagger: 0.08, duration: 0.28, yoyo: true, repeat: 1 }, 0.24);
      }
      if (svg) {
        tl.to(svg, { y: -1.8, duration: 0.18, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.2);
      }
    } else if (effectiveMode === "match") {
      // SMART MATCH: Sweeping Magnifier + Radar Beam + Scanning Pupils -> Match Lock Star!
      const lens = loader.querySelector("#panda-match-lens");
      const beam = loader.querySelector("#panda-match-beam");
      const star = loader.querySelector("#panda-match-star");
      if (lens) window.gsap.set(lens, { x: -4, y: 2, rotation: -10, transformOrigin: "30% 70%" });
      if (beam) window.gsap.set(beam, { opacity: 0, scaleX: 0.6, transformOrigin: "0% 50%" });
      if (star) window.gsap.set(star, { scale: 0.2, opacity: 0, transformOrigin: "50% 50%" });

      if (pupilL && pupilR) {
        tl.to([pupilL, pupilR], { x: 1.2, duration: 0.18, ease: "steps(2)" }, 0.16)
          .to([pupilL, pupilR], { x: -1.1, duration: 0.2, ease: "steps(2)" }, 0.36)
          .to([pupilL, pupilR], { x: 1.0, duration: 0.2, ease: "steps(2)" }, 0.6);
      }
      if (lens) {
        tl.to(lens, { x: 2, y: -2, rotation: 8, duration: 0.26, ease: "power2.inOut" }, 0.16)
          .to(lens, { x: -2, y: 1, rotation: -6, duration: 0.26, ease: "power2.inOut" }, 0.44)
          .to(lens, { x: 1.5, y: -1, rotation: 5, duration: 0.24, ease: "back.out(1.8)" }, 0.74);
      }
      if (beam) {
        tl.to(beam, { opacity: 0.9, scaleX: 1.15, duration: 0.26, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.2);
      }
      if (star) {
        tl.to(star, { scale: 1.38, opacity: 1, duration: 0.26, ease: "back.out(2.4)" }, 0.68)
          .to(star, { scale: 1.05, duration: 0.2, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.94);
      }
      if (eyesOpen && eyesHappy) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.72)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.72);
      }
      if (earL && earR) {
        tl.to(earL, { rotation: -8, transformOrigin: "80% 80%", duration: 0.16, yoyo: true, repeat: 3 }, 0.66)
          .to(earR, { rotation: 8, transformOrigin: "20% 80%", duration: 0.16, yoyo: true, repeat: 3 }, 0.66);
      }
    } else if (effectiveMode === "save") {
      // SAVE: Hugging Golden Bookmark Star + Flipping Deadline Hourglass!
      const star = loader.querySelector("#panda-save-star");
      const hourglass = loader.querySelector("#panda-save-hourglass");
      const sandTop = loader.querySelector("#hg-sand-top");
      const sandBot = loader.querySelector("#hg-sand-bot");

      if (star) window.gsap.set(star, { y: 2, scale: 0.9, transformOrigin: "50% 50%" });
      if (hourglass) window.gsap.set(hourglass, { rotation: 0, transformOrigin: "50% 50%" });
      if (sandTop) window.gsap.set(sandTop, { scaleY: 1, transformOrigin: "50% 100%" });
      if (sandBot) window.gsap.set(sandBot, { scaleY: 0.3, transformOrigin: "50% 100%" });

      if (star) {
        tl.to(star, { y: -2, scale: 1.08, duration: 0.26, ease: "back.out(1.8)" }, 0.16)
          .to(star, { y: 0, scale: 1, duration: 0.22, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.42);
      }
      if (hourglass) {
        tl.to(hourglass, { rotation: 180, duration: 0.44, ease: "power2.inOut" }, 0.2)
          .to(hourglass, { rotation: 360, duration: 0.44, ease: "power2.inOut" }, 0.74);
      }
      if (sandTop && sandBot) {
        tl.to(sandTop, { scaleY: 0.15, duration: 0.36, ease: "power1.in" }, 0.22)
          .to(sandBot, { scaleY: 1, duration: 0.38, ease: "power1.out" }, 0.22)
          .to(sandTop, { scaleY: 1, duration: 0.08 }, 0.7)
          .to(sandBot, { scaleY: 0.3, duration: 0.08 }, 0.7)
          .to(sandTop, { scaleY: 0.15, duration: 0.36, ease: "power1.in" }, 0.8)
          .to(sandBot, { scaleY: 1, duration: 0.38, ease: "power1.out" }, 0.8);
      }
      if (svg) {
        tl.to(svg, { rotation: -3, duration: 0.22, ease: "sine.inOut" }, 0.22)
          .to(svg, { rotation: 3, duration: 0.22, ease: "sine.inOut" }, 0.44)
          .to(svg, { rotation: 0, duration: 0.22, ease: "power2.out" }, 0.7);
      }
      if (eyesOpen && eyesHappy) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.44)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.44);
      }
    } else if (effectiveMode === "sleep") {
      // DARK MODE: Panda Yawns -> Lies Down onto Pillow -> Pulls Blanket Up (Only Head Visible!) -> zzZZ!
      const moon = loader.querySelector("#panda-sleep-moon");
      const sleepStars = loader.querySelectorAll(".sleep-star");
      const zChars = loader.querySelectorAll(".panda-sleep-z");
      if (moon) window.gsap.set(moon, { y: 5, scale: 0.65, opacity: 0, transformOrigin: "50% 50%" });
      window.gsap.set(sleepStars, { scale: 0.3, opacity: 0 });
      window.gsap.set(zChars, { y: 5, x: -2, opacity: 0, scale: 0.65 });
      if (charRoot) window.gsap.set(charRoot, { x: -1, y: -1, rotation: 0, scaleY: 1 });
      if (headGroup) window.gsap.set(headGroup, { rotation: 0, transformOrigin: "50% 80%" });
      if (bodyGroup) window.gsap.set(bodyGroup, { scaleY: 1, scaleX: 1, y: 0, opacity: 1, transformOrigin: "50% 0%" });
      if (bedBlanket) window.gsap.set(bedBlanket, { y: 6.2, scaleY: 0.36, opacity: 0.96, transformOrigin: "50% 100%" });

      if (moon) {
        tl.to(moon, { y: 0, scale: 1.08, opacity: 1, duration: 0.48, ease: "back.out(1.8)" }, 0.12);
      }
      if (sleepStars.length) {
        tl.to(sleepStars, { scale: 1.15, opacity: 1, duration: 0.36, stagger: 0.08 }, 0.18);
      }
      if (pupilL && pupilR) {
        tl.to([pupilL, pupilR], { y: 0.8, duration: 0.18, ease: "power1.inOut" }, 0.14);
      }
      if (mouthClosed && mouthOpen) {
        tl.to(mouthClosed, { opacity: 0, duration: 0.06 }, 0.14)
          .to(mouthOpen, { opacity: 1, scaleY: 1.35, duration: 0.18, ease: "power2.out" }, 0.14)
          .to(mouthOpen, { opacity: 0, scaleY: 0.5, duration: 0.14 }, 0.42)
          .to(mouthClosed, { opacity: 1, duration: 0.06 }, 0.44);
      }
      if (charRoot) {
        tl.to(
          charRoot,
          { x: -1.5, y: 3.4, rotation: 0, scaleY: 1, duration: 0.42, ease: "power2.inOut" },
          0.3
        );
      }
      if (headGroup) {
        tl.to(headGroup, { rotation: -9, duration: 0.42, ease: "power2.inOut" }, 0.3);
      }
      if (bodyGroup) {
        tl.to(bodyGroup, { scaleY: 0.45, scaleX: 0.85, y: 0.6, duration: 0.36, ease: "power2.inOut" }, 0.3)
          .to(bodyGroup, { opacity: 0, duration: 0.14 }, 0.46);
      }
      if (bedBlanket) {
        tl.to(
          bedBlanket,
          { y: 0, scaleY: 1, opacity: 1, duration: 0.42, ease: "power2.out" },
          0.32
        );
      }
      if (eyesOpen && eyesSleep) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.12 }, 0.5)
          .to(eyesSleep, { opacity: 1, duration: 0.16 }, 0.52);
      }
      if (earL && earR) {
        tl.to(earL, { rotation: -6, transformOrigin: "80% 80%", duration: 0.35 }, 0.44)
          .to(earR, { rotation: 6, transformOrigin: "20% 80%", duration: 0.35 }, 0.44);
      }
      if (zChars.length) {
        tl.to(
          zChars,
          { y: -5, x: 2, opacity: 1, scale: 1.12, duration: 0.52, stagger: 0.12, ease: "power1.out" },
          0.58
        ).to(zChars, { y: -11, x: 4, opacity: 0.38, duration: 0.36, stagger: 0.08 }, 1.16);
      }
    } else if (effectiveMode === "wake") {
      // LIGHT MODE: Starts Tucked In Bed -> Sun Rises -> Blanket Folds Down -> Panda Pops Up & Stretches!
      const sun = loader.querySelector("#panda-wake-sun");
      const sparks = loader.querySelectorAll(".wake-spark");
      if (sun) window.gsap.set(sun, { y: 10, scale: 0.6, opacity: 0, rotation: -22, transformOrigin: "50% 50%" });
      if (charRoot) window.gsap.set(charRoot, { x: -1.5, y: 3.4, rotation: 0, scaleY: 1 });
      if (headGroup) window.gsap.set(headGroup, { rotation: -9, transformOrigin: "50% 80%" });
      if (bodyGroup) window.gsap.set(bodyGroup, { scaleY: 0.45, scaleX: 0.85, y: 0.6, opacity: 0, transformOrigin: "50% 0%" });
      if (bedBlanket) window.gsap.set(bedBlanket, { y: 0, scaleY: 1, opacity: 1, transformOrigin: "50% 100%" });
      if (wakePaws) window.gsap.set(wakePaws, { y: 3, opacity: 0 });
      window.gsap.set(sparks, { scale: 0.3, opacity: 0 });

      if (sun) {
        tl.to(sun, { y: 0, scale: 1.12, opacity: 1, rotation: 24, duration: 0.56, ease: "back.out(1.7)" }, 0.12);
      }
      if (bedBlanket) {
        tl.to(bedBlanket, { y: 6.2, scaleY: 0.36, opacity: 0.94, duration: 0.38, ease: "power2.inOut" }, 0.24);
      }
      if (bodyGroup) {
        tl.to(bodyGroup, { opacity: 1, duration: 0.14 }, 0.26)
          .to(bodyGroup, { scaleY: 1, scaleX: 1, y: 0, duration: 0.38, ease: "back.out(1.6)" }, 0.28);
      }
      if (headGroup) {
        tl.to(headGroup, { rotation: 0, duration: 0.36, ease: "back.out(1.6)" }, 0.28);
      }
      if (charRoot) {
        tl.to(charRoot, { x: 0.3, y: -2.8, rotation: 0, scaleY: 1.04, duration: 0.42, ease: "back.out(1.9)" }, 0.28)
          .to(charRoot, { x: 0, y: 0, scaleY: 1, duration: 0.24, ease: "bounce.out" }, 0.74);
      }
      if (wakePaws) {
        tl.to(wakePaws, { opacity: 1, y: -2, duration: 0.22, ease: "back.out(2)" }, 0.36)
          .to(wakePaws, { y: 0, opacity: 0.85, duration: 0.26, ease: "power2.out" }, 0.68);
      }
      if (mouthClosed && mouthOpen) {
        tl.to(mouthClosed, { opacity: 0, duration: 0.06 }, 0.32)
          .to(mouthOpen, { opacity: 1, scaleY: 1.2, duration: 0.18 }, 0.32)
          .to(mouthOpen, { opacity: 0, scaleY: 0.5, duration: 0.14 }, 0.58)
          .to(mouthClosed, { opacity: 1, duration: 0.06 }, 0.6);
      }
      if (eyesSleep && eyesOpen && eyesHappy) {
        tl.to(eyesSleep, { opacity: 0, duration: 0.1 }, 0.44)
          .to(eyesOpen, { opacity: 1, duration: 0.12 }, 0.46)
          .to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.84)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.84);
      }
      if (earL && earR) {
        tl.to(earL, { rotation: -12, transformOrigin: "80% 80%", duration: 0.14, yoyo: true, repeat: 3 }, 0.46)
          .to(earR, { rotation: 12, transformOrigin: "20% 80%", duration: 0.14, yoyo: true, repeat: 3 }, 0.46);
      }
      if (sparks.length) {
        tl.to(sparks, { scale: 1.35, opacity: 1, y: -4, duration: 0.36, stagger: 0.08 }, 0.5)
          .to(sparks, { opacity: 0, duration: 0.24 }, 1.28);
      }
    }

    // Shared happy blush & floating hearts burst
    if (blushL && blushR && effectiveMode !== "sleep") {
      tl.to([blushL, blushR], { opacity: 1, scale: 1.25, duration: 0.28, yoyo: true, repeat: 2 }, 0.42);
    }
    if (hearts.length && effectiveMode !== "sleep") {
      tl.to(
        hearts,
        {
          y: -26,
          scale: 1.15,
          opacity: 1,
          duration: 0.45,
          stagger: 0.1,
          ease: "back.out(2)"
        },
        0.44
      ).to(hearts, { y: -40, opacity: 0, duration: 0.26, stagger: 0.08 }, 1.05);
    }

    // 3. Progress bar fill & readable hold before switching/navigating
    const callbackTime = isBedMode ? 0.78 : Math.max(1.1, 0.16 + holdDelay);
    const exitTime = isBedMode ? 1.58 : callbackTime + 0.12;
    if (progressBar) {
      tl.to(
        progressBar,
        { scaleX: 1, duration: Math.max(0.85, exitTime - 0.1), ease: "power2.inOut" },
        0.08
      );
    }

    tl.add(() => {
      if (typeof onMidpointCallback === "function") {
        onMidpointCallback();
      }
    }, callbackTime);

    // 4. Smooth exit (skipped when keepOpen is true for full page navigations)
    if (!keepOpen) {
      tl.to(card, { scale: 0.94, y: -14, opacity: 0, duration: 0.22, ease: "power2.in" }, exitTime)
        .to(loader, { opacity: 0, duration: 0.18, ease: "power2.in" }, exitTime + 0.02);
    }
  }

  function playPandaSatayTransition(labelText, onMidpointCallback, options = {}) {
    playPandaTransition("explore", labelText, onMidpointCallback, options);
  }

  function navigateWithPanda(url, mode = "explore", labelText, subtitleText) {
    if (!url || isPageNavigating) return;
    isPageNavigating = true;
    playPandaTransition(
      mode,
      labelText || "Nyam nyam... Memuat halaman",
      () => {
        window.location.href = url;
      },
      {
        subtitle: subtitleText,
        keepOpen: true,
        holdDelay: 1.5
      }
    );
  }

  let pageLinksBound = false;
  function initPageLinkTransitions() {
    if (pageLinksBound) return;
    pageLinksBound = true;

    window.addEventListener("pageshow", () => {
      isPageNavigating = false;
      clearTimeout(fallbackPandaTimer);
      const nativeLoader = document.getElementById("panda-loader");
      const fallbackLoader = document.getElementById("sinfo-fallback-panda-loader");
      if (nativeLoader) {
        nativeLoader.classList.add("hidden");
        nativeLoader.classList.remove("panda-css-animate");
      }
      if (fallbackLoader) {
        fallbackLoader.classList.add("hidden");
        fallbackLoader.classList.remove("panda-css-animate");
      }
    });

    document.addEventListener("click", (e) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = e.target && typeof e.target.closest === "function" ? e.target.closest("a[href]") : null;
      if (!anchor) return;
      if (anchor.hasAttribute("download")) return;
      const targetAttr = (anchor.getAttribute("target") || "").toLowerCase();
      if (targetAttr && targetAttr !== "_self") return;

      const rawHref = (anchor.getAttribute("href") || "").trim();
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:") || rawHref.startsWith("javascript:")) {
        return;
      }

      let resolved;
      try {
        resolved = new URL(rawHref, window.location.href);
      } catch (_err) {
        return;
      }

      if (resolved.origin !== window.location.origin) return;
      // Same page hash-only jump should stay normal smooth scroll
      if (resolved.pathname === window.location.pathname && resolved.search === window.location.search) {
        return;
      }

      e.preventDefault();

      const destPath = resolved.pathname.toLowerCase();
      let mode = "explore";
      let title = "Nyam nyam... Membuka Halaman";
      let sub = "Lagi makan sate sambil menyiapkan halaman tujuanmu...";

      if (destPath.includes("claudeholic")) {
        mode = "explore";
        title = "Nyam nyam... Mengenal Tim Claude Holic";
        sub = "Lagi makan sate sambil menuju halaman tim kreator di balik SI INFO!";
      } else if (destPath.endsWith("/") || destPath.endsWith("/index.html") || destPath.includes("index.html")) {
        mode = "explore";
        title = "Nyam nyam... Menuju SI INFO";
        sub = "Lagi makan sate sambil menyiapkan ruang peluang & kolaborasi mahasiswa!";
      }

      navigateWithPanda(resolved.href, mode, title, sub);
    });
  }

  // -------------------------------------------------------------------
  // 8. HERO CORNER PIXEL PANDA COMPANION (LAPTOP SEARCH -> IDLE SLEEP)
  // -------------------------------------------------------------------
  function initHeroPandaCompanion() {
    const companion = document.getElementById("hero-panda-companion");
    if (!companion) return;

    const body = document.getElementById("hero-panda-body");
    const pawL = document.getElementById("hp-paw-l");
    const pawR = document.getElementById("hp-paw-r");
    const eyesAwake = document.getElementById("hp-eyes-awake");
    const eyesSleep = document.getElementById("hp-eyes-sleep");
    const screenGlow = document.getElementById("hp-screen-glow");
    const screenBars = companion.querySelectorAll(".hp-screen-bar");
    const zzzWrap = companion.querySelector(".hero-panda-zzz");
    const zzzChars = companion.querySelectorAll(".zzz-char");
    const bubbleEl = document.getElementById("hero-panda-bubble");
    const statusEl = document.getElementById("hero-panda-status");
    const earL = document.getElementById("hp-ear-l");
    const earR = document.getElementById("hp-ear-r");

    let activeLoop = null;
    let sleepLoop = null;
    let idleTimer = null;
    let statusTimer = null;
    let isSleeping = false;

    const searchStatuses = [
      "Lagi cari info lomba nih...",
      "Cek jadwal workshop seru...",
      "Nyiapin Team Room baru...",
      "Ngintip peluang kampus..."
    ];
    let statusIndex = 0;

    function setBubbleMessage(text, sleeping = false) {
      if (bubbleEl) {
        bubbleEl.classList.toggle("is-sleeping", Boolean(sleeping));
        if (!prefersReducedMotion && hasGsap()) {
          window.gsap.fromTo(
            bubbleEl,
            { scale: 0.92, y: 3 },
            { scale: 1, y: 0, duration: 0.24, ease: "back.out(1.8)", overwrite: "auto" }
          );
        }
      }
      if (statusEl) statusEl.textContent = text;
    }

    function clearLoops() {
      if (activeLoop) {
        activeLoop.kill();
        activeLoop = null;
      }
      if (sleepLoop) {
        sleepLoop.kill();
        sleepLoop = null;
      }
      clearInterval(statusTimer);
    }

    function enterSearchingState(customMessage = null) {
      if (!isSleeping && activeLoop) {
        if (customMessage) setBubbleMessage(customMessage, false);
        return;
      }
      isSleeping = false;
      clearLoops();

      setBubbleMessage(customMessage || searchStatuses[statusIndex % searchStatuses.length], false);
      statusTimer = setInterval(() => {
        if (isSleeping) return;
        statusIndex = (statusIndex + 1) % searchStatuses.length;
        setBubbleMessage(searchStatuses[statusIndex], false);
      }, 3000);

      if (prefersReducedMotion || !hasGsap()) {
        if (eyesAwake) eyesAwake.style.opacity = "1";
        if (eyesSleep) eyesSleep.style.opacity = "0";
        if (zzzWrap) zzzWrap.style.opacity = "0";
        return;
      }

      window.gsap.set(zzzWrap, { opacity: 0 });
      window.gsap.set(eyesAwake, { opacity: 1 });
      window.gsap.set(eyesSleep, { opacity: 0 });
      window.gsap.to(body, {
        rotation: 0,
        y: 0,
        scaleY: 1,
        duration: 0.35,
        ease: "back.out(1.7)"
      });

      const tl = window.gsap.timeline({ repeat: -1 });
      activeLoop = tl;

      // Fast alternating paw typing + screen search pulse + blink
      tl.to(pawL, { y: -1.6, duration: 0.12, yoyo: true, repeat: 5, ease: "steps(2)" }, 0)
        .to(pawR, { y: -1.6, duration: 0.12, yoyo: true, repeat: 5, ease: "steps(2)" }, 0.06)
        .to(body, { y: -0.7, duration: 0.18, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0)
        .to(screenGlow, { opacity: 0.48, duration: 0.36, yoyo: true, repeat: 2, ease: "sine.inOut" }, 0)
        .to(screenBars, { scaleX: 0.65, transformOrigin: "0% 50%", stagger: 0.12, duration: 0.25, yoyo: true, repeat: 1 }, 0.1)
        .to(earL, { rotation: -6, transformOrigin: "80% 80%", duration: 0.16, yoyo: true, repeat: 1 }, 0.5)
        .to(earR, { rotation: 6, transformOrigin: "20% 80%", duration: 0.16, yoyo: true, repeat: 1 }, 0.5)
        .to(eyesAwake, { opacity: 0, duration: 0.06 }, 1.15)
        .to(eyesAwake, { opacity: 1, duration: 0.08 }, 1.26);
    }

    function enterSleepState() {
      const heroView = document.getElementById("hero-view");
      if (heroView && heroView.classList.contains("hidden")) return;
      if (isSleeping) return;
      isSleeping = true;
      clearLoops();

      setBubbleMessage("Zzz... ketiduran di depan laptop...", true);

      if (prefersReducedMotion || !hasGsap()) {
        if (eyesAwake) eyesAwake.style.opacity = "0";
        if (eyesSleep) eyesSleep.style.opacity = "1";
        if (zzzWrap) zzzWrap.style.opacity = "1";
        return;
      }

      window.gsap.to(pawL, { y: 0.5, duration: 0.3 });
      window.gsap.to(pawR, { y: 0.5, duration: 0.3 });
      window.gsap.to(screenGlow, { opacity: 0.08, duration: 0.6 });
      window.gsap.to(eyesAwake, { opacity: 0, duration: 0.22 });
      window.gsap.to(eyesSleep, { opacity: 1, duration: 0.25 });
      window.gsap.to(zzzWrap, { opacity: 1, duration: 0.4 });

      // Gentle nodding off & slow breathing + floating Zzz
      const tl = window.gsap.timeline({ repeat: -1 });
      sleepLoop = tl;

      tl.to(
        body,
        {
          rotation: -3.5,
          y: 1.2,
          scaleY: 0.96,
          transformOrigin: "50% 90%",
          duration: 1.5,
          yoyo: true,
          repeat: 1,
          ease: "sine.inOut"
        },
        0
      );

      if (zzzChars.length) {
        tl.fromTo(
          zzzChars,
          { y: 6, x: 0, opacity: 0, scale: 0.7 },
          {
            y: -14,
            x: 6,
            opacity: 1,
            scale: 1.05,
            duration: 1.35,
            stagger: 0.32,
            ease: "sine.out"
          },
          0
        ).to(
          zzzChars,
          { opacity: 0, y: -22, duration: 0.55, stagger: 0.32 },
          1.35
        );
      }
    }

    function resetIdleTimer(customMessage = null) {
      clearTimeout(idleTimer);
      if (isSleeping) {
        enterSearchingState(customMessage || "Eh kebangun! Lanjut cari info yuk!");
      } else if (customMessage) {
        setBubbleMessage(customMessage, false);
      }
      idleTimer = setTimeout(enterSleepState, 7000);
    }

    enterSearchingState();
    idleTimer = setTimeout(enterSleepState, 7000);

    companion.addEventListener("click", () => {
      resetIdleTimer("Halo! Klik tombol Explore di atas yuk!");
    });

    // Contextual speech bubble reactions on hero actions
    document.querySelectorAll("[data-hero-cat]").forEach((btn) => {
      btn.addEventListener("pointerenter", () => {
        resetIdleTimer(`Mau lihat info ${btn.dataset.heroCat}?`);
      });
    });

    document.getElementById("hero-google-btn")?.addEventListener("pointerenter", () => {
      resetIdleTimer("Masuk Google biar bisa buka Team Room!");
    });

    document.getElementById("hero-explore-btn")?.addEventListener("pointerenter", () => {
      resetIdleTimer("Yuk jelajahi peluang di Explore!");
    });

    document.querySelectorAll("[data-jump-tab]").forEach((card) => {
      card.addEventListener("pointerenter", () => {
        const tab = card.dataset.jumpTab;
        const msgMap = {
          explore: "Lagi siapin daftar info Explore!",
          rooms: "Mau bikin tim baru di Team Rooms?",
          match: "Cari rekan tim lewat Smart Match!",
          save: "Simpan lomba favoritmu biar gak lupa!"
        };
        resetIdleTimer(msgMap[tab] || null);
      });
    });

    ["pointermove", "keydown", "scroll", "touchstart"].forEach((evt) => {
      window.addEventListener(
        evt,
        () => {
          const heroView = document.getElementById("hero-view");
          if (heroView && !heroView.classList.contains("hidden")) {
            resetIdleTimer();
          }
        },
        { passive: true }
      );
    });
  }

  // -------------------------------------------------------------------
  // 9. PINNED HORIZONTAL SCROLL + ALTERNATING HOVER ("LOMBA LAINNYA")
  // -------------------------------------------------------------------
  let oppPinnedCleanup = null;
  let oppPinnedRefreshFn = null;

  function destroyOppOtherPinnedScroll() {
    if (typeof oppPinnedCleanup === "function") {
      oppPinnedCleanup();
      oppPinnedCleanup = null;
    }
    oppPinnedRefreshFn = null;
  }

  function initOppOtherPinnedScroll() {
    destroyOppOtherPinnedScroll();

    const section = document.getElementById("opp-other-pinned-section");
    const stage = section ? section.querySelector(".opp-other-pinned-stage") : null;
    const viewport = document.getElementById("opp-other-viewport");
    const track = document.getElementById("opp-other-track");
    const counterEl = document.getElementById("opp-other-active-counter");
    const fillEl = document.getElementById("opp-other-progress-fill");
    const prevBtn = document.getElementById("opp-other-prev-btn");
    const nextBtn = document.getElementById("opp-other-next-btn");
    const dotBtns = Array.from(document.querySelectorAll("[data-opp-dot-idx]"));

    if (!section || !stage || !viewport || !track) return;

    const cards = Array.from(track.querySelectorAll(".opp-other-card"));
    if (!cards.length) return;

    let currentIdx = 0;

    const setActiveHoverIndex = (idx) => {
      const clamped = Math.max(0, Math.min(cards.length - 1, idx));
      currentIdx = clamped;
      cards.forEach((c, i) => {
        c.classList.toggle("is-scroll-hovered", i === clamped);
      });
      dotBtns.forEach((d, i) => {
        d.classList.toggle("active", i === clamped);
      });
      if (counterEl) {
        counterEl.textContent = `${clamped + 1} / ${cards.length}`;
      }
      if (prevBtn) prevBtn.disabled = clamped === 0;
      if (nextBtn) nextBtn.disabled = clamped === cards.length - 1;
    };

    setActiveHoverIndex(0);
    if (fillEl) fillEl.style.transform = "scaleX(0.08)";

    if (prefersReducedMotion) {
      section.classList.add("is-fallback-horizontal");
      section.style.minHeight = "";
      return;
    }

    section.classList.remove("is-fallback-horizontal");
    if (hasGsap()) {
      window.gsap.set(track, { x: 0 });
    } else {
      track.style.transform = "translate3d(0, 0, 0)";
    }

    const xTo = hasGsap()
      ? window.gsap.quickTo(track, "x", { duration: 0.24, ease: "power2.out" })
      : (val) => {
          track.style.transform = `translate3d(${val}px, 0, 0)`;
        };

    const getTrackBounds = () => {
      const vpCenter = viewport.clientWidth / 2;
      const firstCard = cards[0];
      const lastCard = cards[cards.length - 1];
      const firstCenter = firstCard.offsetLeft + firstCard.offsetWidth / 2;
      const lastCenter = lastCard.offsetLeft + lastCard.offsetWidth / 2;
      const startX = vpCenter - firstCenter;
      const endX = vpCenter - lastCenter;
      return { startX, endX, travelPx: Math.abs(startX - endX) };
    };

    const getScrollTravel = () => {
      const { travelPx } = getTrackBounds();
      return Math.max(travelPx + 180, cards.length * 180, 520);
    };

    const syncSectionHeight = () => {
      const stageHeight = stage.offsetHeight || 520;
      const travel = getScrollTravel();
      section.style.minHeight = `${Math.round(stageHeight + travel)}px`;
    };

    const getPinBounds = () => {
      const rect = section.getBoundingClientRect();
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docTop = scrollY + rect.top;
      const stickyTop = parseFloat(window.getComputedStyle(stage).top) || 80;
      const pinStartY = Math.max(0, docTop - stickyTop);
      const maxDocScroll = Math.max(
        pinStartY + 1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const naturalEndY = docTop + section.offsetHeight - stickyTop - stage.offsetHeight;
      const pinEndY = Math.max(pinStartY + 1, Math.min(maxDocScroll, naturalEndY));
      return { pinStartY, pinEndY, scrollY, rect };
    };

    const updatePinnedProgress = () => {
      const { pinStartY, pinEndY, scrollY, rect } = getPinBounds();
      const denom = Math.max(1, pinEndY - pinStartY);
      const p = Math.max(0, Math.min(1, (scrollY - pinStartY) / denom));

      const { startX, endX } = getTrackBounds();
      const targetX = startX + p * (endX - startX);
      xTo(targetX);

      const isPinnedInView =
        scrollY >= pinStartY - 80 &&
        scrollY <= pinEndY + 80 &&
        rect.bottom > 120 &&
        rect.top < window.innerHeight - 100;
      section.classList.toggle("is-pinned-active", isPinnedInView);
      document.body.classList.toggle("opp-pinned-bg-pressed", isPinnedInView);

      const activeIdx =
        cards.length <= 1 ? 0 : Math.min(cards.length - 1, Math.round(p * (cards.length - 1)));
      setActiveHoverIndex(activeIdx);

      if (fillEl) {
        fillEl.style.transform = `scaleX(${Math.max(0.08, p).toFixed(3)})`;
      }
    };

    const scrollToCardIndex = (targetIdx) => {
      const clamped = Math.max(0, Math.min(cards.length - 1, targetIdx));
      const { pinStartY, pinEndY } = getPinBounds();
      const ratio = cards.length <= 1 ? 0 : clamped / (cards.length - 1);
      const targetY = Math.round(pinStartY + ratio * (pinEndY - pinStartY));
      if (lenisInstance) {
        lenisInstance.scrollTo(targetY, { duration: 0.65 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    };

    const onPrevClick = () => scrollToCardIndex(currentIdx - 1);
    const onNextClick = () => scrollToCardIndex(currentIdx + 1);
    prevBtn?.addEventListener("click", onPrevClick);
    nextBtn?.addEventListener("click", onNextClick);

    const dotHandlers = [];
    dotBtns.forEach((btn) => {
      const handler = () => scrollToCardIndex(Number(btn.dataset.oppDotIdx || 0));
      btn.addEventListener("click", handler);
      dotHandlers.push([btn, handler]);
    });

    const onScrollOrResize = () => {
      updatePinnedProgress();
    };

    const onResize = () => {
      syncSectionHeight();
      updatePinnedProgress();
    };

    syncSectionHeight();
    updatePinnedProgress();

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    if (lenisInstance && typeof lenisInstance.on === "function") {
      lenisInstance.on("scroll", onScrollOrResize);
    }

    oppPinnedRefreshFn = () => {
      syncSectionHeight();
      updatePinnedProgress();
    };

    // Re-measure right after fonts/layout settle
    requestAnimationFrame(() => {
      syncSectionHeight();
      updatePinnedProgress();
    });

    oppPinnedCleanup = () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onResize);
      if (lenisInstance && typeof lenisInstance.off === "function") {
        lenisInstance.off("scroll", onScrollOrResize);
      }
      prevBtn?.removeEventListener("click", onPrevClick);
      nextBtn?.removeEventListener("click", onNextClick);
      dotHandlers.forEach(([btn, handler]) => btn.removeEventListener("click", handler));
      if (hasGsap()) {
        window.gsap.killTweensOf(track);
      }
      section.classList.remove("is-pinned-active");
      document.body.classList.remove("opp-pinned-bg-pressed");
      section.style.minHeight = "";
    };
  }

  // Export global motion API
  window.SinfoMotion = {
    initSmoothScroll,
    scrollToTopImmediate,
    setSmoothScrollPaused,
    initWordReveals,
    revealWordsNow,
    animateCards,
    initSvgLines,
    bindProximityCards,
    initHeroEntrance,
    initHeroPandaCompanion,
    playPandaTransition,
    playPandaSatayTransition,
    navigateWithPanda,
    initPageLinkTransitions,
    initOppOtherPinnedScroll,
    destroyOppOtherPinnedScroll,
    refreshScrollTrigger: () => {
      if (typeof oppPinnedRefreshFn === "function") oppPinnedRefreshFn();
      if (hasScrollTrigger()) window.ScrollTrigger.refresh();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPageLinkTransitions);
  } else {
    initPageLinkTransitions();
  }
})();
