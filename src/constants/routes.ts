export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  ANALYTICS: "/analytics",
  PATIENTS: "/patients",
  PATIENT_DETAILS: (id: string) => `/patients/${id}`,
} as const;
