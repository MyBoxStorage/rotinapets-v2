import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dog, Cat, User, Clock } from "lucide-react";

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  type: "personal" | "dog" | "cat";
  petName?: string;
}

interface UnifiedScheduleProps {
  items: ScheduleItem[];
  date: string;
}

const typeIcons = {
  personal: User,
  dog: Dog,
  cat: Cat,
};

const typeColors = {
  personal: "bg-primary/10 text-primary border-primary/20",
  dog: "bg-[hsl(var(--dog-primary))]/20 text-foreground border-[hsl(var(--dog-primary))]/30",
  cat: "bg-[hsl(var(--cat-primary))]/20 text-foreground border-[hsl(var(--cat-primary))]/30",
};

export function UnifiedSchedule({ items, date }: UnifiedScheduleProps) {
  const sortedItems = [...items].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
        <CardTitle className="text-base font-medium">Rotina Unificada</CardTitle>
        <Badge variant="outline">{date}</Badge>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
          <div className="space-y-4">
            {sortedItems.map((item) => {
              const Icon = typeIcons[item.type];
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-4 relative"
                  data-testid={`schedule-item-${item.id}`}
                >
                  <div
                    className={`z-10 w-8 h-8 rounded-full flex items-center justify-center border-2 ${typeColors[item.type]}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium flex items-center gap-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        {item.time}
                      </span>
                      {item.petName && (
                        <Badge variant="secondary" className="text-xs">
                          {item.petName}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{item.title}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
