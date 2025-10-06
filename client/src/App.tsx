// Replit Auth integration - see blueprint:javascript_log_in_with_replit
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Home from "@/pages/Home";
import Landing from "@/pages/Landing";
import MyRecipes from "@/pages/MyRecipes";
import RecipePage from "@/pages/RecipePage";
import ShoppingList from "@/pages/ShoppingList";
import MealPlans from "@/pages/MealPlans";
import MealPlanDetail from "@/pages/MealPlanDetail";
import Videos from "@/pages/Videos";
import AskExpert from "@/pages/AskExpert";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/my-recipes" component={MyRecipes} />
          <Route path="/shopping-list" component={ShoppingList} />
          <Route path="/meal-plans" component={MealPlans} />
          <Route path="/meal-plans/:id" component={MealPlanDetail} />
          <Route path="/videos" component={Videos} />
          <Route path="/ask-expert" component={AskExpert} />
          <Route path="/recipe/:id" component={RecipePage} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
