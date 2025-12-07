import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {
  Calendar,
  Dog,
  Cat,
  Lightbulb,
  Heart,
  CheckCircle2,
  Shield,
  LogIn,
  Sparkles,
  Clock,
  Bell,
  Star,
  ArrowRight,
  PawPrint,
  Stethoscope,
  BookOpen,
  Users,
  Trophy,
  Zap,
} from "lucide-react";
import familyImage from "@assets/generated_images/family_with_pets_home.png";
import yogaImage from "@assets/generated_images/yoga_with_dog_nearby.png";
import meditationImage from "@assets/generated_images/meditation_with_cat.png";
import dogImage from "@assets/generated_images/happy_trained_dog_home.png";
import catImage from "@assets/generated_images/cat_on_scratching_post.png";

function AnimatedCounter({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration]);
  
  return <span>{count}{suffix}</span>;
}

export default function Landing() {
  const [selectedPetType, setSelectedPetType] = useState<"dog" | "cat" | null>(null);
  const [showQuizResult, setShowQuizResult] = useState(false);

  const features = [
    {
      icon: Calendar,
      title: "Rotina Inteligente",
      description: "Dashboard interativo que une seus hábitos com os cuidados do seu pet.",
      highlight: "Organize tudo em um só lugar",
      link: "/auth",
    },
    {
      icon: Dog,
      title: "Adestramento Completo",
      description: "Guias passo a passo criados por especialistas em comportamento animal.",
      highlight: "Do básico ao avançado",
      link: "/auth",
    },
    {
      icon: Cat,
      title: "Mundo Felino",
      description: "Dicas exclusivas de enriquecimento ambiental e bem-estar para gatos.",
      highlight: "Seu gato mais feliz",
      link: "/auth",
    },
    {
      icon: Stethoscope,
      title: "Saúde em Dia",
      description: "Lembretes automáticos de vacinas, vermífugos e consultas veterinárias.",
      highlight: "Nunca esqueça uma vacina",
      link: "/auth",
    },
    {
      icon: Heart,
      title: "Até 10 Pets",
      description: "Cadastre todos os seus companheiros e gerencie rotinas individuais.",
      highlight: "Para famílias multi-pets",
      link: "/auth",
    },
    {
      icon: BookOpen,
      title: "Blog Exclusivo",
      description: "Artigos semanais sobre bem-estar, nutrição e comportamento animal.",
      highlight: "Conteúdo atualizado",
      link: "/blog",
    },
  ];

  const steps = [
    {
      number: "1",
      title: "Crie sua conta grátis",
      description: "Cadastro rápido em menos de 1 minuto",
      icon: LogIn,
    },
    {
      number: "2",
      title: "Adicione seus pets",
      description: "Cadastre até 10 pets com informações detalhadas",
      icon: PawPrint,
    },
    {
      number: "3",
      title: "Configure sua rotina",
      description: "Personalize hábitos e lembretes para você e seus pets",
      icon: Calendar,
    },
    {
      number: "4",
      title: "Aproveite os benefícios",
      description: "Acesse guias, dicas e mantenha tudo organizado",
      icon: Trophy,
    },
  ];

  const testimonials = [
    {
      name: "Marina S.",
      pet: "Mãe de 2 cachorros",
      text: "Nunca mais esqueci uma vacina! O app me lembra de tudo e ainda me ajuda a manter minha própria rotina organizada.",
      rating: 5,
    },
    {
      name: "Carlos R.",
      pet: "Pai de 3 gatos",
      text: "As dicas de enriquecimento ambiental transformaram a vida dos meus gatos. Eles estão muito mais ativos e felizes!",
      rating: 5,
    },
    {
      name: "Ana Paula M.",
      pet: "Mãe de 1 cachorro e 2 gatos",
      text: "Organizar a rotina de 3 pets era um caos. Agora tenho tudo no mesmo lugar e sobra tempo pra mim!",
      rating: 5,
    },
  ];

  const stats = [
    { value: 5000, suffix: "+", label: "Pets Cadastrados" },
    { value: 50, suffix: "+", label: "Guias Exclusivos" },
    { value: 98, suffix: "%", label: "Aprovação" },
    { value: 24, suffix: "/7", label: "Acesso Total" },
  ];

  const handleQuizAnswer = (type: "dog" | "cat") => {
    setSelectedPetType(type);
    setShowQuizResult(true);
  };

  return (
    <div className="min-h-screen overflow-hidden">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${familyImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm">
              <Sparkles className="w-4 h-4 mr-2" />
              100% Gratuito
            </Badge>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Seu Pet Merece
            <span className="block text-primary">Uma Vida Organizada</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-white/90 mb-4 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A plataforma que une sua rotina pessoal com os cuidados do seu melhor amigo
          </motion.p>
          
          <motion.p 
            className="text-lg text-white/70 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Adestramento, saúde, hábitos e muito mais em um só lugar
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a href="/auth">
              <Button size="lg" className="gap-2 text-lg px-8 py-6" data-testid="button-login-hero">
                <PawPrint className="w-5 h-5" />
                Começar Agora - É Grátis!
              </Button>
            </a>
            <a href="/funcionalidades">
              <Button size="lg" variant="outline" className="gap-2 text-lg px-8 py-6 bg-background/20 backdrop-blur border-white/20 text-white hover:bg-background/40" data-testid="button-funcionalidades-hero">
                <Zap className="w-5 h-5" />
                Ver Funcionalidades
              </Button>
            </a>
          </motion.div>
          
          <motion.div 
            className="flex items-center justify-center gap-6 mt-8 text-white/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-secondary" />
              <span>Sem cartão de crédito</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-secondary" />
              <span>Cadastro em 1 minuto</span>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      <section className="py-12 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center text-primary-foreground"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <p className="text-4xl md:text-5xl font-bold">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm opacity-90 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-4">
              <Zap className="w-4 h-4 mr-2" />
              Quiz Rápido
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Qual é o seu companheiro?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Descubra dicas personalizadas para você e seu pet
            </p>
          </motion.div>

          {!showQuizResult ? (
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card 
                  className="cursor-pointer hover-elevate overflow-hidden"
                  onClick={() => handleQuizAnswer("dog")}
                  data-testid="quiz-dog"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={dogImage} alt="Cachorro" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                        <Dog className="w-6 h-6" />
                        Sou de Cachorro
                      </h3>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-muted-foreground">
                      Adestramento, passeios, saúde e muito mais para seu melhor amigo!
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card 
                  className="cursor-pointer hover-elevate overflow-hidden"
                  onClick={() => handleQuizAnswer("cat")}
                  data-testid="quiz-cat"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={catImage} alt="Gato" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                        <Cat className="w-6 h-6" />
                        Sou de Gato
                      </h3>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-muted-foreground">
                      Enriquecimento ambiental, comportamento felino e cuidados especiais!
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          ) : (
            <motion.div 
              className="max-w-2xl mx-auto text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className="p-8">
                <div className="mb-6">
                  {selectedPetType === "dog" ? (
                    <Dog className="w-16 h-16 mx-auto text-primary" />
                  ) : (
                    <Cat className="w-16 h-16 mx-auto text-primary" />
                  )}
                </div>
                <h3 className="text-2xl font-bold mb-4">
                  {selectedPetType === "dog" 
                    ? "Amante de Cães!" 
                    : "Amante de Gatos!"}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {selectedPetType === "dog"
                    ? "Temos guias completos de adestramento, dicas de passeios e rotinas especiais para você e seu cãozinho!"
                    : "Temos dicas exclusivas de enriquecimento ambiental, comportamento felino e cuidados especiais para seu gatinho!"}
                </p>
                <a href="/auth">
                  <Button size="lg" className="gap-2" data-testid="button-quiz-result">
                    <Sparkles className="w-5 h-5" />
                    Ver Conteúdo Exclusivo
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </a>
                <Button 
                  variant="ghost" 
                  className="ml-4"
                  onClick={() => setShowQuizResult(false)}
                >
                  Refazer Quiz
                </Button>
              </Card>
            </motion.div>
          )}
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tudo que você precisa
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Funcionalidades pensadas para quem ama seus pets de verdade
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <a href={feature.link} data-testid={`link-feature-${index}`}>
                    <Card className="h-full hover-elevate cursor-pointer" data-testid={`card-feature-${index}`}>
                      <CardContent className="p-6">
                        <div className="p-3 bg-primary/10 rounded-md w-fit mb-4">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground text-sm mb-3">{feature.description}</p>
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <Badge variant="secondary" className="text-xs">
                            {feature.highlight}
                          </Badge>
                          <ArrowRight className="w-4 h-4 text-muted-foreground" />
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Como Funciona
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Em 4 passos simples você organiza a vida do seu pet
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  className="text-center relative"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <div className="relative inline-block mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto">
                      <Icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold">
                      {step.number}
                    </div>
                  </div>
                  <h3 className="font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-muted-foreground/30" />
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <a href="/auth">
              <Button size="lg" className="gap-2" data-testid="button-how-it-works">
                <PawPrint className="w-5 h-5" />
                Começar Agora
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              O que dizem os Pet Parents
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Milhares de famílias já transformaram a rotina com seus pets
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.pet}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4">
                <Bell className="w-4 h-4 mr-2" />
                Lembretes Inteligentes
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Nunca mais esqueça uma vacina ou consulta
              </h2>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Lembretes de Vacinas</p>
                    <p className="text-sm text-muted-foreground">Receba alertas antes das datas importantes</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Histórico de Saúde</p>
                    <p className="text-sm text-muted-foreground">Acompanhe peso, medicamentos e consultas</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Rotina Unificada</p>
                    <p className="text-sm text-muted-foreground">Sua agenda e a do seu pet em um só lugar</p>
                  </div>
                </div>
              </div>
              <a href="/auth">
                <Button size="lg" className="gap-2" data-testid="button-reminders-cta">
                  Quero Organizar a Saúde do Meu Pet
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative h-64 rounded-md overflow-hidden">
                <img 
                  src={yogaImage} 
                  alt="Exercícios com pets" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative h-64 rounded-md overflow-hidden mt-8">
                <img 
                  src={meditationImage} 
                  alt="Meditação com gato" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${dogImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/80" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Seu pet está esperando por você
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Junte-se a milhares de famílias que já transformaram a rotina com seus companheiros peludos
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="/auth">
                <Button size="lg" variant="secondary" className="gap-2 text-lg px-8 py-6" data-testid="button-final-cta">
                  <Heart className="w-5 h-5" />
                  Criar Minha Conta Grátis
                </Button>
              </a>
            </div>
            <p className="text-sm text-primary-foreground/70 mt-6">
              Acesso gratuito e ilimitado a todas as funcionalidades
            </p>
          </motion.div>
        </div>
      </section>

      <footer className="py-12 border-t bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <PawPrint className="w-6 h-6 text-primary" />
              <span className="font-bold text-lg">Rotina Pets</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="/privacidade" className="hover:text-foreground transition-colors">
                Política de Privacidade
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              {new Date().getFullYear()} Rotina Pets. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
