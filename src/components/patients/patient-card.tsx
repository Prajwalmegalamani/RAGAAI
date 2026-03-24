"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { PatientStatusBadge } from "./patient-status-badge";
import { ROUTES } from "@/constants/routes";
import type { Patient } from "@/types/patient";
import { useRouter } from "next/navigation";

export function PatientCard({ patient }: { patient: Patient }) {
  const initials = `${patient.firstName[0]}${patient.lastName[0]}`;
  const router = useRouter();
  return (
    <Card
      onClick={() => router.push(ROUTES.PATIENT_DETAILS(patient.id))}
      className="transition-shadow hover:shadow-md cursor-pointer"
    >
      <CardContent>
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12">
            <AvatarFallback className="bg-primary/10 text-primary">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">
                {patient.firstName} {patient.lastName}
              </h3>
              <PatientStatusBadge status={patient.status} />
            </div>
            <p className="text-muted-foreground text-sm">
              {patient.age}y, {patient.gender}
            </p>
            <p className="text-sm">{patient.condition}</p>
            <p className="text-muted-foreground text-xs">
              <User className="mr-1 inline h-3 w-3" />
              {patient.doctor}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
