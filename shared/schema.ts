import { sql } from 'drizzle-orm';
import {
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  isPremium: integer("is_premium").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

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

export const insertRecipeSchema = createInsertSchema(recipes).omit({ id: true });

export type Recipe = typeof recipes.$inferSelect;
export type InsertRecipe = z.infer<typeof insertRecipeSchema>;

// Shopping list table - tracks which recipes users have added to their shopping list
export const shoppingList = pgTable("shopping_list", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  recipeId: integer("recipe_id").notNull().references(() => recipes.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertShoppingListSchema = createInsertSchema(shoppingList).omit({ 
  id: true, 
  createdAt: true 
});

export type ShoppingListItem = typeof shoppingList.$inferSelect;
export type InsertShoppingListItem = z.infer<typeof insertShoppingListSchema>;

// Enums for meal plans
export const planCategoryEnum = pgEnum("plan_category", [
  "beginner",
  "vegetarian",
  "family",
  "healthy",
  "quick",
  "budget"
]);

export const dayOfWeekEnum = pgEnum("day_of_week", [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday"
]);

export const mealTypeEnum = pgEnum("meal_type", [
  "breakfast",
  "lunch",
  "dinner"
]);

// Meal plans table
export const mealPlans = pgTable("meal_plans", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  category: planCategoryEnum("category").notNull(),
  heroImage: text("hero_image"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMealPlanSchema = createInsertSchema(mealPlans).omit({ 
  id: true, 
  createdAt: true 
});

export type MealPlan = typeof mealPlans.$inferSelect;
export type InsertMealPlan = z.infer<typeof insertMealPlanSchema>;

// Meal plan entries table - links recipes to meal plans by day and meal type
export const mealPlanEntries = pgTable("meal_plan_entries", {
  id: serial("id").primaryKey(),
  planId: integer("plan_id").notNull().references(() => mealPlans.id, { onDelete: "cascade" }),
  day: dayOfWeekEnum("day").notNull(),
  mealType: mealTypeEnum("meal_type").notNull(),
  recipeId: integer("recipe_id").notNull().references(() => recipes.id, { onDelete: "cascade" }),
  position: integer("position").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMealPlanEntrySchema = createInsertSchema(mealPlanEntries).omit({ 
  id: true, 
  createdAt: true 
});

export type MealPlanEntry = typeof mealPlanEntries.$inferSelect;
export type InsertMealPlanEntry = z.infer<typeof insertMealPlanEntrySchema>;

// Video category enum
export const videoCategoryEnum = pgEnum("video_category", [
  "knife_skills",
  "cooking_basics",
  "prep_techniques",
  "baking_basics",
  "sauce_making"
]);

// Videos table - cooking tutorial videos
export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  youtubeId: varchar("youtube_id", { length: 20 }).notNull(),
  category: videoCategoryEnum("category").notNull(),
  duration: varchar("duration", { length: 20 }),
  difficulty: varchar("difficulty", { length: 20 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertVideoSchema = createInsertSchema(videos).omit({ 
  id: true, 
  createdAt: true 
});

export type Video = typeof videos.$inferSelect;
export type InsertVideo = z.infer<typeof insertVideoSchema>;

// Cooking questions table - for premium users to ask experts
export const cookingQuestions = pgTable("cooking_questions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  question: text("question").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCookingQuestionSchema = createInsertSchema(cookingQuestions).omit({ 
  id: true, 
  createdAt: true 
});

export type CookingQuestion = typeof cookingQuestions.$inferSelect;
export type InsertCookingQuestion = z.infer<typeof insertCookingQuestionSchema>;
