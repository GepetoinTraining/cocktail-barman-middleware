import { Hono } from "hono";
import { cors } from "hono/cors";
import { sql, eq, desc } from "drizzle-orm";
import { recommend, getRecipeById } from "../engine/recommend";
import { db } from "../db/client";
import {
  recipes,
  ingredients,
  inventory,
  customers,
  bars,
  orders,
  tabs,
  barMenu,
} from "../db/schema";
import { nanoid } from "nanoid";

const app = new Hono();

// CORS - must be first
app.use(
  "/*",
  cors({
    origin: "*",
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type"],
  }),
);

// Health check
app.get("/", (c) =>
  c.json({
    status: "ok",
    service: "cocktail-barman-middleware",
  }),
);

// ============ CUSTOMER ROUTES ============

app.post("/customer/login", async (c) => {
  const { name, phone } = await c.req.json();

  if (!name || !phone) {
    return c.json({ error: "Name and phone required" }, 400);
  }

  const existing = await db
    .select()
    .from(customers)
    .where(eq(customers.phone, phone))
    .limit(1);

  if (existing.length > 0) {
    const customer = existing[0];
    await db
      .update(customers)
      .set({
        visitCount: (customer.visitCount ?? 0) + 1,
        lastVisit: new Date(),
        name: name,
      })
      .where(eq(customers.id, customer.id));

    const lastOrder = await db
      .select({
        recipeId: orders.recipeId,
        recipeName: recipes.name,
        rating: orders.rating,
      })
      .from(orders)
      .leftJoin(recipes, eq(orders.recipeId, recipes.id))
      .where(eq(orders.customerId, customer.id))
      .orderBy(desc(orders.createdAt))
      .limit(1);

    return c.json({
      id: customer.id,
      name: name,
      isNew: false,
      visitCount: (customer.visitCount ?? 0) + 1,
      preferences: customer.preferences,
      exploration: customer.exploration,
      lastDrink: lastOrder[0] ?? null,
    });
  }

  const id = `cust_${nanoid(12)}`;
  await db.insert(customers).values({
    id,
    name,
    phone,
    visitCount: 1,
    lastVisit: new Date(),
    createdAt: new Date(),
  });

  return c.json({
    id,
    name,
    isNew: true,
    visitCount: 1,
    preferences: null,
    exploration: "orbit",
    lastDrink: null,
  });
});

