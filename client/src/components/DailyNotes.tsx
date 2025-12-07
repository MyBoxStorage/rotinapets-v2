import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Save, Sparkles } from "lucide-react";

const templates = [
  { id: "success", label: "O que deu certo hoje?", icon: "✓" },
  { id: "improve", label: "O que posso melhorar?", icon: "↑" },
  { id: "grateful", label: "Pelo que sou grato(a)?", icon: "♥" },
  { id: "pets", label: "Como estão meus pets?", icon: "🐾" },
];

interface DailyNotesProps {
  value: string;
  onChange: (value: string) => void;
  onSave: () => void;
}

export function DailyNotes({ value, onChange, onSave }: DailyNotesProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const applyTemplate = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    if (template) {
      const newText = value ? `${value}\n\n${template.label}\n` : `${template.label}\n`;
      onChange(newText);
      setSelectedTemplate(templateId);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-base font-medium">Diário de Hoje</CardTitle>
        </div>
        <Button
          size="sm"
          onClick={onSave}
          className="gap-1"
          data-testid="button-save-notes"
        >
          <Save className="h-4 w-4" />
          Salvar
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Sparkles className="h-3 w-3" />
            Templates:
          </span>
          {templates.map((template) => (
            <Badge
              key={template.id}
              variant={selectedTemplate === template.id ? "default" : "outline"}
              className="cursor-pointer text-xs"
              onClick={() => applyTemplate(template.id)}
              data-testid={`badge-template-${template.id}`}
            >
              {template.label}
            </Badge>
          ))}
        </div>

        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Escreva suas reflexões do dia..."
          className="min-h-[150px] resize-none"
          data-testid="textarea-daily-notes"
        />
      </CardContent>
    </Card>
  );
}
