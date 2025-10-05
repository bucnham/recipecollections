import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users } from "lucide-react";
import { Link } from "wouter";
import { Recipe } from "@shared/schema";

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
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
    <Link href={`/recipe/${recipe.id}`}>
      <Card
        className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer h-full flex flex-col"
        data-testid={`card-recipe-${recipe.id}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={recipe.image}
            alt={`${recipe.title} - finished dish`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {recipe.difficulty && (
            <div className="absolute top-2 right-2">
              <Badge className={getDifficultyColor(recipe.difficulty)}>
                {recipe.difficulty}
              </Badge>
            </div>
          )}
        </div>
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
      </Card>
    </Link>
  );
}
