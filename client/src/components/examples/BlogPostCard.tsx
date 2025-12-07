import { BlogPostCard } from "../BlogPostCard";
import productiveImage from "@assets/generated_images/person_productive_with_pet.png";
import dogImage from "@assets/generated_images/happy_trained_dog_home.png";

export default function BlogPostCardExample() {
  const posts = [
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
      excerpt: "Aprenda os comandos essenciais para começar o adestramento do seu cão em casa.",
      author: "João Santos",
      date: "03/12/2024",
      readTime: "4 min",
      category: "Adestramento",
      imageUrl: dogImage,
    },
  ];

  return (
    <div className="space-y-4 p-4">
      {posts.map((post) => (
        <BlogPostCard key={post.id} post={post} onClick={() => console.log("Clicked:", post.id)} />
      ))}
    </div>
  );
}
