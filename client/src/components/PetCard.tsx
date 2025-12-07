import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dog, Cat, Edit2, Trash2, Calendar } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Pet as DbPet } from "@shared/schema";

export interface Pet {
  id: string;
  name: string;
  species: "dog" | "cat";
  breed?: string | null;
  birthDate?: string | null;
  gender?: string | null;
  weight?: string | null;
  activityLevel?: string | null;
  photoUrl?: string | null;
  notes?: string | null;
}

function calculateAge(birthDate: string | null | undefined): number {
  if (!birthDate) return 0;
  const birth = new Date(birthDate);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return Math.max(0, age);
}

interface PetCardProps {
  pet: Pet;
  onEdit?: (pet: Pet) => void;
  onDelete?: (id: string) => void;
  onSchedule?: (pet: Pet) => void;
}

export function PetCard({ pet, onEdit, onDelete, onSchedule }: PetCardProps) {
  const TypeIcon = pet.species === "dog" ? Dog : Cat;
  const age = calculateAge(pet.birthDate);
  
  const bgClass = pet.species === "dog" 
    ? "bg-[hsl(var(--dog-secondary))]/30 dark:bg-[hsl(var(--dog-secondary))]/20"
    : "bg-[hsl(var(--cat-secondary))]/30 dark:bg-[hsl(var(--cat-secondary))]/20";

  return (
    <Card className={`hover-elevate ${bgClass}`} data-testid={`card-pet-${pet.id}`}>
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
        <Avatar className="h-16 w-16">
          {pet.photoUrl ? (
            <AvatarImage src={pet.photoUrl} alt={pet.name} />
          ) : null}
          <AvatarFallback className="bg-muted">
            <TypeIcon className="h-8 w-8 text-muted-foreground" />
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-semibold">{pet.name}</h3>
            <Badge variant="secondary" className="text-xs">
              {pet.species === "dog" ? "Cão" : "Gato"}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{pet.breed || "Sem raça definida"}</p>
          <p className="text-xs text-muted-foreground">
            {age} {age === 1 ? "ano" : "anos"}
            {pet.weight ? ` | ${pet.weight}kg` : ""}
          </p>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center gap-2 flex-wrap">
          {onSchedule && (
            <Button
              size="sm"
              variant="secondary"
              className="gap-1"
              onClick={() => onSchedule(pet)}
              data-testid={`button-schedule-${pet.id}`}
            >
              <Calendar className="h-3 w-3" />
              Rotina
            </Button>
          )}
          {onEdit && (
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onEdit(pet)}
              data-testid={`button-edit-${pet.id}`}
            >
              <Edit2 className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onDelete(pet.id)}
              data-testid={`button-delete-${pet.id}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
