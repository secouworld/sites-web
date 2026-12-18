"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const appSource = fs.readFileSync(
  path.join(__dirname, "../examples/site-statique/app.js"),
  "utf8"
);

function createElement(value = "") {
  return {
    value,
    textContent: "",
    hidden: false,
    disabled: false,
    dataset: {},
    handlers: {},
    addEventListener(type, handler) {
      this.handlers[type] = handler;
    },
    focus() {
      this.focused = true;
    },
  };
}

function createPage() {
  const search = createElement();
  const clear = createElement();
  const count = createElement();
  const empty = createElement();
  const cards = [
    createElement(),
    createElement(),
    createElement(),
  ];
  cards[0].dataset.search = "jardin semer balcon saison récolte";
  cards[1].dataset.search = "dessin couleur croquis carnet";
  cards[2].dataset.search = "atelier papier recyclage fabrication";

  const elements = new Map([
    ["#recherche", search],
    ["#effacer", clear],
    ["#compteur", count],
    ["#aucun-resultat", empty],
  ]);
  const document = {
    querySelector(selector) {
      return elements.get(selector);
    },
    querySelectorAll() {
      return cards;
    },
  };

  vm.runInNewContext(appSource, { document });
  return { search, clear, count, empty, cards };
}

test("shows all local cards on first load", () => {
  const page = createPage();

  assert.equal(page.count.textContent, "3 résultats sur 3");
  assert.ok(page.cards.every((card) => !card.hidden));
  assert.equal(page.empty.hidden, true);
  assert.equal(page.clear.disabled, true);
});

test("filters without accents and supports multiple terms", () => {
  const page = createPage();
  page.search.value = "recolte balcon";
  page.search.handlers.input();

  assert.deepEqual(page.cards.map((card) => card.hidden), [false, true, true]);
  assert.equal(page.count.textContent, "1 résultat sur 3");
  assert.equal(page.clear.disabled, false);
});

test("shows an empty state and clears the search", () => {
  const page = createPage();
  page.search.value = "introuvable";
  page.search.handlers.input();

  assert.ok(page.cards.every((card) => card.hidden));
  assert.equal(page.empty.hidden, false);
  assert.equal(page.count.textContent, "0 résultats sur 3");

  page.clear.handlers.click();
  assert.equal(page.search.value, "");
  assert.equal(page.search.focused, true);
  assert.ok(page.cards.every((card) => !card.hidden));
  assert.equal(page.empty.hidden, true);
});
