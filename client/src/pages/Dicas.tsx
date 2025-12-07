import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { TipCard, Tip } from "@/components/TipCard";
import { Search, Lightbulb, Brain, Dumbbell, Clock } from "lucide-react";
import yogaImage from "@assets/generated_images/yoga_with_dog_nearby.png";
import meditationImage from "@assets/generated_images/meditation_with_cat.png";
import catImage from "@assets/generated_images/cat_on_scratching_post.png";
import dogImage from "@assets/generated_images/happy_trained_dog_home.png";
import familyImage from "@assets/generated_images/family_with_pets_home.png";

export default function Dicas() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: "mental", label: "Bem-estar Mental", icon: Brain },
    { id: "physical", label: "Saúde Física", icon: Dumbbell },
    { id: "productivity", label: "Produtividade", icon: Clock },
    { id: "pets", label: "Cuidados com Pets", icon: Lightbulb },
  ];

  const tips: Tip[] = [
    {
      id: "1",
      title: "5 Técnicas de Meditação para Começar o Dia com Seu Pet",
      summary: "Aprenda técnicas simples de meditação que vão transformar suas manhãs.",
      category: "mental",
      imageUrl: meditationImage,
      slug: "meditacao-com-pet",
    },
    {
      id: "2",
      title: "Exercícios Matinais com Seu Cachorro",
      summary: "Combine sua rotina de exercícios com momentos de qualidade com seu pet.",
      category: "physical",
      imageUrl: yogaImage,
      slug: "exercicios-com-cachorro",
    },
    {
      id: "3",
      title: "Técnica Pomodoro com Pausas para Pets",
      summary: "Aumente seu foco com intervalos estratégicos de trabalho.",
      category: "productivity",
      imageUrl: familyImage,
      slug: "tecnica-pomodoro-pets",
    },
    {
      id: "4",
      title: "Enriquecimento Ambiental para Gatos",
      summary: "Torne o ambiente do seu gato mais estimulante e satisfatório.",
      category: "pets",
      imageUrl: catImage,
      slug: "enriquecimento-ambiental-gatos",
    },
    {
      id: "5",
      title: "Lembretes de Saúde: Vacinas e Vermífugos",
      summary: "Organize a saúde preventiva do seu pet de forma simples.",
      category: "pets",
      imageUrl: dogImage,
      slug: "lembretes-vacinas-vermifugos",
    },
  ];

  const filteredTips = tips.filter((tip) => {
    const matchesSearch =
      !searchQuery ||
      tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || tip.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Dicas</h1>
        <p className="text-muted-foreground">
          Bem-estar, produtividade e cuidados com pets
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar dicas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-tips"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant={selectedCategory === null ? "secondary" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(null)}
            data-testid="button-category-all"
          >
            Todas
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "secondary" : "outline"}
              size="sm"
              className="gap-1.5"
              onClick={() => setSelectedCategory(category.id)}
              data-testid={`button-category-${category.id}`}
            >
              <category.icon className="h-3.5 w-3.5" />
              {category.label}
            </Button>
          ))}
        </div>
      </div>

      {selectedCategory && (
        <div className="mb-4">
          <Badge
            variant="outline"
            className="cursor-pointer"
            onClick={() => setSelectedCategory(null)}
          >
            {categories.find((c) => c.id === selectedCategory)?.label} 
            <span className="ml-1">x</span>
          </Badge>
        </div>
      )}

      {filteredTips.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTips.map((tip) => (
            <TipCard
              key={tip.id}
              tip={tip}
              onClick={() => console.log("Tip clicked:", tip.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Lightbulb className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium mb-2">Nenhuma dica encontrada</h3>
          <p className="text-sm text-muted-foreground">
            Tente ajustar sua busca ou filtros
          </p>
        </div>
      )}
    </div>
  );
}
