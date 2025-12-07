import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Calendar,
  Dog,
  Cat,
  Stethoscope,
  Heart,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  PawPrint,
  Bell,
  ClipboardList,
  TrendingUp,
  Shield,
  Zap,
  Home,
} from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";

export default function Funcionalidades() {
  const { user } = useAuth();

  const features = [
    {
      id: "rotina",
      icon: Calendar,
      title: "Rotina Inteligente",
      shortDescription: "Dashboard interativo que une seus hábitos com os cuidados do seu pet.",
      fullDescription: "Nossa Rotina Inteligente é o coração do Rotina Pets. Com ela, você pode criar uma agenda unificada que combina suas atividades pessoais com os cuidados dos seus pets.",
      benefits: [
        "Visualização em calendário com cores por categoria",
        "Integração automática de passeios e alimentação",
        "Tracker de hábitos com check-ins diários",
        "Relatório semanal de progresso",
        "Notas diárias para anotações rápidas",
        "Exportação e importação de dados",
      ],
      howItWorks: "Ao acessar a página de Rotina, você encontra um dashboard completo com abas para gerenciar tudo: seus pets, agenda de eventos, hábitos diários, histórico de saúde e até uma calculadora de ração. O sistema aprende com seus padrões e sugere melhorias para otimizar seu tempo.",
    },
    {
      id: "adestramento",
      icon: Dog,
      title: "Adestramento Completo",
      shortDescription: "Guias passo a passo criados por especialistas em comportamento animal.",
      fullDescription: "Nossos guias de adestramento foram desenvolvidos em parceria com adestradores profissionais e veterinários comportamentalistas para garantir métodos seguros e eficazes.",
      benefits: [
        "Comandos básicos: sentar, deitar, ficar, vir",
        "Socialização com outros animais e pessoas",
        "Correção de comportamentos indesejados",
        "Passeios sem puxar a guia",
        "Truques divertidos para estimulação mental",
        "Métodos de reforço positivo",
      ],
      howItWorks: "Acesse nossa seção de Cães para encontrar guias completos organizados por nível de dificuldade. Cada guia inclui vídeos demonstrativos, passo a passo detalhado e dicas de como adaptar o treinamento para diferentes raças e temperamentos.",
    },
    {
      id: "felinos",
      icon: Cat,
      title: "Mundo Felino",
      shortDescription: "Dicas exclusivas de enriquecimento ambiental e bem-estar para gatos.",
      fullDescription: "Gatos precisam de estímulos especiais para serem felizes e saudáveis. Nossa seção dedicada aos felinos oferece tudo que você precisa saber sobre o universo dos bichanos.",
      benefits: [
        "Enriquecimento ambiental: arranhadores, prateleiras, tocas",
        "Comportamento felino: linguagem corporal e comunicação",
        "Brincadeiras estimulantes para gatos de todas as idades",
        "Alimentação adequada e hidratação",
        "Convivência entre gatos e outros pets",
        "Cuidados especiais para gatos idosos",
      ],
      howItWorks: "Na página de Gatos, você encontra artigos detalhados sobre comportamento, DIY de brinquedos caseiros, guias de enriquecimento ambiental e muito mais. Nosso conteúdo é atualizado semanalmente com as últimas tendências em bem-estar felino.",
    },
    {
      id: "saude",
      icon: Stethoscope,
      title: "Saúde em Dia",
      shortDescription: "Lembretes automáticos de vacinas, vermífugos e consultas veterinárias.",
      fullDescription: "Nunca mais esqueça uma vacina ou consulta! Nosso sistema de saúde mantém um registro completo do histórico médico do seu pet e envia lembretes automáticos.",
      benefits: [
        "Calendário de vacinação personalizado",
        "Lembretes de vermífugos e antipulgas",
        "Histórico de peso com gráficos de evolução",
        "Registro de consultas veterinárias",
        "Anotações de medicamentos e tratamentos",
        "Alertas de datas importantes",
      ],
      howItWorks: "Na aba Saúde dentro da página Rotina, você pode adicionar vacinas, registrar pesagens e anotar consultas. O sistema calcula automaticamente quando será a próxima dose de cada medicamento e envia lembretes para você não esquecer.",
    },
    {
      id: "multipets",
      icon: Heart,
      title: "Até 10 Pets",
      shortDescription: "Cadastre todos os seus companheiros e gerencie rotinas individuais.",
      fullDescription: "Famílias com múltiplos pets sabem como é desafiador manter tudo organizado. O Rotina Pets permite cadastrar até 10 animais, cada um com seu perfil completo.",
      benefits: [
        "Perfil individual para cada pet",
        "Foto, nome, raça e data de nascimento",
        "Nível de atividade e peso",
        "Notas personalizadas por animal",
        "Histórico de saúde separado",
        "Filtro por espécie (cães/gatos)",
      ],
      howItWorks: "Na aba Meus Pets, clique em Adicionar Pet e preencha as informações. Você pode editar os dados a qualquer momento e cada pet terá seu próprio card com avatar, informações básicas e status de saúde.",
    },
    {
      id: "blog",
      icon: BookOpen,
      title: "Blog Exclusivo",
      shortDescription: "Artigos semanais sobre bem-estar, nutrição e comportamento animal.",
      fullDescription: "Nosso blog é atualizado regularmente com conteúdo de qualidade escrito por especialistas em pets e bem-estar. Aprenda com artigos detalhados e dicas práticas.",
      benefits: [
        "Artigos sobre meditação e mindfulness",
        "Dicas de exercícios com seu pet",
        "Técnicas de produtividade (Pomodoro e outras)",
        "Guias de enriquecimento ambiental",
        "Calendário de vacinas e vermífugos",
        "Receitas caseiras para pets (aprovadas por veterinários)",
      ],
      howItWorks: "Acesse a página de Dicas para navegar pelo nosso conteúdo. Use os filtros por categoria para encontrar exatamente o que procura. Você também pode fazer nosso quiz para descobrir seu perfil de rotina e receber recomendações personalizadas.",
    },
  ];

  return (
    <div className="min-h-screen">
      {!user && (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
            <Link href="/" className="flex items-center gap-2" data-testid="link-logo-public">
              <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary">
                <PawPrint className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold hidden sm:inline">Rotina Pets</span>
            </Link>
            <div className="flex items-center gap-2">
              <Link href="/">
                <Button variant="ghost" size="sm" className="gap-2" data-testid="link-home-public">
                  <Home className="w-4 h-4" />
                  Início
                </Button>
              </Link>
              <Link href="/blog">
                <Button variant="ghost" size="sm" className="gap-2" data-testid="link-blog-public">
                  <BookOpen className="w-4 h-4" />
                  Blog
                </Button>
              </Link>
              <Link href="/auth">
                <Button size="sm" className="gap-2" data-testid="link-login-public">
                  <PawPrint className="w-4 h-4" />
                  Entrar
                </Button>
              </Link>
            </div>
          </div>
        </header>
      )}

      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              <Zap className="w-4 h-4 mr-2" />
              Funcionalidades
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Tudo que Você e Seu Pet Precisam
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Conheça em detalhes cada funcionalidade do Rotina Pets e descubra como 
              podemos transformar a rotina da sua família.
            </p>
            <Link href="/auth">
              <Button size="lg" className="gap-2" data-testid="button-start-free">
                <PawPrint className="w-5 h-5" />
                Começar Gratuitamente
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <a
                  key={feature.id}
                  href={`#${feature.id}`}
                  className="flex flex-col items-center gap-2 p-4 rounded-md hover-elevate bg-card border text-center"
                  data-testid={`link-feature-${feature.id}`}
                >
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{feature.title}</span>
                </a>
              );
            })}
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <AccordionItem
                  key={feature.id}
                  value={feature.id}
                  id={feature.id}
                  className="border rounded-md px-0"
                >
                  <AccordionTrigger 
                    className="px-6 py-4 hover:no-underline"
                    data-testid={`accordion-trigger-${feature.id}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/10 rounded-md">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="text-left">
                        <h3 className="text-lg font-bold">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground font-normal">
                          {feature.shortDescription}
                        </p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="space-y-6 pt-4">
                      <p className="text-muted-foreground">
                        {feature.fullDescription}
                      </p>

                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-secondary" />
                          Principais Benefícios
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {feature.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm">
                              <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 bg-muted/50 rounded-md">
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <ClipboardList className="w-5 h-5" />
                          Como Funciona
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {feature.howItWorks}
                        </p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="p-4 bg-primary/10 rounded-full w-fit mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">100% Gratuito</h3>
                <p className="text-sm text-muted-foreground">
                  Todas as funcionalidades sem custo algum. Sem planos pagos, sem limites escondidos.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="p-4 bg-primary/10 rounded-full w-fit mx-auto mb-4">
                  <Bell className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Lembretes Inteligentes</h3>
                <p className="text-sm text-muted-foreground">
                  Nunca esqueça uma vacina ou consulta. O sistema lembra de tudo por você.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="p-4 bg-primary/10 rounded-full w-fit mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Evolução Constante</h3>
                <p className="text-sm text-muted-foreground">
                  Novas funcionalidades são adicionadas regularmente com base no feedback dos usuários.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Pronto para Transformar sua Rotina?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Junte-se a milhares de famílias que já organizam a vida dos seus pets com o Rotina Pets.
          </p>
          <Link href="/auth">
            <Button size="lg" className="gap-2" data-testid="button-cta-bottom">
              <PawPrint className="w-5 h-5" />
              Criar Conta Grátis
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
