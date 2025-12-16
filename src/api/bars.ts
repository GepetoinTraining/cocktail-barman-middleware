import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { db } from "../db/client";
import { bars, inventory, ingredients, recipes, orders } from "../db/schema";
import { eq, inArray, desc, sql, count } from "drizzle-orm";
import { nanoid } from "nanoid";

const app = new Hono();

// Create bar
const createBarSchema = z.object({
  name: z.string().min(1),
  pin: z.string().length(4),
  level: z.number().min(1).max(5).optional(),
});

app.post("/create", zValidator("json", createBarSchema), async (c) => {
  const { name, pin, level } = c.req.valid("json");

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

// Login bar
const loginSchema = z.object({
  barId: z.string(),
  pin: z.string().length(4),
});

app.post("/login", zValidator("json", loginSchema), async (c) => {
  const { barId, pin } = c.req.valid("json");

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

// Get bar info
app.get("/:id", async (c) => {
  const id = c.req.param("id");

  const bar = await db.select().from(bars).where(eq(bars.id, id)).limit(1);

  if (bar.length === 0) {
    return c.json({ error: "Bar not found" }, 404);
  }

  return c.json(bar[0]);
});

// Get inventory
app.get("/:id/inventory", async (c) => {
  const barId = c.req.param("id");

  // Get all ingredients with their stock status for this bar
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

  // Group by category
  const byCategory: Record<
    string,
    { id: string; name: string; inStock: boolean }[]
  > = {};

  for (const ing of allIngredients) {
    const stock = stockMap.get(ing.id);
    const isInStock = stock?.inStock ?? false;

    if (isInStock) {
      inStock.push(ing.id);
    } else {
      outOfStock.push(ing.id);
    }

    const cat = ing.category ?? "other";
    if (!byCategory[cat]) byCategory[cat] = [];
    byCategory[cat].push({
      id: ing.id,
      name: ing.name,
      inStock: isInStock,
    });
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

// Update single ingredient stock
const updateStockSchema = z.object({
  ingredientId: z.string(),
  inStock: z.boolean(),
  quantity: z.number().optional(),
});

app.put("/:id/inventory", zValidator("json", updateStockSchema), async (c) => {
  const barId = c.req.param("id");
  const { ingredientId, inStock, quantity } = c.req.valid("json");

  // Check if inventory record exists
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

// Bulk update inventory
const bulkUpdateSchema = z.object({
  inStock: z.array(z.string()).optional(),
  outOfStock: z.array(z.string()).optional(),
});

app.put(
  "/:id/inventory/bulk",
  zValidator("json", bulkUpdateSchema),
  async (c) => {
    const barId = c.req.param("id");
    const { inStock: stockIn = [], outOfStock = [] } = c.req.valid("json");

    // Process inStock items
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

    // Process outOfStock items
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

    return c.json({
      success: true,
      updated: stockIn.length + outOfStock.length,
    });
  },
);

// Get stats
app.get("/:id/stats", async (c) => {
  const barId = c.req.param("id");

  // Get in-stock ingredients
  const stockedItems = await db
    .select({ ingredientId: inventory.ingredientId })
    .from(inventory)
    .where(sql`${inventory.barId} = ${barId} AND ${inventory.inStock} = 1`);

  const inStockIds = new Set(stockedItems.map((s) => s.ingredientId));

  // Get all recipes and check which can be made
  const allRecipes = await db
    .select({
      id: recipes.id,
      name: recipes.name,
      spec: recipes.spec,
    })
    .from(recipes);

  let canMake = 0;
  let missingOne = 0;
  const canMakeRecipes: string[] = [];

  for (const recipe of allRecipes) {
    const spec = recipe.spec as { ingredientId: string }[];
    const missingCount = spec.filter(
      (s) => !inStockIds.has(s.ingredientId),
    ).length;

    if (missingCount === 0) {
      canMake++;
      canMakeRecipes.push(recipe.id);
    } else if (missingCount === 1) {
      missingOne++;
    }
  }

  // Get top ordered drinks at this bar
  const topOrdered = await db
    .select({
      recipeId: orders.recipeId,
      recipeName: recipes.name,
      count: count(),
    })
    .from(orders)
    .leftJoin(recipes, eq(orders.recipeId, recipes.id))
    .where(eq(orders.barId, barId))
    .groupBy(orders.recipeId)
    .orderBy(desc(count()))
    .limit(10);

  return c.json({
    canMake,
    missingOne,
    totalRecipes: allRecipes.length,
    coverage: Math.round((canMake / allRecipes.length) * 100),
    topOrdered,
  });
});

// Get recipes that can be made with current inventory
app.get("/:id/available-recipes", async (c) => {
  const barId = c.req.param("id");

  const stockedItems = await db
    .select({ ingredientId: inventory.ingredientId })
    .from(inventory)
    .where(sql`${inventory.barId} = ${barId} AND ${inventory.inStock} = 1`);

  const inStockIds = new Set(stockedItems.map((s) => s.ingredientId));

  const allRecipes = await db.select().from(recipes);

  const available = allRecipes.filter((recipe) => {
    const spec = recipe.spec as { ingredientId: string }[];
    return spec.every((s) => inStockIds.has(s.ingredientId));
  });

  return c.json(available);
});

export default app;
