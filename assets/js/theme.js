(() => {
  const search = document.querySelector("[data-ph-search]");
  if (!search) return;
  const cards = [...document.querySelectorAll("[data-ph-search-item]")];
  const empty = document.querySelector("[data-ph-empty]");
  search.addEventListener("input", () => {
    const query = search.value.trim().toLocaleLowerCase("id");
    let visible = 0;
    cards.forEach((card) => {
      const match = (card.dataset.search || card.textContent).toLocaleLowerCase("id").includes(query);
      card.hidden = !match;
      if (match) visible += 1;
    });
    if (empty) empty.hidden = visible !== 0;
  });
})();