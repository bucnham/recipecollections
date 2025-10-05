import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRecipeSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all recipes with optional search and tag filters
  app.get("/api/recipes", async (req, res) => {
    try {
      const search = req.query.search as string | undefined;
      const tags = req.query.tags 
        ? (Array.isArray(req.query.tags) ? req.query.tags : [req.query.tags]) as string[]
        : undefined;
      
      const recipes = await storage.getAllRecipes(search, tags);
      res.json(recipes);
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

  const httpServer = createServer(app);
  return httpServer;
}
