import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-pound banana cake: 1 lb each of flour, butter, sugar, eggs and very
// ripe bananas, with amounts in pounds and grams, steps with times and
// temperatures, two variations and three fail-proof tips.
const RECIPE = `ONE-POUND BANANA CAKE
1 lb (454 g) each: plain flour, soft butter, sugar, eggs (about 8), very ripe bananas (about 4, mashed).
Heat oven to 180C (350F). Grease a 23 cm round tin and line the base.
1. Beat butter and sugar 4 min until pale and fluffy.
2. Beat in eggs one at a time, then bananas and 1 tsp vanilla.
3. Fold in flour and 1 tsp baking powder with a large spoon; stop as soon as no flour shows.
4. Bake 55-60 min until golden, a skewer comes out clean and the top springs back.
Cool 10 min in the tin, then turn out. Moist, buttery crumb; deep banana aroma.
Variations: fold in 100 g dark chocolate chips; or swap the vanilla for rum and add 80 g chopped walnuts.
Tips: (1) Use black-spotted bananas - underripe ones taste flat and starchy. (2) Cream butter and sugar fully, or the cake stays dense. (3) Check at 50 min; overbaking dries the crumb.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const text = RECIPE.trim();
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry is ${text.length} characters, must be 1-1000`);
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} characters)`);
