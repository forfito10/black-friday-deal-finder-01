// Pure deal logic: discount math, filtering and sorting. No DOM here, so the
// same functions can be tested on their own.

export function pctOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saved(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

const VERDICT_RANK = { "new-low": 0, strong: 1, good: 2, modest: 3 };

export function applyFilters(deals, f) {
  const q = (f.q || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q)) return false;
    if (f.category && f.category !== "All" && d.category !== f.category) return false;
    if (f.store && f.store !== "All" && d.store !== f.store) return false;
    if (f.minPct && pctOff(d) < f.minPct) return false;
    if (f.verdict && f.verdict !== "All" && d.verdict !== f.verdict) return false;
    return true;
  });
}

export function sortDeals(deals, key) {
  const arr = [...deals];
  switch (key) {
    case "saved":
      return arr.sort((a, b) => saved(b) - saved(a) || pctOff(b) - pctOff(a));
    case "price-asc":
      return arr.sort((a, b) => a.price - b.price);
    case "price-desc":
      return arr.sort((a, b) => b.price - a.price);
    case "new-low":
      return arr.sort(
        (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || pctOff(b) - pctOff(a),
      );
    case "discount":
    default:
      return arr.sort((a, b) => pctOff(b) - pctOff(a) || saved(b) - saved(a));
  }
}
