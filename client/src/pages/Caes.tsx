import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrainingGuide, GuideStep } from "@/components/TrainingGuide";
import { HealthTracker, HealthRecord as HealthRecordUI } from "@/components/HealthTracker";
import { QuizCard, QuizQuestion, QuizResult } from "@/components/QuizCard";
import type { Pet, HealthRecord } from "@shared/schema";
import {
  Dog,
  BookOpen,
  Heart,
  Dumbbell,
  MessageSquare,
  ArrowRight,
  Play,
  Search,
  Filter,
  AlertCircle,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";
import dogImage from "@assets/generated_images/happy_trained_dog_home.png";

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "";
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("pt-BR");
  } catch {
    return dateStr;
  }
}

function mapRecordType(recordType: string): "vaccine" | "weight" | "vet" {
  switch (recordType) {
    case "vaccine":
    case "deworming":
      return "vaccine";
    case "weight":
      return "weight";
    case "vet_visit":
    case "medication":
    case "surgery":
    case "exam":
    default:
      return "vet";
  }
}

function mapHealthRecords(records: HealthRecord[]): HealthRecordUI[] {
  return records.map((record) => ({
    id: record.id,
    type: mapRecordType(record.recordType),
    label: record.title,
    date: formatDate(record.date),
    value: record.weight ? `${record.weight}kg` : undefined,
    nextDate: record.nextDueDate ? formatDate(record.nextDueDate) : undefined,
  }));
}

