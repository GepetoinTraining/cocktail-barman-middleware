import type {
  FlavorVector,
  TasteProfile,
  ExplorationStyle,
  ElicitationQuestion,
  ElicitationOption,
} from "../core/types";
import { emptyFlavor } from "../core/flavor";

// Default flavor vector - neutral starting point
export function defaultFlavorVector(): FlavorVector {
  return {
    sweet: 0.5,
    sour: 0.5,
    bitter: 0.3,
    boozy: 0.5,
    botanical: 0.3,
    citrus: 0.5,
    fruity: 0.4,
    herbal: 0.3,
    spicy: 0.2,
    smoky: 0.2,
    creamy: 0.3,
    nutty: 0.2,
    floral: 0.3,
  };
}

// Default tolerances - how much variance is acceptable
export function defaultTolerances(): Partial<FlavorVector> {
  return {
    sweet: 0.3,
    sour: 0.3,
    bitter: 0.3,
    boozy: 0.3,
    citrus: 0.3,
  };
}

// Full elicitation question bank
export const elicitationFlow: ElicitationQuestion[] = [
  {
    id: "sweet_bitter",
    text: "When it comes to drinks, do you prefer...",
    dimension: "bitter",
    options: [
      { text: "Smooth and easy-drinking", value: 0.2, signalDrink: "Daiquiri" },
      { text: "A bit of an edge", value: 0.5, signalDrink: "Margarita" },
      {
        text: "I like bitter, the more the better",
        value: 0.9,
        signalDrink: "Negroni",
      },
    ],
  },
  {
    id: "boozy",
    text: "How much do you want to taste the alcohol?",
    dimension: "boozy",
    options: [
      { text: "Hide it completely", value: 0.2, signalDrink: "Piña Colada" },
      { text: "Present but balanced", value: 0.5, signalDrink: "Whiskey Sour" },
      {
        text: "I want to know it's there",
        value: 0.8,
        signalDrink: "Manhattan",
      },
    ],
  },
  {
    id: "citrus",
    text: "Citrus and freshness?",
    dimension: "citrus",
    options: [
      { text: "Not really my thing", value: 0.2, signalDrink: "Old Fashioned" },
      { text: "Nice to have", value: 0.5, signalDrink: "Gin & Tonic" },
      { text: "Love bright and zesty", value: 0.9, signalDrink: "Margarita" },
    ],
  },
  {
    id: "sweet",
    text: "How sweet do you like your drinks?",
    dimension: "sweet",
    options: [
      { text: "Dry, not sweet at all", value: 0.2, signalDrink: "Martini" },
      { text: "Just a touch", value: 0.5, signalDrink: "Daiquiri" },
      {
        text: "Sweet and indulgent",
        value: 0.8,
        signalDrink: "Espresso Martini",
      },
    ],
  },
  {
    id: "adventure",
    text: "When you go to a bar...",
    dimension: "exploration",
    options: [
      { text: "I have my drink, I stick with it", value: "anchor" },
      { text: "I rotate between a few favorites", value: "orbit" },
      {
        text: "I'll try something new if it's close to what I know",
        value: "adjacent",
      },
      { text: "Recommend me something I've never had", value: "explorer" },
      { text: "Surprise me. The weirder the better.", value: "maximizer" },
    ],
  },
];

