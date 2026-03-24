import { ROUTES } from "./routes";

export type NavItem = {
  label: string;
  href: string;
  icon: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: ROUTES.DASHBOARD, icon: "LayoutDashboard" },
  { label: "Analytics", href: ROUTES.ANALYTICS, icon: "BarChart3" },
  { label: "Patients", href: ROUTES.PATIENTS, icon: "Users" },
];
