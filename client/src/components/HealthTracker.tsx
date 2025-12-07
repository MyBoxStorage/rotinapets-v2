import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Syringe, Scale, Calendar, Plus, AlertCircle } from "lucide-react";

export interface HealthRecord {
  id: string;
  type: "vaccine" | "weight" | "vet";
  label: string;
  date: string;
  value?: string;
  nextDate?: string;
}

interface HealthTrackerProps {
  petName: string;
  records: HealthRecord[];
  onAddRecord?: () => void;
}

const typeIcons = {
  vaccine: Syringe,
  weight: Scale,
  vet: Calendar,
};

const typeLabels = {
  vaccine: "Vacina",
  weight: "Peso",
  vet: "Consulta",
};

export function HealthTracker({ petName, records, onAddRecord }: HealthTrackerProps) {
  const upcomingRecords = records.filter(
    (r) => r.nextDate && new Date(r.nextDate) > new Date()
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
        <CardTitle className="text-base font-medium">
          Saúde de {petName}
        </CardTitle>
        <Button
          size="sm"
          variant="outline"
          className="gap-1"
          onClick={onAddRecord}
          data-testid="button-add-health-record"
        >
          <Plus className="h-4 w-4" />
          Adicionar
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {upcomingRecords.length > 0 && (
          <div className="p-3 rounded-md bg-primary/10 border border-primary/20">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Próximos compromissos</span>
            </div>
            <div className="space-y-1">
              {upcomingRecords.slice(0, 3).map((record) => (
                <p key={record.id} className="text-xs text-muted-foreground">
                  {record.label} - {record.nextDate}
                </p>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          {records.slice(0, 5).map((record) => {
            const Icon = typeIcons[record.type];
            return (
              <div
                key={record.id}
                className="flex items-center justify-between gap-2 p-2 rounded-md hover-elevate"
                data-testid={`health-record-${record.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{record.label}</p>
                    <p className="text-xs text-muted-foreground">{record.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {record.value && (
                    <Badge variant="secondary">{record.value}</Badge>
                  )}
                  <Badge variant="outline" className="text-xs">
                    {typeLabels[record.type]}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
