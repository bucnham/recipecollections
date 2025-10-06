// Replit Auth integration - see blueprint:javascript_log_in_with_replit
import { users, recipes, shoppingList, mealPlans, mealPlanEntries, videos, cookingQuestions, type User, type UpsertUser, type Recipe, type InsertRecipe, type ShoppingListItem, type InsertShoppingListItem, type MealPlan, type InsertMealPlan, type MealPlanEntry, type InsertMealPlanEntry, type Video, type InsertVideo, type CookingQuestion, type InsertCookingQuestion } from "@shared/schema";
import { db } from "./db";
import { eq, or, ilike, sql, and } from "drizzle-orm";

export interface IStorage {
  // User operations - Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Recipe methods
  getAllRecipes(search?: string, tags?: string[], limit?: number, offset?: number): Promise<Recipe[]>;
  getRecipeCount(search?: string, tags?: string[]): Promise<number>;
  getRecipe(id: number): Promise<Recipe | undefined>;
  createRecipe(recipe: InsertRecipe): Promise<Recipe>;
  createRecipes(recipes: InsertRecipe[]): Promise<Recipe[]>;
  
  // Shopping list methods
  addToShoppingList(userId: string, recipeId: number): Promise<ShoppingListItem>;
  removeFromShoppingList(userId: string, recipeId: number): Promise<void>;
  getShoppingListRecipes(userId: string): Promise<Recipe[]>;
  isInShoppingList(userId: string, recipeId: number): Promise<boolean>;
  clearShoppingList(userId: string): Promise<void>;
  
  // Meal plan methods
  getAllMealPlans(category?: string): Promise<MealPlan[]>;
  getMealPlan(id: number): Promise<MealPlan | undefined>;
  getMealPlanWithEntries(id: number): Promise<(MealPlan & { entries: (MealPlanEntry & { recipe: Recipe })[] }) | undefined>;
  createMealPlan(plan: InsertMealPlan): Promise<MealPlan>;
  createMealPlanEntry(entry: InsertMealPlanEntry): Promise<MealPlanEntry>;
  
  // Video methods
  getAllVideos(category?: string): Promise<Video[]>;
  getVideo(id: number): Promise<Video | undefined>;
  createVideo(video: InsertVideo): Promise<Video>;
  createVideos(videoList: InsertVideo[]): Promise<Video[]>;
  
