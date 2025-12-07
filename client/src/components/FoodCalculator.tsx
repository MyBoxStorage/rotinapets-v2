import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  Utensils,
  Calculator,
  Dog,
  Cat,
  Scale,
  Zap,
  Info,
  RotateCcw,
} from "lucide-react";
interface PetBasic {
  id: string;
  name: string;
  species: string;
  breed?: string | null;
  birthDate?: string | null;
  weight?: string | null;
  activityLevel?: string | null;
}

interface FoodCalculatorProps {
  pets?: PetBasic[];
}

interface CalculationResult {
  dailyCalories: number;
  dailyPortionGrams: number;
  mealsPerDay: number;
  portionPerMeal: number;
}

const ACTIVITY_LEVELS = [
  { value: "low", label: "Baixa", factor: 1.0, description: "Sedentário, pouca atividade" },
  { value: "medium", label: "Média", factor: 1.4, description: "Atividade moderada diária" },
  { value: "high", label: "Alta", factor: 1.8, description: "Muito ativo, atleta" },
] as const;

const AGE_FACTORS = {
  veryYoungPuppy: { min: 0, max: 0.42, factor: 2.5, label: "Filhote (0-5 meses)" },
  puppy: { min: 0.42, max: 1, factor: 2.0, label: "Filhote (5-12 meses)" },
  adult: { min: 1, max: 7, factor: 1.0, label: "Adulto (1-7 anos)" },
  senior: { min: 7, max: 20, factor: 0.8, label: "Idoso (7+ anos)" },
};

