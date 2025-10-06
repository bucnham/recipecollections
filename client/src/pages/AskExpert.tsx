import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { apiRequest } from "@/lib/queryClient";
import { MessageSquare, CheckCircle, Lock } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const questionSchema = z.object({
  question: z.string().min(10, "Question must be at least 10 characters").max(1000, "Question must be less than 1000 characters"),
});

type QuestionFormData = z.infer<typeof questionSchema>;

export default function AskExpert() {
  const { user } = useAuth();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<QuestionFormData>({
    resolver: zodResolver(questionSchema),
    defaultValues: {
      question: "",
    },
  });

  const submitQuestionMutation = useMutation({
    mutationFn: async (data: QuestionFormData) => {
      const response = await apiRequest("POST", "/api/cooking-questions", data);
      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      form.reset();
    },
  });

  const onSubmit = (data: QuestionFormData) => {
    submitQuestionMutation.mutate(data);
  };

  if (!user?.isPremium) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4 bg-background">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <Lock className="h-6 w-6 text-muted-foreground" />
            </div>
            <CardTitle>Premium Feature</CardTitle>
            <CardDescription>
              Ask an Expert is available to premium members only
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center text-muted-foreground">
            <p>Upgrade to premium to get personalized cooking advice from our experts.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Ask a Cooking Expert</h1>
          <p className="text-muted-foreground">
            Get personalized advice from our team of professional chefs
          </p>
        </div>

        {isSubmitted && (
          <Alert className="mb-6 border-primary bg-primary/10" data-testid="alert-success">
            <CheckCircle className="h-4 w-4 text-primary" />
            <AlertTitle>Thank you!</AlertTitle>
            <AlertDescription>
              We've received your question and will reply soon. Check your email for our response.
            </AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              <CardTitle>Submit Your Question</CardTitle>
            </div>
            <CardDescription>
              Ask about cooking techniques, ingredient substitutions, recipe troubleshooting, or anything else culinary
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="question"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Question</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Example: What's the best way to get crispy chicken skin? I've tried high heat but it always comes out soggy..."
                          className="min-h-[200px]"
                          {...field}
                          data-testid="textarea-question"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={submitQuestionMutation.isPending}
                  data-testid="button-submit-question"
                >
                  {submitQuestionMutation.isPending ? "Submitting..." : "Submit Question"}
                </Button>
              </form>
            </Form>

            {submitQuestionMutation.isError && (
              <Alert className="mt-4 border-destructive" data-testid="alert-error">
                <AlertDescription>
                  Failed to submit your question. Please try again.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <div className="mt-6 space-y-4">
          <h2 className="text-lg font-semibold">Expert Tips</h2>
          <div className="grid gap-3">
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Be specific:</strong> Include details about what you've tried and what went wrong
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Include context:</strong> Mention your skill level, equipment, and dietary restrictions if relevant
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Response time:</strong> Our experts typically respond within 24-48 hours
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
