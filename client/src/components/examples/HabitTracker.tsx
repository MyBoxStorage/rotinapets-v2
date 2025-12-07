import { useState } from "react";
import { HabitTracker, Habit } from "../HabitTracker";

export default function HabitTrackerExample() {
  const [habits, setHabits] = useState<Habit[]>([
    { id: "1", label: "Acordar cedo", completed: true },
    { id: "2", label: "Exercícios matinais", completed: false },
    { id: "3", label: "Passear com o cachorro", completed: true },
    { id: "4", label: "Alimentar os pets", completed: false },
  ]);

  const handleToggle = (id: string) => {
    setHabits(habits.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)));
  };

  const handleAdd = (label: string) => {
    setHabits([...habits, { id: Date.now().toString(), label, completed: false }]);
  };

  const handleRemove = (id: string) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  return (
    <div className="max-w-md p-4">
      <HabitTracker
        habits={habits}
        onToggle={handleToggle}
        onAdd={handleAdd}
        onRemove={handleRemove}
      />
    </div>
  );
}
