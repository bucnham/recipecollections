import { useState } from "react";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { RecipeCard } from "@/components/RecipeCard";
import { SearchBar } from "@/components/SearchBar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Recipe } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Heart, LogOut, ShoppingCart, Calendar, Video, MessageSquare, Lock } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorites";
import { useAuth } from "@/hooks/useAuth";

interface RecipesResponse {
  recipes: Recipe[];
  total: number;
  limit: number;
  offset: number;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const { favorites } = useFavorites();
  const { user } = useAuth();
  const limit = 100;

  const { data: shoppingListRecipes } = useQuery<Recipe[]>({
    queryKey: ["/api/shopping-list"],
  });

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery<RecipesResponse>({
    queryKey: ["/api/recipes", searchQuery],
    queryFn: async ({ pageParam = 0 }) => {
      const params = new URLSearchParams();
      if (searchQuery) {
        params.append("search", searchQuery);
      }
      params.append("limit", limit.toString());
      params.append("offset", (pageParam as number).toString());
      
      const response = await fetch(`/api/recipes?${params.toString()}`);
      if (!response.ok) {
        throw new Error("Failed to fetch recipes");
      }
      return response.json();
    },
    getNextPageParam: (lastPage) => {
      const nextOffset = lastPage.offset + lastPage.limit;
      return nextOffset < lastPage.total ? nextOffset : undefined;
    },
    initialPageParam: 0,
  });

  const recipes = data?.pages.flatMap(page => page.recipes) || [];
  const total = data?.pages[0]?.total || 0;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="font-serif text-2xl md:text-3xl font-bold">
                Recipe Collection
              </h1>
              {user && (
                <p className="text-sm text-muted-foreground mt-1" data-testid="text-user-greeting">
                  Welcome back, {user.firstName || user.email || 'Chef'}!
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Link href="/meal-plans">
                <Button variant="outline" className="gap-2" data-testid="button-meal-plans">
                  <Calendar className="h-4 w-4" />
                  <span className="hidden sm:inline">Meal Plans</span>
                </Button>
              </Link>
              <Link href="/videos">
                <Button variant="outline" className="gap-2" data-testid="button-videos">
                  {user?.isPremium ? <Video className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                  <span className="hidden sm:inline">Classes</span>
                </Button>
              </Link>
              {user?.isPremium && (
                <Link href="/ask-expert">
                  <Button variant="outline" className="gap-2" data-testid="button-ask-expert">
                    <MessageSquare className="h-4 w-4" />
                    <span className="hidden sm:inline">Ask Expert</span>
                  </Button>
                </Link>
              )}
              <Link href="/shopping-list">
                <Button variant="outline" className="gap-2" data-testid="button-shopping-list">
                  <ShoppingCart className="h-4 w-4" />
                  <span className="hidden sm:inline">Shopping List</span>
                  {shoppingListRecipes && shoppingListRecipes.length > 0 && (
                    <span className="ml-1 px-2 py-0.5 text-xs bg-primary text-primary-foreground rounded-full">
                      {shoppingListRecipes.length}
                    </span>
                  )}
                </Button>
              </Link>
              <Link href="/my-recipes">
                <Button variant="outline" className="gap-2" data-testid="button-my-recipes">
                  <Heart className="h-4 w-4" />
                  <span className="hidden sm:inline">My Recipes</span>
                  {favorites.length > 0 && (
                    <span className="ml-1 px-2 py-0.5 text-xs bg-primary text-primary-foreground rounded-full">
                      {favorites.length}
                    </span>
                  )}
                </Button>
              </Link>
              <Button variant="ghost" asChild data-testid="button-logout">
                <a href="/api/logout" className="gap-2">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Log Out</span>
                </a>
              </Button>
              <ThemeToggle />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!isLoading && (
          <div className="mb-6">
            <p className="text-muted-foreground">
              Showing {recipes.length} of {total} {total === 1 ? 'recipe' : 'recipes'}
            </p>
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[4/3] w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>

            {recipes.length === 0 && !isLoading && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  No recipes found matching "{searchQuery}"
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Try searching for something else
                </p>
              </div>
            )}

            {hasNextPage && (
              <div className="flex justify-center mt-12">
                <Button 
                  onClick={() => fetchNextPage()}
                  disabled={isFetchingNextPage}
                  size="lg"
                  data-testid="button-load-more"
                >
                  {isFetchingNextPage ? "Loading..." : `Load More Recipes (${total - recipes.length} remaining)`}
                </Button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
