import type { LucideIcon } from "lucide-react";

export type Role = "patient" | "provider" | "admin";
export type ApiRole = "PATIENT" | "PROVIDER" | "ADMIN";

export type AuthUser = {
  id: string;
  email: string;
  role: ApiRole;
  status: string;
  profile?: {
    displayName?: string;
    avatarUrl?: string | null;
  } | null;
};

export type NavItem = {
  label: string;
  icon: LucideIcon;
  children?: string[];
};

export type Kpi = {
  label: string;
  value: string;
  tone: "emerald" | "sky" | "violet" | "amber" | "rose";
};

export type TableUser = {
  id: string;
  email: string;
  role: ApiRole;
  status: string;
  createdAt?: string;
  profile?: {
    displayName?: string | null;
  } | null;
};

export type HealthTrend = {
  metric: string;
  _avg?: { value?: number | null };
  _count?: number;
};

export type AnalyticsDashboard = {
  users: number;
  events: number;
  articles: number;
  messages: number;
  engagementRate: number;
  growthRate: number;
};
