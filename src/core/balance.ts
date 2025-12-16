import type { FlavorVector, Ingredient, SpecLine } from "./types";

export interface BalanceResult {
  valid: boolean;
  abv: number;
  totalVolume: number;
  issues: string[];
  warnings: string[];
  profile: {
    sweetness: number;
    acidity: number;
    bitterness: number;
    dilution: number;
  };
}

export interface BalanceConstraints {
  maxAbv?: number;
  minAbv?: number;
  maxVolume?: number;
  minVolume?: number;
  requireAcid?: boolean;
  requireSweet?: boolean;
}

const DEFAULT_CONSTRAINTS: BalanceConstraints = {
  maxAbv: 30,
  minAbv: 5,
  maxVolume: 200,
  minVolume: 60,
  requireAcid: false,
  requireSweet: false,
};

export function checkBalance(
  spec: SpecLine[],
  ingredientMap: Map<string, Ingredient>,
  constraints: BalanceConstraints = {},
): BalanceResult {
  const opts = { ...DEFAULT_CONSTRAINTS, ...constraints };
  const issues: string[] = [];
  const warnings: string[] = [];

  let totalVolume = 0;
  let totalAlcohol = 0;
  let sweetness = 0;
  let acidity = 0;
  let bitterness = 0;

  for (const line of spec) {
    const ing = ingredientMap.get(line.ingredientId);
    if (!ing) {
      warnings.push(`Unknown ingredient: ${line.ingredientId}`);
      continue;
    }

    const amount = line.amount;
    totalVolume += amount;

    if (ing.abv) {
      totalAlcohol += amount * (ing.abv / 100);
    }

    if (ing.flavor) {
      sweetness += (ing.flavor.sweet ?? 0) * amount;
      acidity += (ing.flavor.sour ?? 0) * amount;
      bitterness += (ing.flavor.bitter ?? 0) * amount;
    }
  }

  const abv = totalVolume > 0 ? (totalAlcohol / totalVolume) * 100 : 0;

  // Normalize flavor contributions by volume
  if (totalVolume > 0) {
    sweetness /= totalVolume;
    acidity /= totalVolume;
    bitterness /= totalVolume;
  }

  // Check constraints
  if (abv > opts.maxAbv!) {
    issues.push(`ABV too high: ${abv.toFixed(1)}% (max ${opts.maxAbv}%)`);
  }
  if (abv < opts.minAbv! && totalVolume > 0) {
    warnings.push(`ABV low: ${abv.toFixed(1)}% (min ${opts.minAbv}%)`);
  }
  if (totalVolume > opts.maxVolume!) {
    issues.push(`Volume too large: ${totalVolume}ml (max ${opts.maxVolume}ml)`);
  }
  if (totalVolume < opts.minVolume!) {
    warnings.push(`Small pour: ${totalVolume}ml (min ${opts.minVolume}ml)`);
  }

  // Balance checks
  if (bitterness > 0.7 && sweetness < 0.3) {
    warnings.push("Very bitter without sweetness to balance");
  }
  if (acidity > 0.7 && sweetness < 0.3) {
    warnings.push("High acidity without sweetness to balance");
  }
  if (sweetness > 0.8 && acidity < 0.2 && bitterness < 0.2) {
    warnings.push("Very sweet without acid or bitter to balance");
  }

  // Required components
  if (opts.requireAcid && acidity < 0.1) {
    issues.push("Recipe requires an acid component");
  }
  if (opts.requireSweet && sweetness < 0.1) {
    issues.push("Recipe requires a sweet component");
  }

  // Estimate dilution (rough - assumes stirred/shaken adds ~25% water)
  const dilution = totalAlcohol > 0 ? 0.25 : 0;

  return {
    valid: issues.length === 0,
    abv: Math.round(abv * 10) / 10,
    totalVolume: Math.round(totalVolume),
    issues,
    warnings,
    profile: {
      sweetness: Math.round(sweetness * 100) / 100,
      acidity: Math.round(acidity * 100) / 100,
      bitterness: Math.round(bitterness * 100) / 100,
      dilution,
    },
  };
}

export function suggestFixes(result: BalanceResult): string[] {
  const suggestions: string[] = [];

  if (result.abv > 30) {
    suggestions.push("Add a mixer or reduce spirit amount");
  }
  if (result.profile.bitterness > 0.7 && result.profile.sweetness < 0.3) {
    suggestions.push("Add simple syrup or a sweet liqueur");
  }
  if (result.profile.acidity > 0.7 && result.profile.sweetness < 0.3) {
    suggestions.push("Balance citrus with sugar or honey");
  }
  if (result.profile.sweetness > 0.8) {
    suggestions.push("Add citrus or bitters to cut sweetness");
  }
  if (result.totalVolume < 60) {
    suggestions.push("Consider adding a modifier or lengthener");
  }

  return suggestions;
}
