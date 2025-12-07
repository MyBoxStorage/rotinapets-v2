import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroSection } from "@/components/HeroSection";
import { FeatureCard } from "@/components/FeatureCard";
import { TipCard, Tip } from "@/components/TipCard";
import { BlogPostCard, BlogPost } from "@/components/BlogPostCard";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import {
  Calendar,
  Dog,
  Cat,
  Lightbulb,
  Heart,
  CheckCircle2,
  Clock,
  Shield,
  ArrowRight,
} from "lucide-react";
import yogaImage from "@assets/generated_images/yoga_with_dog_nearby.png";
import meditationImage from "@assets/generated_images/meditation_with_cat.png";
import productiveImage from "@assets/generated_images/person_productive_with_pet.png";
import dogImage from "@assets/generated_images/happy_trained_dog_home.png";

export default function Home() {
  const features = [
    {
      icon: Calendar,
      title: "Controle de Rotina",
      description: "Dashboard interativo com trackers de hábitos, calendário e diário de notas para organizar seu dia.",
      color: "primary" as const,
      link: "/rotina",
    },
    {
      icon: Dog,
      title: "Adestramento de Cães",
      description: "Guias passo a passo, planner de rotina personalizado e tracker de saúde para seu cão.",
      color: "dog" as const,
      link: "/caes",
    },
    {
      icon: Cat,
      title: "Cuidados com Gatos",
      description: "Dicas de enriquecimento ambiental, arranhadores e comportamento felino.",
      color: "cat" as const,
      link: "/gatos",
    },
    {
      icon: Lightbulb,
      title: "Dicas de Bem-estar",
      description: "Artigos sobre meditação, exercícios, nutrição e técnicas de produtividade.",
      color: "secondary" as const,
      link: "/dicas",
    },
    {
      icon: Heart,
      title: "Multi-Pets",
      description: "Cadastre até 10 pets e gere rotinas unificadas para cuidar de todos.",
      color: "accent" as const,
      link: "/rotina",
    },
    {
      icon: Shield,
      title: "Tracker de Saúde",
      description: "Acompanhe vacinas, peso e consultas veterinárias com lembretes automáticos.",
      color: "primary" as const,
      link: "/rotina",
    },
  ];

  const tips: Tip[] = [
    {
      id: "1",
      title: "5 Técnicas de Meditação para Começar o Dia",
      summary: "Aprenda técnicas simples de meditação que vão transformar suas manhãs.",
      category: "mental",
      imageUrl: meditationImage,
      slug: "meditacao-com-pet",
    },
    {
      id: "2",
      title: "Exercícios Matinais com seu Pet",
      summary: "Combine sua rotina de exercícios com momentos de qualidade com seu animal.",
      category: "physical",
      imageUrl: yogaImage,
      slug: "exercicios-com-cachorro",
    },
    {
      id: "3",
      title: "Técnica Pomodoro para Produtividade",
      summary: "Aumente seu foco e produtividade com intervalos estratégicos de trabalho.",
      category: "productivity",
      slug: "tecnica-pomodoro-pets",
    },
  ];

  // todo: remove mock functionality
  const featuredPost: BlogPost = {
    id: "1",
    title: "10 Dicas para Integrar Pets na Rotina Diária",
    excerpt: "Descubra como criar uma rotina harmoniosa entre suas atividades e os cuidados com seus animais de estimação, maximizando a qualidade de vida para todos.",
    author: "Maria Silva",
    date: "05/12/2024",
    readTime: "5 min",
    category: "Rotina",
    imageUrl: productiveImage,
    featured: true,
  };

  const stats = [
    { value: "10+", label: "Guias de Adestramento" },
    { value: "50+", label: "Dicas de Bem-estar" },
    { value: "10", label: "Pets por Conta" },
    { value: "24/7", label: "Acesso ao Conteúdo" },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection />

      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Tudo que você precisa</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Ferramentas completas para organizar sua rotina e cuidar dos seus pets com carinho e eficiência.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
            <div>
              <h2 className="text-2xl font-bold mb-2">Dicas em Destaque</h2>
              <p className="text-muted-foreground">
                Conteúdo selecionado para melhorar sua rotina
              </p>
            </div>
            <Link href="/dicas">
              <Button variant="outline" className="gap-2" data-testid="button-ver-dicas">
                Ver Todas
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tips.map((tip) => (
              <TipCard key={tip.id} tip={tip} onClick={() => console.log("Tip clicked:", tip.id)} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Comece Hoje Mesmo
              </h2>
              <p className="text-muted-foreground mb-6">
                Crie sua conta gratuita e comece a organizar sua rotina com seus pets.
                Todas as ferramentas são acessíveis sem cadastro, mas salvamos seu progresso quando você se registra.
              </p>
              <div className="space-y-3 mb-6">
                {[
                  "Dashboard interativo de rotina",
                  "Cadastro de até 10 pets",
                  "Tracker de hábitos personalizável",
                  "Guias de adestramento completos",
                  "Lembretes de vacinas e consultas",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/rotina">
                <Button size="lg" className="gap-2" data-testid="button-comecar">
                  <Clock className="h-5 w-5" />
                  Começar Agora
                </Button>
              </Link>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img
                src={dogImage}
                alt="Cão feliz em casa organizada"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
            <div>
              <h2 className="text-2xl font-bold mb-2">Do Blog</h2>
              <p className="text-muted-foreground">
                Artigos recentes sobre rotina e pets
              </p>
            </div>
            <Link href="/blog">
              <Button variant="outline" className="gap-2" data-testid="button-ver-blog">
                Ver Todos
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <BlogPostCard post={featuredPost} onClick={() => console.log("Post clicked")} />
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-xl">
          <NewsletterSignup />
        </div>
      </section>
    </div>
  );
}