// Customer lookup by phone (for QR code login)
app.post("/customer/lookup", async (c) => {
  const { phone, barId } = await c.req.json();

  if (!phone) {
    return c.json({ error: "Phone required" }, 400);
  }

  const customer = await db
    .select()
    .from(customers)
    .where(eq(customers.phone, phone))
    .limit(1);

  if (customer.length === 0) {
    return c.json({ error: "Customer not found", found: false }, 404);
  }

  // Get open tab at this bar
  const openTab = await db
    .select()
    .from(tabs)
    .where(
      sql`${tabs.customerId} = ${customer[0].id} AND ${tabs.barId} = ${barId} AND ${tabs.status} = 'open'`,
    )
    .limit(1);

  // Get orders for this customer at this bar today
  const customerOrders = await db
    .select({
      id: orders.id,
      recipeId: orders.recipeId,
      recipeName: recipes.name,
      status: orders.status,
      price: orders.price,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .leftJoin(recipes, eq(orders.recipeId, recipes.id))
    .where(eq(orders.customerId, customer[0].id))
    .orderBy(desc(orders.createdAt))
    .limit(20);

  return c.json({
    found: true,
    customer: {
      id: customer[0].id,
      name: customer[0].name,
      phone: customer[0].phone,
    },
    tab: openTab[0] ?? null,
    orders: customerOrders,
  });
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

// ============ BAR ROUTES ============

app.post("/bar/create", async (c) => {
  const { name, pin, level } = await c.req.json();
  const id = `bar_${nanoid(12)}`;

  await db.insert(bars).values({
    id,
    name,
    pin,
    level: level ?? 3,
    createdAt: new Date(),
  });

  return c.json({ id, name });
});

app.post("/bar/login", async (c) => {
  const { barId, pin } = await c.req.json();

  const bar = await db.select().from(bars).where(eq(bars.id, barId)).limit(1);

  if (bar.length === 0) {
    return c.json({ error: "Bar not found" }, 404);
  }

  if (bar[0].pin !== pin) {
    return c.json({ error: "Invalid PIN" }, 401);
  }

  return c.json({
    id: bar[0].id,
    name: bar[0].name,
    level: bar[0].level,
  });
});

app.get("/bar/:id/inventory", async (c) => {
  const barId = c.req.param("id");

  const allIngredients = await db
    .select({
      id: ingredients.id,
      name: ingredients.name,
      category: ingredients.category,
      subcategory: ingredients.subcategory,
    })
    .from(ingredients);

  const stockedItems = await db
    .select({
      ingredientId: inventory.ingredientId,
      inStock: inventory.inStock,
      quantity: inventory.quantity,
    })
    .from(inventory)
    .where(eq(inventory.barId, barId));

  const stockMap = new Map(stockedItems.map((s) => [s.ingredientId, s]));

  const inStock: string[] = [];
  const outOfStock: string[] = [];
  const byCategory: Record<
    string,
    { id: string; name: string; inStock: boolean }[]
  > = {};

  for (const ing of allIngredients) {
    const stock = stockMap.get(ing.id);
    const isInStock = stock?.inStock ?? false;

    if (isInStock) inStock.push(ing.id);
    else outOfStock.push(ing.id);

    const cat = ing.category ?? "other";
    if (!byCategory[cat]) byCategory[cat] = [];
    byCategory[cat].push({ id: ing.id, name: ing.name, inStock: isInStock });
  }

  return c.json({
    inStock,
    outOfStock,
    byCategory,
    counts: {
      inStock: inStock.length,
      outOfStock: outOfStock.length,
      total: allIngredients.length,
    },
  });
});

app.put("/bar/:id/inventory", async (c) => {
  const barId = c.req.param("id");
  const { ingredientId, inStock, quantity } = await c.req.json();

  const existing = await db
    .select()
    .from(inventory)
    .where(
      sql`${inventory.barId} = ${barId} AND ${inventory.ingredientId} = ${ingredientId}`,
    )
    .limit(1);

  if (existing.length > 0) {
    await db
      .update(inventory)
      .set({ inStock, quantity, updatedAt: new Date() })
      .where(eq(inventory.id, existing[0].id));
  } else {
    await db.insert(inventory).values({
      id: `inv_${nanoid(12)}`,
      barId,
      ingredientId,
      inStock,
      quantity,
      updatedAt: new Date(),
    });
  }

  return c.json({ success: true });
});

app.get("/bar/:id/stats", async (c) => {
  const barId = c.req.param("id");

  const stockedItems = await db
    .select({ ingredientId: inventory.ingredientId })
    .from(inventory)
    .where(sql`${inventory.barId} = ${barId} AND ${inventory.inStock} = 1`);

  const inStockIds = new Set(stockedItems.map((s) => s.ingredientId));

  const allRecipes = await db
    .select({ id: recipes.id, spec: recipes.spec })
    .from(recipes);

  let canMake = 0;
  let missingOne = 0;

  for (const recipe of allRecipes) {
    const spec = recipe.spec as { ingredientId: string }[];
    if (!spec) continue;
    const missingCount = spec.filter(
      (s) => !inStockIds.has(s.ingredientId),
    ).length;
    if (missingCount === 0) canMake++;
    else if (missingCount === 1) missingOne++;
  }

  return c.json({
    canMake,
    missingOne,
    totalRecipes: allRecipes.length,
    coverage: Math.round((canMake / allRecipes.length) * 100),
  });
});

// ============ TABS ============

app.post("/tab/open", async (c) => {
  const { barId, customerId, customerName } = await c.req.json();
  const id = `tab_${nanoid(12)}`;

  await db.insert(tabs).values({
    id,
    barId,
    customerId,
    customerName: customerName || null,
    status: "open",
    total: 0,
    openedAt: new Date(),
  });

  return c.json({ id, status: "open", total: 0 });
});

app.get("/tab/:id", async (c) => {
  const id = c.req.param("id");

  const tab = await db.select().from(tabs).where(eq(tabs.id, id)).limit(1);
  if (tab.length === 0) {
    return c.json({ error: "Tab not found" }, 404);
  }

  const tabOrders = await db
    .select({
      id: orders.id,
      recipeId: orders.recipeId,
      recipeName: recipes.name,
      status: orders.status,
      price: orders.price,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .leftJoin(recipes, eq(orders.recipeId, recipes.id))
    .where(eq(orders.tabId, id))
    .orderBy(desc(orders.createdAt));

  return c.json({ ...tab[0], orders: tabOrders });
});

app.post("/tab/:id/close", async (c) => {
  const id = c.req.param("id");
  await db
    .update(tabs)
    .set({ status: "closed", closedAt: new Date() })
    .where(eq(tabs.id, id));
  return c.json({ success: true });
});

app.get("/bar/:id/tabs", async (c) => {
  const barId = c.req.param("id");
  const status = c.req.query("status") || "open";

  const barTabs = await db
    .select()
    .from(tabs)
    .where(sql`${tabs.barId} = ${barId} AND ${tabs.status} = ${status}`)
    .orderBy(desc(tabs.openedAt));

  return c.json(barTabs);
});

// ============ ORDERS ============

app.post("/order", async (c) => {
  const { barId, tabId, customerId, recipeId, price, notes } =
    await c.req.json();
  const id = `ord_${nanoid(12)}`;

  await db.insert(orders).values({
    id,
    barId,
    tabId,
    customerId,
    recipeId,
    price,
    notes,
    status: "pending",
    createdAt: new Date(),
  });

  // Update tab total
  if (tabId && price) {
    const tab = await db.select().from(tabs).where(eq(tabs.id, tabId)).limit(1);
    if (tab.length > 0) {
      await db
        .update(tabs)
        .set({ total: (tab[0].total ?? 0) + price })
        .where(eq(tabs.id, tabId));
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

app.get("/bar/:id/orders", async (c) => {
  const barId = c.req.param("id");
  const status = c.req.query("status");

  const results = await db
    .select({
      id: orders.id,
      tabId: orders.tabId,
      recipeId: orders.recipeId,
      recipeName: recipes.name,
      recipeGlass: recipes.glass,
      recipeTechnique: recipes.technique,
      recipeSpec: recipes.spec,
      recipeGarnish: recipes.garnish,
      status: orders.status,
      price: orders.price,
      notes: orders.notes,
      createdAt: orders.createdAt,
      customerName: tabs.customerName,
    })
    .from(orders)
    .leftJoin(recipes, eq(orders.recipeId, recipes.id))
    .leftJoin(tabs, eq(orders.tabId, tabs.id))
    .where(eq(orders.barId, barId))
    .orderBy(orders.createdAt);

  const filtered = status
    ? results.filter((o) => o.status === status)
    : results;
  return c.json(filtered);
});

// ============ MENU ============

app.get("/bar/:id/menu", async (c) => {
  const barId = c.req.param("id");

  const menu = await db
    .select({
      id: barMenu.id,
      recipeId: barMenu.recipeId,
      recipeName: recipes.name,
      recipeDescription: recipes.description,
      recipeGlass: recipes.glass,
      recipeCategory: recipes.category,
      flavorProfile: recipes.flavorProfile,
      price: barMenu.price,
      available: barMenu.available,
      featured: barMenu.featured,
      sortOrder: barMenu.sortOrder,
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

  await db.insert(barMenu).values({
    id,
    barId,
    recipeId,
    price,
    featured: featured ?? false,
    available: true,
    createdAt: new Date(),
  });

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

// ============ RECOMMEND ============

app.post("/recommend", async (c) => {
  const body = await c.req.json();

  if (body.barId) {
    const stockedItems = await db
      .select({ ingredientId: inventory.ingredientId })
      .from(inventory)
      .where(
        sql`${inventory.barId} = ${body.barId} AND ${inventory.inStock} = 1`,
      );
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

// Add these to routes.ts (after existing routes, before export)

// ============ MISSING CUSTOMER ENDPOINTS ============

// Get customer by ID
app.get("/customer/:id", async (c) => {
  const id = c.req.param("id");
  const customer = await db
    .select()
    .from(customers)
    .where(eq(customers.id, id))
    .limit(1);
  if (customer.length === 0)
    return c.json({ error: "Customer not found" }, 404);
  return c.json(customer[0]);
});

// Get order history
app.get("/customer/:id/history", async (c) => {
  const id = c.req.param("id");
  const limit = parseInt(c.req.query("limit") ?? "20");

  const history = await db
    .select({
      orderId: orders.id,
      recipeId: orders.recipeId,
      recipeName: recipes.name,
      rating: orders.rating,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .leftJoin(recipes, eq(orders.recipeId, recipes.id))
    .where(eq(orders.customerId, id))
    .orderBy(desc(orders.createdAt))
    .limit(limit);

  return c.json(history);
});

// Rate a drink (create order with rating)
app.post("/customer/:id/rate", async (c) => {
  const customerId = c.req.param("id");
  const { recipeId, rating, barId } = await c.req.json();

  const orderId = `ord_${nanoid(12)}`;
  await db.insert(orders).values({
    id: orderId,
    barId: barId ?? "default",
    customerId,
    recipeId,
    rating,
    status: "delivered",
    createdAt: new Date(),
  });

  return c.json({ success: true, orderId });
});

// ============ MISSING ORDER ENDPOINTS ============

// Update order rating (after delivery)
app.put("/order/:id/rate", async (c) => {
  const id = c.req.param("id");
  const { rating } = await c.req.json();

  await db.update(orders).set({ rating }).where(eq(orders.id, id));
  return c.json({ success: true });
});

// Update order notes
app.put("/order/:id/notes", async (c) => {
  const id = c.req.param("id");
  const { notes } = await c.req.json();

  await db.update(orders).set({ notes }).where(eq(orders.id, id));
  return c.json({ success: true });
});

// ============ MISSING BAR ENDPOINTS ============

// Bulk inventory update
app.put("/bar/:id/inventory/bulk", async (c) => {
  const barId = c.req.param("id");
  const { inStock: stockIn = [], outOfStock = [] } = await c.req.json();

  for (const ingredientId of stockIn) {
    const existing = await db
      .select()
      .from(inventory)
      .where(
        sql`${inventory.barId} = ${barId} AND ${inventory.ingredientId} = ${ingredientId}`,
      )
      .limit(1);

    if (existing.length > 0) {
      await db
        .update(inventory)
        .set({ inStock: true, updatedAt: new Date() })
        .where(eq(inventory.id, existing[0].id));
    } else {
      await db.insert(inventory).values({
        id: `inv_${nanoid(12)}`,
        barId,
        ingredientId,
        inStock: true,
        updatedAt: new Date(),
      });
    }
  }

  for (const ingredientId of outOfStock) {
    const existing = await db
      .select()
      .from(inventory)
      .where(
        sql`${inventory.barId} = ${barId} AND ${inventory.ingredientId} = ${ingredientId}`,
      )
      .limit(1);

    if (existing.length > 0) {
      await db
        .update(inventory)
        .set({ inStock: false, updatedAt: new Date() })
        .where(eq(inventory.id, existing[0].id));
    } else {
      await db.insert(inventory).values({
        id: `inv_${nanoid(12)}`,
        barId,
        ingredientId,
        inStock: false,
        updatedAt: new Date(),
      });
    }
  }

  return c.json({ success: true, updated: stockIn.length + outOfStock.length });
});

// Get available recipes (can make with current inventory)
app.get("/bar/:id/available-recipes", async (c) => {
  const barId = c.req.param("id");

  const stockedItems = await db
    .select({ ingredientId: inventory.ingredientId })
    .from(inventory)
    .where(sql`${inventory.barId} = ${barId} AND ${inventory.inStock} = 1`);

  const inStockIds = new Set(stockedItems.map((s) => s.ingredientId));
  const allRecipes = await db.select().from(recipes);

  const available = allRecipes.filter((recipe) => {
    const spec = recipe.spec as { ingredientId: string }[];
    return spec?.every((s) => inStockIds.has(s.ingredientId));
  });

  return c.json(available);
});

// Reorder menu items
app.put("/bar/:id/menu/reorder", async (c) => {
  const barId = c.req.param("id");
  const { order } = await c.req.json(); // [{ menuId, sortOrder }]

  for (const item of order) {
    await db
      .update(barMenu)
      .set({ sortOrder: item.sortOrder })
      .where(eq(barMenu.id, item.menuId));
  }

  return c.json({ success: true });
});

// ============ ELICITATION (taste questions) ============

app.get("/elicit/questions", async (c) => {
  // Return the question flow
  const questions = [
    {
      id: "bitter",
      text: "Quando você pensa em drinks, prefere...",
      options: [
        { text: "🍬 Suave e fácil de beber", value: 0.2 },
        { text: "⚡ Com uma pontinha de edge", value: 0.5 },
        { text: "🔥 Amargo, quanto mais melhor", value: 0.9 },
      ],
    },
    {
      id: "boozy",
      text: "Quanto você quer sentir o álcool?",
      options: [
        { text: "🌸 Escondido completamente", value: 0.2 },
        { text: "⚖️ Presente mas equilibrado", value: 0.5 },
        { text: "💪 Quero saber que está lá", value: 0.8 },
      ],
    },
    {
      id: "citrus",
      text: "Cítrico e frescor?",
      options: [
        { text: "🙅 Não é minha praia", value: 0.2 },
        { text: "👌 Bom ter", value: 0.5 },
        { text: "🍋 Amo brilhante e cítrico", value: 0.9 },
      ],
    },
    {
      id: "exploration",
      text: "Quando você vai a um bar...",
      options: [
        { text: "⚓ Tenho meu drink, fico com ele", value: "anchor" },
        { text: "🔄 Rodo entre alguns favoritos", value: "orbit" },
        { text: "🌱 Tento algo novo se for parecido", value: "adjacent" },
        { text: "🚀 Me recomenda algo que nunca tomei", value: "explorer" },
        {
          text: "🎲 Me surpreenda. Quanto mais estranho, melhor.",
          value: "maximizer",
        },
      ],
    },
  ];

  return c.json(questions);
});

app.post("/elicit/build-profile", async (c) => {
  const { answers } = await c.req.json();
  // answers: { bitter: 0.5, boozy: 0.8, citrus: 0.2, exploration: "orbit" }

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
  let issues: string[] = [];

  for (const item of spec) {
    const ing = ingredientMap.get(item.ingredientId);
    if (!ing) continue;
    totalVolume += item.amount;
    if (ing.abv) totalAlcohol += item.amount * (ing.abv / 100);
  }

  const abvPercent = totalVolume > 0 ? (totalAlcohol / totalVolume) * 100 : 0;

  if (abvPercent > 30) issues.push("⚠️ Álcool muito alto (>30%)");
  if (totalVolume < 60) issues.push("ℹ️ Porção pequena");
  if (totalVolume > 200) issues.push("⚠️ Porção grande (>200ml)");

  return c.json({
    valid: issues.filter((i) => i.startsWith("⚠️")).length === 0,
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
    eta: "Q1 2025",
  });
});

export default app;
