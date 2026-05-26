import type { LucideIcon } from "lucide-react";

export type Role = "patient" | "provider" | "admin";

export type NavItem = {
  label: string;
  icon: LucideIcon;
  children?: string[];
};

export type Kpi = {
  label: string;
  value: string;
  delta: string;
  tone: "emerald" | "sky" | "violet" | "amber" | "rose";
};

export type TableUser = {
  id: string;
  name: string;
  role: "Patient" | "Provider" | "Admin";
  status: "Active" | "Pending" | "Suspended";
  risk: "Low" | "Medium" | "High";
  lastSeen: string;
};
