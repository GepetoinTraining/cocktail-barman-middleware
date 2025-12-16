/**
 * Cocktail Barman Middleware - Single File Server
 *
 * SETUP:
 * 1. Install Bun: curl -fsSL https://bun.sh/install | bash
 * 2. Install dependencies: bun install hono @libsql/client drizzle-orm nanoid
 * 3. Set your database credentials below
 * 4. Run: bun run server.ts
 */

// ============================================================
// CONFIGURATION - Change these for your bar!
// ============================================================

const CONFIG = {
  // Turso Database credentials
  TURSO_DATABASE_URL: process.env.TURSO_DATABASE_URL || "libsql://YOUR-DB.turso.io",
  TURSO_AUTH_TOKEN: process.env.TURSO_AUTH_TOKEN || "YOUR-TOKEN-HERE",

  // Server port
  PORT: parseInt(process.env.PORT || "3001"),
};

// ============================================================
// IMPORTS
// ============================================================

import { Hono } from "hono";
import { cors } from "hono/cors";
import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import { sql, eq, desc } from "drizzle-orm";
import { sqliteTable, text, real, integer } from "drizzle-orm/sqlite-core";
import { nanoid } from "nanoid";

// ============================================================
// DATABASE SCHEMA
// ============================================================

const ingredients = sqliteTable("ingredients", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  subcategory: text("subcategory"),
  abv: real("abv").default(0),
  flavor: text("flavor", { mode: "json" }),
  createdAt: integer("created_at", { mode: "timestamp" }),
});

const templates = sqliteTable("templates", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  technique: text("technique").notNull(),
  defaultGlass: text("default_glass"),
  slots: text("slots", { mode: "json" }),
});

const recipes = sqliteTable("recipes", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  templateId: text("template_id"),
  category: text("category").notNull(),
  spec: text("spec", { mode: "json" }),
  glass: text("glass"),
  technique: text("technique"),
  ice: text("ice"),
  garnish: text("garnish"),
  description: text("description"),
  flavorProfile: text("flavor_profile", { mode: "json" }),
  tags: text("tags", { mode: "json" }),
  createdAt: integer("created_at", { mode: "timestamp" }),
});

const customers = sqliteTable("customers", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull().unique(),
  preferences: text("preferences", { mode: "json" }),
  exploration: text("exploration").default("orbit"),
  history: text("history", { mode: "json" }),
  visitCount: integer("visit_count").default(0),
  lastVisit: integer("last_visit", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }),
});

const bars = sqliteTable("bars", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  pin: text("pin").notNull(),
  level: integer("level").default(3),
  createdAt: integer("created_at", { mode: "timestamp" }),
});

const inventory = sqliteTable("inventory", {
  id: text("id").primaryKey(),
  barId: text("bar_id").notNull(),
  ingredientId: text("ingredient_id").notNull(),
  inStock: integer("in_stock", { mode: "boolean" }).default(true),
  quantity: integer("quantity"),
  updatedAt: integer("updated_at", { mode: "timestamp" }),
});

const tabs = sqliteTable("tabs", {
  id: text("id").primaryKey(),
  barId: text("bar_id").notNull(),
  customerId: text("customer_id"),
  customerName: text("customer_name"),
  status: text("status").default("open"),
  total: real("total").default(0),
  openedAt: integer("opened_at", { mode: "timestamp" }),
  closedAt: integer("closed_at", { mode: "timestamp" }),
});

