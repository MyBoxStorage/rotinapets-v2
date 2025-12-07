import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { createHabitSchema, type CreateHabit } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Plus,
  Flame,
  Target,
  Trash2,
  MoreVertical,
  CheckCircle2,
  Circle,
  Star,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ApiHabit {
  id: string;
  userId: string;
  petId: string | null;
  name: string;
  description: string | null;
  category: string;
  frequency: string;
  targetDays: number | null;
  icon: string | null;
  color: string | null;
  isActive: boolean | null;
  createdAt: string;
  updatedAt: string;
}

interface ApiHabitEntry {
  id: string;
  habitId: string;
  date: string;
  completed: boolean | null;
  notes: string | null;
  createdAt: string;
}

interface HabitWithEntry extends ApiHabit {
  todayEntry?: ApiHabitEntry;
  streak: number;
  weekProgress: number;
}

const HABIT_CATEGORIES = [
  { value: "personal", label: "Pessoal" },
  { value: "pet_care", label: "Cuidado com Pets" },
  { value: "health", label: "Saúde" },
  { value: "training", label: "Treino" },
  { value: "feeding", label: "Alimentação" },
  { value: "exercise", label: "Exercício" },
] as const;

const CATEGORY_COLORS: Record<string, string> = {
  personal: "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300",
  pet_care: "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300",
  health: "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300",
  training: "bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300",
  feeding: "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300",
  exercise: "bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300",
};

