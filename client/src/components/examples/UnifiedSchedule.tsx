import { UnifiedSchedule } from "../UnifiedSchedule";

export default function UnifiedScheduleExample() {
  const items = [
    { id: "1", time: "06:30", title: "Acordar e meditar", type: "personal" as const },
    { id: "2", time: "07:00", title: "Passeio matinal", type: "dog" as const, petName: "Max" },
    { id: "3", time: "07:30", title: "Café da manhã e alimentar pets", type: "personal" as const },
    { id: "4", time: "08:00", title: "Brincadeira com arranhador", type: "cat" as const, petName: "Luna" },
    { id: "5", time: "12:00", title: "Almoço", type: "personal" as const },
    { id: "6", time: "18:00", title: "Passeio da tarde", type: "dog" as const, petName: "Max" },
    { id: "7", time: "19:00", title: "Jantar e momento com pets", type: "personal" as const },
  ];

  return (
    <div className="max-w-md p-4">
      <UnifiedSchedule items={items} date="Hoje, 6 de Dezembro" />
    </div>
  );
}
