(() => {
  const searches = [...document.querySelectorAll("[data-ph-search]")];
  const cards = [...document.querySelectorAll("[data-ph-search-item]")];
  const empty = document.querySelector("[data-ph-empty]");
  if (!searches.length || !cards.length) return;
  const apply = (value) => {
    const query = value.trim().toLocaleLowerCase("id");
    let visible = 0;
    cards.forEach((card) => {
      const haystack = (card.dataset.search || card.textContent).toLocaleLowerCase("id");
      const match = haystack.includes(query);
      card.hidden = !match;
      if (match) visible += 1;
    });
    if (empty) empty.hidden = visible !== 0;
    searches.forEach((input) => { if (input.value !== value) input.value = value; });
  };
  searches.forEach((input) => input.addEventListener("input", () => apply(input.value)));
})();