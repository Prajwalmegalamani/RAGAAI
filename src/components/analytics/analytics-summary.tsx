"use client";

import { Users, Clock, ThumbsUp, RotateCcw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { AnalyticsData } from "@/types/analytics";

const SUMMARY_ITEMS = [
  { key: "totalPatients" as const, label: "Total Patients", icon: Users, suffix: "" },
  { key: "avgStayDays" as const, label: "Avg. Stay", icon: Clock, suffix: " days" },
  { key: "satisfactionRate" as const, label: "Satisfaction", icon: ThumbsUp, suffix: "%" },
  { key: "readmissionRate" as const, label: "Readmission", icon: RotateCcw, suffix: "%" },
];

export function AnalyticsSummary({
  summary,
}: {
  summary: AnalyticsData["summary"];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {SUMMARY_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.key}>
            <CardContent className="flex items-center gap-4">
              <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-lg">
                <Icon className="text-primary h-5 w-5" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">{item.label}</p>
                <p className="text-2xl font-bold">
                  {summary[item.key]}
                  {item.suffix}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
