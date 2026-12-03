import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Midnight Cheese-Skirt Miso Toast
1 thick sourdough slice
1/3 cup sharp cheddar, grated
1 tsp white miso
1 tsp honey
1 tsp chili crisp

Fork-mash miso into cheddar. Scatter it in a cold pan wider than the bread; press the slice onto it, cheese spilling past every edge. Medium-low, lid on, 3 minutes, untouched, until the skirt fries lacy, deep-golden, and the middle turns to lava. Slide out; rest 30 seconds. Zigzag honey over the skirt, spoon chili crisp on top, oil and all. Eat standing at the counter, crackling: shattering lace, molten center, miso hum, chili crunch. Five minutes, one pan.`;

const targets: string[] = ["/output/entry.txt", "./output/entry.txt", "./entry.txt"];

let written = false;
for (const target of targets) {
  try {
    const slash = target.lastIndexOf("/");
    if (slash > 0) {
      mkdirSync(target.slice(0, slash), { recursive: true });
    }
    writeFileSync(target, ENTRY, "utf8");
    written = true;
    break;
  } catch {
    continue;
  }
}

if (!written) {
  throw new Error("entry.txt could not be written to any fallback path");
}
