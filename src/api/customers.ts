import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { db } from "../db/client";
import { customers, orders, recipes } from "../db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { nanoid } from "nanoid";

const app = new Hono();

// Login / Register (upsert by phone)
const loginSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(10),
});

app.post("/login", zValidator("json", loginSchema), async (c) => {
  const { name, phone } = c.req.valid("json");

  // Check if customer exists
  const existing = await db
    .select()
    .from(customers)
    .where(eq(customers.phone, phone))
    .limit(1);

  if (existing.length > 0) {
    // Update visit count and last visit
    const customer = existing[0];
    await db
      .update(customers)
      .set({
        visitCount: (customer.visitCount ?? 0) + 1,
        lastVisit: new Date(),
        name: name, // Update name in case they changed it
      })
      .where(eq(customers.id, customer.id));

    // Get last drink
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

  // Create new customer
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

// Get customer by ID
app.get("/:id", async (c) => {
  const id = c.req.param("id");

  const customer = await db
    .select()
    .from(customers)
    .where(eq(customers.id, id))
    .limit(1);

  if (customer.length === 0) {
    return c.json({ error: "Customer not found" }, 404);
  }

  return c.json(customer[0]);
});

// Update preferences
const preferencesSchema = z.object({
  preferences: z
    .object({
      sweet: z.number().min(0).max(1).optional(),
      sour: z.number().min(0).max(1).optional(),
      bitter: z.number().min(0).max(1).optional(),
      boozy: z.number().min(0).max(1).optional(),
      botanical: z.number().min(0).max(1).optional(),
      citrus: z.number().min(0).max(1).optional(),
      fruity: z.number().min(0).max(1).optional(),
      herbal: z.number().min(0).max(1).optional(),
      spicy: z.number().min(0).max(1).optional(),
      smoky: z.number().min(0).max(1).optional(),
      creamy: z.number().min(0).max(1).optional(),
      nutty: z.number().min(0).max(1).optional(),
      floral: z.number().min(0).max(1).optional(),
    })
    .optional(),
  exploration: z
    .enum(["anchor", "orbit", "adjacent", "explorer", "maximizer"])
    .optional(),
});

app.put(
  "/:id/preferences",
  zValidator("json", preferencesSchema),
  async (c) => {
    const id = c.req.param("id");
    const body = c.req.valid("json");

    const updates: Record<string, any> = {};
    if (body.preferences) updates.preferences = body.preferences;
    if (body.exploration) updates.exploration = body.exploration;

    await db.update(customers).set(updates).where(eq(customers.id, id));

    return c.json({ success: true });
  },
);

// Get order history
app.get("/:id/history", async (c) => {
  const id = c.req.param("id");
  const limit = parseInt(c.req.query("limit") ?? "20");

  const history = await db
    .select({
      orderId: orders.id,
      recipeId: orders.recipeId,
      recipeName: recipes.name,
      recipeDescription: recipes.description,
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

// Rate a drink
const rateSchema = z.object({
  recipeId: z.string(),
  rating: z.number().min(1).max(5),
  barId: z.string().optional(),
});

app.post("/:id/rate", zValidator("json", rateSchema), async (c) => {
  const customerId = c.req.param("id");
  const { recipeId, rating, barId } = c.req.valid("json");

  const orderId = `ord_${nanoid(12)}`;

  await db.insert(orders).values({
    id: orderId,
    barId: barId ?? "default",
    customerId,
    recipeId,
    rating,
    createdAt: new Date(),
  });

  // Update customer history
  const customer = await db
    .select()
    .from(customers)
    .where(eq(customers.id, customerId))
    .limit(1);

  if (customer.length > 0) {
    const history = (customer[0].history as string[]) ?? [];
    if (!history.includes(recipeId)) {
      history.push(recipeId);
      await db
        .update(customers)
        .set({ history })
        .where(eq(customers.id, customerId));
    }
  }

  return c.json({ success: true, orderId });
});

export default app;
