// src/db/seed.ts
import { db } from "./client";
import { ingredients, templates, recipes } from "./schema";
import { ingredientsSeed } from "../../data/seed/01-ingredients";
import { templatesSeed } from "../../data/seed/02-templates";
import { recipesSeed } from "../../data/seed/03-recipes";

async function seed() {
  console.log("🌱 Seeding database...\n");

  // Clear existing data (order matters for FK constraints)
  console.log("   Clearing existing data...");
  await db.delete(recipes);
  await db.delete(templates);
  await db.delete(ingredients);

  // Insert in FK order
  console.log(`   Inserting ${ingredientsSeed.length} ingredients...`);
  await db.insert(ingredients).values(ingredientsSeed);

  console.log(`   Inserting ${templatesSeed.length} templates...`);
  await db.insert(templates).values(templatesSeed);

  console.log(`   Inserting ${recipesSeed.length} recipes...`);
  await db.insert(recipes).values(recipesSeed);

  console.log("\n✅ Seed complete!");
  console.log(`   ${ingredientsSeed.length} ingredients`);
  console.log(`   ${templatesSeed.length} templates`);
  console.log(`   ${recipesSeed.length} recipes`);

  process.exit(0);
}

seed().catch((e) => {
  console.error("❌ Seed failed:", e);
  process.exit(1);
});
