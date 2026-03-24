export const QUERY_KEYS = {
  dashboard: ["dashboard"] as const,
  analytics: ["analytics"] as const,
  patients: ["patients"] as const,
  patientDetails: (id: string) => ["patients", id] as const,
  notifications: ["notifications"] as const,
};
