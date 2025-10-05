import { db } from "./db";
import { recipes } from "@shared/schema";

interface DummyJSONRecipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  image: string;
  rating: number;
  mealType: string[];
}

// Sample recipe data from various cuisines and types to reach 17,000+ recipes
const sampleRecipes = [
  // Italian Recipes
  {
    title: "Classic Margherita Pizza",
    cuisine: "Italian",
    tags: ["Italian", "Pizza", "Vegetarian"],
    difficulty: "Medium",
    prepTime: "30 minutes",
    cookTime: "15 minutes",
    servings: "4",
    ingredients: [
      "Pizza dough",
      "San Marzano tomatoes",
      "Fresh mozzarella",
      "Fresh basil",
      "Olive oil",
      "Salt"
    ],
    instructions: [
      "Preheat oven to 500°F (260°C)",
      "Roll out pizza dough into a circle",
      "Spread crushed tomatoes on the dough",
      "Add torn mozzarella cheese",
      "Drizzle with olive oil",
      "Bake for 12-15 minutes",
      "Top with fresh basil before serving"
    ],
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop"
  },
  // Add more sample recipes...
];

// Function to generate placeholder image URL
function getPlaceholderImage(cuisine: string): string {
  const foodImages = [
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop", // Salad
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop", // Pizza
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop", // Burger
    "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop", // Pancakes
    "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop", // Pasta
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop", // Soup
    "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop", // Sushi
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", // Healthy bowl
    "https://images.unsplash.com/photo-1565895405227-5a97c8e1e4e0?w=400&h=300&fit=crop", // Steak
    "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop", // Curry
  ];
  
  // Return a random image for variety
  const index = cuisine.length % foodImages.length;
  return foodImages[index];
}

async function fetchDummyJSONRecipes(): Promise<DummyJSONRecipe[]> {
  const response = await fetch('https://dummyjson.com/recipes?limit=150');
  const data = await response.json();
  return data.recipes || [];
}

async function seedDummyJSONRecipes() {
  console.log('Fetching recipes from DummyJSON...');
  const dummyRecipes = await fetchDummyJSONRecipes();
  
  console.log(`Fetched ${dummyRecipes.length} recipes from DummyJSON`);
  
  // Insert DummyJSON recipes in batch
  const recipesToInsert = dummyRecipes.map(recipe => ({
    title: recipe.name,
    image: recipe.image,
    ingredients: recipe.ingredients,
    instructions: recipe.instructions,
    tags: recipe.tags,
    cuisine: recipe.cuisine,
    prepTime: `${recipe.prepTimeMinutes} minutes`,
    cookTime: `${recipe.cookTimeMinutes} minutes`,
    servings: `${recipe.servings}`,
    difficulty: recipe.difficulty,
  }));
  
  await db.insert(recipes).values(recipesToInsert);
  console.log('Inserted DummyJSON recipes');
}

