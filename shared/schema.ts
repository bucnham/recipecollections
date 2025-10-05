import { pgTable, serial, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Recipe table
export const recipes = pgTable("recipes", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  image: text("image").notNull(),
  ingredients: text("ingredients").array().notNull(),
  instructions: text("instructions").array().notNull(),
  tags: text("tags").array().notNull(),
  cuisine: varchar("cuisine", { length: 100 }),
  prepTime: varchar("prep_time", { length: 50 }),
  cookTime: varchar("cook_time", { length: 50 }),
  servings: varchar("servings", { length: 50 }),
  difficulty: varchar("difficulty", { length: 20 }),
});

// Insert schema for recipes (excluding auto-generated id)
export const insertRecipeSchema = createInsertSchema(recipes).omit({ id: true });

// Types
export type Recipe = typeof recipes.$inferSelect;
export type InsertRecipe = z.infer<typeof insertRecipeSchema>;

// Users table (for future auth if needed)
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
