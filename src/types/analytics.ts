export type VisitTrend = {
  month: string;
  visits: number;
  admissions: number;
};

export type DepartmentDistribution = {
  department: string;
  count: number;
  fill: string;
};

export type StatusBreakdown = {
  status: string;
  count: number;
  fill: string;
};

export type AnalyticsData = {
  visitTrends: VisitTrend[];
  departmentDistribution: DepartmentDistribution[];
  statusBreakdown: StatusBreakdown[];
  summary: {
    totalPatients: number;
    avgStayDays: number;
    satisfactionRate: number;
    readmissionRate: number;
  };
};