function calculateAge(birthDate: string | null): number {
  if (!birthDate) return 3;
  const birth = new Date(birthDate);
  const today = new Date();
  const ageInYears = (today.getTime() - birth.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
  return Math.max(0, ageInYears);
}

function getAgeFactor(age: number): number {
  if (age < 0.42) return AGE_FACTORS.veryYoungPuppy.factor;
  if (age < 1) return AGE_FACTORS.puppy.factor;
  if (age > 7) return AGE_FACTORS.senior.factor;
  return AGE_FACTORS.adult.factor;
}

function getAgeLabel(age: number): string {
  if (age < 0.42) return AGE_FACTORS.veryYoungPuppy.label;
  if (age < 1) return AGE_FACTORS.puppy.label;
  if (age > 7) return AGE_FACTORS.senior.label;
  return AGE_FACTORS.adult.label;
}

function calculateDailyCalories(
  species: "dog" | "cat",
  weightKg: number,
  activityFactor: number,
  ageFactor: number
): number {
  const rer = 70 * Math.pow(weightKg, 0.75);
  
  let speciesFactor = 1.0;
  if (species === "cat") {
    speciesFactor = 0.9;
  }
  
  return Math.round(rer * activityFactor * ageFactor * speciesFactor);
}

function caloriesToGrams(calories: number, caloriesPerGram: number): number {
  if (caloriesPerGram <= 0) return 0;
  return Math.round(calories / caloriesPerGram);
}

export function FoodCalculator({ pets = [] }: FoodCalculatorProps) {
  const [selectedPetId, setSelectedPetId] = useState<string>("");
  const [manualWeight, setManualWeight] = useState<string>("");
  const [manualSpecies, setManualSpecies] = useState<"dog" | "cat">("dog");
  const [activityLevel, setActivityLevel] = useState<"low" | "medium" | "high">("medium");
  const [ageYears, setAgeYears] = useState<number>(3);
  const [caloriesPerGram, setCaloriesPerGram] = useState<string>("3.5");
  const [mealsPerDay, setMealsPerDay] = useState<number>(2);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [useManualInput, setUseManualInput] = useState<boolean>(pets.length === 0);

  useEffect(() => {
    if (pets.length > 0 && !selectedPetId) {
      setSelectedPetId(pets[0].id);
    }
  }, [pets, selectedPetId]);

  useEffect(() => {
    if (selectedPetId && !useManualInput) {
      const pet = pets.find(p => p.id === selectedPetId);
      if (pet) {
        if (pet.weight) {
          setManualWeight(pet.weight.toString());
        }
        setManualSpecies(pet.species as "dog" | "cat");
        if (pet.activityLevel) {
          setActivityLevel(pet.activityLevel as "low" | "medium" | "high");
        }
        if (pet.birthDate) {
          const age = calculateAge(pet.birthDate);
          setAgeYears(Math.round(age * 10) / 10);
        }
      }
    }
  }, [selectedPetId, pets, useManualInput]);

  const handleCalculate = () => {
    const weight = parseFloat(manualWeight);
    const calPerGram = parseFloat(caloriesPerGram);
    
    if (isNaN(weight) || weight <= 0) {
      return;
    }
    
    const activityFactor = ACTIVITY_LEVELS.find(a => a.value === activityLevel)?.factor || 1.4;
    const ageFactor = getAgeFactor(ageYears);
    
    const dailyCalories = calculateDailyCalories(manualSpecies, weight, activityFactor, ageFactor);
    const dailyPortionGrams = caloriesToGrams(dailyCalories, calPerGram);
    const portionPerMeal = Math.round(dailyPortionGrams / mealsPerDay);
    
    setResult({
      dailyCalories,
      dailyPortionGrams,
      mealsPerDay,
      portionPerMeal,
    });
  };

  const handleReset = () => {
    setManualWeight("");
    setActivityLevel("medium");
    setAgeYears(3);
    setCaloriesPerGram("3.5");
    setMealsPerDay(2);
    setResult(null);
    if (pets.length > 0) {
      setSelectedPetId(pets[0].id);
      setUseManualInput(false);
    }
  };

  const selectedPet = pets.find(p => p.id === selectedPetId);
  const currentActivityInfo = ACTIVITY_LEVELS.find(a => a.value === activityLevel);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Calculator className="h-4 w-4" />
              Dados para Cálculo
            </CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleReset}
              title="Limpar formulário"
              data-testid="button-reset-calculator"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-5">
            {pets.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <Label className="text-sm">Selecionar Pet</Label>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setUseManualInput(!useManualInput)}
                    data-testid="button-toggle-manual"
                  >
                    {useManualInput ? "Usar pet cadastrado" : "Digitar manualmente"}
                  </Button>
                </div>
                {!useManualInput && (
                  <Select value={selectedPetId} onValueChange={setSelectedPetId}>
                    <SelectTrigger data-testid="select-calculator-pet">
                      <SelectValue placeholder="Escolha um pet" />
                    </SelectTrigger>
                    <SelectContent>
                      {pets.map((pet) => (
                        <SelectItem key={pet.id} value={pet.id}>
                          <div className="flex items-center gap-2">
                            {pet.species === "dog" ? (
                              <Dog className="h-4 w-4" />
                            ) : (
                              <Cat className="h-4 w-4" />
                            )}
                            {pet.name}
                            {pet.weight && (
                              <span className="text-muted-foreground">({pet.weight} kg)</span>
                            )}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
            )}

            {(useManualInput || pets.length === 0) && (
              <div className="space-y-2">
                <Label htmlFor="species">Tipo de Pet</Label>
                <Select value={manualSpecies} onValueChange={(v) => setManualSpecies(v as "dog" | "cat")}>
                  <SelectTrigger data-testid="select-species">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dog">
                      <div className="flex items-center gap-2">
                        <Dog className="h-4 w-4" />
                        Cachorro
                      </div>
                    </SelectItem>
                    <SelectItem value="cat">
                      <div className="flex items-center gap-2">
                        <Cat className="h-4 w-4" />
                        Gato
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="weight" className="flex items-center gap-2">
                <Scale className="h-4 w-4" />
                Peso (kg)
              </Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                min="0.1"
                max="100"
                placeholder="Ex: 10.5"
                value={manualWeight}
                onChange={(e) => setManualWeight(e.target.value)}
                data-testid="input-weight"
              />
            </div>

            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Nível de Atividade
              </Label>
              <Select value={activityLevel} onValueChange={(v) => setActivityLevel(v as "low" | "medium" | "high")}>
                <SelectTrigger data-testid="select-activity">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ACTIVITY_LEVELS.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      <div className="flex flex-col">
                        <span>{level.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {currentActivityInfo && (
                <p className="text-xs text-muted-foreground">{currentActivityInfo.description}</p>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Label>Idade (anos)</Label>
                <Badge variant="outline">{getAgeLabel(ageYears)}</Badge>
              </div>
              <Slider
                value={[ageYears]}
                onValueChange={(v) => setAgeYears(v[0])}
                max={20}
                min={0}
                step={0.5}
                className="w-full"
                data-testid="slider-age"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0 anos</span>
                <span className="font-medium">{ageYears.toFixed(1)} anos</span>
                <span>20 anos</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="calories" className="flex items-center gap-2">
                <Info className="h-4 w-4" />
                Calorias por grama da ração
              </Label>
              <Input
                id="calories"
                type="number"
                step="0.1"
                min="1"
                max="10"
                placeholder="Ex: 3.5"
                value={caloriesPerGram}
                onChange={(e) => setCaloriesPerGram(e.target.value)}
                data-testid="input-calories"
              />
              <p className="text-xs text-muted-foreground">
                Consulte a embalagem da ração. Valor típico: 3.0-4.0 kcal/g
              </p>
            </div>

            <div className="space-y-2">
              <Label>Refeições por dia</Label>
              <div className="flex gap-2 flex-wrap">
                {[1, 2, 3, 4].map((n) => (
                  <Button
                    key={n}
                    variant={mealsPerDay === n ? "default" : "outline"}
                    size="sm"
                    onClick={() => setMealsPerDay(n)}
                    data-testid={`button-meals-${n}`}
                  >
                    {n}x
                  </Button>
                ))}
              </div>
            </div>

            <Button
              className="w-full gap-2"
              onClick={handleCalculate}
              disabled={!manualWeight || parseFloat(manualWeight) <= 0}
              data-testid="button-calculate"
            >
              <Calculator className="h-4 w-4" />
              Calcular Quantidade
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Utensils className="h-4 w-4" />
              Resultado
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!result ? (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <Utensils className="h-12 w-12 mb-4 opacity-50" />
                <p className="text-sm text-center">
                  Preencha os dados ao lado e clique em calcular para ver a recomendação de ração
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {selectedPet && !useManualInput && (
                  <div className="flex items-center gap-3 p-3 rounded-md bg-muted/50">
                    {selectedPet.species === "dog" ? (
                      <Dog className="h-6 w-6" />
                    ) : (
                      <Cat className="h-6 w-6" />
                    )}
                    <div>
                      <p className="font-medium">{selectedPet.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {selectedPet.breed || (selectedPet.species === "dog" ? "Cachorro" : "Gato")}
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-100">
                    <p className="text-sm font-medium mb-1">Calorias Diárias</p>
                    <p className="text-3xl font-bold" data-testid="text-daily-calories">
                      {result.dailyCalories}
                    </p>
                    <p className="text-xs opacity-80">kcal/dia</p>
                  </div>

                  <div className="p-4 rounded-md bg-green-100 dark:bg-green-950 text-green-900 dark:text-green-100">
                    <p className="text-sm font-medium mb-1">Ração Total</p>
                    <p className="text-3xl font-bold" data-testid="text-daily-grams">
                      {result.dailyPortionGrams}
                    </p>
                    <p className="text-xs opacity-80">gramas/dia</p>
                  </div>
                </div>

                <div className="p-4 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-100">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="text-sm font-medium">Por Refeição</p>
                    <Badge variant="secondary" className="text-xs">
                      {result.mealsPerDay}x ao dia
                    </Badge>
                  </div>
                  <p className="text-4xl font-bold" data-testid="text-per-meal">
                    {result.portionPerMeal}g
                  </p>
                  <p className="text-xs opacity-80 mt-1">
                    Divida em {result.mealsPerDay} porções iguais
                  </p>
                </div>

                <div className="p-3 rounded-md bg-muted/50 text-sm text-muted-foreground space-y-2">
                  <p className="flex items-start gap-2">
                    <Info className="h-4 w-4 mt-0.5 shrink-0" />
                    <span>
                      Esta é uma estimativa baseada em fórmulas veterinárias padrão. 
                      Ajuste conforme orientação do veterinário e condição corporal do pet.
                    </span>
                  </p>
                  <p className="text-xs">
                    Fórmula: RER = 70 × peso^0.75 × fator atividade × fator idade{manualSpecies === "cat" ? " × 0.9" : ""}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-medium">Guia Rápido</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-md bg-muted/50">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Scale className="h-4 w-4" />
                Peso Ideal
              </h4>
              <p className="text-sm text-muted-foreground">
                Mantenha o peso saudável do seu pet. Você deve conseguir sentir as costelas 
                sem ver, e a cintura deve ser visível de cima.
              </p>
            </div>

            <div className="p-4 rounded-md bg-muted/50">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Ajuste por Atividade
              </h4>
              <p className="text-sm text-muted-foreground">
                Pets mais ativos precisam de mais calorias. Aumente a quantidade 
                em dias de maior exercício físico.
              </p>
            </div>

            <div className="p-4 rounded-md bg-muted/50">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Utensils className="h-4 w-4" />
                Frequência
              </h4>
              <p className="text-sm text-muted-foreground">
                Filhotes: 3-4 refeições/dia. Adultos: 2 refeições/dia. 
                Evite deixar comida disponível o dia todo.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
