# Deal Beacon — Black Friday Deal Finder 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/micayuna/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/micayuna/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Deal Beacon is a static deal finder for Black Friday & Cyber Monday 2026: **35 real deals**
from Amazon, Best Buy, Walmart and Target, across 10 categories (TVs, laptops, headphones,
tablets, gaming, kitchen, home, toys, wearables, e-readers).

Every price was checked on **28 Nov 2026** — on the store's own product page, or in a named
deals roundup that names the store. Each deal card shows where its price was read, and deals
whose price could not be verified were left out. Each deal also carries a plain
"really a deal?" verdict from its discount alone: **Strong deal** (half price or better),
**Good deal** (25% or more off), or **Modest deal** (a real but small cut).

## What it does

- Search by product, brand, store or category
- Filter by category, store and minimum discount; sort by discount, dollars saved or price
- A detail page per deal with the full price breakdown, the verdict and the price source
- Related deals in the same category
- A phone layout (single column, stacked toolbar)

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

No build step, no network: the site is plain files in `app/` (`index.html`, `style.css`,
`data.js`, `app.js`, `art.js`). Product pictures are detailed drawings made for this site — no store photos are used.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the kit's `buildDossier`.

## Sources

- iClarified Black Friday roundup, 27 Nov 2026 (Amazon deals)
- TechRadar Best Buy roundup, checked 28 Nov 2026 (Best Buy deals)
- Walmart product pages, checked live 28 Nov 2026 (Walmart deals)
- Target product pages, checked 28 Nov 2026; usual prices per Passion for Savings,
  28 Nov 2026 (Target deals)
