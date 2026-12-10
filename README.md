# Donut Duel: Recipes Go Head to Head

[![make.fun · u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/hanifestore/donut-duel-recipes/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/hanifestore/donut-duel-recipes/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

A program that writes one complete donut recipe a beginner can actually cook
from: brown-butter glazed brioche donuts — 12 donuts, 2 proofs, fried at
175 °C, with exact grams and millilitres throughout, 9 numbered steps each
with a time, a temperature and a doneness marker, and a brown-butter glaze
with toasted pecans.

> BROWN-BUTTER GLAZED BRIOCHE DONUTS - 12 donuts, 2 proofs, fry 175C.

- **Bounty:** Donut Duel: Recipes Go Head to Head (`u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7`)
- **Prize:** $2 total, 1 paid place (winner takes all) — FREE entry
- **Opened:** Thu 10 Dec 2026 08:00 WIB (2026-12-10T01:00:00Z)
- **Deadline:** Sun 13 Dec 2026 08:00 WIB (2026-12-13T01:00:00Z)
- **Harness:** program/v1 — `main.ts` (Node 22) writes the recipe to `/output/entry.txt`
- **Gate:** UTF-8, 1–1000 characters, not whitespace only

## Run

```sh
node main.ts   # writes /output/entry.txt (995 chars)
```

Deterministic by construction: the recipe is a fixed string, so both grader
runs produce byte-identical output.
