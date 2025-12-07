import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, X } from "lucide-react";

export interface Habit {
  id: string;
  label: string;
  completed: boolean;
}

interface HabitTrackerProps {
  habits: Habit[];
  onToggle: (id: string) => void;
  onAdd: (label: string) => void;
  onRemove: (id: string) => void;
}

export function HabitTracker({ habits, onToggle, onAdd, onRemove }: HabitTrackerProps) {
  const [newHabit, setNewHabit] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    if (newHabit.trim()) {
      onAdd(newHabit.trim());
      setNewHabit("");
      setIsAdding(false);
    }
  };

  const completedCount = habits.filter((h) => h.completed).length;
  const progress = habits.length > 0 ? (completedCount / habits.length) * 100 : 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-base font-medium">Hábitos de Hoje</CardTitle>
        <span className="text-sm text-muted-foreground">
          {completedCount}/{habits.length}
        </span>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-secondary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="space-y-2">
          {habits.map((habit) => (
            <div
              key={habit.id}
              className="flex items-center justify-between gap-2 p-2 rounded-md hover-elevate"
            >
              <div className="flex items-center gap-3">
                <Checkbox
                  id={habit.id}
                  checked={habit.completed}
                  onCheckedChange={() => onToggle(habit.id)}
                  data-testid={`checkbox-habit-${habit.id}`}
                />
                <label
                  htmlFor={habit.id}
                  className={`text-sm cursor-pointer ${
                    habit.completed ? "line-through text-muted-foreground" : ""
                  }`}
                >
                  {habit.label}
                </label>
              </div>
              <Button
                size="icon"
                variant="ghost"
                className="h-6 w-6 opacity-0 group-hover:opacity-100 visibility-hidden hover:visibility-visible"
                onClick={() => onRemove(habit.id)}
                data-testid={`button-remove-habit-${habit.id}`}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>

        {isAdding ? (
          <div className="flex items-center gap-2">
            <Input
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
              placeholder="Novo hábito..."
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              autoFocus
              data-testid="input-new-habit"
            />
            <Button size="sm" onClick={handleAdd} data-testid="button-save-habit">
              Adicionar
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsAdding(false)}
              data-testid="button-cancel-habit"
            >
              Cancelar
            </Button>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="w-full gap-2"
            onClick={() => setIsAdding(true)}
            data-testid="button-add-habit"
          >
            <Plus className="h-4 w-4" />
            Adicionar Hábito
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
