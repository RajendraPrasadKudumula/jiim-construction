/**
 * ============================================================================
 * JIM DEVELOPERS — SIGNATURE WING STICKY SCROLL TRANSITION (HOME)
 * ============================================================================
 */

window.initBrandScrollStage = function () {
  if (typeof window.__jimCleanupBrandStage === "function") {
    window.__jimCleanupBrandStage();
    window.__jimCleanupBrandStage = null;
  }

  const track = document.getElementById("brandStageTrack");
  const pin = document.getElementById("brandStagePin");
  const viewport = document.getElementById("brandStageViewport");
  const slides = track ? Array.from(track.querySelectorAll(".brand-slide")) : [];
  if (!track || !pin || !viewport || slides.length < 2) return;

  const total = slides.length;
  let activeIdx = 0;
  let stickyTop = 94;
  let maxTravel = 1;
  let rafId = 0;

  const getHeaderClearance = () => {
    const header = document.getElementById("siteHeader");
    const h = header ? header.getBoundingClientRect().height : 76;
    const gap = window.innerWidth <= 767 ? 10 : 18;
    return Math.round(h + gap);
  };

  const setActiveSlide = (nextIdx) => {
    const clamped = Math.max(0, Math.min(total - 1, nextIdx));
    if (clamped === activeIdx) return;
    activeIdx = clamped;

    const side = activeIdx % 2 === 1 ? "right" : "left";
    pin.dataset.activeSide = side;
    viewport.dataset.activeSide = side;

    slides.forEach((slide, idx) => {
      const isCurrent = idx === activeIdx;
      slide.classList.toggle("is-active", isCurrent);
      slide.classList.toggle("is-before", idx < activeIdx);
      slide.classList.toggle("is-after", idx > activeIdx);
      slide.setAttribute("aria-hidden", isCurrent ? "false" : "true");
    });
  };

  const layoutStage = () => {
    stickyTop = getHeaderClearance();
    pin.style.top = `${stickyTop}px`;

    const isMobile = window.innerWidth <= 767;
    const stepTravel = isMobile ? 95 : 120;
    const travel = stepTravel * (total - 1) + 20;
    const pinH = pin.offsetHeight || 500;
    const availableH = Math.max(320, window.innerHeight - stickyTop - 16);

    if (pinH <= availableH) {
      track.style.minHeight = `${Math.round(pinH + travel)}px`;
      maxTravel = Math.max(1, track.offsetHeight - pinH);
    } else {
      track.style.minHeight = `${Math.round(pinH + travel * 0.85)}px`;
      maxTravel = Math.max(1, track.offsetHeight - availableH);
    }
  };

  const updateFromScroll = () => {
    rafId = 0;
    const rect = track.getBoundingClientRect();
    const raw = (stickyTop - rect.top) / maxTravel;
    const progress = Math.max(0, Math.min(1, raw));
    const targetIdx = Math.min(total - 1, Math.floor(progress * (total - 0.001)));
    setActiveSlide(targetIdx);
  };

  const requestUpdate = () => {
    if (!rafId) rafId = window.requestAnimationFrame(updateFromScroll);
  };

  const onResize = () => {
    layoutStage();
    requestUpdate();
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });

  layoutStage();
  updateFromScroll();
  window.requestAnimationFrame(() => {
    layoutStage();
    updateFromScroll();
  });

  window.__jimCleanupBrandStage = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    window.removeEventListener("scroll", requestUpdate);
    window.removeEventListener("resize", onResize);
  };
};
