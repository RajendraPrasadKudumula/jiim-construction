/**
 * ============================================================================
 * JIM DEVELOPERS — PROJECTS FILTER
 * ============================================================================
 * Powers the category filter buttons on pages/projects.html.
 * ============================================================================
 */

window.initProjectFilters = function () {
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;

      buttons.forEach((b) => b.classList.toggle("active", b === button));
      cards.forEach((card) => {
        card.hidden = selected !== "all" && card.dataset.category !== selected;
      });
    });
  });
};

window.initProjectFilters();

window.initProjectFilters();
