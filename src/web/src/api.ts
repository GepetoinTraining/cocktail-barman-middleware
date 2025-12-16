const API_BASE = "http://localhost:3001";

// ============ TYPES ============

export interface FlavorVector {
  sweet?: number;
  sour?: number;
  bitter?: number;
  boozy?: number;
  botanical?: number;
  citrus?: number;
  fruity?: number;
  herbal?: number;
  spicy?: number;
  smoky?: number;
  creamy?: number;
  nutty?: number;
  floral?: number;
}

export interface Recipe {
  id: string;
  name: string;
  description?: string;
  glass: string;
  technique: string;
  garnish?: string;
  spec: { ingredientId: string; amount: number; unit: string }[];
  flavorProfile: FlavorVector;
}

export interface Recommendation {
  recipe: Recipe;
  score: number;
  reason: string;
}

export interface Customer {
  id: string;
  name: string;
  isNew: boolean;
  visitCount: number;
  preferences?: FlavorVector;
  exploration?: string;
  lastDrink?: { recipeId: string; recipeName: string; rating?: number } | null;
}

export interface Ingredient {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  inStock?: boolean;
}

export interface Tab {
  id: string;
  barId: string;
  customerId?: string;
  customerName?: string;
  status: "open" | "closed";
  total: number;
  openedAt: Date;
  closedAt?: Date;
}

export interface Order {
  id: string;
  tabId?: string;
  recipeId: string;
  recipeName?: string;
  status: "pending" | "preparing" | "delivered";
  price?: number;
  notes?: string;
  rating?: number;
  createdAt: Date;
}

export interface MenuItem {
  id: string;
  recipeId: string;
  recipeName?: string;
  recipeDescription?: string;
  recipeGlass?: string;
  recipeCategory?: string;
  flavorProfile?: FlavorVector;
  price: number;
  available: boolean;
  featured: boolean;
  sortOrder: number;
}

// ============ CUSTOMER APIs ============

export async function customerLogin(
  name: string,
  phone: string,
): Promise<Customer> {
  const res = await fetch(`${API_BASE}/customer/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, phone }),
  });
  return res.json();
}

export async function customerLookup(phone: string, barId: string) {
  const res = await fetch(`${API_BASE}/customer/lookup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, barId }),
  });
  return res.json();
}

export async function getCustomer(id: string) {
  const res = await fetch(`${API_BASE}/customer/${id}`);
  return res.json();
}

export async function updatePreferences(
  customerId: string,
  preferences: FlavorVector,
  exploration?: string,
) {
  await fetch(`${API_BASE}/customer/${customerId}/preferences`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ preferences, exploration }),
  });
}

export async function getCustomerHistory(customerId: string, limit = 20) {
  const res = await fetch(
    `${API_BASE}/customer/${customerId}/history?limit=${limit}`,
  );
  return res.json();
}

export async function rateDrink(
  customerId: string,
  recipeId: string,
  rating: number,
  barId?: string,
) {
  const res = await fetch(`${API_BASE}/customer/${customerId}/rate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ recipeId, rating, barId }),
  });
  return res.json();
}

// ============ BAR APIs ============

export async function createBar(name: string, pin: string) {
  const res = await fetch(`${API_BASE}/bar/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, pin }),
  });
  return res.json();
}

