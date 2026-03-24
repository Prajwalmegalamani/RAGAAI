"use client";

import { PageHeader } from "@/components/shared/page-header";
import { LoadingCards } from "@/components/shared/loading-state";
import { ErrorState } from "@/components/shared/error-state";
import { AnalyticsSummary } from "@/components/analytics/analytics-summary";
import {
  VisitTrendsChart,
  DepartmentChart,
  StatusChart,
} from "@/components/analytics/analytics-chart-card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAnalyticsQuery } from "@/hooks/use-analytics-query";

export default function AnalyticsPage() {
  const { data, isLoading, error, refetch } = useAnalyticsQuery();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Patient statistics and trends overview."
      />

      {isLoading && (
        <>
          <LoadingCards count={4} />
          <div className="grid gap-4 lg:grid-cols-2">
            <Skeleton className="h-80 w-full rounded-xl" />
            <Skeleton className="h-80 w-full rounded-xl" />
          </div>
        </>
      )}

      {error && (
        <ErrorState
          message="Could not load analytics data."
          onRetry={() => refetch()}
        />
      )}

      {data && (
        <>
          <AnalyticsSummary summary={data.summary} />
          <div className="grid gap-6 lg:grid-cols-2">
            <VisitTrendsChart data={data.visitTrends} />
            <DepartmentChart data={data.departmentDistribution} />
          </div>
          <StatusChart data={data.statusBreakdown} />
        </>
      )}
    </div>
  );
}
