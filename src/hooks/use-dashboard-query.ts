import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/query-keys";
import { dashboardService } from "@/services/dashboard-service";

export function useDashboardQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.dashboard,
    queryFn: dashboardService.getDashboardData,
  });
}
