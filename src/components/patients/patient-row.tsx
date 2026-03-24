"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { PatientStatusBadge } from "./patient-status-badge";
import { ROUTES } from "@/constants/routes";
import type { Patient } from "@/types/patient";
import { useRouter } from "next/navigation";

export function PatientRow({ patient }: { patient: Patient }) {
  const router = useRouter();
  return (
    <TableRow
      className="cursor-pointer"
      onClick={() => router.push(ROUTES.PATIENT_DETAILS(patient.id))}
    >
      <TableCell className="font-mono text-xs">{patient.id}</TableCell>
      <TableCell className="font-medium">
        {patient.firstName} {patient.lastName}
      </TableCell>
      <TableCell>
        <PatientStatusBadge status={patient.status} />
      </TableCell>
      <TableCell>{patient.condition}</TableCell>
      <TableCell>{patient.doctor}</TableCell>
      <TableCell>{patient.lastVisit}</TableCell>
    </TableRow>
  );
}
