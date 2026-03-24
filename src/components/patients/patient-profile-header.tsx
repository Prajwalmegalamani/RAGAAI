"use client";

import { ArrowLeft, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { PatientStatusBadge } from "./patient-status-badge";
import { ROUTES } from "@/constants/routes";
import type { Patient } from "@/types/patient";

export function PatientProfileHeader({ patient }: { patient: Patient }) {
  const initials = `${patient.firstName[0]}${patient.lastName[0]}`;

  return (
    <div className="space-y-4">
      <Button variant="ghost" size="sm" render={<Link href={ROUTES.PATIENTS} />}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Patients
      </Button>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Avatar className="h-20 w-20">
          <AvatarFallback className="bg-primary/10 text-primary text-2xl">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold">
              {patient.firstName} {patient.lastName}
            </h1>
            <PatientStatusBadge status={patient.status} />
          </div>
          <p className="text-muted-foreground">
            {patient.age} years old &middot; {patient.gender} &middot;{" "}
            {patient.department}
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              {patient.email}
            </span>
            <span className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              {patient.phone}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
