import { readFile } from "fs/promises";

const RECIPES_FILE = "./data/processed/recipes.json";
const INGREDIENTS_FILE = "./data/processed/ingredients.json";

interface Recipe {
  id: string;
  name: string;
  spec: { ingredientId: string; amount: number; unit: string }[];
  tags?: string[];
}

interface Ingredient {
  id: string;
  name: string;
}

async function validateRefs() {
  const recipes: Recipe[] = JSON.parse(await readFile(RECIPES_FILE, "utf-8"));
  const ingredients: Ingredient[] = JSON.parse(await readFile(INGREDIENTS_FILE, "utf-8"));

  const ingredientIds = new Set(ingredients.map((i) => i.id));

  const errors: { recipe: string; missing: string[] }[] = [];
  const allMissing = new Set<string>();
  const usageCounts = new Map<string, number>();

  for (const recipe of recipes) {
    const missing: string[] = [];

    for (const line of recipe.spec) {
      // Count usage
      usageCounts.set(line.ingredientId, (usageCounts.get(line.ingredientId) || 0) + 1);

      if (!ingredientIds.has(line.ingredientId)) {
        missing.push(line.ingredientId);
        allMissing.add(line.ingredientId);
      }
    }

    if (missing.length > 0) {
      errors.push({ recipe: recipe.id, missing });
    }
  }

  // Report
  console.log(`\n📊 Validation Report`);
  console.log(`   Recipes: ${recipes.length}`);
  console.log(`   Ingredients in vocab: ${ingredientIds.size}`);
  console.log(`   Unique ingredients used: ${usageCounts.size}`);

  if (errors.length === 0) {
    console.log(`\n✅ All references valid!`);
  } else {
    console.log(`\n❌ ${errors.length} recipes with missing ingredients:\n`);

    for (const err of errors.slice(0, 20)) {
      console.log(`   ${err.recipe}: [${err.missing.join(", ")}]`);
    }

    if (errors.length > 20) {
      console.log(`   ... and ${errors.length - 20} more`);
    }

    console.log(`\n📝 All missing ingredients (add to vocabulary):\n`);
    const sortedMissing = [...allMissing].sort();
    for (const id of sortedMissing) {
      console.log(`   "${id}",`);
    }
  }

  // Unused ingredients
  const unused = [...ingredientIds].filter((id) => !usageCounts.has(id));
  if (unused.length > 0) {
    console.log(`\n⚠️  ${unused.length} ingredients in vocab but never used:`);
    for (const id of unused.slice(0, 10)) {
      console.log(`   ${id}`);
    }
  }

  // Most used
  const topUsed = [...usageCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15);

  console.log(`\n🏆 Top 15 ingredients by usage:`);
  for (const [id, count] of topUsed) {
    console.log(`   ${count.toString().padStart(3)} × ${id}`);
  }

  return errors.length === 0;
}

validateRefs().catch(console.error);
