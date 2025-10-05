import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ChefHat, Heart, Search, BookOpen } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="font-serif text-2xl md:text-3xl font-bold">
              Recipe Collection
            </h1>
            <div className="flex items-center gap-2">
              <Button asChild data-testid="button-login">
                <a href="/api/login">Log In</a>
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="rounded-full bg-primary/10 p-6">
                <ChefHat className="h-16 w-16 text-primary" />
              </div>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Your Personal Recipe Hub
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Discover, save, and organize your favorite recipes all in one place. 
              Create your personal collection and never lose a recipe again.
            </p>

            <Button size="lg" className="text-lg px-8" asChild data-testid="button-get-started">
              <a href="/api/login">Get Started</a>
            </Button>
          </div>
        </section>

        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="flex justify-center mb-4">
                  <div className="rounded-full bg-primary/10 p-4">
                    <Search className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold text-xl mb-2">Discover Recipes</h3>
                <p className="text-muted-foreground">
                  Browse through a curated collection of delicious recipes from various cuisines
                </p>
              </div>

              <div className="text-center p-6">
                <div className="flex justify-center mb-4">
                  <div className="rounded-full bg-primary/10 p-4">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold text-xl mb-2">Save Favorites</h3>
                <p className="text-muted-foreground">
                  Mark your favorite recipes and access them anytime from your personal collection
                </p>
              </div>

              <div className="text-center p-6">
                <div className="flex justify-center mb-4">
                  <div className="rounded-full bg-primary/10 p-4">
                    <BookOpen className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold text-xl mb-2">Stay Organized</h3>
                <p className="text-muted-foreground">
                  Keep all your recipes organized and easily searchable in one convenient location
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              Ready to start cooking?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Sign up now and unlock access to your personal recipe collection
            </p>
            <Button size="lg" className="text-lg px-8" asChild data-testid="button-sign-up">
              <a href="/api/login">Sign Up Now</a>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
