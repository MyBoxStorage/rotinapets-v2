import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HelpCircle, ArrowRight, RotateCcw, CheckCircle2 } from "lucide-react";

export interface QuizQuestion {
  id: string;
  question: string;
  options: { id: string; label: string; value: number }[];
}

export interface QuizResult {
  title: string;
  description: string;
  tips: string[];
}

interface QuizCardProps {
  title: string;
  description: string;
  questions: QuizQuestion[];
  getResult: (score: number) => QuizResult;
}

export function QuizCard({ title, description, questions, getResult }: QuizCardProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  const totalScore = answers.reduce((sum, val) => sum + val, 0);
  const result = getResult(totalScore);

  if (showResult) {
    return (
      <Card data-testid="card-quiz-result">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="h-5 w-5 text-secondary" />
            <Badge variant="secondary">Resultado</Badge>
          </div>
          <CardTitle>{result.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">{result.description}</p>
          <div className="space-y-2">
            <p className="text-sm font-medium">Dicas para você:</p>
            <ul className="space-y-1">
              {result.tips.map((tip, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-secondary">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <Button
            variant="outline"
            className="w-full gap-2"
            onClick={resetQuiz}
            data-testid="button-restart-quiz"
          >
            <RotateCcw className="h-4 w-4" />
            Refazer Quiz
          </Button>
        </CardContent>
      </Card>
    );
  }

  const question = questions[currentQuestion];

  return (
    <Card data-testid="card-quiz">
      <CardHeader>
        <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            <Badge variant="outline">{title}</Badge>
          </div>
          <span className="text-sm text-muted-foreground">
            {currentQuestion + 1}/{questions.length}
          </span>
        </div>
        <CardTitle className="text-lg">{question.question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        {question.options.map((option) => (
          <Button
            key={option.id}
            variant="outline"
            className="w-full justify-between gap-2 h-auto py-3 px-4"
            onClick={() => handleAnswer(option.value)}
            data-testid={`button-quiz-option-${option.id}`}
          >
            <span className="text-left">{option.label}</span>
            <ArrowRight className="h-4 w-4 flex-shrink-0" />
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
