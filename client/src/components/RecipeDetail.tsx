import { Recipe } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Clock, Users, ChefHat, Heart, ShoppingCart, Play } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { useFavorites } from "@/hooks/use-favorites";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { CookMode } from "./CookMode";

interface RecipeDetailProps {
  recipe: Recipe;
}

export function RecipeDetail({ recipe }: RecipeDetailProps) {
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());
  const [imageError, setImageError] = useState(false);
  const [cookModeActive, setCookModeActive] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorites();
  const saved = isFavorite(recipe.id);
  const { toast } = useToast();

  const { data: shoppingListCheck } = useQuery<{ isInList: boolean }>({
    queryKey: ["/api/shopping-list", recipe.id, "check"],
    queryFn: async () => {
      const response = await fetch(`/api/shopping-list/${recipe.id}/check`);
      if (!response.ok) return { isInList: false };
      return response.json();
    },
  });

  const addToShoppingListMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", `/api/shopping-list/${recipe.id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/shopping-list"], exact: false });
      toast({
        title: "Added to shopping list",
        description: `${recipe.title} has been added to your shopping list.`,
      });
    },
  });

  const removeFromShoppingListMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", `/api/shopping-list/${recipe.id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/shopping-list"], exact: false });
      toast({
        title: "Removed from shopping list",
        description: `${recipe.title} has been removed from your shopping list.`,
      });
    },
  });

  const inShoppingList = shoppingListCheck?.isInList || false;
  
  const getDifficultyColor = (difficulty: string | null) => {
    if (!difficulty) return "";
    
    switch (difficulty) {
      case "Easy":
        return "bg-chart-2 text-white";
      case "Medium":
        return "bg-chart-3 text-white";
      case "Hard":
        return "bg-chart-4 text-white";
      default:
        return "";
    }
  };

  const toggleIngredient = (index: number) => {
    const newChecked = new Set(checkedIngredients);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedIngredients(newChecked);
  };

  if (cookModeActive) {
    return <CookMode recipe={recipe} onClose={() => setCookModeActive(false)} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        {imageError ? (
          <div className="w-full h-96 bg-muted flex items-center justify-center rounded-xl">
            <div className="text-center p-8">
              <div className="text-6xl mb-4">🍽️</div>
              <p className="text-xl text-muted-foreground">{recipe.title}</p>
            </div>
          </div>
        ) : (
          <img
            src={recipe.image}
            alt={`${recipe.title} - finished dish`}
            className="w-full max-h-96 object-cover rounded-xl"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      <div className="mb-6">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
          <h1 className="font-serif text-3xl md:text-4xl font-bold" data-testid="text-recipe-title">
            {recipe.title}
          </h1>
          <div className="flex flex-wrap gap-2">
            <Button
              size="lg"
              variant="default"
              onClick={() => setCookModeActive(true)}
              data-testid="button-cook-mode"
              className="gap-2"
            >
              <Play className="h-5 w-5" />
              Cook Mode
            </Button>
            <Button
              size="lg"
              variant={inShoppingList ? "default" : "outline"}
              onClick={() => {
                if (inShoppingList) {
                  removeFromShoppingListMutation.mutate();
                } else {
                  addToShoppingListMutation.mutate();
                }
              }}
              disabled={addToShoppingListMutation.isPending || removeFromShoppingListMutation.isPending}
              data-testid="button-shopping-list"
              className="gap-2"
            >
              <ShoppingCart className={`h-5 w-5 ${inShoppingList ? "fill-current" : ""}`} />
              {inShoppingList ? "In Shopping List" : "Add to Shopping List"}
            </Button>
            <Button
              size="lg"
              variant={saved ? "default" : "outline"}
              onClick={() => toggleFavorite(recipe.id)}
              data-testid="button-save-recipe"
              className="gap-2"
            >
              <Heart className={`h-5 w-5 ${saved ? "fill-current" : ""}`} />
              {saved ? "Saved" : "Save Recipe"}
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
          {recipe.cuisine && <span className="text-lg">{recipe.cuisine}</span>}
          {recipe.difficulty && (
            <Badge className={getDifficultyColor(recipe.difficulty)}>
              {recipe.difficulty}
            </Badge>
          )}
          {recipe.tags && recipe.tags.length > 0 && (
            <>
              {recipe.tags.map((tag, index) => (
                <Badge key={index} variant="outline">
                  {tag}
                </Badge>
              ))}
            </>
          )}
        </div>
      </div>

      {(recipe.prepTime || recipe.cookTime || recipe.servings) && (
        <Card className="p-6 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {recipe.prepTime && (
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Prep Time</div>
                  <div className="font-semibold" data-testid="text-prep-time">{recipe.prepTime}</div>
                </div>
              </div>
            )}
            {recipe.cookTime && (
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <ChefHat className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Cook Time</div>
                  <div className="font-semibold" data-testid="text-cook-time">{recipe.cookTime}</div>
                </div>
              </div>
            )}
            {recipe.servings && (
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Servings</div>
                  <div className="font-semibold" data-testid="text-servings">{recipe.servings}</div>
                </div>
              </div>
            )}
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card className="p-6 lg:sticky lg:top-4">
            <h2 className="font-serif text-2xl font-semibold mb-4">Ingredients</h2>
            <Separator className="mb-4" />
            <ul className="space-y-3">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Checkbox
                    id={`ingredient-${index}`}
                    checked={checkedIngredients.has(index)}
                    onCheckedChange={() => toggleIngredient(index)}
                    data-testid={`checkbox-ingredient-${index}`}
                  />
                  <label
                    htmlFor={`ingredient-${index}`}
                    className={`cursor-pointer flex-1 ${
                      checkedIngredients.has(index)
                        ? "line-through text-muted-foreground"
                        : ""
                    }`}
                  >
                    {ingredient}
                  </label>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-serif text-2xl font-semibold mb-4">Instructions</h2>
          <Separator className="mb-6" />
          <ol className="space-y-6">
            {recipe.instructions.map((instruction, index) => (
              <li key={index} className="flex gap-4" data-testid={`step-${index}`}>
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                  {index + 1}
                </div>
                <p className="flex-1 pt-2 leading-relaxed">{instruction}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
