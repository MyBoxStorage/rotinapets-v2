import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Plus,
  Scale,
  Syringe,
  Trash2,
  TrendingUp,
  TrendingDown,
  Minus,
  Stethoscope,
  Pill,
  FileText,
  Scissors,
  Edit,
  CalendarDays,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { HealthRecord, CreateHealthRecord } from "@shared/schema";

interface PetBasic {
  id: string;
  name: string;
  species: string;
}
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createHealthRecordSchema } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

interface PetHealthHistoryDBProps {
  pets: PetBasic[];
}

const RECORD_TYPES = [
  { value: "vaccine", label: "Vacina", icon: Syringe, color: "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300" },
  { value: "weight", label: "Peso", icon: Scale, color: "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300" },
  { value: "vet_visit", label: "Consulta", icon: Stethoscope, color: "bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300" },
  { value: "medication", label: "Medicamento", icon: Pill, color: "bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300" },
  { value: "deworming", label: "Vermífugo", icon: Pill, color: "bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300" },
  { value: "surgery", label: "Cirurgia", icon: Scissors, color: "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300" },
  { value: "exam", label: "Exame", icon: FileText, color: "bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300" },
] as const;

const chartConfig = {
  weight: {
    label: "Peso (kg)",
    color: "hsl(var(--primary))",
  },
};

