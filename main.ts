import { mkdirSync, writeFileSync } from "node:fs";

// A simple homemade perfume inspired by the public notes of
// Coco Mademoiselle — not a copy of the commercial formula.
const recipe = `Homemade Coco-Inspired Perfume (10 ml)

You need: 10 ml spray bottle, 8 ml perfumer's alcohol (or 95% vodka), small glass, spoon, funnel, label.

1. Base (lasting): in glass add 3 drops patchouli, 2 vetiver, 3 vanilla, 4 white musk. Stir.
2. Heart (floral): add 5 rose, 4 jasmine, 2 lychee fragrance oil. Stir.
3. Top (bright): add 6 sweet orange, 4 bergamot. Stir, then pour in alcohol slowly.
4. Funnel into bottle, shake 30 seconds, label with date. Rest 7-14 days in dark drawer, shake daily - scent softens and blends.
5. Spray pulse points; use within 6 months.

Tip: patch-test on wrist/paper first; wait a day before judging. Too sharp? +1 vanilla. Too soft? +1 orange. Keep from eyes/flames; stop if skin itches.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log("Wrote /output/entry.txt");
