/* Filter the projects by tag */

export function initFilters() {
  document.querySelectorAll(".filters").forEach((group) => {
    const buttons = [...group.querySelectorAll(".filter-btn")];
    const cards = [...group.parentElement.querySelectorAll(".project-card")];

    group.addEventListener("click", (event) => {
      const selected = event.target.closest(".filter-btn");
      if (!selected) return;

      const { tag } = selected.dataset; // undefined for "All"
      buttons.forEach((button) => button.setAttribute("aria-pressed", String(button === selected)));
      cards.forEach((card) => {
        card.hidden = tag !== undefined && !JSON.parse(card.dataset.tags).includes(tag);
      });
    });

    group.hidden = false;
  });
}
