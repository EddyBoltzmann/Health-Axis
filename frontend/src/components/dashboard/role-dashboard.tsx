"use client";

import { Activity, Bell, FileText, HeartPulse, TrendingUp } from "lucide-react";
import { kpisByRole } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/use-app-store";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WellnessChart } from "@/components/charts/wellness-chart";

const chartByRole = {
  patient: "line",
  provider: "area",
  admin: "bar",
} as const;

const toneClasses = {
  emerald: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200",
  sky: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-200",
  violet: "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-200",
  amber: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-200",
  rose: "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-200",
};

export function RoleDashboard() {
  const { role } = useAppStore();
  const title = role === "patient" ? "Personal wellness dashboard" : role === "provider" ? "Provider command center" : "Platform operations";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge className="mb-3 capitalize">{role} workspace</Badge>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 md:text-3xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
            Dashboard-driven workflows for tracking, collaboration, education, notifications, and a role-aware AI assistant.
          </p>
        </div>
        <div className="flex gap-2">
          <Badge>
            <Bell className="mr-1 h-3.5 w-3.5" />
            12 updates
          </Badge>
          <Badge>
            <Activity className="mr-1 h-3.5 w-3.5" />
            Live
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpisByRole[role].map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-zinc-500">{kpi.label}</p>
                <span className={cn("rounded-md px-2 py-1 text-xs font-medium", toneClasses[kpi.tone])}>{kpi.delta}</span>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-semibold tracking-tight">{kpi.value}</p>
                <TrendingUp className="h-5 w-5 text-zinc-400" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Wellness and engagement trends</CardTitle>
            <Badge>{role === "admin" ? "Growth analytics" : "7 day view"}</Badge>
          </CardHeader>
          <CardContent>
            <WellnessChart type={chartByRole[role]} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Activity panel</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              ["Health tracker", "Blood pressure and sleep entries synced", HeartPulse],
              ["CMS", "New article draft ready for review", FileText],
              ["Notifications", "Broadcast scheduled for 16:30", Bell],
            ].map(([label, description, Icon]) => (
              <div key={String(label)} className="flex gap-3 rounded-lg border border-zinc-100 p-3 dark:border-zinc-900">
                <Icon className="mt-0.5 h-4 w-4 text-zinc-500" />
                <div>
                  <p className="text-sm font-medium">{String(label)}</p>
                  <p className="text-xs leading-5 text-zinc-500">{String(description)}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