  // Cooking question methods
  submitCookingQuestion(question: InsertCookingQuestion): Promise<CookingQuestion>;
  getCookingQuestions(userId: string): Promise<CookingQuestion[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations - Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Recipe methods
  async getAllRecipes(search?: string, tags?: string[], limit: number = 100, offset: number = 0): Promise<Recipe[]> {
    const conditions = [];
    
    if (search) {
      conditions.push(
        or(
          ilike(recipes.title, `%${search}%`),
          sql`EXISTS (
            SELECT 1 FROM unnest(${recipes.ingredients}) AS ingredient
            WHERE ingredient ILIKE ${`%${search}%`}
          )`
        )
      );
    }
    
    if (tags && tags.length > 0) {
      conditions.push(
        sql`${recipes.tags} && ARRAY[${sql.join(tags.map(tag => sql`${tag}`), sql`, `)}]::text[]`
      );
    }
    
    if (conditions.length > 0) {
      return await db.select().from(recipes)
        .where(sql`${sql.join(conditions, sql` AND `)}`)
        .limit(limit)
        .offset(offset);
    }
    
    return await db.select().from(recipes).limit(limit).offset(offset);
  }

  async getRecipeCount(search?: string, tags?: string[]): Promise<number> {
    const conditions = [];
    
    if (search) {
      conditions.push(
        or(
          ilike(recipes.title, `%${search}%`),
          sql`EXISTS (
            SELECT 1 FROM unnest(${recipes.ingredients}) AS ingredient
            WHERE ingredient ILIKE ${`%${search}%`}
          )`
        )
      );
    }
    
    if (tags && tags.length > 0) {
      conditions.push(
        sql`${recipes.tags} && ARRAY[${sql.join(tags.map(tag => sql`${tag}`), sql`, `)}]::text[]`
      );
    }
    
    if (conditions.length > 0) {
      const result = await db.select({ count: sql<number>`count(*)::int` })
        .from(recipes)
        .where(sql`${sql.join(conditions, sql` AND `)}`);
      return result[0]?.count || 0;
    }
    
    const result = await db.select({ count: sql<number>`count(*)::int` }).from(recipes);
    return result[0]?.count || 0;
  }

  async getRecipe(id: number): Promise<Recipe | undefined> {
    const [recipe] = await db.select().from(recipes).where(eq(recipes.id, id));
    return recipe || undefined;
  }

  async createRecipe(recipe: InsertRecipe): Promise<Recipe> {
    const [newRecipe] = await db
      .insert(recipes)
      .values(recipe)
      .returning();
    return newRecipe;
  }

  async createRecipes(recipeList: InsertRecipe[]): Promise<Recipe[]> {
    if (recipeList.length === 0) return [];
    
    const newRecipes = await db
      .insert(recipes)
      .values(recipeList)
      .returning();
    return newRecipes;
  }

  // Shopping list methods
  async addToShoppingList(userId: string, recipeId: number): Promise<ShoppingListItem> {
    const [item] = await db
      .insert(shoppingList)
      .values({ userId, recipeId })
      .onConflictDoNothing()
      .returning();
    return item;
  }

  async removeFromShoppingList(userId: string, recipeId: number): Promise<void> {
    await db
      .delete(shoppingList)
      .where(
        and(
          eq(shoppingList.userId, userId),
          eq(shoppingList.recipeId, recipeId)
        )
      );
  }

  async getShoppingListRecipes(userId: string): Promise<Recipe[]> {
    const items = await db
      .select({
        recipe: recipes,
      })
      .from(shoppingList)
      .innerJoin(recipes, eq(shoppingList.recipeId, recipes.id))
      .where(eq(shoppingList.userId, userId));
    
    return items.map(item => item.recipe);
  }

  async isInShoppingList(userId: string, recipeId: number): Promise<boolean> {
    const [item] = await db
      .select()
      .from(shoppingList)
      .where(
        and(
          eq(shoppingList.userId, userId),
          eq(shoppingList.recipeId, recipeId)
        )
      )
      .limit(1);
    return !!item;
  }

  async clearShoppingList(userId: string): Promise<void> {
    await db
      .delete(shoppingList)
      .where(eq(shoppingList.userId, userId));
  }

  // Meal plan methods
  async getAllMealPlans(category?: string): Promise<MealPlan[]> {
    if (category) {
      return await db
        .select()
        .from(mealPlans)
        .where(eq(mealPlans.category, category as any));
    }
    return await db.select().from(mealPlans);
  }

  async getMealPlan(id: number): Promise<MealPlan | undefined> {
    const [plan] = await db
      .select()
      .from(mealPlans)
      .where(eq(mealPlans.id, id));
    return plan || undefined;
  }

  async getMealPlanWithEntries(id: number): Promise<(MealPlan & { entries: (MealPlanEntry & { recipe: Recipe })[] }) | undefined> {
    const [plan] = await db
      .select()
      .from(mealPlans)
      .where(eq(mealPlans.id, id));
    
    if (!plan) return undefined;

    const entries = await db
      .select({
        entry: mealPlanEntries,
        recipe: recipes,
      })
      .from(mealPlanEntries)
      .innerJoin(recipes, eq(mealPlanEntries.recipeId, recipes.id))
      .where(eq(mealPlanEntries.planId, id));

    return {
      ...plan,
      entries: entries.map(e => ({ ...e.entry, recipe: e.recipe })),
    };
  }

  async createMealPlan(plan: InsertMealPlan): Promise<MealPlan> {
    const [newPlan] = await db
      .insert(mealPlans)
      .values(plan)
      .returning();
    return newPlan;
  }

  async createMealPlanEntry(entry: InsertMealPlanEntry): Promise<MealPlanEntry> {
    const [newEntry] = await db
      .insert(mealPlanEntries)
      .values(entry)
      .returning();
    return newEntry;
  }

  // Video methods
  async getAllVideos(category?: string): Promise<Video[]> {
    if (category) {
      return await db
        .select()
        .from(videos)
        .where(eq(videos.category, category as any));
    }
    return await db.select().from(videos);
  }

  async getVideo(id: number): Promise<Video | undefined> {
    const [video] = await db
      .select()
      .from(videos)
      .where(eq(videos.id, id));
    return video || undefined;
  }

  async createVideo(video: InsertVideo): Promise<Video> {
    const [newVideo] = await db
      .insert(videos)
      .values(video)
      .returning();
    return newVideo;
  }

  async createVideos(videoList: InsertVideo[]): Promise<Video[]> {
    if (videoList.length === 0) return [];
    
    const newVideos = await db
      .insert(videos)
      .values(videoList)
      .returning();
    return newVideos;
  }

  // Cooking question methods
  async submitCookingQuestion(question: InsertCookingQuestion): Promise<CookingQuestion> {
    const [newQuestion] = await db
      .insert(cookingQuestions)
      .values(question)
      .returning();
    return newQuestion;
  }

  async getCookingQuestions(userId: string): Promise<CookingQuestion[]> {
    return await db
      .select()
      .from(cookingQuestions)
      .where(eq(cookingQuestions.userId, userId));
  }
}

export const storage = new DatabaseStorage();
