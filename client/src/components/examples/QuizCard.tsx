import { QuizCard, QuizQuestion, QuizResult } from "../QuizCard";

export default function QuizCardExample() {
  const questions: QuizQuestion[] = [
    {
      id: "1",
      question: "Como você prefere começar o dia?",
      options: [
        { id: "a", label: "Acordo cedo e faço exercícios", value: 3 },
        { id: "b", label: "Acordo no último minuto possível", value: 1 },
        { id: "c", label: "Acordo tranquilo e tomo café devagar", value: 2 },
      ],
    },
    {
      id: "2",
      question: "Como você organiza suas tarefas?",
      options: [
        { id: "a", label: "Lista detalhada com horários", value: 3 },
        { id: "b", label: "Faço o que lembro na hora", value: 1 },
        { id: "c", label: "Tenho uma lista básica", value: 2 },
      ],
    },
    {
      id: "3",
      question: "Como está sua rotina com os pets?",
      options: [
        { id: "a", label: "Horários fixos para tudo", value: 3 },
        { id: "b", label: "Bem flexível, sem horários", value: 1 },
        { id: "c", label: "Alguns horários definidos", value: 2 },
      ],
    },
  ];

  const getResult = (score: number): QuizResult => {
    if (score >= 7) {
      return {
        title: "Organizador Nato",
        description: "Você é super organizado! Sua rotina é bem estruturada.",
        tips: [
          "Continue mantendo sua disciplina",
          "Experimente adicionar mais momentos de lazer",
          "Compartilhe suas dicas com outros",
        ],
      };
    } else if (score >= 5) {
      return {
        title: "Em Equilíbrio",
        description: "Você tem um bom equilíbrio entre organização e flexibilidade.",
        tips: [
          "Defina mais horários fixos para pets",
          "Crie lembretes para tarefas importantes",
          "Reserve tempo para você mesmo",
        ],
      };
    } else {
      return {
        title: "Espírito Livre",
        description: "Você prefere flexibilidade, mas pode se beneficiar de mais estrutura.",
        tips: [
          "Comece com 3 hábitos fixos por dia",
          "Use o tracker de hábitos do Rotina Pets",
          "Defina horários para alimentar seus pets",
        ],
      };
    }
  };

  return (
    <div className="max-w-md p-4">
      <QuizCard
        title="Tipo de Rotina"
        description="Descubra seu perfil de organização"
        questions={questions}
        getResult={getResult}
      />
    </div>
  );
}
