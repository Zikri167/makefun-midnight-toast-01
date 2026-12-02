import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Midnight Miso Frico Toast
1 thick sourdough slice
1/3 cup sharp cheddar, grated
1 tsp white miso
1 tsp honey
Pinch chili flakes

Fork-mash miso into cheddar until clumpy. Heap it edge to edge on the bread, lay cheese-side down in a dry skillet over medium-low heat, cover, and cook 3 minutes until it melts into a lacy golden frico. Flip once; crisp the bread in the cheese fat 1 minute. Zigzag honey over the bubbling crust, dust with chili. Eat standing at the counter while it crackles: shattering cheese, salty miso hum, spicy honey shine. Five minutes, one pan, total midnight bliss.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
