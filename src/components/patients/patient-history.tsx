"use client";

import { Stethoscope, FlaskConical, Pill, Scissors } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionCard } from "@/components/shared/section-card";
import type { MedicalHistoryEntry } from "@/types/patient";

const TYPE_CONFIG = {
  diagnosis: { icon: Stethoscope, label: "Diagnosis", color: "bg-blue-100 text-blue-700" },
  lab: { icon: FlaskConical, label: "Lab", color: "bg-purple-100 text-purple-700" },
  medication: { icon: Pill, label: "Medication", color: "bg-emerald-100 text-emerald-700" },
  procedure: { icon: Scissors, label: "Procedure", color: "bg-amber-100 text-amber-700" },
};

export function PatientHistory({
  history,
}: {
  history: MedicalHistoryEntry[];
}) {
  return (
    <SectionCard title="Medical History">
      <div className="relative space-y-4">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

        {history.map((entry, i) => {
          const config = TYPE_CONFIG[entry.type];
          const Icon = config.icon;
          return (
            <div key={i} className="relative flex gap-4 pl-10">
              <div className="absolute left-2.5 top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-primary ring-2 ring-background" />
              <div className="flex-1 rounded-lg border p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="secondary"
                    className={`text-[10px] ${config.color}`}
                  >
                    <Icon className="mr-1 h-3 w-3" />
                    {config.label}
                  </Badge>
                  <span className="text-muted-foreground text-xs">
                    {entry.date}
                  </span>
                </div>
                <p className="mt-1 text-sm">{entry.description}</p>
                <p className="text-muted-foreground mt-1 text-xs">
                  {entry.doctor}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
