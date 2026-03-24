"use client";

import {
  Users,
  AlertTriangle,
  Calendar,
  UserCheck,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { DashboardStat } from "@/types/dashboard";

const ICON_MAP: Record<string, React.ReactNode> = {
  Users: <Users className="h-5 w-5" />,
  AlertTriangle: <AlertTriangle className="h-5 w-5" />,
  Calendar: <Calendar className="h-5 w-5" />,
  UserCheck: <UserCheck className="h-5 w-5" />,
};

export function StatsCard({ stat }: { stat: DashboardStat }) {
  const isIncrease = stat.changeType === "increase";

  return (
    <Card>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-muted-foreground text-sm">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.value}</p>
          </div>
          <div className="bg-primary/10 text-primary flex h-12 w-12 items-center justify-center rounded-full">
            {ICON_MAP[stat.icon] ?? <Users className="h-5 w-5" />}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1 text-xs">
          {isIncrease ? (
            <TrendingUp className="h-3 w-3 text-emerald-500" />
          ) : (
            <TrendingDown className="h-3 w-3 text-red-500" />
          )}
          <span className={isIncrease ? "text-emerald-500" : "text-red-500"}>
            {stat.change}%
          </span>
          <span className="text-muted-foreground">from last month</span>
        </div>
      </CardContent>
    </Card>
  );
}