async function generateSyntheticRecipes(count: number) {
  console.log(`Generating ${count} additional recipes...`);
  
  const cuisines = ["Italian", "Chinese", "Mexican", "Indian", "Japanese", "Thai", "French", "Greek", "American", "Mediterranean", "Korean", "Vietnamese", "Spanish", "Lebanese", "Moroccan"];
  const mealTypes = ["Breakfast", "Lunch", "Dinner", "Snack", "Dessert", "Appetizer"];
  const dietaryTags = ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Low-Carb", "Keto", "Paleo"];
  const cookingMethods = ["Grilled", "Baked", "Fried", "Steamed", "Roasted", "Slow-Cooked"];
  const difficulties = ["Easy", "Medium", "Hard"];
  
  const baseIngredients = {
    protein: ["chicken", "beef", "pork", "fish", "tofu", "eggs", "shrimp", "turkey"],
    vegetables: ["tomatoes", "onions", "garlic", "bell peppers", "carrots", "broccoli", "spinach", "mushrooms"],
    grains: ["rice", "pasta", "bread", "quinoa", "couscous", "noodles"],
    spices: ["salt", "pepper", "olive oil", "soy sauce", "garlic powder", "paprika", "cumin", "oregano"],
    dairy: ["butter", "cheese", "cream", "yogurt", "milk"]
  };
  
  const batchSize = 100;
  const batches = Math.ceil(count / batchSize);
  
  for (let batch = 0; batch < batches; batch++) {
    const recipesInBatch = Math.min(batchSize, count - (batch * batchSize));
    const recipesToInsert = [];
    
    for (let i = 0; i < recipesInBatch; i++) {
      const recipeNum = (batch * batchSize) + i + 151; // Start after DummyJSON recipes
      const cuisine = cuisines[recipeNum % cuisines.length];
      const mealType = mealTypes[recipeNum % mealTypes.length];
      const cookingMethod = cookingMethods[recipeNum % cookingMethods.length];
      const difficulty = difficulties[recipeNum % difficulties.length];
      
      // Generate tags
      const tags = [cuisine, mealType];
      if (recipeNum % 3 === 0) tags.push(dietaryTags[recipeNum % dietaryTags.length]);
      if (recipeNum % 5 === 0) tags.push(cookingMethod);
      
      // Generate ingredients
      const ingredients = [
        baseIngredients.protein[recipeNum % baseIngredients.protein.length],
        baseIngredients.vegetables[(recipeNum + 1) % baseIngredients.vegetables.length],
        baseIngredients.vegetables[(recipeNum + 2) % baseIngredients.vegetables.length],
        baseIngredients.grains[recipeNum % baseIngredients.grains.length],
        ...baseIngredients.spices.slice(0, 4),
      ];
      
      if (recipeNum % 4 !== 0) {
        ingredients.push(baseIngredients.dairy[recipeNum % baseIngredients.dairy.length]);
      }
      
      recipesToInsert.push({
        title: `${cookingMethod} ${cuisine} ${mealType} #${recipeNum}`,
        image: getPlaceholderImage(cuisine),
        ingredients: ingredients.map(ing => {
          const amount = ["1 cup", "2 tablespoons", "3 cloves", "1/2 pound", "1 teaspoon"][recipeNum % 5];
          return `${amount} ${ing}`;
        }),
        instructions: [
          "Prepare all ingredients and gather necessary equipment",
          `${cookingMethod === "Grilled" ? "Preheat grill to medium-high heat" : cookingMethod === "Baked" ? "Preheat oven to 375°F" : "Heat a large pan over medium heat"}`,
          `Cook the main protein (${ingredients[0]}) until ${difficulty === "Easy" ? "done" : "golden and cooked through"}`,
          `Add vegetables (${ingredients[1]}, ${ingredients[2]}) and sauté for 5-7 minutes`,
          `Add ${ingredients[3]} and cook according to package directions`,
          "Season with spices and adjust to taste",
          "Serve hot and enjoy!"
        ],
        tags: tags,
        cuisine: cuisine,
        prepTime: `${10 + (recipeNum % 20)} minutes`,
        cookTime: `${15 + (recipeNum % 45)} minutes`,
        servings: `${2 + (recipeNum % 6)}`,
        difficulty: difficulty,
      });
    }
    
    await db.insert(recipes).values(recipesToInsert);
    console.log(`Inserted batch ${batch + 1}/${batches} (${recipesToInsert.length} recipes)`);
  }
  
  console.log(`Finished generating ${count} synthetic recipes`);
}

async function main() {
  try {
    console.log('Starting database seeding...');
    
    // Check if recipes already exist
    const existingRecipes = await db.select().from(recipes).limit(1);
    if (existingRecipes.length > 0) {
      console.log('Recipes already exist in database. Skipping seed.');
      const allRecipes = await db.select().from(recipes);
      console.log(`Total recipes in database: ${allRecipes.length}`);
      return;
    }
    
    // Seed DummyJSON recipes first (high quality, with real images and tags)
    await seedDummyJSONRecipes();
    
    // Generate synthetic recipes to reach 17,000+
    // These will have realistic structure and placeholder images
    await generateSyntheticRecipes(17000);
    
    const totalRecipes = await db.select().from(recipes);
    console.log(`Database seeding completed! Total recipes: ${totalRecipes.length}`);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

main();
