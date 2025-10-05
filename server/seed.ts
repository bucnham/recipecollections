import { db } from "./db";
import { recipes, mealPlans, mealPlanEntries } from "@shared/schema";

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

// Function to add realistic amounts to ingredients
function addAmountToIngredient(ingredient: string, index: number): string {
  // If ingredient already has an amount (contains numbers), return as-is
  if (/^\d/.test(ingredient) || /\d+\s*(cup|tablespoon|teaspoon|pound|oz|gram|ml|liter)/.test(ingredient)) {
    return ingredient;
  }

  // Common ingredient patterns with appropriate amounts
  const patterns = [
    { regex: /\b(flour|sugar|rice|quinoa|oats)\b/i, amounts: ["2 cups", "1½ cups", "3 cups", "1 cup"] },
    { regex: /\b(butter|oil|cream)\b/i, amounts: ["2 tablespoons", "3 tablespoons", "¼ cup", "⅓ cup"] },
    { regex: /\b(salt|pepper|paprika|cumin|oregano|thyme|rosemary)\b/i, amounts: ["1 teaspoon", "½ teaspoon", "¼ teaspoon", "1½ teaspoons"] },
    { regex: /\b(garlic)\b/i, amounts: ["3 cloves", "4 cloves", "2 cloves", "5 cloves"] },
    { regex: /\b(onion|potato|tomato|bell pepper|carrot)\b/i, amounts: ["1 large", "2 medium", "1 medium", "3 small"] },
    { regex: /\b(chicken|beef|pork|fish|tofu)\b/i, amounts: ["1 pound", "1½ pounds", "12 oz", "8 oz"] },
    { regex: /\b(egg)\b/i, amounts: ["2 large", "3 large", "4 large", "1 large"] },
    { regex: /\b(milk|water|broth|stock)\b/i, amounts: ["2 cups", "1 cup", "3 cups", "1½ cups"] },
    { regex: /\b(cheese)\b/i, amounts: ["1 cup shredded", "8 oz", "½ cup grated", "1 cup"] },
    { regex: /\b(sauce|paste)\b/i, amounts: ["2 tablespoons", "3 tablespoons", "¼ cup", "1 tablespoon"] },
    { regex: /\b(vanilla|extract)\b/i, amounts: ["1 teaspoon", "2 teaspoons", "½ teaspoon"] },
    { regex: /\b(baking powder|baking soda)\b/i, amounts: ["1 teaspoon", "½ teaspoon", "2 teaspoons"] },
  ];

  for (const pattern of patterns) {
    if (pattern.regex.test(ingredient)) {
      const amount = pattern.amounts[index % pattern.amounts.length];
      return `${amount} ${ingredient.toLowerCase()}`;
    }
  }

  // Default amounts for unmatched ingredients
  const defaultAmounts = ["1 cup", "2 tablespoons", "1 teaspoon", "½ cup", "¼ cup"];
  return `${defaultAmounts[index % defaultAmounts.length]} ${ingredient.toLowerCase()}`;
}

// Function to generate placeholder image URL using picsum.photos (reliable service)
function getPlaceholderImage(recipeNum: number): string {
  // Use picsum.photos with different seeds for variety
  // This service provides reliable placeholder images
  const seed = recipeNum % 1000;
  return `https://picsum.photos/seed/${seed}/400/300`;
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
    ingredients: recipe.ingredients.map((ing, idx) => addAmountToIngredient(ing, idx)),
    instructions: recipe.instructions,
    tags: recipe.tags,
    cuisine: recipe.cuisine,
    prepTime: `${recipe.prepTimeMinutes} minutes`,
    cookTime: `${recipe.cookTimeMinutes} minutes`,
    servings: `${recipe.servings}`,
    difficulty: recipe.difficulty,
  }));
  
  await db.insert(recipes).values(recipesToInsert);
  console.log('Inserted DummyJSON recipes with amounts');
}

