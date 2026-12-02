import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe = `Midnight Brown-Butter Peanut-Miso Toast

1 thick sourdough slice plus four pantry staples: 1 tablespoon butter, 1 tablespoon peanut butter, 1 teaspoon white miso, 1 teaspoon honey.

1. Melt butter in a small pan on medium heat, swirling until amber and nutty, ~2 minutes. Off heat, stir in peanut butter and miso until glossy.
2. Toast sourdough until deep golden and crisp, ~3 minutes.
3. Spoon sauce over hot toast to pool in every crevice.
4. Drizzle honey in a thin zigzag.

Eat at once: toasty brown butter, rich peanut, salty miso hum, honey shine - five minutes, one small pan.
`;

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, recipe, "utf8");