export default function Caes() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [selectedPetId, setSelectedPetId] = useState<string | null>(null);

  const { data: allPets = [], isLoading: petsLoading } = useQuery<Pet[]>({
    queryKey: ["/api/pets"],
  });

  const dogs = useMemo(() => allPets.filter((pet) => pet.species === "dog"), [allPets]);

  const selectedPet = useMemo(() => {
    if (selectedPetId) {
      return dogs.find((pet) => pet.id === selectedPetId);
    }
    return dogs[0];
  }, [dogs, selectedPetId]);

  const { data: healthRecordsData = [], isLoading: healthLoading } = useQuery<HealthRecord[]>({
    queryKey: ["/api/pets", selectedPet?.id, "health"],
    enabled: !!selectedPet?.id,
  });

  const healthRecords: HealthRecordUI[] = useMemo(
    () => mapHealthRecords(healthRecordsData),
    [healthRecordsData]
  );

  const [sitSteps, setSitSteps] = useState<GuideStep[]>([
    { id: "1", title: "Prepare petiscos", description: "Use petiscos pequenos e saborosos como recompensa.", completed: true },
    { id: "2", title: "Chame a atenção", description: "Segure o petisco próximo ao focinho do cão.", completed: true },
    { id: "3", title: "Mova para cima", description: "Leve o petisco acima da cabeça do cão lentamente.", completed: false },
    { id: "4", title: "Diga o comando", description: "Quando ele sentar naturalmente, diga 'Senta!' claramente.", completed: false },
    { id: "5", title: "Recompense", description: "Dê o petisco e elogie assim que ele sentar.", completed: false },
  ]);

  // todo: remove mock functionality
  const quizQuestions: QuizQuestion[] = [
    {
      id: "1",
      question: "Qual a idade do seu cão?",
      options: [
        { id: "a", label: "Filhote (até 1 ano)", value: 3 },
        { id: "b", label: "Adulto (1-7 anos)", value: 2 },
        { id: "c", label: "Idoso (mais de 7 anos)", value: 1 },
      ],
    },
    {
      id: "2",
      question: "Qual o nível de energia do seu cão?",
      options: [
        { id: "a", label: "Muito ativo, não para!", value: 3 },
        { id: "b", label: "Moderado, gosta de brincar", value: 2 },
        { id: "c", label: "Tranquilo, prefere descansar", value: 1 },
      ],
    },
    {
      id: "3",
      question: "Quanto tempo você tem para passeios?",
      options: [
        { id: "a", label: "Mais de 1 hora por dia", value: 3 },
        { id: "b", label: "30-60 minutos por dia", value: 2 },
        { id: "c", label: "Menos de 30 minutos", value: 1 },
      ],
    },
  ];

  const getQuizResult = (score: number): QuizResult => {
    if (score >= 7) {
      return {
        title: "Rotina Intensa",
        description: "Seu cão precisa de bastante atividade física e mental!",
        tips: [
          "3 passeios diários de 20-30 minutos",
          "Brincadeiras de buscar e puxar",
          "Brinquedos interativos de enriquecimento",
          "Sessões de adestramento diárias de 15 min",
        ],
      };
    } else if (score >= 5) {
      return {
        title: "Rotina Equilibrada",
        description: "Seu cão precisa de atividade moderada com bons momentos de descanso.",
        tips: [
          "2 passeios diários de 20-30 minutos",
          "Brincadeiras variadas ao longo do dia",
          "Tempo de qualidade e carinho",
          "Adestramento algumas vezes por semana",
        ],
      };
    } else {
      return {
        title: "Rotina Tranquila",
        description: "Seu cão prefere uma rotina mais calma e relaxada.",
        tips: [
          "1-2 passeios curtos por dia",
          "Brincadeiras leves e carinho",
          "Ambiente confortável para descanso",
          "Estímulos mentais suaves",
        ],
      };
    }
  };

  const handleStepToggle = (stepId: string) => {
    setSitSteps(sitSteps.map((s) => (s.id === stepId ? { ...s, completed: !s.completed } : s)));
  };

  const guides = [
    { 
      title: "Ensinar a Sentar", 
      difficulty: "easy", 
      duration: "5-10 min", 
      description: "Comando básico essencial",
      steps: [
        { title: "Prepare petiscos", description: "Use petiscos pequenos e saborosos como recompensa." },
        { title: "Chame a atenção", description: "Segure o petisco próximo ao focinho do cão." },
        { title: "Mova para cima", description: "Leve o petisco acima da cabeça do cão lentamente." },
        { title: "Diga o comando", description: "Quando ele sentar naturalmente, diga 'Senta!' claramente." },
        { title: "Recompense", description: "Dê o petisco e elogie assim que ele sentar." },
      ],
      tips: "Pratique várias vezes ao dia em sessões curtas de 5 minutos. A repetição é a chave do sucesso!"
    },
    { 
      title: "Ensinar a Ficar", 
      difficulty: "easy", 
      duration: "10-15 min", 
      description: "Ensine paciência ao cão",
      steps: [
        { title: "Comece com 'Senta'", description: "Peça para o cão sentar antes de começar." },
        { title: "Mostre a palma", description: "Estenda a mão com a palma voltada para o cão e diga 'Fica'." },
        { title: "Dê um passo para trás", description: "Afaste-se apenas um passo inicialmente." },
        { title: "Volte e recompense", description: "Retorne rapidamente e dê o petisco se ele ficou parado." },
        { title: "Aumente a distância", description: "Gradualmente aumente a distância e o tempo." },
      ],
      tips: "Comece com apenas 2-3 segundos e vá aumentando. Não vá rápido demais!"
    },
    { 
      title: "Ensinar a Vir", 
      difficulty: "medium", 
      duration: "15-20 min", 
      description: "Comando de chamada",
      steps: [
        { title: "Escolha uma palavra", description: "Use sempre a mesma palavra como 'Vem' ou o nome do cão." },
        { title: "Comece perto", description: "Chame o cão de uma distância curta inicialmente." },
        { title: "Use tom animado", description: "Fale com entusiasmo e abra os braços." },
        { title: "Recompense generosamente", description: "Dê vários petiscos e muito carinho quando vier." },
        { title: "Pratique em ambientes diferentes", description: "Treine em casa, no quintal e depois em parques." },
      ],
      tips: "Nunca chame o cão para algo negativo. O comando 'vem' deve sempre significar algo bom!"
    },
    { 
      title: "Parar de Puxar a Guia", 
      difficulty: "medium", 
      duration: "20-30 min", 
      description: "Passeios tranquilos",
      steps: [
        { title: "Use guia curta", description: "Prefira guias de 1,5m a 2m, não retráteis." },
        { title: "Pare quando puxar", description: "Assim que sentir tensão na guia, pare completamente." },
        { title: "Espere relaxar", description: "Só continue quando a guia estiver frouxa." },
        { title: "Mude de direção", description: "Quando puxar, vire e vá na direção oposta." },
        { title: "Recompense a posição certa", description: "Dê petiscos quando caminhar ao seu lado." },
      ],
      tips: "Seja consistente! Se você às vezes permite puxar, o cão ficará confuso."
    },
    { 
      title: "Socialização com Outros Cães", 
      difficulty: "hard", 
      duration: "Variável", 
      description: "Interação segura",
      steps: [
        { title: "Comece de longe", description: "Observe outros cães a uma distância confortável." },
        { title: "Recompense a calma", description: "Dê petiscos quando ele estiver tranquilo vendo outros cães." },
        { title: "Aproxime gradualmente", description: "Diminua a distância aos poucos ao longo de dias/semanas." },
        { title: "Escolha cães calmos", description: "Para os primeiros encontros, escolha cães equilibrados." },
        { title: "Supervisione sempre", description: "Nunca deixe interações sem supervisão no início." },
      ],
      tips: "Cada cão tem seu ritmo. Não force interações - deixe acontecer naturalmente."
    },
    { 
      title: "Ensinar a Deitar", 
      difficulty: "easy", 
      duration: "10-15 min", 
      description: "Posição de relaxamento",
      steps: [
        { title: "Comece sentado", description: "Peça para o cão sentar primeiro." },
        { title: "Leve o petisco para baixo", description: "Mova o petisco do focinho em direção ao chão." },
        { title: "Deslize para frente", description: "Arraste o petisco para frente, forçando ele a deitar." },
        { title: "Diga o comando", description: "Quando deitar, diga 'Deita!' e dê o petisco." },
        { title: "Pratique regularmente", description: "Repita várias vezes até ele entender o comando verbal." },
      ],
      tips: "Se ele se levantar em vez de deitar, recomece do 'Senta'. Paciência é fundamental!"
    },
    { 
      title: "Ensinar a Dar a Pata", 
      difficulty: "easy", 
      duration: "5-10 min", 
      description: "Truque divertido",
      steps: [
        { title: "Peça 'Senta'", description: "Comece com o cão sentado na sua frente." },
        { title: "Segure o petisco", description: "Feche o petisco na mão e apresente ao cão." },
        { title: "Espere a patinha", description: "Quando ele tocar sua mão com a pata, diga 'Pata!'." },
        { title: "Recompense imediatamente", description: "Abra a mão e dê o petisco assim que a pata tocar." },
        { title: "Adicione o gesto", description: "Estenda a mão aberta como sinal visual." },
      ],
      tips: "Este truque é ótimo para ensinar porque cães naturalmente usam as patas para explorar!"
    },
    { 
      title: "Caminhar ao Lado", 
      difficulty: "medium", 
      duration: "20-30 min", 
      description: "Passeio em harmonia",
      steps: [
        { title: "Escolha um lado", description: "Decida se ele caminhará à esquerda ou direita e seja consistente." },
        { title: "Use petiscos frequentes", description: "No início, recompense a cada poucos passos do lado certo." },
        { title: "Mantenha foco", description: "Chame a atenção dele com seu nome ou estalando a língua." },
        { title: "Varie o ritmo", description: "Mude de velocidade para ele prestar atenção em você." },
        { title: "Aumente a dificuldade", description: "Gradualmente adicione distrações e diminua petiscos." },
      ],
      tips: "Use um petisco especial que ele adora apenas para os passeios. Isso aumenta a motivação!"
    },
  ];

  const [selectedGuide, setSelectedGuide] = useState<typeof guides[0] | null>(null);

  const behaviors = [
    {
      id: "1",
      title: "Latidos Excessivos",
      description: "Identifique as causas e aprenda técnicas para reduzir latidos.",
      category: "vocalizacao",
      fullContent: {
        causes: [
          "Tédio ou falta de estímulo mental",
          "Ansiedade ou medo",
          "Alerta territorial",
          "Busca por atenção",
          "Dor ou desconforto físico"
        ],
        solutions: [
          "Identifique o gatilho dos latidos observando quando ocorrem",
          "Proporcione exercícios físicos e mentais adequados diariamente",
          "Use o comando 'quieto' e recompense quando parar de latir",
          "Evite gritar ou punir, isso pode piorar o comportamento",
          "Considere treinamento de dessensibilização para gatilhos específicos"
        ],
        tips: "Latidos são forma natural de comunicação canina. O objetivo não é eliminar completamente, mas ensinar quando é apropriado."
      }
    },
    {
      id: "2",
      title: "Puxar a Guia",
      description: "Ensine seu cão a passear sem puxar de forma progressiva.",
      category: "passeio",
      fullContent: {
        causes: [
          "Excitação para explorar o ambiente",
          "Falta de treinamento com guia",
          "O cão aprendeu que puxar funciona para avançar",
          "Ansiedade ou medo no passeio"
        ],
        solutions: [
          "Use uma guia de tamanho adequado (não retrátil para treino)",
          "Pare imediatamente quando o cão puxar e só continue quando relaxar",
          "Recompense quando caminhar ao seu lado com guia solta",
          "Pratique primeiro em ambientes com poucas distrações",
          "Considere usar coleira peitoral anti-puxão"
        ],
        tips: "A consistência é fundamental. Todos que passeiam com o cão devem usar as mesmas técnicas."
      }
    },
    {
      id: "3",
      title: "Ansiedade de Separação",
      description: "Ajude seu cão a ficar tranquilo quando você sai de casa.",
      category: "emocional",
      fullContent: {
        causes: [
          "Apego excessivo ao tutor",
          "Mudanças na rotina ou ambiente",
          "Falta de socialização adequada",
          "Experiências traumáticas anteriores",
          "Predisposição genética de certas raças"
        ],
        solutions: [
          "Pratique saídas curtas e aumente gradualmente o tempo",
          "Não faça despedidas dramáticas - seja casual",
          "Deixe brinquedos interativos para ocupar o cão",
          "Crie uma rotina previsível de saídas e chegadas",
          "Em casos graves, consulte um veterinário comportamentalista"
        ],
        tips: "Nunca puna o cão por comportamentos destrutivos causados pela ansiedade. Isso pode piorar o quadro."
      }
    },
    {
      id: "4",
      title: "Morder Objetos",
      description: "Redirecione o comportamento para brinquedos apropriados.",
      category: "destrutivo",
      fullContent: {
        causes: [
          "Fase de troca de dentes (filhotes)",
          "Tédio e falta de estímulo",
          "Ansiedade ou estresse",
          "Comportamento de exploração natural",
          "Falta de brinquedos apropriados"
        ],
        solutions: [
          "Forneça diversos brinquedos de mastigar adequados",
          "Substitua imediatamente objetos proibidos por brinquedos permitidos",
          "Elogie quando morder objetos apropriados",
          "Mantenha objetos valiosos fora do alcance",
          "Aumente exercícios físicos e mentais"
        ],
        tips: "Mastigar é um comportamento natural e saudável. O objetivo é direcionar para objetos apropriados, não eliminar o comportamento."
      }
    },
    {
      id: "5",
      title: "Pular nas Pessoas",
      description: "Ensine seu cão a cumprimentar de forma educada.",
      category: "social",
      fullContent: {
        causes: [
          "Excitação ao ver pessoas",
          "Busca por atenção",
          "Comportamento reforçado acidentalmente",
          "Forma natural de cumprimento entre cães"
        ],
        solutions: [
          "Ignore completamente quando pular (vire de costas)",
          "Só dê atenção quando as quatro patas estiverem no chão",
          "Ensine o comando 'senta' como comportamento alternativo",
          "Peça para visitantes seguirem as mesmas regras",
          "Recompense o comportamento calmo generosamente"
        ],
        tips: "A consistência de todos na casa é essencial. Se uma pessoa permitir pulos, o comportamento persistirá."
      }
    },
    {
      id: "6",
      title: "Agressividade",
      description: "Entenda as causas e quando buscar ajuda profissional.",
      category: "emocional",
      fullContent: {
        causes: [
          "Medo ou insegurança",
          "Proteção de recursos (comida, brinquedos)",
          "Dor ou desconforto físico",
          "Falta de socialização adequada",
          "Dominância ou território"
        ],
        solutions: [
          "Identifique os gatilhos específicos da agressividade",
          "Evite situações que desencadeiam o comportamento",
          "Consulte um veterinário para descartar causas físicas",
          "Procure um profissional de comportamento animal",
          "Nunca puna a agressividade - isso pode intensificar"
        ],
        tips: "Agressividade é um problema sério que geralmente requer ajuda profissional. Não tente resolver sozinho em casos graves."
      }
    },
    {
      id: "7",
      title: "Cavar no Jardim",
      description: "Redirecione este comportamento natural de forma positiva.",
      category: "destrutivo",
      fullContent: {
        causes: [
          "Instinto natural de algumas raças",
          "Busca por temperaturas mais frescas",
          "Esconder alimentos ou objetos",
          "Tédio ou excesso de energia",
          "Cheiros interessantes no solo"
        ],
        solutions: [
          "Crie uma área designada onde cavar é permitido",
          "Enterre brinquedos ou petiscos nessa área para incentivar",
          "Aumente exercícios físicos diários",
          "Forneça sombra adequada em dias quentes",
          "Use barreiras físicas em áreas proibidas"
        ],
        tips: "Cavar é comportamento instintivo. É mais eficaz redirecionar para local apropriado do que tentar eliminar completamente."
      }
    },
    {
      id: "8",
      title: "Perseguir Animais",
      description: "Controle o instinto de caça com treino adequado.",
      category: "passeio",
      fullContent: {
        causes: [
          "Instinto de caça natural",
          "Movimento rápido aciona reflexo de perseguição",
          "Falta de socialização com outros animais",
          "Predisposição de certas raças"
        ],
        solutions: [
          "Mantenha sempre na guia em áreas com outros animais",
          "Treine o comando 'deixa' ou 'olha' intensivamente",
          "Pratique dessensibilização gradual com outros animais",
          "Use recompensas de alto valor para desviar atenção",
          "Considere trabalhar com um adestrador profissional"
        ],
        tips: "O instinto de caça é forte em muitas raças. A segurança deve ser prioridade - use guia e focinheira se necessário."
      }
    },
  ];

  const [selectedBehavior, setSelectedBehavior] = useState<typeof behaviors[0] | null>(null);

  const filteredGuides = useMemo(() => {
    return guides.filter((guide) => {
      const matchesSearch = !searchQuery || 
        guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        guide.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDifficulty = !selectedDifficulty || guide.difficulty === selectedDifficulty;
      return matchesSearch && matchesDifficulty;
    });
  }, [searchQuery, selectedDifficulty]);

  const filteredBehaviors = useMemo(() => {
    return behaviors.filter((behavior) => {
      const matchesSearch = !searchQuery || 
        behavior.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        behavior.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [searchQuery]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-md bg-[hsl(var(--dog-primary))]/20 flex items-center justify-center">
          <Dog className="h-6 w-6 text-[hsl(var(--dog-primary))]" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Adestramento de Cães</h1>
          <p className="text-muted-foreground">
            Guias, dicas e ferramentas para cuidar do seu cão
          </p>
        </div>
      </div>

      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar guias e comportamentos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-dogs"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Button
              variant={selectedDifficulty === null ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setSelectedDifficulty(null)}
              data-testid="button-difficulty-all"
            >
              Todos
            </Button>
            <Button
              variant={selectedDifficulty === "easy" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setSelectedDifficulty("easy")}
              data-testid="button-difficulty-easy"
            >
              Iniciante
            </Button>
            <Button
              variant={selectedDifficulty === "medium" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setSelectedDifficulty("medium")}
              data-testid="button-difficulty-medium"
            >
              Intermediário
            </Button>
            <Button
              variant={selectedDifficulty === "hard" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setSelectedDifficulty("hard")}
              data-testid="button-difficulty-hard"
            >
              Avançado
            </Button>
          </div>
        </div>
        {(searchQuery || selectedDifficulty) && (
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary" data-testid="badge-results-count">
              {filteredGuides.length + filteredBehaviors.length} resultados
            </Badge>
            {searchQuery && (
              <Badge
                variant="outline"
                className="cursor-pointer"
                onClick={() => setSearchQuery("")}
                data-testid="badge-clear-search"
              >
                Busca: "{searchQuery}" ×
              </Badge>
            )}
            {selectedDifficulty && (
              <Badge
                variant="outline"
                className="cursor-pointer"
                onClick={() => setSelectedDifficulty(null)}
                data-testid="badge-clear-difficulty"
              >
                {selectedDifficulty === "easy" ? "Iniciante" : selectedDifficulty === "medium" ? "Intermediário" : "Avançado"} ×
              </Badge>
            )}
          </div>
        )}
      </div>

      <Tabs defaultValue="guides" className="space-y-6">
        <TabsList className="flex-wrap">
          <TabsTrigger value="guides" className="gap-2" data-testid="tab-guides">
            <BookOpen className="h-4 w-4" />
            Guias
          </TabsTrigger>
          <TabsTrigger value="health" className="gap-2" data-testid="tab-health">
            <Heart className="h-4 w-4" />
            Saúde
          </TabsTrigger>
          <TabsTrigger value="planner" className="gap-2" data-testid="tab-planner">
            <Dumbbell className="h-4 w-4" />
            Planner
          </TabsTrigger>
          <TabsTrigger value="behavior" className="gap-2" data-testid="tab-behavior">
            <MessageSquare className="h-4 w-4" />
            Comportamento
          </TabsTrigger>
        </TabsList>

        <TabsContent value="guides" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <TrainingGuide
                title="Ensinar o Comando Senta"
                description="Um dos comandos mais básicos e importantes para começar o adestramento do seu cão."
                difficulty="easy"
                duration="5-10 min"
                steps={sitSteps}
                imageUrl={dogImage}
                videoUrl="https://www.youtube.com/results?search_query=ensinar+cachorro+sentar+adestramento+positivo"
                onStepToggle={handleStepToggle}
                onWatchVideo={() => console.log("Watch video")}
              />
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold">
                Outros Guias
                {filteredGuides.length < guides.length && (
                  <span className="text-muted-foreground font-normal text-sm ml-2">
                    ({filteredGuides.length} de {guides.length})
                  </span>
                )}
              </h3>
              {filteredGuides.length > 0 ? (
                filteredGuides.map((guide, index) => (
                  <Card 
                    key={index} 
                    className="hover-elevate cursor-pointer" 
                    data-testid={`card-guide-${index}`}
                    onClick={() => setSelectedGuide(guide)}
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedGuide(guide)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Ver guia: ${guide.title}`}
                  >
                    <CardContent className="flex items-center justify-between gap-2 py-4">
                      <div>
                        <p className="font-medium text-sm">{guide.title}</p>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <Badge variant="outline" className="text-xs">
                            {guide.difficulty === "easy" ? "Iniciante" : guide.difficulty === "medium" ? "Intermediário" : "Avançado"}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{guide.duration}</span>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="text-center py-6 text-muted-foreground" data-testid="no-guides-message">
                  <BookOpen className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Nenhum guia encontrado para esta busca</p>
                </div>
              )}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5" />
                Vídeos Recomendados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    title: "Adestramento Básico para Filhotes",
                    url: "https://www.youtube.com/results?search_query=adestramento+filhote+cachorro+alexandre+rossi",
                    channel: "Buscar no YouTube"
                  },
                  {
                    title: "Como Ensinar Truques Divertidos",
                    url: "https://www.youtube.com/results?search_query=truques+para+cachorro+tutorial+português",
                    channel: "Buscar no YouTube"
                  },
                  {
                    title: "Socialização Segura com Outros Cães",
                    url: "https://www.youtube.com/results?search_query=socialização+cachorro+outros+cães+dicas",
                    channel: "Buscar no YouTube"
                  },
                ].map((video, index) => (
                  <div
                    key={index}
                    className="aspect-video bg-muted rounded-md flex items-center justify-center cursor-pointer hover-elevate"
                    onClick={() => window.open(video.url, "_blank")}
                    onKeyDown={(e) => e.key === "Enter" && window.open(video.url, "_blank")}
                    role="button"
                    tabIndex={0}
                    aria-label={`Assistir vídeo: ${video.title}`}
                    data-testid={`video-thumbnail-${index}`}
                  >
                    <div className="text-center px-2">
                      <Play className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm font-medium">{video.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{video.channel}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="health" className="space-y-6">
          {dogs.length > 0 && (
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-sm font-medium">Selecione o cão:</span>
              <Select
                value={selectedPet?.id || ""}
                onValueChange={(value) => setSelectedPetId(value)}
              >
                <SelectTrigger className="w-48" data-testid="select-dog">
                  <SelectValue placeholder="Selecionar cão" />
                </SelectTrigger>
                <SelectContent>
                  {dogs.map((dog) => (
                    <SelectItem key={dog.id} value={dog.id} data-testid={`select-dog-${dog.id}`}>
                      {dog.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          {petsLoading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Carregando...</p>
            </div>
          ) : dogs.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <Dog className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-2">
                  Você ainda não cadastrou nenhum cão.
                </p>
                <p className="text-sm text-muted-foreground">
                  Cadastre seu cão na seção "Meus Pets" para acompanhar a saúde dele aqui.
                </p>
              </CardContent>
            </Card>
          ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <HealthTracker
              petName={selectedPet?.name || "Seu Cão"}
              records={healthRecords}
              onAddRecord={() => console.log("Add record")}
            />
            <Card>
              <CardHeader>
                <CardTitle>Peso ao Longo do Tempo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 flex items-center justify-center bg-muted rounded-md">
                  <p className="text-sm text-muted-foreground">
                    Gráfico de peso será exibido aqui
                  </p>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold">25kg</p>
                    <p className="text-xs text-muted-foreground">Peso Atual</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-secondary">+0.5kg</p>
                    <p className="text-xs text-muted-foreground">Último Mês</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">24-26kg</p>
                    <p className="text-xs text-muted-foreground">Ideal</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          )}
        </TabsContent>

        <TabsContent value="planner" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <QuizCard
              title="Planner de Rotina"
              description="Responda algumas perguntas para gerar uma rotina personalizada"
              questions={quizQuestions}
              getResult={getQuizResult}
            />
            <Card>
              <CardHeader>
                <CardTitle>Dicas de Rotina</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-md bg-[hsl(var(--dog-secondary))]/20">
                  <h4 className="font-medium mb-2">Horários de Alimentação</h4>
                  <p className="text-sm text-muted-foreground">
                    Cães adultos devem comer 2 vezes ao dia, em horários fixos.
                    Filhotes precisam de 3-4 refeições menores.
                  </p>
                </div>
                <div className="p-4 rounded-md bg-[hsl(var(--dog-secondary))]/20">
                  <h4 className="font-medium mb-2">Exercícios Diários</h4>
                  <p className="text-sm text-muted-foreground">
                    A quantidade de exercício varia por raça e idade. Em geral,
                    30-60 minutos de atividade diária é recomendado.
                  </p>
                </div>
                <div className="p-4 rounded-md bg-[hsl(var(--dog-secondary))]/20">
                  <h4 className="font-medium mb-2">Descanso</h4>
                  <p className="text-sm text-muted-foreground">
                    Cães dormem em média 12-14 horas por dia. Providencie um
                    local confortável e tranquilo.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="behavior" className="space-y-6">
          <div className="flex items-center justify-between mb-4 gap-4">
            <h3 className="font-semibold">
              Dicas de Comportamento
              {filteredBehaviors.length < behaviors.length && (
                <span className="text-muted-foreground font-normal text-sm ml-2">
                  ({filteredBehaviors.length} de {behaviors.length})
                </span>
              )}
            </h3>
          </div>
          {filteredBehaviors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBehaviors.map((item) => (
                <Card 
                  key={item.id} 
                  className="hover-elevate cursor-pointer" 
                  onClick={() => setSelectedBehavior(item)} 
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedBehavior(item)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Ver detalhes sobre ${item.title}`}
                  data-testid={`card-behavior-${item.id}`}
                >
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {item.description}
                    </p>
                    <Button variant="ghost" size="sm" className="gap-1 p-0">
                      Saiba mais
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12" data-testid="no-behaviors-message">
              <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">Nenhum comportamento encontrado</h3>
              <p className="text-sm text-muted-foreground">
                Tente ajustar sua busca
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      <Dialog open={!!selectedBehavior} onOpenChange={(open) => !open && setSelectedBehavior(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              {selectedBehavior?.title}
            </DialogTitle>
            <DialogDescription>
              {selectedBehavior?.description}
            </DialogDescription>
          </DialogHeader>
          {selectedBehavior?.fullContent && (
            <div className="space-y-4">
              <section aria-labelledby="causes-heading">
                <h4 id="causes-heading" className="font-medium flex items-center gap-2 mb-2">
                  <AlertCircle className="h-4 w-4 text-orange-500" />
                  Possíveis Causas
                </h4>
                <ul className="list-disc list-inside space-y-1.5 ml-1">
                  {selectedBehavior.fullContent.causes.map((cause, i) => (
                    <li key={i} className="text-sm text-muted-foreground">
                      {cause}
                    </li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="solutions-heading">
                <h4 id="solutions-heading" className="font-medium flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  Soluções
                </h4>
                <ul className="list-disc list-inside space-y-1.5 ml-1">
                  {selectedBehavior.fullContent.solutions.map((solution, i) => (
                    <li key={i} className="text-sm text-muted-foreground">
                      {solution}
                    </li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="tip-heading" className="p-3 rounded-md bg-secondary/50">
                <h4 id="tip-heading" className="font-medium flex items-center gap-2 mb-1">
                  <Lightbulb className="h-4 w-4 text-amber-500" />
                  Dica
                </h4>
                <p className="text-sm">{selectedBehavior.fullContent.tips}</p>
              </section>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedGuide} onOpenChange={(open) => !open && setSelectedGuide(null)}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              {selectedGuide?.title}
            </DialogTitle>
            <DialogDescription>
              {selectedGuide?.description}
            </DialogDescription>
          </DialogHeader>
          {selectedGuide && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline">
                  {selectedGuide.difficulty === "easy" ? "Iniciante" : selectedGuide.difficulty === "medium" ? "Intermediário" : "Avançado"}
                </Badge>
                <span className="text-sm text-muted-foreground">{selectedGuide.duration}</span>
              </div>
              <section aria-labelledby="steps-heading">
                <h4 id="steps-heading" className="font-medium flex items-center gap-2 mb-3">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  Passo a Passo
                </h4>
                <ol className="space-y-3">
                  {selectedGuide.steps.map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-sm flex items-center justify-center font-medium">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-medium text-sm">{step.title}</p>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
              <section aria-labelledby="guide-tip-heading" className="p-3 rounded-md bg-secondary/50">
                <h4 id="guide-tip-heading" className="font-medium flex items-center gap-2 mb-1">
                  <Lightbulb className="h-4 w-4 text-amber-500" />
                  Dica
                </h4>
                <p className="text-sm">{selectedGuide.tips}</p>
              </section>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
