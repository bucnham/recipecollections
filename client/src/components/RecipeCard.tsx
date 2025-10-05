import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, Heart } from "lucide-react";
import { Link } from "wouter";
import { Recipe } from "@shared/schema";
import { useFavorites } from "@/hooks/use-favorites";
import { useState } from "react";

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const saved = isFavorite(recipe.id);
  const [imageError, setImageError] = useState(false);
  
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

  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 h-full flex flex-col relative"
      data-testid={`card-recipe-${recipe.id}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link href={`/recipe/${recipe.id}`}>
          {imageError ? (
            <div className="w-full h-full bg-muted flex items-center justify-center cursor-pointer">
              <div className="text-center p-4">
                <div className="text-4xl mb-2">🍽️</div>
                <p className="text-sm text-muted-foreground">{recipe.title}</p>
              </div>
            </div>
          ) : (
            <img
              src={recipe.image}
              alt={`${recipe.title} - finished dish`}
              className="w-full h-full object-cover cursor-pointer"
              loading="lazy"
              onError={() => setImageError(true)}
            />
          )}
        </Link>
        {recipe.difficulty && (
          <div className="absolute top-2 right-2">
            <Badge className={getDifficultyColor(recipe.difficulty)}>
              {recipe.difficulty}
            </Badge>
          </div>
        )}
        <div className="absolute top-2 left-2">
          <Button
            size="icon"
            variant={saved ? "default" : "outline"}
            className={saved ? "bg-primary/90 backdrop-blur-sm" : "bg-background/90 backdrop-blur-sm"}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(recipe.id);
            }}
            data-testid={`button-save-${recipe.id}`}
          >
            <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
          </Button>
        </div>
      </div>
      <Link href={`/recipe/${recipe.id}`} className="flex-1 flex flex-col">
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-serif text-xl font-semibold mb-2 line-clamp-2">
            {recipe.title}
          </h3>
          {recipe.cuisine && (
            <p className="text-sm text-muted-foreground mb-3">{recipe.cuisine}</p>
          )}
          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-auto">
            {(recipe.prepTime || recipe.cookTime) && (
              <div className="flex items-center gap-1" data-testid={`text-time-${recipe.id}`}>
                <Clock className="h-4 w-4" />
                <span>
                  {recipe.prepTime && recipe.cookTime 
                    ? `${recipe.prepTime} + ${recipe.cookTime}`
                    : recipe.prepTime || recipe.cookTime}
                </span>
              </div>
            )}
            {recipe.servings && (
              <div className="flex items-center gap-1" data-testid={`text-servings-${recipe.id}`}>
                <Users className="h-4 w-4" />
                <span>{recipe.servings}</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </Card>
  );
}
