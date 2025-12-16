import { readFile, writeFile } from "fs/promises";

const RECIPES_FILE = "./data/processed/recipes.json";
const OUTPUT_FILE = "./data/processed/ingredients.json";

// The Dictionary of Truth - expanded vocabulary
const VOCABULARY: Record<
  string,
  { name: string; category: string; subcategory?: string; abv?: number }
> = {
  // Spirits - Gin
  "gin-london-dry": {
    name: "London Dry Gin",
    category: "spirit",
    subcategory: "gin",
    abv: 0.4,
  },
  "gin-plymouth": {
    name: "Plymouth Gin",
    category: "spirit",
    subcategory: "gin",
    abv: 0.41,
  },
  "gin-old-tom": {
    name: "Old Tom Gin",
    category: "spirit",
    subcategory: "gin",
    abv: 0.4,
  },
  "gin-navy-strength": {
    name: "Navy Strength Gin",
    category: "spirit",
    subcategory: "gin",
    abv: 0.57,
  },
  "gin-sloe": {
    name: "Sloe Gin",
    category: "liqueur",
    subcategory: "gin",
    abv: 0.25,
  },

  // Spirits - Vodka
  vodka: { name: "Vodka", category: "spirit", subcategory: "vodka", abv: 0.4 },

  // Spirits - Whiskey
  bourbon: {
    name: "Bourbon",
    category: "spirit",
    subcategory: "whiskey",
    abv: 0.45,
  },
  "rye-whiskey": {
    name: "Rye Whiskey",
    category: "spirit",
    subcategory: "whiskey",
    abv: 0.45,
  },
  "scotch-blended": {
    name: "Blended Scotch",
    category: "spirit",
    subcategory: "whiskey",
    abv: 0.4,
  },
  "scotch-single-malt": {
    name: "Single Malt Scotch",
    category: "spirit",
    subcategory: "whiskey",
    abv: 0.43,
  },
  "scotch-peated": {
    name: "Peated Scotch",
    category: "spirit",
    subcategory: "whiskey",
    abv: 0.46,
  },
  "irish-whiskey": {
    name: "Irish Whiskey",
    category: "spirit",
    subcategory: "whiskey",
    abv: 0.4,
  },
  "japanese-whisky": {
    name: "Japanese Whisky",
    category: "spirit",
    subcategory: "whiskey",
    abv: 0.43,
  },
  "tennessee-whiskey": {
    name: "Tennessee Whiskey",
    category: "spirit",
    subcategory: "whiskey",
    abv: 0.4,
  },

  // Spirits - Rum
  "rum-white": {
    name: "White Rum",
    category: "spirit",
    subcategory: "rum",
    abv: 0.4,
  },
  "rum-light": {
    name: "Light Rum",
    category: "spirit",
    subcategory: "rum",
    abv: 0.4,
  },
  "rum-gold": {
    name: "Gold Rum",
    category: "spirit",
    subcategory: "rum",
    abv: 0.4,
  },
  "rum-aged": {
    name: "Aged Rum",
    category: "spirit",
    subcategory: "rum",
    abv: 0.4,
  },
  "rum-dark": {
    name: "Dark Rum",
    category: "spirit",
    subcategory: "rum",
    abv: 0.4,
  },
  "rum-jamaican": {
    name: "Jamaican Rum",
    category: "spirit",
    subcategory: "rum",
    abv: 0.4,
  },
  "rum-demerara": {
    name: "Demerara Rum",
    category: "spirit",
    subcategory: "rum",
    abv: 0.4,
  },
  "rum-overproof": {
    name: "Overproof Rum",
    category: "spirit",
    subcategory: "rum",
    abv: 0.63,
  },
  "rum-spiced": {
    name: "Spiced Rum",
    category: "spirit",
    subcategory: "rum",
    abv: 0.35,
  },
  cachaca: {
    name: "Cachaça",
    category: "spirit",
    subcategory: "rum",
    abv: 0.4,
  },
  "rhum-agricole": {
    name: "Rhum Agricole",
    category: "spirit",
    subcategory: "rum",
    abv: 0.5,
  },

  // Spirits - Agave
  "tequila-blanco": {
    name: "Blanco Tequila",
    category: "spirit",
    subcategory: "agave",
    abv: 0.4,
  },
  "tequila-reposado": {
    name: "Reposado Tequila",
    category: "spirit",
    subcategory: "agave",
    abv: 0.4,
  },
  "tequila-anejo": {
    name: "Añejo Tequila",
    category: "spirit",
    subcategory: "agave",
    abv: 0.4,
  },
  mezcal: {
    name: "Mezcal",
    category: "spirit",
    subcategory: "agave",
    abv: 0.45,
  },

  // Spirits - Brandy
  cognac: {
    name: "Cognac",
    category: "spirit",
    subcategory: "brandy",
    abv: 0.4,
  },
  brandy: {
    name: "Brandy",
    category: "spirit",
    subcategory: "brandy",
    abv: 0.4,
  },
  calvados: {
    name: "Calvados",
    category: "spirit",
    subcategory: "brandy",
    abv: 0.4,
  },
  pisco: {
    name: "Pisco",
    category: "spirit",
    subcategory: "brandy",
    abv: 0.42,
  },
  armagnac: {
    name: "Armagnac",
    category: "spirit",
    subcategory: "brandy",
    abv: 0.4,
  },
  grappa: {
    name: "Grappa",
    category: "spirit",
    subcategory: "brandy",
    abv: 0.45,
  },

  // Spirits - Other
  absinthe: {
    name: "Absinthe",
    category: "spirit",
    subcategory: "anise",
    abv: 0.65,
  },
  pastis: {
    name: "Pastis",
    category: "spirit",
    subcategory: "anise",
    abv: 0.45,
  },
  aquavit: {
    name: "Aquavit",
    category: "spirit",
    subcategory: "aquavit",
    abv: 0.4,
  },
  genever: {
    name: "Genever",
    category: "spirit",
    subcategory: "genever",
    abv: 0.35,
  },

  // Vermouth & Aromatized Wine
  "sweet-vermouth": {
    name: "Sweet Vermouth",
    category: "modifier",
    subcategory: "vermouth",
    abv: 0.16,
  },
  "dry-vermouth": {
    name: "Dry Vermouth",
    category: "modifier",
    subcategory: "vermouth",
    abv: 0.18,
  },
  "blanc-vermouth": {
    name: "Blanc Vermouth",
    category: "modifier",
    subcategory: "vermouth",
    abv: 0.16,
  },
  "punt-e-mes": {
    name: "Punt e Mes",
    category: "modifier",
    subcategory: "vermouth",
    abv: 0.16,
  },
  "lillet-blanc": {
    name: "Lillet Blanc",
    category: "modifier",
    subcategory: "aromatized",
    abv: 0.17,
  },
  "lillet-rouge": {
    name: "Lillet Rouge",
    category: "modifier",
    subcategory: "aromatized",
    abv: 0.17,
  },
  "cocchi-americano": {
    name: "Cocchi Americano",
    category: "modifier",
    subcategory: "aromatized",
    abv: 0.17,
  },
  dubonnet: {
    name: "Dubonnet",
    category: "modifier",
    subcategory: "aromatized",
    abv: 0.15,
  },

  // Sherry & Port
  "sherry-fino": {
    name: "Fino Sherry",
    category: "modifier",
    subcategory: "sherry",
    abv: 0.15,
  },
  "sherry-amontillado": {
    name: "Amontillado Sherry",
    category: "modifier",
    subcategory: "sherry",
    abv: 0.17,
  },
  "sherry-oloroso": {
    name: "Oloroso Sherry",
    category: "modifier",
    subcategory: "sherry",
    abv: 0.18,
  },
  "sherry-pedro-ximenez": {
    name: "Pedro Ximénez Sherry",
    category: "modifier",
    subcategory: "sherry",
    abv: 0.15,
  },
  "port-ruby": {
    name: "Ruby Port",
    category: "modifier",
    subcategory: "port",
    abv: 0.2,
  },
  "port-tawny": {
    name: "Tawny Port",
    category: "modifier",
    subcategory: "port",
    abv: 0.2,
  },

  // Bitter Liqueurs
  campari: {
    name: "Campari",
    category: "liqueur",
    subcategory: "bitter",
    abv: 0.24,
  },
  aperol: {
    name: "Aperol",
    category: "liqueur",
    subcategory: "bitter",
    abv: 0.11,
  },
  suze: { name: "Suze", category: "liqueur", subcategory: "bitter", abv: 0.15 },
  "fernet-branca": {
    name: "Fernet-Branca",
    category: "liqueur",
    subcategory: "amaro",
    abv: 0.39,
  },
  "amaro-montenegro": {
    name: "Amaro Montenegro",
    category: "liqueur",
    subcategory: "amaro",
    abv: 0.23,
  },
  "amaro-averna": {
    name: "Averna",
    category: "liqueur",
    subcategory: "amaro",
    abv: 0.29,
  },
  "amaro-nonino": {
    name: "Amaro Nonino",
    category: "liqueur",
    subcategory: "amaro",
    abv: 0.35,
  },
  "amaro-ciociaro": {
    name: "Amaro Ciociaro",
    category: "liqueur",
    subcategory: "amaro",
    abv: 0.3,
  },
  cynar: {
    name: "Cynar",
    category: "liqueur",
    subcategory: "amaro",
    abv: 0.17,
  },

  // Orange Liqueurs
  cointreau: {
    name: "Cointreau",
    category: "liqueur",
    subcategory: "orange",
    abv: 0.4,
  },
  "triple-sec": {
    name: "Triple Sec",
    category: "liqueur",
    subcategory: "orange",
    abv: 0.3,
  },
  "grand-marnier": {
    name: "Grand Marnier",
    category: "liqueur",
    subcategory: "orange",
    abv: 0.4,
  },
  "curacao-blue": {
    name: "Blue Curaçao",
    category: "liqueur",
    subcategory: "orange",
    abv: 0.25,
  },
  "curacao-orange": {
    name: "Orange Curaçao",
    category: "liqueur",
    subcategory: "orange",
    abv: 0.3,
  },
  "curacao-dry": {
    name: "Dry Curaçao",
    category: "liqueur",
    subcategory: "orange",
    abv: 0.4,
  },

  // Herbal & Botanical Liqueurs
  "chartreuse-green": {
    name: "Green Chartreuse",
    category: "liqueur",
    subcategory: "herbal",
    abv: 0.55,
  },
  "chartreuse-yellow": {
    name: "Yellow Chartreuse",
    category: "liqueur",
    subcategory: "herbal",
    abv: 0.4,
  },
  benedictine: {
    name: "Bénédictine",
    category: "liqueur",
    subcategory: "herbal",
    abv: 0.4,
  },
  drambuie: {
    name: "Drambuie",
    category: "liqueur",
    subcategory: "herbal",
    abv: 0.4,
  },
  galliano: {
    name: "Galliano",
    category: "liqueur",
    subcategory: "herbal",
    abv: 0.43,
  },
  strega: {
    name: "Strega",
    category: "liqueur",
    subcategory: "herbal",
    abv: 0.4,
  },
  "st-germain": {
    name: "St-Germain",
    category: "liqueur",
    subcategory: "floral",
    abv: 0.2,
  },
  "elderflower-liqueur": {
    name: "Elderflower Liqueur",
    category: "liqueur",
    subcategory: "floral",
    abv: 0.2,
  },
  "licor-43": {
    name: "Licor 43",
    category: "liqueur",
    subcategory: "herbal",
    abv: 0.31,
  },

  // Nut & Stone Fruit Liqueurs
  amaretto: {
    name: "Amaretto",
    category: "liqueur",
    subcategory: "nut",
    abv: 0.28,
  },
  frangelico: {
    name: "Frangelico",
    category: "liqueur",
    subcategory: "nut",
    abv: 0.2,
  },
  "maraschino-liqueur": {
    name: "Maraschino Liqueur",
    category: "liqueur",
    subcategory: "stone-fruit",
    abv: 0.32,
  },
  "cherry-heering": {
    name: "Cherry Heering",
    category: "liqueur",
    subcategory: "stone-fruit",
    abv: 0.24,
  },
  "cherry-brandy": {
    name: "Cherry Brandy",
    category: "liqueur",
    subcategory: "stone-fruit",
    abv: 0.24,
  },

  // Cream & Coffee Liqueurs
  kahlua: {
    name: "Kahlúa",
    category: "liqueur",
    subcategory: "coffee",
    abv: 0.2,
  },
  "coffee-liqueur": {
    name: "Coffee Liqueur",
    category: "liqueur",
    subcategory: "coffee",
    abv: 0.2,
  },
  baileys: {
    name: "Baileys",
    category: "liqueur",
    subcategory: "cream",
    abv: 0.17,
  },
  "cream-liqueur": {
    name: "Cream Liqueur",
    category: "liqueur",
    subcategory: "cream",
    abv: 0.17,
  },

  // Crème Liqueurs
  "creme-de-menthe-white": {
    name: "White Crème de Menthe",
    category: "liqueur",
    subcategory: "creme",
    abv: 0.25,
  },
  "creme-de-menthe-green": {
    name: "Green Crème de Menthe",
    category: "liqueur",
    subcategory: "creme",
    abv: 0.25,
  },
  "creme-de-cacao-white": {
    name: "White Crème de Cacao",
    category: "liqueur",
    subcategory: "creme",
    abv: 0.25,
  },
  "creme-de-cacao-dark": {
    name: "Dark Crème de Cacao",
    category: "liqueur",
    subcategory: "creme",
    abv: 0.25,
  },
  "creme-de-violette": {
    name: "Crème de Violette",
    category: "liqueur",
    subcategory: "creme",
    abv: 0.2,
  },
  "creme-de-cassis": {
    name: "Crème de Cassis",
    category: "liqueur",
    subcategory: "creme",
    abv: 0.2,
  },
  "creme-de-mure": {
    name: "Crème de Mûre",
    category: "liqueur",
    subcategory: "creme",
    abv: 0.2,
  },
  "creme-de-banana": {
    name: "Crème de Banana",
    category: "liqueur",
    subcategory: "creme",
    abv: 0.25,
  },

  // Other Liqueurs
  sambuca: {
    name: "Sambuca",
    category: "liqueur",
    subcategory: "anise",
    abv: 0.38,
  },
  midori: {
    name: "Midori",
    category: "liqueur",
    subcategory: "melon",
    abv: 0.2,
  },
  chambord: {
    name: "Chambord",
    category: "liqueur",
    subcategory: "berry",
    abv: 0.17,
  },
  falernum: {
    name: "Falernum",
    category: "liqueur",
    subcategory: "tiki",
    abv: 0.11,
  },
  "velvet-falernum": {
    name: "Velvet Falernum",
    category: "liqueur",
    subcategory: "tiki",
    abv: 0.11,
  },
  "allspice-dram": {
    name: "Allspice Dram",
    category: "liqueur",
    subcategory: "tiki",
    abv: 0.23,
  },
  "pimento-dram": {
    name: "Pimento Dram",
    category: "liqueur",
    subcategory: "tiki",
    abv: 0.23,
  },
  "peach-schnapps": {
    name: "Peach Schnapps",
    category: "liqueur",
    subcategory: "schnapps",
    abv: 0.2,
  },
  "butterscotch-schnapps": {
    name: "Butterscotch Schnapps",
    category: "liqueur",
    subcategory: "schnapps",
    abv: 0.15,
  },
  "peppermint-schnapps": {
    name: "Peppermint Schnapps",
    category: "liqueur",
    subcategory: "schnapps",
    abv: 0.25,
  },
  limoncello: {
    name: "Limoncello",
    category: "liqueur",
    subcategory: "citrus",
    abv: 0.28,
  },
  "domaine-de-canton": {
    name: "Domaine de Canton",
    category: "liqueur",
    subcategory: "ginger",
    abv: 0.28,
  },
  "ginger-liqueur": {
    name: "Ginger Liqueur",
    category: "liqueur",
    subcategory: "ginger",
    abv: 0.25,
  },
  jagermeister: {
    name: "Jägermeister",
    category: "liqueur",
    subcategory: "herbal",
    abv: 0.35,
  },
  becherovka: {
    name: "Becherovka",
    category: "liqueur",
    subcategory: "herbal",
    abv: 0.38,
  },

  // Bitters
  "angostura-bitters": {
    name: "Angostura Bitters",
    category: "bitters",
    abv: 0.45,
  },
  "orange-bitters": { name: "Orange Bitters", category: "bitters", abv: 0.45 },
  "peychauds-bitters": {
    name: "Peychaud's Bitters",
    category: "bitters",
    abv: 0.35,
  },
  "chocolate-bitters": {
    name: "Chocolate Bitters",
    category: "bitters",
    abv: 0.45,
  },
  "mole-bitters": { name: "Mole Bitters", category: "bitters", abv: 0.45 },
  "celery-bitters": { name: "Celery Bitters", category: "bitters", abv: 0.45 },
  "grapefruit-bitters": {
    name: "Grapefruit Bitters",
    category: "bitters",
    abv: 0.45,
  },
  "aromatic-bitters": {
    name: "Aromatic Bitters",
    category: "bitters",
    abv: 0.45,
  },
  "creole-bitters": { name: "Creole Bitters", category: "bitters", abv: 0.4 },
  "tiki-bitters": { name: "Tiki Bitters", category: "bitters", abv: 0.45 },
  "coffee-bitters": { name: "Coffee Bitters", category: "bitters", abv: 0.45 },

  // Citrus
  "lime-juice": { name: "Lime Juice", category: "citrus", abv: 0 },
  "lemon-juice": { name: "Lemon Juice", category: "citrus", abv: 0 },
  "grapefruit-juice": { name: "Grapefruit Juice", category: "citrus", abv: 0 },
  "orange-juice": { name: "Orange Juice", category: "citrus", abv: 0 },
  "yuzu-juice": { name: "Yuzu Juice", category: "citrus", abv: 0 },
  "blood-orange-juice": {
    name: "Blood Orange Juice",
    category: "citrus",
    abv: 0,
  },

  // Sweeteners
  "simple-syrup": { name: "Simple Syrup", category: "sweetener", abv: 0 },
  "rich-simple-syrup": {
    name: "Rich Simple Syrup",
    category: "sweetener",
    abv: 0,
  },
  "demerara-syrup": { name: "Demerara Syrup", category: "sweetener", abv: 0 },
  "honey-syrup": { name: "Honey Syrup", category: "sweetener", abv: 0 },
  "agave-syrup": { name: "Agave Syrup", category: "sweetener", abv: 0 },
  grenadine: { name: "Grenadine", category: "sweetener", abv: 0 },
  orgeat: { name: "Orgeat", category: "sweetener", abv: 0 },
  "cinnamon-syrup": { name: "Cinnamon Syrup", category: "sweetener", abv: 0 },
  "vanilla-syrup": { name: "Vanilla Syrup", category: "sweetener", abv: 0 },
  "ginger-syrup": { name: "Ginger Syrup", category: "sweetener", abv: 0 },
  "maple-syrup": { name: "Maple Syrup", category: "sweetener", abv: 0 },
  "passion-fruit-syrup": {
    name: "Passion Fruit Syrup",
    category: "sweetener",
    abv: 0,
  },
  "raspberry-syrup": { name: "Raspberry Syrup", category: "sweetener", abv: 0 },
  "hibiscus-syrup": { name: "Hibiscus Syrup", category: "sweetener", abv: 0 },
  "sugar-cube": { name: "Sugar Cube", category: "sweetener", abv: 0 },
  "sugar-white": { name: "White Sugar", category: "sweetener", abv: 0 },
  "sugar-demerara": { name: "Demerara Sugar", category: "sweetener", abv: 0 },

  // Juices & Purees
  "pineapple-juice": { name: "Pineapple Juice", category: "juice", abv: 0 },
  "cranberry-juice": { name: "Cranberry Juice", category: "juice", abv: 0 },
  "tomato-juice": { name: "Tomato Juice", category: "juice", abv: 0 },
  "apple-juice": { name: "Apple Juice", category: "juice", abv: 0 },
  "pomegranate-juice": { name: "Pomegranate Juice", category: "juice", abv: 0 },
  "passion-fruit-puree": {
    name: "Passion Fruit Purée",
    category: "puree",
    abv: 0,
  },
  "mango-puree": { name: "Mango Purée", category: "puree", abv: 0 },
  "banana-puree": { name: "Banana Purée", category: "puree", abv: 0 },
  "strawberry-puree": { name: "Strawberry Purée", category: "puree", abv: 0 },
  "coconut-cream": { name: "Coconut Cream", category: "puree", abv: 0 },
  "coconut-milk": { name: "Coconut Milk", category: "puree", abv: 0 },
  "cream-of-coconut": { name: "Cream of Coconut", category: "puree", abv: 0 },

  // Dairy & Egg
  "egg-white": { name: "Egg White", category: "dairy", abv: 0 },
  "egg-yolk": { name: "Egg Yolk", category: "dairy", abv: 0 },
  "whole-egg": { name: "Whole Egg", category: "dairy", abv: 0 },
  "heavy-cream": { name: "Heavy Cream", category: "dairy", abv: 0 },
  "light-cream": { name: "Light Cream", category: "dairy", abv: 0 },
  milk: { name: "Milk", category: "dairy", abv: 0 },
  "half-and-half": { name: "Half and Half", category: "dairy", abv: 0 },

  // Sodas & Lengtheners
  "soda-water": { name: "Soda Water", category: "carbonated", abv: 0 },
  "tonic-water": { name: "Tonic Water", category: "carbonated", abv: 0 },
  "tonic-water-premium": {
    name: "Premium Tonic Water",
    category: "carbonated",
    abv: 0,
  },
  cola: { name: "Cola", category: "carbonated", abv: 0 },
  "ginger-beer": { name: "Ginger Beer", category: "carbonated", abv: 0 },
  "ginger-ale": { name: "Ginger Ale", category: "carbonated", abv: 0 },
  "lemon-lime-soda": {
    name: "Lemon-Lime Soda",
    category: "carbonated",
    abv: 0,
  },
  "energy-drink": { name: "Energy Drink", category: "carbonated", abv: 0 },

  // Sparkling Wine
  "sparkling-wine": { name: "Sparkling Wine", category: "wine", abv: 0.12 },
  champagne: { name: "Champagne", category: "wine", abv: 0.12 },
  prosecco: { name: "Prosecco", category: "wine", abv: 0.11 },
  cava: { name: "Cava", category: "wine", abv: 0.12 },

  // Coffee
  "coffee-espresso": { name: "Espresso", category: "other", abv: 0 },
  "coffee-cold-brew": { name: "Cold Brew Coffee", category: "other", abv: 0 },
  "coffee-hot": { name: "Hot Coffee", category: "other", abv: 0 },

  // Savory
  "worcestershire-sauce": {
    name: "Worcestershire Sauce",
    category: "other",
    abv: 0,
  },
  "hot-sauce": { name: "Hot Sauce", category: "other", abv: 0 },
  tabasco: { name: "Tabasco", category: "other", abv: 0 },
  "black-pepper": { name: "Black Pepper", category: "other", abv: 0 },
  salt: { name: "Salt", category: "other", abv: 0 },
  "celery-salt": { name: "Celery Salt", category: "other", abv: 0 },
  "olive-brine": { name: "Olive Brine", category: "other", abv: 0 },
  "pickle-brine": { name: "Pickle Brine", category: "other", abv: 0 },

  // Fresh Herbs & Produce
  "mint-fresh": { name: "Fresh Mint", category: "fresh", abv: 0 },
  "basil-fresh": { name: "Fresh Basil", category: "fresh", abv: 0 },
  "rosemary-fresh": { name: "Fresh Rosemary", category: "fresh", abv: 0 },
  "thyme-fresh": { name: "Fresh Thyme", category: "fresh", abv: 0 },
  "cilantro-fresh": { name: "Fresh Cilantro", category: "fresh", abv: 0 },
  cucumber: { name: "Cucumber", category: "fresh", abv: 0 },

  // Garnish Items
  olive: { name: "Olive", category: "garnish", abv: 0 },
  "cherry-maraschino": {
    name: "Maraschino Cherry",
    category: "garnish",
    abv: 0,
  },
  "cherry-luxardo": { name: "Luxardo Cherry", category: "garnish", abv: 0 },
  "orange-peel": { name: "Orange Peel", category: "garnish", abv: 0 },
  "lemon-peel": { name: "Lemon Peel", category: "garnish", abv: 0 },
  "lime-peel": { name: "Lime Peel", category: "garnish", abv: 0 },
  "grapefruit-peel": { name: "Grapefruit Peel", category: "garnish", abv: 0 },

  // Other
  water: { name: "Water", category: "other", abv: 0 },
  "saline-solution": { name: "Saline Solution", category: "other", abv: 0 },
  // Missing spirits
  applejack: {
    name: "Applejack",
    category: "spirit",
    subcategory: "brandy",
    abv: 0.4,
  },
  sake: { name: "Sake", category: "spirit", subcategory: "rice", abv: 0.15 },
  "whiskey-blended": {
    name: "Blended Whiskey",
    category: "spirit",
    subcategory: "whiskey",
    abv: 0.4,
  },
  "tequila-añejo": {
    name: "Añejo Tequila",
    category: "spirit",
    subcategory: "agave",
    abv: 0.4,
  },
  "rum-coconut": {
    name: "Coconut Rum",
    category: "spirit",
    subcategory: "rum",
    abv: 0.21,
  },
  "rum-rhum-agricole": {
    name: "Rhum Agricole",
    category: "spirit",
    subcategory: "rum",
    abv: 0.5,
  },
  "bourbon-bacon": {
    name: "Bacon-Infused Bourbon",
    category: "spirit",
    subcategory: "whiskey",
    abv: 0.45,
  },

  // Missing liqueurs
  "amer-picon": {
    name: "Amer Picon",
    category: "liqueur",
    subcategory: "bitter",
    abv: 0.21,
  },
  kummel: {
    name: "Kümmel",
    category: "liqueur",
    subcategory: "herbal",
    abv: 0.35,
  },
  "liqueur-apricot": {
    name: "Apricot Liqueur",
    category: "liqueur",
    subcategory: "stone-fruit",
    abv: 0.25,
  },
  "liqueur-pimms": {
    name: "Pimm's No. 1",
    category: "liqueur",
    subcategory: "cup",
    abv: 0.25,
  },
  "chamomile-liqueur": {
    name: "Chamomile Liqueur",
    category: "liqueur",
    subcategory: "herbal",
    abv: 0.2,
  },
  "creme-de-noyaux": {
    name: "Crème de Noyaux",
    category: "liqueur",
    subcategory: "nut",
    abv: 0.25,
  },
  "select-aperitivo": {
    name: "Select Aperitivo",
    category: "liqueur",
    subcategory: "bitter",
    abv: 0.18,
  },
  "brandy-peach": {
    name: "Peach Brandy",
    category: "liqueur",
    subcategory: "stone-fruit",
    abv: 0.35,
  },

  // Missing wines
  "red-wine-dry": { name: "Dry Red Wine", category: "wine", abv: 0.13 },
  "white-wine-dry": { name: "Dry White Wine", category: "wine", abv: 0.12 },
  "rose-wine": { name: "Rosé Wine", category: "wine", abv: 0.12 },
  "stout-beer": { name: "Stout Beer", category: "beer", abv: 0.05 },

  // Missing purees & juices
  "peach-puree": { name: "Peach Purée", category: "puree", abv: 0 },
  "blackberry-puree": { name: "Blackberry Purée", category: "puree", abv: 0 },
  "grapefruit-soda": {
    name: "Grapefruit Soda",
    category: "carbonated",
    abv: 0,
  },
  sangrita: { name: "Sangrita", category: "juice", abv: 0 },
  "fruit-punch": { name: "Fruit Punch", category: "juice", abv: 0 },
  "fruit-mixed": { name: "Mixed Fruit", category: "fresh", abv: 0 },
  "grape-red": { name: "Red Grapes", category: "fresh", abv: 0 },

  // Missing syrups & sweeteners
  "strawberry-syrup": {
    name: "Strawberry Syrup",
    category: "sweetener",
    abv: 0,
  },
  "condensed-milk": { name: "Condensed Milk", category: "dairy", abv: 0 },
  "orange-marmalade": {
    name: "Orange Marmalade",
    category: "sweetener",
    abv: 0,
  },
  "butter-batter": {
    name: "Hot Buttered Rum Batter",
    category: "other",
    abv: 0,
  },

  // Missing fresh & garnish
  "ginger-root": { name: "Fresh Ginger", category: "fresh", abv: 0 },
  "chili-pepper": { name: "Chili Pepper", category: "fresh", abv: 0 },
  "lemon-wedge": { name: "Lemon Wedge", category: "garnish", abv: 0 },
  "orange-slice": { name: "Orange Slice", category: "garnish", abv: 0 },
  "orange-flower-water": {
    name: "Orange Flower Water",
    category: "other",
    abv: 0,
  },
  "water-hot": { name: "Hot Water", category: "other", abv: 0 },
  cachaça: {
    name: "Cachaça",
    category: "spirit",
    subcategory: "rum",
    abv: 0.4,
  },
};

