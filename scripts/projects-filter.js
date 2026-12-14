/**
 * ============================================================================
 * JIM DEVELOPERS — PROJECTS FILTER
 * ============================================================================
 * Powers the category filter buttons on pages/projects.html.
 * ============================================================================
 */

window.initProjectFilters = function () {
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = Array.from(document.querySelectorAll("[data-category]"));
  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  buttons.forEach((button) => {
    if (button.dataset.filterBound === "1") return;
    button.dataset.filterBound = "1";
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      buttons.forEach((b) => b.classList.toggle("active", b === button));

      if (reducedMotion) {
        cards.forEach((card) => {
          const show = selected === "all" || card.dataset.category === selected;
          card.hidden = !show;
          if (show && card.classList.contains("reveal-item")) {
            card.classList.add("is-revealed");
          }
        });
        return;
      }

      // FLIP Step 1 (FIRST): record currently visible positions
      const firstRects = new Map();
      cards.forEach((card) => {
        if (!card.hidden) {
          firstRects.set(card, card.getBoundingClientRect());
        }
      });

      // Apply filter visibility
      const shownCards = [];
      cards.forEach((card) => {
        const show = selected === "all" || card.dataset.category === selected;
        card.style.transition = "none";
        card.style.transform = "";
        card.style.opacity = "";
        card.hidden = !show;
        if (show) {
          if (card.classList.contains("reveal-item")) {
            card.classList.add("is-revealed");
          }
          shownCards.push(card);
        }
      });

      // FLIP Step 2 (INVERT & PLAY): glide existing cards & 3D-rise newly shown cards
      let enterOrder = 0;
      shownCards.forEach((card) => {
        const first = firstRects.get(card);
        const last = card.getBoundingClientRect();

        if (first) {
          const dx = first.left - last.left;
          const dy = first.top - last.top;
          if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
            card.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          }
        } else {
          const delay = Math.min(enterOrder * 45, 180);
          enterOrder += 1;
          card.style.opacity = "0";
          card.style.transform = "perspective(900px) translate3d(0, 22px, -32px) scale(0.96) rotateX(6deg)";
          card.dataset.flipDelay = String(delay);
        }
      });

      if (shownCards.length) {
        void shownCards[0].offsetWidth;
      }

      shownCards.forEach((card) => {
        const delay = card.dataset.flipDelay || "0";
        delete card.dataset.flipDelay;
        card.style.transition = `transform 0.48s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, opacity 0.38s ease ${delay}ms`;
        card.style.transform = "";
        card.style.opacity = "";

        const cleanup = () => {
          card.style.transition = "";
        };
        card.addEventListener("transitionend", cleanup, { once: true });
      });
    });
  });
};

window.initProjectFilters();
