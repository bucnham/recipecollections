import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Clock, Target, Lock, Crown } from "lucide-react";
import type { Video } from "@shared/schema";

const categoryLabels: Record<string, string> = {
  knife_skills: "Knife Skills",
  cooking_basics: "Cooking Basics",
  prep_techniques: "Prep Techniques",
  baking_basics: "Baking Basics",
  sauce_making: "Sauce Making",
};

const categoryDescriptions: Record<string, string> = {
  knife_skills: "Master essential knife techniques for safer, faster food preparation",
  cooking_basics: "Learn fundamental cooking methods every home cook should know",
  prep_techniques: "Professional prep techniques to streamline your cooking",
  baking_basics: "Essential baking skills for perfect results every time",
  sauce_making: "Classic sauce techniques to elevate your dishes",
};

function YouTubeEmbed({ youtubeId, title, isLocked }: { youtubeId: string; title: string; isLocked: boolean }) {
  return (
    <div className="relative w-full overflow-hidden rounded-t-md" style={{ paddingBottom: "56.25%" }}>
      <iframe
        src={`https://www.youtube.com/embed/${youtubeId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
        className={`absolute top-0 left-0 w-full h-full border-0 ${isLocked ? 'blur-sm' : ''}`}
        data-testid={`video-iframe-${youtubeId}`}
      />
      {isLocked && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="text-center space-y-2">
            <Lock className="h-12 w-12 text-white mx-auto" />
            <p className="text-white font-semibold text-sm">Premium Feature</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Videos() {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const isPremium = Boolean(user?.isPremium);

  const { data: videos = [], isLoading } = useQuery<Video[]>({
    queryKey: ["/api/videos", selectedCategory === "all" ? undefined : selectedCategory],
    enabled: true,
  });

  const categories = Object.keys(categoryLabels);

  const filteredVideos = selectedCategory === "all" 
    ? videos 
    : videos.filter(video => video.category === selectedCategory);

  const videosByCategory = categories.reduce((acc, category) => {
    acc[category] = videos.filter(v => v.category === category);
    return acc;
  }, {} as Record<string, Video[]>);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground">Loading videos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <h1 className="text-4xl font-playfair font-bold" data-testid="text-page-title">
            Advanced Cooking Classes
          </h1>
          <Badge variant="default" className="flex items-center gap-1 px-3 py-1" data-testid="badge-premium">
            <Crown className="h-4 w-4" />
            PREMIUM
          </Badge>
        </div>
        <p className="text-muted-foreground text-lg">
          Step-by-step video tutorials taught by professional chefs
        </p>
      </div>

      {!isPremium && (
        <Alert className="mb-6 border-primary bg-primary/10" data-testid="alert-premium-upgrade">
          <Lock className="h-4 w-4 text-primary" />
          <AlertTitle>Premium Feature Required</AlertTitle>
          <AlertDescription>
            Upgrade to premium to unlock access to all advanced cooking classes taught by professional chefs. Learn knife skills, cooking techniques, and more.
          </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-wrap gap-2 mb-8">
        <Button
          variant={selectedCategory === "all" ? "default" : "outline"}
          onClick={() => setSelectedCategory("all")}
          data-testid="button-category-all"
        >
          All Videos ({videos.length})
        </Button>
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
            data-testid={`button-category-${category}`}
          >
            {categoryLabels[category]} ({videosByCategory[category]?.length || 0})
          </Button>
        ))}
      </div>

      {selectedCategory === "all" ? (
        <div className="space-y-12">
          {categories.map((category) => {
            const categoryVideos = videosByCategory[category] || [];
            if (categoryVideos.length === 0) return null;

            return (
              <div key={category} className="space-y-4">
                <div className="border-b pb-3">
                  <h2 className="text-2xl font-playfair font-bold mb-1" data-testid={`text-category-${category}`}>
                    {categoryLabels[category]}
                  </h2>
                  <p className="text-muted-foreground">
                    {categoryDescriptions[category]}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryVideos.map((video) => (
                    <Card key={video.id} className="overflow-hidden" data-testid={`card-video-${video.id}`}>
                      <YouTubeEmbed youtubeId={video.youtubeId} title={video.title} isLocked={!isPremium} />
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-lg mb-2 line-clamp-2" data-testid={`text-video-title-${video.id}`}>
                          {video.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2" data-testid={`text-video-description-${video.id}`}>
                          {video.description}
                        </p>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          {video.duration && (
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span data-testid={`text-video-duration-${video.id}`}>{video.duration}</span>
                            </div>
                          )}
                          {video.difficulty && (
                            <div className="flex items-center gap-1">
                              <Target className="h-4 w-4" />
                              <Badge variant="secondary" className="text-xs" data-testid={`badge-video-difficulty-${video.id}`}>
                                {video.difficulty}
                              </Badge>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="border-b pb-3">
            <h2 className="text-2xl font-playfair font-bold mb-1" data-testid={`text-category-${selectedCategory}`}>
              {categoryLabels[selectedCategory]}
            </h2>
            <p className="text-muted-foreground">
              {categoryDescriptions[selectedCategory]}
            </p>
          </div>
          {filteredVideos.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No videos found in this category.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video) => (
                <Card key={video.id} className="overflow-hidden" data-testid={`card-video-${video.id}`}>
                  <YouTubeEmbed youtubeId={video.youtubeId} title={video.title} isLocked={!isPremium} />
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2" data-testid={`text-video-title-${video.id}`}>
                      {video.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2" data-testid={`text-video-description-${video.id}`}>
                      {video.description}
                    </p>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      {video.duration && (
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span data-testid={`text-video-duration-${video.id}`}>{video.duration}</span>
                        </div>
                      )}
                      {video.difficulty && (
                        <div className="flex items-center gap-1">
                          <Target className="h-4 w-4" />
                          <Badge variant="secondary" className="text-xs" data-testid={`badge-video-difficulty-${video.id}`}>
                            {video.difficulty}
                          </Badge>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
