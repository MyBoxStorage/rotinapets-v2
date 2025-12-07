import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Calendar, PawPrint, ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/family_with_pets_home.png";

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center gap-2 text-white/80">
            <PawPrint className="h-5 w-5" />
            <span className="text-sm font-medium">Sua rotina, seus pets, sua vida</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Organize sua rotina com{" "}
            <span className="text-primary">amor pelos pets</span>
          </h1>
          
          <p className="text-lg text-white/90 max-w-xl">
            Controle suas tarefas diárias, cuide da saúde dos seus animais e encontre 
            dicas de adestramento e bem-estar. Tudo em um só lugar.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href="/rotina">
              <Button size="lg" className="gap-2" data-testid="button-hero-rotina">
                <Calendar className="h-5 w-5" />
                Começar Agora
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/caes">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                data-testid="button-hero-pets"
              >
                <PawPrint className="h-5 w-5" />
                Ver Pets
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
