/**
 * ============================================================================
 * JIM DEVELOPERS — HERO VIDEO CONTROLLER
 * ============================================================================
 * Keeps header height synced for full-viewport hero sizing and ensures
 * reliable muted autoplay + seamless endless looping on the homepage video.
 * ============================================================================
 */

(function () {
  const header = document.querySelector(".site-header");
  const navCollapse = document.getElementById("mainNav");

  const updateHeaderHeight = () => {
    if (!header) return;
    if (navCollapse && navCollapse.classList.contains("show")) return;
    document.documentElement.style.setProperty("--jim-header-height", `${header.offsetHeight}px`);
  };

  updateHeaderHeight();
  window.addEventListener("resize", updateHeaderHeight, { passive: true });

  if (typeof ResizeObserver !== "undefined" && header) {
    new ResizeObserver(updateHeaderHeight).observe(header);
  }

  const video = document.getElementById("jimHeroVideo");
  if (!video) return;

  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;

  let retryTimer = null;

  const ensurePlay = () => {
    if (document.hidden) return;
    if (!video.paused && !video.ended) return;

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  };

  ensurePlay();
  video.addEventListener("loadedmetadata", ensurePlay);
  video.addEventListener("canplay", ensurePlay);
  video.addEventListener("canplaythrough", ensurePlay);

  video.addEventListener("ended", () => {
    video.currentTime = 0;
    ensurePlay();
  });

  video.addEventListener("pause", () => {
    if (document.hidden || video.ended) return;
    clearTimeout(retryTimer);
    retryTimer = setTimeout(ensurePlay, 150);
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) ensurePlay();
  });

  const resumeOnInteraction = () => ensurePlay();
  window.addEventListener("pointerdown", resumeOnInteraction, { once: true, passive: true });
  window.addEventListener("touchstart", resumeOnInteraction, { once: true, passive: true });
})();
