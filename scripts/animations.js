/**
 * ============================================================================
 * JIM DEVELOPERS — SCROLL REVEAL ANIMATIONS
 * ============================================================================
 * Smoothly reveals cards, brand rows, value tiles, and section headings as
 * they enter the viewport. Respects prefers-reduced-motion automatically and
 * supports re-initialization after smooth no-refresh route changes.
 * ============================================================================
 */

window.initScrollAnimations = function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || typeof IntersectionObserver === "undefined") return;

  const targets = Array.from(
    document.querySelectorAll(
      ".section-heading, .brand-intro, .project-card, .info-panel, .value-item, .split-grid > div, .map-frame"
    )
  ).filter((el) => !el.classList.contains("reveal-item"));

  if (!targets.length) return;

  targets.forEach((el, idx) => {
    el.classList.add("reveal-item");
    const stagger = (idx % 4) * 55;
    el.style.setProperty("--reveal-delay", `${stagger}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.02, rootMargin: "0px 0px -10px 0px" }
  );

  const vh = window.innerHeight || 800;
  targets.forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.96) {
      el.classList.add("is-revealed");
    } else {
      observer.observe(el);
    }
  });
};

window.initScrollAnimations();
