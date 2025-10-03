import { RecipeDetail } from "../RecipeDetail";
import pasta1 from "@assets/stock_images/delicious_pasta_carb_a0fcc80e.jpg";

export default function RecipeDetailExample() {
  const sampleRecipe = {
    id: "1",
    title: "Classic Carbonara",
    image: pasta1,
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy" as const,
    cuisine: "Italian",
    ingredients: [
      "400g spaghetti",
      "200g pancetta or guanciale",
      "4 large eggs",
      "100g Pecorino Romano cheese",
      "Black pepper to taste"
    ],
    steps: [
      "Bring a large pot of salted water to boil and cook spaghetti.",
      "Cut pancetta into small cubes and fry until crispy.",
      "Whisk together eggs, grated Pecorino, and black pepper.",
      "Reserve 1 cup of pasta water, then drain the spaghetti.",
      "Add hot pasta to the pan with pancetta.",
      "Quickly stir in the egg mixture, adding pasta water as needed."
    ]
  };

  return <RecipeDetail recipe={sampleRecipe} />;
}
