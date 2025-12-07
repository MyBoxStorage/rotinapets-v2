import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { HabitTracker, Habit } from "@/components/HabitTracker";
import { HabitTrackerDB } from "@/components/HabitTrackerDB";
import { DailyNotes } from "@/components/DailyNotes";
import { UnifiedSchedule, ScheduleItem } from "@/components/UnifiedSchedule";
import { PetCard, Pet } from "@/components/PetCard";
import { PetHealthHistoryDB } from "@/components/PetHealthHistoryDB";
import { FoodCalculator } from "@/components/FoodCalculator";
import { WeeklyReport } from "@/components/WeeklyReport";
import { useLocalStorage, downloadDataAsJson } from "@/hooks/useLocalStorage";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Plus,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Download,
  Upload,
  Dog,
  Cat,
  BarChart3,
  Bell,
  CalendarDays,
  CheckCircle2,
  Clock,
  Syringe,
  Stethoscope,
  Scissors,
  Dumbbell,
  Utensils,
  User,
  Trash2,
  Edit,
  Filter,
} from "lucide-react";

interface DashboardData {
  pets: Pet[];
  upcomingEvents: Array<{
    id: string;
    title: string;
    startDate: string;
    category: string;
    petId?: string;
  }>;
  habits: Array<{
    id: string;
    title: string;
    isActive: boolean;
  }>;
  todayProgress: {
    completed: number;
    total: number;
    percentage: number;
  };
  reminders: Array<{
    id: string;
    title: string;
    message: string;
    reminderDate: string;
  }>;
  stats: {
    totalPets: number;
    totalEvents: number;
    totalHabits: number;
  };
}

const DEFAULT_HABITS: Habit[] = [
  { id: "1", label: "Acordar às 6h", completed: false },
  { id: "2", label: "Exercícios matinais", completed: false },
  { id: "3", label: "Meditar 10 min", completed: false },
  { id: "4", label: "Alimentar os pets", completed: false },
];

const DEFAULT_SCHEDULE: ScheduleItem[] = [
  { id: "1", time: "06:00", title: "Acordar e meditar", type: "personal" },
  { id: "2", time: "07:00", title: "Café da manhã", type: "personal" },
  { id: "3", time: "12:00", title: "Almoço", type: "personal" },
  { id: "4", time: "19:00", title: "Jantar", type: "personal" },
];

interface PetFormData {
  name: string;
  species: "dog" | "cat";
  breed: string;
  birthDate: string;
  gender: "male" | "female" | "unknown";
  weight: string;
  activityLevel: "low" | "medium" | "high";
  notes: string;
}

const initialPetForm: PetFormData = {
  name: "",
  species: "dog",
  breed: "",
  birthDate: "",
  gender: "unknown",
  weight: "",
  activityLevel: "medium",
  notes: "",
};

interface EventFormData {
  title: string;
  description: string;
  category: "personal" | "health" | "grooming" | "training" | "feeding" | "walk" | "vet" | "vaccine";
  petId: string;
  startDate: string;
  startTime: string;
  allDay: boolean;
}

const initialEventForm: EventFormData = {
  title: "",
  description: "",
  category: "personal",
  petId: "",
  startDate: "",
  startTime: "09:00",
  allDay: false,
};

interface ApiEvent {
  id: string;
  userId: string;
  petId: string | null;
  title: string;
  description: string | null;
  category: string;
  startDate: string;
  endDate: string | null;
  allDay: boolean | null;
  recurrence: string | null;
  recurrenceEnd: string | null;
  color: string | null;
  completed: boolean | null;
  createdAt: string;
  updatedAt: string;
}

const EVENT_CATEGORIES = [
  { value: "personal", label: "Pessoal", icon: User, color: "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300" },
  { value: "vaccine", label: "Vacina", icon: Syringe, color: "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300" },
  { value: "vet", label: "Veterinário", icon: Stethoscope, color: "bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300" },
  { value: "grooming", label: "Banho/Tosa", icon: Scissors, color: "bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-300" },
  { value: "training", label: "Treino", icon: Dumbbell, color: "bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300" },
  { value: "feeding", label: "Alimentação", icon: Utensils, color: "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300" },
  { value: "walk", label: "Passeio", icon: Dog, color: "bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300" },
  { value: "health", label: "Saúde", icon: CheckCircle2, color: "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300" },
] as const;

