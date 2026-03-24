"use client";

import { Badge } from "@/components/ui/badge";
import type { PatientStatus } from "@/types/patient";

const STATUS_CONFIG: Record<
  PatientStatus,
  { label: string; className: string }
> = {
  stable: {
    label: "Stable",
    className: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",
  },
  critical: {
    label: "Critical",
    className: "bg-red-100 text-red-700 hover:bg-red-100",
  },
  recovering: {
    label: "Recovering",
    className: "bg-amber-100 text-amber-700 hover:bg-amber-100",
  },
  discharged: {
    label: "Discharged",
    className: "bg-slate-100 text-slate-700 hover:bg-slate-100",
  },
};

export function PatientStatusBadge({ status }: { status: PatientStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <Badge variant="secondary" className={config.className}>
      {config.label}
    </Badge>
  );
}
