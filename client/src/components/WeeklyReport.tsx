import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Minus, Calendar, CheckCircle2, Dog, Cat, Activity } from "lucide-react";
import type { HealthRecord } from "@shared/schema";

interface Habit {
  id: string;
  label: string;
  completed: boolean;
}

interface Pet {
  id: string;
  name: string;
  type: "dog" | "cat";
  breed?: string;
  age: number;
  weight?: number;
}

interface WeeklyReportProps {
  habits: Record<string, Habit[]>;
  pets: Pet[];
}

const CHART_COLORS = ["hsl(142, 76%, 36%)", "hsl(215, 76%, 50%)", "hsl(30, 80%, 50%)", "hsl(280, 60%, 50%)"];

export function WeeklyReport({ habits, pets }: WeeklyReportProps) {
  const { data: allHealthRecords = [] } = useQuery<HealthRecord[]>({
    queryKey: ["/api/health-records"],
    queryFn: async () => {
      const allRecords: HealthRecord[] = [];
      for (const pet of pets) {
        const res = await fetch(`/api/pets/${pet.id}/health`, { credentials: "include" });
        if (res.ok) {
          const records = await res.json();
          allRecords.push(...records);
        }
      }
      return allRecords;
    },
    enabled: pets.length > 0,
  });

  const weightRecords = useMemo(() => {
    return allHealthRecords
      .filter((r) => r.recordType === "weight" && r.weight)
      .map((r) => ({
        id: r.id,
        petId: r.petId,
        weight: parseFloat(r.weight || "0"),
        date: r.date,
      }));
  }, [allHealthRecords]);

  const vaccineRecords = useMemo(() => {
    return allHealthRecords
      .filter((r) => r.recordType === "vaccine")
      .map((r) => ({
        id: r.id,
        petId: r.petId,
        name: r.title,
        date: r.date,
        nextDate: r.nextDueDate || undefined,
      }));
  }, [allHealthRecords]);
  const weekData = useMemo(() => {
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - 6);
    
    const dailyStats: { date: string; dayName: string; completed: number; total: number; percentage: number }[] = [];
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);
      const dateKey = date.toISOString().split("T")[0];
      const dayHabits = habits[dateKey] || [];
      const completed = dayHabits.filter(h => h.completed).length;
      const total = dayHabits.length;
      
      dailyStats.push({
        date: dateKey,
        dayName: date.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", ""),
        completed,
        total,
        percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
      });
    }
    
    return dailyStats;
  }, [habits]);

  const weekSummary = useMemo(() => {
    const totalCompleted = weekData.reduce((sum, d) => sum + d.completed, 0);
    const totalHabits = weekData.reduce((sum, d) => sum + d.total, 0);
    const avgPercentage = totalHabits > 0 ? Math.round((totalCompleted / totalHabits) * 100) : 0;
    const daysWithActivity = weekData.filter(d => d.total > 0).length;
    const perfectDays = weekData.filter(d => d.total > 0 && d.completed === d.total).length;
    
    const firstHalfCompleted = weekData.slice(0, 4).reduce((sum, d) => sum + d.completed, 0);
    const firstHalfTotal = weekData.slice(0, 4).reduce((sum, d) => sum + d.total, 0);
    const secondHalfCompleted = weekData.slice(4, 7).reduce((sum, d) => sum + d.completed, 0);
    const secondHalfTotal = weekData.slice(4, 7).reduce((sum, d) => sum + d.total, 0);
    
    const firstHalfAvg = firstHalfTotal > 0 ? (firstHalfCompleted / firstHalfTotal) * 100 : 0;
    const secondHalfAvg = secondHalfTotal > 0 ? (secondHalfCompleted / secondHalfTotal) * 100 : 0;
    
    let trend: "up" | "down" | "stable" = "stable";
    if (secondHalfAvg > firstHalfAvg + 5) trend = "up";
    else if (secondHalfAvg < firstHalfAvg - 5) trend = "down";
    
    return {
      totalCompleted,
      totalHabits,
      avgPercentage,
      daysWithActivity,
      perfectDays,
      trend,
    };
  }, [weekData]);

  const petStats = useMemo(() => {
    const dogs = pets.filter(p => p.type === "dog").length;
    const cats = pets.filter(p => p.type === "cat").length;
    
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - 6);
    
    const recentWeightRecords = weightRecords.filter(r => {
      const recordDate = new Date(r.date);
      return recordDate >= weekStart && recordDate <= today;
    });
    
    const recentVaccines = vaccineRecords.filter(r => {
      const recordDate = new Date(r.date);
      return recordDate >= weekStart && recordDate <= today;
    });
    
    const upcomingVaccines = vaccineRecords.filter(r => {
      if (!r.nextDate) return false;
      const nextDate = new Date(r.nextDate);
      const inTwoWeeks = new Date(today);
      inTwoWeeks.setDate(today.getDate() + 14);
      return nextDate >= today && nextDate <= inTwoWeeks;
    });
    
    return {
      dogs,
      cats,
      total: pets.length,
      recentWeightRecords: recentWeightRecords.length,
      recentVaccines: recentVaccines.length,
      upcomingVaccines: upcomingVaccines.length,
    };
  }, [pets, weightRecords, vaccineRecords]);

  const petTypeData = useMemo(() => {
    if (pets.length === 0) return [];
    return [
      { name: "Cães", value: petStats.dogs, icon: Dog },
      { name: "Gatos", value: petStats.cats, icon: Cat },
    ].filter(item => item.value > 0);
  }, [pets.length, petStats.dogs, petStats.cats]);

  const habitChartData = weekData.map(d => ({
    name: d.dayName,
    completados: d.completed,
    pendentes: d.total - d.completed,
    percentual: d.percentage,
  }));

  const TrendIcon = weekSummary.trend === "up" ? TrendingUp : weekSummary.trend === "down" ? TrendingDown : Minus;
  const trendColor = weekSummary.trend === "up" ? "text-green-600" : weekSummary.trend === "down" ? "text-red-500" : "text-muted-foreground";
  const trendText = weekSummary.trend === "up" ? "Melhorando" : weekSummary.trend === "down" ? "Precisa atenção" : "Estável";

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm text-muted-foreground">Hábitos Completos</p>
                <p className="text-2xl font-bold" data-testid="text-total-completed">
                  {weekSummary.totalCompleted}/{weekSummary.totalHabits}
                </p>
              </div>
              <div className="p-3 rounded-full bg-primary/10">
                <CheckCircle2 className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm text-muted-foreground">Taxa de Conclusão</p>
                <p className="text-2xl font-bold" data-testid="text-avg-percentage">
                  {weekSummary.avgPercentage}%
                </p>
              </div>
              <div className="p-3 rounded-full bg-secondary/50">
                <Activity className="h-5 w-5 text-secondary-foreground" />
              </div>
            </div>
            <Progress value={weekSummary.avgPercentage} className="mt-3 h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm text-muted-foreground">Dias Perfeitos</p>
                <p className="text-2xl font-bold" data-testid="text-perfect-days">
                  {weekSummary.perfectDays}/7
                </p>
              </div>
              <div className="p-3 rounded-full bg-accent/50">
                <Calendar className="h-5 w-5 text-accent-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm text-muted-foreground">Tendência Semanal</p>
                <div className="flex items-center gap-2">
                  <TrendIcon className={`h-5 w-5 ${trendColor}`} />
                  <span className={`font-medium ${trendColor}`} data-testid="text-trend">
                    {trendText}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Progresso Diário</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={habitChartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis 
                    dataKey="name" 
                    className="text-xs" 
                    tick={{ fill: 'currentColor' }}
                  />
                  <YAxis 
                    className="text-xs" 
                    tick={{ fill: 'currentColor' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Bar 
                    dataKey="completados" 
                    name="Completados" 
                    fill="hsl(142, 76%, 36%)" 
                    radius={[4, 4, 0, 0]} 
                  />
                  <Bar 
                    dataKey="pendentes" 
                    name="Pendentes" 
                    fill="hsl(var(--muted))" 
                    radius={[4, 4, 0, 0]} 
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Meus Pets</CardTitle>
          </CardHeader>
          <CardContent>
            {pets.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
                <Dog className="h-10 w-10 mb-2 opacity-50" />
                <p className="text-sm">Nenhum pet cadastrado</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={petTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={60}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {petTypeData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                        ))}
                      </Pie>
                      <Legend />
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="text-muted-foreground">Registros de peso esta semana</span>
                    <Badge variant="secondary" data-testid="badge-weight-records">
                      {petStats.recentWeightRecords}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="text-muted-foreground">Vacinas aplicadas esta semana</span>
                    <Badge variant="secondary" data-testid="badge-vaccine-records">
                      {petStats.recentVaccines}
                    </Badge>
                  </div>
                  {petStats.upcomingVaccines > 0 && (
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="text-muted-foreground">Vacinas próximas (14 dias)</span>
                      <Badge variant="outline" className="border-orange-500 text-orange-600" data-testid="badge-upcoming-vaccines">
                        {petStats.upcomingVaccines}
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Detalhes da Semana</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {weekData.map((day, index) => (
              <div
                key={day.date}
                className="text-center p-3 rounded-md bg-muted/30"
                data-testid={`day-stats-${index}`}
              >
                <p className="text-xs font-medium uppercase text-muted-foreground mb-1">
                  {day.dayName}
                </p>
                <p className="text-lg font-bold">
                  {day.percentage}%
                </p>
                <p className="text-xs text-muted-foreground">
                  {day.completed}/{day.total}
                </p>
                <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${day.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
