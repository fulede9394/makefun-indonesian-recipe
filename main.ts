// Nasi Goreng — Indonesian fried rice, served as a single recipe text.
// The program builds the recipe from structured data and writes it to
// the grading output file. No network, no randomness: the same input
// always produces the same plate.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const CONFIG = {
  outDir: "/output",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 1000,
};

type Ingredient = { item: string; amount: string };

const DISH = {
  name: "Nasi Goreng",
  tagline: "Indonesian fried rice",
};

const INGREDIENTS: Ingredient[] = [
  { item: "day-old jasmine rice", amount: "2 cups, cold" },
  { item: "kecap manis", amount: "2 tbsp" },
  { item: "garlic cloves", amount: "2, minced" },
  { item: "shallots", amount: "2, sliced" },
  { item: "red chilli", amount: "1, sliced" },
  { item: "shrimp paste (terasi)", amount: "1 tsp" },
  { item: "eggs", amount: "2" },
  { item: "chicken or prawns", amount: "100 g, diced" },
  { item: "cooking oil", amount: "2 tbsp" },
  { item: "salt and white pepper", amount: "a pinch" },
];

const STEPS: string[] = [
  "Heat the oil in a wok on high heat until shimmering. Scramble the eggs until just set, about 40 seconds, then lift out.",
  "Fry the shallots, garlic, chilli and shrimp paste 30 seconds until fragrant, then add the chicken or prawns and cook 2 minutes until opaque.",
  "Add the cold rice, breaking up clumps. Pour over the kecap manis and toss on high heat 3 minutes until every grain is glossy and dark.",
  "Return the egg, season, and toss 30 seconds. Serve at once, egg on top, krupuk on the side.",
];

const TASTING_NOTE =
  "Smoky from the wok, sweet-savoury from the kecap manis, with a warm chilli hum — every grain separate and glossy, crisp krupuk, soft rich egg.";

function formatIngredients(list: Ingredient[]): string {
  return list.map((entry) => `- ${entry.item}: ${entry.amount}`).join("\n");
}

function formatSteps(list: string[]): string {
  return list.map((step, index) => `${index + 1}. ${step}`).join("\n");
}

function renderRecipe(): string {
  const parts = [
    `${DISH.name} — ${DISH.tagline}`,
    "",
    "Ingredients",
    formatIngredients(INGREDIENTS),
    "",
    "Method",
    formatSteps(STEPS),
    "",
    TASTING_NOTE,
  ];
  return parts.join("\n") + "\n";
}

function validate(text: string): void {
  // A recipe that reads as nothing but air is not a recipe at all.
  if (!text.trim()) {
    throw new Error("recipe text must not be blank");
  }
  if (text.length < CONFIG.minChars || text.length > CONFIG.maxChars) {
    throw new Error(
      `recipe must be ${CONFIG.minChars}-${CONFIG.maxChars} chars, got ${text.length}`,
    );
  }
}

async function main(): Promise<void> {
  const text = renderRecipe();
  validate(text);
  await mkdir(CONFIG.outDir, { recursive: true });
  const target = join(CONFIG.outDir, CONFIG.fileName);
  await writeFile(target, text, "utf8");
  console.log(`wrote ${target} (${text.length} chars)`);
}

await main();