interface Recipe {
  id: string;
  spec: { ingredientId: string }[];
  tags?: string[];
}

interface Ingredient {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  abv: number;
  flavor: Record<string, number>;
}

async function extractIngredients() {
  const recipes: Recipe[] = JSON.parse(await readFile(RECIPES_FILE, "utf-8"));

  // Collect all ingredient IDs from recipes
  const usedIds = new Set<string>();
  for (const recipe of recipes) {
    for (const line of recipe.spec) {
      usedIds.add(line.ingredientId);
    }
  }

  console.log(`Found ${usedIds.size} unique ingredients in recipes`);

  const ingredients: Ingredient[] = [];
  const missing: string[] = [];

  // Default empty flavor profile
  const emptyFlavor = {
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

  for (const id of usedIds) {
    if (VOCABULARY[id]) {
      const v = VOCABULARY[id];
      ingredients.push({
        id,
        name: v.name,
        category: v.category,
        subcategory: v.subcategory,
        abv: v.abv ?? 0,
        flavor: { ...emptyFlavor }, // Flavor vectors need calibration
      });
    } else {
      missing.push(id);
      // Create placeholder for unlisted
      ingredients.push({
        id,
        name: id
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" "),
        category: "unknown",
        abv: 0,
        flavor: { ...emptyFlavor },
      });
    }
  }

  // Sort by category then name
  ingredients.sort((a, b) => {
    if (a.category !== b.category) return a.category.localeCompare(b.category);
    return a.name.localeCompare(b.name);
  });

  await writeFile(OUTPUT_FILE, JSON.stringify(ingredients, null, 2));
  console.log(`\n✅ Wrote ${ingredients.length} ingredients → ${OUTPUT_FILE}`);

  if (missing.length > 0) {
    console.log(
      `\n⚠️  ${missing.length} unlisted ingredients (added as 'unknown' category):`,
    );
    for (const id of missing.sort()) {
      console.log(`   "${id}",`);
    }
    console.log(
      `\n   Add these to VOCABULARY in extract-ingredients.ts for proper categorization.`,
    );
  }
}

extractIngredients().catch(console.error);
