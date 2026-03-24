"use client";

import { LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePatientPreferencesStore } from "@/store/use-patient-preferences-store";

export function PatientViewToggle() {
  const { view, setView } = usePatientPreferencesStore();

  return (
    <div className="flex items-center rounded-lg border p-1">
      <Button
        variant={view === "grid" ? "secondary" : "ghost"}
        size="icon"
        className="h-8 w-8"
        onClick={() => setView("grid")}
      >
        <LayoutGrid className="h-4 w-4" />
      </Button>
      <Button
        variant={view === "list" ? "secondary" : "ghost"}
        size="icon"
        className="h-8 w-8"
        onClick={() => setView("list")}
      >
        <List className="h-4 w-4" />
      </Button>
    </div>
  );
}
