import { useQuery } from "@tanstack/react-query";
import { MealPlan, MealPlanEntry, Recipe } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useRoute } from "wouter";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

type MealPlanWithEntries = MealPlan & {
  entries: (MealPlanEntry & { recipe: Recipe })[];
};

const DAYS_OF_WEEK = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const MEAL_TYPES = ["breakfast", "lunch", "dinner"];

const DAY_LABELS: Record<string, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

const MEAL_LABELS: Record<string, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
};

export default function MealPlanDetail() {
  const [, params] = useRoute("/meal-plans/:id");
  const planId = params?.id ? parseInt(params.id) : null;

  const { data: mealPlan, isLoading } = useQuery<MealPlanWithEntries>({
    queryKey: ["/api/meal-plans", planId],
    enabled: !!planId,
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "beginner":
        return "bg-chart-2 text-white";
      case "vegetarian":
        return "bg-chart-1 text-white";
      case "family":
        return "bg-chart-3 text-white";
      case "healthy":
        return "bg-chart-4 text-white";
      case "quick":
        return "bg-chart-5 text-white";
      case "budget":
        return "bg-primary text-primary-foreground";
      default:
        return "";
    }
  };

  const getRecipeForDayAndMeal = (day: string, mealType: string) => {
    return mealPlan?.entries.find(
      (entry) => entry.day === day && entry.mealType === mealType
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <Skeleton className="h-10 w-64" />
              <Skeleton className="h-9 w-9" />
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (!mealPlan) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-12 text-center">
          <h2 className="font-serif text-2xl font-semibold mb-2">
            Meal plan not found
          </h2>
          <p className="text-muted-foreground mb-6">
            The meal plan you're looking for doesn't exist.
          </p>
          <Link href="/meal-plans">
            <Button>View All Meal Plans</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link href="/meal-plans">
                <Button variant="ghost" size="icon" data-testid="button-back">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="font-serif text-2xl md:text-3xl font-bold" data-testid="text-plan-name">
                    {mealPlan.name}
                  </h1>
                  <Badge className={getCategoryColor(mealPlan.category)}>
                    {mealPlan.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {mealPlan.description}
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {DAYS_OF_WEEK.map((day) => (
            <div key={day}>
              <h2 className="font-serif text-2xl font-semibold mb-4" data-testid={`text-day-${day}`}>
                {DAY_LABELS[day]}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {MEAL_TYPES.map((mealType) => {
                  const entry = getRecipeForDayAndMeal(day, mealType);
                  return (
                    <Card key={mealType} className="p-4" data-testid={`card-meal-${day}-${mealType}`}>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                          {MEAL_LABELS[mealType]}
                        </h3>
                      </div>
                      {entry ? (
                        <div>
                          <Link href={`/recipe/${entry.recipe.id}`}>
                            <h4 className="font-semibold text-base hover:text-primary cursor-pointer mb-2" data-testid={`text-recipe-name-${day}-${mealType}`}>
                              {entry.recipe.title}
                            </h4>
                          </Link>
                          {entry.recipe.tags && entry.recipe.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-3">
                              {entry.recipe.tags.slice(0, 3).map((tag, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                            {entry.recipe.prepTime && (
                              <span>Prep: {entry.recipe.prepTime}</span>
                            )}
                            {entry.recipe.cookTime && (
                              <span>Cook: {entry.recipe.cookTime}</span>
                            )}
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground italic">
                          No meal planned
                        </p>
                      )}
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {mealPlan.entries.length > 0 && (
          <div className="mt-8 flex justify-center">
            <Card className="p-6 max-w-md w-full">
              <div className="text-center">
                <ShoppingCart className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-serif text-xl font-semibold mb-2">
                  Ready to cook this plan?
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Add all recipes to your shopping list to get a combined ingredient list
                </p>
                <Link href="/shopping-list">
                  <Button className="gap-2" data-testid="button-view-shopping-list">
                    <ShoppingCart className="h-4 w-4" />
                    View Shopping List
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
