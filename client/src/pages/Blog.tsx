import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { BlogPostCard, BlogPost } from "@/components/BlogPostCard";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { Search, BookOpen } from "lucide-react";
import productiveImage from "@assets/generated_images/person_productive_with_pet.png";
import dogImage from "@assets/generated_images/happy_trained_dog_home.png";
import catImage from "@assets/generated_images/cat_on_scratching_post.png";
import yogaImage from "@assets/generated_images/yoga_with_dog_nearby.png";

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = ["Rotina", "Adestramento", "Saúde", "Bem-estar", "Dicas"];

  // todo: remove mock functionality
  const posts: BlogPost[] = [
    {
      id: "1",
      title: "10 Dicas para Integrar Pets na Rotina Diária",
      excerpt: "Descubra como criar uma rotina harmoniosa entre suas atividades e os cuidados com seus animais de estimação, maximizando a qualidade de vida para todos.",
      author: "Maria Silva",
      date: "05/12/2024",
      readTime: "5 min",
      category: "Rotina",
      imageUrl: productiveImage,
      featured: true,
    },
    {
      id: "2",
      title: "Adestramento Básico para Iniciantes",
      excerpt: "Aprenda os comandos essenciais para começar o adestramento do seu cão em casa, com técnicas simples e eficazes.",
      author: "João Santos",
      date: "03/12/2024",
      readTime: "4 min",
      category: "Adestramento",
      imageUrl: dogImage,
    },
    {
      id: "3",
      title: "Como Escolher o Arranhador Ideal para seu Gato",
      excerpt: "Guia completo sobre tipos de arranhadores e como escolher o melhor para as necessidades do seu felino.",
      author: "Ana Costa",
      date: "01/12/2024",
      readTime: "3 min",
      category: "Dicas",
      imageUrl: catImage,
    },
    {
      id: "4",
      title: "Exercícios que Você Pode Fazer com seu Pet",
      excerpt: "Atividades físicas que beneficiam tanto você quanto seu animal de estimação, fortalecendo o vínculo entre vocês.",
      author: "Pedro Lima",
      date: "28/11/2024",
      readTime: "6 min",
      category: "Bem-estar",
      imageUrl: yogaImage,
    },
    {
      id: "5",
      title: "Sinais de que seu Pet Precisa de Atenção Veterinária",
      excerpt: "Aprenda a identificar quando seu animal precisa de cuidados profissionais e o que fazer em situações de emergência.",
      author: "Dra. Carla Mendes",
      date: "25/11/2024",
      readTime: "7 min",
      category: "Saúde",
    },
    {
      id: "6",
      title: "Organizando a Rotina de Múltiplos Pets",
      excerpt: "Estratégias práticas para quem tem mais de um animal em casa e precisa gerenciar alimentação, passeios e brincadeiras.",
      author: "Maria Silva",
      date: "22/11/2024",
      readTime: "5 min",
      category: "Rotina",
    },
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      !searchQuery ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = filteredPosts.find((p) => p.featured);
  const regularPosts = filteredPosts.filter((p) => !p.featured);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Blog</h1>
        <p className="text-muted-foreground">
          Artigos sobre rotina, pets e bem-estar
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <main className="flex-1 space-y-8">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="relative flex-1 min-w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar artigos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-blog"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant={selectedCategory === null ? "secondary" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(null)}
                data-testid="button-blog-category-all"
              >
                Todos
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`button-blog-category-${category.toLowerCase()}`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {filteredPosts.length > 0 ? (
            <>
              {featuredPost && (
                <BlogPostCard
                  post={featuredPost}
                  onClick={() => console.log("Post clicked:", featuredPost.id)}
                />
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {regularPosts.map((post) => (
                  <BlogPostCard
                    key={post.id}
                    post={post}
                    onClick={() => console.log("Post clicked:", post.id)}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">Nenhum artigo encontrado</h3>
              <p className="text-sm text-muted-foreground">
                Tente ajustar sua busca ou filtros
              </p>
            </div>
          )}
        </main>

        <aside className="lg:w-80 space-y-6">
          <NewsletterSignup />

          <div className="space-y-3">
            <h3 className="font-semibold">Categorias</h3>
            <div className="space-y-2">
              {categories.map((category) => {
                const count = posts.filter((p) => p.category === category).length;
                return (
                  <Button
                    key={category}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-between"
                    onClick={() => setSelectedCategory(category)}
                    data-testid={`button-sidebar-category-${category.toLowerCase()}`}
                  >
                    {category}
                    <Badge variant="secondary">{count}</Badge>
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">Posts Populares</h3>
            <div className="space-y-3">
              {posts.slice(0, 3).map((post) => (
                <div
                  key={post.id}
                  className="p-3 rounded-md hover-elevate cursor-pointer"
                  data-testid={`popular-post-${post.id}`}
                >
                  <p className="text-sm font-medium line-clamp-2">{post.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{post.date}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
