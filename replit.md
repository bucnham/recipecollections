# Recipe Browsing Application

## Overview
A full-stack recipe browsing application with a database of 17,000+ recipes. Users can browse, search, and filter recipes by title, ingredients, cuisine, and tags.

## Project Architecture

### Database
- PostgreSQL database with 17,050 recipes
- Recipes include:
  - Title, image, ingredients, instructions
  - Tags (vegan, pasta, Italian, etc.)
  - Cuisine, difficulty, prep/cook time, servings
  
### Backend
- Express.js server
- Drizzle ORM for database access
- API endpoints:
  - `GET /api/recipes` - Get all recipes with optional search and tag filters
  - `GET /api/recipes/:id` - Get a specific recipe by ID
  - `POST /api/shopping-list/:recipeId` - Add a recipe to shopping list
  - `DELETE /api/shopping-list/:recipeId` - Remove a recipe from shopping list
  - `GET /api/shopping-list` - Get all recipes in shopping list
  - `GET /api/shopping-list/:recipeId/check` - Check if recipe is in shopping list
  - `DELETE /api/shopping-list` - Clear all recipes from shopping list
  - `POST /api/cooking-questions` - Submit a cooking question (premium users only)
  - `GET /api/cooking-questions` - Get user's submitted questions

### Frontend
- React with TypeScript
- TanStack Query for data fetching
- Wouter for routing
- Tailwind CSS + Shadcn UI components
- Pages:
  - Home (`/`) - Browse recipes with search
  - Recipe Detail (`/recipe/:id`) - View full recipe details with add to shopping list button
  - Shopping List (`/shopping-list`) - View shopping list with combined ingredients
  - My Recipes (`/my-recipes`) - View saved favorite recipes
  - Ask Expert (`/ask-expert`) - Submit cooking questions to experts (premium users only)

## Recent Changes (October 6, 2025)
- Migrated from in-memory storage to PostgreSQL database
- Seeded database with 17,050 recipes:
  - 50 high-quality recipes from DummyJSON API
  - 17,000 generated recipes with realistic structure
- Updated schema with recipe model including all required fields
- Implemented search functionality by title and ingredients
- Updated all frontend components to use database via API
- **Added Replit Auth for user authentication:**
  - Users can sign up and log in using Google, GitHub, email/password, and more
  - Landing page for non-authenticated users
  - Personalized home page for authenticated users
  - Session management with PostgreSQL storage
  - User data persisted in database
- **Added Shopping List feature:**
  - Users can add multiple recipes to their shopping list
  - Intelligent ingredient combining (e.g., "1 cup flour" + "2 cups flour" = "3 cups flour")
  - Shopping list page with checkable ingredients
  - Header badge showing count of recipes in shopping list
  - Add/remove individual recipes or clear all at once
  - Real-time updates across all pages without page reloads
- **Added Meal Plans feature:**
  - Pre-made weekly meal plans organized by category (beginner, vegetarian, family)
  - Weekly grid view showing all 21 meals (7 days × 3 meal types)
  - Category filtering on meal plans list page
  - Database schema with meal_plans and meal_plan_entries tables
  - 3 seeded meal plans with 63 total entries
- **Added Cook Mode:**
  - Full-screen step-by-step recipe view for easy cooking
  - Large, easy-to-read text for instructions
  - Next/Previous navigation between steps
  - Progress indicators showing current step
  - Quick jump to any step by clicking progress dots
  - Ingredients list always visible below instructions
  - Screen Wake Lock API prevents device screen from sleeping
  - Automatically releases wake lock on exit or unmount
- **Added Ask Expert feature (Premium Users):**
  - Premium users can submit cooking questions to experts
  - Simple form with textarea for question input
  - Success message displayed after submission: "Thank you, we'll reply soon"
  - Questions stored in database with user association
  - Access gated by user premium status (isPremium field)
  - Navigation button only visible to premium users
  - Non-premium users see upgrade message when accessing the page

## Data Structure
```typescript
interface Recipe {
  id: number;
  title: string;
  image: string;
  ingredients: string[];
  instructions: string[];
  tags: string[];
  cuisine: string | null;
  prepTime: string | null;
  cookTime: string | null;
  servings: string | null;
  difficulty: string | null;
}
```

## Running the Application
- Start: `npm run dev` (already configured in workflow)
- Database migration: `npm run db:push`
- Seed database: `tsx server/seed.ts` (only needs to be run once)

## Design
- Orange primary color theme
- Playfair Display for headings, Inter for body text
- Dark mode support
- Clean, scannable layout without long introductions
- Responsive grid layout for recipe cards
