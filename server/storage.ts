import { users, recipes, type User, type InsertUser, type Recipe, type InsertRecipe } from "@shared/schema";
import { db } from "./db";
import { eq, or, ilike, sql } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Recipe methods
  getAllRecipes(search?: string, tags?: string[]): Promise<Recipe[]>;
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
  async getAllRecipes(search?: string, tags?: string[]): Promise<Recipe[]> {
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
      return await db.select().from(recipes).where(sql`${sql.join(conditions, sql` AND `)}`);
    }
    
    return await db.select().from(recipes);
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
