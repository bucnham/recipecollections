import { Recipe } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";

interface CookModeProps {
  recipe: Recipe;
  onClose: () => void;
}

export function CookMode({ recipe, onClose }: CookModeProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);
  const isActiveRef = useRef(true);
  const isRequestingLockRef = useRef(false);
  const releaseHandlerRef = useRef<(() => void) | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const requestWakeLock = async () => {
      if ("wakeLock" in navigator && !isRequestingLockRef.current && isActiveRef.current) {
        isRequestingLockRef.current = true;
        try {
          const lock = await navigator.wakeLock.request("screen");
          
          if (!isActiveRef.current) {
            lock.release();
            isRequestingLockRef.current = false;
            return;
          }
          
          wakeLockRef.current = lock;
          
          toast({
            title: "Cook Mode activated",
            description: "Screen will stay awake while you cook.",
          });

          const handleRelease = () => {
            console.log("Wake lock released");
            wakeLockRef.current = null;
            releaseHandlerRef.current = null;
            
            if (isActiveRef.current && document.visibilityState === "visible") {
              requestWakeLock();
            }
          };

          releaseHandlerRef.current = handleRelease;
          lock.addEventListener("release", handleRelease);
        } catch (err) {
          console.error("Failed to activate screen wake lock:", err);
        } finally {
          isRequestingLockRef.current = false;
        }
      }
    };

    const handleVisibilityChange = () => {
      if (isActiveRef.current && document.visibilityState === "visible" && wakeLockRef.current === null) {
        requestWakeLock();
      }
    };

    requestWakeLock();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isActiveRef.current = false;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (wakeLockRef.current) {
        if (releaseHandlerRef.current) {
          wakeLockRef.current.removeEventListener("release", releaseHandlerRef.current);
          releaseHandlerRef.current = null;
        }
        wakeLockRef.current.release();
        wakeLockRef.current = null;
      }
    };
  }, []);

  const handleClose = () => {
    isActiveRef.current = false;
    if (wakeLockRef.current) {
      if (releaseHandlerRef.current) {
        wakeLockRef.current.removeEventListener("release", releaseHandlerRef.current);
        releaseHandlerRef.current = null;
      }
      wakeLockRef.current.release();
      wakeLockRef.current = null;
    }
    onClose();
  };

  const nextStep = () => {
    if (currentStep < recipe.instructions.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const totalSteps = recipe.instructions.length;

  return (
    <div className="fixed inset-0 z-50 bg-background overflow-y-auto">
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-md border-b">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-serif text-xl font-semibold" data-testid="text-cook-mode-title">
                  {recipe.title}
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Step {currentStep + 1} of {totalSteps}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleClose}
                data-testid="button-exit-cook-mode"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8">
          <div className="max-w-3xl w-full">
            <Card className="p-8 sm:p-12">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-6">
                  {currentStep + 1}
                </div>
                <p className="text-2xl sm:text-3xl leading-relaxed" data-testid="text-cook-mode-instruction">
                  {recipe.instructions[currentStep]}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={previousStep}
                  disabled={currentStep === 0}
                  className="flex-1 gap-2"
                  data-testid="button-previous-step"
                >
                  <ChevronLeft className="h-5 w-5" />
                  Previous
                </Button>
                {currentStep === totalSteps - 1 ? (
                  <Button
                    size="lg"
                    onClick={handleClose}
                    className="flex-1"
                    data-testid="button-finish-cooking"
                  >
                    Finish Cooking
                  </Button>
                ) : (
                  <Button
                    size="lg"
                    onClick={nextStep}
                    className="flex-1 gap-2"
                    data-testid="button-next-step"
                  >
                    Next
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                )}
              </div>
            </Card>

            <div className="mt-8">
              <h3 className="font-semibold text-lg mb-3">Ingredients Needed:</h3>
              <Card className="p-6">
                <ul className="space-y-2">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="text-muted-foreground" data-testid={`ingredient-${index}`}>
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {recipe.instructions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`h-2 rounded-full transition-colors ${
                    index === currentStep
                      ? "bg-primary"
                      : index < currentStep
                      ? "bg-primary/50"
                      : "bg-muted"
                  }`}
                  data-testid={`progress-step-${index}`}
                  aria-label={`Go to step ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
