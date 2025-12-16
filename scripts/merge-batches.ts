import { readdir, readFile, writeFile } from "fs/promises";
import { join } from "path";

const RAW_DIR = "./data/raw/recipes";
const OUTPUT_FILE = "./data/processed/recipes.json";
const META_FILE = "./data/raw/_meta.json";

interface Recipe {
  id: string;
  name: string;
  template: string;
  spec: { ingredientId: string; amount: number; unit: string }[];
  [key: string]: any;
}

interface BatchMeta {
  batch: number;
  count: number;
  unlisted_ingredients?: string[];
  notes?: string;
}

async function mergeBatches() {
  const files = await readdir(RAW_DIR);
  const batchFiles = files
    .filter((f) => f.startsWith("batch-") && f.endsWith(".json"))
    .sort((a, b) => {
      const numA = parseInt(a.match(/batch-(\d+)/)?.[1] || "0");
      const numB = parseInt(b.match(/batch-(\d+)/)?.[1] || "0");
      return numA - numB;
    });

  console.log(`Found ${batchFiles.length} batch files`);

  const allRecipes: Recipe[] = [];
  const allMeta: BatchMeta[] = [];
  const seenIds = new Set<string>();
  const duplicates: string[] = [];

  for (const file of batchFiles) {
    const path = join(RAW_DIR, file);
    const content = await readFile(path, "utf-8");

    let parsed: any;
    try {
      parsed = JSON.parse(content);
    } catch (e) {
      console.error(`❌ Failed to parse ${file}:`, e);
      continue;
    }

    // Handle array or object with recipes array
    const recipes: Recipe[] = Array.isArray(parsed)
      ? parsed.filter((r: any) => r.id && !r._meta)
      : parsed.recipes || [];

    // Extract meta if present
    const meta = Array.isArray(parsed)
      ? parsed.find((r: any) => r._meta)?._meta
      : parsed._meta;

    if (meta) {
      allMeta.push(meta);
    }

    for (const recipe of recipes) {
      if (seenIds.has(recipe.id)) {
        duplicates.push(recipe.id);
        continue;
      }
      seenIds.add(recipe.id);
      allRecipes.push(recipe);
    }

    console.log(`  ✓ ${file}: ${recipes.length} recipes`);
  }

  // Write merged recipes
  await writeFile(OUTPUT_FILE, JSON.stringify(allRecipes, null, 2));
  console.log(`\n✅ Merged ${allRecipes.length} recipes → ${OUTPUT_FILE}`);

  // Write updated meta
  const metaSummary = {
    totalRecipes: allRecipes.length,
    batches: batchFiles.length,
    duplicatesSkipped: duplicates,
    unlistedIngredients: [...new Set(allMeta.flatMap((m) => m.unlisted_ingredients || []))],
    processedAt: new Date().toISOString(),
  };
  await writeFile(META_FILE, JSON.stringify(metaSummary, null, 2));

  if (duplicates.length > 0) {
    console.log(`\n⚠️  Skipped ${duplicates.length} duplicates:`, duplicates);
  }

  return allRecipes;
}

mergeBatches().catch(console.error);