export default function Rotina() {
  const { toast } = useToast();
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [petDialogOpen, setPetDialogOpen] = useState(false);
  const [editingPet, setEditingPet] = useState<Pet | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [petToDelete, setPetToDelete] = useState<string | null>(null);
  const [petFilter, setPetFilter] = useState<"all" | "dog" | "cat">("all");
  const [petForm, setPetForm] = useState<PetFormData>(initialPetForm);

  const [eventDialogOpen, setEventDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<ApiEvent | null>(null);
  const [eventForm, setEventForm] = useState<EventFormData>(initialEventForm);
  const [eventDeleteConfirmOpen, setEventDeleteConfirmOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState<string | null>(null);
  const [eventCategoryFilter, setEventCategoryFilter] = useState<string>("all");
  const [calendarMonth, setCalendarMonth] = useState(new Date());

  const dateKey = selectedDate.toISOString().split("T")[0];

  const [habits, setHabits] = useLocalStorage<Record<string, Habit[]>>(
    "rotinaPets_habits",
    { [dateKey]: DEFAULT_HABITS }
  );

  const [notes, setNotes] = useLocalStorage<Record<string, string>>(
    "rotinaPets_notes",
    {}
  );

  const [schedule] = useLocalStorage<ScheduleItem[]>(
    "rotinaPets_schedule",
    DEFAULT_SCHEDULE
  );


  const { data: pets = [], isLoading: petsLoading } = useQuery<Pet[]>({
    queryKey: ["/api/pets"],
  });

  const { data: dashboardData, isLoading: dashboardLoading } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
  });

  const monthStart = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
  const monthEnd = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0);
  
  const { data: events = [], isLoading: eventsLoading } = useQuery<ApiEvent[]>({
    queryKey: ["/api/events", monthStart.toISOString(), monthEnd.toISOString()],
    queryFn: async () => {
      const res = await fetch(`/api/events?start=${monthStart.toISOString()}&end=${monthEnd.toISOString()}`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Erro ao buscar eventos");
      return res.json();
    },
  });

  const createEventMutation = useMutation({
    mutationFn: async (data: EventFormData) => {
      const startDateTime = data.allDay 
        ? new Date(`${data.startDate}T00:00:00`).toISOString()
        : new Date(`${data.startDate}T${data.startTime}:00`).toISOString();
      
      const res = await apiRequest("POST", "/api/events", {
        title: data.title,
        description: data.description || undefined,
        category: data.category,
        petId: data.petId || undefined,
        startDate: startDateTime,
        allDay: data.allDay,
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      toast({
        title: "Evento criado",
        description: `"${eventForm.title}" foi adicionado à sua agenda.`,
      });
      setEventDialogOpen(false);
      resetEventForm();
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao criar evento.",
        variant: "destructive",
      });
    },
  });

  const updateEventMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<EventFormData> }) => {
      const updateData: Record<string, unknown> = {};
      if (data.title) updateData.title = data.title;
      if (data.description !== undefined) updateData.description = data.description || undefined;
      if (data.category) updateData.category = data.category;
      if (data.petId !== undefined) updateData.petId = data.petId || undefined;
      if (data.startDate) {
        const startDateTime = data.allDay 
          ? new Date(`${data.startDate}T00:00:00`).toISOString()
          : new Date(`${data.startDate}T${data.startTime || "09:00"}:00`).toISOString();
        updateData.startDate = startDateTime;
      }
      if (data.allDay !== undefined) updateData.allDay = data.allDay;
      
      const res = await apiRequest("PATCH", `/api/events/${id}`, updateData);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      toast({
        title: "Evento atualizado",
        description: `"${eventForm.title}" foi atualizado com sucesso.`,
      });
      setEventDialogOpen(false);
      resetEventForm();
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao atualizar evento.",
        variant: "destructive",
      });
    },
  });

  const deleteEventMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/events/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      toast({
        title: "Evento removido",
        description: "O evento foi removido da sua agenda.",
      });
      setEventDeleteConfirmOpen(false);
      setEventToDelete(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao remover evento.",
        variant: "destructive",
      });
    },
  });

  const createPetMutation = useMutation({
    mutationFn: async (data: PetFormData) => {
      const res = await apiRequest("POST", "/api/pets", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pets"] });
      toast({
        title: "Pet adicionado",
        description: `${petForm.name} foi adicionado à sua família.`,
      });
      setPetDialogOpen(false);
      resetPetForm();
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao adicionar pet.",
        variant: "destructive",
      });
    },
  });

  const updatePetMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<PetFormData> }) => {
      const res = await apiRequest("PATCH", `/api/pets/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pets"] });
      toast({
        title: "Pet atualizado",
        description: `${petForm.name} foi atualizado com sucesso.`,
      });
      setPetDialogOpen(false);
      resetPetForm();
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao atualizar pet.",
        variant: "destructive",
      });
    },
  });

  const deletePetMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/pets/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pets"] });
      toast({
        title: "Pet removido",
        description: "O pet foi removido da sua lista.",
      });
      setDeleteConfirmOpen(false);
      setPetToDelete(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao remover pet.",
        variant: "destructive",
      });
    },
  });

  const currentHabits = habits[dateKey] || DEFAULT_HABITS;
  const currentNotes = notes[dateKey] || "";

  const dynamicSchedule = [...schedule];
  pets.forEach(pet => {
    if (pet.species === "dog") {
      dynamicSchedule.push({
        id: `pet-walk-${pet.id}`,
        time: "06:30",
        title: `Passeio matinal`,
        type: "dog",
        petName: pet.name,
      });
      dynamicSchedule.push({
        id: `pet-walk-evening-${pet.id}`,
        time: "18:00",
        title: `Passeio da tarde`,
        type: "dog",
        petName: pet.name,
      });
    }
    if (pet.species === "cat") {
      dynamicSchedule.push({
        id: `pet-play-${pet.id}`,
        time: "08:00",
        title: `Brincadeira`,
        type: "cat",
        petName: pet.name,
      });
    }
    dynamicSchedule.push({
      id: `pet-feed-${pet.id}`,
      time: "07:30",
      title: `Alimentar`,
      type: pet.species,
      petName: pet.name,
    });
  });

  dynamicSchedule.sort((a, b) => a.time.localeCompare(b.time));

  const handleToggleHabit = (id: string) => {
    const updated = currentHabits.map((h) =>
      h.id === id ? { ...h, completed: !h.completed } : h
    );
    setHabits({ ...habits, [dateKey]: updated });
  };

  const handleAddHabit = (label: string) => {
    const newHabit = { id: Date.now().toString(), label, completed: false };
    setHabits({ ...habits, [dateKey]: [...currentHabits, newHabit] });
    toast({
      title: "Hábito adicionado",
      description: `"${label}" foi adicionado à sua lista.`,
    });
  };

  const handleRemoveHabit = (id: string) => {
    const updated = currentHabits.filter((h) => h.id !== id);
    setHabits({ ...habits, [dateKey]: updated });
  };

  const handleSaveNotes = () => {
    toast({
      title: "Notas salvas",
      description: "Suas anotações foram salvas com sucesso.",
    });
  };

  const handleNotesChange = (value: string) => {
    setNotes({ ...notes, [dateKey]: value });
  };

  const resetPetForm = () => {
    setPetForm(initialPetForm);
    setEditingPet(null);
  };

  const resetEventForm = () => {
    setEventForm(initialEventForm);
    setEditingEvent(null);
  };

  const handleSaveEvent = () => {
    if (!eventForm.title.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, informe o título do evento.",
        variant: "destructive",
      });
      return;
    }
    if (!eventForm.startDate) {
      toast({
        title: "Erro",
        description: "Por favor, selecione uma data.",
        variant: "destructive",
      });
      return;
    }

    if (editingEvent) {
      updateEventMutation.mutate({ id: editingEvent.id, data: eventForm });
    } else {
      createEventMutation.mutate(eventForm);
    }
  };

  const handleEditEvent = (event: ApiEvent) => {
    setEditingEvent(event);
    const eventDate = new Date(event.startDate);
    setEventForm({
      title: event.title,
      description: event.description || "",
      category: event.category as EventFormData["category"],
      petId: event.petId || "",
      startDate: eventDate.toISOString().split("T")[0],
      startTime: eventDate.toTimeString().slice(0, 5),
      allDay: event.allDay || false,
    });
    setEventDialogOpen(true);
  };

  const handleDeleteEvent = (id: string) => {
    setEventToDelete(id);
    setEventDeleteConfirmOpen(true);
  };

  const confirmDeleteEvent = () => {
    if (eventToDelete) {
      deleteEventMutation.mutate(eventToDelete);
    }
  };

  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0];
    return events.filter((event) => {
      const eventDate = new Date(event.startDate).toISOString().split("T")[0];
      return eventDate === dateStr;
    });
  };

  const filteredEvents = eventCategoryFilter === "all" 
    ? events 
    : events.filter((e) => e.category === eventCategoryFilter);

  const getCategoryInfo = (category: string) => {
    return EVENT_CATEGORIES.find((c) => c.value === category) || EVENT_CATEGORIES[0];
  };

  const formatEventTime = (dateString: string, allDay: boolean | null) => {
    if (allDay) return "Dia todo";
    const date = new Date(dateString);
    return date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  };

  const isEventSaving = createEventMutation.isPending || updateEventMutation.isPending;

  const handleSavePet = () => {
    if (!petForm.name.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, informe o nome do pet.",
        variant: "destructive",
      });
      return;
    }

    if (pets.length >= 10 && !editingPet) {
      toast({
        title: "Limite atingido",
        description: "Você pode cadastrar no máximo 10 pets.",
        variant: "destructive",
      });
      return;
    }

    if (editingPet) {
      updatePetMutation.mutate({ id: editingPet.id, data: petForm });
    } else {
      createPetMutation.mutate(petForm);
    }
  };

  const handleEditPet = (pet: Pet) => {
    setEditingPet(pet);
    setPetForm({
      name: pet.name,
      species: pet.species,
      breed: pet.breed || "",
      birthDate: pet.birthDate || "",
      gender: (pet.gender as "male" | "female" | "unknown") || "unknown",
      weight: pet.weight || "",
      activityLevel: (pet.activityLevel as "low" | "medium" | "high") || "medium",
      notes: pet.notes || "",
    });
    setPetDialogOpen(true);
  };

  const handleDeletePet = (id: string) => {
    setPetToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const confirmDeletePet = () => {
    if (petToDelete) {
      deletePetMutation.mutate(petToDelete);
    }
  };

  const filteredPets = pets.filter((pet) => {
    if (petFilter === "all") return true;
    return pet.species === petFilter;
  });

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };

  const navigateDate = (direction: "prev" | "next") => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + (direction === "next" ? 1 : -1));
    setSelectedDate(newDate);
  };

  const handleExportData = () => {
    downloadDataAsJson();
    toast({
      title: "Dados exportados",
      description: "Seus dados foram baixados como arquivo JSON.",
    });
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        Object.entries(data).forEach(([key, value]) => {
          localStorage.setItem(key, JSON.stringify(value));
        });
        window.location.reload();
      } catch {
        toast({
          title: "Erro ao importar",
          description: "O arquivo não é um JSON válido.",
          variant: "destructive",
        });
      }
    };
    reader.readAsText(file);
  };

  const completedToday = currentHabits.filter((h) => h.completed).length;
  const totalHabits = currentHabits.length;
  const progressPercent = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;

  const isSaving = createPetMutation.isPending || updatePetMutation.isPending;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold mb-2">Minha Rotina</h1>
          <p className="text-muted-foreground">
            Organize seu dia e acompanhe seus hábitos
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            size="icon"
            variant="outline"
            onClick={() => navigateDate("prev")}
            data-testid="button-prev-date"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2 px-4 py-2 rounded-md bg-card border">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium capitalize">
              {formatDate(selectedDate)}
            </span>
          </div>
          <Button
            size="icon"
            variant="outline"
            onClick={() => navigateDate("next")}
            data-testid="button-next-date"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="outline"
            onClick={handleExportData}
            title="Exportar dados"
            data-testid="button-export-data"
          >
            <Download className="h-4 w-4" />
          </Button>
          <label>
            <input
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImportData}
              data-testid="input-import-data"
            />
            <Button
              size="icon"
              variant="outline"
              asChild
              title="Importar dados"
            >
              <span>
                <Upload className="h-4 w-4" />
              </span>
            </Button>
          </label>
        </div>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-6">
        <TabsList>
          <TabsTrigger value="dashboard" data-testid="tab-dashboard">
            Dashboard
          </TabsTrigger>
          <TabsTrigger value="pets" data-testid="tab-pets">
            Meus Pets ({pets.length})
          </TabsTrigger>
          <TabsTrigger value="health" data-testid="tab-health">
            Saúde
          </TabsTrigger>
          <TabsTrigger value="food" data-testid="tab-food">
            <Utensils className="h-4 w-4 mr-1" />
            Ração
          </TabsTrigger>
          <TabsTrigger value="schedule" data-testid="tab-schedule">
            Agenda
          </TabsTrigger>
          <TabsTrigger value="reports" data-testid="tab-reports">
            <BarChart3 className="h-4 w-4 mr-1" />
            Relatórios
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          {dashboardLoading ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-24" />
                ))}
              </div>
              <Skeleton className="h-64" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card data-testid="card-progress">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-md bg-primary/10">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Progresso Hoje</p>
                        <p className="text-2xl font-bold" data-testid="text-progress-percent">
                          {dashboardData?.todayProgress.percentage || progressPercent}%
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card data-testid="card-habits-count">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-md bg-secondary/10">
                        <Clock className="h-5 w-5 text-secondary-foreground" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Hábitos Completos</p>
                        <p className="text-2xl font-bold" data-testid="text-habits-complete">
                          {dashboardData?.todayProgress.completed || completedToday}/{dashboardData?.todayProgress.total || totalHabits}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card data-testid="card-pets-count">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-md bg-accent/50">
                        <Dog className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Pets Cadastrados</p>
                        <p className="text-2xl font-bold" data-testid="text-pets-count">
                          {dashboardData?.stats.totalPets || pets.length}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card data-testid="card-events-count">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-md bg-muted">
                        <CalendarDays className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Eventos da Semana</p>
                        <p className="text-2xl font-bold" data-testid="text-events-count">
                          {dashboardData?.stats.totalEvents || 0}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {dashboardData?.reminders && dashboardData.reminders.length > 0 && (
                <Card className="border-orange-200 dark:border-orange-900" data-testid="card-reminders">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Bell className="h-4 w-4 text-orange-500" />
                      Lembretes Pendentes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {dashboardData.reminders.map((reminder) => (
                        <div
                          key={reminder.id}
                          className="flex items-start gap-3 p-3 rounded-md bg-orange-50 dark:bg-orange-950/30"
                          data-testid={`reminder-${reminder.id}`}
                        >
                          <Bell className="h-4 w-4 mt-0.5 text-orange-500 shrink-0" />
                          <div>
                            <p className="font-medium text-sm">{reminder.title}</p>
                            <p className="text-xs text-muted-foreground">{reminder.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  {dashboardData?.upcomingEvents && dashboardData.upcomingEvents.length > 0 && (
                    <Card data-testid="card-upcoming-events">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base">
                          <CalendarDays className="h-4 w-4" />
                          Próximos Eventos
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {dashboardData.upcomingEvents.map((event) => (
                            <div
                              key={event.id}
                              className="flex items-center justify-between gap-3 p-3 rounded-md bg-muted/50"
                              data-testid={`event-${event.id}`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-md ${
                                  event.category === "vaccine" ? "bg-green-100 dark:bg-green-950" :
                                  event.category === "vet" ? "bg-blue-100 dark:bg-blue-950" :
                                  event.category === "grooming" ? "bg-purple-100 dark:bg-purple-950" :
                                  "bg-muted"
                                }`}>
                                  <Calendar className="h-4 w-4" />
                                </div>
                                <div>
                                  <p className="font-medium text-sm">{event.title}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {new Date(event.startDate).toLocaleDateString("pt-BR", {
                                      weekday: "short",
                                      day: "numeric",
                                      month: "short",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <HabitTrackerDB />
                  <DailyNotes
                    value={currentNotes}
                    onChange={handleNotesChange}
                    onSave={handleSaveNotes}
                  />
                </div>
                <div>
                  <UnifiedSchedule
                    items={dynamicSchedule}
                    date={formatDate(selectedDate)}
                  />
                </div>
              </div>
            </>
          )}
        </TabsContent>

        <TabsContent value="pets" className="space-y-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <p className="text-sm text-muted-foreground">
                {pets.length}/10 pets cadastrados
              </p>
              <Select value={petFilter} onValueChange={(v) => setPetFilter(v as "all" | "dog" | "cat")}>
                <SelectTrigger className="w-32" data-testid="select-pet-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="dog">Cães</SelectItem>
                  <SelectItem value="cat">Gatos</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant={viewMode === "grid" ? "secondary" : "ghost"}
                onClick={() => setViewMode("grid")}
                data-testid="button-view-grid"
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant={viewMode === "list" ? "secondary" : "ghost"}
                onClick={() => setViewMode("list")}
                data-testid="button-view-list"
              >
                <List className="h-4 w-4" />
              </Button>
              <Dialog open={petDialogOpen} onOpenChange={(open) => {
                setPetDialogOpen(open);
                if (!open) resetPetForm();
              }}>
                <DialogTrigger asChild>
                  <Button className="gap-2" data-testid="button-add-pet">
                    <Plus className="h-4 w-4" />
                    Adicionar Pet
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>
                      {editingPet ? "Editar Pet" : "Adicionar Novo Pet"}
                    </DialogTitle>
                    <DialogDescription>
                      {editingPet ? "Atualize as informações do seu pet." : "Preencha os dados do seu pet para cadastrá-lo."}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="pet-name">Nome</Label>
                      <Input
                        id="pet-name"
                        value={petForm.name}
                        onChange={(e) =>
                          setPetForm({ ...petForm, name: e.target.value })
                        }
                        placeholder="Nome do pet"
                        data-testid="input-pet-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Tipo</Label>
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant={petForm.species === "dog" ? "default" : "outline"}
                          className="flex-1 gap-2"
                          onClick={() => setPetForm({ ...petForm, species: "dog" })}
                          data-testid="button-pet-type-dog"
                        >
                          <Dog className="h-4 w-4" />
                          Cão
                        </Button>
                        <Button
                          type="button"
                          variant={petForm.species === "cat" ? "default" : "outline"}
                          className="flex-1 gap-2"
                          onClick={() => setPetForm({ ...petForm, species: "cat" })}
                          data-testid="button-pet-type-cat"
                        >
                          <Cat className="h-4 w-4" />
                          Gato
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pet-breed">Raça</Label>
                      <Input
                        id="pet-breed"
                        value={petForm.breed}
                        onChange={(e) =>
                          setPetForm({ ...petForm, breed: e.target.value })
                        }
                        placeholder="Raça do pet"
                        data-testid="input-pet-breed"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="pet-birthdate">Data de Nascimento</Label>
                        <Input
                          id="pet-birthdate"
                          type="date"
                          value={petForm.birthDate}
                          onChange={(e) =>
                            setPetForm({ ...petForm, birthDate: e.target.value })
                          }
                          data-testid="input-pet-birthdate"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pet-weight">Peso (kg)</Label>
                        <Input
                          id="pet-weight"
                          type="number"
                          min="0"
                          step="0.1"
                          value={petForm.weight}
                          onChange={(e) =>
                            setPetForm({ ...petForm, weight: e.target.value })
                          }
                          placeholder="Ex: 5.5"
                          data-testid="input-pet-weight"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Sexo</Label>
                        <Select
                          value={petForm.gender}
                          onValueChange={(v) => setPetForm({ ...petForm, gender: v as "male" | "female" | "unknown" })}
                        >
                          <SelectTrigger data-testid="select-pet-gender">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Macho</SelectItem>
                            <SelectItem value="female">Fêmea</SelectItem>
                            <SelectItem value="unknown">Não informado</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Nível de Atividade</Label>
                        <Select
                          value={petForm.activityLevel}
                          onValueChange={(v) => setPetForm({ ...petForm, activityLevel: v as "low" | "medium" | "high" })}
                        >
                          <SelectTrigger data-testid="select-pet-activity">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Baixo</SelectItem>
                            <SelectItem value="medium">Médio</SelectItem>
                            <SelectItem value="high">Alto</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setPetDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={handleSavePet} disabled={isSaving} data-testid="button-save-pet">
                      {isSaving ? "Salvando..." : editingPet ? "Salvar Alterações" : "Adicionar"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {petsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="py-6">
                    <div className="flex items-center gap-4">
                      <Skeleton className="h-16 w-16 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-5 w-24" />
                        <Skeleton className="h-4 w-32" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredPets.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                {pets.length === 0 ? (
                  <>
                    <Dog className="h-12 w-12 mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">Nenhum pet cadastrado</p>
                    <p className="text-sm text-center mb-4">
                      Adicione seus pets para gerar rotinas personalizadas
                    </p>
                    <Button onClick={() => setPetDialogOpen(true)} data-testid="button-add-first-pet">
                      <Plus className="h-4 w-4 mr-2" />
                      Adicionar Primeiro Pet
                    </Button>
                  </>
                ) : (
                  <>
                    <p className="text-lg font-medium mb-2">
                      Nenhum {petFilter === "dog" ? "cão" : "gato"} encontrado
                    </p>
                    <p className="text-sm">Tente alterar o filtro para ver outros pets</p>
                  </>
                )}
              </CardContent>
            </Card>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                  : "space-y-4"
              }
            >
              {filteredPets.map((pet) => (
                <PetCard
                  key={pet.id}
                  pet={pet}
                  onEdit={handleEditPet}
                  onDelete={handleDeletePet}
                  onSchedule={(p) => console.log("Schedule:", p)}
                />
              ))}
              {pets.length < 10 && (
                <Card
                  className="border-dashed hover-elevate cursor-pointer"
                  onClick={() => setPetDialogOpen(true)}
                  data-testid="card-add-pet"
                >
                  <CardContent className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                    <Plus className="h-8 w-8 mb-2" />
                    <span className="text-sm">Adicionar Pet</span>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirmar Exclusão</DialogTitle>
                <DialogDescription>
                  Tem certeza que deseja remover este pet? Esta ação não pode ser desfeita.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDeleteConfirmOpen(false)}>
                  Cancelar
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={confirmDeletePet} 
                  disabled={deletePetMutation.isPending}
                  data-testid="button-confirm-delete-pet"
                >
                  {deletePetMutation.isPending ? "Removendo..." : "Remover Pet"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </TabsContent>

        <TabsContent value="health" className="space-y-6">
          <PetHealthHistoryDB pets={pets} />
        </TabsContent>

        <TabsContent value="food" className="space-y-6">
          <FoodCalculator pets={pets} />
        </TabsContent>

        <TabsContent value="schedule" className="space-y-6">
          <div className="flex flex-col lg:flex-row gap-6">
            <Card className="lg:w-[360px] flex-shrink-0">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1))}
                    data-testid="button-prev-month"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <CardTitle className="text-base">
                    {calendarMonth.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}
                  </CardTitle>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1))}
                    data-testid="button-next-month"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {["D", "S", "T", "Q", "Q", "S", "S"].map((day, i) => (
                    <div
                      key={i}
                      className="text-center text-xs font-medium text-muted-foreground py-1"
                    >
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {(() => {
                    const firstDay = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1).getDay();
                    const daysInMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
                    const days = [];
                    
                    for (let i = 0; i < firstDay; i++) {
                      days.push(<div key={`empty-${i}`} className="py-2" />);
                    }
                    
                    for (let day = 1; day <= daysInMonth; day++) {
                      const date = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day);
                      const isToday = date.toDateString() === today.toDateString();
                      const isSelected = date.toDateString() === selectedDate.toDateString();
                      const dayEvents = getEventsForDate(date);
                      const hasEvents = dayEvents.length > 0;
                      
                      days.push(
                        <div
                          key={day}
                          className={`relative text-center py-2 rounded-md text-sm cursor-pointer hover-elevate ${
                            isSelected
                              ? "bg-primary text-primary-foreground"
                              : isToday
                              ? "bg-accent text-accent-foreground"
                              : ""
                          }`}
                          onClick={() => setSelectedDate(date)}
                          data-testid={`calendar-day-${day}`}
                        >
                          {day}
                          {hasEvents && (
                            <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 flex gap-0.5">
                              {dayEvents.slice(0, 3).map((_, idx) => (
                                <div key={idx} className={`w-1 h-1 rounded-full ${isSelected ? "bg-primary-foreground" : "bg-primary"}`} />
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }
                    
                    return days;
                  })()}
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="text-sm font-medium mb-2">
                    {selectedDate.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}
                  </div>
                  {eventsLoading ? (
                    <div className="space-y-2">
                      {[1, 2].map((i) => (
                        <Skeleton key={i} className="h-10 w-full" />
                      ))}
                    </div>
                  ) : getEventsForDate(selectedDate).length === 0 ? (
                    <p className="text-sm text-muted-foreground">Nenhum evento neste dia</p>
                  ) : (
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {getEventsForDate(selectedDate).map((event) => {
                        const catInfo = getCategoryInfo(event.category);
                        const CatIcon = catInfo.icon;
                        return (
                          <div
                            key={event.id}
                            className={`flex items-center gap-2 p-2 rounded-md text-sm ${catInfo.color}`}
                          >
                            <CatIcon className="h-3 w-3 flex-shrink-0" />
                            <span className="truncate flex-1">{event.title}</span>
                            <span className="text-xs opacity-75">{formatEventTime(event.startDate, event.allDay)}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select value={eventCategoryFilter} onValueChange={setEventCategoryFilter}>
                    <SelectTrigger className="w-[180px]" data-testid="select-event-filter">
                      <SelectValue placeholder="Filtrar por categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas as categorias</SelectItem>
                      {EVENT_CATEGORIES.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Dialog open={eventDialogOpen} onOpenChange={(open) => {
                  setEventDialogOpen(open);
                  if (!open) resetEventForm();
                }}>
                  <DialogTrigger asChild>
                    <Button className="gap-2" data-testid="button-add-event">
                      <Plus className="h-4 w-4" />
                      Novo Evento
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>
                        {editingEvent ? "Editar Evento" : "Novo Evento"}
                      </DialogTitle>
                      <DialogDescription>
                        {editingEvent ? "Atualize as informações do evento." : "Adicione um novo evento à sua agenda."}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="event-title">Título</Label>
                        <Input
                          id="event-title"
                          value={eventForm.title}
                          onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                          placeholder="Ex: Vacina do Rex"
                          data-testid="input-event-title"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="event-description">Descrição (opcional)</Label>
                        <Textarea
                          id="event-description"
                          value={eventForm.description}
                          onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                          placeholder="Detalhes adicionais..."
                          className="resize-none"
                          rows={2}
                          data-testid="input-event-description"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Categoria</Label>
                          <Select
                            value={eventForm.category}
                            onValueChange={(v) => setEventForm({ ...eventForm, category: v as EventFormData["category"] })}
                          >
                            <SelectTrigger data-testid="select-event-category">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {EVENT_CATEGORIES.map((cat) => (
                                <SelectItem key={cat.value} value={cat.value}>
                                  {cat.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Pet (opcional)</Label>
                          <Select
                            value={eventForm.petId}
                            onValueChange={(v) => setEventForm({ ...eventForm, petId: v })}
                          >
                            <SelectTrigger data-testid="select-event-pet">
                              <SelectValue placeholder="Selecione..." />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="">Nenhum pet</SelectItem>
                              {pets.map((pet) => (
                                <SelectItem key={pet.id} value={pet.id}>
                                  {pet.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="event-date">Data</Label>
                          <Input
                            id="event-date"
                            type="date"
                            value={eventForm.startDate}
                            onChange={(e) => setEventForm({ ...eventForm, startDate: e.target.value })}
                            data-testid="input-event-date"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="event-time">Horário</Label>
                          <Input
                            id="event-time"
                            type="time"
                            value={eventForm.startTime}
                            onChange={(e) => setEventForm({ ...eventForm, startTime: e.target.value })}
                            disabled={eventForm.allDay}
                            data-testid="input-event-time"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="event-allday"
                          checked={eventForm.allDay}
                          onCheckedChange={(checked) => setEventForm({ ...eventForm, allDay: checked as boolean })}
                          data-testid="checkbox-event-allday"
                        />
                        <Label htmlFor="event-allday" className="cursor-pointer">
                          Dia inteiro
                        </Label>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setEventDialogOpen(false)}>
                        Cancelar
                      </Button>
                      <Button onClick={handleSaveEvent} disabled={isEventSaving} data-testid="button-save-event">
                        {isEventSaving ? "Salvando..." : editingEvent ? "Salvar Alterações" : "Criar Evento"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              {eventsLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <Card key={i}>
                      <CardContent className="py-4">
                        <div className="flex items-center gap-4">
                          <Skeleton className="h-10 w-10 rounded-md" />
                          <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-48" />
                            <Skeleton className="h-3 w-32" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : filteredEvents.length === 0 ? (
                <Card className="border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <CalendarDays className="h-12 w-12 mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">Nenhum evento encontrado</p>
                    <p className="text-sm text-center mb-4">
                      {eventCategoryFilter !== "all" 
                        ? "Tente alterar o filtro para ver outros eventos"
                        : "Adicione eventos para organizar sua rotina"}
                    </p>
                    {eventCategoryFilter === "all" && (
                      <Button onClick={() => setEventDialogOpen(true)} data-testid="button-add-first-event">
                        <Plus className="h-4 w-4 mr-2" />
                        Criar Primeiro Evento
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {filteredEvents
                    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
                    .map((event) => {
                      const catInfo = getCategoryInfo(event.category);
                      const CatIcon = catInfo.icon;
                      const eventPet = pets.find(p => p.id === event.petId);
                      const eventDate = new Date(event.startDate);
                      
                      return (
                        <Card key={event.id} className="group" data-testid={`card-event-${event.id}`}>
                          <CardContent className="py-4">
                            <div className="flex items-start gap-4">
                              <div className={`p-2 rounded-md ${catInfo.color}`}>
                                <CatIcon className="h-5 w-5" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="font-medium truncate">{event.title}</h4>
                                  <Badge variant="secondary" className="text-xs">
                                    {catInfo.label}
                                  </Badge>
                                  {eventPet && (
                                    <Badge variant="outline" className="text-xs gap-1">
                                      {eventPet.species === "dog" ? <Dog className="h-3 w-3" /> : <Cat className="h-3 w-3" />}
                                      {eventPet.name}
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <Calendar className="h-3 w-3" />
                                    {eventDate.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {formatEventTime(event.startDate, event.allDay)}
                                  </span>
                                </div>
                                {event.description && (
                                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                                    {event.description}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={() => handleEditEvent(event)}
                                  data-testid={`button-edit-event-${event.id}`}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={() => handleDeleteEvent(event.id)}
                                  data-testid={`button-delete-event-${event.id}`}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                </div>
              )}
            </div>
          </div>

          <Dialog open={eventDeleteConfirmOpen} onOpenChange={setEventDeleteConfirmOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirmar Exclusão</DialogTitle>
                <DialogDescription>
                  Tem certeza que deseja remover este evento? Esta ação não pode ser desfeita.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setEventDeleteConfirmOpen(false)}>
                  Cancelar
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={confirmDeleteEvent} 
                  disabled={deleteEventMutation.isPending}
                  data-testid="button-confirm-delete-event"
                >
                  {deleteEventMutation.isPending ? "Removendo..." : "Remover Evento"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <WeeklyReport
            habits={habits}
            pets={pets.map(p => ({
              id: p.id,
              name: p.name,
              type: p.species,
              breed: p.breed || undefined,
              age: 0,
              weight: p.weight ? parseFloat(p.weight) : undefined,
            }))}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
