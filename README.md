# japan-in-numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mideeeee12-oss/japan-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mideeeee12-oss/japan-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Japan in Numbers.** A national statistics site for Japan in which every figure carries its official source and year. Five linked pages: an **overview** (eight headline indicators — population 123.8 M, 29.3% aged 65+, life expectancy, births, GDP, unemployment, prices, visitors — each sourced, plus a century population chart), a **population** page (the 1920–2024 trend with a range switch, births/deaths/fertility tables, age-group shares, and a sortable prefecture table), an **economy** page (GDP, trade, minimum wage and a prices/unemployment chart switcher, 2019–2024), a **society** page (households, foreign residents, longevity, centenarians), and a **sources &amp; methods** page naming every series, publisher and caveat behind the numbers. Plain static files, no framework, no network: one page, one stylesheet, four small scripts, and a layout that folds down to a phone without losing the figures.

## Run it

```sh
node serve.ts
```

then open http://localhost:8127 in a desktop or phone browser. `main.ts` (Node 22, standard library only) is the program that hands the site in: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored library in `vendor/makefun-frontend.ts`, unchanged from the kit.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7s36cykt&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
