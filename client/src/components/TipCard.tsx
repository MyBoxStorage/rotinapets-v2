import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";

export interface Tip {
  id: string;
  title: string;
  summary: string;
  category: "mental" | "physical" | "productivity" | "pets";
  imageUrl?: string;
  slug?: string;
}

interface TipCardProps {
  tip: Tip;
  onClick?: () => void;
}

const categoryLabels = {
  mental: "Bem-estar Mental",
  physical: "Saúde Física",
  productivity: "Produtividade",
  pets: "Cuidados com Pets",
};

const categoryColors = {
  mental: "bg-accent/50 text-accent-foreground",
  physical: "bg-secondary/50 text-secondary-foreground",
  productivity: "bg-primary/10 text-primary",
  pets: "bg-[hsl(var(--dog-primary))]/20 text-foreground",
};

export function TipCard({ tip, onClick }: TipCardProps) {
  const CardWrapper = ({ children }: { children: React.ReactNode }) => {
    if (tip.slug) {
      return (
        <Link href={`/blog/${tip.slug}`} className="block">
          {children}
        </Link>
      );
    }
    return <>{children}</>;
  };

  return (
    <CardWrapper>
      <Card className="hover-elevate group h-full" data-testid={`card-tip-${tip.id}`}>
        {tip.imageUrl && (
          <div className="aspect-video w-full overflow-hidden rounded-t-md">
            <img
              src={tip.imageUrl}
              alt={tip.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Badge className={categoryColors[tip.category]} variant="secondary">
              {categoryLabels[tip.category]}
            </Badge>
          </div>
          <CardTitle className="text-lg leading-tight">{tip.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {tip.summary}
          </p>
          {tip.slug ? (
            <span className="inline-flex items-center gap-2 text-sm text-primary">
              <BookOpen className="h-4 w-4" />
              Ler artigo completo
              <ArrowRight className="h-3 w-3" />
            </span>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 p-0"
              onClick={onClick}
              data-testid={`button-read-tip-${tip.id}`}
            >
              <BookOpen className="h-4 w-4" />
              Ler mais
              <ArrowRight className="h-3 w-3" />
            </Button>
          )}
        </CardContent>
      </Card>
    </CardWrapper>
  );
}
