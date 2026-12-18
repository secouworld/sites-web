"use strict";

const searchInput = document.querySelector("#recherche");
const clearButton = document.querySelector("#effacer");
const resultCount = document.querySelector("#compteur");
const emptyState = document.querySelector("#aucun-resultat");
const cards = [...document.querySelectorAll("[data-site-item]")];

function normalizeSearch(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr")
    .trim();
}

function renderResults() {
  const terms = normalizeSearch(searchInput.value).split(/\s+/).filter(Boolean);
  let visibleCount = 0;

  for (const card of cards) {
    const searchable = normalizeSearch(card.dataset.search);
    const matches = terms.every((term) => searchable.includes(term));
    card.hidden = !matches;
    if (matches) visibleCount++;
  }

  resultCount.textContent = `${visibleCount} résultat${visibleCount === 1 ? "" : "s"} sur ${cards.length}`;
  emptyState.hidden = visibleCount !== 0;
  clearButton.disabled = terms.length === 0;
}

searchInput.addEventListener("input", renderResults);
clearButton.addEventListener("click", () => {
  searchInput.value = "";
  renderResults();
  searchInput.focus();
});

renderResults();
