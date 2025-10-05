import { useQuery } from "@tanstack/react-query";
import { MealPlan } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { ArrowLeft, Calendar, UtensilsCrossed } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState } from "react";

const CATEGORIES = [
  { value: "all", label: "All Plans" },
  { value: "beginner", label: "Beginner" },
  { value: "vegetarian", label: "Vegetarian" },
  { value: "family", label: "Family" },
  { value: "healthy", label: "Healthy" },
  { value: "quick", label: "Quick" },
  { value: "budget", label: "Budget" },
];

export default function MealPlans() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: mealPlans, isLoading } = useQuery<MealPlan[]>({
    queryKey: ["/api/meal-plans", selectedCategory === "all" ? undefined : selectedCategory],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedCategory !== "all") {
        params.append("category", selectedCategory);
      }
      const response = await fetch(`/api/meal-plans?${params.toString()}`);
      if (!response.ok) {
        throw new Error("Failed to fetch meal plans");
      }
      return response.json();
    },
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

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon" data-testid="button-back">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <h1 className="font-serif text-2xl md:text-3xl font-bold" data-testid="text-page-title">
                  Meal Plans
                </h1>
                <p className="text-sm text-muted-foreground">
                  Pre-made weekly meal plans for every lifestyle
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <Button
                key={category.value}
                variant={selectedCategory === category.value ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.value)}
                data-testid={`button-category-${category.value}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[4/3] w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            ))}
          </div>
        ) : !mealPlans || mealPlans.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="rounded-full bg-muted p-6">
                <Calendar className="h-12 w-12 text-muted-foreground" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold mb-2">No meal plans found</h2>
                <p className="text-muted-foreground mb-6">
                  Try selecting a different category
                </p>
              </div>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mealPlans.map((plan) => (
              <Link key={plan.id} href={`/meal-plans/${plan.id}`}>
                <Card className="overflow-hidden hover-elevate cursor-pointer" data-testid={`card-meal-plan-${plan.id}`}>
                  <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                    {plan.heroImage ? (
                      <img
                        src={plan.heroImage}
                        alt={plan.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <UtensilsCrossed className="h-16 w-16 text-muted-foreground" />
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-serif text-xl font-semibold" data-testid={`text-plan-name-${plan.id}`}>
                        {plan.name}
                      </h3>
                      <Badge className={getCategoryColor(plan.category)}>
                        {plan.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {plan.description}
                    </p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
