import { FeatureCard } from "../FeatureCard";
import { Calendar, Dog, Lightbulb } from "lucide-react";

export default function FeatureCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <FeatureCard
        icon={Calendar}
        title="Controle de Rotina"
        description="Organize suas tarefas diárias com checklists e calendário integrado."
        color="primary"
      />
      <FeatureCard
        icon={Dog}
        title="Cuidados com Pets"
        description="Acompanhe a saúde e rotina dos seus animais de estimação."
        color="dog"
      />
      <FeatureCard
        icon={Lightbulb}
        title="Dicas de Bem-estar"
        description="Receba dicas de produtividade e qualidade de vida."
        color="secondary"
      />
    </div>
  );
}
