"use client";

import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { LoadingCards } from "@/components/shared/loading-state";
import { ErrorState } from "@/components/shared/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { StatsCard } from "./stats-card";
import { RecentActivity } from "./recent-activity";
import { useDashboardQuery } from "@/hooks/use-dashboard-query";
import { useAuthStore } from "@/store/use-auth-store";
import { useBrowserNotifications } from "@/hooks/use-notifications";
import { toast } from "sonner";

export function DashboardOverview() {
  const { data, isLoading, error, refetch } = useDashboardQuery();
  const { user } = useAuthStore();
  const { permission, requestPermission, sendNotification } =
    useBrowserNotifications();

  const handleTriggerAlert = async () => {
    if (permission !== "granted") {
      const result = await requestPermission();
      if (result !== "granted") {
        toast.info(
          "Notification permission denied. Showing in-app toast instead.",
        );
        toast.warning("Critical Alert: Sarah Johnson's O2 sat dropped to 91%");
        return;
      }
    }
    sendNotification(
      "Critical Patient Alert",
      "Sarah Johnson's oxygen saturation dropped to 91%. Immediate review needed.",
    );
    toast.warning("Alert sent: Sarah Johnson needs review");
  };

  const greeting = user?.displayName
    ? `Welcome back, ${user.displayName.split(" ")[0]}`
    : "Welcome back";

  return (
    <div className="space-y-6">
      <PageHeader
        title={greeting}
        description="Here's an overview of your patients today."
        actions={
          <Button variant="outline" size="sm" onClick={handleTriggerAlert}>
            <Bell className="mr-2 h-4 w-4" />
            Trigger Alert Demo
          </Button>
        }
      />

      {isLoading && (
        <>
          <LoadingCards count={4} />
          <Skeleton className="h-80 w-full rounded-xl" />
        </>
      )}

      {error && (
        <ErrorState
          message="Could not load dashboard data."
          onRetry={() => refetch()}
        />
      )}

      {data && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.stats.map((stat) => (
              <StatsCard key={stat.label} stat={stat} />
            ))}
          </div>
          <RecentActivity activities={data.recentActivity} />
        </>
      )}
    </div>
  );
}
