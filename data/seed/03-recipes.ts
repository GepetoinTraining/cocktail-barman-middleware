// Auto-generated - do not edit manually
import type { InferInsertModel } from "drizzle-orm";
import type { recipes } from "../../src/db/schema";

type NewRecipe = InferInsertModel<typeof recipes>;

export const recipesSeed: NewRecipe[] = [
  {
    "id": "daiquiri",
    "name": "Daiquiri",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1898,
      "place": "Daiquiri, Cuba",
      "creator": "Jennings Cox"
    },
    "spec": [
      {
        "ingredientId": "rum-white",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lime-peel",
    "description": "The delicate balance of rum, citrus, and sweet. The test of a bartender's skill.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.6,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.8,
      "fruity": 0.2,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "cuban",
      "rum",
      "sour",
      "iba-unforgettable"
    ]
  },
  {
    "id": "whiskey-sour",
    "name": "Whiskey Sour",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1862,
      "place": "USA",
      "creator": "Jerry Thomas"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 0.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Silky, tart, and substantial. The egg white provides texture while bitters add aromatic depth.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.6,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.2,
      "creamy": 0.3,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "sour",
      "egg-white",
      "iba-unforgettable"
    ]
  },
  {
    "id": "margarita",
    "name": "Margarita",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1938,
      "place": "Mexico"
    },
    "spec": [
      {
        "ingredientId": "tequila-blanco",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "salt",
    "description": "The most popular tequila cocktail in the world. Bright, refreshing, and saline.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.7,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.9,
      "fruity": 0.2,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "mexican",
      "tequila",
      "sour",
      "iba-contemporary"
    ]
  },
  {
    "id": "sidecar",
    "name": "Sidecar",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1922,
      "place": "Paris/London"
    },
    "spec": [
      {
        "ingredientId": "cognac",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "sugar-white",
    "description": "The definition of a cognac sour. Dry, citrusy, and elegant.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.6,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.7,
      "fruity": 0.3,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "brandy",
      "sour",
      "french",
      "iba-unforgettable"
    ]
  },
  {
    "id": "gimlet",
    "name": "Gimlet",
    "template": "sour",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lime-peel",
    "description": "Sharp and refreshing. Originally medicinal, now a staple gin sour.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.6,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0.7,
      "citrus": 0.7,
      "fruity": 0,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "british"
    ]
  },
  {
    "id": "pisco-sour",
    "name": "Pisco Sour",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1920,
      "place": "Lima, Peru",
      "creator": "Victor Vaughen Morris"
    },
    "spec": [
      {
        "ingredientId": "pisco",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 0.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "angostura-bitters",
    "description": "The national drink of Peru. Earthy brandy meets sharp lime and creamy texture.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.7,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.8,
      "fruity": 0.3,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.4,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "classic",
      "peruvian",
      "sour",
      "egg-white",
      "iba-contemporary"
    ]
  },
  {
    "id": "amaretto-sour",
    "name": "Amaretto Sour",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2012,
      "creator": "Jeffrey Morgenthaler"
    },
    "spec": [
      {
        "ingredientId": "amaretto",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "bourbon",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "rich-simple-syrup",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "lemon-peel",
    "description": "The modern upgrade to a disco classic. Bourbon adds backbone to the nutty liqueur.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.4,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0.3,
      "nutty": 0.9,
      "floral": 0
    },
    "tags": [
      "modern",
      "sour",
      "nutty",
      "egg-white"
    ]
  },
  {
    "id": "midori-sour",
    "name": "Midori Sour",
    "template": "sour",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "midori",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "vodka",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "cherry-maraschino",
    "description": "Electric green melon cocktail. A polished version of the 80s icon.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.9,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "party",
      "disco-era",
      "fruity",
      "sour"
    ]
  },
  {
    "id": "kamikaze",
    "name": "Kamikaze",
    "template": "sour",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lime-peel",
    "description": "A vodka margarita. Tart, biting, and efficient.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.7,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.8,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "vodka",
      "sour",
      "party"
    ]
  },
  {
    "id": "cosmopolitan",
    "name": "Cosmopolitan",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 1988,
      "creator": "Toby Cecchini"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "cranberry-juice",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "The quintessential 90s cocktail. Pink, tart, and surprisingly well-balanced when made correctly.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.6,
      "fruity": 0.5,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "vodka",
      "sour",
      "iba-contemporary"
    ]
  },
  {
    "id": "lemon-drop",
    "name": "Lemon Drop",
    "template": "sour",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "sugar-white",
    "description": "Like the candy, but boozy. Sweet, tart, and very approachable.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.6,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.9,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "vodka",
      "sour",
      "iba-contemporary"
    ]
  },
  {
    "id": "clover-club",
    "name": "Clover Club",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1900,
      "place": "Philadelphia, USA"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "raspberry-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "raspberry-fresh",
    "description": "A pre-prohibition classic. Gin and raspberries create a sophisticated, fruity sour.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0.5,
      "citrus": 0.4,
      "fruity": 0.7,
      "herbal": 0.2,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.4,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "egg-white",
      "iba-unforgettable"
    ]
  },
  {
    "id": "aviation",
    "name": "Aviation",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1916,
      "place": "New York, USA",
      "creator": "Hugo Ensslin"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "creme-de-violette",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "Sky blue and floral. A divisive but legendary classic that balances marzipan and violet.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.5,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0.7,
      "citrus": 0.5,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.2,
      "floral": 0.9
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "floral",
      "iba-unforgettable"
    ]
  },
  {
    "id": "last-word",
    "name": "Last Word",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1915,
      "place": "Detroit, USA"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "chartreuse-green",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "A perfect equal-parts cocktail. Herbal, sharp, and complex.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.2,
      "boozy": 0.6,
      "botanical": 0.8,
      "citrus": 0.5,
      "fruity": 0.2,
      "herbal": 0.9,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.2,
      "floral": 0.4
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "herbal",
      "equal-parts",
      "iba-unforgettable"
    ]
  },
  {
    "id": "paper-plane",
    "name": "Paper Plane",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2008,
      "place": "New York, USA",
      "creator": "Sam Ross"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "aperol",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "amaro-nonino",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A modern masterpiece. Bittersweet, citrusy, and perfectly balanced.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.4,
      "boozy": 0.4,
      "botanical": 0.3,
      "citrus": 0.6,
      "fruity": 0.4,
      "herbal": 0.4,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "whiskey",
      "sour",
      "bittersweet",
      "equal-parts",
      "iba-new-era"
    ]
  },
  {
    "id": "penicillin",
    "name": "Penicillin",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2005,
      "place": "New York, USA",
      "creator": "Sam Ross"
    },
    "spec": [
      {
        "ingredientId": "scotch-blended",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "ginger-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "scotch-peated",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "ginger-candy",
    "description": "A spicy, smoky scotch sour that cures all ills.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0.7,
      "smoky": 0.6,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "whiskey",
      "sour",
      "spicy",
      "smoky",
      "iba-new-era"
    ]
  },
  {
    "id": "gold-rush",
    "name": "Gold Rush",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2001,
      "place": "New York, USA",
      "creator": "T.J. Siegal"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "lemon-peel",
    "description": "A Whiskey Sour made with honey. Richer and more textured than the original.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0.1,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "whiskey",
      "sour"
    ]
  },
  {
    "id": "bees-knees",
    "name": "Bee's Knees",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1921,
      "place": "Paris, France",
      "creator": "Frank Meier"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A prohibition classic where honey masks the harshness of bathtub gin.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0.6,
      "citrus": 0.6,
      "fruity": 0,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.4
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "iba-new-era"
    ]
  },
  {
    "id": "brown-derby",
    "name": "Brown Derby",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1930,
      "place": "Los Angeles, USA"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "grapefruit-peel",
    "description": "Bourbon and grapefruit work surprisingly well together in this Hollywood classic.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.6,
      "bitter": 0.2,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.7,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "sour",
      "grapefruit"
    ]
  },
  {
    "id": "hemingway-daiquiri",
    "name": "Hemingway Daiquiri",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1930,
      "place": "Havana, Cuba"
    },
    "spec": [
      {
        "ingredientId": "rum-white",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lime-wheel",
    "description": "Papa's favorite. Tart, complex, and double the rum.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0.7,
      "bitter": 0.2,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.8,
      "fruity": 0.1,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.2,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "rum",
      "sour",
      "dry",
      "iba-contemporary"
    ]
  },
  {
    "id": "tommys-margarita",
    "name": "Tommy's Margarita",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 1990,
      "place": "San Francisco, USA",
      "creator": "Julio Bermejo"
    },
    "spec": [
      {
        "ingredientId": "tequila-blanco",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "agave-syrup",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "lime-wheel",
    "description": "The modern standard for premium tequila. Agave replaces orange liqueur for a cleaner taste.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.6,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.8,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "tequila",
      "sour",
      "iba-new-era"
    ]
  },
  {
    "id": "corpse-reviver-2",
    "name": "Corpse Reviver #2",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1930,
      "place": "London, UK",
      "creator": "Harry Craddock"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lillet-blanc",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 1,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A hangover cure that bites back. A complex equal-parts sour with an anise finish.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.6,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0.7,
      "citrus": 0.6,
      "fruity": 0.3,
      "herbal": 0.4,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "equal-parts",
      "iba-unforgettable"
    ]
  },
  {
    "id": "white-lady",
    "name": "White Lady",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1919,
      "place": "London/Paris"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A Sidecar with gin. Smooth, citrusy, and elegant.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.6,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0.6,
      "citrus": 0.7,
      "fruity": 0.1,
      "herbal": 0.2,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.3,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "egg-white",
      "iba-unforgettable"
    ]
  },
  {
    "id": "jack-rose",
    "name": "Jack Rose",
    "template": "sour",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "calvados",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "grenadine",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "An apple brandy sour pinked with pomegranate. Popular in the 1920s.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.6,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.6,
      "fruity": 0.7,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "brandy",
      "sour"
    ]
  },
  {
    "id": "southside",
    "name": "Southside",
    "template": "sour",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "mint-fresh",
        "amount": 6,
        "unit": "leaf"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "mint-fresh",
    "description": "A Mojito, but with gin and served up. Fresh and green.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.6,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0.7,
      "citrus": 0.7,
      "fruity": 0,
      "herbal": 0.6,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "herbal",
      "iba-new-era"
    ]
  },
  {
    "id": "naked-and-famous",
    "name": "Naked and Famous",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2011,
      "place": "New York, USA",
      "creator": "Joaquin Simo"
    },
    "spec": [
      {
        "ingredientId": "mezcal",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "chartreuse-yellow",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "aperol",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lime-wheel",
    "description": "The smoky cousin of the Last Word and Paper Plane.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.3,
      "boozy": 0.5,
      "botanical": 0.6,
      "citrus": 0.5,
      "fruity": 0.2,
      "herbal": 0.5,
      "spicy": 0.1,
      "smoky": 0.7,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "mezcal",
      "sour",
      "smoky",
      "equal-parts",
      "iba-new-era"
    ]
  },
  {
    "id": "final-ward",
    "name": "Final Ward",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2007,
      "place": "New York, USA",
      "creator": "Phil Ward"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "chartreuse-green",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "A Whiskey Last Word. The rye adds spice that stands up to the Chartreuse.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.2,
      "boozy": 0.6,
      "botanical": 0.7,
      "citrus": 0.5,
      "fruity": 0.2,
      "herbal": 0.8,
      "spicy": 0.4,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.2,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "whiskey",
      "sour",
      "herbal",
      "equal-parts"
    ]
  },
  {
    "id": "army-and-navy",
    "name": "Army & Navy",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1948,
      "place": "USA",
      "creator": "David Embury"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "orgeat",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A gin sour thickened with almonds. Creamy and aromatic.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.6,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0.6,
      "citrus": 0.6,
      "fruity": 0,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0.2,
      "nutty": 0.7,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "nutty"
    ]
  },
  {
    "id": "fitzgerald",
    "name": "Fitzgerald",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 1990,
      "place": "New York, USA",
      "creator": "Dale DeGroff"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "lemon-peel",
    "description": "A Gin Sour with bitters. Simple, effective, and delicious.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.6,
      "bitter": 0.2,
      "boozy": 0.4,
      "botanical": 0.6,
      "citrus": 0.7,
      "fruity": 0,
      "herbal": 0.3,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "gin",
      "sour"
    ]
  },
  {
    "id": "gin-sour",
    "name": "Gin Sour",
    "template": "sour",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "The clean, botanical predecessor to the Whiskey Sour.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.7,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0.8,
      "citrus": 0.7,
      "fruity": 0,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.3,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "egg-white"
    ]
  },
  {
    "id": "new-york-sour",
    "name": "New York Sour",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1880,
      "place": "Chicago/New York"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "red-wine-dry",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "lemon-peel",
    "description": "A Whiskey Sour with a red wine float. Visually stunning and tannic.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.6,
      "bitter": 0.2,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.3,
      "herbal": 0,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0.3,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "sour",
      "wine-float",
      "iba-new-era",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "brandy-crusta",
    "name": "Brandy Crusta",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1850,
      "place": "New Orleans, USA",
      "creator": "Joseph Santini"
    },
    "spec": [
      {
        "ingredientId": "cognac",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "sugar-white",
    "description": "The grandfather of the Sidecar. Complex, sugared rim, and fancy garnish.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.2,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.4,
      "herbal": 0,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "brandy",
      "sour",
      "new-orleans",
      "iba-unforgettable"
    ]
  },
  {
    "id": "japanese-cocktail",
    "name": "Japanese Cocktail",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1862,
      "place": "New York, USA",
      "creator": "Jerry Thomas"
    },
    "spec": [
      {
        "ingredientId": "cognac",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "orgeat",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Not Japanese, but named for the first Japanese diplomatic mission to the US. Nutty and rich.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.4,
      "herbal": 0,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0.1,
      "nutty": 0.6,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "brandy",
      "sour",
      "nutty"
    ]
  },
  {
    "id": "trinidad-sour",
    "name": "Trinidad Sour",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2009,
      "place": "New York, USA",
      "creator": "Giuseppe Gonzalez"
    },
    "spec": [
      {
        "ingredientId": "angostura-bitters",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "rye-whiskey",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orgeat",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "An insane amount of bitters makes this drink unforgettable. Deeply spicy, yet balanced.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.4,
      "bitter": 0.8,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0,
      "herbal": 0.9,
      "spicy": 0.9,
      "smoky": 0,
      "creamy": 0.1,
      "nutty": 0.6,
      "floral": 0
    },
    "tags": [
      "modern",
      "bitter",
      "sour",
      "iba-new-era"
    ]
  },
  {
    "id": "camerons-kick",
    "name": "Cameron's Kick",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1930,
      "place": "London, UK"
    },
    "spec": [
      {
        "ingredientId": "scotch-blended",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "irish-whiskey",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orgeat",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A rare mix of Scotch and Irish whiskey. Nutty and tart.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.1,
      "herbal": 0.1,
      "spicy": 0.2,
      "smoky": 0.2,
      "creamy": 0.1,
      "nutty": 0.6,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "sour",
      "nutty"
    ]
  },
  {
    "id": "breakfast-martini",
    "name": "Breakfast Martini",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 1996,
      "place": "London, UK",
      "creator": "Salvatore Calabrese"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 50,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-marmalade",
        "amount": 10,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "toast",
    "description": "Gin and marmalade. Bittersweet and textural.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.4,
      "bitter": 0.3,
      "boozy": 0.4,
      "botanical": 0.5,
      "citrus": 0.7,
      "fruity": 0.4,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "gin",
      "sour",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "jasmine",
    "name": "Jasmine",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 1990,
      "creator": "Paul Harrington"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Tastes like grapefruit juice, but contains none. A bitter gin sour.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.6,
      "bitter": 0.5,
      "boozy": 0.5,
      "botanical": 0.6,
      "citrus": 0.6,
      "fruity": 0.1,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "gin",
      "sour",
      "bitter"
    ]
  },
  {
    "id": "pornstar-martini",
    "name": "Pornstar Martini",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2002,
      "place": "London, UK",
      "creator": "Douglas Ankrah"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "passion-fruit-puree",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "vanilla-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "sparkling-wine",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "passion-fruit",
    "description": "The modern crowd-pleaser. Passion fruit and vanilla with a sidecar of bubbly.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.9,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.2,
      "nutty": 0,
      "floral": 0.4
    },
    "tags": [
      "modern",
      "vodka",
      "sour",
      "party",
      "iba-contemporary"
    ]
  },
  {
    "id": "espresso-martini",
    "name": "Espresso Martini",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 1983,
      "place": "London, UK",
      "creator": "Dick Bradsell"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "coffee-espresso",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "coffee-liqueur",
        "amount": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "coffee-bean",
    "description": "Wake me up and fuck me up. The definitive coffee cocktail.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.1,
      "bitter": 0.6,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.3,
      "creamy": 0.3,
      "nutty": 0.3,
      "floral": 0
    },
    "tags": [
      "modern",
      "vodka",
      "sour",
      "coffee",
      "iba-contemporary"
    ]
  },
  {
    "id": "paloma",
    "name": "Paloma",
    "template": "sour",
    "category": "classic",
    "origin": {
      "place": "Mexico"
    },
    "spec": [
      {
        "ingredientId": "tequila-blanco",
        "amount": 50,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "agave-syrup",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "grapefruit-peel",
    "description": "Mexico's actual favorite drink. Tequila and grapefruit in a refreshing highball.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.5,
      "bitter": 0.2,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.8,
      "fruity": 0.3,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "mexican",
      "tequila",
      "sour",
      "iba-contemporary"
    ]
  },
  {
    "id": "el-diablo",
    "name": "El Diablo",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1946,
      "creator": "Trader Vic"
    },
    "spec": [
      {
        "ingredientId": "tequila-reposado",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "creme-de-cassis",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "ginger-beer",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wheel",
    "description": "Spicy ginger meets earthy tequila and sweet cassis.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.6,
      "herbal": 0.1,
      "spicy": 0.6,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "tequila",
      "sour",
      "tiki"
    ]
  },
  {
    "id": "mezcal-sour",
    "name": "Mezcal Sour",
    "template": "sour",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "mezcal",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "agave-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "angostura-bitters",
    "description": "Smoky, tart, and silken. A riff on the Pisco Sour using agave spirits.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.6,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.7,
      "fruity": 0.1,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0.8,
      "creamy": 0.3,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "mezcal",
      "sour",
      "smoky",
      "egg-white"
    ]
  },
  {
    "id": "bitter-giuseppe",
    "name": "Bitter Giuseppe",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2008,
      "place": "Chicago, USA",
      "creator": "Stephen Cole"
    },
    "spec": [
      {
        "ingredientId": "cynar",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 2,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "lemon-peel",
    "description": "A low-ABV powerhouse. Artichoke amaro and vermouth cut with just a splash of lemon.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.2,
      "bitter": 0.7,
      "boozy": 0.2,
      "botanical": 0.4,
      "citrus": 0.2,
      "fruity": 0.1,
      "herbal": 0.8,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "amaro",
      "sour",
      "low-abv",
      "bitter"
    ]
  },
  {
    "id": "industry-sour",
    "name": "Industry Sour",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2011,
      "place": "New York, USA",
      "creator": "Ted Kilpatrick"
    },
    "spec": [
      {
        "ingredientId": "fernet-branca",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "chartreuse-green",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "mint-fresh",
    "description": "A bartender's handshake. Intense bitterness meets intense herbal power.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.9,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0,
      "herbal": 0.9,
      "spicy": 0.5,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "amaro",
      "sour",
      "bitter",
      "equal-parts"
    ]
  },
  {
    "id": "jungle-bird",
    "name": "Jungle Bird",
    "template": "sour",
    "category": "tiki",
    "origin": {
      "year": 1978,
      "place": "Kuala Lumpur, Malaysia"
    },
    "spec": [
      {
        "ingredientId": "rum-dark",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "pineapple-wedge",
    "description": "A tiki drink for people who like Negronis. Bitter Campari cuts through the rich fruit.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.4,
      "bitter": 0.5,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.6,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "tiki",
      "rum",
      "sour",
      "bitter"
    ]
  },
  {
    "id": "hotel-nacional",
    "name": "Hotel Nacional",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1930,
      "place": "Havana, Cuba"
    },
    "spec": [
      {
        "ingredientId": "rum-white",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "liqueur-apricot",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lime-wheel",
    "description": "The sophisticated cousin of the Daiquiri. Apricot and pineapple add tropical depth.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.7,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.2,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "rum",
      "sour",
      "cuban",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "saturn",
    "name": "Saturn",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1967,
      "place": "California, USA",
      "creator": "J. \"Popo\" Galsini"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 37.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "passion-fruit-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "orgeat",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "falernum",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "blend",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "A rare gin-based Tiki classic. Tart, fruity, and incredibly complex.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.6,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0.4,
      "citrus": 0.5,
      "fruity": 0.8,
      "herbal": 0.2,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0.1,
      "nutty": 0.2,
      "floral": 0.3
    },
    "tags": [
      "tiki",
      "gin",
      "sour",
      "tropical"
    ]
  },
  {
    "id": "ancient-mariner",
    "name": "Ancient Mariner",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1994,
      "creator": "Jeff \"Beachbum\" Berry"
    },
    "spec": [
      {
        "ingredientId": "rum-demerara",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-dark",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "allspice-dram",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "crushed",
    "garnish": "mint-fresh",
    "description": "Rich rums meet the bite of allspice and grapefruit. A modern tiki essential.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.6,
      "bitter": 0.2,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.7,
      "fruity": 0.2,
      "herbal": 0.1,
      "spicy": 0.4,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "tiki",
      "rum",
      "sour",
      "spicy"
    ]
  },
  {
    "id": "three-dots-and-a-dash",
    "name": "Three Dots and a Dash",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1940,
      "creator": "Donn Beach"
    },
    "spec": [
      {
        "ingredientId": "rum-rhum-agricole",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-aged",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "falernum",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "allspice-dram",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "blend",
    "glass": "tiki-mug",
    "ice": "crushed",
    "garnish": "cherry-maraschino",
    "description": "Morse code for Victory (V). A spicy, honeyed rum punch.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.4,
      "bitter": 0.2,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.3,
      "herbal": 0.2,
      "spicy": 0.6,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "tiki",
      "rum",
      "sour",
      "spicy",
      "wwii",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "painkiller",
    "name": "Painkiller",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1970,
      "place": "British Virgin Islands"
    },
    "spec": [
      {
        "ingredientId": "rum-dark",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "cream-of-coconut",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "crushed",
    "garnish": "nutmeg",
    "description": "A Piña Colada with a college degree. Rich, creamy, and dangerously drinkable.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.8,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0.8,
      "nutty": 0.4,
      "floral": 0
    },
    "tags": [
      "tiki",
      "rum",
      "tropical",
      "creamy",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "mai-tai",
    "name": "Mai Tai",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1944,
      "place": "California, USA",
      "creator": "Trader Vic"
    },
    "spec": [
      {
        "ingredientId": "rum-aged",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-dark",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "curacao-orange",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orgeat",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "rich-simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "crushed",
    "garnish": "mint-fresh",
    "description": "The King of Tiki. 'Mai Tai-Roa Aé' means 'Out of this world' in Tahitian.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.1,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.6,
      "fruity": 0.3,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0.1,
      "nutty": 0.4,
      "floral": 0.2
    },
    "tags": [
      "tiki",
      "rum",
      "sour",
      "nutty",
      "iba-contemporary"
    ]
  },
  {
    "id": "zombie",
    "name": "Zombie",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1934,
      "place": "California, USA",
      "creator": "Donn Beach"
    },
    "spec": [
      {
        "ingredientId": "rum-dark",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-gold",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-overproof",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "cinnamon-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "grenadine",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "blend",
    "glass": "tiki-mug",
    "ice": "crushed",
    "garnish": "mint-fresh",
    "description": "The drink that started it all. Limit two per customer.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.2,
      "boozy": 0.9,
      "botanical": 0.2,
      "citrus": 0.5,
      "fruity": 0.4,
      "herbal": 0.3,
      "spicy": 0.5,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "tiki",
      "rum",
      "strong",
      "spicy",
      "iba-contemporary"
    ]
  },
  {
    "id": "navy-grog",
    "name": "Navy Grog",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1941,
      "creator": "Donn Beach"
    },
    "spec": [
      {
        "ingredientId": "rum-light",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-dark",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-demerara",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "cone",
    "garnish": "lime-wheel",
    "description": "A heavy-hitting blend of three rums, honey, and citrus. Traditionally served with an ice cone.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.6,
      "bitter": 0.1,
      "boozy": 0.8,
      "botanical": 0,
      "citrus": 0.7,
      "fruity": 0.2,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.2,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "tiki",
      "rum",
      "strong",
      "honey"
    ]
  },
  {
    "id": "hurricane",
    "name": "Hurricane",
    "template": "tiki",
    "category": "classic",
    "origin": {
      "year": 1940,
      "place": "New Orleans, USA",
      "creator": "Pat O'Brien"
    },
    "spec": [
      {
        "ingredientId": "rum-dark",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-light",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "passion-fruit-syrup",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "hurricane",
    "ice": "crushed",
    "garnish": "orange-wheel",
    "description": "The storm of New Orleans. Fruity, red, and deceptively strong.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.9,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "tiki",
      "rum",
      "new-orleans",
      "fruity"
    ]
  },
  {
    "id": "singapore-sling",
    "name": "Singapore Sling",
    "template": "tiki",
    "category": "classic",
    "origin": {
      "year": 1915,
      "place": "Singapore",
      "creator": "Ngiam Tong Boon"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "cherry-heering",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "benedictine",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "grenadine",
        "amount": 10,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "pineapple-wedge",
    "description": "The Raffles Hotel original. A complex, fruity gin punch.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.4,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0.3,
      "citrus": 0.4,
      "fruity": 0.8,
      "herbal": 0.3,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "tropical",
      "fruity",
      "iba-contemporary"
    ]
  },
  {
    "id": "scorpion-bowl",
    "name": "Scorpion",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1946,
      "creator": "Trader Vic"
    },
    "spec": [
      {
        "ingredientId": "rum-light",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "brandy",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orgeat",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "tiki-mug",
    "ice": "crushed",
    "garnish": "flower-edible",
    "description": "A communal classic. Rum and brandy create a potent base for citrus and almonds.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.6,
      "fruity": 0.4,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.1,
      "nutty": 0.5,
      "floral": 0.2
    },
    "tags": [
      "tiki",
      "rum",
      "brandy",
      "party"
    ]
  },
  {
    "id": "fog-cutter",
    "name": "Fog Cutter",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "creator": "Trader Vic"
    },
    "spec": [
      {
        "ingredientId": "rum-light",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "brandy",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "gin-london-dry",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orgeat",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "sherry-oloroso",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "crushed",
    "garnish": "mint-fresh",
    "description": "A 'kitchen sink' tiki drink. The sherry float is non-negotiable.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.1,
      "boozy": 0.6,
      "botanical": 0.2,
      "citrus": 0.6,
      "fruity": 0.3,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.1,
      "nutty": 0.5,
      "floral": 0.2
    },
    "tags": [
      "tiki",
      "strong",
      "complex",
      "sherry-float"
    ]
  },
  {
    "id": "test-pilot",
    "name": "Test Pilot",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1941,
      "creator": "Donn Beach"
    },
    "spec": [
      {
        "ingredientId": "rum-dark",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-light",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "falernum",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "absinthe",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "blend",
    "glass": "coupe",
    "ice": "crushed",
    "garnish": "cherry-maraschino",
    "description": "The predecessor to the Jet Pilot. Anise and citrus dominate.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.2,
      "boozy": 0.6,
      "botanical": 0.3,
      "citrus": 0.6,
      "fruity": 0.1,
      "herbal": 0.3,
      "spicy": 0.3,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "tiki",
      "rum",
      "anise",
      "complex"
    ]
  },
  {
    "id": "jet-pilot",
    "name": "Jet Pilot",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1958,
      "place": "California, USA"
    },
    "spec": [
      {
        "ingredientId": "rum-dark",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-overproof",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-gold",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "cinnamon-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "falernum",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "blend",
    "glass": "tiki-mug",
    "ice": "crushed",
    "garnish": "mint-fresh",
    "description": "A fast, aggressive version of the Test Pilot. Spicy, strong, and distinct.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.2,
      "boozy": 0.8,
      "botanical": 0.3,
      "citrus": 0.5,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0.6,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "tiki",
      "rum",
      "strong",
      "spicy"
    ]
  },
  {
    "id": "151-swizzle",
    "name": "151 Swizzle",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1940,
      "creator": "Donn Beach"
    },
    "spec": [
      {
        "ingredientId": "rum-overproof",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "absinthe",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "swizzle",
    "glass": "highball",
    "ice": "crushed",
    "garnish": "cinnamon-stick",
    "description": "Nuclear fuel in a glass. Simple but devastatingly effective.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.4,
      "bitter": 0.2,
      "boozy": 0.9,
      "botanical": 0.2,
      "citrus": 0.4,
      "fruity": 0.1,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0.2,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "tiki",
      "rum",
      "strong",
      "simple"
    ]
  },
  {
    "id": "queens-park-swizzle",
    "name": "Queen's Park Swizzle",
    "template": "tiki",
    "category": "classic",
    "origin": {
      "year": 1920,
      "place": "Trinidad"
    },
    "spec": [
      {
        "ingredientId": "rum-demerara",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "mint-fresh",
        "amount": 8,
        "unit": "leaf"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 4,
        "unit": "dash"
      }
    ],
    "technique": "swizzle",
    "glass": "highball",
    "ice": "crushed",
    "garnish": "mint-fresh",
    "description": "Trinidad's answer to the Mojito. Dark rum, mint, and a heavy crown of bitters.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.3,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.6,
      "fruity": 0.2,
      "herbal": 0.7,
      "spicy": 0.2,
      "smoky": 0.2,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "rum",
      "swizzle",
      "trinidad",
      "herbal"
    ]
  },
  {
    "id": "old-fashioned-bourbon",
    "name": "Old Fashioned (Bourbon)",
    "template": "old-fashioned",
    "category": "classic",
    "origin": {
      "year": 1880,
      "place": "Louisville, USA",
      "creator": "Pendennis Club"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "The definition of a cocktail. Whiskey, sugar, bitters, water. Rich and timeless.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.8,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0.2,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "old-fashioned",
      "iba-unforgettable"
    ]
  },
  {
    "id": "old-fashioned-rye",
    "name": "Old Fashioned (Rye)",
    "template": "old-fashioned",
    "category": "classic",
    "origin": {
      "year": 1806,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "lemon-peel",
    "description": "Spicier and leaner than the bourbon version. The pre-prohibition standard.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.8,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0.5,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "old-fashioned",
      "dry"
    ]
  },
  {
    "id": "sazerac",
    "name": "Sazerac",
    "template": "old-fashioned",
    "category": "classic",
    "origin": {
      "year": 1850,
      "place": "New Orleans, USA",
      "creator": "Antoine Peychaud"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "peychauds-bitters",
        "amount": 4,
        "unit": "dash"
      },
      {
        "ingredientId": "absinthe",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "New Orleans in a glass. Rye and bitters in an absinthe-rinsed tumbler.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.3,
      "boozy": 0.8,
      "botanical": 0.2,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.4,
      "spicy": 0.5,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "whiskey",
      "old-fashioned",
      "new-orleans",
      "iba-unforgettable"
    ]
  },
  {
    "id": "monte-carlo",
    "name": "Monte Carlo",
    "template": "old-fashioned",
    "category": "classic",
    "origin": {
      "year": 1948,
      "place": "USA",
      "creator": "David Embury"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "benedictine",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "lemon-peel",
    "description": "An Old Fashioned where herbal Benedictine replaces the sugar. Complex and dry.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.8,
      "botanical": 0.3,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.5,
      "spicy": 0.4,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "whiskey",
      "old-fashioned",
      "herbal"
    ]
  },
  {
    "id": "improved-whiskey-cocktail",
    "name": "Improved Whiskey Cocktail",
    "template": "old-fashioned",
    "category": "classic",
    "origin": {
      "year": 1876,
      "place": "New York, USA",
      "creator": "Jerry Thomas"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "lemon-peel",
    "description": "The bridge between the primitive sling and the modern cocktail. Maraschino adds a funky nuttiness.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.3,
      "boozy": 0.8,
      "botanical": 0.2,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.3,
      "spicy": 0.4,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "whiskey",
      "old-fashioned",
      "complex"
    ]
  },
  {
    "id": "fancy-free",
    "name": "Fancy Free",
    "template": "old-fashioned",
    "category": "classic",
    "origin": {
      "year": 1940,
      "place": "Hollywood, USA",
      "creator": "Don the Beachcomber"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "Donn Beach's take on the Old Fashioned. Maraschino provides the sweetener.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.8,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0.2,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0.2,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "old-fashioned"
    ]
  },
  {
    "id": "bentons-old-fashioned",
    "name": "Benton's Old Fashioned",
    "template": "old-fashioned",
    "category": "modern",
    "origin": {
      "year": 2008,
      "place": "New York, USA",
      "creator": "Don Lee"
    },
    "spec": [
      {
        "ingredientId": "bourbon-bacon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "maple-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "The most famous fat-washed cocktail. Smoky bacon and maple syrup.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0.2,
      "smoky": 0.4,
      "creamy": 0.3,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "whiskey",
      "old-fashioned",
      "savory",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "oaxaca-old-fashioned",
    "name": "Oaxaca Old Fashioned",
    "template": "old-fashioned",
    "category": "modern",
    "origin": {
      "year": 2007,
      "place": "New York, USA",
      "creator": "Phil Ward"
    },
    "spec": [
      {
        "ingredientId": "tequila-reposado",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "mezcal",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "agave-syrup",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "mole-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "The drink that launched the mezcal craze. Smoky, earthy, and profound.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.8,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.1,
      "herbal": 0.2,
      "spicy": 0.3,
      "smoky": 0.5,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "modern",
      "tequila",
      "mezcal",
      "old-fashioned",
      "smoky"
    ]
  },
  {
    "id": "rum-old-fashioned",
    "name": "Rum Old Fashioned",
    "template": "old-fashioned",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "rum-aged",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "demerara-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "Aged rum provides natural sweetness and caramel notes that whiskey lacks.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.8,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.2,
      "herbal": 0,
      "spicy": 0.3,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "classic",
      "rum",
      "old-fashioned"
    ]
  },
  {
    "id": "tequila-old-fashioned",
    "name": "Tequila Old Fashioned",
    "template": "old-fashioned",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "tequila-añejo",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "agave-syrup",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "Aged agave spirits shine here, highlighting vanilla and pepper notes.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.8,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.1,
      "herbal": 0.2,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "tequila",
      "old-fashioned"
    ]
  },
  {
    "id": "brandy-old-fashioned",
    "name": "Brandy Old Fashioned",
    "template": "old-fashioned",
    "category": "classic",
    "origin": {
      "year": 1850,
      "place": "USA"
    },
    "spec": [
      {
        "ingredientId": "brandy",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "lemon-peel",
    "description": "The original pre-prohibition style. Fruity and rich cognac character.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.5,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "brandy",
      "old-fashioned"
    ]
  },
  {
    "id": "japanese-old-fashioned",
    "name": "Japanese Old Fashioned",
    "template": "old-fashioned",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "japanese-whisky",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "lemon-peel",
    "description": "Delicate and precise. Highlighting the floral notes of Japanese whisky.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.3,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "modern",
      "whiskey",
      "old-fashioned"
    ]
  },
  {
    "id": "scotch-old-fashioned",
    "name": "Scotch Old Fashioned",
    "template": "old-fashioned",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "scotch-blended",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "Honey pairs perfectly with the maltiness of scotch.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.8,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.1,
      "spicy": 0.1,
      "smoky": 0.3,
      "creamy": 0.1,
      "nutty": 0.1,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "old-fashioned"
    ]
  },
  {
    "id": "anejo-old-fashioned",
    "name": "Añejo Old Fashioned",
    "template": "old-fashioned",
    "category": "modern",
    "origin": {
      "year": 2005,
      "place": "New York, USA",
      "creator": "Julie Reiner"
    },
    "spec": [
      {
        "ingredientId": "tequila-añejo",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "agave-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "A sophisticated tequila cocktail that treats agave spirit with the respect usually reserved for whiskey.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.8,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.1,
      "herbal": 0.2,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "tequila",
      "old-fashioned"
    ]
  },
  {
    "id": "coffee-old-fashioned",
    "name": "Coffee Old Fashioned",
    "template": "old-fashioned",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "coffee-liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "coffee-bean",
    "description": "Breakfast and nightcap in one. Coffee liqueur replaces some sugar for depth.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.3,
      "boozy": 0.7,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.2,
      "creamy": 0,
      "nutty": 0.2,
      "floral": 0
    },
    "tags": [
      "modern",
      "whiskey",
      "old-fashioned",
      "coffee"
    ]
  },
  {
    "id": "revolver",
    "name": "Revolver",
    "template": "old-fashioned",
    "category": "modern",
    "origin": {
      "year": 2004,
      "place": "San Francisco, USA",
      "creator": "Jon Santer"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "coffee-liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "A modern classic that plays on the affinity between bourbon and coffee.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.2,
      "smoky": 0.2,
      "creamy": 0,
      "nutty": 0.3,
      "floral": 0
    },
    "tags": [
      "modern",
      "whiskey",
      "old-fashioned",
      "coffee"
    ]
  },
  {
    "id": "black-manhattan",
    "name": "Black Manhattan",
    "template": "manhattan",
    "category": "modern",
    "origin": {
      "year": 2005,
      "place": "San Francisco, USA",
      "creator": "Todd Smith"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "amaro-averna",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "Averna replaces vermouth for a darker, caramel-heavy riff on the classic.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.4,
      "boozy": 0.7,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.4,
      "spicy": 0.3,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "whiskey",
      "manhattan",
      "amaro",
      "bittersweet",
      "iba-new-era"
    ]
  },
  {
    "id": "toronto",
    "name": "Toronto",
    "template": "old-fashioned",
    "category": "classic",
    "origin": {
      "year": 1922,
      "place": "Toronto, Canada"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "fernet-branca",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "Rye and Fernet. Dry, herbal, and unapologetically bold.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0,
      "bitter": 0.5,
      "boozy": 0.8,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.7,
      "spicy": 0.4,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "old-fashioned",
      "bitter",
      "herbal"
    ]
  },
  {
    "id": "de-la-louisiane",
    "name": "De La Louisiane",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1937,
      "place": "New Orleans, USA",
      "creator": "Stanley Clisby Arthur"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "benedictine",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 3,
        "unit": "dash"
      },
      {
        "ingredientId": "peychauds-bitters",
        "amount": 3,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "The decadent sibling of the Vieux Carré. Herbal, sweet, and rich.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.3,
      "citrus": 0,
      "fruity": 0.2,
      "herbal": 0.6,
      "spicy": 0.3,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "new-orleans",
      "herbal"
    ]
  },
  {
    "id": "vieux-carre",
    "name": "Vieux Carré",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1938,
      "place": "New Orleans, USA",
      "creator": "Walter Bergeron"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "cognac",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "benedictine",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "peychauds-bitters",
        "amount": 2,
        "unit": "dash"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "lemon-peel",
    "description": "Named for the French Quarter. A complex split-base classic of New Orleans.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.3,
      "boozy": 0.7,
      "botanical": 0.2,
      "citrus": 0.1,
      "fruity": 0.3,
      "herbal": 0.4,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "whiskey",
      "brandy",
      "manhattan",
      "new-orleans",
      "iba-unforgettable"
    ]
  },
  {
    "id": "remember-the-maine",
    "name": "Remember the Maine",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1939,
      "place": "Havana/New York",
      "creator": "Charles H. Baker"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "cherry-heering",
        "amount": 10,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "A Manhattan with a backbone of cherry and absinthe.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.2,
      "citrus": 0,
      "fruity": 0.3,
      "herbal": 0.3,
      "spicy": 0.3,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "cherry"
    ]
  },
  {
    "id": "brooklyn",
    "name": "Brooklyn",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1908,
      "place": "New York, USA",
      "creator": "Jacob Grohusko"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "amer-picon",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "The drier, funkier cousin of the Manhattan. Often spun off into neighborhood variations.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0,
      "bitter": 0.3,
      "boozy": 0.7,
      "botanical": 0.2,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.3,
      "spicy": 0.4,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "red-hook",
    "name": "Red Hook",
    "template": "manhattan",
    "category": "modern",
    "origin": {
      "year": 2003,
      "place": "New York, USA",
      "creator": "Vincenzo Errico"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "punt-e-mes",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "A Brooklyn riff that strips it down to the essentials. Bitter, sweet, and strong.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.5,
      "boozy": 0.8,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0.4,
      "spicy": 0.3,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.2,
      "floral": 0
    },
    "tags": [
      "modern",
      "whiskey",
      "manhattan",
      "bitter",
      "brooklyn-variant"
    ]
  },
  {
    "id": "little-italy",
    "name": "Little Italy",
    "template": "manhattan",
    "category": "modern",
    "origin": {
      "year": 2005,
      "place": "New York, USA",
      "creator": "Audrey Saunders"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "cynar",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "Cynar replaces the bitters and some vermouth for an earthy, savory finish.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.4,
      "boozy": 0.7,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0.6,
      "spicy": 0.3,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "whiskey",
      "manhattan",
      "amaro",
      "brooklyn-variant"
    ]
  },
  {
    "id": "greenpoint",
    "name": "Greenpoint",
    "template": "manhattan",
    "category": "modern",
    "origin": {
      "year": 2006,
      "place": "New York, USA",
      "creator": "Michael McIlroy"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "chartreuse-yellow",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Yellow Chartreuse adds a honeyed, herbal brightness to the Manhattan structure.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.3,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.5,
      "spicy": 0.3,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "whiskey",
      "manhattan",
      "herbal",
      "brooklyn-variant"
    ]
  },
  {
    "id": "dry-martini",
    "name": "Dry Martini",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1900,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 10,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "The archetype. Cold, clear, and crisp. The ratio varies, but this is the modern standard.",
    "flavorProfile": {
      "sweet": 0,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.8,
      "botanical": 0.7,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "martini",
      "dry",
      "iba-unforgettable"
    ]
  },
  {
    "id": "wet-martini",
    "name": "Wet Martini",
    "template": "martini",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "olive",
    "description": "More vermouth means more herbal complexity and a softer finish.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.6,
      "botanical": 0.6,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.5,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "classic",
      "gin",
      "martini",
      "low-abv"
    ]
  },
  {
    "id": "vodka-martini",
    "name": "Vodka Martini",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1950,
      "place": "USA"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 10,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "olive",
    "description": "Bond's choice. Clean, bracing, and famously shaken.",
    "flavorProfile": {
      "sweet": 0,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.8,
      "botanical": 0.1,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "vodka",
      "martini",
      "dry"
    ]
  },
  {
    "id": "gibson",
    "name": "Gibson",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1908,
      "place": "San Francisco, USA"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 10,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "onion-cocktail",
    "description": "A Martini with a pickled onion. The savory brine transforms the drink entirely.",
    "flavorProfile": {
      "sweet": 0,
      "sour": 0.1,
      "bitter": 0.1,
      "boozy": 0.8,
      "botanical": 0.7,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0.3,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "martini",
      "savory",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "dirty-martini",
    "name": "Dirty Martini",
    "template": "martini",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 10,
        "unit": "ml"
      },
      {
        "ingredientId": "olive-brine",
        "amount": 10,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "olive",
    "description": "Salty, savory, and controversial. The brine adds texture and salinity.",
    "flavorProfile": {
      "sweet": 0,
      "sour": 0.1,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.1,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "vodka",
      "martini",
      "savory",
      "iba-contemporary"
    ]
  },
  {
    "id": "perfect-martini",
    "name": "Perfect Martini",
    "template": "martini",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 10,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 10,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "'Perfect' refers to equal parts sweet and dry vermouth. A balanced, slightly sweeter riff.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.7,
      "botanical": 0.6,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.4,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "martini"
    ]
  },
  {
    "id": "martinez",
    "name": "Martinez",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1884,
      "place": "USA",
      "creator": "Jerry Thomas"
    },
    "spec": [
      {
        "ingredientId": "gin-old-tom",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "The missing link between the Manhattan and the Martini. Sweet, malty, and complex.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.6,
      "botanical": 0.5,
      "citrus": 0.1,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "martini",
      "sweet",
      "iba-unforgettable"
    ]
  },
  {
    "id": "vesper",
    "name": "Vesper",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1953,
      "place": "London, UK",
      "creator": "Ian Fleming"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "vodka",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lillet-blanc",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Three measures of Gordon's, one of vodka, half a measure of Kina Lillet. Shake it very well.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.9,
      "botanical": 0.5,
      "citrus": 0.2,
      "fruity": 0.1,
      "herbal": 0.2,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "vodka",
      "martini",
      "strong",
      "iba-contemporary"
    ]
  },
  {
    "id": "kangaroo",
    "name": "Kangaroo",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1940,
      "place": "USA"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 10,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "The original name for the Vodka Martini, before vodka conquered the West.",
    "flavorProfile": {
      "sweet": 0,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.8,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "vodka",
      "martini"
    ]
  },
  {
    "id": "tuxedo",
    "name": "Tuxedo No. 2",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1900,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "gin-old-tom",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "A complex, anise-laced martini variant. Aristocratic and refined.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.6,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.4,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0.3
    },
    "tags": [
      "classic",
      "gin",
      "martini",
      "herbal",
      "iba-unforgettable"
    ]
  },
  {
    "id": "turf-club",
    "name": "Turf Club",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1884,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "gin-old-tom",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Similar to the Tuxedo, but often drier. A racetrack classic.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.6,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.4,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "martini"
    ]
  },
  {
    "id": "astoria",
    "name": "Astoria",
    "template": "martini",
    "category": "classic",
    "origin": {
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "A wet martini heavily accented with orange bitters.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.6,
      "citrus": 0.2,
      "fruity": 0,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "martini"
    ]
  },
  {
    "id": "bronx",
    "name": "Bronx",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1900,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "A Perfect Martini with orange juice. The first cocktail to use juice as a mixer.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.1,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0.4,
      "citrus": 0.4,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "martini",
      "fruity"
    ]
  },
  {
    "id": "income-tax",
    "name": "Income Tax",
    "template": "martini",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "shake",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "A Bronx with bitters. It bites a little harder, like its namesake.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.1,
      "bitter": 0.2,
      "boozy": 0.6,
      "botanical": 0.5,
      "citrus": 0.4,
      "fruity": 0.2,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "gin",
      "martini"
    ]
  },
  {
    "id": "allies",
    "name": "Allies",
    "template": "martini",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "kummel",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A Wet Martini accented with caraway-flavored Kummel.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.6,
      "botanical": 0.5,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.4,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "gin",
      "martini",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "chrysanthemum",
    "name": "Chrysanthemum",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1916,
      "place": "New York, USA",
      "creator": "Hugo Ensslin"
    },
    "spec": [
      {
        "ingredientId": "dry-vermouth",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "benedictine",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 3,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "A low-ABV classic. Floral, herbal, and surprisingly robust without a base spirit.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.3,
      "botanical": 0.4,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.8,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.6
    },
    "tags": [
      "classic",
      "low-abv",
      "vermouth",
      "herbal"
    ]
  },
  {
    "id": "bamboo",
    "name": "Bamboo",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1890,
      "place": "Japan",
      "creator": "Louis Eppinger"
    },
    "spec": [
      {
        "ingredientId": "sherry-fino",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Created in Yokohama. A delicate, saline, and nutty aperitif.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.2,
      "botanical": 0.3,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.4,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "low-abv",
      "sherry",
      "japanese-origin"
    ]
  },
  {
    "id": "adonis",
    "name": "Adonis",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1884,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "sherry-fino",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "Named after the Broadway show. Richer than the Bamboo, with sweet vermouth providing body.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.2,
      "botanical": 0.2,
      "citrus": 0.1,
      "fruity": 0.2,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.4,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "low-abv",
      "sherry"
    ]
  },
  {
    "id": "sherry-cobbler",
    "name": "Sherry Cobbler",
    "template": "low-abv",
    "category": "classic",
    "origin": {
      "year": 1830,
      "place": "USA"
    },
    "spec": [
      {
        "ingredientId": "sherry-amontillado",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-slice",
        "amount": 2,
        "unit": "slice"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "crushed",
    "garnish": "mint-fresh",
    "description": "The drink that popularized the straw. Low ABV, refreshing, and infinitely crushable.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.1,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.4,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.5,
      "floral": 0
    },
    "tags": [
      "classic",
      "low-abv",
      "sherry",
      "summer",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "fifty-fifty-martini",
    "name": "Fifty-Fifty Martini",
    "template": "martini",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Equal parts gin and dry vermouth. Lower ABV, easier to drink, and historically accurate to the 1900s.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0.6,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.5,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "gin",
      "martini",
      "equal-parts"
    ]
  },
  {
    "id": "reverse-martini",
    "name": "Reverse Martini",
    "template": "martini",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "dry-vermouth",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Flips the ratio. Vermouth is the base, gin is the modifier. Perfect for lunch.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0.5,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.7,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "modern",
      "gin",
      "martini",
      "low-abv"
    ]
  },
  {
    "id": "duke-martini",
    "name": "Duke Martini",
    "template": "martini",
    "category": "modern",
    "origin": {
      "creator": "Salvatore Calabrese"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "The Duke's Hotel method: Frozen gin, a rinse of vermouth, poured into a frozen glass. Viscous and deadly.",
    "flavorProfile": {
      "sweet": 0,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 1,
      "botanical": 0.8,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "gin",
      "martini",
      "strong",
      "freezer-door"
    ]
  },
  {
    "id": "smoky-martini",
    "name": "Smoky Martini",
    "template": "martini",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "scotch-peated",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A Dry Martini with a rinse of Islay scotch instead of vermouth.",
    "flavorProfile": {
      "sweet": 0,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.9,
      "botanical": 0.7,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0.6,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "gin",
      "martini",
      "smoky"
    ]
  },
  {
    "id": "french-martini",
    "name": "French Martini",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 1980,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "chambord",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 45,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "raspberry-fresh",
    "description": "Not a martini, but a 90s icon. Sweet, fruity, and foamy.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.9,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.2,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "vodka",
      "fruity",
      "party",
      "iba-contemporary"
    ]
  },
  {
    "id": "negroni",
    "name": "Negroni",
    "template": "negroni",
    "category": "classic",
    "origin": {
      "year": 1919,
      "place": "Florence, Italy",
      "creator": "Count Camillo Negroni"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "Equal parts bitter, sweet, and botanical. The aperitivo that conquered the world.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.8,
      "boozy": 0.5,
      "botanical": 0.6,
      "citrus": 0.3,
      "fruity": 0.2,
      "herbal": 0.5,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "negroni",
      "bitter",
      "italian",
      "iba-unforgettable"
    ]
  },
  {
    "id": "boulevardier",
    "name": "Boulevardier",
    "template": "negroni",
    "category": "classic",
    "origin": {
      "year": 1927,
      "place": "Paris, France",
      "creator": "Erskine Gwynne"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "A Negroni with whiskey. Richer, darker, and warmer than its gin cousin.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.7,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.2,
      "herbal": 0.4,
      "spicy": 0.3,
      "smoky": 0.2,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "negroni",
      "bitter",
      "iba-unforgettable"
    ]
  },
  {
    "id": "old-pal",
    "name": "Old Pal",
    "template": "negroni",
    "category": "classic",
    "origin": {
      "year": 1922,
      "place": "Paris, France",
      "creator": "Harry MacElhone"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "The Boulevardier's drier, spicier sibling. Uses dry vermouth and rye.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0.8,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0,
      "herbal": 0.5,
      "spicy": 0.4,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "negroni",
      "bitter",
      "dry"
    ]
  },
  {
    "id": "americano",
    "name": "Americano",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1860,
      "place": "Milan, Italy",
      "creator": "Gaspare Campari"
    },
    "spec": [
      {
        "ingredientId": "campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "orange-slice",
    "description": "The father of the Negroni. A perfect low-ABV aperitivo.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.1,
      "bitter": 0.6,
      "boozy": 0.2,
      "botanical": 0.3,
      "citrus": 0.3,
      "fruity": 0.2,
      "herbal": 0.5,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "low-abv",
      "negroni",
      "bitter",
      "italian",
      "iba-unforgettable"
    ]
  },
  {
    "id": "negroni-sbagliato",
    "name": "Negroni Sbagliato",
    "template": "negroni",
    "category": "classic",
    "origin": {
      "year": 1972,
      "place": "Milan, Italy",
      "creator": "Mirko Stocchetto"
    },
    "spec": [
      {
        "ingredientId": "sparkling-wine",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "orange-peel",
    "description": "A 'mistaken' Negroni with prosecco instead of gin. Bubbles make it lighter and more festive.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.2,
      "bitter": 0.5,
      "boozy": 0.3,
      "botanical": 0.2,
      "citrus": 0.3,
      "fruity": 0.4,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "sparkling",
      "negroni",
      "bitter",
      "italian",
      "low-abv"
    ]
  },
  {
    "id": "white-negroni",
    "name": "White Negroni",
    "template": "negroni",
    "category": "modern",
    "origin": {
      "year": 2001,
      "place": "Bordeaux, France",
      "creator": "Wayne Collins"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lillet-blanc",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "suze",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "grapefruit-peel",
    "description": "A gentian-forward riff. Earthy, yellow, and deeply herbal.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.8,
      "boozy": 0.5,
      "botanical": 0.6,
      "citrus": 0.2,
      "fruity": 0.1,
      "herbal": 0.9,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.4
    },
    "tags": [
      "modern",
      "gin",
      "negroni",
      "bitter",
      "herbal"
    ]
  },
  {
    "id": "mezcal-negroni",
    "name": "Mezcal Negroni",
    "template": "negroni",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "mezcal",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "Smoke meets bitter. A natural evolution that many prefer to the original.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.7,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.2,
      "herbal": 0.5,
      "spicy": 0.2,
      "smoky": 0.8,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "mezcal",
      "negroni",
      "smoky",
      "bitter"
    ]
  },
  {
    "id": "kingston-negroni",
    "name": "Kingston Negroni",
    "template": "negroni",
    "category": "modern",
    "origin": {
      "year": 2009,
      "place": "New York, USA",
      "creator": "Joaquin Simo"
    },
    "spec": [
      {
        "ingredientId": "rum-jamaican",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "High-ester Jamaican rum holds its own against Campari. Funky and tropical.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.7,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.5,
      "herbal": 0.4,
      "spicy": 0.3,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "rum",
      "negroni",
      "bitter",
      "funky"
    ]
  },
  {
    "id": "unusual-negroni",
    "name": "Unusual Negroni",
    "template": "negroni",
    "category": "modern",
    "origin": {
      "creator": "Charlotte Voisey"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "aperol",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lillet-blanc",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "A lighter, brighter Negroni variant using Aperol and Lillet.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.1,
      "bitter": 0.4,
      "boozy": 0.4,
      "botanical": 0.5,
      "citrus": 0.5,
      "fruity": 0.3,
      "herbal": 0.2,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "modern",
      "gin",
      "negroni",
      "lighter"
    ]
  },
  {
    "id": "contessa",
    "name": "Contessa",
    "template": "negroni",
    "category": "modern",
    "origin": {
      "year": 2007,
      "place": "Boston, USA",
      "creator": "John Gertsen"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "aperol",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "lemon-peel",
    "description": "A lighter, fresher take on the Negroni template. Less bitter, more citrus.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.1,
      "bitter": 0.3,
      "boozy": 0.4,
      "botanical": 0.6,
      "citrus": 0.6,
      "fruity": 0.2,
      "herbal": 0.2,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "modern",
      "gin",
      "negroni",
      "lighter"
    ]
  },
  {
    "id": "agavoni",
    "name": "Agavoni",
    "template": "negroni",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "tequila-blanco",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "grapefruit-peel",
    "description": "A Tequila Negroni with a touch of bitters to bridge the gap.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.7,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.2,
      "herbal": 0.5,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "tequila",
      "negroni",
      "bitter"
    ]
  },
  {
    "id": "cardinale",
    "name": "Cardinale",
    "template": "negroni",
    "category": "classic",
    "origin": {
      "year": 1950,
      "place": "Rome, Italy"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A Negroni with dry vermouth. Crisper, lighter, and more gin-forward.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0.8,
      "boozy": 0.5,
      "botanical": 0.7,
      "citrus": 0.3,
      "fruity": 0,
      "herbal": 0.5,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "negroni",
      "dry",
      "italian"
    ]
  },
  {
    "id": "rosita",
    "name": "Rosita",
    "template": "negroni",
    "category": "modern",
    "origin": {
      "year": 2005,
      "creator": "Gary Regan"
    },
    "spec": [
      {
        "ingredientId": "tequila-reposado",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "lemon-peel",
    "description": "A complex tequila Negroni splitting the vermouth base. Layered and earthy.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.6,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.1,
      "herbal": 0.5,
      "spicy": 0.3,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "tequila",
      "negroni",
      "complex"
    ]
  },
  {
    "id": "siesta",
    "name": "Siesta",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2006,
      "place": "New York, USA",
      "creator": "Katie Stipe"
    },
    "spec": [
      {
        "ingredientId": "tequila-blanco",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "grapefruit-peel",
    "description": "A Hemingway Daiquiri meets a Margarita meets Campari. Bitter, sour, and refreshing.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.6,
      "bitter": 0.4,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.8,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "tequila",
      "sour",
      "bitter",
      "fruity"
    ]
  },
  {
    "id": "left-hand",
    "name": "Left Hand",
    "template": "negroni",
    "category": "modern",
    "origin": {
      "year": 2008,
      "place": "New York, USA",
      "creator": "Sam Ross"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "chocolate-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "A Boulevardier with chocolate bitters. Richer and darker.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.6,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0.2,
      "smoky": 0.1,
      "creamy": 0.1,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "modern",
      "whiskey",
      "negroni",
      "bitter",
      "chocolate"
    ]
  },
  {
    "id": "right-hand",
    "name": "Right Hand",
    "template": "negroni",
    "category": "modern",
    "origin": {
      "year": 2011,
      "creator": "Michael McIlroy"
    },
    "spec": [
      {
        "ingredientId": "rum-aged",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "chocolate-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "The rum counterpart to the Left Hand. Aged rum and chocolate are a natural pair.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0,
      "bitter": 0.6,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.3,
      "herbal": 0.3,
      "spicy": 0.2,
      "smoky": 0.1,
      "creamy": 0.1,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "modern",
      "rum",
      "negroni",
      "bitter",
      "chocolate"
    ]
  },
  {
    "id": "enzoni",
    "name": "Enzoni",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2003,
      "place": "New York, USA",
      "creator": "Vincenzo Errico"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "grape-red",
        "amount": 5,
        "unit": "piece"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "grape-red",
    "description": "A Negroni Sour with muddled grapes. Fruity, bitter, and tart.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.6,
      "bitter": 0.4,
      "boozy": 0.3,
      "botanical": 0.4,
      "citrus": 0.5,
      "fruity": 0.6,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "gin",
      "sour",
      "bitter",
      "fruity",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "gin-and-tonic",
    "name": "Gin & Tonic",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1857,
      "place": "India"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "tonic-water",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wheel",
    "description": "The quintessential highball. Botanicals meet quinine in perfect harmony.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0.1,
      "bitter": 0.4,
      "boozy": 0.2,
      "botanical": 0.6,
      "citrus": 0.2,
      "fruity": 0,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "highball",
      "refreshing",
      "british"
    ]
  },
  {
    "id": "vodka-soda",
    "name": "Vodka Soda",
    "template": "highball",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "Clean, crisp, and low-calorie. The minimalist's choice.",
    "flavorProfile": {
      "sweet": 0,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "vodka",
      "highball",
      "low-calorie"
    ]
  },
  {
    "id": "cuba-libre",
    "name": "Cuba Libre",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1900,
      "place": "Havana, Cuba"
    },
    "spec": [
      {
        "ingredientId": "rum-light",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "cola",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 10,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "More than Rum & Coke. The lime juice bridges the gap between spirit and soda.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.2,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0.1,
      "citrus": 0.2,
      "fruity": 0.1,
      "herbal": 0.1,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "rum",
      "highball",
      "iba-contemporary"
    ]
  },
  {
    "id": "whiskey-highball",
    "name": "Whiskey Highball",
    "template": "highball",
    "category": "classic",
    "origin": {
      "place": "Japan"
    },
    "spec": [
      {
        "ingredientId": "japanese-whisky",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 135,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-peel",
    "description": "Precision in a glass. High-quality whisky, super-carbonated soda, and perfect ice.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "highball",
      "japanese"
    ]
  },
  {
    "id": "scotch-and-soda",
    "name": "Scotch & Soda",
    "template": "highball",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "scotch-blended",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-twist",
    "description": "The gentleman's refresher. Soda opens up the malt and grain aromas.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0.1,
      "spicy": 0.1,
      "smoky": 0.2,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "highball"
    ]
  },
  {
    "id": "moscow-mule",
    "name": "Moscow Mule",
    "template": "highball",
    "category": "modern",
    "origin": {
      "year": 1941,
      "place": "Los Angeles, USA"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "ginger-beer",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "copper-mug",
    "ice": "crushed",
    "garnish": "lime-wedge",
    "description": "The drink that sold vodka to America. Spicy ginger, tart lime, and ice cold copper.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.4,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "vodka",
      "highball",
      "spicy",
      "iba-contemporary"
    ]
  },
  {
    "id": "dark-and-stormy",
    "name": "Dark 'n' Stormy",
    "template": "highball",
    "category": "modern",
    "origin": {
      "place": "Bermuda"
    },
    "spec": [
      {
        "ingredientId": "rum-dark",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "ginger-beer",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "Rich dark rum floating on spicy ginger beer. The national drink of Bermuda.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.2,
      "herbal": 0,
      "spicy": 0.4,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "modern",
      "rum",
      "highball",
      "spicy",
      "iba-contemporary"
    ]
  },
  {
    "id": "kentucky-mule",
    "name": "Kentucky Mule",
    "template": "highball",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "ginger-beer",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "copper-mug",
    "ice": "crushed",
    "garnish": "mint-fresh",
    "description": "Bourbon adds vanilla and oak notes that stand up well to the ginger.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0.4,
      "smoky": 0.2,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "whiskey",
      "highball",
      "spicy"
    ]
  },
  {
    "id": "mexican-mule",
    "name": "Mexican Mule",
    "template": "highball",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "tequila-blanco",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "ginger-beer",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "copper-mug",
    "ice": "crushed",
    "garnish": "jalapeno",
    "description": "Tequila and ginger are a natural pairing. Often spiced up with jalapeño.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.1,
      "herbal": 0.2,
      "spicy": 0.5,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "tequila",
      "highball",
      "spicy",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "horses-neck",
    "name": "Horse's Neck",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1890,
      "place": "USA"
    },
    "spec": [
      {
        "ingredientId": "cognac",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "ginger-ale",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-peel",
    "description": "Famous for its garnish: the entire peel of a lemon spiraled inside the glass.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.3,
      "herbal": 0,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "brandy",
      "highball",
      "iba-contemporary"
    ]
  },
  {
    "id": "presbyterian",
    "name": "Presbyterian",
    "template": "highball",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "scotch-blended",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "ginger-ale",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-twist",
    "description": "Half soda, half ginger ale. A lighter, less sweet way to enjoy whiskey and ginger.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.2,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "highball"
    ]
  },
  {
    "id": "seven-and-seven",
    "name": "Seven & Seven",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1970,
      "place": "USA"
    },
    "spec": [
      {
        "ingredientId": "whiskey-blended",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-lime-soda",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "Seagram's 7 and 7 Up. A mid-century American staple.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.1,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "highball",
      "party",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "jack-and-coke",
    "name": "Jack & Coke",
    "template": "highball",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "tennessee-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "cola",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "none",
    "description": "The rock and roll highball. Smoky, sweet, and reliable.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.1,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.2,
      "smoky": 0.3,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "highball",
      "party"
    ]
  },
  {
    "id": "greyhound",
    "name": "Greyhound",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1945
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "grapefruit-slice",
    "description": "Vodka and grapefruit. Tart and simple.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.5,
      "bitter": 0.2,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.8,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "vodka",
      "highball",
      "fruity"
    ]
  },
  {
    "id": "salty-dog",
    "name": "Salty Dog",
    "template": "highball",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "salt",
    "description": "A Greyhound with a salted rim. The salt suppresses bitterness and enhances the citrus.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.5,
      "bitter": 0.1,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.8,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "vodka",
      "highball",
      "fruity"
    ]
  },
  {
    "id": "cape-codder",
    "name": "Cape Codder",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1945,
      "place": "USA"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "cranberry-juice",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "Vodka Cranberry. The unofficial drink of Massachusetts.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0.1,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.7,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "vodka",
      "highball",
      "fruity"
    ]
  },
  {
    "id": "madras",
    "name": "Madras",
    "template": "highball",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "cranberry-juice",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "orange-slice",
    "description": "A Cape Codder softened with orange juice. Bright and easy-drinking.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.8,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "vodka",
      "highball",
      "fruity"
    ]
  },
  {
    "id": "bay-breeze",
    "name": "Bay Breeze",
    "template": "highball",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "cranberry-juice",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "pineapple-wedge",
    "description": "Also known as the Hawaiian Sea Breeze. Tropical and sweet.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.9,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "vodka",
      "highball",
      "tropical"
    ]
  },
  {
    "id": "sea-breeze",
    "name": "Sea Breeze",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1920,
      "place": "USA"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "cranberry-juice",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "Cranberry and grapefruit. A drier, tarter highball for summer.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0.1,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.6,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "vodka",
      "highball",
      "fruity",
      "iba-contemporary"
    ]
  },
  {
    "id": "screwdriver",
    "name": "Screwdriver",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1940
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "orange-slice",
    "description": "Vodka and Orange Juice. Allegedly named by engineers stirring it with screwdrivers.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.7,
      "fruity": 0.4,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "vodka",
      "highball",
      "fruity"
    ]
  },
  {
    "id": "tequila-sunrise",
    "name": "Tequila Sunrise",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1970,
      "place": "California, USA",
      "creator": "Bobby Lozoff"
    },
    "spec": [
      {
        "ingredientId": "tequila-blanco",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "grenadine",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "cherry-maraschino",
    "description": "The grenadine sinks to create the sunrise effect. The 70s in a glass.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.5,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "tequila",
      "highball",
      "fruity",
      "iba-contemporary"
    ]
  },
  {
    "id": "harvey-wallbanger",
    "name": "Harvey Wallbanger",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1950,
      "place": "USA"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "galliano",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "orange-slice",
    "description": "A Screwdriver with a float of Galliano. Vanilla and anise notes add complexity.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0.2,
      "citrus": 0.6,
      "fruity": 0.4,
      "herbal": 0.2,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0.1,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "vodka",
      "highball",
      "fruity",
      "disco-era"
    ]
  },
  {
    "id": "bocce-ball",
    "name": "Bocce Ball",
    "template": "highball",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "amaretto",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "orange-slice",
    "description": "Amaretto and orange juice. Sweet, nutty, and vibrant.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.3,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.8,
      "floral": 0
    },
    "tags": [
      "classic",
      "liqueur",
      "highball",
      "nutty"
    ]
  },
  {
    "id": "aperol-spritz",
    "name": "Aperol Spritz",
    "template": "spritz",
    "category": "modern",
    "origin": {
      "place": "Venice, Italy"
    },
    "spec": [
      {
        "ingredientId": "aperol",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "prosecco",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "wine-glass",
    "ice": "cubed",
    "garnish": "orange-slice",
    "description": "3-2-1. Prosecco, Aperol, Soda. The ultimate sunset drink.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.2,
      "bitter": 0.3,
      "boozy": 0.2,
      "botanical": 0.2,
      "citrus": 0.5,
      "fruity": 0.3,
      "herbal": 0.2,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "spritz",
      "low-abv",
      "italian",
      "iba-new-era"
    ]
  },
  {
    "id": "campari-spritz",
    "name": "Campari Spritz",
    "template": "spritz",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "campari",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "prosecco",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "wine-glass",
    "ice": "cubed",
    "garnish": "orange-slice",
    "description": "The grown-up Spritz. More bitter and assertive than Aperol.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.2,
      "bitter": 0.6,
      "boozy": 0.3,
      "botanical": 0.3,
      "citrus": 0.4,
      "fruity": 0.2,
      "herbal": 0.4,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "spritz",
      "low-abv",
      "italian"
    ]
  },
  {
    "id": "hugo-spritz",
    "name": "Hugo Spritz",
    "template": "spritz",
    "category": "modern",
    "origin": {
      "year": 2005,
      "place": "South Tyrol, Italy"
    },
    "spec": [
      {
        "ingredientId": "st-germain",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "prosecco",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "mint-fresh",
        "amount": 8,
        "unit": "leaf"
      }
    ],
    "technique": "build",
    "glass": "wine-glass",
    "ice": "cubed",
    "garnish": "lime-wheel",
    "description": "Elderflower, mint, and bubbles. Fresh, floral, and alpine.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.1,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.4,
      "herbal": 0.4,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.9
    },
    "tags": [
      "modern",
      "spritz",
      "low-abv",
      "floral"
    ]
  },
  {
    "id": "st-germain-spritz",
    "name": "St-Germain Spritz",
    "template": "spritz",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "st-germain",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "prosecco",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "wine-glass",
    "ice": "cubed",
    "garnish": "lemon-twist",
    "description": "A classic Spritz structure using elderflower liqueur as the base.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.1,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.4,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.9
    },
    "tags": [
      "modern",
      "spritz",
      "low-abv",
      "floral"
    ]
  },
  {
    "id": "limoncello-spritz",
    "name": "Limoncello Spritz",
    "template": "spritz",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "limoncello",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "prosecco",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "wine-glass",
    "ice": "cubed",
    "garnish": "lemon-wheel",
    "description": "The Amalfi Coast in a glass. Sweet lemon liqueur cut with dry bubbles.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.9,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "spritz",
      "low-abv",
      "citrus"
    ]
  },
  {
    "id": "veneziano-spritz",
    "name": "Veneziano Spritz",
    "template": "spritz",
    "category": "classic",
    "origin": {
      "year": 1920,
      "place": "Venice, Italy"
    },
    "spec": [
      {
        "ingredientId": "select-aperitivo",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "prosecco",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "wine-glass",
    "ice": "cubed",
    "garnish": "olive",
    "description": "The authentic Venetian serve using Select Aperitivo. More balanced than Aperol, less bitter than Campari.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.2,
      "bitter": 0.4,
      "boozy": 0.2,
      "botanical": 0.3,
      "citrus": 0.4,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "spritz",
      "low-abv",
      "italian",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "tom-collins",
    "name": "Tom Collins",
    "template": "collins",
    "category": "classic",
    "origin": {
      "year": 1876,
      "place": "New York, USA",
      "creator": "Jerry Thomas"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-slice",
    "description": "The lemonade for adults. Crisp, botanical, and effervescent.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0.5,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "gin",
      "collins",
      "refreshing",
      "summer"
    ]
  },
  {
    "id": "vodka-collins",
    "name": "Vodka Collins",
    "template": "collins",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-slice",
    "description": "A Tom Collins with vodka. Clean, tart, and refreshing.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "vodka",
      "collins"
    ]
  },
  {
    "id": "john-collins",
    "name": "John Collins",
    "template": "collins",
    "category": "classic",
    "origin": {
      "year": 1860,
      "place": "London, UK"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-slice",
    "description": "Often confused with the Tom Collins. Historically used Genever or Bourbon, but modernly synonymous with Gin.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0.5,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "gin",
      "collins",
      "iba-unforgettable"
    ]
  },
  {
    "id": "whiskey-collins",
    "name": "Whiskey Collins",
    "template": "collins",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-slice",
    "description": "A sparkling Whiskey Sour served tall.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "collins"
    ]
  },
  {
    "id": "french-75",
    "name": "French 75",
    "template": "collins",
    "category": "classic",
    "origin": {
      "year": 1915,
      "place": "Paris, France",
      "creator": "Harry MacElhone"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "sparkling-wine",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "flute",
    "ice": "none",
    "garnish": "lemon-twist",
    "description": "Named after the 75mm field gun. It hits with precision and power.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0.4,
      "citrus": 0.4,
      "fruity": 0.2,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "sparkling",
      "iba-contemporary"
    ]
  },
  {
    "id": "french-76",
    "name": "French 76",
    "template": "collins",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "sparkling-wine",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "flute",
    "ice": "none",
    "garnish": "lemon-twist",
    "description": "The vodka variation of the French 75. Lighter and more citrus-forward.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.2,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "vodka",
      "sparkling"
    ]
  },
  {
    "id": "gin-fizz",
    "name": "Gin Fizz",
    "template": "collins",
    "category": "classic",
    "origin": {
      "year": 1887,
      "place": "New Orleans, USA"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Similar to the Collins but shaken harder and served without ice for a foamy head.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0.5,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.1,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "gin",
      "fizz",
      "iba-unforgettable"
    ]
  },
  {
    "id": "sloe-gin-fizz",
    "name": "Sloe Gin Fizz",
    "template": "collins",
    "category": "classic",
    "origin": {
      "year": 1898
    },
    "spec": [
      {
        "ingredientId": "gin-sloe",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "gin-london-dry",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 10,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-wedge",
    "description": "A tart, berry-forward fizz. The split base with London Dry adds structure.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.4,
      "bitter": 0.1,
      "boozy": 0.2,
      "botanical": 0.3,
      "citrus": 0.4,
      "fruity": 0.6,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "classic",
      "gin",
      "fizz",
      "fruity"
    ]
  },
  {
    "id": "ramos-gin-fizz",
    "name": "Ramos Gin Fizz",
    "template": "collins",
    "category": "classic",
    "origin": {
      "year": 1888,
      "place": "New Orleans, USA",
      "creator": "Henry C. Ramos"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "heavy-cream",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-flower-water",
        "amount": 3,
        "unit": "dash"
      },
      {
        "ingredientId": "soda-water",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "The Mount Everest of shaking. A soufflé in a glass, requiring a 12-minute shake.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0.3,
      "citrus": 0.4,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.9,
      "nutty": 0,
      "floral": 0.6
    },
    "tags": [
      "classic",
      "gin",
      "fizz",
      "creamy",
      "floral",
      "iba-unforgettable",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "silver-fizz",
    "name": "Silver Fizz",
    "template": "collins",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A Gin Fizz with egg white. Silky texture and a frothy top.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0.5,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.3,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "gin",
      "fizz",
      "egg-white"
    ]
  },
  {
    "id": "golden-fizz",
    "name": "Golden Fizz",
    "template": "collins",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-yolk",
        "amount": 1,
        "unit": "whole"
      },
      {
        "ingredientId": "soda-water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Uses the yolk instead of the white. Richer, savory, and golden in color.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0.5,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.6,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "gin",
      "fizz",
      "egg-yolk"
    ]
  },
  {
    "id": "royal-fizz",
    "name": "Royal Fizz",
    "template": "collins",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "whole-egg",
        "amount": 1,
        "unit": "whole"
      },
      {
        "ingredientId": "soda-water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Uses the whole egg. The richest of the fizz family.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0.4,
      "citrus": 0.4,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.7,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "gin",
      "fizz",
      "whole-egg"
    ]
  },
  {
    "id": "chicago-fizz",
    "name": "Chicago Fizz",
    "template": "collins",
    "category": "classic",
    "origin": {
      "place": "Chicago, USA"
    },
    "spec": [
      {
        "ingredientId": "rum-dark",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "port-ruby",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A dark, rich fizz with rum and port. Complex and velvety.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.4,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0.4,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "rum",
      "fizz",
      "wine-cocktail"
    ]
  },
  {
    "id": "mojito",
    "name": "Mojito",
    "template": "collins",
    "category": "classic",
    "origin": {
      "place": "Havana, Cuba"
    },
    "spec": [
      {
        "ingredientId": "rum-white",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "mint-fresh",
        "amount": 8,
        "unit": "leaf"
      },
      {
        "ingredientId": "soda-water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "crushed",
    "garnish": "mint-fresh",
    "description": "Cuba's national highball. Rum, mint, lime, and soda. Muddled perfection.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0.1,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0.7,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "rum",
      "collins",
      "herbal",
      "cuban",
      "iba-contemporary"
    ]
  },
  {
    "id": "caipirinha",
    "name": "Caipirinha",
    "template": "sour",
    "category": "classic",
    "origin": {
      "place": "Brazil"
    },
    "spec": [
      {
        "ingredientId": "cachaça",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "sugar-white",
        "amount": 2,
        "unit": "spoon"
      }
    ],
    "technique": "build",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "Brazil's national drink. Cachaça, sugar, and muddled lime. Rustic and grassy.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.6,
      "bitter": 0.2,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.7,
      "fruity": 0.3,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "cachaça",
      "sour",
      "brazilian",
      "iba-contemporary"
    ]
  },
  {
    "id": "caipiroska",
    "name": "Caipiroska",
    "template": "sour",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "sugar-white",
        "amount": 2,
        "unit": "spoon"
      }
    ],
    "technique": "build",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "A Caipirinha made with vodka. Cleaner and less funky than the original.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.6,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.7,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "vodka",
      "sour",
      "brazilian-variant",
      "iba-contemporary"
    ]
  },
  {
    "id": "batida",
    "name": "Batida de Coco",
    "template": "collins",
    "category": "classic",
    "origin": {
      "place": "Brazil"
    },
    "spec": [
      {
        "ingredientId": "cachaça",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "coconut-milk",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "condensed-milk",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "blend",
    "glass": "highball",
    "ice": "crushed",
    "garnish": "nutmeg",
    "description": "A Brazilian milkshake for adults. Creamy, sweet, and spiked with cane spirit.",
    "flavorProfile": {
      "sweet": 0.8,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.2,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.9,
      "nutty": 0.4,
      "floral": 0
    },
    "tags": [
      "classic",
      "cachaça",
      "creamy",
      "brazilian",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "gin-rickey",
    "name": "Gin Rickey",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1883,
      "place": "Washington D.C., USA"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "A sugar-free highball. Bone dry and incredibly refreshing.",
    "flavorProfile": {
      "sweet": 0,
      "sour": 0.5,
      "bitter": 0.2,
      "boozy": 0.3,
      "botanical": 0.6,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "highball",
      "dry",
      "sugar-free"
    ]
  },
  {
    "id": "vodka-rickey",
    "name": "Vodka Rickey",
    "template": "highball",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "Vodka, lime, and soda. The cleanest highball.",
    "flavorProfile": {
      "sweet": 0,
      "sour": 0.5,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "vodka",
      "highball",
      "dry",
      "sugar-free"
    ]
  },
  {
    "id": "manhattan-rye",
    "name": "Manhattan (Rye)",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1870,
      "place": "New York, USA",
      "creator": "Manhattan Club"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "The spicy, robust original. Rye cuts through the sweetness of the vermouth.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.2,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0.3,
      "spicy": 0.4,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "iba-unforgettable"
    ]
  },
  {
    "id": "manhattan-bourbon",
    "name": "Manhattan (Bourbon)",
    "template": "manhattan",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "A richer, mellower take on the classic. Vanilla notes from the bourbon shine through.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.2,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0.3,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan"
    ]
  },
  {
    "id": "perfect-manhattan",
    "name": "Perfect Manhattan",
    "template": "manhattan",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Split vermouths create a lighter, more complex profile. 'Perfect' refers to the 50/50 vermouth split.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.3,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.4,
      "spicy": 0.3,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "dry"
    ]
  },
  {
    "id": "dry-manhattan",
    "name": "Dry Manhattan",
    "template": "manhattan",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "For those who prefer their whiskey cocktails lean and herbal.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.3,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.5,
      "spicy": 0.4,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "dry"
    ]
  },
  {
    "id": "rob-roy",
    "name": "Rob Roy",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1894,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "scotch-blended",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "A Manhattan made with Scotch. Malty, smoky, and sophisticated.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.2,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0.3,
      "spicy": 0.1,
      "smoky": 0.3,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "scotch"
    ]
  },
  {
    "id": "bobby-burns",
    "name": "Bobby Burns",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1900,
      "place": "UK"
    },
    "spec": [
      {
        "ingredientId": "scotch-blended",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "benedictine",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A tribute to the Scottish poet. Herbal Benedictine bridges the malt and the wine.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.6,
      "botanical": 0.3,
      "citrus": 0.1,
      "fruity": 0.2,
      "herbal": 0.5,
      "spicy": 0.2,
      "smoky": 0.2,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "herbal"
    ]
  },
  {
    "id": "blood-and-sand",
    "name": "Blood and Sand",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1922,
      "place": "London, UK"
    },
    "spec": [
      {
        "ingredientId": "scotch-blended",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "cherry-heering",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "Named after the bullfighter movie. One of the few classic scotch cocktails with juice.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.2,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0.1,
      "citrus": 0.4,
      "fruity": 0.6,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "fruity",
      "equal-parts"
    ]
  },
  {
    "id": "tipperary",
    "name": "Tipperary",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1916,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "irish-whiskey",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "chartreuse-green",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "Irish whiskey meets French herbal liqueur. A complex, singing classic.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.4,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.7,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "herbal",
      "iba-new-era"
    ]
  },
  {
    "id": "bijou",
    "name": "Bijou",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1890,
      "place": "New York, USA",
      "creator": "Harry Johnson"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "chartreuse-green",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "Diamond (gin), Ruby (vermouth), and Emerald (Chartreuse). A jewel of a cocktail.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.8,
      "citrus": 0.1,
      "fruity": 0.2,
      "herbal": 0.9,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.4
    },
    "tags": [
      "classic",
      "gin",
      "manhattan",
      "herbal",
      "equal-parts"
    ]
  },
  {
    "id": "alaska",
    "name": "Alaska",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1913,
      "place": "South Carolina, USA"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "chartreuse-yellow",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Cold as a glacier and just as bracing. Gin and Yellow Chartreuse are a natural fit.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.8,
      "botanical": 0.6,
      "citrus": 0.2,
      "fruity": 0,
      "herbal": 0.6,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.4
    },
    "tags": [
      "classic",
      "gin",
      "manhattan",
      "herbal"
    ]
  },
  {
    "id": "diamondback",
    "name": "Diamondback",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1951,
      "place": "Baltimore, USA"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "applejack",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "chartreuse-green",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "mint-fresh",
    "description": "A lethal mix from the Diamondback Lounge. Named after the rattlesnake for a reason.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.9,
      "botanical": 0.3,
      "citrus": 0,
      "fruity": 0.3,
      "herbal": 0.8,
      "spicy": 0.4,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "strong",
      "herbal",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "preakness",
    "name": "Preakness",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1930,
      "place": "Baltimore, USA"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "benedictine",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Baltimore's answer to the Manhattan. Benedictine adds a honeyed depth.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.7,
      "botanical": 0.2,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.4,
      "spicy": 0.3,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "herbal"
    ]
  },
  {
    "id": "algonquin",
    "name": "Algonquin",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A rare dry vermouth and rye classic, softened by pineapple.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.1,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0.2,
      "citrus": 0.1,
      "fruity": 0.4,
      "herbal": 0.2,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "fruity"
    ]
  },
  {
    "id": "blackthorn-irish",
    "name": "Blackthorn (Irish)",
    "template": "manhattan",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "irish-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 3,
        "unit": "dash"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 3,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "An Irish Manhattan with an absinthe kick. Dry, herbal, and sophisticated.",
    "flavorProfile": {
      "sweet": 0.1,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.7,
      "botanical": 0.3,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.5,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "manhattan",
      "dry"
    ]
  },
  {
    "id": "whiskey-flip",
    "name": "Whiskey Flip",
    "template": "flip",
    "category": "classic",
    "origin": {
      "year": 1862,
      "place": "USA",
      "creator": "Jerry Thomas"
    },
    "spec": [
      {
        "ingredientId": "rye-whiskey",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "whole-egg",
        "amount": 1,
        "unit": "whole"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "nutmeg",
    "description": "A whole egg provides a rich, creamy texture without dairy. Warming and substantial.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.2,
      "smoky": 0.1,
      "creamy": 0.8,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "flip",
      "savory",
      "winter",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "brandy-flip",
    "name": "Brandy Flip",
    "template": "flip",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "brandy",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "whole-egg",
        "amount": 1,
        "unit": "whole"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "nutmeg",
    "description": "The quintessential flip. Brandy and egg create a rich, custard-like cocktail.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.3,
      "herbal": 0,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0.8,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "brandy",
      "flip",
      "winter"
    ]
  },
  {
    "id": "rum-flip",
    "name": "Rum Flip",
    "template": "flip",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "rum-dark",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "whole-egg",
        "amount": 1,
        "unit": "whole"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "nutmeg",
    "description": "Dark rum adds molasses notes that pair perfectly with the rich egg.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0.2,
      "smoky": 0.1,
      "creamy": 0.8,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "rum",
      "flip",
      "winter"
    ]
  },
  {
    "id": "porto-flip",
    "name": "Porto Flip",
    "template": "flip",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "brandy",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "port-ruby",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-yolk",
        "amount": 1,
        "unit": "whole"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "nutmeg",
    "description": "A sophisticated after-dinner drink. Rich port wine fortified with brandy and yolk.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.5,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0.7,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "brandy",
      "flip",
      "dessert",
      "iba-unforgettable"
    ]
  },
  {
    "id": "white-russian",
    "name": "White Russian",
    "template": "flip",
    "category": "modern",
    "origin": {
      "year": 1949,
      "place": "Brussels, Belgium",
      "creator": "Gustave Tops"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 50,
        "unit": "ml"
      },
      {
        "ingredientId": "coffee-liqueur",
        "amount": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "heavy-cream",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "none",
    "description": "The Dude abides. Vodka, coffee liqueur, and cream. Simple and decadent.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.8,
      "nutty": 0.3,
      "floral": 0
    },
    "tags": [
      "modern",
      "vodka",
      "creamy",
      "dessert",
      "iba-contemporary"
    ]
  },
  {
    "id": "black-russian",
    "name": "Black Russian",
    "template": "old-fashioned",
    "category": "modern",
    "origin": {
      "year": 1949,
      "place": "Brussels, Belgium",
      "creator": "Gustave Tops"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 50,
        "unit": "ml"
      },
      {
        "ingredientId": "coffee-liqueur",
        "amount": 20,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "none",
    "description": "The precursor to the White Russian. Darker, stronger, and more coffee-forward.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0,
      "bitter": 0.4,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.4,
      "floral": 0
    },
    "tags": [
      "modern",
      "vodka",
      "coffee",
      "dessert",
      "iba-contemporary"
    ]
  },
  {
    "id": "mudslide",
    "name": "Mudslide",
    "template": "flip",
    "category": "modern",
    "origin": {
      "year": 1970,
      "place": "Grand Cayman"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "coffee-liqueur",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "cream-liqueur",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "chocolate-shavings",
    "description": "A boozy milkshake without the ice cream. Sweet, creamy, and dangerous.",
    "flavorProfile": {
      "sweet": 0.8,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.9,
      "nutty": 0.3,
      "floral": 0
    },
    "tags": [
      "modern",
      "vodka",
      "creamy",
      "dessert",
      "party",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "colorado-bulldog",
    "name": "Colorado Bulldog",
    "template": "flip",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "coffee-liqueur",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "heavy-cream",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "cola",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "none",
    "description": "A White Russian topped with cola. The fizz cuts through the heavy cream.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0.1,
      "bitter": 0.2,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0.7,
      "nutty": 0.2,
      "floral": 0
    },
    "tags": [
      "modern",
      "vodka",
      "creamy",
      "dessert"
    ]
  },
  {
    "id": "brandy-alexander",
    "name": "Brandy Alexander",
    "template": "flip",
    "category": "classic",
    "origin": {
      "year": 1922,
      "place": "London, UK"
    },
    "spec": [
      {
        "ingredientId": "cognac",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "creme-de-cacao-dark",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "heavy-cream",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "nutmeg",
    "description": "The ultimate dessert cocktail. Equal parts brandy, chocolate, and cream.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0.9,
      "nutty": 0.3,
      "floral": 0
    },
    "tags": [
      "classic",
      "brandy",
      "creamy",
      "dessert",
      "iba-unforgettable"
    ]
  },
  {
    "id": "grasshopper",
    "name": "Grasshopper",
    "template": "flip",
    "category": "classic",
    "origin": {
      "year": 1918,
      "place": "New Orleans, USA"
    },
    "spec": [
      {
        "ingredientId": "creme-de-menthe-green",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "creme-de-cacao-white",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "heavy-cream",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "mint-fresh",
    "description": "Mint chocolate chip ice cream in liquid form. Sweet, green, and nostalgic.",
    "flavorProfile": {
      "sweet": 0.8,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0.6,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.9,
      "nutty": 0.2,
      "floral": 0
    },
    "tags": [
      "classic",
      "creamy",
      "dessert",
      "iba-contemporary"
    ]
  },
  {
    "id": "pink-squirrel",
    "name": "Pink Squirrel",
    "template": "flip",
    "category": "classic",
    "origin": {
      "year": 1941,
      "place": "Milwaukee, USA"
    },
    "spec": [
      {
        "ingredientId": "creme-de-noyaux",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "creme-de-cacao-white",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "heavy-cream",
        "amount": 45,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "nutmeg",
    "description": "A pink, almond-flavored dessert drink from the supper club era.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.9,
      "nutty": 0.8,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "creamy",
      "dessert",
      "supper-club",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "golden-cadillac",
    "name": "Golden Cadillac",
    "template": "flip",
    "category": "classic",
    "origin": {
      "year": 1952,
      "place": "California, USA"
    },
    "spec": [
      {
        "ingredientId": "galliano",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "creme-de-cacao-white",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "heavy-cream",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "chocolate-shavings",
    "description": "A rich, herbal, golden cream cocktail. Vanilla and anise notes dominate.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0.4,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0.9,
      "nutty": 0.2,
      "floral": 0
    },
    "tags": [
      "classic",
      "creamy",
      "dessert",
      "disco-era"
    ]
  },
  {
    "id": "eggnog",
    "name": "Eggnog",
    "template": "flip",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "brandy",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-dark",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "whole-egg",
        "amount": 1,
        "unit": "whole"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "milk",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "heavy-cream",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "nutmeg",
    "description": "The holiday staple. Rich, spiced, and boozy custard in a glass.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0.3,
      "smoky": 0,
      "creamy": 1,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "creamy",
      "winter",
      "holiday"
    ]
  },
  {
    "id": "tom-and-jerry",
    "name": "Tom & Jerry",
    "template": "hot",
    "category": "classic",
    "origin": {
      "year": 1847,
      "creator": "Jerry Thomas"
    },
    "spec": [
      {
        "ingredientId": "brandy",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-dark",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "whole-egg",
        "amount": 1,
        "unit": "whole"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "milk",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "irish-coffee-mug",
    "ice": "none",
    "garnish": "nutmeg",
    "description": "A hot variation of eggnog. Requires a 'batter' base, but often made to order.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0.3,
      "smoky": 0,
      "creamy": 0.9,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "hot",
      "winter",
      "holiday",
      "creamy"
    ]
  },
  {
    "id": "kir-royale",
    "name": "Kir Royale",
    "template": "spritz",
    "category": "classic",
    "origin": {
      "year": 1940,
      "place": "France",
      "creator": "Canon Félix Kir"
    },
    "spec": [
      {
        "ingredientId": "creme-de-cassis",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "champagne",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "flute",
    "ice": "none",
    "garnish": "lemon-twist",
    "description": "A sparking version of the Kir. Blackcurrant liqueur topped with champagne.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.7,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "sparkling",
      "french",
      "fruity",
      "iba-contemporary"
    ]
  },
  {
    "id": "mimosa",
    "name": "Mimosa",
    "template": "spritz",
    "category": "classic",
    "origin": {
      "year": 1925,
      "place": "Paris, France",
      "creator": "Frank Meier"
    },
    "spec": [
      {
        "ingredientId": "orange-juice",
        "amount": 75,
        "unit": "ml"
      },
      {
        "ingredientId": "champagne",
        "amount": 75,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "flute",
    "ice": "none",
    "garnish": "orange-slice",
    "description": "The quintessential brunch cocktail. Crisp, fruity, and light.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.6,
      "fruity": 0.4,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "sparkling",
      "brunch",
      "fruity",
      "iba-contemporary"
    ]
  },
  {
    "id": "bellini",
    "name": "Bellini",
    "template": "spritz",
    "category": "classic",
    "origin": {
      "year": 1948,
      "place": "Venice, Italy",
      "creator": "Giuseppe Cipriani"
    },
    "spec": [
      {
        "ingredientId": "peach-puree",
        "amount": 50,
        "unit": "ml"
      },
      {
        "ingredientId": "prosecco",
        "amount": 100,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "flute",
    "ice": "none",
    "garnish": "peach-slice",
    "description": "White peach puree and prosecco. A Venetian masterpiece.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.8,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.1,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "sparkling",
      "italian",
      "fruity",
      "iba-contemporary",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "rossini",
    "name": "Rossini",
    "template": "spritz",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "strawberry-puree",
        "amount": 50,
        "unit": "ml"
      },
      {
        "ingredientId": "prosecco",
        "amount": 100,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "flute",
    "ice": "none",
    "garnish": "strawberry-fresh",
    "description": "A strawberry variation of the Bellini. Sweet, red, and aromatic.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.9,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "sparkling",
      "fruity"
    ]
  },
  {
    "id": "death-in-the-afternoon",
    "name": "Death in the Afternoon",
    "template": "spritz",
    "category": "classic",
    "origin": {
      "year": 1935,
      "creator": "Ernest Hemingway"
    },
    "spec": [
      {
        "ingredientId": "absinthe",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "champagne",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "coupe",
    "ice": "none",
    "garnish": "none",
    "description": "Hemingway's potent mix. The champagne reactivates the herbs in the absinthe.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0.2,
      "bitter": 0.3,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0.9,
      "spicy": 0.3,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.4
    },
    "tags": [
      "classic",
      "sparkling",
      "absinthe",
      "strong"
    ]
  },
  {
    "id": "champagne-cocktail",
    "name": "Champagne Cocktail",
    "template": "spritz",
    "category": "classic",
    "origin": {
      "year": 1862,
      "place": "USA",
      "creator": "Jerry Thomas"
    },
    "spec": [
      {
        "ingredientId": "sugar-cube",
        "amount": 1,
        "unit": "cube"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      },
      {
        "ingredientId": "cognac",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "champagne",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "flute",
    "ice": "none",
    "garnish": "lemon-twist",
    "description": "One of the oldest cocktail forms. The sugar cube creates a fountain of bubbles.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.2,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.2,
      "herbal": 0.1,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "sparkling",
      "brandy",
      "iba-contemporary"
    ]
  },
  {
    "id": "black-velvet",
    "name": "Black Velvet",
    "template": "spritz",
    "category": "classic",
    "origin": {
      "year": 1861,
      "place": "London, UK"
    },
    "spec": [
      {
        "ingredientId": "stout-beer",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "champagne",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "flute",
    "ice": "none",
    "garnish": "none",
    "description": "Created to mourn Prince Albert. The silkiness of stout meets the acidity of champagne.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0.2,
      "bitter": 0.4,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0.2,
      "creamy": 0.3,
      "nutty": 0.2,
      "floral": 0
    },
    "tags": [
      "classic",
      "sparkling",
      "beer",
      "british",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "chicago-cocktail",
    "name": "Chicago Cocktail",
    "template": "spritz",
    "category": "classic",
    "origin": {
      "place": "Chicago, USA"
    },
    "spec": [
      {
        "ingredientId": "brandy",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "curacao-orange",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "champagne",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "flute",
    "ice": "none",
    "garnish": "lemon-twist",
    "description": "A Brandy Champagne Cocktail with a sugary rim and orange liqueur.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.2,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.4,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "sparkling",
      "brandy"
    ]
  },
  {
    "id": "seelbach",
    "name": "Seelbach",
    "template": "spritz",
    "category": "modern",
    "origin": {
      "year": 1995,
      "place": "Louisville, USA",
      "creator": "Adam Seger"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 7,
        "unit": "dash"
      },
      {
        "ingredientId": "peychauds-bitters",
        "amount": 7,
        "unit": "dash"
      },
      {
        "ingredientId": "champagne",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "flute",
    "ice": "none",
    "garnish": "orange-twist",
    "description": "A forgotten classic that wasn't. Bourbon and a massive amount of bitters topped with bubbles.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.2,
      "bitter": 0.5,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.1,
      "herbal": 0.4,
      "spicy": 0.5,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "sparkling",
      "whiskey",
      "bitter"
    ]
  },
  {
    "id": "airmail",
    "name": "Airmail",
    "template": "collins",
    "category": "classic",
    "origin": {
      "year": 1949,
      "place": "Havana, Cuba"
    },
    "spec": [
      {
        "ingredientId": "rum-gold",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "champagne",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wheel",
    "description": "It ought to make you fly high. A Honey Daiquiri lengthened with champagne.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.2,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "sparkling",
      "rum",
      "cuban"
    ]
  },
  {
    "id": "old-cuban",
    "name": "Old Cuban",
    "template": "collins",
    "category": "modern",
    "origin": {
      "year": 2001,
      "place": "New York, USA",
      "creator": "Audrey Saunders"
    },
    "spec": [
      {
        "ingredientId": "rum-aged",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "mint-fresh",
        "amount": 6,
        "unit": "leaf"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      },
      {
        "ingredientId": "champagne",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "mint-leaf",
    "description": "A Mojito in a tuxedo. Refined, aged rum complexity with a champagne finish.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.1,
      "herbal": 0.6,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "sparkling",
      "rum",
      "iba-new-era"
    ]
  },
  {
    "id": "mint-julep",
    "name": "Mint Julep",
    "template": "julep",
    "category": "classic",
    "origin": {
      "year": 1803,
      "place": "Virginia, USA"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "mint-fresh",
        "amount": 8,
        "unit": "leaf"
      }
    ],
    "technique": "build",
    "glass": "julep-tin",
    "ice": "crushed",
    "garnish": "mint-bouquet",
    "description": "The Kentucky Derby classic. Bourbon, mint, sugar, and ice. Served frosted.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0.6,
      "spicy": 0.2,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "julep",
      "summer",
      "iba-contemporary"
    ]
  },
  {
    "id": "whiskey-smash",
    "name": "Whiskey Smash",
    "template": "julep",
    "category": "classic",
    "origin": {
      "year": 1887,
      "place": "USA",
      "creator": "Jerry Thomas"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-wedge",
        "amount": 3,
        "unit": "wedge"
      },
      {
        "ingredientId": "mint-fresh",
        "amount": 6,
        "unit": "leaf"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "crushed",
    "garnish": "mint-fresh",
    "description": "A citrusy cousin to the Julep. Muddled lemon makes it brighter and more approachable.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.3,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0,
      "herbal": 0.5,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "whiskey",
      "julep",
      "fruity",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "gin-basil-smash",
    "name": "Gin Basil Smash",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2008,
      "place": "Hamburg, Germany",
      "creator": "Jörg Meyer"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "basil-fresh",
        "amount": 12,
        "unit": "leaf"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "basil-fresh",
    "description": "A modern masterpiece. Green, herbal, fresh, and perfectly balanced.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0.6,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0.9,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "gin",
      "sour",
      "herbal",
      "iba-new-era"
    ]
  },
  {
    "id": "brandy-smash",
    "name": "Brandy Smash",
    "template": "julep",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "brandy",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "mint-fresh",
        "amount": 6,
        "unit": "leaf"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "crushed",
    "garnish": "mint-fresh",
    "description": "The original Smash. Fruity brandy pairs beautifully with fresh mint.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.4,
      "herbal": 0.5,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "brandy",
      "julep"
    ]
  },
  {
    "id": "georgia-mint-julep",
    "name": "Georgia Mint Julep",
    "template": "julep",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "cognac",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "liqueur-apricot",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "mint-fresh",
        "amount": 8,
        "unit": "leaf"
      }
    ],
    "technique": "build",
    "glass": "julep-tin",
    "ice": "crushed",
    "garnish": "mint-bouquet",
    "description": "A Southern variation using peach or apricot brandy. Fruity and lush.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.6,
      "herbal": 0.5,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "brandy",
      "julep",
      "fruity"
    ]
  },
  {
    "id": "prescription-julep",
    "name": "Prescription Julep",
    "template": "julep",
    "category": "classic",
    "origin": {
      "year": 1857,
      "place": "USA"
    },
    "spec": [
      {
        "ingredientId": "cognac",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "rye-whiskey",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "mint-fresh",
        "amount": 8,
        "unit": "leaf"
      }
    ],
    "technique": "build",
    "glass": "julep-tin",
    "ice": "crushed",
    "garnish": "mint-bouquet",
    "description": "The sophisticated Julep. A split base of rye and cognac adds complexity.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.2,
      "herbal": 0.5,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "whiskey",
      "brandy",
      "julep"
    ]
  },
  {
    "id": "chartreuse-swizzle",
    "name": "Chartreuse Swizzle",
    "template": "tiki",
    "category": "modern",
    "origin": {
      "year": 2003,
      "place": "San Francisco, USA",
      "creator": "Marco Dionysos"
    },
    "spec": [
      {
        "ingredientId": "chartreuse-green",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "falernum",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "swizzle",
    "glass": "highball",
    "ice": "crushed",
    "garnish": "mint-bouquet",
    "description": "A modern cult classic. Herbal powerhouse Chartreuse meets Tiki structure.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.4,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.4,
      "herbal": 0.9,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0.2
    },
    "tags": [
      "modern",
      "herbal",
      "swizzle",
      "tiki"
    ]
  },
  {
    "id": "hot-toddy",
    "name": "Hot Toddy",
    "template": "hot",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "whiskey-blended",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "water-hot",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "irish-coffee-mug",
    "ice": "none",
    "garnish": "lemon-wheel",
    "description": "The original cure-all. Whiskey, lemon, honey, and hot water.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "hot",
      "whiskey",
      "winter",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "irish-coffee",
    "name": "Irish Coffee",
    "template": "hot",
    "category": "classic",
    "origin": {
      "year": 1943,
      "place": "Foynes, Ireland",
      "creator": "Joe Sheridan"
    },
    "spec": [
      {
        "ingredientId": "irish-whiskey",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "coffee-hot",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "sugar-demerara",
        "amount": 2,
        "unit": "spoon"
      },
      {
        "ingredientId": "heavy-cream",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "irish-coffee-mug",
    "ice": "none",
    "garnish": "nutmeg",
    "description": "Hot coffee, Irish whiskey, and sugar, topped with cold cream. Do not stir.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.1,
      "bitter": 0.3,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.4,
      "nutty": 0.2,
      "floral": 0
    },
    "tags": [
      "classic",
      "hot",
      "whiskey",
      "coffee",
      "iba-contemporary"
    ]
  },
  {
    "id": "spanish-coffee",
    "name": "Spanish Coffee",
    "template": "hot",
    "category": "modern",
    "origin": {
      "place": "Portland, USA",
      "creator": "Huber's"
    },
    "spec": [
      {
        "ingredientId": "rum-overproof",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "coffee-liqueur",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "coffee-hot",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "heavy-cream",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "irish-coffee-mug",
    "ice": "none",
    "garnish": "nutmeg",
    "description": "A theatrical coffee cocktail. Often caramelized with fire.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0,
      "bitter": 0.3,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0.4,
      "nutty": 0.2,
      "floral": 0
    },
    "tags": [
      "modern",
      "hot",
      "rum",
      "coffee"
    ]
  },
  {
    "id": "hot-buttered-rum",
    "name": "Hot Buttered Rum",
    "template": "hot",
    "category": "classic",
    "origin": {
      "year": 1650,
      "place": "USA"
    },
    "spec": [
      {
        "ingredientId": "rum-aged",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "butter-batter",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "water-hot",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "irish-coffee-mug",
    "ice": "none",
    "garnish": "cinnamon-stick",
    "description": "Colonial America's favorite winter drink. Rich, spiced, and buttery.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0.4,
      "smoky": 0.1,
      "creamy": 0.6,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "classic",
      "hot",
      "rum",
      "winter",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "mulled-wine",
    "name": "Mulled Wine",
    "template": "hot",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "red-wine-dry",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "brandy",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-peel",
        "amount": 1,
        "unit": "peel"
      }
    ],
    "technique": "build",
    "glass": "irish-coffee-mug",
    "ice": "none",
    "garnish": "cinnamon-stick",
    "description": "Warm, spiced wine. The smell of Christmas markets.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.2,
      "bitter": 0.1,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.6,
      "herbal": 0,
      "spicy": 0.6,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "hot",
      "wine",
      "winter"
    ]
  },
  {
    "id": "grog",
    "name": "Grog",
    "template": "hot",
    "category": "classic",
    "origin": {
      "year": 1740,
      "creator": "Admiral Edward Vernon"
    },
    "spec": [
      {
        "ingredientId": "rum-dark",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "sugar-demerara",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "water-hot",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "irish-coffee-mug",
    "ice": "none",
    "garnish": "lime-wheel",
    "description": "The Royal Navy ration. Rum, water, lime, and sugar.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "hot",
      "rum",
      "winter"
    ]
  },
  {
    "id": "b-52",
    "name": "B-52",
    "template": "shot",
    "category": "party",
    "origin": {
      "year": 1977,
      "place": "Banff, Canada"
    },
    "spec": [
      {
        "ingredientId": "coffee-liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "cream-liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "grand-marnier",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "layer",
    "glass": "shot-glass",
    "ice": "none",
    "garnish": "none",
    "description": "The most famous layered shot. Coffee, cream, and orange.",
    "flavorProfile": {
      "sweet": 0.9,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.2,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.5,
      "nutty": 0.2,
      "floral": 0
    },
    "tags": [
      "party",
      "shot",
      "layered",
      "iba-new-era"
    ]
  },
  {
    "id": "kamikaze-shot",
    "name": "Kamikaze (Shot)",
    "template": "shot",
    "category": "party",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "triple-sec",
        "amount": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 20,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "shot-glass",
    "ice": "none",
    "garnish": "none",
    "description": "Vodka, lime, and orange liqueur. Tart and bracing.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.7,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.8,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "party",
      "shot",
      "vodka",
      "sour"
    ]
  },
  {
    "id": "lemon-drop-shot",
    "name": "Lemon Drop (Shot)",
    "template": "shot",
    "category": "party",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "shot-glass",
    "ice": "none",
    "garnish": "sugar-white",
    "description": "Sweet, sour, and served with a sugared lemon wedge.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.6,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.9,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "party",
      "shot",
      "vodka",
      "sour"
    ]
  },
  {
    "id": "buttery-nipple",
    "name": "Buttery Nipple",
    "template": "shot",
    "category": "party",
    "spec": [
      {
        "ingredientId": "butterscotch-schnapps",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "cream-liqueur",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "layer",
    "glass": "shot-glass",
    "ice": "none",
    "garnish": "none",
    "description": "Butterscotch and Irish Cream. Pure candy.",
    "flavorProfile": {
      "sweet": 0.9,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.6,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "party",
      "shot",
      "dessert",
      "layered"
    ]
  },
  {
    "id": "jagerbomb",
    "name": "Jägerbomb",
    "template": "shot",
    "category": "party",
    "spec": [
      {
        "ingredientId": "jagermeister",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "energy-drink",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "none",
    "garnish": "none",
    "description": "A shot of Jäger dropped into energy drink. The fuel of college parties.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0.2,
      "bitter": 0.2,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.4,
      "herbal": 0.5,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "party",
      "shot",
      "herbal",
      "high-energy"
    ]
  },
  {
    "id": "irish-car-bomb",
    "name": "Irish Car Bomb",
    "template": "shot",
    "category": "party",
    "spec": [
      {
        "ingredientId": "stout-beer",
        "amount": 180,
        "unit": "ml"
      },
      {
        "ingredientId": "cream-liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "irish-whiskey",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "none",
    "garnish": "none",
    "description": "A shot of whiskey and cream dropped into stout. Drink immediately before it curdles.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.3,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0.2,
      "creamy": 0.3,
      "nutty": 0.2,
      "floral": 0
    },
    "tags": [
      "party",
      "shot",
      "beer",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "green-tea-shot",
    "name": "Green Tea Shot",
    "template": "shot",
    "category": "party",
    "spec": [
      {
        "ingredientId": "irish-whiskey",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "peach-schnapps",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-lime-soda",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "shot-glass",
    "ice": "none",
    "garnish": "none",
    "description": "Tastes like sweet green tea, but contains none. Dangerous and popular.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.6,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "party",
      "shot",
      "whiskey",
      "fruity"
    ]
  },
  {
    "id": "pickleback",
    "name": "Pickleback",
    "template": "shot",
    "category": "party",
    "spec": [
      {
        "ingredientId": "irish-whiskey",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "pickle-brine",
        "amount": 45,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "shot-glass",
    "ice": "none",
    "garnish": "none",
    "description": "A shot of whiskey chased by pickle brine. It sounds wrong, but it works.",
    "flavorProfile": {
      "sweet": 0,
      "sour": 0.6,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0.3,
      "spicy": 0.2,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "party",
      "shot",
      "savory"
    ]
  },
  {
    "id": "pina-colada",
    "name": "Piña Colada",
    "template": "tiki",
    "category": "classic",
    "origin": {
      "year": 1954,
      "place": "San Juan, Puerto Rico",
      "creator": "Ramón \"Monchito\" Marrero"
    },
    "spec": [
      {
        "ingredientId": "rum-white",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "cream-of-coconut",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "blend",
    "glass": "hurricane",
    "ice": "crushed",
    "garnish": "pineapple-wedge",
    "description": "If you like getting caught in the rain. The definition of tropical relaxation.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.8,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.8,
      "nutty": 0.5,
      "floral": 0
    },
    "tags": [
      "classic",
      "rum",
      "tropical",
      "creamy",
      "iba-contemporary"
    ]
  },
  {
    "id": "blue-hawaiian",
    "name": "Blue Hawaiian",
    "template": "tiki",
    "category": "modern",
    "origin": {
      "year": 1957,
      "place": "Hawaii, USA",
      "creator": "Harry Yee"
    },
    "spec": [
      {
        "ingredientId": "rum-light",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "curacao-blue",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "cream-of-coconut",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "hurricane",
    "ice": "crushed",
    "garnish": "cherry-maraschino",
    "description": "Distinct from the Blue Hawaii. This one uses coconut cream for a teal, creamy finish.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.6,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.6,
      "nutty": 0.4,
      "floral": 0
    },
    "tags": [
      "modern",
      "rum",
      "tropical",
      "creamy",
      "blue"
    ]
  },
  {
    "id": "chi-chi",
    "name": "Chi Chi",
    "template": "tiki",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "cream-of-coconut",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "blend",
    "glass": "hurricane",
    "ice": "crushed",
    "garnish": "pineapple-wedge",
    "description": "A Piña Colada made with vodka. Macadamia nut liqueur is a common addition.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0.1,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.7,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.8,
      "nutty": 0.5,
      "floral": 0
    },
    "tags": [
      "modern",
      "vodka",
      "tropical",
      "creamy"
    ]
  },
  {
    "id": "suffering-bastard",
    "name": "Suffering Bastard",
    "template": "highball",
    "category": "tiki",
    "origin": {
      "year": 1942,
      "place": "Cairo, Egypt",
      "creator": "Joe Scialom"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "brandy",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      },
      {
        "ingredientId": "ginger-beer",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "mint-fresh",
    "description": "A WWII hangover cure. Gin and brandy fighting it out with spicy ginger.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.4,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0.3,
      "citrus": 0.4,
      "fruity": 0.2,
      "herbal": 0.1,
      "spicy": 0.6,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "tiki",
      "gin",
      "brandy",
      "spicy",
      "iba-new-era"
    ]
  },
  {
    "id": "cobras-fang",
    "name": "Cobra's Fang",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1937,
      "creator": "Donn Beach"
    },
    "spec": [
      {
        "ingredientId": "rum-overproof",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "passion-fruit-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "falernum",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "blend",
    "glass": "tiki-mug",
    "ice": "crushed",
    "garnish": "orange-twist",
    "description": "Donn's mesmerizing blend of 151 proof rum and tropical fruits.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.4,
      "bitter": 0.1,
      "boozy": 0.8,
      "botanical": 0.1,
      "citrus": 0.4,
      "fruity": 0.5,
      "herbal": 0.2,
      "spicy": 0.3,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "tiki",
      "rum",
      "strong",
      "spicy"
    ]
  },
  {
    "id": "pearl-diver",
    "name": "Pearl Diver",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1937,
      "creator": "Donn Beach"
    },
    "spec": [
      {
        "ingredientId": "rum-gold",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-demerara",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "butter-batter",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "cinnamon-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "pimento-dram",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "technique": "blend",
    "glass": "cocktail",
    "ice": "crushed",
    "garnish": "flower-edible",
    "description": "Famous for its Gardenia Mix (butter, honey, spices). Silky, savory, and complex.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.2,
      "herbal": 0,
      "spicy": 0.4,
      "smoky": 0.1,
      "creamy": 0.4,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "tiki",
      "rum",
      "complex",
      "savory",
      "gardenia-mix"
    ]
  },
  {
    "id": "missionarys-downfall",
    "name": "Missionary's Downfall",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1937,
      "creator": "Donn Beach"
    },
    "spec": [
      {
        "ingredientId": "rum-white",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "brandy-peach",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "mint-fresh",
        "amount": 12,
        "unit": "leaf"
      }
    ],
    "technique": "blend",
    "glass": "coupe",
    "ice": "crushed",
    "garnish": "mint-fresh",
    "description": "A green smoothie that gets you drunk. Cooling, minty, and light.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.5,
      "herbal": 0.8,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "tiki",
      "rum",
      "mint",
      "blended",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "port-light",
    "name": "Port Light",
    "template": "sour",
    "category": "tiki",
    "origin": {
      "year": 1960,
      "place": "Ohio, USA",
      "creator": "Sandro Conti"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "passion-fruit-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "grenadine",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "crushed",
    "garnish": "cherry-maraschino",
    "description": "A rare whiskey Tiki drink. A Whiskey Sour dressed in a Hawaiian shirt.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.4,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "tiki",
      "whiskey",
      "sour",
      "fruity"
    ]
  },
  {
    "id": "halekulani",
    "name": "Halekulani",
    "template": "sour",
    "category": "tiki",
    "origin": {
      "year": 1930,
      "place": "Hawaii, USA"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "grenadine",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "pineapple-wedge",
    "description": "Named after the famous hotel. Bourbon softened by a trio of fruits.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.5,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "tiki",
      "whiskey",
      "fruity"
    ]
  },
  {
    "id": "boo-loo",
    "name": "Boo Loo",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1960
    },
    "spec": [
      {
        "ingredientId": "rum-aged",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "hurricane",
    "ice": "crushed",
    "garnish": "pineapple-wedge",
    "description": "Often served in a hollowed-out pineapple. Rich, honeyed, and voluminous.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.8,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "tiki",
      "rum",
      "fruity",
      "party"
    ]
  },
  {
    "id": "dr-funk",
    "name": "Dr. Funk",
    "template": "tiki",
    "category": "tiki",
    "origin": {
      "year": 1880,
      "place": "Samoa",
      "creator": "Dr. Bernard Funk"
    },
    "spec": [
      {
        "ingredientId": "rum-dark",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "grenadine",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "crushed",
    "garnish": "lime-wheel",
    "description": "Originally a medicinal tonic. A heavy dose of absinthe makes it distinctly herbal.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.6,
      "bitter": 0.2,
      "boozy": 0.5,
      "botanical": 0.2,
      "citrus": 0.5,
      "fruity": 0.1,
      "herbal": 0.6,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "tiki",
      "rum",
      "herbal",
      "absinthe"
    ]
  },
  {
    "id": "humuhumunukunukuapuaa",
    "name": "Humuhumunukunukuapua'a",
    "template": "sour",
    "category": "tiki",
    "origin": {
      "year": 1998,
      "place": "Hawaii, USA",
      "creator": "Marcovaldo Dionysos"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "orgeat",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "peychauds-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "crushed",
    "garnish": "pineapple-leaf",
    "description": "Named after the state fish of Hawaii. A gin-based tropical sour with almond notes.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0.4,
      "citrus": 0.5,
      "fruity": 0.5,
      "herbal": 0.1,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0.1,
      "nutty": 0.4,
      "floral": 0.2
    },
    "tags": [
      "tiki",
      "gin",
      "modern",
      "nutty",
      "tropical"
    ]
  },
  {
    "id": "latitude-29",
    "name": "Latitude 29",
    "template": "tiki",
    "category": "modern",
    "origin": {
      "year": 2000,
      "creator": "Jeff \"Beachbum\" Berry"
    },
    "spec": [
      {
        "ingredientId": "rum-demerara",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "passion-fruit-puree",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "vanilla-syrup",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "crushed",
    "garnish": "orange-twist",
    "description": "The signature drink of the modern Tiki revival. Vanilla and passion fruit elevate the dark rum.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.5,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "modern",
      "tiki",
      "rum",
      "fruity"
    ]
  },
  {
    "id": "batida-de-maracuja",
    "name": "Batida de Maracujá",
    "template": "sour",
    "category": "classic",
    "origin": {
      "place": "Brazil"
    },
    "spec": [
      {
        "ingredientId": "cachaça",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "passion-fruit-puree",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "condensed-milk",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "blend",
    "glass": "rocks",
    "ice": "crushed",
    "garnish": "passion-fruit",
    "description": "Tangy passion fruit meets creamy sweetness and cane spirit. A Brazilian staple.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.9,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.7,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "cachaça",
      "brazilian",
      "creamy",
      "fruity"
    ]
  },
  {
    "id": "rabo-de-galo",
    "name": "Rabo de Galo",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "year": 1950,
      "place": "São Paulo, Brazil"
    },
    "spec": [
      {
        "ingredientId": "cachaça",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "cynar",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "rocks",
    "ice": "large-cube",
    "garnish": "orange-peel",
    "description": "Literally 'Cocktail' (Rooster's Tail). The Brazilian Negroni/Manhattan hybrid.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.4,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0.5,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "cachaça",
      "brazilian",
      "bitter",
      "iba-new-era"
    ]
  },
  {
    "id": "leite-de-onca",
    "name": "Leite de Onça",
    "template": "flip",
    "category": "classic",
    "origin": {
      "place": "Brazil"
    },
    "spec": [
      {
        "ingredientId": "cachaça",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "creme-de-cacao-white",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "milk",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "condensed-milk",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "blend",
    "glass": "highball",
    "ice": "crushed",
    "garnish": "cinnamon-powder",
    "description": "'Jaguar Milk'. A sweet, potent, creamy punch often served at June Festivals.",
    "flavorProfile": {
      "sweet": 0.8,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0.9,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "cachaça",
      "brazilian",
      "creamy",
      "party",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "cantarito",
    "name": "Cantarito",
    "template": "highball",
    "category": "regional",
    "origin": {
      "place": "Jalisco, Mexico"
    },
    "spec": [
      {
        "ingredientId": "tequila-reposado",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-soda",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "clay-pot",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "The Paloma's rustic cousin. Served in a clay pot (cantarito) to keep it cold.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.5,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.8,
      "fruity": 0.2,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "regional",
      "mexican",
      "tequila",
      "highball",
      "citrus",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "vampiro",
    "name": "Vampiro",
    "template": "highball",
    "category": "regional",
    "origin": {
      "place": "Mexico"
    },
    "spec": [
      {
        "ingredientId": "tequila-blanco",
        "amount": 50,
        "unit": "ml"
      },
      {
        "ingredientId": "sangrita",
        "amount": 70,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 10,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-soda",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "Tequila and Sangrita topped with soda. Savory, spicy, and red.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0.4,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.1,
      "herbal": 0.2,
      "spicy": 0.6,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "regional",
      "mexican",
      "tequila",
      "savory",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "batanga",
    "name": "Batanga",
    "template": "highball",
    "category": "regional",
    "origin": {
      "year": 1961,
      "place": "Tequila, Mexico",
      "creator": "Don Javier Delgado Corona"
    },
    "spec": [
      {
        "ingredientId": "tequila-blanco",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "cola",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "salt-rim",
    "description": "A Cuba Libre made with Tequila. Traditionally stirred with a knife.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "regional",
      "mexican",
      "tequila",
      "highball",
      "party",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "mexican-firing-squad",
    "name": "Mexican Firing Squad",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1937,
      "place": "Mexico City, Mexico"
    },
    "spec": [
      {
        "ingredientId": "tequila-blanco",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "grenadine",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "A rosy Margarita variant. Grenadine and bitters add depth and spice.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.6,
      "fruity": 0.4,
      "herbal": 0.1,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "mexican",
      "tequila",
      "sour"
    ]
  },
  {
    "id": "la-paloma-italiana",
    "name": "La Paloma Italiana",
    "template": "highball",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "tequila-reposado",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "campari",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "grapefruit-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "grapefruit-peel",
    "description": "A bitter, Italian-influenced take on the Paloma.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.4,
      "bitter": 0.3,
      "boozy": 0.3,
      "botanical": 0.1,
      "citrus": 0.6,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "mexican",
      "tequila",
      "bitter",
      "highball"
    ]
  },
  {
    "id": "el-presidente",
    "name": "El Presidente",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1910,
      "place": "Havana, Cuba"
    },
    "spec": [
      {
        "ingredientId": "rum-white",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "curacao-orange",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "grenadine",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "The Cuban Manhattan. Elegant, complex, and vermouth-driven.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.6,
      "botanical": 0.2,
      "citrus": 0.2,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "cuban",
      "rum",
      "stirred"
    ]
  },
  {
    "id": "mary-pickford",
    "name": "Mary Pickford",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1920,
      "place": "Havana, Cuba",
      "creator": "Fred Kaufmann"
    },
    "spec": [
      {
        "ingredientId": "rum-white",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "grenadine",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "Created for the silent film star. Sweet, fruity, and deceptively strong.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.8,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "cuban",
      "rum",
      "fruity",
      "iba-unforgettable"
    ]
  },
  {
    "id": "mulata",
    "name": "Mulata",
    "template": "sour",
    "category": "classic",
    "origin": {
      "place": "Havana, Cuba"
    },
    "spec": [
      {
        "ingredientId": "rum-aged",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "creme-de-cacao-dark",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "blend",
    "glass": "coupe",
    "ice": "crushed",
    "garnish": "lime-wheel",
    "description": "A frozen Daiquiri riff with dark cacao. Smoky, sweet, and tart.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0.2,
      "floral": 0
    },
    "tags": [
      "classic",
      "cuban",
      "rum",
      "chocolate"
    ]
  },
  {
    "id": "chilcano",
    "name": "Chilcano",
    "template": "highball",
    "category": "classic",
    "origin": {
      "place": "Peru"
    },
    "spec": [
      {
        "ingredientId": "pisco",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "ginger-ale",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "Peru's favorite highball. More popular locally than the Pisco Sour.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.3,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.2,
      "herbal": 0.1,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "peruvian",
      "pisco",
      "highball"
    ]
  },
  {
    "id": "pisco-punch",
    "name": "Pisco Punch",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1853,
      "place": "San Francisco, USA",
      "creator": "Duncan Nicol"
    },
    "spec": [
      {
        "ingredientId": "pisco",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "pineapple-wedge",
    "description": "A legendary 19th-century punch. Fruity, potent, and smooth.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.6,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "classic",
      "peruvian",
      "pisco",
      "punch"
    ]
  },
  {
    "id": "capitan",
    "name": "Capitán",
    "template": "manhattan",
    "category": "classic",
    "origin": {
      "place": "Peru"
    },
    "spec": [
      {
        "ingredientId": "pisco",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "The Peruvian Manhattan. Pisco's floral notes pair elegantly with vermouth.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.3,
      "herbal": 0.3,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.5
    },
    "tags": [
      "classic",
      "peruvian",
      "pisco",
      "manhattan"
    ]
  },
  {
    "id": "garibaldi",
    "name": "Garibaldi",
    "template": "highball",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "campari",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "orange-wedge",
    "description": "Campari and fluffy orange juice. Named after the unifier of Italy.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.3,
      "bitter": 0.4,
      "boozy": 0.2,
      "botanical": 0.2,
      "citrus": 0.8,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.2,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "italian",
      "aperitivo",
      "low-abv"
    ]
  },
  {
    "id": "kir",
    "name": "Kir",
    "template": "spritz",
    "category": "classic",
    "origin": {
      "place": "Burgundy, France"
    },
    "spec": [
      {
        "ingredientId": "creme-de-cassis",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "white-wine-dry",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "wine-glass",
    "ice": "none",
    "garnish": "none",
    "description": "The original aperitif. Aligoté wine sweetened with blackcurrant liqueur.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.6,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "french",
      "wine",
      "low-abv",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "between-the-sheets",
    "name": "Between the Sheets",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1930,
      "place": "Paris, France"
    },
    "spec": [
      {
        "ingredientId": "rum-white",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "cognac",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A provocative riff on the Sidecar with added rum.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.6,
      "bitter": 0,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.7,
      "fruity": 0.3,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "french",
      "brandy",
      "rum",
      "sour",
      "iba-unforgettable"
    ]
  },
  {
    "id": "pimms-cup",
    "name": "Pimm's Cup",
    "template": "highball",
    "category": "classic",
    "origin": {
      "year": 1823,
      "place": "London, UK"
    },
    "spec": [
      {
        "ingredientId": "liqueur-pimms",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-lime-soda",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "cucumber",
    "description": "The taste of Wimbledon. Herbal liqueur, lemonade, and a salad of garnish.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.2,
      "bitter": 0.2,
      "boozy": 0.2,
      "botanical": 0.4,
      "citrus": 0.3,
      "fruity": 0.3,
      "herbal": 0.5,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "british",
      "highball",
      "summer",
      "low-abv",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "bramble",
    "name": "Bramble",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 1984,
      "place": "London, UK",
      "creator": "Dick Bradsell"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "creme-de-mure",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "rocks",
    "ice": "crushed",
    "garnish": "blackberry",
    "description": "A British modern classic. Gin sour laced with blackberry liqueur.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0.4,
      "citrus": 0.5,
      "fruity": 0.6,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "gin",
      "british",
      "fruity",
      "iba-contemporary",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "bucks-fizz",
    "name": "Buck's Fizz",
    "template": "spritz",
    "category": "classic",
    "origin": {
      "year": 1921,
      "place": "London, UK"
    },
    "spec": [
      {
        "ingredientId": "orange-juice",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "champagne",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "flute",
    "ice": "none",
    "garnish": "orange-twist",
    "description": "The British precursor to the Mimosa. More wine, less juice.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.3,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "british",
      "brunch",
      "sparkling"
    ]
  },
  {
    "id": "japanese-slipper",
    "name": "Japanese Slipper",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 1984,
      "place": "Melbourne, Australia",
      "creator": "Jean-Paul Bourguignon"
    },
    "spec": [
      {
        "ingredientId": "midori",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "cointreau",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "Neon green and sweet-tart. A disco-era survivor.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.6,
      "fruity": 0.8,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "liqueur",
      "fruity",
      "disco-era"
    ]
  },
  {
    "id": "tokyo-tea",
    "name": "Tokyo Tea",
    "template": "highball",
    "category": "party",
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "vodka",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-white",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "tequila-blanco",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "midori",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-lime-soda",
        "amount": 60,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-wedge",
    "description": "A Long Island Iced Tea variant. Melon liqueur turns it green and fruity.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.5,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "party",
      "strong",
      "highball",
      "long-island-variant"
    ]
  },
  {
    "id": "sakura-martini",
    "name": "Sakura Martini",
    "template": "martini",
    "category": "modern",
    "origin": {
      "place": "Japan"
    },
    "spec": [
      {
        "ingredientId": "sake",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 5,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "flower-edible",
    "description": "Inspired by cherry blossoms. Delicate, floral, and smooth.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0.4,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0.8
    },
    "tags": [
      "modern",
      "japanese",
      "martini",
      "floral",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "rebujito",
    "name": "Rebujito",
    "template": "highball",
    "category": "regional",
    "origin": {
      "place": "Andalusia, Spain"
    },
    "spec": [
      {
        "ingredientId": "sherry-fino",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-lime-soda",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "mint-fresh",
        "amount": 4,
        "unit": "leaf"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "mint-sprig",
    "description": "The drink of the Feria de Abril. Dry sherry and soda make a perfect refresher.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.1,
      "herbal": 0.2,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.3,
      "floral": 0
    },
    "tags": [
      "regional",
      "spanish",
      "sherry",
      "highball",
      "summer"
    ]
  },
  {
    "id": "tinto-de-verano",
    "name": "Tinto de Verano",
    "template": "highball",
    "category": "regional",
    "origin": {
      "place": "Spain"
    },
    "spec": [
      {
        "ingredientId": "red-wine-dry",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-lime-soda",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-slice",
    "description": "'Summer Red Wine'. Simpler and more popular in Spain than Sangria.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.2,
      "bitter": 0.1,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.5,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "regional",
      "spanish",
      "wine",
      "summer",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "sangria",
    "name": "Sangria",
    "template": "highball",
    "category": "classic",
    "origin": {
      "place": "Spain"
    },
    "spec": [
      {
        "ingredientId": "red-wine-dry",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "brandy",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "fruit-mixed",
        "amount": 30,
        "unit": "gram"
      }
    ],
    "technique": "build",
    "glass": "wine-glass",
    "ice": "cubed",
    "garnish": "orange-slice",
    "description": "The world-famous Spanish wine punch. Fruity, wine-forward, and communal.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.2,
      "bitter": 0.1,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.8,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "spanish",
      "wine",
      "party",
      "fruity",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "agua-de-valencia",
    "name": "Agua de Valencia",
    "template": "highball",
    "category": "regional",
    "origin": {
      "year": 1959,
      "place": "Valencia, Spain"
    },
    "spec": [
      {
        "ingredientId": "sparkling-wine",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "vodka",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "gin-london-dry",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "orange-slice",
    "description": "A potent mix of Cava, orange juice, and spirits. Deceptively easy to drink.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0.2,
      "citrus": 0.7,
      "fruity": 0.4,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "regional",
      "spanish",
      "sparkling",
      "party",
      "strong"
    ]
  },
  {
    "id": "kalimotxo",
    "name": "Kalimotxo",
    "template": "highball",
    "category": "regional",
    "origin": {
      "place": "Basque Country, Spain"
    },
    "spec": [
      {
        "ingredientId": "red-wine-dry",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "cola",
        "amount": 90,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-slice",
    "description": "Red wine and cola. A Basque icon that tastes better than it sounds.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.2,
      "bitter": 0.1,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.4,
      "herbal": 0,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "regional",
      "spanish",
      "wine",
      "party"
    ]
  },
  {
    "id": "alexander",
    "name": "Alexander",
    "template": "flip",
    "category": "classic",
    "origin": {
      "year": 1915,
      "place": "New York, USA",
      "creator": "Troy Alexander"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "creme-de-cacao-white",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "heavy-cream",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "nutmeg",
    "description": "The original Alexander. Gin provides a botanical cut to the rich cream that brandy lacks.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0.4,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.9,
      "nutty": 0.2,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "gin",
      "creamy",
      "dessert",
      "iba-unforgettable"
    ]
  },
  {
    "id": "angel-face",
    "name": "Angel Face",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1930,
      "place": "London, UK",
      "creator": "Harry Craddock"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "calvados",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "liqueur-apricot",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "none",
    "description": "A potent equal-parts prohibition classic. Fruity, dry, and balanced.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.8,
      "botanical": 0.4,
      "citrus": 0,
      "fruity": 0.7,
      "herbal": 0,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "brandy",
      "strong",
      "equal-parts",
      "iba-unforgettable"
    ]
  },
  {
    "id": "bacardi-cocktail",
    "name": "Bacardi",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1917,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "rum-white",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "grenadine",
        "amount": 10,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "none",
    "description": "Essentially a Daiquiri with grenadine. Legally must be made with Bacardi rum.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.6,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.6,
      "fruity": 0.3,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "rum",
      "sour",
      "iba-unforgettable"
    ]
  },
  {
    "id": "casino",
    "name": "Casino",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1916,
      "place": "New York, USA",
      "creator": "Hugo Ensslin"
    },
    "spec": [
      {
        "ingredientId": "gin-old-tom",
        "amount": 40,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 10,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 10,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "cherry-maraschino",
    "description": "An Aviation without the violet, or a gin sour with maraschino backing. Tart and dry.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.6,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0.6,
      "citrus": 0.4,
      "fruity": 0.1,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "iba-unforgettable"
    ]
  },
  {
    "id": "hanky-panky",
    "name": "Hanky Panky",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1925,
      "place": "London, UK",
      "creator": "Ada Coleman"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "sweet-vermouth",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "fernet-branca",
        "amount": 7.5,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "orange-peel",
    "description": "A sweet martini with a magical kick of Fernet. The Savoy Hotel's legendary creation.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.3,
      "boozy": 0.6,
      "botanical": 0.5,
      "citrus": 0,
      "fruity": 0.1,
      "herbal": 0.7,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "gin",
      "martini",
      "herbal",
      "iba-unforgettable"
    ]
  },
  {
    "id": "monkey-gland",
    "name": "Monkey Gland",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1920,
      "place": "Paris, France",
      "creator": "Harry MacElhone"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 1,
        "unit": "dash"
      },
      {
        "ingredientId": "grenadine",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "none",
    "description": "Named after a questionable medical procedure. Gin and orange juice with an absinthe nose.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.2,
      "bitter": 0.1,
      "boozy": 0.4,
      "botanical": 0.4,
      "citrus": 0.6,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "fruity",
      "iba-unforgettable"
    ]
  },
  {
    "id": "paradise",
    "name": "Paradise",
    "template": "sour",
    "category": "classic",
    "origin": {
      "year": 1930,
      "place": "London, UK",
      "creator": "Harry Craddock"
    },
    "spec": [
      {
        "ingredientId": "gin-london-dry",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "liqueur-apricot",
        "amount": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "none",
    "description": "A fruity, slightly sweet gin cocktail. A predecessor to the martini-style fruit drinks.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0.4,
      "citrus": 0.4,
      "fruity": 0.6,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "gin",
      "sour",
      "fruity",
      "iba-unforgettable"
    ]
  },
  {
    "id": "planters-punch",
    "name": "Planter's Punch",
    "template": "tiki",
    "category": "classic",
    "origin": {
      "year": 1879,
      "place": "Jamaica"
    },
    "spec": [
      {
        "ingredientId": "rum-dark",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 35,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 35,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "grenadine",
        "amount": 10,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 10,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 3,
        "unit": "dash"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "pineapple-wedge",
    "description": "One of sour, two of sweet, three of strong, four of weak. The IBA version is a bit fancier.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.3,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.6,
      "herbal": 0,
      "spicy": 0.2,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "rum",
      "tiki",
      "punch",
      "iba-unforgettable"
    ]
  },
  {
    "id": "rusty-nail",
    "name": "Rusty Nail",
    "template": "old-fashioned",
    "category": "classic",
    "origin": {
      "year": 1937,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "scotch-blended",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "drambuie",
        "amount": 25,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "lemon-peel",
    "description": "Scotch and Drambuie. A sweet, herbal slow-sipper.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0,
      "herbal": 0.4,
      "spicy": 0.3,
      "smoky": 0.2,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "whiskey",
      "old-fashioned",
      "herbal",
      "iba-unforgettable"
    ]
  },
  {
    "id": "stinger",
    "name": "Stinger",
    "template": "old-fashioned",
    "category": "classic",
    "origin": {
      "year": 1890,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "cognac",
        "amount": 50,
        "unit": "ml"
      },
      {
        "ingredientId": "creme-de-menthe-white",
        "amount": 20,
        "unit": "ml"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "mint-fresh",
    "description": "The society drink of the Gilded Age. Brandy and mint, served cold.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.3,
      "herbal": 0.6,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "classic",
      "brandy",
      "digestif",
      "mint",
      "iba-unforgettable"
    ]
  },
  {
    "id": "golden-dream",
    "name": "Golden Dream",
    "template": "flip",
    "category": "classic",
    "origin": {
      "year": 1960,
      "place": "Florida, USA"
    },
    "spec": [
      {
        "ingredientId": "galliano",
        "amount": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "triple-sec",
        "amount": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "heavy-cream",
        "amount": 10,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "none",
    "description": "A creamy, orange-vanilla dream. Like a melted creamsicle with an herbal backbone.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0.1,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0.5,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "creamy",
      "dessert",
      "iba-contemporary"
    ]
  },
  {
    "id": "sex-on-the-beach",
    "name": "Sex on the Beach",
    "template": "highball",
    "category": "party",
    "origin": {
      "year": 1987,
      "place": "Florida, USA"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 40,
        "unit": "ml"
      },
      {
        "ingredientId": "peach-schnapps",
        "amount": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-juice",
        "amount": 40,
        "unit": "ml"
      },
      {
        "ingredientId": "cranberry-juice",
        "amount": 40,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "orange-slice",
    "description": "The quintessential 80s fruity highball. Sweet, easy, and undeniably popular.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.2,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.8,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "party",
      "vodka",
      "fruity",
      "iba-contemporary"
    ]
  },
  {
    "id": "long-island-iced-tea",
    "name": "Long Island Iced Tea",
    "template": "highball",
    "category": "party",
    "origin": {
      "year": 1972,
      "place": "New York, USA",
      "creator": "Robert \"Rosebud\" Butt"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-white",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "gin-london-dry",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "tequila-blanco",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "triple-sec",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 25,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "cola",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "lemon-wedge",
    "description": "Five spirits that somehow taste like tea. The most efficient delivery system for alcohol.",
    "flavorProfile": {
      "sweet": 0.6,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.7,
      "botanical": 0.1,
      "citrus": 0.3,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "party",
      "strong",
      "highball",
      "iba-contemporary"
    ]
  },
  {
    "id": "canchanchara",
    "name": "Canchánchara",
    "template": "sour",
    "category": "classic",
    "origin": {
      "place": "Trinidad, Cuba"
    },
    "spec": [
      {
        "ingredientId": "rum-white",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "clay-pot",
    "ice": "cubed",
    "garnish": "lime-wedge",
    "description": "One of the oldest Cuban cocktails. Rum, honey, and lime, traditionally served in a clay pot.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "rum",
      "cuban",
      "sour",
      "iba-new-era"
    ]
  },
  {
    "id": "fernandito",
    "name": "Fernandito",
    "template": "highball",
    "category": "regional",
    "origin": {
      "place": "Argentina"
    },
    "spec": [
      {
        "ingredientId": "fernet-branca",
        "amount": 50,
        "unit": "ml"
      },
      {
        "ingredientId": "cola",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "none",
    "description": "The national drink of Argentina. The herbal bitterness of Fernet cuts perfectly through the sweet cola.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.1,
      "bitter": 0.4,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0,
      "herbal": 0.7,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "regional",
      "amaro",
      "highball",
      "argentinian",
      "iba-new-era"
    ]
  },
  {
    "id": "illegal",
    "name": "Illegal",
    "template": "sour",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "mezcal",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-aged",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "falernum",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 5,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "clay-pot",
    "ice": "cubed",
    "garnish": "none",
    "description": "A complex, smoky, and spiced sour that bridges Mexico and the Caribbean.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0.1,
      "spicy": 0.3,
      "smoky": 0.4,
      "creamy": 0.2,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "modern",
      "mezcal",
      "rum",
      "sour",
      "iba-new-era"
    ]
  },
  {
    "id": "spicy-fifty",
    "name": "Spicy Fifty",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2005,
      "place": "London, UK",
      "creator": "Salvatore Calabrese"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 50,
        "unit": "ml"
      },
      {
        "ingredientId": "elderflower-liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 10,
        "unit": "ml"
      },
      {
        "ingredientId": "chili-pepper",
        "amount": 2,
        "unit": "slice"
      }
    ],
    "technique": "shake",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "chili-pepper",
    "description": "Sweet, sour, and floral with a lingering heat.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0,
      "herbal": 0,
      "spicy": 0.6,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.5
    },
    "tags": [
      "modern",
      "vodka",
      "spicy",
      "floral",
      "iba-new-era",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "ve-n-to",
    "name": "Ve.N.To",
    "template": "sour",
    "category": "modern",
    "spec": [
      {
        "ingredientId": "grappa",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "honey-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "chamomile-liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "egg-white",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "lemon-peel",
    "description": "A rare Grappa cocktail. Herbal, floral, and smooth.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.2,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.3,
      "nutty": 0,
      "floral": 0.6
    },
    "tags": [
      "modern",
      "grappa",
      "sour",
      "italian",
      "iba-new-era",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "yellow-bird",
    "name": "Yellow Bird",
    "template": "sour",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "rum-white",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "galliano",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "triple-sec",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "cocktail",
    "ice": "none",
    "garnish": "lime-wheel",
    "description": "A Caribbean classic. Rum and citrus dominated by the vanilla-anise notes of Galliano.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.5,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0,
      "herbal": 0.2,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "rum",
      "sour",
      "iba-new-era"
    ]
  },
  {
    "id": "division-bell",
    "name": "Division Bell",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2009,
      "place": "New York, USA",
      "creator": "Phil Ward"
    },
    "spec": [
      {
        "ingredientId": "mezcal",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "aperol",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "grapefruit-peel",
    "description": "A Last Word riff with Mezcal and Aperol. Smoky, bitter, and citrusy.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.5,
      "bitter": 0.2,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.1,
      "herbal": 0.1,
      "spicy": 0,
      "smoky": 0.5,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "modern",
      "mezcal",
      "sour",
      "smoky",
      "last-word-riff"
    ]
  },
  {
    "id": "black-prince",
    "name": "Black Prince",
    "template": "manhattan",
    "category": "modern",
    "origin": {
      "year": 2009,
      "creator": "Phil Ward"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "amaro-averna",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "punt-e-mes",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "A split-amaro Manhattan riff. Dark, brooding, and bittersweet.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0,
      "bitter": 0.5,
      "boozy": 0.6,
      "botanical": 0,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.4,
      "spicy": 0.2,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "whiskey",
      "manhattan",
      "amaro",
      "bittersweet"
    ]
  },
  {
    "id": "amelia",
    "name": "Amelia",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2005,
      "place": "New York, USA",
      "creator": "Employees Only"
    },
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "st-germain",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "blackberry-puree",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "mint-fresh",
    "description": "Vodka, elderflower, and blackberry. A crowd-pleasing modern classic.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.7,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.5
    },
    "tags": [
      "modern",
      "vodka",
      "sour",
      "fruity",
      "floral",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "billionaire",
    "name": "Billionaire Cocktail",
    "template": "sour",
    "category": "modern",
    "origin": {
      "year": 2005,
      "place": "New York, USA",
      "creator": "Dushan Zaric"
    },
    "spec": [
      {
        "ingredientId": "bourbon",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "absinthe",
        "amount": 2,
        "unit": "dash"
      },
      {
        "ingredientId": "grenadine",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "shake",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-wheel",
    "description": "High-proof bourbon and homemade grenadine make this rich and potent.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.5,
      "bitter": 0.1,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.5,
      "fruity": 0.4,
      "herbal": 0.2,
      "spicy": 0.2,
      "smoky": 0.1,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "modern",
      "whiskey",
      "sour",
      "strong"
    ]
  },
  {
    "id": "ginger-smash",
    "name": "Ginger Smash",
    "template": "julep",
    "category": "modern",
    "origin": {
      "year": 2005,
      "place": "New York, USA",
      "creator": "Jason Kosmas"
    },
    "spec": [
      {
        "ingredientId": "rum-gold",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "ginger-root",
        "amount": 3,
        "unit": "slice"
      },
      {
        "ingredientId": "fruit-mixed",
        "amount": 3,
        "unit": "chunk"
      }
    ],
    "technique": "shake",
    "glass": "rocks",
    "ice": "cubed",
    "garnish": "lime-wheel",
    "description": "Fresh ginger and fruit muddled with rum. Spicy, fruity, and refreshing.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.5,
      "herbal": 0,
      "spicy": 0.6,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.1,
      "floral": 0
    },
    "tags": [
      "modern",
      "rum",
      "sour",
      "spicy",
      "fruity",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "mezcal-mule",
    "name": "Mezcal Mule",
    "template": "highball",
    "category": "modern",
    "origin": {
      "year": 2009,
      "place": "New York, USA",
      "creator": "Jim Meehan"
    },
    "spec": [
      {
        "ingredientId": "mezcal",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "lime-juice",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "ginger-beer",
        "amount": 90,
        "unit": "ml"
      },
      {
        "ingredientId": "passion-fruit-puree",
        "amount": 22.5,
        "unit": "ml"
      },
      {
        "ingredientId": "cucumber",
        "amount": 3,
        "unit": "slice"
      }
    ],
    "technique": "shake",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "candied-ginger",
    "description": "The PDT version adds passion fruit and cucumber to the smoky mule format.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.4,
      "bitter": 0,
      "boozy": 0.3,
      "botanical": 0,
      "citrus": 0.4,
      "fruity": 0.5,
      "herbal": 0.1,
      "spicy": 0.4,
      "smoky": 0.5,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "modern",
      "mezcal",
      "highball",
      "spicy",
      "smoky",
      "pdt-classic",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "bicicletta",
    "name": "Bicicletta",
    "template": "spritz",
    "category": "classic",
    "origin": {
      "place": "Italy"
    },
    "spec": [
      {
        "ingredientId": "campari",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "white-wine-dry",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "soda-water",
        "amount": 30,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "wine-glass",
    "ice": "cubed",
    "garnish": "lemon-twist",
    "description": "Named after the wobbly bike ride home. Similar to a Spritz but with still wine.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0.2,
      "bitter": 0.5,
      "boozy": 0.3,
      "botanical": 0.2,
      "citrus": 0.2,
      "fruity": 0.2,
      "herbal": 0.4,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "italian",
      "low-abv",
      "bitter",
      "aperitivo"
    ]
  },
  {
    "id": "vermouth-and-tonic",
    "name": "Vermouth & Tonic",
    "template": "highball",
    "category": "classic",
    "spec": [
      {
        "ingredientId": "sweet-vermouth",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "tonic-water",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "orange-slice",
    "description": "The quintessential low-ABV highball. Works with sweet, dry, or blanc vermouth.",
    "flavorProfile": {
      "sweet": 0.4,
      "sour": 0.1,
      "bitter": 0.3,
      "boozy": 0.1,
      "botanical": 0.4,
      "citrus": 0.2,
      "fruity": 0.2,
      "herbal": 0.5,
      "spicy": 0.1,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.2
    },
    "tags": [
      "classic",
      "low-abv",
      "vermouth",
      "highball"
    ]
  },
  {
    "id": "coronation",
    "name": "Coronation",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1902
    },
    "spec": [
      {
        "ingredientId": "sherry-fino",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "dry-vermouth",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "maraschino-liqueur",
        "amount": 7.5,
        "unit": "ml"
      },
      {
        "ingredientId": "orange-bitters",
        "amount": 2,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-twist",
    "description": "A dry, nutty, and elegant stirred cocktail from the turn of the century.",
    "flavorProfile": {
      "sweet": 0.2,
      "sour": 0,
      "bitter": 0.1,
      "boozy": 0.3,
      "botanical": 0.3,
      "citrus": 0.1,
      "fruity": 0.1,
      "herbal": 0.2,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.4,
      "floral": 0.1
    },
    "tags": [
      "classic",
      "low-abv",
      "sherry",
      "dry"
    ]
  },
  {
    "id": "dunlop",
    "name": "Dunlop",
    "template": "martini",
    "category": "classic",
    "origin": {
      "year": 1900
    },
    "spec": [
      {
        "ingredientId": "sherry-oloroso",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-aged",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "angostura-bitters",
        "amount": 1,
        "unit": "dash"
      }
    ],
    "technique": "stir",
    "glass": "coupe",
    "ice": "none",
    "garnish": "lemon-peel",
    "description": "Sherry fortified with rum. Rich, nutty, and stiff.",
    "flavorProfile": {
      "sweet": 0.3,
      "sour": 0,
      "bitter": 0.2,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0,
      "fruity": 0.2,
      "herbal": 0.1,
      "spicy": 0.2,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0.6,
      "floral": 0
    },
    "tags": [
      "classic",
      "sherry",
      "rum",
      "stirred"
    ]
  },
  {
    "id": "adios-motherfucker",
    "name": "AMF (Adios Motherfucker)",
    "template": "highball",
    "category": "party",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-white",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "tequila-blanco",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "gin-london-dry",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "curacao-blue",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 25,
        "unit": "ml"
      },
      {
        "ingredientId": "simple-syrup",
        "amount": 25,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-lime-soda",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "cherry-maraschino",
    "description": "A blue Long Island Iced Tea. Neon, strong, and notorious.",
    "flavorProfile": {
      "sweet": 0.7,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.8,
      "botanical": 0.1,
      "citrus": 0.4,
      "fruity": 0.4,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "party",
      "strong",
      "highball",
      "blue"
    ]
  },
  {
    "id": "trash-can",
    "name": "Trash Can",
    "template": "highball",
    "category": "party",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "gin-london-dry",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-white",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "curacao-blue",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "triple-sec",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "peach-schnapps",
        "amount": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "energy-drink",
        "amount": 240,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "highball",
    "ice": "cubed",
    "garnish": "none",
    "description": "Specifically designed to turn the drinker's tongue blue and erase their memory. Contains Red Bull.",
    "flavorProfile": {
      "sweet": 0.8,
      "sour": 0.1,
      "bitter": 0.1,
      "boozy": 0.7,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.5,
      "herbal": 0.3,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "party",
      "strong",
      "highball",
      "high-energy"
    ]
  },
  {
    "id": "fishbowl",
    "name": "Fishbowl",
    "template": "highball",
    "category": "party",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "rum-coconut",
        "amount": 60,
        "unit": "ml"
      },
      {
        "ingredientId": "curacao-blue",
        "amount": 45,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-lime-soda",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "pineapple-juice",
        "amount": 120,
        "unit": "ml"
      }
    ],
    "technique": "build",
    "glass": "bowl",
    "ice": "cubed",
    "garnish": "candy-fish",
    "description": "A communal party drink served in a bowl. Sweet, tropical, and blue.",
    "flavorProfile": {
      "sweet": 0.9,
      "sour": 0.1,
      "bitter": 0,
      "boozy": 0.4,
      "botanical": 0,
      "citrus": 0.3,
      "fruity": 0.8,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0.2,
      "nutty": 0.3,
      "floral": 0
    },
    "tags": [
      "party",
      "punch",
      "blue",
      "tropical",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "jungle-juice",
    "name": "Jungle Juice",
    "template": "highball",
    "category": "party",
    "spec": [
      {
        "ingredientId": "vodka",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "fruit-punch",
        "amount": 240,
        "unit": "ml"
      },
      {
        "ingredientId": "fruit-mixed",
        "amount": 100,
        "unit": "gram"
      }
    ],
    "technique": "build",
    "glass": "bowl",
    "ice": "large-cube",
    "garnish": "fruit-mixed",
    "description": "The improvised punch of house parties everywhere. Quantity over quality.",
    "flavorProfile": {
      "sweet": 0.9,
      "sour": 0.1,
      "bitter": 0,
      "boozy": 0.5,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 1,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0
    },
    "tags": [
      "party",
      "punch",
      "fruity",
      "unlisted-ingredient"
    ]
  },
  {
    "id": "frose",
    "name": "Frosé",
    "template": "frozen",
    "category": "modern",
    "origin": {
      "year": 2016,
      "place": "New York, USA"
    },
    "spec": [
      {
        "ingredientId": "rose-wine",
        "amount": 120,
        "unit": "ml"
      },
      {
        "ingredientId": "vodka",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "strawberry-syrup",
        "amount": 30,
        "unit": "ml"
      },
      {
        "ingredientId": "lemon-juice",
        "amount": 15,
        "unit": "ml"
      }
    ],
    "technique": "blend",
    "glass": "wine-glass",
    "ice": "crushed",
    "garnish": "strawberry-fresh",
    "description": "Frozen Rosé wine. The viral hit of the 2010s summers.",
    "flavorProfile": {
      "sweet": 0.5,
      "sour": 0.3,
      "bitter": 0,
      "boozy": 0.2,
      "botanical": 0,
      "citrus": 0.2,
      "fruity": 0.8,
      "herbal": 0,
      "spicy": 0,
      "smoky": 0,
      "creamy": 0,
      "nutty": 0,
      "floral": 0.3
    },
    "tags": [
      "modern",
      "frozen",
      "wine",
      "summer",
      "unlisted-ingredient"
    ]
  }
];