export async function barLogin(barId: string, pin: string) {
  const res = await fetch(`${API_BASE}/bar/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ barId, pin }),
  });
  return res.json();
}

export async function getInventory(barId: string) {
  const res = await fetch(`${API_BASE}/bar/${barId}/inventory`);
  return res.json();
}

export async function updateInventory(
  barId: string,
  ingredientId: string,
  inStock: boolean,
  quantity?: number,
) {
  await fetch(`${API_BASE}/bar/${barId}/inventory`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ingredientId, inStock, quantity }),
  });
}

export async function bulkUpdateInventory(
  barId: string,
  inStock: string[],
  outOfStock: string[],
) {
  await fetch(`${API_BASE}/bar/${barId}/inventory/bulk`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ inStock, outOfStock }),
  });
}

export async function getBarStats(barId: string) {
  const res = await fetch(`${API_BASE}/bar/${barId}/stats`);
  return res.json();
}

export async function getAvailableRecipes(barId: string): Promise<Recipe[]> {
  const res = await fetch(`${API_BASE}/bar/${barId}/available-recipes`);
  return res.json();
}

// ============ TAB APIs ============

export async function openTab(
  barId: string,
  customerId?: string,
  customerName?: string,
) {
  const res = await fetch(`${API_BASE}/tab/open`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ barId, customerId, customerName }),
  });
  return res.json();
}

export async function getTab(tabId: string) {
  const res = await fetch(`${API_BASE}/tab/${tabId}`);
  return res.json();
}

export async function closeTab(tabId: string) {
  const res = await fetch(`${API_BASE}/tab/${tabId}/close`, {
    method: "POST",
  });
  return res.json();
}

export async function getBarTabs(
  barId: string,
  status: "open" | "closed" = "open",
) {
  const res = await fetch(`${API_BASE}/bar/${barId}/tabs?status=${status}`);
  return res.json();
}

// ============ ORDER APIs ============

export async function createOrder(
  barId: string,
  recipeId: string,
  price: number,
  tabId?: string,
  customerId?: string,
  notes?: string,
) {
  const res = await fetch(`${API_BASE}/order`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ barId, tabId, customerId, recipeId, price, notes }),
  });
  return res.json();
}

export async function updateOrderStatus(
  orderId: string,
  status: "pending" | "preparing" | "delivered",
) {
  const res = await fetch(`${API_BASE}/order/${orderId}/status`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return res.json();
}

export async function rateOrder(orderId: string, rating: number) {
  const res = await fetch(`${API_BASE}/order/${orderId}/rate`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rating }),
  });
  return res.json();
}

export async function updateOrderNotes(orderId: string, notes: string) {
  const res = await fetch(`${API_BASE}/order/${orderId}/notes`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ notes }),
  });
  return res.json();
}

export async function getBarOrders(barId: string, status?: string) {
  const url = status
    ? `${API_BASE}/bar/${barId}/orders?status=${status}`
    : `${API_BASE}/bar/${barId}/orders`;
  const res = await fetch(url);
  return res.json();
}

// ============ MENU APIs ============

export async function getBarMenu(barId: string): Promise<MenuItem[]> {
  const res = await fetch(`${API_BASE}/bar/${barId}/menu`);
  return res.json();
}

export async function addMenuItem(
  barId: string,
  recipeId: string,
  price: number,
  featured?: boolean,
) {
  const res = await fetch(`${API_BASE}/bar/${barId}/menu`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ recipeId, price, featured }),
  });
  return res.json();
}

export async function updateMenuItem(
  barId: string,
  menuId: string,
  updates: {
    price?: number;
    available?: boolean;
    featured?: boolean;
    sortOrder?: number;
  },
) {
  const res = await fetch(`${API_BASE}/bar/${barId}/menu/${menuId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  return res.json();
}

export async function deleteMenuItem(barId: string, menuId: string) {
  const res = await fetch(`${API_BASE}/bar/${barId}/menu/${menuId}`, {
    method: "DELETE",
  });
  return res.json();
}

export async function reorderMenu(
  barId: string,
  order: { menuId: string; sortOrder: number }[],
) {
  const res = await fetch(`${API_BASE}/bar/${barId}/menu/reorder`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ order }),
  });
  return res.json();
}

// ============ RECOMMENDATION APIs ============

export async function getRecommendations(
  preferences: FlavorVector,
  options?: {
    exploration?: string;
    barId?: string;
    customerId?: string;
    history?: string[];
    limit?: number;
  },
): Promise<Recommendation[]> {
  const res = await fetch(`${API_BASE}/recommend`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ preferences, ...options }),
  });
  return res.json();
}

// ============ RECIPE APIs ============

export async function getRecipe(id: string): Promise<Recipe> {
  const res = await fetch(`${API_BASE}/recipe/${id}`);
  return res.json();
}

export async function getRecipes(limit = 20, offset = 0): Promise<Recipe[]> {
  const res = await fetch(
    `${API_BASE}/recipes?limit=${limit}&offset=${offset}`,
  );
  return res.json();
}

export async function getIngredients(): Promise<Ingredient[]> {
  const res = await fetch(`${API_BASE}/ingredients`);
  return res.json();
}

// ============ ELICITATION APIs ============

export async function getElicitQuestions() {
  const res = await fetch(`${API_BASE}/elicit/questions`);
  return res.json();
}

export async function buildProfileFromAnswers(
  answers: Record<string, number | string>,
) {
  const res = await fetch(`${API_BASE}/elicit/build-profile`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answers }),
  });
  return res.json();
}

// ============ BALANCE APIs ============

export async function checkBalance(
  spec: { ingredientId: string; amount: number; unit: string }[],
) {
  const res = await fetch(`${API_BASE}/balance/check`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ spec }),
  });
  return res.json();
}
