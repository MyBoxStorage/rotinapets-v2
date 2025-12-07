import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Plus, Scale, Syringe, Trash2, TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { Pet } from "@/components/PetCard";

export interface WeightRecord {
  id: string;
  petId: string;
  date: string;
  weight: number;
}

export interface VaccineRecord {
  id: string;
  petId: string;
  name: string;
  date: string;
  nextDate?: string;
}

interface PetHealthChartsProps {
  pets: Pet[];
  weightRecords: WeightRecord[];
  vaccineRecords: VaccineRecord[];
  onAddWeightRecord: (record: Omit<WeightRecord, "id">) => void;
  onRemoveWeightRecord: (id: string) => void;
  onAddVaccineRecord: (record: Omit<VaccineRecord, "id">) => void;
  onRemoveVaccineRecord: (id: string) => void;
}

const chartConfig = {
  weight: {
    label: "Peso (kg)",
    color: "hsl(var(--primary))",
  },
  vaccines: {
    label: "Vacinas",
    color: "hsl(var(--secondary))",
  },
};

export function PetHealthCharts({
  pets,
  weightRecords,
  vaccineRecords,
  onAddWeightRecord,
  onRemoveWeightRecord,
  onAddVaccineRecord,
  onRemoveVaccineRecord,
}: PetHealthChartsProps) {
  const [selectedPetId, setSelectedPetId] = useState<string>(pets[0]?.id || "");

  useEffect(() => {
    const petExists = pets.some((p) => p.id === selectedPetId);
    if (!petExists && pets.length > 0) {
      setSelectedPetId(pets[0].id);
    } else if (pets.length === 0) {
      setSelectedPetId("");
    }
  }, [pets, selectedPetId]);

  const [weightDialogOpen, setWeightDialogOpen] = useState(false);
  const [vaccineDialogOpen, setVaccineDialogOpen] = useState(false);
  const [newWeight, setNewWeight] = useState("");
  const [newWeightDate, setNewWeightDate] = useState(new Date().toISOString().split("T")[0]);
  const [newVaccineName, setNewVaccineName] = useState("");
  const [newVaccineDate, setNewVaccineDate] = useState(new Date().toISOString().split("T")[0]);
  const [newVaccineNextDate, setNewVaccineNextDate] = useState("");

  const selectedPet = pets.find((p) => p.id === selectedPetId);

  const petWeightRecords = weightRecords
    .filter((r) => r.petId === selectedPetId)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const petVaccineRecords = vaccineRecords
    .filter((r) => r.petId === selectedPetId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const chartData = petWeightRecords.map((record) => ({
    date: new Date(record.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }),
    weight: record.weight,
    fullDate: record.date,
  }));

  const vaccineChartData = petVaccineRecords.reduce((acc, record) => {
    const month = new Date(record.date).toLocaleDateString("pt-BR", { month: "short", year: "2-digit" });
    const existing = acc.find((item) => item.month === month);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ month, count: 1 });
    }
    return acc;
  }, [] as { month: string; count: number }[]);

  const weightTrend = petWeightRecords.length >= 2
    ? petWeightRecords[petWeightRecords.length - 1].weight - petWeightRecords[petWeightRecords.length - 2].weight
    : 0;

  const handleAddWeight = () => {
    if (!newWeight || !selectedPetId) return;
    onAddWeightRecord({
      petId: selectedPetId,
      date: newWeightDate,
      weight: parseFloat(newWeight),
    });
    setNewWeight("");
    setNewWeightDate(new Date().toISOString().split("T")[0]);
    setWeightDialogOpen(false);
  };

  const handleAddVaccine = () => {
    if (!newVaccineName || !selectedPetId) return;
    onAddVaccineRecord({
      petId: selectedPetId,
      name: newVaccineName,
      date: newVaccineDate,
      nextDate: newVaccineNextDate || undefined,
    });
    setNewVaccineName("");
    setNewVaccineDate(new Date().toISOString().split("T")[0]);
    setNewVaccineNextDate("");
    setVaccineDialogOpen(false);
  };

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
        <div className="flex items-center gap-3">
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
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setWeightDialogOpen(true)}
            data-testid="button-add-weight"
          >
            <Scale className="h-4 w-4" />
            Registrar Peso
          </Button>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setVaccineDialogOpen(true)}
            data-testid="button-add-vaccine"
          >
            <Syringe className="h-4 w-4" />
            Registrar Vacina
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
            <CardTitle className="text-base font-medium">
              Histórico de Peso
            </CardTitle>
            {petWeightRecords.length > 0 && (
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
                {weightTrend === 0 && petWeightRecords.length >= 2 && (
                  <Badge variant="outline" className="gap-1">
                    <Minus className="h-3 w-3" />
                    Estável
                  </Badge>
                )}
              </div>
            )}
          </CardHeader>
          <CardContent>
            {chartData.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                <Scale className="h-8 w-8 mb-2 opacity-50" />
                <p className="text-sm">Nenhum registro de peso</p>
                <Button
                  variant="ghost"
                  className="mt-2"
                  onClick={() => setWeightDialogOpen(true)}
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

            {petWeightRecords.length > 0 && (
              <div className="mt-4 space-y-2 max-h-32 overflow-y-auto">
                {petWeightRecords.slice().reverse().slice(0, 5).map((record) => (
                  <div
                    key={record.id}
                    className="flex items-center justify-between gap-2 p-2 rounded-md bg-muted/50"
                    data-testid={`weight-record-${record.id}`}
                  >
                    <div className="flex items-center gap-2">
                      <Scale className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{record.weight} kg</span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(record.date).toLocaleDateString("pt-BR")}
                      </span>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6"
                      onClick={() => onRemoveWeightRecord(record.id)}
                      data-testid={`button-remove-weight-${record.id}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
            <CardTitle className="text-base font-medium">
              Vacinas Aplicadas
            </CardTitle>
            {petVaccineRecords.length > 0 && (
              <Badge variant="outline">{petVaccineRecords.length} vacina(s)</Badge>
            )}
          </CardHeader>
          <CardContent>
            {vaccineChartData.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                <Syringe className="h-8 w-8 mb-2 opacity-50" />
                <p className="text-sm">Nenhuma vacina registrada</p>
                <Button
                  variant="ghost"
                  className="mt-2"
                  onClick={() => setVaccineDialogOpen(true)}
                >
                  Adicionar primeira vacina
                </Button>
              </div>
            ) : (
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <BarChart data={vaccineChartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <ChartTooltip
                    content={<ChartTooltipContent />}
                    formatter={(value) => [`${value}`, "Vacinas"]}
                  />
                  <Bar
                    dataKey="count"
                    fill="var(--color-vaccines)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ChartContainer>
            )}

            {petVaccineRecords.length > 0 && (
              <div className="mt-4 space-y-2 max-h-32 overflow-y-auto">
                {petVaccineRecords.slice(0, 5).map((record) => (
                  <div
                    key={record.id}
                    className="flex items-center justify-between gap-2 p-2 rounded-md bg-muted/50"
                    data-testid={`vaccine-record-${record.id}`}
                  >
                    <div className="flex items-center gap-2 flex-wrap">
                      <Syringe className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{record.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(record.date).toLocaleDateString("pt-BR")}
                      </span>
                      {record.nextDate && (
                        <Badge variant="secondary" className="text-xs">
                          Próxima: {new Date(record.nextDate).toLocaleDateString("pt-BR")}
                        </Badge>
                      )}
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6"
                      onClick={() => onRemoveVaccineRecord(record.id)}
                      data-testid={`button-remove-vaccine-${record.id}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={weightDialogOpen} onOpenChange={setWeightDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar Peso</DialogTitle>
            <DialogDescription>
              Adicione um novo registro de peso para {selectedPet?.name || "seu pet"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="weight-value">Peso (kg)</Label>
              <Input
                id="weight-value"
                type="number"
                step="0.1"
                min="0"
                value={newWeight}
                onChange={(e) => setNewWeight(e.target.value)}
                placeholder="Ex: 5.5"
                data-testid="input-weight-value"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight-date">Data</Label>
              <Input
                id="weight-date"
                type="date"
                value={newWeightDate}
                onChange={(e) => setNewWeightDate(e.target.value)}
                data-testid="input-weight-date"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setWeightDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleAddWeight} data-testid="button-save-weight">
              Salvar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={vaccineDialogOpen} onOpenChange={setVaccineDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar Vacina</DialogTitle>
            <DialogDescription>
              Adicione um novo registro de vacina para {selectedPet?.name || "seu pet"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="vaccine-name">Nome da Vacina</Label>
              <Input
                id="vaccine-name"
                value={newVaccineName}
                onChange={(e) => setNewVaccineName(e.target.value)}
                placeholder="Ex: V10, Antirrábica"
                data-testid="input-vaccine-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vaccine-date">Data de Aplicação</Label>
              <Input
                id="vaccine-date"
                type="date"
                value={newVaccineDate}
                onChange={(e) => setNewVaccineDate(e.target.value)}
                data-testid="input-vaccine-date"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vaccine-next-date">Próxima Dose (opcional)</Label>
              <Input
                id="vaccine-next-date"
                type="date"
                value={newVaccineNextDate}
                onChange={(e) => setNewVaccineNextDate(e.target.value)}
                data-testid="input-vaccine-next-date"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setVaccineDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleAddVaccine} data-testid="button-save-vaccine">
              Salvar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
