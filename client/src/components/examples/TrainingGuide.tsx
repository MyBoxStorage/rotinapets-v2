import { useState } from "react";
import { TrainingGuide, GuideStep } from "../TrainingGuide";
import dogImage from "@assets/generated_images/happy_trained_dog_home.png";

export default function TrainingGuideExample() {
  const [steps, setSteps] = useState<GuideStep[]>([
    { id: "1", title: "Prepare petiscos", description: "Use petiscos pequenos e saborosos como recompensa.", completed: true },
    { id: "2", title: "Chame a atenção", description: "Segure o petisco próximo ao focinho do cão.", completed: true },
    { id: "3", title: "Mova para cima", description: "Leve o petisco acima da cabeça do cão lentamente.", completed: false },
    { id: "4", title: "Diga o comando", description: "Quando ele sentar naturalmente, diga 'Senta!' claramente.", completed: false },
    { id: "5", title: "Recompense imediatamente", description: "Dê o petisco e elogie assim que ele sentar.", completed: false },
  ]);

  const handleToggle = (stepId: string) => {
    setSteps(steps.map((s) => (s.id === stepId ? { ...s, completed: !s.completed } : s)));
  };

  return (
    <div className="max-w-lg p-4">
      <TrainingGuide
        title="Ensinar o Comando Senta"
        description="Um dos comandos mais básicos e importantes para começar o adestramento do seu cão."
        difficulty="easy"
        duration="5-10 min"
        steps={steps}
        imageUrl={dogImage}
        videoUrl="https://youtube.com"
        onStepToggle={handleToggle}
        onWatchVideo={() => console.log("Watch video")}
      />
    </div>
  );
}
