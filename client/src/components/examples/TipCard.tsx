import { TipCard } from "../TipCard";
import yogaImage from "@assets/generated_images/yoga_with_dog_nearby.png";
import meditationImage from "@assets/generated_images/meditation_with_cat.png";

export default function TipCardExample() {
  const tips = [
    {
      id: "1",
      title: "5 Técnicas de Meditação para Começar o Dia",
      summary: "Aprenda técnicas simples de meditação que vão transformar suas manhãs e aumentar sua produtividade.",
      category: "mental" as const,
      imageUrl: meditationImage,
    },
    {
      id: "2",
      title: "Exercícios Matinais com seu Pet",
      summary: "Combine sua rotina de exercícios com momentos de qualidade com seu animal de estimação.",
      category: "physical" as const,
      imageUrl: yogaImage,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      {tips.map((tip) => (
        <TipCard key={tip.id} tip={tip} onClick={() => console.log("Clicked:", tip.id)} />
      ))}
    </div>
  );
}
