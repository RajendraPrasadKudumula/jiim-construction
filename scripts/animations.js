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

  const REVEAL_SELECTOR =
    ".section-heading, .brand-intro, .project-card, .info-panel, .value-item, .split-grid > div, .feature-line, .contact-detail, .contact-card, .form-panel, .map-frame, .about-collage, .about-trait-pill, .about-pillar-card, .about-principle-card, .about-philo-media, .cat-overview-media, .cat-overview-copy, .cat-spec-tile, .gallery-header, .focus-head-row, .focus-card, .sv-chapter-card, .sv-amenity-pill, .sv-dossier-card, .sv-orient-panel, .sv-location-copy";

  const targets = Array.from(document.querySelectorAll(REVEAL_SELECTOR)).filter(
    (el) => !el.classList.contains("is-revealed")
  );

  if (!targets.length) return;

  // Group siblings inside grids/containers so row cards always stagger cleanly left-to-right
  const siblingCounters = new WeakMap();
  targets.forEach((el) => {
    el.classList.add("reveal-item");
    const parent = el.parentElement || document.body;
    const localIdx = siblingCounters.get(parent) || 0;
    siblingCounters.set(parent, localIdx + 1);
    const stepMs = el.classList.contains("value-item") || el.classList.contains("feature-line") ? 55 : 85;
    const stagger = (localIdx % 4) * stepMs;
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

window.initScrollAnimations();
