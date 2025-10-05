// Replit Auth integration - see blueprint:javascript_log_in_with_replit
import { users, recipes, shoppingList, type User, type UpsertUser, type Recipe, type InsertRecipe, type ShoppingListItem, type InsertShoppingListItem } from "@shared/schema";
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
    
    let query = db.select({ count: sql<number>`count(*)::int` }).from(recipes);
    
    if (conditions.length > 0) {
      query = query.where(sql`${sql.join(conditions, sql` AND `)}`);
    }
    
    const result = await query;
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
}

export const storage = new DatabaseStorage();
