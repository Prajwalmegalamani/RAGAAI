export type DashboardStat = {
  label: string;
  value: number;
  change: number;
  changeType: "increase" | "decrease";
  icon: string;
};

export type RecentActivity = {
  id: string;
  patient: string;
  action: string;
  time: string;
  type: "admission" | "discharge" | "update" | "alert";
};

export type DashboardData = {
  stats: DashboardStat[];
  recentActivity: RecentActivity[];
};