// Portuguese version
export const elicitationFlowPT: ElicitationQuestion[] = [
  {
    id: "sweet_bitter",
    text: "Quando você pensa em drinks, prefere...",
    dimension: "bitter",
    options: [
      { text: "Suave e fácil de beber", value: 0.2, signalDrink: "Daiquiri" },
      {
        text: "Com uma pontinha de edge",
        value: 0.5,
        signalDrink: "Margarita",
      },
      {
        text: "Amargo, quanto mais melhor",
        value: 0.9,
        signalDrink: "Negroni",
      },
    ],
  },
  {
    id: "boozy",
    text: "Quanto você quer sentir o álcool?",
    dimension: "boozy",
    options: [
      {
        text: "Escondido completamente",
        value: 0.2,
        signalDrink: "Piña Colada",
      },
      {
        text: "Presente mas equilibrado",
        value: 0.5,
        signalDrink: "Whiskey Sour",
      },
      { text: "Quero saber que está lá", value: 0.8, signalDrink: "Manhattan" },
    ],
  },
  {
    id: "citrus",
    text: "Cítrico e frescor?",
    dimension: "citrus",
    options: [
      { text: "Não é minha praia", value: 0.2, signalDrink: "Old Fashioned" },
      { text: "Bom ter", value: 0.5, signalDrink: "Gin & Tonic" },
      { text: "Amo brilhante e cítrico", value: 0.9, signalDrink: "Margarita" },
    ],
  },
  {
    id: "sweet",
    text: "Quão doce você gosta dos seus drinks?",
    dimension: "sweet",
    options: [
      { text: "Seco, nada doce", value: 0.2, signalDrink: "Martini" },
      { text: "Só um toque", value: 0.5, signalDrink: "Daiquiri" },
      {
        text: "Doce e indulgente",
        value: 0.8,
        signalDrink: "Espresso Martini",
      },
    ],
  },
  {
    id: "adventure",
    text: "Quando você vai a um bar...",
    dimension: "exploration",
    options: [
      { text: "Tenho meu drink, fico com ele", value: "anchor" },
      { text: "Rodo entre alguns favoritos", value: "orbit" },
      { text: "Tento algo novo se for parecido", value: "adjacent" },
      { text: "Me recomenda algo que nunca tomei", value: "explorer" },
      {
        text: "Me surpreenda. Quanto mais estranho, melhor.",
        value: "maximizer",
      },
    ],
  },
];

export function getQuestions(
  locale: "en" | "pt" = "en",
): ElicitationQuestion[] {
  return locale === "pt" ? elicitationFlowPT : elicitationFlow;
}

export function buildProfileFromAnswers(
  answers: Map<string, number | string> | Record<string, number | string>,
): TasteProfile {
  const profile: TasteProfile = {
    preferences: defaultFlavorVector(),
    tolerances: defaultTolerances(),
    exploration: "orbit",
    history: [],
  };

  // Handle both Map and plain object
  const entries =
    answers instanceof Map ? answers.entries() : Object.entries(answers);

  for (const [questionId, answer] of entries) {
    const question = elicitationFlow.find((q) => q.id === questionId);

    if (!question) {
      // Direct dimension assignment (e.g., { bitter: 0.5, citrus: 0.8 })
      if (questionId === "exploration" && typeof answer === "string") {
        profile.exploration = answer as ExplorationStyle;
      } else if (typeof answer === "number") {
        const dim = questionId as keyof FlavorVector;
        if (dim in profile.preferences) {
          profile.preferences[dim] = answer;
          // Adjust tolerance based on answer extremity
          if (profile.tolerances) {
            profile.tolerances[dim] = answer > 0.7 || answer < 0.3 ? 0.2 : 0.3;
          }
        }
      }
      continue;
    }

    if (question.dimension === "exploration") {
      profile.exploration = answer as ExplorationStyle;
    } else {
      const dim = question.dimension as keyof FlavorVector;
      profile.preferences[dim] = answer as number;
      // Set tolerance based on answer extremity
      if (profile.tolerances) {
        profile.tolerances[dim] = (answer as number) > 0.7 ? 0.2 : 0.3;
      }
    }
  }

  return profile;
}

// Get a quick profile from just 2-3 key dimensions
export function buildQuickProfile(
  bitter: number,
  boozy: number,
  citrus: number,
  exploration: ExplorationStyle = "orbit",
): TasteProfile {
  const preferences = defaultFlavorVector();
  preferences.bitter = bitter;
  preferences.boozy = boozy;
  preferences.citrus = citrus;

  // Infer related dimensions
  preferences.sweet = 1 - bitter * 0.5; // Less bitter = more sweet
  preferences.sour = citrus * 0.8; // Citrus implies sour

  return {
    preferences,
    tolerances: defaultTolerances(),
    exploration,
    history: [],
  };
}

// Get signal drink recommendations based on answers
export function getSignalDrinks(
  answers: Record<string, number | string>,
): string[] {
  const drinks: string[] = [];

  for (const [questionId, answer] of Object.entries(answers)) {
    const question = elicitationFlow.find((q) => q.id === questionId);
    if (!question) continue;

    const option = question.options.find((o) => o.value === answer) as
      | ElicitationOption
      | undefined;
    if (option?.signalDrink) {
      drinks.push(option.signalDrink);
    }
  }

  return [...new Set(drinks)]; // Dedupe
}
