// Wiring: hash routes (#/ and #/deal/<id>), the search box, the category chips
// and the store / discount / sort controls. The controls live in index.html;
// this file only renders the deal list or one deal page into #app.

import { DEALS, CATEGORIES, STORES } from "./data.js";
import { applyFilters, sortDeals, pctOff, saved } from "./filters.js";
import { listHtml, detailHtml, missingHtml } from "./views.js";

const app = document.getElementById("app");
const search = document.getElementById("search");
const chips = document.getElementById("chips");
const storeSel = document.getElementById("store");
const pctSel = document.getElementById("minpct");
const sortSel = document.getElementById("sort");
const stats = document.getElementById("stats");

const state = { q: "", category: "All", store: "All", minPct: 0, verdict: "All", sort: "discount" };

function usd(n) {
  return "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
}

function renderStats() {
  const totalSaved = DEALS.reduce((s, d) => s + saved(d), 0);
  const newLows = DEALS.filter((d) => d.verdict === "new-low").length;
  stats.innerHTML =
    `<strong>${DEALS.length} deals</strong> checked at their stores · ` +
    `<strong>${newLows} new lows</strong> · ` +
    `<strong>${usd(totalSaved)} total savings</strong> · ` +
    `${STORES.length} stores · ${CATEGORIES.length} categories`;
}

function renderChips() {
  const cats = ["All", ...CATEGORIES];
  chips.innerHTML = cats
    .map(
      (c) =>
        `<button type="button" data-cat="${c}" class="${c === state.category ? "on" : ""}" aria-pressed="${c === state.category}">${c}</button>`,
    )
    .join("");
}

function renderStoreOptions() {
  storeSel.innerHTML =
    `<option value="All">All stores</option>` +
    STORES.map((s) => `<option value="${s}">${s}</option>`).join("");
}

function currentDeals() {
  return sortDeals(applyFilters(DEALS, state), state.sort);
}

function renderList() {
  document.body.classList.remove("detail");
  app.innerHTML = listHtml(currentDeals());
}

function renderRoute() {
  const hash = location.hash || "#/";
  const m = hash.match(/^#\/deal\/([^/?#]+)$/);
  if (m) {
    const d = DEALS.find((x) => x.id === decodeURIComponent(m[1]));
    document.body.classList.add("detail");
    app.innerHTML = d ? detailHtml(d) : missingHtml();
    window.scrollTo(0, 0);
    return;
  }
  renderList();
}

search.addEventListener("input", () => {
  state.q = search.value;
  if (!document.body.classList.contains("detail")) renderList();
});

chips.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-cat]");
  if (!b) return;
  state.category = b.dataset.cat;
  renderChips();
  renderList();
});

storeSel.addEventListener("change", () => {
  state.store = storeSel.value;
  renderList();
});

pctSel.addEventListener("change", () => {
  state.minPct = Number(pctSel.value);
  renderList();
});

sortSel.addEventListener("change", () => {
  state.sort = sortSel.value;
  renderList();
});

window.addEventListener("hashchange", renderRoute);

renderStats();
renderChips();
renderStoreOptions();
renderRoute();
