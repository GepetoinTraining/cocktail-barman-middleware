import { nanoid } from "nanoid";
import type { FlavorVector, Recipe, Ingredient, SpecLine } from "../core/types";
import { emptyFlavor } from "../core/flavor";
import { checkBalance } from "../core/balance";

export interface Template {
  id: string;
  name: string;
  description: string;
  technique: "shaken" | "stirred" | "built";
  defaultGlass: string;
  slots: TemplateSlot[];
}

export interface TemplateSlot {
  role: string;
  validCategories: string[];
  required: boolean;
  defaultRatio: number;
}

export interface GenerationConstraints {
  mustInclude?: string[];
  exclude?: string[];
  targetProfile?: Partial<FlavorVector>;
  minNovelty?: number;
  minMatch?: number;
  maxAbv?: number;
}

// Core templates for cocktail generation
export const TEMPLATES: Template[] = [
  {
    id: "sour",
    name: "Sour",
    description: "Spirit + citrus + sweet",
    technique: "shaken",
    defaultGlass: "coupe",
    slots: [
      {
        role: "base",
        validCategories: ["spirit"],
        required: true,
        defaultRatio: 1.0,
      },
      {
        role: "citrus",
        validCategories: ["citrus"],
        required: true,
        defaultRatio: 0.5,
      },
      {
        role: "sweet",
        validCategories: ["syrup", "liqueur"],
        required: true,
        defaultRatio: 0.5,
      },
    ],
  },
  {
    id: "oldFashioned",
    name: "Old Fashioned",
    description: "Spirit + sugar + bitters",
    technique: "stirred",
    defaultGlass: "rocks",
    slots: [
      {
        role: "base",
        validCategories: ["spirit"],
        required: true,
        defaultRatio: 1.0,
      },
      {
        role: "sweet",
        validCategories: ["syrup"],
        required: true,
        defaultRatio: 0.15,
      },
      {
        role: "bitters",
        validCategories: ["bitters"],
        required: true,
        defaultRatio: 0.05,
      },
    ],
  },
  {
    id: "martini",
    name: "Martini",
    description: "Spirit + aromatized wine",
    technique: "stirred",
    defaultGlass: "martini",
    slots: [
      {
        role: "base",
        validCategories: ["spirit"],
        required: true,
        defaultRatio: 1.0,
      },
      {
        role: "modifier",
        validCategories: ["vermouth", "fortified"],
        required: true,
        defaultRatio: 0.3,
      },
    ],
  },
  {
    id: "highball",
    name: "Highball",
    description: "Spirit + lengthener",
    technique: "built",
    defaultGlass: "highball",
    slots: [
      {
        role: "base",
        validCategories: ["spirit"],
        required: true,
        defaultRatio: 1.0,
      },
      {
        role: "lengthener",
        validCategories: ["soda", "juice", "tonic"],
        required: true,
        defaultRatio: 2.0,
      },
    ],
  },
  {
    id: "negroni",
    name: "Negroni Family",
    description: "Spirit + bitter liqueur + vermouth",
    technique: "stirred",
    defaultGlass: "rocks",
    slots: [
      {
        role: "base",
        validCategories: ["spirit"],
        required: true,
        defaultRatio: 1.0,
      },
      {
        role: "bitter",
        validCategories: ["amaro", "bitter liqueur"],
        required: true,
        defaultRatio: 1.0,
      },
      {
        role: "vermouth",
        validCategories: ["vermouth"],
        required: true,
        defaultRatio: 1.0,
      },
    ],
  },
];

function selectTemplate(
  constraints: GenerationConstraints,
  templates: Template[],
): Template {
  // If target profile has high bitterness, prefer negroni template
  if (
    constraints.targetProfile?.bitter &&
    constraints.targetProfile.bitter > 0.6
  ) {
    const negroni = templates.find((t) => t.id === "negroni");
    if (negroni) return negroni;
  }

  // If target profile is citrusy/sour, prefer sour template
  if (
    (constraints.targetProfile?.citrus &&
      constraints.targetProfile.citrus > 0.5) ||
    (constraints.targetProfile?.sour && constraints.targetProfile.sour > 0.5)
  ) {
    const sour = templates.find((t) => t.id === "sour");
    if (sour) return sour;
  }

  // If low ABV preferred, go highball
  if (constraints.maxAbv && constraints.maxAbv < 20) {
    const highball = templates.find((t) => t.id === "highball");
    if (highball) return highball;
  }

  // Default to sour - most versatile
  return templates.find((t) => t.id === "sour") || templates[0];
}

