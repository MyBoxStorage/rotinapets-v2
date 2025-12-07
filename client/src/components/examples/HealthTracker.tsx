import { HealthTracker } from "../HealthTracker";

export default function HealthTrackerExample() {
  const records = [
    { id: "1", type: "vaccine" as const, label: "V10", date: "15/10/2024", nextDate: "15/01/2025" },
    { id: "2", type: "weight" as const, label: "Pesagem mensal", date: "01/12/2024", value: "12.5kg" },
    { id: "3", type: "vet" as const, label: "Consulta de rotina", date: "20/11/2024", nextDate: "20/02/2025" },
    { id: "4", type: "vaccine" as const, label: "Antirrábica", date: "10/09/2024", nextDate: "10/09/2025" },
  ];

  return (
    <div className="max-w-md p-4">
      <HealthTracker
        petName="Max"
        records={records}
        onAddRecord={() => console.log("Add record")}
      />
    </div>
  );
}
