(() => {
  "use strict";

  const normalize = (value) => String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("id")
    .trim();

  const articleCards = [...document.querySelectorAll("[data-ph-search-item]")];
  const searchInputs = [...document.querySelectorAll("[data-ph-search]")];
  const emptyState = document.querySelector("[data-ph-empty]");
  const searchStatus = document.querySelector("[data-ph-search-status]");

  const getTitle = (link) => (link.dataset.search || link.textContent || "")
    .replace(/↗/g, "")
    .replace(/\s+/g, " ")
    .trim();

  const getPathDate = (link) => {
    const match = link.getAttribute("href")?.match(/^\/(\d{4})\/(\d{2})\//);
    return match ? { year: Number(match[1]), month: Number(match[2]) } : null;
  };

  const makeLink = (source, label) => {
    const link = document.createElement("a");
    link.href = source.getAttribute("href");
    link.textContent = label || getTitle(source);
    return link;
  };

  const updateSearch = (value) => {
    const query = normalize(value);
    let visible = 0;

    articleCards.forEach((card) => {
      const text = normalize(card.dataset.search || card.textContent);
      const match = !query || text.includes(query);
      card.hidden = !match;
      if (match) visible += 1;
    });

    if (emptyState) emptyState.hidden = visible !== 0;
    if (searchStatus) {
      searchStatus.textContent = query
        ? visible + " artikel ditemukan"
        : articleCards.length + " artikel tersedia";
    }
    searchInputs.forEach((input) => {
      if (input.value !== value) input.value = value;
    });
  };

  searchInputs.forEach((input) => {
    input.addEventListener("input", () => updateSearch(input.value));
    input.addEventListener("search", () => updateSearch(input.value));
  });
  if (searchInputs.length) updateSearch("");

  const renderLabels = () => {
    const container = document.querySelector("[data-ph-label-list]");
    if (!container || !articleCards.length) return;

    const groups = [
      { label: "Rebate", terms: ["rebate", "cashback"] },
      { label: "Broker", terms: ["broker", "exness", "fbs", "xm", "valetax"] },
      { label: "Dasar Trading", terms: ["trading forex", "akun cent", "lot", "spread", "leverage"] },
      { label: "Manajemen Risiko", terms: ["risiko", "stop loss", "recovery", "margin"] },
      { label: "Psikologi Trading", terms: ["psikologi", "revenge", "emosi"] }
    ];

    const fragment = document.createDocumentFragment();
    groups.forEach((group) => {
      const matches = articleCards.filter((card) => {
        const title = normalize(card.dataset.search || card.textContent);
        return group.terms.some((term) => title.includes(normalize(term)));
      });
      if (!matches.length) return;
      const link = makeLink(matches[0], group.label);
      link.setAttribute("aria-label", group.label + " (" + matches.length + " artikel)");
      fragment.append(link);
    });
    container.replaceChildren(fragment);
  };

  const renderPopular = () => {
    const container = document.querySelector("[data-ph-popular-list]");
    if (!container) return;
    const preferred = [
      "apa-itu-rebate",
      "cara-memulai-trading-forex",
      "manajemen-risiko-forex"
    ];
    const selected = preferred
      .map((slug) => articleCards.find((card) => card.getAttribute("href")?.includes("/" + slug + ".html")))
      .filter(Boolean);
    if (!selected.length) return;
    container.replaceChildren(...selected.map((card) => makeLink(card)));
  };

  const renderFeatured = () => {
    const container = document.querySelector("[data-ph-featured-list]");
    if (!container) return;
    const featured = articleCards.find((card) =>
      card.getAttribute("href")?.includes("/apa-itu-trading-forex.html")
    ) || articleCards[0];
    if (featured) container.replaceChildren(makeLink(featured));
  };

  const renderArchive = () => {
    const container = document.querySelector("[data-ph-archive-list]");
    if (!container) return;
    const months = new Map();

    articleCards.forEach((card) => {
      const date = getPathDate(card);
      if (!date) return;
      const key = date.year + "-" + String(date.month).padStart(2, "0");
      months.set(key, (months.get(key) || 0) + 1);
    });

    const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
      "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const fragment = document.createDocumentFragment();
    [...months.keys()].sort().reverse().forEach((key) => {
      const [year, month] = key.split("-").map(Number);
      const link = document.createElement("a");
      link.href = "/search?updated-max=" + year + "-" + String(month).padStart(2, "0") + "-01T00:00:00%2B07:00&max-results=20";
      link.textContent = monthNames[month - 1] + " " + year + " · " + months.get(key) + " artikel";
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const first = articleCards.find((card) => {
          const date = getPathDate(card);
          return date && date.year === year && date.month === month;
        });
        if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      fragment.append(link);
    });
    if (fragment.childNodes.length) container.replaceChildren(fragment);
  };

  renderLabels();
  renderPopular();
  renderFeatured();
  renderArchive();

  document.querySelectorAll(".bw-scroll-menu").forEach((menu) => {
    const track = menu.querySelector(".bw-scroll-track");
    if (!track) return;
    menu.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      const links = [...track.querySelectorAll("a")];
      const index = links.indexOf(document.activeElement);
      if (index < 0) return;
      event.preventDefault();
      links[(index + (event.key === "ArrowRight" ? 1 : -1) + links.length) % links.length].focus();
    });
  });
})();
