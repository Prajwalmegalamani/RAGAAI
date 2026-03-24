"use client";

import { PatientCard } from "./patient-card";
import type { Patient } from "@/types/patient";

export function PatientGrid({ patients }: { patients: Patient[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {patients.map((patient) => (
        <PatientCard key={patient.id} patient={patient} />
      ))}
    </div>
  );
}
