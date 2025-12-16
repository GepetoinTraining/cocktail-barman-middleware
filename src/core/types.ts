// Flavor vector - the atomic unit of taste
export interface FlavorVector {
  sweet: number;
  sour: number;
  bitter: number;
  boozy: number;
  botanical: number;
  citrus: number;
  fruity: number;
  herbal: number;
  spicy: number;
  smoky: number;
  creamy: number;
  nutty: number;
  floral: number;
}

// User's taste profile
export interface TasteProfile {
  preferences: Partial<FlavorVector>; // What they like (weights)
  tolerances?: Partial<FlavorVector>; // Max acceptable per dimension
  exploration: ExplorationStyle;
  history?: string[]; // Recipe IDs they've had
}

export type ExplorationStyle =
  | "anchor" // Sticks to one drink
  | "orbit" // 2-4 favorites, rotates
  | "adjacent" // Tries variants of known territory
  | "explorer" // Actively seeks new
  | "maximizer"; // Never repeats

// Recipe from database
export interface Recipe {
  id: string;
  name: string;
  template: string;
  category: string;
  spec: SpecLine[];
  technique: string;
  glass: string;
  ice?: string;
  garnish?: string;
  description?: string;
  flavorProfile: FlavorVector;
  tags?: string[];
}

export interface SpecLine {
  ingredientId: string;
  amount: number;
  unit: string;
}

// Ingredient from database
export interface Ingredient {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  abv: number;
  flavor: FlavorVector;
}

// Recommendation request
export interface RecommendRequest {
  preferences: Partial<FlavorVector>;
  exploration?: ExplorationStyle;
  exclude?: string[]; // Ingredient IDs to avoid
  includeOnly?: string[]; // Only these ingredients (inventory filter)
  history?: string[]; // Recipe IDs already tried
  limit?: number;
}

// Recommendation response
export interface Recommendation {
  recipe: Recipe;
  score: number;
  reason: string;
}

// Elicitation
export interface ElicitationQuestion {
  id: string;
  text: string;
  dimension: keyof FlavorVector | "exploration";
  options: ElicitationOption[];
}

export interface ElicitationOption {
  text: string;
  value: number | ExplorationStyle;
  signalDrink?: string;
}
