import { useState } from "react";
import { DailyNotes } from "../DailyNotes";

export default function DailyNotesExample() {
  const [notes, setNotes] = useState("");

  return (
    <div className="max-w-lg p-4">
      <DailyNotes
        value={notes}
        onChange={setNotes}
        onSave={() => console.log("Saved:", notes)}
      />
    </div>
  );
}
