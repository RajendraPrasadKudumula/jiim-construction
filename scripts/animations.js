/**
 * ============================================================================
 * JIM DEVELOPERS — SCROLL REVEAL ANIMATIONS
 * ============================================================================
 * Smoothly reveals cards, brand rows, value tiles, and section headings as
 * they enter the viewport. Respects prefers-reduced-motion automatically.
 * ============================================================================
 */

(function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || typeof IntersectionObserver === "undefined") return;

  const targets = document.querySelectorAll(
    ".section-heading, .brand-row, .project-card, .info-panel, .value-item, .split-grid > div, .map-frame"
  );
  if (!targets.length) return;

  targets.forEach((el, idx) => {
    el.classList.add("reveal-item");
    const stagger = (idx % 4) * 65;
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
    { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
})();
