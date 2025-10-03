import { z } from "zod";

export const recipeSchema = z.object({
  id: z.string(),
  title: z.string(),
  image: z.string(),
  prepTime: z.number(),
  cookTime: z.number(),
  servings: z.number(),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  ingredients: z.array(z.string()),
  steps: z.array(z.string()),
  cuisine: z.string(),
});

export type Recipe = z.infer<typeof recipeSchema>;
