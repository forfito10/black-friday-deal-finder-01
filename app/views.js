// HTML for the deal list and the deal pages. Every value is escaped before it
// goes into the page, and every number shown is computed from the deal data.

import { pctOff, saved } from "./filters.js";
import { VERDICTS } from "./data.js";

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const usd = (n) =>
  "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

const checkedWib = (iso) =>
  new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  }) + " WIB";

function verdictBadge(d) {
  const v = VERDICTS[d.verdict];
  return `<span class="verdict verdict-${escape(d.verdict)}">${escape(v.label)}</span>`;
}

export function card(d) {
  return `<article class="card" data-id="${escape(d.id)}">
  <div class="card-top">${verdictBadge(d)}<span class="pct">−${pctOff(d)}%</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta"><span class="store">${escape(d.store)}</span> · <span class="cat">${escape(d.category)}</span></p>
  <p class="price"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="save">save ${usd(saved(d))}</span></p>
  <p class="note">${escape(d.note)}</p>
  <p class="checked">Checked ${checkedWib(d.checked)} · ${escape(d.source)}</p>
  <p class="cta"><a href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function listHtml(deals) {
  if (deals.length === 0) {
    return `<p class="empty">No deal matches those filters. <a href="#/">Clear the filters</a> to see all 35 deals.</p>`;
  }
  return `<p class="count">${deals.length} deal${deals.length === 1 ? "" : "s"} shown — sorted by biggest discount first.</p>
<ul class="grid">${deals.map((d) => `<li>${card(d)}</li>`).join("")}</ul>`;
}

export function detailHtml(d) {
  return `<p class="back"><a href="#/">← All deals</a></p>
<article class="detail">
  <div class="card-top">${verdictBadge(d)}<span class="pct">−${pctOff(d)}%</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="meta"><span class="store">${escape(d.store)}</span> · <span class="cat">${escape(d.category)}</span></p>
  <dl class="facts">
    <div><dt>Sale price</dt><dd class="now">${usd(d.price)}</dd></div>
    <div><dt>Usual price</dt><dd><s>${usd(d.was)}</s></dd></div>
    <div><dt>Discount</dt><dd>${pctOff(d)}% off — you save ${usd(saved(d))}</dd></div>
    <div><dt>Verdict</dt><dd><strong>${escape(VERDICTS[d.verdict].label)}</strong> — ${escape(d.note)}</dd></div>
    <div><dt>Price checked</dt><dd>${checkedWib(d.checked)}</dd></div>
    <div><dt>Read in</dt><dd>${escape(d.source)}</dd></div>
  </dl>
  <p class="cta big"><a href="${escape(d.url)}" target="_blank" rel="noopener">View it at ${escape(d.store)} ↗</a></p>
  <p class="warn">Prices move fast on Black Friday — confirm the price at the store before you buy.</p>
</article>`;
}

export function missingHtml() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
