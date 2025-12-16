// src/db/schema.ts
import { sqliteTable, text, real, integer } from "drizzle-orm/sqlite-core";

// Ingredients
export const ingredients = sqliteTable("ingredients", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  subcategory: text("subcategory"),
  abv: real("abv").default(0),
  flavor: text("flavor", { mode: "json" }),
  createdAt: integer("created_at", { mode: "timestamp" }),
});

// Templates
export const templates = sqliteTable("templates", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  technique: text("technique").notNull(),
  defaultGlass: text("default_glass"),
  slots: text("slots", { mode: "json" }),
});

// Recipes
export const recipes = sqliteTable("recipes", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  templateId: text("template_id").references(() => templates.id),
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

// Customers (totem login)
export const customers = sqliteTable("customers", {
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

// Bars
export const bars = sqliteTable("bars", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  pin: text("pin").notNull(),
  level: integer("level").default(3),
  createdAt: integer("created_at", { mode: "timestamp" }),
});

// Inventory (per bar)
export const inventory = sqliteTable("inventory", {
  id: text("id").primaryKey(),
  barId: text("bar_id")
    .references(() => bars.id)
    .notNull(),
  ingredientId: text("ingredient_id")
    .references(() => ingredients.id)
    .notNull(),
  inStock: integer("in_stock", { mode: "boolean" }).default(true),
  quantity: integer("quantity"),
  updatedAt: integer("updated_at", { mode: "timestamp" }),
});

// Profiles (legacy, keeping for compatibility)
export const profiles = sqliteTable("profiles", {
  id: text("id").primaryKey(),
  name: text("name"),
  preferences: text("preferences", { mode: "json" }),
  tolerances: text("tolerances", { mode: "json" }),
  exploration: text("exploration"),
  history: text("history", { mode: "json" }),
  createdAt: integer("created_at", { mode: "timestamp" }),
});

// Ratings (legacy, keeping for compatibility)
export const ratings = sqliteTable("ratings", {
  id: text("id").primaryKey(),
  profileId: text("profile_id").references(() => profiles.id),
  recipeId: text("recipe_id").references(() => recipes.id),
  score: integer("score"),
  notes: text("notes"),
  createdAt: integer("created_at", { mode: "timestamp" }),
});

export const tabs = sqliteTable("tabs", {
  id: text("id").primaryKey(),
  barId: text("bar_id")
    .references(() => bars.id)
    .notNull(),
  customerId: text("customer_id").references(() => customers.id),
  customerName: text("customer_name"),
  status: text("status").default("open"),
  total: real("total").default(0),
  openedAt: integer("opened_at", { mode: "timestamp" }),
  closedAt: integer("closed_at", { mode: "timestamp" }),
});

export const barMenu = sqliteTable("bar_menu", {
  id: text("id").primaryKey(),
  barId: text("bar_id")
    .references(() => bars.id)
    .notNull(),
  recipeId: text("recipe_id")
    .references(() => recipes.id)
    .notNull(),
  price: real("price").notNull(),
  available: integer("available", { mode: "boolean" }).default(true),
  featured: integer("featured", { mode: "boolean" }).default(false),
  sortOrder: integer("sort_order").default(0),
  createdAt: integer("created_at", { mode: "timestamp" }),
});

// Update orders table to include new fields
export const orders = sqliteTable("orders", {
  id: text("id").primaryKey(),
  barId: text("bar_id")
    .references(() => bars.id)
    .notNull(),
  tabId: text("tab_id").references(() => tabs.id),
  customerId: text("customer_id").references(() => customers.id),
  recipeId: text("recipe_id")
    .references(() => recipes.id)
    .notNull(),
  status: text("status").default("pending"),
  price: real("price"),
  rating: integer("rating"),
  notes: text("notes"),
  createdAt: integer("created_at", { mode: "timestamp" }),
  preparedAt: integer("prepared_at", { mode: "timestamp" }),
  deliveredAt: integer("delivered_at", { mode: "timestamp" }),
});
