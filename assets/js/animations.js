/**
 * ============================================================================
 * JIM DEVELOPERS — SCROLL REVEALS, 3D CARD TILT, BUTTON LIGHT & ABOUT PILLARS
 * ============================================================================
 */

window.initScrollAnimations = function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || typeof IntersectionObserver === "undefined") return;

  const REVEAL_SELECTOR =
    ".section-heading, .brand-intro, .project-card, .info-panel, .value-item, .split-grid > div, .feature-line, .contact-detail, .contact-card, .form-panel, .map-frame, .about-collage, .about-trait-pill, .about-pillar-card, .about-principle-card, .about-philo-media, .cat-overview-media, .cat-overview-copy, .cat-spec-tile, .gallery-header, .focus-head-row, .focus-card, .sv-chapter-card, .sv-amenity-pill, .sv-dossier-card, .sv-orient-panel, .sv-location-copy";

  const targets = Array.from(document.querySelectorAll(REVEAL_SELECTOR)).filter(
    (el) => !el.classList.contains("is-revealed")
  );
  if (!targets.length) return;

  const siblingCounters = new WeakMap();
  targets.forEach((el) => {
    el.classList.add("reveal-item");
    const parent = el.parentElement || document.body;
    const localIdx = siblingCounters.get(parent) || 0;
    siblingCounters.set(parent, localIdx + 1);
    const stepMs = el.classList.contains("value-item") || el.classList.contains("feature-line") ? 55 : 85;
    el.style.setProperty("--reveal-delay", `${(localIdx % 4) * stepMs}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.04, rootMargin: "0px 0px -16px 0px" }
  );

  const vh = window.innerHeight || 800;
  targets.forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.94) {
      el.classList.add("is-revealed");
    } else {
      observer.observe(el);
    }
  });
};

window.initAboutPillars = function () {
  if (typeof window.__jimCleanupAboutPillars === "function") {
    window.__jimCleanupAboutPillars();
    window.__jimCleanupAboutPillars = null;
  }

  const grid = document.getElementById("aboutPillarsGrid");
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll(".about-pillar-card"));
  if (!cards.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  let pointerRaf = 0;
  let trackedCard = null;
  let nextVars = null;

  const setActiveCard = (target) => {
    if (!target) return;
    cards.forEach((c) => c.classList.toggle("is-active", c === target));
  };

  const resetTilt = (card) => {
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--gx", "50%");
    card.style.setProperty("--gy", "30%");
  };

  const commitTilt = () => {
    pointerRaf = 0;
    if (!trackedCard || !nextVars) return;
    trackedCard.style.setProperty("--rx", nextVars.rx);
    trackedCard.style.setProperty("--ry", nextVars.ry);
    trackedCard.style.setProperty("--gx", nextVars.gx);
    trackedCard.style.setProperty("--gy", nextVars.gy);
  };

  const listeners = [];
  cards.forEach((card) => {
    const onEnter = () => setActiveCard(card);
    const onClick = () => setActiveCard(card);
    const onFocus = () => setActiveCard(card);
    const onKeyDown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setActiveCard(card);
      }
    };
    const onMove = (e) => {
      if (prefersReduced || !finePointer) return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
      const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
      trackedCard = card;
      nextVars = {
        rx: `${(-ny * 7.5).toFixed(2)}deg`,
        ry: `${(nx * 8.5).toFixed(2)}deg`,
        gx: `${((nx + 0.5) * 100).toFixed(1)}%`,
        gy: `${((ny + 0.5) * 100).toFixed(1)}%`
      };
      if (!pointerRaf) pointerRaf = window.requestAnimationFrame(commitTilt);
    };
    const onLeave = () => {
      resetTilt(card);
      if (trackedCard === card) {
        trackedCard = null;
        nextVars = null;
      }
    };

    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("click", onClick);
    card.addEventListener("focus", onFocus);
    card.addEventListener("keydown", onKeyDown);
    card.addEventListener("pointermove", onMove, { passive: true });
    card.addEventListener("pointerleave", onLeave);
    listeners.push({ card, onEnter, onClick, onFocus, onKeyDown, onMove, onLeave });
  });

  window.__jimCleanupAboutPillars = () => {
    if (pointerRaf) window.cancelAnimationFrame(pointerRaf);
    listeners.forEach(({ card, onEnter, onClick, onFocus, onKeyDown, onMove, onLeave }) => {
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("click", onClick);
      card.removeEventListener("focus", onFocus);
      card.removeEventListener("keydown", onKeyDown);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    });
  };
};

(function () {
  const BUTTON_SELECTOR = ".btn, .btn-action-pill, .filter-btn, .footer-top-btn";
  let rafBtn = 0;
  let activeBtn = null;
  let nextBx = "50%";

  const commitGlint = () => {
    rafBtn = 0;
    if (activeBtn) activeBtn.style.setProperty("--bx", nextBx);
  };

  const triggerSlice = (btn) => {
    if (!btn) return;
    btn.classList.remove("is-slicing");
    void btn.offsetWidth;
    btn.classList.add("is-slicing");
  };

  document.addEventListener(
    "pointermove",
    (e) => {
      if (!(e.target instanceof Element)) return;
      const btn = e.target.closest(BUTTON_SELECTOR);
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      if (!rect.width) return;
      activeBtn = btn;
      nextBx = `${Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)).toFixed(1)}%`;
      if (!rafBtn) rafBtn = window.requestAnimationFrame(commitGlint);
    },
    { passive: true }
  );

  document.addEventListener(
    "pointerdown",
    (e) => {
      if (!(e.target instanceof Element)) return;
      const btn = e.target.closest(BUTTON_SELECTOR);
      if (btn) triggerSlice(btn);
    },
    { passive: true }
  );

  document.addEventListener("animationend", (e) => {
    if (e.animationName === "jimBtnSlice" && e.target instanceof Element) {
      e.target.classList.remove("is-slicing");
    }
  });

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (prefersReduced || !finePointer) return;

  let activeCard = null;
  let rafTilt = 0;
  let nextVars = null;

  const resetCard = (card) => {
    if (!card) return;
    card.classList.remove("is-tilting");
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--px", "0px");
    card.style.setProperty("--py", "0px");
    card.style.setProperty("--gx", "50%");
    card.style.setProperty("--gy", "30%");
  };

  const commitTilt = () => {
    rafTilt = 0;
    if (!activeCard || !nextVars) return;
    activeCard.classList.add("is-tilting");
    activeCard.style.setProperty("--rx", nextVars.rx);
    activeCard.style.setProperty("--ry", nextVars.ry);
    activeCard.style.setProperty("--px", nextVars.px);
    activeCard.style.setProperty("--py", nextVars.py);
    activeCard.style.setProperty("--gx", nextVars.gx);
    activeCard.style.setProperty("--gy", nextVars.gy);
  };

  document.addEventListener(
    "pointermove",
    (e) => {
      if (!(e.target instanceof Element)) return;
      const card = e.target.closest(".project-card, .cat-overview-frame");
      if (!card || card.hidden) {
        if (activeCard) {
          resetCard(activeCard);
          activeCard = null;
        }
        return;
      }
      if (activeCard && activeCard !== card) resetCard(activeCard);
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
      const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));

      activeCard = card;
      nextVars = {
        rx: `${(-ny * 9.5).toFixed(2)}deg`,
        ry: `${(nx * 10.5).toFixed(2)}deg`,
        px: `${(nx * 14).toFixed(2)}px`,
        py: `${(ny * 14).toFixed(2)}px`,
        gx: `${((nx + 0.5) * 100).toFixed(1)}%`,
        gy: `${((ny + 0.5) * 100).toFixed(1)}%`
      };
      if (!rafTilt) rafTilt = window.requestAnimationFrame(commitTilt);
    },
    { passive: true }
  );

  document.addEventListener(
    "pointerout",
    (e) => {
      if (!(e.target instanceof Element)) return;
      const card = e.target.closest(".project-card, .cat-overview-frame");
      if (!card) return;
      const related =
        e.relatedTarget instanceof Element ? e.relatedTarget.closest(".project-card, .cat-overview-frame") : null;
      if (related !== card) {
        resetCard(card);
        if (activeCard === card) {
          activeCard = null;
          nextVars = null;
        }
      }
    },
    { passive: true }
  );
})();