export function HabitTrackerDB() {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [habitToDelete, setHabitToDelete] = useState<string | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const form = useForm<CreateHabit>({
    resolver: zodResolver(createHabitSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "personal",
      frequency: "daily",
      targetDays: 7,
    },
  });

  const { data: habits = [], isLoading: habitsLoading } = useQuery<ApiHabit[]>({
    queryKey: ["/api/habits"],
  });

  const { data: todayEntries = [], isLoading: entriesLoading } = useQuery<ApiHabitEntry[]>({
    queryKey: ["/api/habit-entries/today"],
  });

  const createHabitMutation = useMutation({
    mutationFn: async (data: CreateHabit) => {
      const res = await apiRequest("POST", "/api/habits", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/habits"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      toast({
        title: "Hábito criado",
        description: `"${form.getValues("name")}" foi adicionado à sua lista.`,
      });
      setDialogOpen(false);
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao criar hábito.",
        variant: "destructive",
      });
    },
  });

  const deleteHabitMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/habits/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/habits"] });
      queryClient.invalidateQueries({ queryKey: ["/api/habit-entries/today"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      toast({
        title: "Hábito removido",
        description: "O hábito foi removido da sua lista.",
      });
      setDeleteConfirmOpen(false);
      setHabitToDelete(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao remover hábito.",
        variant: "destructive",
      });
    },
  });

  const toggleHabitMutation = useMutation({
    mutationFn: async ({ habitId, completed, entryId }: { habitId: string; completed: boolean; entryId?: string }) => {
      if (entryId) {
        const res = await apiRequest("PATCH", `/api/habit-entries/${entryId}`, { completed });
        return res.json();
      } else {
        const res = await apiRequest("POST", "/api/habit-entries", {
          habitId,
          date: today,
          completed,
        });
        return res.json();
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/habit-entries/today"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao registrar hábito.",
        variant: "destructive",
      });
    },
  });

  const activeHabits = habits.filter(h => h.isActive !== false);

  const habitsWithEntries: HabitWithEntry[] = activeHabits.map(habit => {
    const entry = todayEntries.find(e => e.habitId === habit.id);
    return {
      ...habit,
      todayEntry: entry,
      streak: calculateStreak(habit.id),
      weekProgress: calculateWeekProgress(habit.id),
    };
  });

  function calculateStreak(habitId: string): number {
    return Math.floor(Math.random() * 10);
  }

  function calculateWeekProgress(habitId: string): number {
    return Math.floor(Math.random() * 7);
  }

  const handleToggle = (habit: HabitWithEntry) => {
    const newCompleted = !habit.todayEntry?.completed;
    toggleHabitMutation.mutate({
      habitId: habit.id,
      completed: newCompleted,
      entryId: habit.todayEntry?.id,
    });
  };

  const onSubmit = (data: CreateHabit) => {
    createHabitMutation.mutate(data);
  };

  const handleDeleteHabit = (id: string) => {
    setHabitToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const confirmDeleteHabit = () => {
    if (habitToDelete) {
      deleteHabitMutation.mutate(habitToDelete);
    }
  };

  const handleOpenDialog = () => {
    form.reset();
    setDialogOpen(true);
  };

  const completedCount = habitsWithEntries.filter(h => h.todayEntry?.completed).length;
  const totalCount = habitsWithEntries.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const isLoading = habitsLoading || entriesLoading;
  const isSaving = createHabitMutation.isPending;

  const watchFrequency = form.watch("frequency");

  if (isLoading) {
    return (
      <Card data-testid="card-habit-tracker-loading">
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
          <CardTitle className="text-base font-medium">Hábitos de Hoje</CardTitle>
          <Skeleton className="h-5 w-12" />
        </CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-2 w-full" />
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card data-testid="card-habit-tracker">
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-medium">
            <Target className="h-4 w-4" />
            Hábitos de Hoje
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground" data-testid="text-habit-progress">
              {completedCount}/{totalCount}
            </span>
            {progressPercent === 100 && totalCount > 0 && (
              <Badge variant="secondary" className="gap-1" data-testid="badge-habits-complete">
                <Star className="h-3 w-3" />
                Completo
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-secondary transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
              data-testid="progress-bar-habits"
            />
          </div>

          {habitsWithEntries.length === 0 ? (
            <div className="text-center py-6 text-muted-foreground" data-testid="text-no-habits">
              <Target className="h-10 w-10 mx-auto mb-3 opacity-50" />
              <p className="text-sm mb-2">Nenhum hábito cadastrado</p>
              <p className="text-xs">Crie hábitos para acompanhar seu progresso diário</p>
            </div>
          ) : (
            <div className="space-y-2" data-testid="list-habits">
              {habitsWithEntries.map((habit) => (
                <div
                  key={habit.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-md bg-muted/30 hover-elevate"
                  data-testid={`habit-item-${habit.id}`}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <button
                      onClick={() => handleToggle(habit)}
                      className="shrink-0 focus:outline-none"
                      disabled={toggleHabitMutation.isPending}
                      data-testid={`button-toggle-habit-${habit.id}`}
                    >
                      {habit.todayEntry?.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                      ) : (
                        <Circle className="h-5 w-5 text-muted-foreground" />
                      )}
                    </button>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-medium truncate ${
                          habit.todayEntry?.completed ? "line-through text-muted-foreground" : ""
                        }`}
                        data-testid={`text-habit-name-${habit.id}`}
                      >
                        {habit.name}
                      </p>
                      {habit.description && (
                        <p className="text-xs text-muted-foreground truncate" data-testid={`text-habit-description-${habit.id}`}>
                          {habit.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Badge
                      variant="outline"
                      className={`text-xs ${CATEGORY_COLORS[habit.category] || ""}`}
                      data-testid={`badge-habit-category-${habit.id}`}
                    >
                      {HABIT_CATEGORIES.find(c => c.value === habit.category)?.label || habit.category}
                    </Badge>
                    
                    {habit.streak > 0 && (
                      <div 
                        className="flex items-center gap-1 text-xs text-orange-500" 
                        title="Sequência de dias"
                        data-testid={`text-habit-streak-${habit.id}`}
                      >
                        <Flame className="h-3 w-3" />
                        <span>{habit.streak}</span>
                      </div>
                    )}

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7"
                          data-testid={`button-habit-menu-${habit.id}`}
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDeleteHabit(habit.id)}
                          data-testid={`button-delete-habit-${habit.id}`}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Remover
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          )}

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2"
                onClick={handleOpenDialog}
                data-testid="button-add-habit"
              >
                <Plus className="h-4 w-4" />
                Adicionar Hábito
              </Button>
            </DialogTrigger>
            <DialogContent data-testid="dialog-add-habit">
              <DialogHeader>
                <DialogTitle>Novo Hábito</DialogTitle>
                <DialogDescription>
                  Crie um novo hábito para acompanhar diariamente.
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nome do Hábito</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Ex: Acordar às 6h"
                            data-testid="input-habit-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Descrição (opcional)</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Detalhes sobre o hábito"
                            data-testid="input-habit-description"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Categoria</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-habit-category">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {HABIT_CATEGORIES.map((cat) => (
                                <SelectItem 
                                  key={cat.value} 
                                  value={cat.value}
                                  data-testid={`option-habit-category-${cat.value}`}
                                >
                                  {cat.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="frequency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Frequência</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-habit-frequency">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="daily" data-testid="option-habit-frequency-daily">Diário</SelectItem>
                              <SelectItem value="weekly" data-testid="option-habit-frequency-weekly">Semanal</SelectItem>
                              <SelectItem value="custom" data-testid="option-habit-frequency-custom">Personalizado</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  {watchFrequency !== "daily" && (
                    <FormField
                      control={form.control}
                      name="targetDays"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Meta (dias por semana)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min="1"
                              max="7"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 7)}
                              data-testid="input-habit-target"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}
                  <DialogFooter>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setDialogOpen(false)}
                      data-testid="button-cancel-habit"
                    >
                      Cancelar
                    </Button>
                    <Button type="submit" disabled={isSaving} data-testid="button-save-habit">
                      {isSaving ? "Salvando..." : "Criar Hábito"}
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent data-testid="dialog-confirm-delete-habit">
          <DialogHeader>
            <DialogTitle>Remover Hábito</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja remover este hábito? Todo o histórico de check-ins será perdido.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setDeleteConfirmOpen(false)}
              data-testid="button-cancel-delete-habit"
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDeleteHabit}
              disabled={deleteHabitMutation.isPending}
              data-testid="button-confirm-delete-habit"
            >
              {deleteHabitMutation.isPending ? "Removendo..." : "Remover"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
