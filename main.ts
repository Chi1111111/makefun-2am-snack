// Three ingredients, one pan, zero respectable decisions.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const recipeLines = [
  "Midnight Miso Butter Toast",
  "Ingredients: 1 thick slice of bread, 2 teaspoons white miso, 10 g butter.",
  "1. Mash the miso into the soft butter until no pale streaks remain.",
  "2. Spread it edge to edge; bare corners are where regret lives.",
  "3. Toast in a dry pan over medium heat for 90 seconds per side.",
  "4. Rest 30 seconds, then eat standing up, as tradition demands.",
  "Salty, caramelised, and finished before your conscience wakes.",
];
const recipe = recipeLines.join("\n");
if (recipe.length > 700) throw new Error(`Recipe is ${recipe.length} characters; cap is 700.`);
if (!recipeLines[1].startsWith("Ingredients:")) throw new Error("Ingredient line lost its label.");

const kitchen = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(kitchen, { recursive: true });
const card = join(kitchen, "entry.txt");
await writeFile(card, recipe + "\n", "utf8");
const served = (await readFile(card, "utf8")).trimEnd();
if (served.split("\n").length !== recipeLines.length) {
  throw new Error("A line went missing between pan and plate.");
}
console.log(served);
console.log(`-- ${served.length} characters, saved to ${card}`);
