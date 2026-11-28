// Deal Beacon — the finder itself: search, filters, sorting, routing and
// rendering. One job per function; the deals live in data.js.

import { DEALS, CATEGORIES, STORES, CHECKED_DATE, discountPct, savingUsd, verdict } from "./data.js";
import { artFor } from "./art.js";

const view = document.getElementById("view");
const qInput = document.getElementById("q");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("discount");
const sortSelect = document.getElementById("sort");
const resetButton = document.getElementById("reset");
const countLine = document.getElementById("count");

// ---------- small helpers ----------

function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function money(n) {
  // Round to cents first: binary floats make 2499.99 - 799.99 come out as
  // 1700.0000000000002, which would print as "$1,700.00" instead of "$1,700".
  const rounded = Math.round(n * 100) / 100;
  const opts = Number.isInteger(rounded)
    ? { maximumFractionDigits: 0 }
    : { minimumFractionDigits: 2, maximumFractionDigits: 2 };
  return "$" + rounded.toLocaleString("en-US", opts);
}

function totalSavings() {
  return DEALS.reduce((sum, d) => sum + savingUsd(d), 0);
}

// ---------- product art ----------
// Detailed per-product SVG drawings live in art.js (one drawing per deal,
// all drawn by hand for this site). artFor(deal) returns the full <svg>.

// ---------- state from the address bar ----------

function readState() {
  const hash = location.hash || "#/";
  const [route, query = ""] = hash.slice(2).split("?");
  const params = new URLSearchParams(query);
  return {
    route,
    q: params.get("q") || "",
    category: params.get("category") || "All",
    store: params.get("store") || "All",
    minDiscount: Number(params.get("discount") || 0),
    sort: params.get("sort") || "discount",
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category !== "All") params.set("category", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.minDiscount > 0) params.set("discount", String(state.minDiscount));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const query = params.toString();
  history.replaceState(null, "", "#/" + (query ? "?" + query : ""));
}

// ---------- filtering and sorting ----------

function applyFilters(state) {
  const needle = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (needle) {
      const hay = `${d.name} ${d.store} ${d.category} ${d.blurb}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });
  const byDiscount = (a, b) => discountPct(b) - discountPct(a) || savingUsd(b) - savingUsd(a);
  switch (state.sort) {
    case "saving": list.sort((a, b) => savingUsd(b) - savingUsd(a)); break;
    case "price-asc": list.sort((a, b) => a.sale - b.sale); break;
    case "price-desc": list.sort((a, b) => b.sale - a.sale); break;
    case "name": list.sort((a, b) => a.name.localeCompare(b.name)); break;
    default: list.sort(byDiscount);
  }
  return list;
}

// ---------- rendering ----------

function cardHtml(deal) {
  const v = verdict(deal);
  return `
  <li>
    <article class="deal-card" data-slug="${esc(deal.slug)}" tabindex="0" role="link" aria-label="${esc(deal.name)}">
      <div class="art">${artFor(deal)}</div>
      <div class="deal-body">
        <div class="row-top">
          <span class="cat-tag">${esc(deal.category)}</span>
          <span class="store-chip">${esc(deal.store)}</span>
        </div>
        <h3 class="deal-name">${esc(deal.name)}</h3>
        <p class="blurb">${esc(deal.blurb)}</p>
        <div class="price-row">
          <span class="sale-price">${money(deal.sale)}</span>
          <span class="usual-price">${money(deal.usual)}</span>
          <span class="pct-badge">−${discountPct(deal)}%</span>
        </div>
        <span class="saving">You save ${money(savingUsd(deal))}</span>
        <span class="verdict ${v.tone}">${v.label}</span>
        <p class="checked-line">Checked ${esc(CHECKED_DATE)} · ${esc(deal.source)}</p>
        <a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
      </div>
    </article>
  </li>`;
}

function renderGrid(state) {
  const list = applyFilters(state);
  countLine.textContent =
    list.length === DEALS.length
      ? `Showing all ${DEALS.length} deals`
      : `Showing ${list.length} of ${DEALS.length} deals`;
  if (list.length === 0) {
    view.innerHTML = `
      <div class="empty">
        <h2>No deals match those filters</h2>
        <p>Try a different search, a wider category, or a lower discount.</p>
      </div>`;
    return;
  }
  view.innerHTML = `<ul class="grid">${list.map(cardHtml).join("")}</ul>`;
  view.querySelectorAll(".deal-card").forEach((card) => {
    const go = () => { location.hash = `#/deal/${card.dataset.slug}`; };
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return; // the store link is the link
      go();
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter") go();
    });
  });
}

