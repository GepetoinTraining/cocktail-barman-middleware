import { db } from "../db/client";
import { recipes, ingredients } from "../db/schema";
import { inArray, notInArray, sql } from "drizzle-orm";
import { flavorDistance, dominantFlavor } from "../core/flavor";
import type {
  RecommendRequest,
  Recommendation,
  Recipe,
  FlavorVector,
  ExplorationStyle,
} from "../core/types";

// Novelty weight by exploration style
const NOVELTY_WEIGHTS: Record<ExplorationStyle, number> = {
  anchor: -0.5, // Penalize novelty
  orbit: 0, // Neutral
  adjacent: 0.2, // Slight bonus
  explorer: 0.5, // Meaningful bonus
  maximizer: 1.0, // Maximize novelty
};

export async function recommend(
  request: RecommendRequest,
): Promise<Recommendation[]> {
  const {
    preferences,
    exploration = "orbit",
    exclude = [],
    includeOnly,
    history = [],
    limit = 5,
  } = request;

  // Fetch recipes from database
  let query = db.select().from(recipes);

  // Execute query
  const allRecipes = await query;

  // Filter by inventory if specified
  let filtered = allRecipes;

  if (includeOnly && includeOnly.length > 0) {
    filtered = filtered.filter((r) => {
      const spec = r.spec as { ingredientId: string }[];
      return spec.every((s) => includeOnly.includes(s.ingredientId));
    });
  }

  // Filter out excluded ingredients
  if (exclude.length > 0) {
    filtered = filtered.filter((r) => {
      const spec = r.spec as { ingredientId: string }[];
      return !spec.some((s) => exclude.includes(s.ingredientId));
    });
  }

  // Score each recipe
  const scored = filtered.map((recipe) => {
    const flavorProfile = recipe.flavorProfile as FlavorVector;

    // Base match score (inverse of distance)
    const distance = flavorDistance(flavorProfile, preferences);
    const matchScore = 1 / (1 + distance);

    // Novelty score (distance from history)
    let noveltyScore = 0;
    if (history.length > 0 && !history.includes(recipe.id)) {
      noveltyScore = 0.2; // Bonus for not being in history
    }
    if (history.includes(recipe.id)) {
      noveltyScore = -0.3; // Penalty for repeat
    }

    // Weight novelty by exploration style
    const noveltyWeight = NOVELTY_WEIGHTS[exploration];
    const totalScore = matchScore + noveltyScore * noveltyWeight;

    return {
      recipe: recipe as unknown as Recipe,
      score: Math.round(totalScore * 100) / 100,
      reason: generateReason(flavorProfile, preferences, exploration),
    };
  });

  // Sort by score descending
  scored.sort((a, b) => b.score - a.score);

  // Return top N
  return scored.slice(0, limit);
}

function generateReason(
  recipeProfile: FlavorVector,
  preferences: Partial<FlavorVector>,
  exploration: ExplorationStyle,
): string {
  const dominant = dominantFlavor(recipeProfile);
  const prefDominant = Object.entries(preferences).sort(
    ([, a], [, b]) => (b ?? 0) - (a ?? 0),
  )[0]?.[0];

  if (dominant === prefDominant) {
    return `Matches your ${dominant} preference`;
  }

  if (recipeProfile[dominant] > 0.6) {
    return `Strong ${dominant} character`;
  }

  if (exploration === "explorer" || exploration === "maximizer") {
    return `Something different to try`;
  }

  return `Balanced profile`;
}

// Quick lookup by ID
export async function getRecipeById(id: string): Promise<Recipe | null> {
  const result = await db
    .select()
    .from(recipes)
    .where(sql`${recipes.id} = ${id}`)
    .limit(1);
  return (result[0] as unknown as Recipe) ?? null;
}

// Get recipes by template
export async function getRecipesByTemplate(
  template: string,
): Promise<Recipe[]> {
  const result = await db
    .select()
    .from(recipes)
    .where(sql`${recipes.template} = ${template}`);
  return result as unknown as Recipe[];
}
