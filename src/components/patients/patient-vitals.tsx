"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Vital } from "@/types/patient";

const TREND_ICON = {
  up: <TrendingUp className="h-4 w-4 text-red-500" />,
  down: <TrendingDown className="h-4 w-4 text-emerald-500" />,
  stable: <Minus className="h-4 w-4 text-muted-foreground" />,
};

export function PatientVitals({ vitals }: { vitals: Vital[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {vitals.map((vital) => (
        <Card key={vital.label}>
          <CardContent>
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground text-sm">{vital.label}</p>
              {TREND_ICON[vital.trend]}
            </div>
            <p className="mt-1 text-2xl font-bold">
              {vital.value}
              <span className="text-muted-foreground ml-1 text-sm font-normal">
                {vital.unit}
              </span>
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
