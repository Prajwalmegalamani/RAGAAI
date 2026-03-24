"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { SectionCard } from "@/components/shared/section-card";
import type { AnalyticsData } from "@/types/analytics";

const COLORS = [
  "#2563eb",
  "#0d9488",
  "#16a34a",
  "#7c3aed",
  "#d97706",
  "#e11d48",
  "#0284c7",
];

export function VisitTrendsChart({
  data,
}: {
  data: AnalyticsData["visitTrends"];
}) {
  return (
    <SectionCard
      title="Patient Visits Trend"
      description="Monthly visits and admissions"
    >
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="month" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid var(--border)",
                backgroundColor: "var(--card)",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="visits"
              stroke="#2563eb"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="admissions"
              stroke="#0d9488"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </SectionCard>
  );
}

export function DepartmentChart({
  data,
}: {
  data: AnalyticsData["departmentDistribution"];
}) {
  return (
    <SectionCard
      title="Department Distribution"
      description="Patients by department"
    >
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis type="number" className="text-xs" />
            <YAxis
              dataKey="department"
              type="category"
              className="text-xs"
              width={100}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid var(--border)",
                backgroundColor: "var(--card)",
              }}
            />
            <Bar dataKey="count" radius={[0, 4, 4, 0]}>
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </SectionCard>
  );
}

export function StatusChart({
  data,
}: {
  data: AnalyticsData["statusBreakdown"];
}) {
  return (
    <SectionCard
      title="Patient Status Breakdown"
      description="Current distribution"
    >
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="status"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label={({ name, value }) => `${name ?? ""}: ${value}`}
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </SectionCard>
  );
}