export function PetHealthHistoryDB({ pets }: PetHealthHistoryDBProps) {
  const { toast } = useToast();
  const [selectedPetId, setSelectedPetId] = useState<string>(pets[0]?.id || "");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<HealthRecord | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const form = useForm<CreateHealthRecord>({
    resolver: zodResolver(createHealthRecordSchema),
    defaultValues: {
      petId: selectedPetId,
      recordType: "vaccine",
      title: "",
      date: new Date().toISOString().split("T")[0],
      description: "",
      veterinarian: "",
      clinic: "",
      weight: "",
      nextDueDate: "",
      notes: "",
    },
  });

  useEffect(() => {
    const petExists = pets.some((p) => p.id === selectedPetId);
    if (!petExists && pets.length > 0) {
      setSelectedPetId(pets[0].id);
    } else if (pets.length === 0) {
      setSelectedPetId("");
    }
  }, [pets, selectedPetId]);

  useEffect(() => {
    form.setValue("petId", selectedPetId);
  }, [selectedPetId, form]);

  const { data: healthRecords = [], isLoading: recordsLoading } = useQuery<HealthRecord[]>({
    queryKey: ["/api/pets", selectedPetId, "health"],
    queryFn: async () => {
      if (!selectedPetId) return [];
      const res = await fetch(`/api/pets/${selectedPetId}/health`, { credentials: "include" });
      if (!res.ok) throw new Error("Erro ao buscar registros");
      return res.json();
    },
    enabled: !!selectedPetId,
  });

  const createRecordMutation = useMutation({
    mutationFn: async (data: CreateHealthRecord) => {
      const res = await apiRequest("POST", "/api/health-records", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pets", selectedPetId, "health"] });
      queryClient.invalidateQueries({ queryKey: ["/api/health-records"] });
      toast({
        title: "Registro criado",
        description: "O registro de saúde foi adicionado com sucesso.",
      });
      setDialogOpen(false);
      resetForm();
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao criar registro.",
        variant: "destructive",
      });
    },
  });

  const updateRecordMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<CreateHealthRecord> }) => {
      const res = await apiRequest("PATCH", `/api/health-records/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pets", selectedPetId, "health"] });
      queryClient.invalidateQueries({ queryKey: ["/api/health-records"] });
      toast({
        title: "Registro atualizado",
        description: "O registro de saúde foi atualizado com sucesso.",
      });
      setDialogOpen(false);
      resetForm();
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao atualizar registro.",
        variant: "destructive",
      });
    },
  });

  const deleteRecordMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/health-records/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pets", selectedPetId, "health"] });
      queryClient.invalidateQueries({ queryKey: ["/api/health-records"] });
      toast({
        title: "Registro removido",
        description: "O registro de saúde foi removido com sucesso.",
      });
      setDeleteConfirmOpen(false);
      setRecordToDelete(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao remover registro.",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    form.reset({
      petId: selectedPetId,
      recordType: "vaccine",
      title: "",
      date: new Date().toISOString().split("T")[0],
      description: "",
      veterinarian: "",
      clinic: "",
      weight: "",
      nextDueDate: "",
      notes: "",
    });
    setEditingRecord(null);
  };

  const handleOpenDialog = (type?: string) => {
    resetForm();
    if (type) {
      form.setValue("recordType", type as CreateHealthRecord["recordType"]);
    }
    setDialogOpen(true);
  };

  const handleEditRecord = (record: HealthRecord) => {
    setEditingRecord(record);
    form.reset({
      petId: record.petId,
      recordType: record.recordType as CreateHealthRecord["recordType"],
      title: record.title,
      date: record.date,
      description: record.description || "",
      veterinarian: record.veterinarian || "",
      clinic: record.clinic || "",
      weight: record.weight || "",
      nextDueDate: record.nextDueDate || "",
      notes: record.notes || "",
    });
    setDialogOpen(true);
  };

  const handleDeleteRecord = (id: string) => {
    setRecordToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (recordToDelete) {
      deleteRecordMutation.mutate(recordToDelete);
    }
  };

  const onSubmit = (data: CreateHealthRecord) => {
    if (editingRecord) {
      updateRecordMutation.mutate({ id: editingRecord.id, data });
    } else {
      createRecordMutation.mutate(data);
    }
  };

  const selectedPet = pets.find((p) => p.id === selectedPetId);

  const weightRecords = healthRecords
    .filter((r) => r.recordType === "weight" && r.weight)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const chartData = weightRecords.map((record) => ({
    date: new Date(record.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }),
    weight: parseFloat(record.weight || "0"),
    fullDate: record.date,
  }));

  const weightTrend = weightRecords.length >= 2
    ? parseFloat(weightRecords[weightRecords.length - 1].weight || "0") - parseFloat(weightRecords[weightRecords.length - 2].weight || "0")
    : 0;

  const filteredRecords = typeFilter === "all"
    ? healthRecords
    : healthRecords.filter((r) => r.recordType === typeFilter);

  const sortedRecords = [...filteredRecords].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const getRecordTypeInfo = (type: string) => {
    return RECORD_TYPES.find((t) => t.value === type) || RECORD_TYPES[0];
  };

  const isSaving = createRecordMutation.isPending || updateRecordMutation.isPending;
  const recordType = form.watch("recordType");

  if (pets.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <Scale className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-lg font-medium mb-2">Nenhum pet cadastrado</p>
          <p className="text-sm text-muted-foreground">
            Adicione um pet primeiro para acompanhar sua saúde
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3 flex-wrap">
          <Label htmlFor="pet-select" className="text-sm text-muted-foreground">
            Selecionar Pet:
          </Label>
          <Select value={selectedPetId} onValueChange={setSelectedPetId}>
            <SelectTrigger className="w-48" data-testid="select-health-pet">
              <SelectValue placeholder="Escolha um pet" />
            </SelectTrigger>
            <SelectContent>
              {pets.map((pet) => (
                <SelectItem key={pet.id} value={pet.id}>
                  {pet.name} ({pet.species === "dog" ? "Cão" : "Gato"})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button className="gap-2" onClick={() => handleOpenDialog()} data-testid="button-add-health-record">
          <Plus className="h-4 w-4" />
          Novo Registro
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
            <CardTitle className="text-base font-medium">
              Histórico de Peso
            </CardTitle>
            {weightRecords.length > 0 && (
              <div className="flex items-center gap-2">
                {weightTrend > 0 && (
                  <Badge variant="secondary" className="gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +{weightTrend.toFixed(1)} kg
                  </Badge>
                )}
                {weightTrend < 0 && (
                  <Badge variant="secondary" className="gap-1">
                    <TrendingDown className="h-3 w-3" />
                    {weightTrend.toFixed(1)} kg
                  </Badge>
                )}
                {weightTrend === 0 && weightRecords.length >= 2 && (
                  <Badge variant="outline" className="gap-1">
                    <Minus className="h-3 w-3" />
                    Estável
                  </Badge>
                )}
              </div>
            )}
          </CardHeader>
          <CardContent>
            {recordsLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-[250px] w-full" />
              </div>
            ) : chartData.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                <Scale className="h-8 w-8 mb-2 opacity-50" />
                <p className="text-sm">Nenhum registro de peso</p>
                <Button
                  variant="ghost"
                  className="mt-2"
                  onClick={() => handleOpenDialog("weight")}
                  data-testid="button-add-first-weight"
                >
                  Adicionar primeiro registro
                </Button>
              </div>
            ) : (
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <LineChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                    domain={["dataMin - 1", "dataMax + 1"]}
                    tickFormatter={(value) => `${value}kg`}
                  />
                  <ChartTooltip
                    content={<ChartTooltipContent />}
                    formatter={(value) => [`${value} kg`, "Peso"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="var(--color-weight)"
                    strokeWidth={2}
                    dot={{ fill: "var(--color-weight)", strokeWidth: 2 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
            <CardTitle className="text-base font-medium">
              Resumo de Saúde
            </CardTitle>
            {selectedPet && (
              <Badge variant="outline">{healthRecords.length} registro(s)</Badge>
            )}
          </CardHeader>
          <CardContent>
            {recordsLoading ? (
              <div className="grid grid-cols-2 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-20 w-full" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {RECORD_TYPES.slice(0, 6).map((type) => {
                  const count = healthRecords.filter((r) => r.recordType === type.value).length;
                  const TypeIcon = type.icon;
                  return (
                    <div
                      key={type.value}
                      className={`p-3 rounded-md ${type.color} cursor-pointer hover-elevate`}
                      onClick={() => setTypeFilter(type.value)}
                      data-testid={`summary-${type.value}`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <TypeIcon className="h-4 w-4" />
                        <span className="text-xs font-medium">{type.label}</span>
                      </div>
                      <span className="text-2xl font-bold">{count}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
          <CardTitle className="text-base font-medium">
            Todos os Registros
          </CardTitle>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-40" data-testid="select-filter-type">
              <SelectValue placeholder="Filtrar" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              {RECORD_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          {recordsLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : sortedRecords.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
              <FileText className="h-8 w-8 mb-2 opacity-50" />
              <p className="text-sm">
                {typeFilter === "all" ? "Nenhum registro de saúde" : `Nenhum registro de ${getRecordTypeInfo(typeFilter).label.toLowerCase()}`}
              </p>
              <Button
                variant="ghost"
                className="mt-2"
                onClick={() => handleOpenDialog(typeFilter === "all" ? undefined : typeFilter)}
              >
                Adicionar primeiro registro
              </Button>
            </div>
          ) : (
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {sortedRecords.map((record) => {
                const typeInfo = getRecordTypeInfo(record.recordType);
                const TypeIcon = typeInfo.icon;
                return (
                  <div
                    key={record.id}
                    className="flex items-start justify-between gap-3 p-3 rounded-md bg-muted/50"
                    data-testid={`health-record-${record.id}`}
                  >
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className={`p-2 rounded-md ${typeInfo.color}`}>
                        <TypeIcon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium truncate">{record.title}</span>
                          <Badge variant="outline" className="text-xs">
                            {typeInfo.label}
                          </Badge>
                          {record.weight && record.recordType === "weight" && (
                            <Badge variant="secondary" className="text-xs">
                              {record.weight} kg
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground flex-wrap">
                          <span className="flex items-center gap-1">
                            <CalendarDays className="h-3 w-3" />
                            {new Date(record.date).toLocaleDateString("pt-BR")}
                          </span>
                          {record.veterinarian && (
                            <span className="flex items-center gap-1">
                              <Stethoscope className="h-3 w-3" />
                              {record.veterinarian}
                            </span>
                          )}
                          {record.clinic && (
                            <span>{record.clinic}</span>
                          )}
                        </div>
                        {record.description && (
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {record.description}
                          </p>
                        )}
                        {record.nextDueDate && (
                          <Badge variant="secondary" className="mt-2 text-xs">
                            Próxima: {new Date(record.nextDueDate).toLocaleDateString("pt-BR")}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleEditRecord(record)}
                        data-testid={`button-edit-record-${record.id}`}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDeleteRecord(record.id)}
                        data-testid={`button-delete-record-${record.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={(open) => {
        setDialogOpen(open);
        if (!open) resetForm();
      }}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingRecord ? "Editar Registro" : "Novo Registro de Saúde"}
            </DialogTitle>
            <DialogDescription>
              {editingRecord
                ? "Atualize as informações do registro."
                : `Adicione um novo registro de saúde para ${selectedPet?.name || "seu pet"}.`}
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
              <FormField
                control={form.control}
                name="recordType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Registro</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-record-type">
                          <SelectValue placeholder="Selecione o tipo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {RECORD_TYPES.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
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
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Título</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ex: Vacina V10, Consulta de rotina..."
                        data-testid="input-record-title"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Data</FormLabel>
                      <FormControl>
                        <Input type="date" data-testid="input-record-date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {recordType === "weight" && (
                  <FormField
                    control={form.control}
                    name="weight"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Peso (kg)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            step="0.1"
                            min="0"
                            placeholder="Ex: 5.5"
                            data-testid="input-record-weight"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>

              {(recordType === "vaccine" || recordType === "deworming" || recordType === "medication") && (
                <FormField
                  control={form.control}
                  name="nextDueDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Próxima Data (opcional)</FormLabel>
                      <FormControl>
                        <Input type="date" data-testid="input-record-next-date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descrição (opcional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Detalhes adicionais..."
                        className="resize-none"
                        rows={2}
                        data-testid="input-record-description"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="veterinarian"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Veterinário (opcional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Nome do veterinário"
                          data-testid="input-record-vet"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="clinic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Clínica (opcional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Nome da clínica"
                          data-testid="input-record-clinic"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Observações (opcional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Notas adicionais..."
                        className="resize-none"
                        rows={2}
                        data-testid="input-record-notes"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit" disabled={isSaving} data-testid="button-save-record">
                  {isSaving ? "Salvando..." : editingRecord ? "Salvar Alterações" : "Adicionar"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusão</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja remover este registro? Esta ação não pode ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirmOpen(false)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDelete}
              disabled={deleteRecordMutation.isPending}
              data-testid="button-confirm-delete-record"
            >
              {deleteRecordMutation.isPending ? "Removendo..." : "Remover Registro"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
