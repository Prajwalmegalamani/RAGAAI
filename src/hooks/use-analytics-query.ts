import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import { analyticsService } from "@/services/analytics-service";

export function useAnalyticsQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.analytics,
    queryFn: analyticsService.getAnalytics,
  });
}
