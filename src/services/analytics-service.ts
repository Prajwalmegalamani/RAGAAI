import { api } from "@/lib/axios";
import type { AnalyticsData } from "@/types/analytics";

export const analyticsService = {
  async getAnalytics(): Promise<AnalyticsData> {
    const res = await api.get("/analytics");
    return res.data.data;
  },
};
