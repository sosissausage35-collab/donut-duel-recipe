// Donut Duel: The 1 kg High-Protein Recipe — make.fun entry.
// Writes one complete donut recipe for 1 kg of high-protein flour
// to /output/entry.txt. Gate: 1-1000 characters of UTF-8 text.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = `High-Protein Donuts (1 kg flour, ~30 donuts)
Ingredients: 1 kg high-protein flour, 11 g instant yeast, 120 g sugar, 15 g salt, 2 large eggs (100 g), 420 ml warm milk (40°C), 80 g soft butter.
1. Mix flour, yeast, sugar, salt. Add eggs and milk; knead 8 min until smooth. Add butter; knead 7 min more until elastic and windowpane-thin.
2. Proof 60 min at 28°C until doubled. Punch down, roll 1.5 cm thick, cut 8 cm rings. Proof 30 min until puffy.
3. Fry at 175°C, 60-75 sec per side, until golden. Drain on a rack 2 min.
Toppings: (A) Vanilla glaze: 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip warm donuts. (B) Cinnamon sugar: 150 g sugar + 2 tsp cinnamon; toss hot donuts in melted butter, then coat.
Tips: 1. Keep oil at 175°C — cooler oil soaks in and turns greasy. 2. Never rush proofing: under-proofed dough will not rise fully in the fryer. 3. Fry in small batches and store airtight to stay soft.`;

const length = [...RECIPE].length; // count Unicode code points, not UTF-16 units
if (length === 0 || length > 1000 || RECIPE.trim().length === 0) {
  console.error(`Recipe length ${length} is outside the 1-1000 character gate.`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");

// Read back and confirm the file on disk matches the recipe exactly.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== RECIPE) {
  console.error("Read-back mismatch: /output/entry.txt does not match the recipe.");
  process.exit(1);
}
console.log(`Wrote /output/entry.txt (${length} characters).`);