function renderDetail(slug) {
  const deal = DEALS.find((d) => d.slug === slug);
  if (!deal) { renderGrid(readState()); return; }
  const v = verdict(deal);
  const related = DEALS.filter((d) => d.category === deal.category && d.slug !== deal.slug)
    .sort((a, b) => discountPct(b) - discountPct(a))
    .slice(0, 3);
  view.innerHTML = `
    <a class="back-link" href="#/">← Back to all deals</a>
    <article class="detail">
      <div class="art">${artFor(deal)}</div>
      <div class="detail-body">
        <div class="row-top">
          <span class="cat-tag">${esc(deal.category)}</span>
          <span class="store-chip">${esc(deal.store)}</span>
        </div>
        <h2>${esc(deal.name)}</h2>
        <p class="blurb">${esc(deal.blurb)}</p>
        <div class="detail-price">
          <span class="sale-price">${money(deal.sale)}</span>
          <span class="usual-price">${money(deal.usual)}</span>
          <span class="pct-badge">−${discountPct(deal)}%</span>
          <span class="saving">You save ${money(savingUsd(deal))}</span>
        </div>
        <dl class="fact-table">
          <div><dt>Store</dt><dd>${esc(deal.store)}</dd></div>
          <div><dt>Category</dt><dd>${esc(deal.category)}</dd></div>
          <div><dt>Sale price</dt><dd>${money(deal.sale)}</dd></div>
          <div><dt>Usual price</dt><dd>${money(deal.usual)}</dd></div>
          <div><dt>Discount</dt><dd>${discountPct(deal)}% off</dd></div>
          <div><dt>You save</dt><dd>${money(savingUsd(deal))}</dd></div>
          <div><dt>Price checked</dt><dd>${esc(CHECKED_DATE)}</dd></div>
          <div><dt>Price source</dt><dd>${esc(deal.source)}</dd></div>
        </dl>
        <p class="verdict-box"><strong>${v.label}.</strong> ${v.note}</p>
        ${deal.highlight ? `<p class="highlight-line">${esc(deal.highlight)}</p>` : ""}
        <a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
      </div>
    </article>
    ${related.length ? `
    <section class="related">
      <h3>More ${esc(deal.category)} deals</h3>
      <ul class="grid">${related.map(cardHtml).join("")}</ul>
    </section>` : ""}
  `;
  view.querySelectorAll(".deal-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      location.hash = `#/deal/${card.dataset.slug}`;
    });
  });
  window.scrollTo(0, 0);
}

function render() {
  const state = readState();
  // Keep the toolbar in sync with the address bar.
  qInput.value = state.q;
  categorySelect.value = state.category;
  storeSelect.value = state.store;
  discountSelect.value = String(state.minDiscount);
  sortSelect.value = state.sort;
  if (state.route.startsWith("deal/")) {
    renderDetail(state.route.slice(5));
  } else {
    renderGrid(state);
  }
}

// ---------- header stats ----------

function renderStats() {
  document.getElementById("stat-deals").textContent = DEALS.length;
  document.getElementById("stat-stores").textContent = STORES.length;
  document.getElementById("stat-cats").textContent = CATEGORIES.length;
  document.getElementById("stat-savings").textContent = money(Math.round(totalSavings()));
}

// ---------- wiring ----------

function fillSelect(select, items, allLabel) {
  select.innerHTML = `<option value="All">${allLabel}</option>` +
    items.map((item) => `<option value="${esc(item)}">${esc(item)}</option>`).join("");
}

fillSelect(categorySelect, CATEGORIES, "All categories");
fillSelect(storeSelect, STORES, "All stores");

function currentState() {
  return {
    route: "",
    q: qInput.value,
    category: categorySelect.value,
    store: storeSelect.value,
    minDiscount: Number(discountSelect.value),
    sort: sortSelect.value,
  };
}

function onFilterChange() {
  const state = currentState();
  writeState(state);
  renderGrid(state);
}

qInput.addEventListener("input", onFilterChange);
categorySelect.addEventListener("change", onFilterChange);
storeSelect.addEventListener("change", onFilterChange);
discountSelect.addEventListener("change", onFilterChange);
sortSelect.addEventListener("change", onFilterChange);
resetButton.addEventListener("click", () => {
  qInput.value = "";
  categorySelect.value = "All";
  storeSelect.value = "All";
  discountSelect.value = "0";
  sortSelect.value = "discount";
  onFilterChange();
});

window.addEventListener("hashchange", render);

renderStats();
render();
