import { users, recipes, type User, type InsertUser, type Recipe, type InsertRecipe } from "@shared/schema";
import { db } from "./db";
import { eq, or, ilike, sql } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Recipe methods
  getAllRecipes(search?: string, tags?: string[], limit?: number, offset?: number): Promise<Recipe[]>;
  getRecipeCount(search?: string, tags?: string[]): Promise<number>;
  getRecipe(id: number): Promise<Recipe | undefined>;
  createRecipe(recipe: InsertRecipe): Promise<Recipe>;
  createRecipes(recipes: InsertRecipe[]): Promise<Recipe[]>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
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
}

export const storage = new DatabaseStorage();