const orders = sqliteTable("orders", {
  id: text("id").primaryKey(),
  barId: text("bar_id").notNull(),
  tabId: text("tab_id"),
  customerId: text("customer_id"),
  recipeId: text("recipe_id").notNull(),
  price: real("price"),
  notes: text("notes"),
  status: text("status").default("pending"),
  rating: integer("rating"),
  preparedAt: integer("prepared_at", { mode: "timestamp" }),
  deliveredAt: integer("delivered_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }),
});

const barMenu = sqliteTable("bar_menu", {
  id: text("id").primaryKey(),
  barId: text("bar_id").notNull(),
  recipeId: text("recipe_id").notNull(),
  price: real("price").notNull(),
  available: integer("available", { mode: "boolean" }).default(true),
  featured: integer("featured", { mode: "boolean" }).default(false),
  sortOrder: integer("sort_order").default(0),
  createdAt: integer("created_at", { mode: "timestamp" }),
});

// ============================================================
// DATABASE CLIENT
// ============================================================

const client = createClient({
  url: CONFIG.TURSO_DATABASE_URL,
  authToken: CONFIG.TURSO_AUTH_TOKEN,
});

const db = drizzle(client);

// ============================================================
// TYPES
// ============================================================

interface FlavorVector {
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

type ExplorationStyle = "anchor" | "orbit" | "adjacent" | "explorer" | "maximizer";

// ============================================================
// FLAVOR UTILITIES
// ============================================================

function emptyFlavor(): FlavorVector {
  return {
    sweet: 0, sour: 0, bitter: 0, boozy: 0, botanical: 0,
    citrus: 0, fruity: 0, herbal: 0, spicy: 0, smoky: 0,
    creamy: 0, nutty: 0, floral: 0,
  };
}

function flavorDistance(a: FlavorVector, b: Partial<FlavorVector>): number {
  let sum = 0;
  for (const key of Object.keys(a) as (keyof FlavorVector)[]) {
    if (b[key] !== undefined) {
      sum += Math.pow(a[key] - b[key]!, 2);
    }
  }
  return Math.sqrt(sum);
}

function dominantFlavor(v: FlavorVector): keyof FlavorVector {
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

// ============================================================
// RECOMMENDATION ENGINE
// ============================================================

const NOVELTY_WEIGHTS: Record<ExplorationStyle, number> = {
  anchor: -0.5,
  orbit: 0,
  adjacent: 0.2,
  explorer: 0.5,
  maximizer: 1.0,
};

async function recommend(request: {
  preferences: Partial<FlavorVector>;
  exploration?: ExplorationStyle;
  exclude?: string[];
  includeOnly?: string[];
  history?: string[];
  limit?: number;
}) {
  const {
    preferences,
    exploration = "orbit",
    exclude = [],
    includeOnly,
    history = [],
    limit = 5,
  } = request;

  const allRecipes = await db.select().from(recipes);
  let filtered = allRecipes;

  if (includeOnly && includeOnly.length > 0) {
    filtered = filtered.filter((r) => {
      const spec = r.spec as { ingredientId: string }[];
      return spec?.every((s) => includeOnly.includes(s.ingredientId));
    });
  }

  if (exclude.length > 0) {
    filtered = filtered.filter((r) => {
      const spec = r.spec as { ingredientId: string }[];
      return !spec?.some((s) => exclude.includes(s.ingredientId));
    });
  }

  const scored = filtered.map((recipe) => {
    const flavorProfile = (recipe.flavorProfile as FlavorVector) || emptyFlavor();
    const distance = flavorDistance(flavorProfile, preferences);
    const matchScore = 1 / (1 + distance);

    let noveltyScore = 0;
    if (history.length > 0 && !history.includes(recipe.id)) {
      noveltyScore = 0.2;
    }
    if (history.includes(recipe.id)) {
      noveltyScore = -0.3;
    }

    const noveltyWeight = NOVELTY_WEIGHTS[exploration];
    const totalScore = matchScore + noveltyScore * noveltyWeight;

    const dominant = dominantFlavor(flavorProfile);
    let reason = `Balanced profile`;
    if (flavorProfile[dominant] > 0.6) {
      reason = `Strong ${dominant} character`;
    }

    return {
      recipe,
      score: Math.round(totalScore * 100) / 100,
      reason,
    };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit);
}

async function getRecipeById(id: string) {
  const result = await db
    .select()
    .from(recipes)
    .where(sql`${recipes.id} = ${id}`)
    .limit(1);
  return result[0] ?? null;
}

// ============================================================
// HONO APP & ROUTES
// ============================================================

const app = new Hono();

app.use("/*", cors({
  origin: "*",
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type"],
}));

app.get("/", (c) => c.json({
  status: "ok",
  service: "cocktail-barman-middleware",
  message: "API is running!",
}));

// ============ CUSTOMER ROUTES ============

app.post("/customer/login", async (c) => {
  const { name, phone } = await c.req.json();
  if (!name || !phone) return c.json({ error: "Name and phone required" }, 400);

  const existing = await db.select().from(customers).where(eq(customers.phone, phone)).limit(1);

  if (existing.length > 0) {
    const customer = existing[0];
    await db.update(customers).set({
      visitCount: (customer.visitCount ?? 0) + 1,
      lastVisit: new Date(),
      name: name,
    }).where(eq(customers.id, customer.id));

    const lastOrder = await db
      .select({ recipeId: orders.recipeId, recipeName: recipes.name, rating: orders.rating })
      .from(orders)
      .leftJoin(recipes, eq(orders.recipeId, recipes.id))
      .where(eq(orders.customerId, customer.id))
      .orderBy(desc(orders.createdAt))
      .limit(1);

    return c.json({
      id: customer.id,
      name,
      isNew: false,
      visitCount: (customer.visitCount ?? 0) + 1,
      preferences: customer.preferences,
      exploration: customer.exploration,
      lastDrink: lastOrder[0] ?? null,
    });
  }

  const id = `cust_${nanoid(12)}`;
  await db.insert(customers).values({ id, name, phone, visitCount: 1, lastVisit: new Date(), createdAt: new Date() });

  return c.json({ id, name, isNew: true, visitCount: 1, preferences: null, exploration: "orbit", lastDrink: null });
});

app.post("/customer/lookup", async (c) => {
  const { phone, barId } = await c.req.json();
  if (!phone) return c.json({ error: "Phone required" }, 400);

  const customer = await db.select().from(customers).where(eq(customers.phone, phone)).limit(1);
  if (customer.length === 0) return c.json({ error: "Customer not found", found: false }, 404);

  const openTab = await db.select().from(tabs)
    .where(sql`${tabs.customerId} = ${customer[0].id} AND ${tabs.barId} = ${barId} AND ${tabs.status} = 'open'`)
    .limit(1);

  const customerOrders = await db
    .select({ id: orders.id, recipeId: orders.recipeId, recipeName: recipes.name, status: orders.status, price: orders.price, createdAt: orders.createdAt })
    .from(orders)
    .leftJoin(recipes, eq(orders.recipeId, recipes.id))
    .where(eq(orders.customerId, customer[0].id))
    .orderBy(desc(orders.createdAt))
    .limit(20);

  return c.json({ found: true, customer: customer[0], tab: openTab[0] ?? null, orders: customerOrders });
});

app.get("/customer/:id", async (c) => {
  const id = c.req.param("id");
  const customer = await db.select().from(customers).where(eq(customers.id, id)).limit(1);
  if (customer.length === 0) return c.json({ error: "Customer not found" }, 404);
  return c.json(customer[0]);
});

app.put("/customer/:id/preferences", async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json();
  const updates: Record<string, any> = {};
  if (body.preferences) updates.preferences = body.preferences;
  if (body.exploration) updates.exploration = body.exploration;
  await db.update(customers).set(updates).where(eq(customers.id, id));
  return c.json({ success: true });
});

app.get("/customer/:id/history", async (c) => {
  const id = c.req.param("id");
  const limit = parseInt(c.req.query("limit") ?? "20");

  const history = await db
    .select({ orderId: orders.id, recipeId: orders.recipeId, recipeName: recipes.name, rating: orders.rating, price: orders.price, status: orders.status, createdAt: orders.createdAt })
    .from(orders)
    .leftJoin(recipes, eq(orders.recipeId, recipes.id))
    .where(eq(orders.customerId, id))
    .orderBy(desc(orders.createdAt))
    .limit(limit);

  return c.json(history);
});

app.post("/customer/:id/rate", async (c) => {
  const customerId = c.req.param("id");
  const { recipeId, rating, barId } = await c.req.json();
  const orderId = `ord_${nanoid(12)}`;
  await db.insert(orders).values({ id: orderId, barId: barId ?? "default", customerId, recipeId, rating, status: "delivered", createdAt: new Date() });
  return c.json({ success: true, orderId });
});

// ============ BAR ROUTES ============

app.post("/bar/create", async (c) => {
  const { name, pin, level } = await c.req.json();
  const id = `bar_${nanoid(12)}`;
  await db.insert(bars).values({ id, name, pin, level: level ?? 3, createdAt: new Date() });
  return c.json({ id, name });
});

app.post("/bar/login", async (c) => {
  const { barId, pin } = await c.req.json();
  const bar = await db.select().from(bars).where(eq(bars.id, barId)).limit(1);
  if (bar.length === 0) return c.json({ error: "Bar not found" }, 404);
  if (bar[0].pin !== pin) return c.json({ error: "Invalid PIN" }, 401);
  return c.json({ id: bar[0].id, name: bar[0].name, level: bar[0].level });
});

app.get("/bar/:id/inventory", async (c) => {
  const barId = c.req.param("id");

  const allIngredients = await db.select({ id: ingredients.id, name: ingredients.name, category: ingredients.category, subcategory: ingredients.subcategory }).from(ingredients);
  const stockedItems = await db.select({ ingredientId: inventory.ingredientId, inStock: inventory.inStock, quantity: inventory.quantity }).from(inventory).where(eq(inventory.barId, barId));

  const stockMap = new Map(stockedItems.map((s) => [s.ingredientId, s]));
  const inStock: string[] = [];
  const outOfStock: string[] = [];
  const byCategory: Record<string, { id: string; name: string; inStock: boolean }[]> = {};

  for (const ing of allIngredients) {
    const stock = stockMap.get(ing.id);
    const isInStock = stock?.inStock ?? false;
    if (isInStock) inStock.push(ing.id);
    else outOfStock.push(ing.id);

    const cat = ing.category ?? "other";
    if (!byCategory[cat]) byCategory[cat] = [];
    byCategory[cat].push({ id: ing.id, name: ing.name, inStock: isInStock });
  }

  return c.json({ inStock, outOfStock, byCategory, counts: { inStock: inStock.length, outOfStock: outOfStock.length, total: allIngredients.length } });
});

app.put("/bar/:id/inventory", async (c) => {
  const barId = c.req.param("id");
  const { ingredientId, inStock, quantity } = await c.req.json();

  const existing = await db.select().from(inventory).where(sql`${inventory.barId} = ${barId} AND ${inventory.ingredientId} = ${ingredientId}`).limit(1);

  if (existing.length > 0) {
    await db.update(inventory).set({ inStock, quantity, updatedAt: new Date() }).where(eq(inventory.id, existing[0].id));
  } else {
    await db.insert(inventory).values({ id: `inv_${nanoid(12)}`, barId, ingredientId, inStock, quantity, updatedAt: new Date() });
  }
  return c.json({ success: true });
});

app.put("/bar/:id/inventory/bulk", async (c) => {
  const barId = c.req.param("id");
  const { inStock: stockIn = [], outOfStock = [] } = await c.req.json();

  for (const ingredientId of stockIn) {
    const existing = await db.select().from(inventory).where(sql`${inventory.barId} = ${barId} AND ${inventory.ingredientId} = ${ingredientId}`).limit(1);
    if (existing.length > 0) {
      await db.update(inventory).set({ inStock: true, updatedAt: new Date() }).where(eq(inventory.id, existing[0].id));
    } else {
      await db.insert(inventory).values({ id: `inv_${nanoid(12)}`, barId, ingredientId, inStock: true, updatedAt: new Date() });
    }
  }

  for (const ingredientId of outOfStock) {
    const existing = await db.select().from(inventory).where(sql`${inventory.barId} = ${barId} AND ${inventory.ingredientId} = ${ingredientId}`).limit(1);
    if (existing.length > 0) {
      await db.update(inventory).set({ inStock: false, updatedAt: new Date() }).where(eq(inventory.id, existing[0].id));
    } else {
      await db.insert(inventory).values({ id: `inv_${nanoid(12)}`, barId, ingredientId, inStock: false, updatedAt: new Date() });
    }
  }

  return c.json({ success: true, updated: stockIn.length + outOfStock.length });
});

app.get("/bar/:id/stats", async (c) => {
  const barId = c.req.param("id");

  const stockedItems = await db.select({ ingredientId: inventory.ingredientId }).from(inventory).where(sql`${inventory.barId} = ${barId} AND ${inventory.inStock} = 1`);
  const inStockIds = new Set(stockedItems.map((s) => s.ingredientId));
  const allRecipes = await db.select({ id: recipes.id, spec: recipes.spec }).from(recipes);

  let canMake = 0;
  let missingOne = 0;

  for (const recipe of allRecipes) {
    const spec = recipe.spec as { ingredientId: string }[];
    if (!spec) continue;
    const missingCount = spec.filter((s) => !inStockIds.has(s.ingredientId)).length;
    if (missingCount === 0) canMake++;
    else if (missingCount === 1) missingOne++;
  }

  return c.json({ canMake, missingOne, totalRecipes: allRecipes.length, coverage: Math.round((canMake / allRecipes.length) * 100) || 0 });
});

app.get("/bar/:id/available-recipes", async (c) => {
  const barId = c.req.param("id");

  const stockedItems = await db.select({ ingredientId: inventory.ingredientId }).from(inventory).where(sql`${inventory.barId} = ${barId} AND ${inventory.inStock} = 1`);
  const inStockIds = new Set(stockedItems.map((s) => s.ingredientId));
  const allRecipes = await db.select().from(recipes);

  const available = allRecipes.filter((recipe) => {
    const spec = recipe.spec as { ingredientId: string }[];
    return spec?.every((s) => inStockIds.has(s.ingredientId));
  });

  return c.json(available);
});

// ============ TABS ============

app.post("/tab/open", async (c) => {
  const { barId, customerId, customerName } = await c.req.json();
  const id = `tab_${nanoid(12)}`;
  await db.insert(tabs).values({ id, barId, customerId, customerName: customerName || null, status: "open", total: 0, openedAt: new Date() });
  return c.json({ id, status: "open", total: 0 });
});

app.get("/tab/:id", async (c) => {
  const id = c.req.param("id");
  const tab = await db.select().from(tabs).where(eq(tabs.id, id)).limit(1);
  if (tab.length === 0) return c.json({ error: "Tab not found" }, 404);

  const tabOrders = await db
    .select({ id: orders.id, recipeId: orders.recipeId, recipeName: recipes.name, status: orders.status, price: orders.price, createdAt: orders.createdAt })
    .from(orders)
    .leftJoin(recipes, eq(orders.recipeId, recipes.id))
    .where(eq(orders.tabId, id))
    .orderBy(desc(orders.createdAt));

  return c.json({ ...tab[0], orders: tabOrders });
});

app.post("/tab/:id/close", async (c) => {
  const id = c.req.param("id");
  await db.update(tabs).set({ status: "closed", closedAt: new Date() }).where(eq(tabs.id, id));
  return c.json({ success: true });
});

app.get("/bar/:id/tabs", async (c) => {
  const barId = c.req.param("id");
  const status = c.req.query("status") || "open";
  const barTabs = await db.select().from(tabs).where(sql`${tabs.barId} = ${barId} AND ${tabs.status} = ${status}`).orderBy(desc(tabs.openedAt));
  return c.json(barTabs);
});

// ============ ORDERS ============

app.post("/order", async (c) => {
  const { barId, tabId, customerId, recipeId, price, notes } = await c.req.json();
  const id = `ord_${nanoid(12)}`;

  await db.insert(orders).values({ id, barId, tabId, customerId, recipeId, price, notes, status: "pending", createdAt: new Date() });

  if (tabId && price) {
    const tab = await db.select().from(tabs).where(eq(tabs.id, tabId)).limit(1);
    if (tab.length > 0) {
      await db.update(tabs).set({ total: (tab[0].total ?? 0) + price }).where(eq(tabs.id, tabId));
    }
  }

  return c.json({ id, status: "pending" });
});

app.put("/order/:id/status", async (c) => {
  const id = c.req.param("id");
  const { status } = await c.req.json();
  const updates: Record<string, any> = { status };
  if (status === "preparing") updates.preparedAt = new Date();
  else if (status === "delivered") updates.deliveredAt = new Date();
  await db.update(orders).set(updates).where(eq(orders.id, id));
  return c.json({ success: true });
});

app.put("/order/:id/rate", async (c) => {
  const id = c.req.param("id");
  const { rating } = await c.req.json();
  await db.update(orders).set({ rating }).where(eq(orders.id, id));
  return c.json({ success: true });
});

app.put("/order/:id/notes", async (c) => {
  const id = c.req.param("id");
  const { notes } = await c.req.json();
  await db.update(orders).set({ notes }).where(eq(orders.id, id));
  return c.json({ success: true });
});

app.get("/bar/:id/orders", async (c) => {
  const barId = c.req.param("id");
  const status = c.req.query("status");

  const results = await db
    .select({
      id: orders.id, tabId: orders.tabId, recipeId: orders.recipeId, recipeName: recipes.name,
      recipeGlass: recipes.glass, recipeTechnique: recipes.technique, recipeSpec: recipes.spec,
      recipeGarnish: recipes.garnish, status: orders.status, price: orders.price, notes: orders.notes,
      createdAt: orders.createdAt, customerName: tabs.customerName,
    })
    .from(orders)
    .leftJoin(recipes, eq(orders.recipeId, recipes.id))
    .leftJoin(tabs, eq(orders.tabId, tabs.id))
    .where(eq(orders.barId, barId))
    .orderBy(orders.createdAt);

  const filtered = status ? results.filter((o) => o.status === status) : results;
  return c.json(filtered);
});

// ============ MENU ============

app.get("/bar/:id/menu", async (c) => {
  const barId = c.req.param("id");

  const menu = await db
    .select({
      id: barMenu.id, recipeId: barMenu.recipeId, recipeName: recipes.name,
      recipeDescription: recipes.description, recipeGlass: recipes.glass, recipeCategory: recipes.category,
      flavorProfile: recipes.flavorProfile, price: barMenu.price, available: barMenu.available,
      featured: barMenu.featured, sortOrder: barMenu.sortOrder,
    })
    .from(barMenu)
    .leftJoin(recipes, eq(barMenu.recipeId, recipes.id))
    .where(eq(barMenu.barId, barId))
    .orderBy(barMenu.sortOrder);

  return c.json(menu);
});

app.post("/bar/:id/menu", async (c) => {
  const barId = c.req.param("id");
  const { recipeId, price, featured } = await c.req.json();
  const id = `menu_${nanoid(12)}`;
  await db.insert(barMenu).values({ id, barId, recipeId, price, featured: featured ?? false, available: true, createdAt: new Date() });
  return c.json({ id });
});

app.put("/bar/:id/menu/:menuId", async (c) => {
  const menuId = c.req.param("menuId");
  const body = await c.req.json();
  await db.update(barMenu).set(body).where(eq(barMenu.id, menuId));
  return c.json({ success: true });
});

app.delete("/bar/:id/menu/:menuId", async (c) => {
  const menuId = c.req.param("menuId");
  await db.delete(barMenu).where(eq(barMenu.id, menuId));
  return c.json({ success: true });
});

app.put("/bar/:id/menu/reorder", async (c) => {
  const { order } = await c.req.json();
  for (const item of order) {
    await db.update(barMenu).set({ sortOrder: item.sortOrder }).where(eq(barMenu.id, item.menuId));
  }
  return c.json({ success: true });
});

// ============ RECOMMEND ============

app.post("/recommend", async (c) => {
  const body = await c.req.json();

  if (body.barId) {
    const stockedItems = await db.select({ ingredientId: inventory.ingredientId }).from(inventory).where(sql`${inventory.barId} = ${body.barId} AND ${inventory.inStock} = 1`);
    body.includeOnly = stockedItems.map((s) => s.ingredientId);
  }

  const results = await recommend(body);
  return c.json(results);
});

// ============ RECIPES ============

app.get("/recipe/:id", async (c) => {
  const id = c.req.param("id");
  const recipe = await getRecipeById(id);
  if (!recipe) return c.json({ error: "Recipe not found" }, 404);
  return c.json(recipe);
});

app.get("/recipes", async (c) => {
  const limit = parseInt(c.req.query("limit") ?? "20");
  const offset = parseInt(c.req.query("offset") ?? "0");
  const results = await db.select().from(recipes).limit(limit).offset(offset);
  return c.json(results);
});

app.get("/ingredients", async (c) => {
  const results = await db.select().from(ingredients);
  return c.json(results);
});

// ============ ELICITATION ============

app.get("/elicit/questions", async (c) => {
  const questions = [
    {
      id: "bitter",
      text: "Quando você pensa em drinks, prefere...",
      options: [
        { text: "Suave e fácil de beber", value: 0.2 },
        { text: "Com uma pontinha de edge", value: 0.5 },
        { text: "Amargo, quanto mais melhor", value: 0.9 },
      ],
    },
    {
      id: "boozy",
      text: "Quanto você quer sentir o álcool?",
      options: [
        { text: "Escondido completamente", value: 0.2 },
        { text: "Presente mas equilibrado", value: 0.5 },
        { text: "Quero saber que está lá", value: 0.8 },
      ],
    },
    {
      id: "citrus",
      text: "Cítrico e frescor?",
      options: [
        { text: "Não é minha praia", value: 0.2 },
        { text: "Bom ter", value: 0.5 },
        { text: "Amo brilhante e cítrico", value: 0.9 },
      ],
    },
    {
      id: "exploration",
      text: "Quando você vai a um bar...",
      options: [
        { text: "Tenho meu drink, fico com ele", value: "anchor" },
        { text: "Rodo entre alguns favoritos", value: "orbit" },
        { text: "Tento algo novo se for parecido", value: "adjacent" },
        { text: "Me recomenda algo que nunca tomei", value: "explorer" },
        { text: "Me surpreenda. Quanto mais estranho, melhor.", value: "maximizer" },
      ],
    },
  ];
  return c.json(questions);
});

app.post("/elicit/build-profile", async (c) => {
  const { answers } = await c.req.json();
  const preferences: Record<string, number> = {};
  let exploration = "orbit";

  for (const [key, value] of Object.entries(answers)) {
    if (key === "exploration") {
      exploration = value as string;
    } else {
      preferences[key] = value as number;
    }
  }

  return c.json({ preferences, exploration });
});

// ============ BALANCE CHECK ============

app.post("/balance/check", async (c) => {
  const { spec } = await c.req.json();
  const ingredientData = await db.select().from(ingredients);
  const ingredientMap = new Map(ingredientData.map((i) => [i.id, i]));

  let totalAlcohol = 0;
  let totalVolume = 0;
  const issues: string[] = [];

  for (const item of spec) {
    const ing = ingredientMap.get(item.ingredientId);
    if (!ing) continue;
    totalVolume += item.amount;
    if (ing.abv) totalAlcohol += item.amount * (ing.abv / 100);
  }

  const abvPercent = totalVolume > 0 ? (totalAlcohol / totalVolume) * 100 : 0;

  if (abvPercent > 30) issues.push("Álcool muito alto (>30%)");
  if (totalVolume < 60) issues.push("Porção pequena");
  if (totalVolume > 200) issues.push("Porção grande (>200ml)");

  return c.json({
    valid: issues.length === 0,
    abv: Math.round(abvPercent * 10) / 10,
    totalVolume: Math.round(totalVolume),
    issues,
  });
});

// ============ NLP (Coming Soon) ============

app.post("/parse/intent", async (c) => {
  return c.json({
    status: "coming_soon",
    message: "Natural language parsing coming soon!",
  });
});

// ============================================================
// START SERVER
// ============================================================

console.log(`
╔═══════════════════════════════════════════════════════════╗
║           🍹 Cocktail Barman Middleware 🍹                ║
╠═══════════════════════════════════════════════════════════╣
║  Server running on: http://localhost:${CONFIG.PORT.toString().padEnd(5)}              ║
║  Database: ${CONFIG.TURSO_DATABASE_URL.slice(0, 40).padEnd(44)} ║
╚═══════════════════════════════════════════════════════════╝
`);

export default {
  port: CONFIG.PORT,
  fetch: app.fetch,
};
