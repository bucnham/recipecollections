import { RecipeCard } from "../RecipeCard";
import pasta1 from "@assets/stock_images/delicious_pasta_carb_a0fcc80e.jpg";

export default function RecipeCardExample() {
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
      "200g pancetta",
      "4 eggs",
      "100g Pecorino Romano"
    ],
    steps: [
      "Cook pasta",
      "Fry pancetta",
      "Mix eggs and cheese",
      "Combine everything"
    ]
  };

  return <RecipeCard recipe={sampleRecipe} />;
}
