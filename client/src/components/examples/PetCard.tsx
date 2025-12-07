import { PetCard } from "../PetCard";

export default function PetCardExample() {
  const pets = [
    { id: "1", name: "Max", species: "dog" as const, breed: "Golden Retriever", age: 3 },
    { id: "2", name: "Luna", species: "cat" as const, breed: "Persa", age: 2 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      {pets.map((pet) => (
        <PetCard
          key={pet.id}
          pet={pet}
          onEdit={(p) => console.log("Edit:", p)}
          onDelete={(id) => console.log("Delete:", id)}
          onSchedule={(p) => console.log("Schedule:", p)}
        />
      ))}
    </div>
  );
}
