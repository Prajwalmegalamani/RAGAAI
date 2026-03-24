"use client";

import { useState } from "react";
import {
  AlertTriangle,
  UserPlus,
  UserMinus,
  FileEdit,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionCard } from "@/components/shared/section-card";
import { Pagination } from "@/components/shared/pagination";
import type { RecentActivity as RecentActivityType } from "@/types/dashboard";

const PAGE_SIZE = 6;

const TYPE_CONFIG = {
  alert: {
    icon: <AlertTriangle className="h-4 w-4" />,
    variant: "destructive" as const,
    label: "Alert",
  },
  admission: {
    icon: <UserPlus className="h-4 w-4" />,
    variant: "default" as const,
    label: "Admission",
  },
  discharge: {
    icon: <UserMinus className="h-4 w-4" />,
    variant: "secondary" as const,
    label: "Discharge",
  },
  update: {
    icon: <FileEdit className="h-4 w-4" />,
    variant: "outline" as const,
    label: "Update",
  },
};

export function RecentActivity({
  activities,
}: {
  activities: RecentActivityType[];
}) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(activities.length / PAGE_SIZE);
  const paginated = activities.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <SectionCard title="Recent Activity">
      <div className="space-y-4">
        {paginated.map((activity) => {
          const config = TYPE_CONFIG[activity.type];
          return (
            <div
              key={activity.id}
              className="flex items-start gap-3 rounded-lg border p-3"
            >
              <div className="text-muted-foreground mt-0.5">{config.icon}</div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">
                    {activity.patient}
                  </span>
                  <Badge variant={config.variant} className="text-[10px]">
                    {config.label}
                  </Badge>
                </div>
                <p className="text-muted-foreground text-xs">
                  {activity.action}
                </p>
              </div>
              <span className="text-muted-foreground shrink-0 text-xs">
                {activity.time}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-4">
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          totalItems={activities.length}
          pageSize={PAGE_SIZE}
        />
      </div>
    </SectionCard>
  );
}
