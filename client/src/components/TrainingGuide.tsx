import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, Play, ChevronRight } from "lucide-react";

export interface GuideStep {
  id: string;
  title: string;
  description: string;
  completed?: boolean;
}

export interface TrainingGuideProps {
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  duration: string;
  steps: GuideStep[];
  videoUrl?: string;
  imageUrl?: string;
  onStepToggle?: (stepId: string) => void;
  onWatchVideo?: () => void;
}

const difficultyLabels = {
  easy: "Iniciante",
  medium: "Intermediário",
  hard: "Avançado",
};

const difficultyColors = {
  easy: "bg-secondary/50 text-secondary-foreground",
  medium: "bg-primary/20 text-primary",
  hard: "bg-destructive/20 text-destructive",
};

export function TrainingGuide({
  title,
  description,
  difficulty,
  duration,
  steps,
  videoUrl,
  imageUrl,
  onStepToggle,
  onWatchVideo,
}: TrainingGuideProps) {
  const completedSteps = steps.filter((s) => s.completed).length;

  return (
    <Card className="overflow-hidden" data-testid="card-training-guide">
      {imageUrl && (
        <div className="relative aspect-video overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
          {videoUrl && (
            <Button
              size="lg"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 gap-2"
              onClick={onWatchVideo}
              data-testid="button-watch-video"
            >
              <Play className="h-5 w-5" />
              Assistir Vídeo
            </Button>
          )}
        </div>
      )}
      <CardHeader>
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <Badge className={difficultyColors[difficulty]}>
            {difficultyLabels[difficulty]}
          </Badge>
          <Badge variant="outline">{duration}</Badge>
        </div>
        <CardTitle>{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Progresso</span>
          <span className="font-medium">
            {completedSteps}/{steps.length} passos
          </span>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-secondary transition-all duration-300"
            style={{
              width: `${(completedSteps / steps.length) * 100}%`,
            }}
          />
        </div>

        <div className="space-y-2">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className="flex items-start gap-3 p-3 rounded-md hover-elevate cursor-pointer"
              onClick={() => onStepToggle?.(step.id)}
              data-testid={`step-${step.id}`}
            >
              {step.completed ? (
                <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
              )}
              <div className="flex-1">
                <p
                  className={`text-sm font-medium ${
                    step.completed ? "line-through text-muted-foreground" : ""
                  }`}
                >
                  {index + 1}. {step.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {step.description}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
