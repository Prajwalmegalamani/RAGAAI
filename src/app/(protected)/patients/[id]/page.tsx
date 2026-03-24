"use client";

import { use } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { LoadingProfile } from "@/components/shared/loading-state";
import { ErrorState } from "@/components/shared/error-state";
import { PatientProfileHeader } from "@/components/patients/patient-profile-header";
import { PatientVitals } from "@/components/patients/patient-vitals";
import { PatientHistory } from "@/components/patients/patient-history";
import { SectionCard } from "@/components/shared/section-card";
import { usePatientDetailsQuery } from "@/hooks/use-patient-details-query";

export default function PatientDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: patient, isLoading, error, refetch } = usePatientDetailsQuery(id);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Patient Details" />
        <LoadingProfile />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <PageHeader title="Patient Details" />
        <ErrorState
          title="Patient not found"
          message="Could not load patient details. The patient may not exist."
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  if (!patient) return null;

  return (
    <div className="space-y-6">
      <PatientProfileHeader patient={patient} />

      {/* Overview card */}
      <SectionCard title="Overview">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          <div>
            <p className="text-muted-foreground">Condition</p>
            <p className="font-medium">{patient.condition}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Attending Doctor</p>
            <p className="font-medium">{patient.doctor}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Department</p>
            <p className="font-medium">{patient.department}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Admitted</p>
            <p className="font-medium">{patient.admissionDate}</p>
          </div>
        </div>
      </SectionCard>

      {/* Vitals */}
      <div>
        <h2 className="mb-3 text-lg font-semibold">Current Vitals</h2>
        <PatientVitals vitals={patient.vitals} />
      </div>

      {/* History */}
      <PatientHistory history={patient.medicalHistory} />
    </div>
  );
}
