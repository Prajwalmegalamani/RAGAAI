import { api } from "@/lib/axios";
import type { DashboardData } from "@/types/dashboard";

export const dashboardService = {
  async getDashboardData(): Promise<DashboardData> {
    const res = await api.get("/dashboard");
    return res.data.data;
  },
};
