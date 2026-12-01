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

  function playPandaTransition(mode = "explore", labelText, onMidpointCallback) {
    // Backwards-compatible signature: playPandaTransition(labelText, callback)
    if (typeof labelText === "function" && !onMidpointCallback) {
      onMidpointCallback = labelText;
      labelText = mode;
      mode = "explore";
    }

    const activeMode = ["rooms", "match", "save", "sleep", "wake"].includes(mode)
      ? mode
      : "explore";
    const loader = document.getElementById("panda-loader");
    const label = document.getElementById("panda-loader-label");
    const subLabel = document.getElementById("panda-loader-sub");
    const bubble = document.getElementById("panda-loader-bubble");
    const card = loader ? loader.querySelector(".panda-loader-card") : null;

    if (!loader) {
      if (typeof onMidpointCallback === "function") onMidpointCallback();
      return;
    }

    const modeSubtitles = {
      explore: "Nyam nyam~ Lagi makan sate sambil siapin info terbaru!",
      rooms: "Ayo kumpul! Lagi ngibarin bendera & buka ruang diskusi tim...",
      match: "Lagi nyecan radar buat nyariin rekan tim yang paling cocok...",
      save: "Tenang! Lagi ngejagain info simpanan & hitung mundur deadline...",
      sleep: "Hoaaam... Mata panda mulai merem dulu ya di Dark Mode zZz...",
      wake: "Hoaaam... Selamat pagi! Panda bangun segar di Light Mode ☀"
    };

    if (label) label.textContent = labelText || "Memuat ruang...";
    if (subLabel) subLabel.textContent = modeSubtitles[activeMode];
    loader.classList.remove("hidden");

    if (card) {
      card.classList.remove(
        "mode-explore",
        "mode-rooms",
        "mode-match",
        "mode-save",
        "mode-sleep",
        "mode-wake"
      );
      card.classList.add(`mode-${activeMode}`);
    }

    if (prefersReducedMotion || !hasGsap() || !card) {
      setTimeout(() => {
        if (typeof onMidpointCallback === "function") onMidpointCallback();
        loader.classList.add("hidden");
      }, 450);
      return;
    }

    if (activePandaTl) {
      activePandaTl.kill();
    }

    const svg = document.getElementById("panda-satay-svg");
    const charRoot = document.getElementById("panda-char-root");
    const headGroup = document.getElementById("panda-head-group");
    const bodyGroup = document.getElementById("panda-body-group");
    const tabGround = document.getElementById("panda-tab-ground");
    const bedBack = document.getElementById("panda-bed-back");
    const bedBlanket = document.getElementById("panda-bed-blanket");
    const wakePaws = document.getElementById("panda-wake-paws");
    const earL = document.getElementById("panda-ear-l");
    const earR = document.getElementById("panda-ear-r");
    const eyesOpen = document.getElementById("panda-eyes-open");
    const eyesHappy = document.getElementById("panda-eyes-happy");
    const eyesSleep = document.getElementById("panda-eyes-sleep");
    const pupilL = document.getElementById("panda-pupil-l");
    const pupilR = document.getElementById("panda-pupil-r");
    const mouthOpen = document.getElementById("panda-mouth-open");
    const mouthClosed = document.getElementById("panda-mouth-closed");
    const blushL = document.getElementById("panda-blush-l");
    const blushR = document.getElementById("panda-blush-r");
    const hearts = loader.querySelectorAll(".panda-heart-pop");
    const steamWrap = document.getElementById("satay-steam");
    const steamBars = loader.querySelectorAll(".satay-steam span");
    const progressBar = document.getElementById("panda-progress-fill");
    const auraRing = loader.querySelector(".panda-aura-ring");

    // Mode props
    const propSatay = document.getElementById("panda-prop-satay");
    const propRooms = document.getElementById("panda-prop-rooms");
    const propMatch = document.getElementById("panda-prop-match");
    const propSave = document.getElementById("panda-prop-save");
    const propSleep = document.getElementById("panda-prop-sleep");
    const propWake = document.getElementById("panda-prop-wake");

    const isBedMode = activeMode === "sleep" || activeMode === "wake";

    // Reset all prop groups visibility & positions
    if (propSatay) window.gsap.set(propSatay, { opacity: activeMode === "explore" ? 1 : 0 });
    if (propRooms) window.gsap.set(propRooms, { opacity: activeMode === "rooms" ? 1 : 0 });
    if (propMatch) window.gsap.set(propMatch, { opacity: activeMode === "match" ? 1 : 0 });
    if (propSave) window.gsap.set(propSave, { opacity: activeMode === "save" ? 1 : 0 });
    if (propSleep) window.gsap.set(propSleep, { opacity: activeMode === "sleep" ? 1 : 0 });
    if (propWake) window.gsap.set(propWake, { opacity: activeMode === "wake" ? 1 : 0 });
    if (tabGround) window.gsap.set(tabGround, { opacity: isBedMode ? 0 : 0.65 });
    if (bedBack) window.gsap.set(bedBack, { opacity: isBedMode ? 1 : 0 });
    if (bedBlanket) window.gsap.set(bedBlanket, { opacity: isBedMode ? 1 : 0, y: 0, scaleY: 1, transformOrigin: "50% 100%" });
    if (wakePaws) window.gsap.set(wakePaws, { opacity: 0, y: 0 });
    if (steamWrap) steamWrap.style.display = activeMode === "explore" ? "flex" : "none";

    window.gsap.set(loader, { opacity: 0 });
    window.gsap.set(card, { scale: 0.88, y: 20, opacity: 0 });
    if (bubble) window.gsap.set(bubble, { scale: 0.72, y: 10, opacity: 0, transformOrigin: "50% 100%" });
    if (svg) window.gsap.set(svg, { x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0 });
    if (charRoot) window.gsap.set(charRoot, { x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0, transformOrigin: "50% 75%" });
    if (headGroup) window.gsap.set(headGroup, { x: 0, y: 0, rotation: 0, transformOrigin: "50% 80%" });
    if (bodyGroup) window.gsap.set(bodyGroup, { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1, transformOrigin: "50% 0%" });
    if (eyesOpen) window.gsap.set(eyesOpen, { opacity: activeMode === "wake" ? 0 : 1 });
    if (eyesHappy) window.gsap.set(eyesHappy, { opacity: 0 });
    if (eyesSleep) window.gsap.set(eyesSleep, { opacity: activeMode === "wake" ? 1 : 0 });
    if (pupilL) window.gsap.set(pupilL, { x: 0, y: 0 });
    if (pupilR) window.gsap.set(pupilR, { x: 0, y: 0 });
    if (mouthOpen) window.gsap.set(mouthOpen, { opacity: 0, scaleY: 0.5, transformOrigin: "50% 50%" });
    if (mouthClosed) window.gsap.set(mouthClosed, { opacity: 1 });
    if (progressBar) window.gsap.set(progressBar, { scaleX: 0, transformOrigin: "0% 50%" });
    window.gsap.set(hearts, { y: 8, scale: 0.4, opacity: 0 });

    const tl = window.gsap.timeline({
      onComplete: () => {
        loader.classList.add("hidden");
        activePandaTl = null;
      }
    });
    activePandaTl = tl;

    // 1. Entrance + Speech Bubble Pop
    tl.to(loader, { opacity: 1, duration: 0.18, ease: "power2.out" }, 0)
      .to(card, { scale: 1, y: 0, opacity: 1, duration: 0.34, ease: "back.out(1.7)" }, 0.02);

    if (bubble) {
      tl.to(bubble, { scale: 1, y: 0, opacity: 1, duration: 0.34, ease: "back.out(1.9)" }, 0.08);
    }

    if (auraRing) {
      tl.fromTo(
        auraRing,
        { scale: 0.85, opacity: 0.25 },
        { scale: 1.15, opacity: 0.78, duration: 0.55, yoyo: true, repeat: 1, ease: "sine.inOut" },
        0.1
      );
    }

    // 2. Mode-Specific Pixel Choreography
    if (activeMode === "explore") {
      const satayArm = document.getElementById("panda-satay-arm");
      const sparkles = loader.querySelectorAll(".satay-sparkle");
      if (satayArm) window.gsap.set(satayArm, { y: 4, rotation: -8, transformOrigin: "50% 75%" });
      window.gsap.set(sparkles, { scale: 0.2, opacity: 0 });

      if (steamBars.length) {
        tl.fromTo(
          steamBars,
          { y: 6, opacity: 0 },
          { y: -12, opacity: 0.9, duration: 0.48, stagger: 0.09, yoyo: true, repeat: 1, ease: "sine.inOut" },
          0.1
        );
      }
      if (satayArm) {
        tl.to(satayArm, { y: 7, rotation: 10, duration: 0.18, ease: "power2.inOut" }, 0.16)
          .to(satayArm, { y: -6, rotation: -6, duration: 0.24, ease: "back.out(1.8)" }, 0.34)
          .to(satayArm, { y: -2, rotation: 3, duration: 0.16, yoyo: true, repeat: 2, ease: "sine.inOut" }, 0.58);
      }
      if (svg) {
        tl.to(svg, { scaleY: 0.95, scaleX: 1.04, y: 2, duration: 0.14, ease: "power1.inOut" }, 0.38)
          .to(svg, { scaleY: 1.03, scaleX: 0.98, y: -4, duration: 0.16, ease: "back.out(2)" }, 0.52)
          .to(svg, { scaleY: 1, scaleX: 1, y: 0, duration: 0.18, ease: "power2.out" }, 0.68);
      }
      if (earL && earR) {
        tl.to(earL, { rotation: -10, transformOrigin: "80% 80%", duration: 0.12, yoyo: true, repeat: 3 }, 0.42)
          .to(earR, { rotation: 10, transformOrigin: "20% 80%", duration: 0.12, yoyo: true, repeat: 3 }, 0.42);
      }
      if (eyesOpen && eyesHappy) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.46)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.46);
      }
      if (mouthOpen && mouthClosed) {
        [0.44, 0.62, 0.8].forEach((t) => {
          tl.to(mouthClosed, { opacity: 0, duration: 0.05 }, t)
            .to(mouthOpen, { opacity: 1, scaleY: 1.15, duration: 0.08 }, t)
            .to(mouthOpen, { opacity: 0, scaleY: 0.5, duration: 0.07 }, t + 0.09)
            .to(mouthClosed, { opacity: 1, duration: 0.05 }, t + 0.09);
        });
      }
      if (sparkles.length) {
        tl.to(sparkles, { scale: 1.2, opacity: 1, y: -10, duration: 0.3, stagger: 0.07, ease: "power2.out" }, 0.38)
          .to(sparkles, { opacity: 0, scale: 0.4, duration: 0.22, stagger: 0.06 }, 0.78);
      }
    } else if (activeMode === "rooms") {
      // TEAM ROOMS: Waving Team Banner + Mini Buddy Panda Hopping & High-Five Sparks!
      const flag = document.getElementById("panda-rooms-flag");
      const buddy = document.getElementById("panda-rooms-buddy");
      const sparks = loader.querySelectorAll(".room-spark");
      if (flag) window.gsap.set(flag, { rotation: -12, transformOrigin: "30% 85%" });
      if (buddy) window.gsap.set(buddy, { y: 4, opacity: 0, scale: 0.85, transformOrigin: "50% 90%" });
      window.gsap.set(sparks, { scale: 0.3, opacity: 0, transformOrigin: "50% 50%" });

      if (flag) {
        tl.to(flag, { rotation: 14, duration: 0.2, ease: "power2.inOut" }, 0.14)
          .to(flag, { rotation: -12, duration: 0.18, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.34);
      }
      if (buddy) {
        tl.to(buddy, { y: 0, opacity: 1, scale: 1, duration: 0.24, ease: "back.out(2)" }, 0.2)
          .to(buddy, { y: -3.5, duration: 0.15, yoyo: true, repeat: 3, ease: "power1.out" }, 0.44);
      }
      if (svg) {
        tl.to(svg, { y: -3, duration: 0.16, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.32);
      }
      if (earL && earR) {
        tl.to(earL, { rotation: -12, transformOrigin: "80% 80%", duration: 0.14, yoyo: true, repeat: 3 }, 0.24)
          .to(earR, { rotation: 12, transformOrigin: "20% 80%", duration: 0.14, yoyo: true, repeat: 3 }, 0.24);
      }
      if (eyesOpen && eyesHappy) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.5)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.5);
      }
      if (sparks.length) {
        tl.to(sparks, { scale: 1.35, opacity: 1, y: -5, duration: 0.26, stagger: 0.08, ease: "back.out(2)" }, 0.45)
          .to(sparks, { opacity: 0, scale: 0.5, duration: 0.22 }, 0.85);
      }
    } else if (activeMode === "match") {
      // SMART MATCH: Sweeping Magnifier + Radar Beam + Scanning Pupils -> Match Lock Star!
      const lens = document.getElementById("panda-match-lens");
      const beam = document.getElementById("panda-match-beam");
      const star = document.getElementById("panda-match-star");
      if (lens) window.gsap.set(lens, { x: -4, y: 2, rotation: -10, transformOrigin: "30% 70%" });
      if (beam) window.gsap.set(beam, { opacity: 0, scaleX: 0.6, transformOrigin: "0% 50%" });
      if (star) window.gsap.set(star, { scale: 0.2, opacity: 0, transformOrigin: "50% 50%" });

      if (pupilL && pupilR) {
        tl.to([pupilL, pupilR], { x: 1.2, duration: 0.16, ease: "steps(2)" }, 0.18)
          .to([pupilL, pupilR], { x: -1.1, duration: 0.2, ease: "steps(2)" }, 0.36)
          .to([pupilL, pupilR], { x: 0.8, duration: 0.16, ease: "steps(2)" }, 0.56);
      }
      if (lens) {
        tl.to(lens, { x: 2, y: -2, rotation: 8, duration: 0.26, ease: "power2.inOut" }, 0.18)
          .to(lens, { x: -2, y: 1, rotation: -6, duration: 0.24, ease: "power2.inOut" }, 0.44)
          .to(lens, { x: 1, y: -1, rotation: 4, duration: 0.2, ease: "back.out(1.8)" }, 0.68);
      }
      if (beam) {
        tl.to(beam, { opacity: 0.9, scaleX: 1.15, duration: 0.28, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.22);
      }
      if (star) {
        tl.to(star, { scale: 1.35, opacity: 1, duration: 0.26, ease: "back.out(2.4)" }, 0.62)
          .to(star, { scale: 1, duration: 0.18, ease: "power2.out" }, 0.88);
      }
      if (eyesOpen && eyesHappy) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.66)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.66);
      }
      if (earL && earR) {
        tl.to(earL, { rotation: -8, transformOrigin: "80% 80%", duration: 0.15, yoyo: true, repeat: 1 }, 0.65)
          .to(earR, { rotation: 8, transformOrigin: "20% 80%", duration: 0.15, yoyo: true, repeat: 1 }, 0.65);
      }
    } else if (activeMode === "save") {
      // SAVE: Hugging Golden Bookmark Star + Flipping Deadline Hourglass!
      const star = document.getElementById("panda-save-star");
      const hourglass = document.getElementById("panda-save-hourglass");
      const sandTop = document.getElementById("hg-sand-top");
      const sandBot = document.getElementById("hg-sand-bot");

      if (star) window.gsap.set(star, { y: 2, scale: 0.9, transformOrigin: "50% 50%" });
      if (hourglass) window.gsap.set(hourglass, { rotation: 0, transformOrigin: "50% 50%" });
      if (sandTop) window.gsap.set(sandTop, { scaleY: 1, transformOrigin: "50% 100%" });
      if (sandBot) window.gsap.set(sandBot, { scaleY: 0.3, transformOrigin: "50% 100%" });

      if (star) {
        tl.to(star, { y: -2, scale: 1.08, duration: 0.28, ease: "back.out(1.8)" }, 0.18)
          .to(star, { y: 0, scale: 1, duration: 0.22, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.46);
      }
      if (hourglass) {
        tl.to(hourglass, { rotation: 180, duration: 0.48, ease: "power2.inOut" }, 0.22)
          .to(hourglass, { y: -2, duration: 0.18, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.72);
      }
      if (sandTop && sandBot) {
        tl.to(sandTop, { scaleY: 0.15, duration: 0.38, ease: "power1.in" }, 0.25)
          .to(sandBot, { scaleY: 1, duration: 0.4, ease: "power1.out" }, 0.25);
      }
      if (svg) {
        tl.to(svg, { rotation: -3, duration: 0.22, ease: "sine.inOut" }, 0.25)
          .to(svg, { rotation: 3, duration: 0.22, ease: "sine.inOut" }, 0.47)
          .to(svg, { rotation: 0, duration: 0.2, ease: "power2.out" }, 0.69);
      }
      if (eyesOpen && eyesHappy) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.48)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.48);
      }
    } else if (activeMode === "sleep") {
      // DARK MODE: Panda Yawns -> Lies Down onto Pillow -> Pulls Blanket Up (Only Head Visible!) -> zzZZ!
      const moon = document.getElementById("panda-sleep-moon");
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
      // Big sleepy yawn while sitting on bed
      if (mouthClosed && mouthOpen) {
        tl.to(mouthClosed, { opacity: 0, duration: 0.06 }, 0.14)
          .to(mouthOpen, { opacity: 1, scaleY: 1.35, duration: 0.18, ease: "power2.out" }, 0.14)
          .to(mouthOpen, { opacity: 0, scaleY: 0.5, duration: 0.14 }, 0.42)
          .to(mouthClosed, { opacity: 1, duration: 0.06 }, 0.44);
      }
      // Head lowers gently onto pillow & tilts cozily; body tucks completely inside the blanket!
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
      // Eyes droop shut into deep sleep
      if (eyesOpen && eyesSleep) {
        tl.to(eyesOpen, { opacity: 0, duration: 0.12 }, 0.5)
          .to(eyesSleep, { opacity: 1, duration: 0.16 }, 0.52);
      }
      if (earL && earR) {
        tl.to(earL, { rotation: -6, transformOrigin: "80% 80%", duration: 0.35 }, 0.44)
          .to(earR, { rotation: 6, transformOrigin: "20% 80%", duration: 0.35 }, 0.44);
      }
      // Dreamy staggered zzZZ floating upward beside Panda's head
      if (zChars.length) {
        tl.to(
          zChars,
          { y: -5, x: 2, opacity: 1, scale: 1.12, duration: 0.45, stagger: 0.11, ease: "power1.out" },
          0.58
        ).to(zChars, { y: -10, x: 4, opacity: 0.32, duration: 0.28, stagger: 0.06 }, 1.02);
      }
    } else if (activeMode === "wake") {
      // LIGHT MODE: Starts Tucked In Bed (Only Head Visible!) -> Sun Rises -> Blanket Folds Down -> Panda Pops Up & Stretches!
      const sun = document.getElementById("panda-wake-sun");
      const sparks = loader.querySelectorAll(".wake-spark");
      if (sun) window.gsap.set(sun, { y: 10, scale: 0.6, opacity: 0, rotation: -22, transformOrigin: "50% 50%" });
      if (charRoot) window.gsap.set(charRoot, { x: -1.5, y: 3.4, rotation: 0, scaleY: 1 });
      if (headGroup) window.gsap.set(headGroup, { rotation: -9, transformOrigin: "50% 80%" });
      if (bodyGroup) window.gsap.set(bodyGroup, { scaleY: 0.45, scaleX: 0.85, y: 0.6, opacity: 0, transformOrigin: "50% 0%" });
      if (bedBlanket) window.gsap.set(bedBlanket, { y: 0, scaleY: 1, opacity: 1, transformOrigin: "50% 100%" });
      if (wakePaws) window.gsap.set(wakePaws, { y: 3, opacity: 0 });
      window.gsap.set(sparks, { scale: 0.3, opacity: 0 });

      // Morning sun rises above the bed
      if (sun) {
        tl.to(sun, { y: 0, scale: 1.12, opacity: 1, rotation: 24, duration: 0.56, ease: "back.out(1.7)" }, 0.12);
      }
      // Blanket slides down + body emerges cleanly + panda sits upright out of bed!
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
      // Big morning stretch paws & yawn!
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
      // Eyes pop open bright -> happy morning smile!
      if (eyesSleep && eyesOpen && eyesHappy) {
        tl.to(eyesSleep, { opacity: 0, duration: 0.1 }, 0.44)
          .to(eyesOpen, { opacity: 1, duration: 0.12 }, 0.46)
          .to(eyesOpen, { opacity: 0, duration: 0.08 }, 0.78)
          .to(eyesHappy, { opacity: 1, duration: 0.08 }, 0.78);
      }
      if (earL && earR) {
        tl.to(earL, { rotation: -12, transformOrigin: "80% 80%", duration: 0.14, yoyo: true, repeat: 2 }, 0.46)
          .to(earR, { rotation: 12, transformOrigin: "20% 80%", duration: 0.14, yoyo: true, repeat: 2 }, 0.46);
      }
      if (sparks.length) {
        tl.to(sparks, { scale: 1.35, opacity: 1, y: -4, duration: 0.32, stagger: 0.08 }, 0.48)
          .to(sparks, { opacity: 0, duration: 0.22 }, 0.96);
      }
    }

    // Shared happy blush & floating hearts burst
    if (blushL && blushR && activeMode !== "sleep") {
      tl.to([blushL, blushR], { opacity: 1, scale: 1.25, duration: 0.25, yoyo: true, repeat: 1 }, 0.48);
    }
    if (hearts.length && activeMode !== "sleep") {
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
        0.52
      ).to(hearts, { y: -38, opacity: 0, duration: 0.25, stagger: 0.08 }, 0.94);
    }

    // 3. Progress bar fill & callback switch at midpoint
    const isBed = activeMode === "sleep" || activeMode === "wake";
    const callbackTime = isBed ? 0.62 : 0.94;
    const exitTime = isBed ? 1.24 : 1.06;
    if (progressBar) {
      tl.to(progressBar, { scaleX: 1, duration: isBed ? 1.12 : 0.96, ease: "power2.inOut" }, 0.08);
    }

    tl.add(() => {
      if (typeof onMidpointCallback === "function") {
        onMidpointCallback();
      }
    }, callbackTime);

    // 4. Smooth exit
    tl.to(card, { scale: 0.94, y: -14, opacity: 0, duration: 0.24, ease: "power2.in" }, exitTime)
      .to(loader, { opacity: 0, duration: 0.2, ease: "power2.in" }, exitTime + 0.02);
  }

  function playPandaSatayTransition(labelText, onMidpointCallback) {
    playPandaTransition("explore", labelText, onMidpointCallback);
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

    const getShiftDistance = () => {
      const overflow = track.scrollWidth - viewport.clientWidth;
      return Math.max(0, overflow + 24);
    };

    const getScrollTravel = () => {
      const shift = getShiftDistance();
      return Math.max(shift + 140, cards.length * 145, 480);
    };

    const syncSectionHeight = () => {
      const stageHeight = stage.offsetHeight || 420;
      const travel = getScrollTravel();
      section.style.minHeight = `${Math.round(stageHeight + travel)}px`;
    };

    const getPinBounds = () => {
      const rect = section.getBoundingClientRect();
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docTop = scrollY + rect.top;
      const stickyTop = parseFloat(window.getComputedStyle(stage).top) || 86;
      const pinStartY = Math.max(0, docTop - stickyTop);
      const maxDocScroll = Math.max(
        pinStartY + 1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const naturalEndY = docTop + section.offsetHeight - stickyTop - stage.offsetHeight;
      const pinEndY = Math.max(pinStartY + 1, Math.min(maxDocScroll, naturalEndY));
      return { pinStartY, pinEndY, scrollY };
    };

    const updatePinnedProgress = () => {
      const { pinStartY, pinEndY, scrollY } = getPinBounds();
      const denom = Math.max(1, pinEndY - pinStartY);
      const p = Math.max(0, Math.min(1, (scrollY - pinStartY) / denom));

      const shift = getShiftDistance();
      xTo(-p * shift);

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
    initOppOtherPinnedScroll,
    destroyOppOtherPinnedScroll,
    refreshScrollTrigger: () => {
      if (typeof oppPinnedRefreshFn === "function") oppPinnedRefreshFn();
      if (hasScrollTrigger()) window.ScrollTrigger.refresh();
    }
  };
})();
