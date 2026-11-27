# Checked Friday — Black Friday Deal Finder

A static deal-finder site of 35 real Black Friday and Cyber Monday deals, each
checked at its store on 27 Nov 2026. Every deal shows its product, store, link
to the product at that store, sale price, usual price, discount, check time,
the source the price was read in, and an honest verdict (new low / strong deal /
good deal / modest cut). Search and filters by category, store and discount
work; deals can be sorted by biggest discount, biggest dollar saving, price,
or new lows first.

## Run it

```sh
node main.ts            # writes the site to /output (or MAKEFUN_OUTPUT_DIR)
# or serve app/ directly:
python3 -m http.server --directory app 8080
```

## Files

- `app/index.html` — page shell, search and filter controls
- `app/data.js` — the 35 verified deals (price, usual price, store, link, check time, source, verdict)
- `app/filters.js` — discount math, filtering, sorting (pure functions)
- `app/views.js` — deal cards, list and deal pages
- `app/main.js` — hash routes (#/ and #/deal/<id>) and control wiring
- `app/style.css` — all styling (system fonts only, no network loads)
- `main.ts` — copies app/ + screenshots/ to /output and writes dossier.json
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `screenshots/` — 4 renders of the site (desktop cover, deal page, phone, filtered view)

## How the deals were checked

An agent read each price at the store named on its card, or in a deals source
that names the store (9to5Toys, TradingView/Benzinga, The Verge, BeastCompare,
The Gadgeteer, Koupon.ai, ComicBook, NerdSnack, HomeAutomationWeekly,
BeeBulletin, Interfiction, TrendThread), on 27 Nov 2026. Store pages that
block automated reads (Walmart showed a bot check) were verified through the
named deals sources instead, as the bounty allows. The discount is computed
from the sale and usual prices. Prices move fast on Black Friday — the site
says so, and tells shoppers to confirm at the store before buying.

Entered on [make.fun](https://make.fun/bounty/black-friday-deal-finder-01) ·
Black Friday deal finder bounty, $250 in USDC.
