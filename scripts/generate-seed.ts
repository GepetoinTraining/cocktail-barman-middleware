import { readFile, writeFile } from "fs/promises";

const INGREDIENTS_FILE = "./data/processed/ingredients.json";
const RECIPES_FILE = "./data/processed/recipes.json";
const TEMPLATES_FILE = "./data/processed/templates.json";

const SEED_DIR = "./data/seed";

async function generateSeed() {
  const ingredients = JSON.parse(await readFile(INGREDIENTS_FILE, "utf-8"));
  const recipes = JSON.parse(await readFile(RECIPES_FILE, "utf-8"));

  let templates;
  try {
    templates = JSON.parse(await readFile(TEMPLATES_FILE, "utf-8"));
  } catch {
    // Generate default templates if not present
    templates = [
      { id: "sour", name: "Sour", technique: "shake" },
      { id: "old-fashioned", name: "Old Fashioned", technique: "stir" },
      { id: "martini", name: "Martini", technique: "stir" },
      { id: "negroni", name: "Negroni", technique: "stir" },
      { id: "highball", name: "Highball", technique: "build" },
      { id: "collins", name: "Collins", technique: "build" },
      { id: "manhattan", name: "Manhattan", technique: "stir" },
      { id: "flip", name: "Flip", technique: "shake" },
      { id: "julep", name: "Julep", technique: "build" },
      { id: "tiki", name: "Tiki", technique: "shake" },
      { id: "hot", name: "Hot", technique: "build" },
      { id: "shot", name: "Shot", technique: "layer" },
      { id: "frozen", name: "Frozen", technique: "blend" },
      { id: "spritz", name: "Spritz", technique: "build" },
    ];
  }

  // Generate ingredients seed
  const ingredientsSeed = `// Auto-generated - do not edit manually
import type { InferInsertModel } from "drizzle-orm";
import type { ingredients } from "../../src/db/schema";

type NewIngredient = InferInsertModel<typeof ingredients>;

export const ingredientsSeed: NewIngredient[] = ${JSON.stringify(ingredients, null, 2)};
`;

  // Generate templates seed
  const templatesSeed = `// Auto-generated - do not edit manually
import type { InferInsertModel } from "drizzle-orm";
import type { templates } from "../../src/db/schema";

type NewTemplate = InferInsertModel<typeof templates>;

export const templatesSeed: NewTemplate[] = ${JSON.stringify(templates, null, 2)};
`;

  // Generate recipes seed
  const recipesSeed = `// Auto-generated - do not edit manually
import type { InferInsertModel } from "drizzle-orm";
import type { recipes } from "../../src/db/schema";

type NewRecipe = InferInsertModel<typeof recipes>;

export const recipesSeed: NewRecipe[] = ${JSON.stringify(recipes, null, 2)};
`;

  await writeFile(`${SEED_DIR}/01-ingredients.ts`, ingredientsSeed);
  await writeFile(`${SEED_DIR}/02-templates.ts`, templatesSeed);
  await writeFile(`${SEED_DIR}/03-recipes.ts`, recipesSeed);

  console.log(`✅ Generated seed files:`);
  console.log(`   ${SEED_DIR}/01-ingredients.ts (${ingredients.length} records)`);
  console.log(`   ${SEED_DIR}/02-templates.ts (${templates.length} records)`);
  console.log(`   ${SEED_DIR}/03-recipes.ts (${recipes.length} records)`);
}

generateSeed().catch(console.error);
