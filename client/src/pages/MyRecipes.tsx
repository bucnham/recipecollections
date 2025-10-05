import { useQuery } from "@tanstack/react-query";
import { RecipeCard } from "@/components/RecipeCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Recipe } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { useFavorites } from "@/hooks/use-favorites";
import { Heart } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function MyRecipes() {
  const { favorites } = useFavorites();

  const { data: recipes, isLoading } = useQuery<Recipe[]>({
    queryKey: ["/api/recipes/favorites", favorites],
    queryFn: async () => {
      if (favorites.length === 0) return [];
      
      const recipePromises = favorites.map(id =>
        fetch(`/api/recipes/${id}`).then(res => res.json())
      );
      
      return Promise.all(recipePromises);
    },
    enabled: favorites.length > 0,
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="font-serif text-2xl md:text-3xl font-bold">
                My Recipes
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Your saved favorite recipes
              </p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!isLoading && recipes && (
          <div className="mb-6">
            <p className="text-muted-foreground">
              {recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'} saved
            </p>
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[4/3] w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : favorites.length === 0 ? (
          <div className="text-center py-16" data-testid="empty-state">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
              <Heart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="font-serif text-2xl font-semibold mb-3">No Saved Recipes Yet</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Start exploring recipes and save your favorites by clicking the heart icon on any recipe.
            </p>
            <Link href="/">
              <Button size="lg" data-testid="button-browse-recipes">
                Browse Recipes
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes?.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
