import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrainingGuide, GuideStep } from "@/components/TrainingGuide";
import { HealthTracker, HealthRecord as HealthRecordUI } from "@/components/HealthTracker";
import { QuizCard, QuizQuestion, QuizResult } from "@/components/QuizCard";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { Pet, HealthRecord } from "@shared/schema";
import {
  Cat,
  BookOpen,
  Heart,
  Sparkles,
  MessageSquare,
  ArrowRight,
  Calculator,
  Lightbulb,
  Search,
  Filter,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import catImage from "@assets/generated_images/cat_on_scratching_post.png";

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

export default function Gatos() {
  const [catAge, setCatAge] = useState("");
  const [humanAge, setHumanAge] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [selectedPetId, setSelectedPetId] = useState<string | null>(null);

  const { data: allPets = [], isLoading: petsLoading } = useQuery<Pet[]>({
    queryKey: ["/api/pets"],
  });

  const cats = useMemo(() => allPets.filter((pet) => pet.species === "cat"), [allPets]);

  const selectedPet = useMemo(() => {
    if (selectedPetId) {
      return cats.find((pet) => pet.id === selectedPetId);
    }
    return cats[0];
  }, [cats, selectedPetId]);

  const { data: healthRecordsData = [], isLoading: healthLoading } = useQuery<HealthRecord[]>({
    queryKey: ["/api/pets", selectedPet?.id, "health"],
    enabled: !!selectedPet?.id,
  });

  const healthRecords: HealthRecordUI[] = useMemo(
    () => mapHealthRecords(healthRecordsData),
    [healthRecordsData]
  );

  // todo: remove mock functionality
  const [scratcherSteps, setScratcherSteps] = useState<GuideStep[]>([
    { id: "1", title: "Escolha o local", description: "Posicione o arranhador perto de onde o gato dorme ou brinca.", completed: true },
    { id: "2", title: "Use catnip", description: "Espalhe catnip no arranhador para atrair o gato.", completed: false },
    { id: "3", title: "Demonstre", description: "Arranhe suavemente o arranhador na frente do gato.", completed: false },
    { id: "4", title: "Recompense", description: "Dê petiscos quando o gato usar o arranhador.", completed: false },
    { id: "5", title: "Seja consistente", description: "Redirecione gentilmente quando arranhar móveis.", completed: false },
  ]);

  // todo: remove mock functionality
  const quizQuestions: QuizQuestion[] = [
    {
      id: "1",
      question: "Como seu gato reage a brinquedos de movimento?",
      options: [
        { id: "a", label: "Ataca imediatamente!", value: 3 },
        { id: "b", label: "Observa e depois brinca", value: 2 },
        { id: "c", label: "Ignora completamente", value: 1 },
      ],
    },
    {
      id: "2",
      question: "Seu gato gosta de lugares altos?",
      options: [
        { id: "a", label: "Adora escalar tudo!", value: 3 },
        { id: "b", label: "Às vezes sobe em móveis", value: 2 },
        { id: "c", label: "Prefere ficar no chão", value: 1 },
      ],
    },
    {
      id: "3",
      question: "Quantas horas por dia seu gato dorme?",
      options: [
        { id: "a", label: "Menos de 12 horas", value: 3 },
        { id: "b", label: "12-16 horas", value: 2 },
        { id: "c", label: "Mais de 16 horas", value: 1 },
      ],
    },
  ];

  const getQuizResult = (score: number): QuizResult => {
    if (score >= 7) {
      return {
        title: "Caçador Nato",
        description: "Seu gato é muito ativo e precisa de bastante estímulo!",
        tips: [
          "Brinquedos de varinha e laser",
          "Prateleiras e árvores para escalar",
          "Brincadeiras interativas 2-3x ao dia",
          "Comedouros interativos tipo puzzle",
        ],
      };
    } else if (score >= 5) {
      return {
        title: "Equilibrado",
        description: "Seu gato gosta de brincar mas também aprecia seu descanso.",
        tips: [
          "Variedade de brinquedos disponíveis",
          "Janela com vista para observar",
          "Sessões de brincadeira diárias",
          "Arranhadores em locais estratégicos",
        ],
      };
    } else {
      return {
        title: "Rei do Sofá",
        description: "Seu gato prefere uma vida tranquila e relaxada.",
        tips: [
          "Camas confortáveis em locais quentinhos",
          "Brinquedos suaves e silenciosos",
          "Muito carinho e momentos de afeto",
          "Ambiente calmo e estável",
        ],
      };
    }
  };

  const handleStepToggle = (stepId: string) => {
    setScratcherSteps(scratcherSteps.map((s) => (s.id === stepId ? { ...s, completed: !s.completed } : s)));
  };

  const calculateHumanAge = () => {
    const age = parseFloat(catAge);
    if (isNaN(age) || age < 0) return;
    
    let human = 0;
    if (age <= 1) {
      human = age * 15;
    } else if (age <= 2) {
      human = 15 + (age - 1) * 9;
    } else {
      human = 24 + (age - 2) * 4;
    }
    setHumanAge(Math.round(human));
  };

  // todo: remove mock functionality
  const enrichmentIdeas = [
    { item: "Caixa de papelão", idea: "Corte buracos para criar um labirinto" },
    { item: "Rolo de papel", idea: "Esconda petiscos dentro e feche as pontas" },
    { item: "Meias velhas", idea: "Encha com catnip e amarre" },
    { item: "Garrafa PET", idea: "Faça furos e coloque ração dentro" },
    { item: "Sacola de papel", idea: "Deixe aberta para o gato explorar" },
    { item: "Cobertor", idea: "Crie uma toca improvisada" },
  ];

  const guides = [
    { 
      title: "Uso da Caixa de Areia", 
      difficulty: "easy", 
      duration: "1-2 dias", 
      description: "Treinamento básico",
      steps: [
        { title: "Escolha a caixa certa", description: "Use uma caixa grande (1,5x o tamanho do gato) com bordas baixas para filhotes." },
        { title: "Posicione corretamente", description: "Coloque em local tranquilo, longe da comida e água." },
        { title: "Use areia adequada", description: "Prefira areia sem perfume forte - gatos têm olfato sensível." },
        { title: "Mostre a caixa", description: "Coloque o gato na caixa após acordar e após refeições." },
        { title: "Mantenha limpa", description: "Limpe diariamente - gatos evitam caixas sujas." },
      ],
      tips: "A maioria dos gatos aprende instintivamente. Se houver problemas, pode ser sinal de estresse ou problema de saúde."
    },
    { 
      title: "Aceitar Caixas de Transporte", 
      difficulty: "medium", 
      duration: "1-2 semanas", 
      description: "Viagens tranquilas",
      steps: [
        { title: "Deixe acessível", description: "Deixe a caixa aberta em casa como parte da mobília." },
        { title: "Torne atraente", description: "Coloque cobertores macios e petiscos dentro." },
        { title: "Associe positivamente", description: "Alimente o gato perto e depois dentro da caixa." },
        { title: "Feche gradualmente", description: "Comece fechando por segundos, aumentando aos poucos." },
        { title: "Simule viagens", description: "Carregue a caixa pela casa antes de sair de verdade." },
      ],
      tips: "Use spray de feromônio na caixa 15 minutos antes de viagens para acalmar o gato."
    },
    { 
      title: "Tomar Banho", 
      difficulty: "hard", 
      duration: "Variável", 
      description: "Higiene felina",
      steps: [
        { title: "Prepare tudo antes", description: "Toalhas, shampoo para gatos, água morna - tudo ao alcance." },
        { title: "Corte as unhas", description: "Aparar as unhas antes evita arranhões." },
        { title: "Use pouca água", description: "Apenas alguns centímetros de água morna na bacia ou pia." },
        { title: "Seja rápido", description: "Molhe, ensaboe e enxágue rapidamente para minimizar estresse." },
        { title: "Seque bem", description: "Envolva em toalha e seque com secador em temperatura baixa (se aceitar)." },
      ],
      tips: "A maioria dos gatos não precisa de banhos frequentes - eles se limpam. Reserve para situações necessárias."
    },
    { 
      title: "Aceitar Escovação", 
      difficulty: "easy", 
      duration: "3-5 dias", 
      description: "Pelagem saudável",
      steps: [
        { title: "Escolha a escova certa", description: "Use escova adequada para o tipo de pelo do seu gato." },
        { title: "Comece com carinho", description: "Acaricie e depois passe a escova suavemente." },
        { title: "Sessões curtas", description: "Comece com 1-2 minutos e aumente gradualmente." },
        { title: "Foque áreas preferidas", description: "Escove primeiro bochechas e queixo - áreas que gatos adoram." },
        { title: "Recompense sempre", description: "Dê petiscos após cada sessão para criar associação positiva." },
      ],
      tips: "Gatos de pelo longo precisam de escovação diária para evitar nós. Pelo curto, 1-2x por semana."
    },
    { 
      title: "Convivência com Outros Pets", 
      difficulty: "hard", 
      duration: "Semanas", 
      description: "Socialização",
      steps: [
        { title: "Separe inicialmente", description: "Mantenha os animais em cômodos separados por alguns dias." },
        { title: "Troque cheiros", description: "Troque cobertores e brinquedos entre eles para familiarização." },
        { title: "Alimentação próxima", description: "Alimente em lados opostos da mesma porta." },
        { title: "Apresentação visual", description: "Use grade ou porta de vidro para primeiro contato visual." },
        { title: "Supervisione encontros", description: "Primeiros encontros curtos e sempre supervisionados." },
      ],
      tips: "Cada gato tem seu ritmo. Volte etapas se houver sinais de estresse. Paciência é fundamental!"
    },
    { 
      title: "Usar a Portinha de Gato", 
      difficulty: "easy", 
      duration: "3-7 dias", 
      description: "Autonomia felina",
      steps: [
        { title: "Fixe aberta inicialmente", description: "Prenda a portinha aberta para o gato passar sem medo." },
        { title: "Use petiscos", description: "Atraia o gato com petiscos do outro lado." },
        { title: "Empurre levemente", description: "Ajude a empurrar a portinha enquanto ele passa." },
        { title: "Solte gradualmente", description: "Deixe a portinha cada vez mais solta até funcionar normal." },
        { title: "Reforce o uso", description: "Elogie sempre que usar corretamente." },
      ],
      tips: "Escolha uma portinha do tamanho adequado - o gato deve passar confortavelmente mesmo se engordar um pouco!"
    },
    { 
      title: "Passear na Guia", 
      difficulty: "hard", 
      duration: "1-2 meses", 
      description: "Passeios seguros",
      steps: [
        { title: "Escolha o peitoral", description: "Use peitoral tipo 'H' ou colete - nunca coleira no pescoço." },
        { title: "Acostume em casa", description: "Deixe o gato usar o peitoral dentro de casa por dias." },
        { title: "Adicione a guia", description: "Prenda a guia e deixe arrastar pela casa supervisionado." },
        { title: "Primeiras saídas", description: "Comece em área tranquila, deixe o gato liderar." },
        { title: "Respeite os limites", description: "Volte para casa se houver sinais de medo ou estresse." },
      ],
      tips: "Nem todo gato gosta de passear. Respeite a personalidade do seu - alguns preferem ficar em casa."
    },
  ];

  const [selectedGuide, setSelectedGuide] = useState<typeof guides[0] | null>(null);

  const behaviors = [
    {
      id: "1",
      title: "Arranhar Móveis",
      description: "Redirecione para arranhadores adequados com técnicas positivas.",
      category: "destrutivo",
      fullContent: {
        causes: [
          "Necessidade natural de afiar as garras",
          "Marcação territorial (glândulas nas patas)",
          "Alongamento muscular",
          "Falta de arranhadores apropriados",
          "Estresse ou ansiedade"
        ],
        solutions: [
          "Ofereça arranhadores de diferentes materiais (sisal, papelão, carpete)",
          "Posicione arranhadores perto de móveis que ele costuma arranhar",
          "Use catnip ou spray atrativo nos arranhadores",
          "Cubra móveis temporariamente com plástico ou fita dupla-face",
          "Elogie e recompense quando usar o arranhador"
        ],
        tips: "Nunca puna o gato por arranhar - isso causa estresse. Redirecione com paciência para locais apropriados."
      }
    },
    {
      id: "2",
      title: "Miados Excessivos",
      description: "Entenda as causas e como reduzir vocalizações.",
      category: "vocalizacao",
      fullContent: {
        causes: [
          "Fome ou sede",
          "Busca por atenção",
          "Gatos idosos podem desenvolver demência",
          "Gatas no cio",
          "Dor ou desconforto médico"
        ],
        solutions: [
          "Mantenha rotina regular de alimentação",
          "Não recompense miados com atenção - espere silêncio para interagir",
          "Verifique se há problemas de saúde com veterinário",
          "Considere castração para gatos não castrados",
          "Providencie estímulos mentais e brincadeiras"
        ],
        tips: "Algumas raças como Siamês são naturalmente mais vocais. Aprenda a distinguir miados de comunicação normal de pedidos excessivos."
      }
    },
    {
      id: "3",
      title: "Problemas com Caixa de Areia",
      description: "Resolva rejeição ou uso inadequado da caixa.",
      category: "higiene",
      fullContent: {
        causes: [
          "Caixa suja - gatos são muito limpos",
          "Localização inadequada (barulhenta ou de difícil acesso)",
          "Tipo de areia desagradável",
          "Caixa muito pequena",
          "Problemas urinários ou intestinais"
        ],
        solutions: [
          "Limpe a caixa diariamente e troque toda a areia semanalmente",
          "Tenha uma caixa a mais do que o número de gatos",
          "Posicione em local tranquilo e acessível",
          "Use caixa grande o suficiente (1,5x o tamanho do gato)",
          "Consulte veterinário para descartar problemas médicos"
        ],
        tips: "Se o gato urinar fora da caixa repentinamente, leve ao veterinário. Pode ser sinal de infecção urinária."
      }
    },
    {
      id: "4",
      title: "Agressividade",
      description: "Identifique gatilhos e técnicas de desensibilização.",
      category: "emocional",
      fullContent: {
        causes: [
          "Medo ou sensação de ameaça",
          "Dor ou desconforto físico",
          "Brincadeira excessiva sem limites",
          "Proteção territorial",
          "Falta de socialização adequada"
        ],
        solutions: [
          "Identifique os gatilhos específicos da agressão",
          "Nunca puna fisicamente - isso piora o comportamento",
          "Dê espaço quando o gato mostrar sinais de estresse",
          "Consulte veterinário para descartar causas médicas",
          "Em casos graves, procure um especialista em comportamento felino"
        ],
        tips: "Observe a linguagem corporal: orelhas para trás, pupilas dilatadas e cauda chicoteando são sinais de alerta."
      }
    },
    {
      id: "5",
      title: "Estresse e Ansiedade",
      description: "Crie um ambiente calmo e seguro para seu gato.",
      category: "emocional",
      fullContent: {
        causes: [
          "Mudanças no ambiente (mudança de casa, móveis novos)",
          "Novos animais ou pessoas na casa",
          "Barulhos altos ou imprevisíveis",
          "Falta de esconderijos e lugares altos",
          "Rotina inconsistente"
        ],
        solutions: [
          "Mantenha rotina consistente de alimentação e brincadeiras",
          "Providencie esconderijos e prateleiras altas",
          "Use difusores de feromônio sintético (Feliway)",
          "Introduza mudanças gradualmente",
          "Crie zonas de conforto exclusivas do gato"
        ],
        tips: "Gatos são criaturas de rotina. Mesmo pequenas mudanças podem causar estresse. Paciência é fundamental."
      }
    },
    {
      id: "6",
      title: "Morder Durante Brincadeira",
      description: "Ensine limites de forma gentil e eficaz.",
      category: "social",
      fullContent: {
        causes: [
          "Instinto de caça natural",
          "Aprendeu a brincar assim quando filhote",
          "Excesso de estimulação",
          "Falta de brinquedos apropriados",
          "Tédio e energia acumulada"
        ],
        solutions: [
          "Nunca use mãos ou pés como brinquedos",
          "Pare a brincadeira imediatamente quando morder",
          "Use brinquedos de vara para manter distância",
          "Diga 'ai' em tom agudo e ignore por alguns minutos",
          "Providencie sessões regulares de brincadeira ativa"
        ],
        tips: "Filhotes aprendem limites brincando com irmãos. Se seu gato foi separado cedo, precisará aprender esses limites com você."
      }
    },
    {
      id: "7",
      title: "Subir em Lugares Proibidos",
      description: "Redirecione para áreas apropriadas.",
      category: "destrutivo",
      fullContent: {
        causes: [
          "Gatos naturalmente buscam lugares altos para segurança",
          "Curiosidade sobre o que há em cima",
          "Busca por calor ou conforto",
          "Falta de opções verticais adequadas",
          "Cheiros interessantes (comida na bancada)"
        ],
        solutions: [
          "Instale prateleiras e árvores para gatos",
          "Torne superfícies proibidas desagradáveis (fita dupla-face)",
          "Nunca deixe comida exposta em bancadas",
          "Recompense quando usar locais permitidos",
          "Crie alternativas atraentes na mesma altura"
        ],
        tips: "É mais fácil oferecer alternativas atraentes do que tentar eliminar o comportamento natural de buscar altura."
      }
    },
    {
      id: "8",
      title: "Acordar de Madrugada",
      description: "Ajuste a rotina para noites tranquilas.",
      category: "rotina",
      fullContent: {
        causes: [
          "Gatos são naturalmente crepusculares (ativos ao amanhecer/entardecer)",
          "Fome - estômago vazio pela manhã",
          "Energia acumulada por falta de atividade",
          "Aprendeu que acordar você traz resultados",
          "Idade avançada pode alterar padrões de sono"
        ],
        solutions: [
          "Brinque intensamente antes de dormir para gastar energia",
          "Ofereça a última refeição do dia próximo à hora de dormir",
          "Use alimentadores automáticos para refeições matinais",
          "Não responda aos chamados noturnos (difícil mas eficaz)",
          "Feche a porta do quarto se necessário"
        ],
        tips: "Pode levar semanas para ajustar o padrão de sono. Seja consistente e não ceda às 3 da manhã!"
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
        <div className="w-12 h-12 rounded-md bg-[hsl(var(--cat-primary))]/20 flex items-center justify-center">
          <Cat className="h-6 w-6 text-[hsl(var(--cat-primary))]" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Cuidados com Gatos</h1>
          <p className="text-muted-foreground">
            Guias, dicas e ferramentas para cuidar do seu gato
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
              data-testid="input-search-cats"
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
              Fácil
            </Button>
            <Button
              variant={selectedDifficulty === "medium" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setSelectedDifficulty("medium")}
              data-testid="button-difficulty-medium"
            >
              Médio
            </Button>
            <Button
              variant={selectedDifficulty === "hard" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setSelectedDifficulty("hard")}
              data-testid="button-difficulty-hard"
            >
              Difícil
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
                {selectedDifficulty === "easy" ? "Fácil" : selectedDifficulty === "medium" ? "Médio" : "Difícil"} ×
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
          <TabsTrigger value="enrichment" className="gap-2" data-testid="tab-enrichment">
            <Sparkles className="h-4 w-4" />
            Enriquecimento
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
                title="Ensinar a Usar o Arranhador"
                description="Proteja seus móveis ensinando seu gato a usar o arranhador corretamente."
                difficulty="easy"
                duration="1-2 semanas"
                steps={scratcherSteps}
                imageUrl={catImage}
                onStepToggle={handleStepToggle}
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
                  <Card key={index} className="hover-elevate cursor-pointer" onClick={() => setSelectedGuide(guide)} onKeyDown={(e) => e.key === 'Enter' && setSelectedGuide(guide)} role="button" tabIndex={0} aria-label={`Ver guia: ${guide.title}`} data-testid={`card-guide-${index}`}>
                    <CardContent className="flex items-center justify-between gap-2 py-4">
                      <div>
                        <p className="font-medium text-sm">{guide.title}</p>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <Badge variant="outline" className="text-xs">
                            {guide.difficulty === "easy" ? "Fácil" : guide.difficulty === "medium" ? "Médio" : "Difícil"}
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
        </TabsContent>

        <TabsContent value="health" className="space-y-6">
          {cats.length > 1 && (
            <div className="flex items-center gap-3 mb-2">
              <Label htmlFor="select-cat">Selecione o gato:</Label>
              <Select
                value={selectedPetId || selectedPet?.id || ""}
                onValueChange={(value) => setSelectedPetId(value)}
              >
                <SelectTrigger className="w-[200px]" id="select-cat" data-testid="select-cat">
                  <SelectValue placeholder="Selecione um gato" />
                </SelectTrigger>
                <SelectContent>
                  {cats.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id} data-testid={`select-cat-${cat.id}`}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {petsLoading || healthLoading ? (
              <Card>
                <CardContent className="p-6 text-center text-muted-foreground">
                  Carregando dados de saúde...
                </CardContent>
              </Card>
            ) : cats.length === 0 ? (
              <Card>
                <CardContent className="p-6 text-center text-muted-foreground">
                  <Cat className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>Cadastre um gato para ver os registros de saúde.</p>
                </CardContent>
              </Card>
            ) : (
              <HealthTracker
                petName={selectedPet?.name || "Seu Gato"}
                records={healthRecords}
                onAddRecord={() => console.log("Add record")}
              />
            )}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Calculadora de Idade
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Descubra a idade do seu gato em anos humanos
                </p>
                <div className="space-y-2">
                  <Label htmlFor="cat-age">Idade do gato (anos)</Label>
                  <div className="flex gap-2">
                    <Input
                      id="cat-age"
                      type="number"
                      min="0"
                      step="0.5"
                      value={catAge}
                      onChange={(e) => setCatAge(e.target.value)}
                      placeholder="Ex: 3"
                      data-testid="input-cat-age"
                    />
                    <Button onClick={calculateHumanAge} data-testid="button-calculate-age">
                      Calcular
                    </Button>
                  </div>
                </div>
                {humanAge !== null && (
                  <div className="p-4 rounded-md bg-[hsl(var(--cat-secondary))]/20 text-center">
                    <p className="text-sm text-muted-foreground">Equivalente humano</p>
                    <p className="text-3xl font-bold">{humanAge} anos</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="enrichment" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <QuizCard
              title="Perfil do Gato"
              description="Descubra se seu gato é caçador ou preguiçoso"
              questions={quizQuestions}
              getResult={getQuizResult}
            />
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  Ideias de Enriquecimento Caseiro
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Use itens que você já tem em casa para divertir seu gato
                </p>
                <div className="space-y-3">
                  {enrichmentIdeas.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-md bg-[hsl(var(--cat-secondary))]/10 hover-elevate"
                      data-testid={`enrichment-idea-${index}`}
                    >
                      <Badge variant="secondary" className="mt-0.5">
                        {item.item}
                      </Badge>
                      <p className="text-sm">{item.idea}</p>
                    </div>
                  ))}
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
                  {selectedGuide.difficulty === "easy" ? "Fácil" : selectedGuide.difficulty === "medium" ? "Médio" : "Difícil"}
                </Badge>
                <span className="text-sm text-muted-foreground">{selectedGuide.duration}</span>
              </div>
              <section aria-labelledby="guide-steps-heading">
                <h4 id="guide-steps-heading" className="font-medium flex items-center gap-2 mb-3">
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
