import { useQuery, useMutation } from "@tanstack/react-query";
import { Recipe } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { combineIngredients, formatIngredient } from "@/lib/ingredientParser";
import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Trash2, ShoppingCart, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Skeleton } from "@/components/ui/skeleton";

export default function ShoppingList() {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const { data: recipes, isLoading } = useQuery<Recipe[]>({
    queryKey: ["/api/shopping-list"],
  });

  const clearMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", "/api/shopping-list");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/shopping-list"], exact: false });
    },
  });

  const removeRecipeMutation = useMutation({
    mutationFn: async (recipeId: number) => {
      await apiRequest("DELETE", `/api/shopping-list/${recipeId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/shopping-list"], exact: false });
    },
  });

  const toggleItem = (index: number) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedItems(newChecked);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <Skeleton className="h-8 w-48" />
              <div className="flex items-center gap-2">
                <Skeleton className="h-9 w-24" />
                <Skeleton className="h-9 w-9" />
              </div>
            </div>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </main>
      </div>
    );
  }

  const allIngredients = recipes?.flatMap(r => r.ingredients) || [];
  const combinedIngredients = combineIngredients(allIngredients);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon" data-testid="button-back">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <h1 className="font-serif text-2xl md:text-3xl font-bold">Shopping List</h1>
                <p className="text-sm text-muted-foreground">
                  {recipes?.length || 0} {recipes?.length === 1 ? 'recipe' : 'recipes'} selected
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {recipes && recipes.length > 0 && (
                <Button
                  variant="outline"
                  onClick={() => clearMutation.mutate()}
                  disabled={clearMutation.isPending}
                  data-testid="button-clear-list"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear All
                </Button>
              )}
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!recipes || recipes.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="rounded-full bg-muted p-6">
                <ShoppingCart className="h-12 w-12 text-muted-foreground" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold mb-2">Your shopping list is empty</h2>
                <p className="text-muted-foreground mb-6">
                  Add recipes to generate a combined ingredient list
                </p>
                <Link href="/">
                  <Button data-testid="button-browse-recipes">
                    Browse Recipes
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ) : (
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-xl font-semibold mb-4">Combined Ingredients</h2>
              <Card className="p-6">
                <div className="space-y-3">
                  {combinedIngredients.map((ingredient, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Checkbox
                        id={`ingredient-${index}`}
                        checked={checkedItems.has(index)}
                        onCheckedChange={() => toggleItem(index)}
                        className="mt-1"
                        data-testid={`checkbox-ingredient-${index}`}
                      />
                      <label
                        htmlFor={`ingredient-${index}`}
                        className={`flex-1 text-sm cursor-pointer ${
                          checkedItems.has(index) ? 'line-through text-muted-foreground' : ''
                        }`}
                        data-testid={`text-ingredient-${index}`}
                      >
                        {formatIngredient(ingredient)}
                      </label>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Separator />

            <div>
              <h2 className="font-serif text-xl font-semibold mb-4">Recipes</h2>
              <div className="space-y-3">
                {recipes.map((recipe) => (
                  <Card key={recipe.id} className="p-4" data-testid={`card-recipe-${recipe.id}`}>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <Link href={`/recipe/${recipe.id}`}>
                          <h3 className="font-semibold hover:text-primary cursor-pointer">
                            {recipe.title}
                          </h3>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          {recipe.ingredients.length} ingredients
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeRecipeMutation.mutate(recipe.id)}
                        disabled={removeRecipeMutation.isPending}
                        data-testid={`button-remove-${recipe.id}`}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
