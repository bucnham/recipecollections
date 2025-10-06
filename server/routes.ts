// Replit Auth integration - see blueprint:javascript_log_in_with_replit
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRecipeSchema, insertCookingQuestionSchema } from "@shared/schema";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', async (req: any, res) => {
    try {
      if (!req.isAuthenticated() || !req.user?.claims?.sub) {
        return res.status(401).json(null);
      }
      
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Get all recipes with optional search and tag filters
  app.get("/api/recipes", async (req, res) => {
    try {
      const search = req.query.search as string | undefined;
      const tags = req.query.tags 
        ? (Array.isArray(req.query.tags) ? req.query.tags : [req.query.tags]) as string[]
        : undefined;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 100;
      const offset = req.query.offset ? parseInt(req.query.offset as string) : 0;
      
      const [recipes, total] = await Promise.all([
        storage.getAllRecipes(search, tags, limit, offset),
        storage.getRecipeCount(search, tags)
      ]);
      
      res.json({ recipes, total, limit, offset });
    } catch (error) {
      console.error("Error fetching recipes:", error);
      res.status(500).json({ error: "Failed to fetch recipes" });
    }
  });

  // Get a single recipe by ID
  app.get("/api/recipes/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid recipe ID" });
      }

      const recipe = await storage.getRecipe(id);
      if (!recipe) {
        return res.status(404).json({ error: "Recipe not found" });
      }

      res.json(recipe);
    } catch (error) {
      console.error("Error fetching recipe:", error);
      res.status(500).json({ error: "Failed to fetch recipe" });
    }
  });

  // Create a new recipe (for seeding purposes)
  app.post("/api/recipes", async (req, res) => {
    try {
      const validatedRecipe = insertRecipeSchema.parse(req.body);
      const newRecipe = await storage.createRecipe(validatedRecipe);
      res.status(201).json(newRecipe);
    } catch (error) {
      console.error("Error creating recipe:", error);
      res.status(400).json({ error: "Failed to create recipe" });
    }
  });

  // Shopping list routes
  // Get all recipes in user's shopping list
  app.get("/api/shopping-list", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const recipes = await storage.getShoppingListRecipes(userId);
      res.json(recipes);
    } catch (error) {
      console.error("Error fetching shopping list:", error);
      res.status(500).json({ error: "Failed to fetch shopping list" });
    }
  });

  // Add a recipe to shopping list
  app.post("/api/shopping-list/:recipeId", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const recipeId = parseInt(req.params.recipeId);
      
      if (isNaN(recipeId)) {
        return res.status(400).json({ error: "Invalid recipe ID" });
      }

      const item = await storage.addToShoppingList(userId, recipeId);
      res.status(201).json(item);
    } catch (error) {
      console.error("Error adding to shopping list:", error);
      res.status(500).json({ error: "Failed to add to shopping list" });
    }
  });

  // Remove a recipe from shopping list
  app.delete("/api/shopping-list/:recipeId", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const recipeId = parseInt(req.params.recipeId);
      
      if (isNaN(recipeId)) {
        return res.status(400).json({ error: "Invalid recipe ID" });
      }

      await storage.removeFromShoppingList(userId, recipeId);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing from shopping list:", error);
      res.status(500).json({ error: "Failed to remove from shopping list" });
    }
  });

  // Check if recipe is in shopping list
  app.get("/api/shopping-list/:recipeId/check", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const recipeId = parseInt(req.params.recipeId);
      
      if (isNaN(recipeId)) {
        return res.status(400).json({ error: "Invalid recipe ID" });
      }

      const isInList = await storage.isInShoppingList(userId, recipeId);
      res.json({ isInList });
    } catch (error) {
      console.error("Error checking shopping list:", error);
      res.status(500).json({ error: "Failed to check shopping list" });
    }
  });

  // Clear shopping list
  app.delete("/api/shopping-list", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      await storage.clearShoppingList(userId);
      res.status(204).send();
    } catch (error) {
      console.error("Error clearing shopping list:", error);
      res.status(500).json({ error: "Failed to clear shopping list" });
    }
  });

  // Meal plan routes
  // Get all meal plans with optional category filter
  app.get("/api/meal-plans", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const plans = await storage.getAllMealPlans(category);
      res.json(plans);
    } catch (error) {
      console.error("Error fetching meal plans:", error);
      res.status(500).json({ error: "Failed to fetch meal plans" });
    }
  });

  // Get a single meal plan with all entries and recipes
  app.get("/api/meal-plans/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid meal plan ID" });
      }

      const plan = await storage.getMealPlanWithEntries(id);
      if (!plan) {
        return res.status(404).json({ error: "Meal plan not found" });
      }

      res.json(plan);
    } catch (error) {
      console.error("Error fetching meal plan:", error);
      res.status(500).json({ error: "Failed to fetch meal plan" });
    }
  });

  // Video routes
  // Get all videos with optional category filter
  app.get("/api/videos", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const allVideos = await storage.getAllVideos(category);
      res.json(allVideos);
    } catch (error) {
      console.error("Error fetching videos:", error);
      res.status(500).json({ error: "Failed to fetch videos" });
    }
  });

  // Get a single video by ID
  app.get("/api/videos/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid video ID" });
      }

      const video = await storage.getVideo(id);
      if (!video) {
        return res.status(404).json({ error: "Video not found" });
      }

      res.json(video);
    } catch (error) {
      console.error("Error fetching video:", error);
      res.status(500).json({ error: "Failed to fetch video" });
    }
  });

  // Cooking questions routes (premium users only)
  // Submit a cooking question to experts
  app.post("/api/cooking-questions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user || !user.isPremium) {
        return res.status(403).json({ error: "This feature is only available to premium users" });
      }

      const validatedQuestion = insertCookingQuestionSchema.parse({
        ...req.body,
        userId
      });
      
      const newQuestion = await storage.submitCookingQuestion(validatedQuestion);
      res.status(201).json(newQuestion);
    } catch (error) {
      console.error("Error submitting cooking question:", error);
      res.status(400).json({ error: "Failed to submit question" });
    }
  });

  // Get user's cooking questions
  app.get("/api/cooking-questions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const questions = await storage.getCookingQuestions(userId);
      res.json(questions);
    } catch (error) {
      console.error("Error fetching cooking questions:", error);
      res.status(500).json({ error: "Failed to fetch questions" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
