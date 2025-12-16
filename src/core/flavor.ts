import type { FlavorVector } from "./types";

// Default zero vector
export function emptyFlavor(): FlavorVector {
  return {
    sweet: 0,
    sour: 0,
    bitter: 0,
    boozy: 0,
    botanical: 0,
    citrus: 0,
    fruity: 0,
    herbal: 0,
    spicy: 0,
    smoky: 0,
    creamy: 0,
    nutty: 0,
    floral: 0,
  };
}

// Euclidean distance between two flavor vectors
export function flavorDistance(
  a: FlavorVector,
  b: Partial<FlavorVector>,
): number {
  let sum = 0;
  for (const key of Object.keys(a) as (keyof FlavorVector)[]) {
    if (b[key] !== undefined) {
      sum += Math.pow(a[key] - b[key]!, 2);
    }
  }
  return Math.sqrt(sum);
}

// Weighted distance - some dimensions matter more
export function weightedFlavorDistance(
  a: FlavorVector,
  b: Partial<FlavorVector>,
  weights: Partial<FlavorVector>,
): number {
  let sum = 0;
  let totalWeight = 0;

  for (const key of Object.keys(a) as (keyof FlavorVector)[]) {
    if (b[key] !== undefined) {
      const w = weights[key] ?? 1;
      sum += w * Math.pow(a[key] - b[key]!, 2);
      totalWeight += w;
    }
  }

  return totalWeight > 0 ? Math.sqrt(sum / totalWeight) : 0;
}

// Dot product - how aligned are two vectors
export function flavorDot(a: FlavorVector, b: Partial<FlavorVector>): number {
  let sum = 0;
  for (const key of Object.keys(a) as (keyof FlavorVector)[]) {
    if (b[key] !== undefined) {
      sum += a[key] * b[key]!;
    }
  }
  return sum;
}

// Get dominant flavor dimension
export function dominantFlavor(v: FlavorVector): keyof FlavorVector {
  let max = -1;
  let dominant: keyof FlavorVector = "sweet";

  for (const [key, value] of Object.entries(v)) {
    if (value > max) {
      max = value;
      dominant = key as keyof FlavorVector;
    }
  }

  return dominant;
}

// Normalize vector to 0-1 range
export function normalizeFlavor(v: FlavorVector): FlavorVector {
  const max = Math.max(...Object.values(v), 0.001);
  const result = emptyFlavor();

  for (const key of Object.keys(v) as (keyof FlavorVector)[]) {
    result[key] = v[key] / max;
  }

  return result;
}
