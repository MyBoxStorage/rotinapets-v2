import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon, ArrowRight } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color?: "primary" | "secondary" | "accent" | "dog" | "cat";
  link?: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  color = "primary",
  link,
}: FeatureCardProps) {
  const colorClasses = {
    primary: "bg-primary/10 text-primary dark:bg-primary/20",
    secondary: "bg-secondary/30 text-secondary-foreground dark:bg-secondary/40",
    accent: "bg-accent/50 text-accent-foreground dark:bg-accent/60",
    dog: "bg-[hsl(var(--dog-primary))]/20 text-[hsl(var(--dog-primary))] dark:bg-[hsl(var(--dog-primary))]/30",
    cat: "bg-[hsl(var(--cat-primary))]/20 text-[hsl(var(--cat-primary))] dark:bg-[hsl(var(--cat-primary))]/30",
  };

  const cardContent = (
    <Card className="hover-elevate cursor-pointer h-full" data-testid={`card-feature-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="pt-6 flex flex-col h-full">
        <div
          className={`w-12 h-12 rounded-md flex items-center justify-center mb-4 ${colorClasses[color]}`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground flex-1">{description}</p>
        {link && (
          <div className="flex items-center gap-1 mt-4 text-sm text-primary">
            <span>Acessar</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        )}
      </CardContent>
    </Card>
  );

  if (link) {
    return (
      <Link href={link} className="block h-full">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}
