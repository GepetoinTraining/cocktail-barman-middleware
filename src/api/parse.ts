import type { FlavorVector, ExplorationStyle } from "../core/types";

export interface ParsedIntent {
  type: "recommendation" | "order" | "info" | "unknown";
  confidence: number;
  preferences?: Partial<FlavorVector>;
  exploration?: ExplorationStyle;
  recipeName?: string;
  modifiers?: string[];
  raw: string;
}

// Keyword-based parsing (no LLM required)
// This handles common patterns until LLM integration is added

const FLAVOR_KEYWORDS: Record<string, keyof FlavorVector> = {
  // Sweet
  doce: "sweet",
  sweet: "sweet",
  adocicado: "sweet",
  // Sour
  azedo: "sour",
  sour: "sour",
  acido: "sour",
  // Bitter
  amargo: "bitter",
  bitter: "bitter",
  // Boozy
  forte: "boozy",
  strong: "boozy",
  alcoólico: "boozy",
  boozy: "boozy",
  // Citrus
  cítrico: "citrus",
  citrus: "citrus",
  limão: "citrus",
  laranja: "citrus",
  // Fruity
  frutado: "fruity",
  fruity: "fruity",
  fruta: "fruity",
  // Herbal
  herbal: "herbal",
  ervas: "herbal",
  // Floral
  floral: "floral",
  florido: "floral",
  // Spicy
  picante: "spicy",
  spicy: "spicy",
  // Smoky
  defumado: "smoky",
  smoky: "smoky",
  // Creamy
  cremoso: "creamy",
  creamy: "creamy",
  // Refreshing (maps to citrus + sour)
  refrescante: "citrus",
  refreshing: "citrus",
};

const INTENSITY_MODIFIERS: Record<string, number> = {
  muito: 0.9,
  bem: 0.8,
  bastante: 0.8,
  pouco: 0.3,
  levemente: 0.2,
  nada: 0.0,
  sem: 0.0,
  very: 0.9,
  really: 0.8,
  slightly: 0.3,
  "not too": 0.3,
  no: 0.0,
  without: 0.0,
};

const NEGATION_WORDS = ["não", "nao", "sem", "no", "not", "without", "nunca"];

export function parseIntent(input: string): ParsedIntent {
  const raw = input.toLowerCase().trim();
  const words = raw.split(/\s+/);

  const preferences: Partial<FlavorVector> = {};
  const modifiers: string[] = [];
  let hasFlavorIntent = false;

  // Check for negations and flavor keywords
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const prevWord = i > 0 ? words[i - 1] : "";
    const isNegated = NEGATION_WORDS.includes(prevWord);

    // Check intensity modifiers
    let intensity = 0.7; // default
    if (INTENSITY_MODIFIERS[prevWord] !== undefined) {
      intensity = INTENSITY_MODIFIERS[prevWord];
    }

    // Check flavor keywords
    if (FLAVOR_KEYWORDS[word]) {
      const dimension = FLAVOR_KEYWORDS[word];
      preferences[dimension] = isNegated ? 0.1 : intensity;
      hasFlavorIntent = true;
      modifiers.push(isNegated ? `no ${word}` : word);
    }
  }

  // Detect intent type
  let type: ParsedIntent["type"] = "unknown";
  let confidence = 0.3;

  if (hasFlavorIntent) {
    type = "recommendation";
    confidence = 0.6 + Object.keys(preferences).length * 0.1;
  }

  // Check for order-like patterns
  const orderPatterns = [
    /quero\s+um/i,
    /me\s+vê/i,
    /me\s+dá/i,
    /i('ll)?\s*(have|want|get)/i,
    /can\s+i\s+(have|get)/i,
  ];
  for (const pattern of orderPatterns) {
    if (pattern.test(raw)) {
      type = "order";
      confidence = 0.5;
      break;
    }
  }

  // Check for info requests
  const infoPatterns = [
    /o\s+que\s+(é|tem)/i,
    /como\s+(faz|é\s+feito)/i,
    /what('s|\s+is)/i,
    /how\s+(is|do)/i,
    /tell\s+me\s+about/i,
  ];
  for (const pattern of infoPatterns) {
    if (pattern.test(raw)) {
      type = "info";
      confidence = 0.6;
      break;
    }
  }

  return {
    type,
    confidence,
    preferences: Object.keys(preferences).length > 0 ? preferences : undefined,
    modifiers: modifiers.length > 0 ? modifiers : undefined,
    raw,
  };
}

// Placeholder for future LLM integration
export async function parseWithLLM(_input: string): Promise<ParsedIntent> {
  return {
    type: "unknown",
    confidence: 0,
    raw: _input,
    // LLM integration coming soon
  };
}

export const PARSE_STATUS = {
  llmEnabled: false,
  version: "1.0.0-keyword",
  message: "Using keyword-based parsing. LLM integration coming soon.",
};
