// Donut Duel entry — brown-butter glazed brioche donuts (v3, final).
// Full numbered method: mix -> knead -> proof -> shape -> fry -> glaze.
// Beginner markers: yeast foam, poke test, bread-cube oil test, ribbon glaze.
// Writes the complete recipe to /output/entry.txt (gate: 1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `BROWN-BUTTER GLAZED BRIOCHE DONUTS - 12 donuts, 2 proofs, fry 175C.

DOUGH: 320g bread flour, 7g instant yeast, 50g caster sugar, 5g fine salt, 120ml whole milk, 2 large eggs, 60g soft butter, 1 tsp vanilla. FRY: 1L neutral oil. GLAZE: 40g butter, 150g icing sugar, 30ml milk, 1 tsp vanilla, 1g salt, 30g toasted pecans.

1. Warm milk to 38C; stir in yeast and 1 tsp sugar. Rest 10 min till foamy.
2. Mix flour, sugar, salt; add milk, eggs, vanilla; knead 8 min until smooth.
3. Beat soft butter in bit by bit; knead 5 min till glossy.
4. Cover; rise 60-75 min till doubled.
5. Roll 1.5cm thick; cut 12 rings (8cm cutter, 3cm hole). Re-roll scraps once.
6. Proof 30-40 min until puffy; poke springs back slowly.
7. Fry at 175C, 60-75 sec a side, until deep golden; drain 2 min. No thermometer? Bread browns in 30 sec.
8. Melt glaze butter 3-4 min until amber and nutty; whisk in sugar, milk, vanilla, salt until it ribbons off the spoon.
9. Dip warm donuts, add pecans, set 10 min. Eat same day.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} chars)`);