function weightedRandom<T extends { id: string }>(
  candidates: T[],
  constraints: GenerationConstraints,
): T {
  // Prefer must-include items
  if (constraints.mustInclude) {
    const preferred = candidates.find((c) =>
      constraints.mustInclude!.includes(c.id),
    );
    if (preferred) return preferred;
  }

  // Otherwise random selection
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function fillTemplate(
  template: Template,
  constraints: GenerationConstraints,
  ingredients: Map<string, Ingredient>,
): Recipe {
  const spec: SpecLine[] = [];

  for (const slot of template.slots) {
    const candidates = Array.from(ingredients.values())
      .filter((i) => slot.validCategories.includes(i.category))
      .filter((i) => !constraints.exclude?.includes(i.id));

    if (slot.required && candidates.length === 0) {
      throw new Error(`No valid ingredient for slot ${slot.role}`);
    }

    const selected = weightedRandom(candidates, constraints);

    if (selected) {
      const baseAmount = 60; // ml for base spirit
      const amount = baseAmount * slot.defaultRatio;
      spec.push({ ingredientId: selected.id, amount, unit: "ml" });
    }
  }

  return {
    id: `gen_${nanoid(12)}`,
    name: "",
    template: template.id,
    category: "generated",
    spec,
    glass: template.defaultGlass,
    technique: template.technique,
    garnish: "",
    description: "",
    flavorProfile: emptyFlavor(),
  };
}

export function computeFlavorProfile(
  spec: SpecLine[],
  ingredients: Map<string, Ingredient>,
): FlavorVector {
  const profile = emptyFlavor();
  let totalWeight = 0;

  for (const line of spec) {
    const ing = ingredients.get(line.ingredientId);
    if (!ing?.flavor) continue;

    const weight = line.amount;
    totalWeight += weight;

    for (const key of Object.keys(profile) as (keyof FlavorVector)[]) {
      profile[key] += (ing.flavor[key] ?? 0) * weight;
    }
  }

  // Normalize by total weight
  if (totalWeight > 0) {
    for (const key of Object.keys(profile) as (keyof FlavorVector)[]) {
      profile[key] /= totalWeight;
    }
  }

  return profile;
}

function noveltyScore(candidate: Recipe, corpus: Recipe[]): number {
  // Check how different this is from existing recipes
  const candidateIngredients = new Set(
    candidate.spec.map((s) => s.ingredientId),
  );

  let maxOverlap = 0;
  for (const existing of corpus) {
    const existingIngredients = new Set(
      existing.spec.map((s) => s.ingredientId),
    );
    const overlap =
      [...candidateIngredients].filter((i) => existingIngredients.has(i))
        .length / candidateIngredients.size;
    maxOverlap = Math.max(maxOverlap, overlap);
  }

  return 1 - maxOverlap;
}

function matchScore(target: Partial<FlavorVector>, candidate: Recipe): number {
  let sum = 0;
  let count = 0;

  for (const key of Object.keys(target) as (keyof FlavorVector)[]) {
    if (
      target[key] !== undefined &&
      candidate.flavorProfile[key] !== undefined
    ) {
      const diff = Math.abs(target[key]! - candidate.flavorProfile[key]);
      sum += 1 - diff;
      count++;
    }
  }

  return count > 0 ? sum / count : 0;
}

export function generateName(
  recipe: Recipe,
  ingredients: Map<string, Ingredient>,
): string {
  const baseIng = ingredients.get(recipe.spec[0]?.ingredientId);
  const baseName = baseIng?.name ?? "Mystery";

  const templateNames: Record<string, string[]> = {
    sour: ["Sour", "Daisy", "Fix"],
    oldFashioned: ["Old Fashioned", "Cocktail"],
    martini: ["Martini", "Tini"],
    highball: ["Highball", "Collins", "Fizz"],
    negroni: ["Negroni", "Boulevardier"],
  };

  const suffixes = templateNames[recipe.template] || ["Cocktail"];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];

  return `${baseName} ${suffix}`;
}

export function generateDescription(
  recipe: Recipe,
  _constraints: GenerationConstraints,
): string {
  const technique = recipe.technique;
  const glass = recipe.glass;

  const descriptors: string[] = [];

  if (recipe.flavorProfile.citrus > 0.5) descriptors.push("bright");
  if (recipe.flavorProfile.bitter > 0.5) descriptors.push("complex");
  if (recipe.flavorProfile.sweet > 0.6) descriptors.push("approachable");
  if (recipe.flavorProfile.boozy > 0.7) descriptors.push("spirit-forward");
  if (recipe.flavorProfile.herbal > 0.5) descriptors.push("aromatic");

  const desc = descriptors.length > 0 ? descriptors.join(", ") : "balanced";

  return `A ${desc} cocktail, ${technique} and served in a ${glass} glass.`;
}

export function generateNovel(
  constraints: GenerationConstraints,
  templates: Template[],
  ingredients: Map<string, Ingredient>,
  corpus: Recipe[],
  attempts: number = 10,
): Recipe | null {
  const template = selectTemplate(constraints, templates);

  for (let i = 0; i < attempts; i++) {
    try {
      const candidate = fillTemplate(template, constraints, ingredients);
      candidate.flavorProfile = computeFlavorProfile(
        candidate.spec,
        ingredients,
      );

      const balance = checkBalance(candidate.spec, ingredients);
      if (!balance.valid) continue;

      const novelty = noveltyScore(candidate, corpus);
      if (novelty < (constraints.minNovelty ?? 0.3)) continue;

      if (constraints.targetProfile) {
        const match = matchScore(constraints.targetProfile, candidate);
        if (match < (constraints.minMatch ?? 0.5)) continue;
      }

      // Success - name it and return
      candidate.name = generateName(candidate, ingredients);
      candidate.description = generateDescription(candidate, constraints);
      candidate.category = "generated";

      return candidate;
    } catch {
      // Slot couldn't be filled, try again
      continue;
    }
  }

  return null;
}