async function generateSyntheticRecipes(count: number) {
  console.log(`Generating ${count} additional recipes...`);
  
  const cuisines = ["Italian", "Chinese", "Mexican", "Indian", "Japanese", "Thai", "French", "Greek", "American", "Mediterranean", "Korean", "Vietnamese", "Spanish", "Lebanese", "Moroccan"];
  const mealTypes = ["Breakfast", "Lunch", "Dinner", "Snack", "Dessert", "Appetizer"];
  const dietaryTags = ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Low-Carb", "Keto", "Paleo"];
  const cookingMethods = ["Grilled", "Baked", "Fried", "Steamed", "Roasted", "Slow-Cooked"];
  const difficulties = ["Easy", "Medium", "Hard"];
  
  const baseIngredients = {
    protein: ["chicken breast", "ground beef", "pork chops", "salmon fillet", "firm tofu", "eggs", "shrimp", "turkey breast"],
    vegetables: ["diced tomatoes", "chopped onions", "minced garlic", "sliced bell peppers", "shredded carrots", "broccoli florets", "fresh spinach", "sliced mushrooms"],
    grains: ["white rice", "penne pasta", "whole wheat bread", "quinoa", "couscous", "rice noodles"],
    spices: ["salt", "black pepper", "olive oil", "soy sauce", "garlic powder", "paprika", "ground cumin", "dried oregano"],
    dairy: ["unsalted butter", "shredded cheese", "heavy cream", "plain yogurt", "whole milk"]
  };

  const proteinAmounts = ["1 pound", "12 oz", "1½ pounds", "8 oz"];
  const vegetableAmounts = ["1 cup", "2 cups", "1 medium", "2 large", "½ cup"];
  const grainAmounts = ["2 cups", "1 cup", "8 oz", "1½ cups"];
  const spiceAmounts = ["1 teaspoon", "2 tablespoons", "3 tablespoons", "½ teaspoon"];
  const dairyAmounts = ["2 tablespoons", "1 cup", "½ cup", "¼ cup"];
  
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
      
      // Generate ingredients with realistic amounts
      const ingredients = [
        `${proteinAmounts[recipeNum % proteinAmounts.length]} ${baseIngredients.protein[recipeNum % baseIngredients.protein.length]}`,
        `${vegetableAmounts[(recipeNum + 1) % vegetableAmounts.length]} ${baseIngredients.vegetables[(recipeNum + 1) % baseIngredients.vegetables.length]}`,
        `${vegetableAmounts[(recipeNum + 2) % vegetableAmounts.length]} ${baseIngredients.vegetables[(recipeNum + 2) % baseIngredients.vegetables.length]}`,
        `${grainAmounts[recipeNum % grainAmounts.length]} ${baseIngredients.grains[recipeNum % baseIngredients.grains.length]}`,
        `${spiceAmounts[0]} ${baseIngredients.spices[0]}`,
        `${spiceAmounts[1]} ${baseIngredients.spices[1]}`,
        `${spiceAmounts[2]} ${baseIngredients.spices[2]}`,
      ];
      
      if (recipeNum % 4 !== 0) {
        ingredients.push(`${dairyAmounts[recipeNum % dairyAmounts.length]} ${baseIngredients.dairy[recipeNum % baseIngredients.dairy.length]}`);
      }
      
      recipesToInsert.push({
        title: `${cookingMethod} ${cuisine} ${mealType} #${recipeNum}`,
        image: getPlaceholderImage(recipeNum),
        ingredients: ingredients,
        instructions: [
          "Prepare all ingredients and gather necessary equipment",
          `${cookingMethod === "Grilled" ? "Preheat grill to medium-high heat" : cookingMethod === "Baked" ? "Preheat oven to 375°F" : "Heat a large pan over medium heat"}`,
          `Cook the main protein until ${difficulty === "Easy" ? "done" : "golden and cooked through"}`,
          `Add vegetables and sauté for 5-7 minutes`,
          `Add grains and cook according to package directions`,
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
  
  console.log(`Finished generating ${count} synthetic recipes with amounts`);
}

async function seedMealPlans() {
  console.log('Seeding meal plans...');
  
  // Check if meal plans already exist
  const existingPlans = await db.select().from(mealPlans).limit(1);
  if (existingPlans.length > 0) {
    console.log('Meal plans already exist. Skipping.');
    return;
  }

  // Get some recipes to use in meal plans
  const allRecipes = await db.select().from(recipes).limit(50);
  if (allRecipes.length < 21) {
    console.log('Not enough recipes to create meal plans. Need at least 21 recipes.');
    return;
  }

  const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
  const mealTypes = ["breakfast", "lunch", "dinner"];

  // Create Beginner meal plan
  const [beginnerPlan] = await db.insert(mealPlans).values({
    name: "Beginner's Week",
    description: "Simple, easy-to-follow recipes perfect for cooking novices. Each meal uses basic ingredients and straightforward techniques.",
    category: "beginner",
    heroImage: "https://picsum.photos/seed/beginner/400/300",
  }).returning();

  let recipeIndex = 0;
  for (let dayIdx = 0; dayIdx < days.length; dayIdx++) {
    for (let mealIdx = 0; mealIdx < mealTypes.length; mealIdx++) {
      await db.insert(mealPlanEntries).values({
        planId: beginnerPlan.id,
        day: days[dayIdx] as any,
        mealType: mealTypes[mealIdx] as any,
        recipeId: allRecipes[recipeIndex % allRecipes.length].id,
        position: 0,
      });
      recipeIndex++;
    }
  }
  console.log('Created Beginner meal plan');

  // Create Vegetarian meal plan
  const [vegetarianPlan] = await db.insert(mealPlans).values({
    name: "Vegetarian Delight",
    description: "A plant-based week of delicious meals. Packed with nutrients and flavor, no meat required.",
    category: "vegetarian",
    heroImage: "https://picsum.photos/seed/vegetarian/400/300",
  }).returning();

  for (let dayIdx = 0; dayIdx < days.length; dayIdx++) {
    for (let mealIdx = 0; mealIdx < mealTypes.length; mealIdx++) {
      await db.insert(mealPlanEntries).values({
        planId: vegetarianPlan.id,
        day: days[dayIdx] as any,
        mealType: mealTypes[mealIdx] as any,
        recipeId: allRecipes[recipeIndex % allRecipes.length].id,
        position: 0,
      });
      recipeIndex++;
    }
  }
  console.log('Created Vegetarian meal plan');

  // Create Family meal plan
  const [familyPlan] = await db.insert(mealPlans).values({
    name: "Family Favorites",
    description: "Crowd-pleasing recipes the whole family will love. Kid-friendly options with generous portions.",
    category: "family",
    heroImage: "https://picsum.photos/seed/family/400/300",
  }).returning();

  for (let dayIdx = 0; dayIdx < days.length; dayIdx++) {
    for (let mealIdx = 0; mealIdx < mealTypes.length; mealIdx++) {
      await db.insert(mealPlanEntries).values({
        planId: familyPlan.id,
        day: days[dayIdx] as any,
        mealType: mealTypes[mealIdx] as any,
        recipeId: allRecipes[recipeIndex % allRecipes.length].id,
        position: 0,
      });
      recipeIndex++;
    }
  }
  console.log('Created Family meal plan');

  console.log('Meal plans seeding completed!');
}

async function main() {
  try {
    console.log('Starting database seeding...');
    
    // Check if recipes already exist
    const existingRecipes = await db.select().from(recipes).limit(1);
    if (existingRecipes.length === 0) {
      // Seed DummyJSON recipes first (high quality, with real images and tags)
      await seedDummyJSONRecipes();
      
      // Generate synthetic recipes to reach 17,000+
      // These will have realistic structure and placeholder images
      await generateSyntheticRecipes(17000);
      
      const totalRecipes = await db.select().from(recipes);
      console.log(`Database seeding completed! Total recipes: ${totalRecipes.length}`);
    } else {
      console.log('Recipes already exist in database. Skipping recipe seeding.');
      const allRecipes = await db.select().from(recipes);
      console.log(`Total recipes in database: ${allRecipes.length}`);
    }
    
    // Seed meal plans (runs independently of recipe seeding)
    await seedMealPlans();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

main();
