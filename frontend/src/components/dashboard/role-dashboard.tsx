"use client";

import { useEffect, useMemo, useState } from "react";
import { Activity, BarChart3, HeartPulse, Users } from "lucide-react";
import { api } from "@/lib/api";
import { useAppStore } from "@/store/use-app-store";
import type { AnalyticsDashboard, HealthTrend, Kpi } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WellnessChart } from "@/components/charts/wellness-chart";

export function RoleDashboard() {
  const { role, user, accessToken } = useAppStore();
  const [analytics, setAnalytics] = useState<AnalyticsDashboard | null>(null);
  const [trends, setTrends] = useState<HealthTrend[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setAnalytics(null);
      setTrends([]);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    const request = role === "patient" ? api.healthTrends(accessToken) : api.analytics(accessToken);

    request
      .then((data) => {
        if (cancelled) return;
        if (role === "patient") {
          setTrends(data as HealthTrend[]);
          setAnalytics(null);
        } else {
          setAnalytics(data as AnalyticsDashboard);
          setTrends([]);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Dashboard request failed");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [accessToken, role, user]);

  const title = role === "patient" ? "Personal wellness dashboard" : role === "provider" ? "Provider command center" : "Platform operations";
  const kpis = useMemo<Kpi[]>(() => {
    if (!user) return [];
    if (role === "patient") {
      return [
        { label: "Tracked metrics", value: String(trends.length), tone: "sky" },
        { label: "Total logs", value: String(trends.reduce((sum, item) => sum + Number(item._count ?? 0), 0)), tone: "emerald" },
        { label: "Average values", value: String(trends.filter((item) => item._avg?.value != null).length), tone: "violet" },
        { label: "Account status", value: user.status, tone: "amber" },
      ];
    }
    return [
      { label: "Users", value: String(analytics?.users ?? 0), tone: "sky" },
      { label: "Events", value: String(analytics?.events ?? 0), tone: "emerald" },
      { label: "Articles", value: String(analytics?.articles ?? 0), tone: "violet" },
      { label: "Messages", value: String(analytics?.messages ?? 0), tone: "amber" },
    ];
  }, [analytics, role, trends, user]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge className="mb-3 capitalize">{role} workspace</Badge>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 md:text-3xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
            Data is loaded from the API. Empty cards mean the connected database does not have records for that module yet.
          </p>
        </div>
        <div className="flex gap-2">
          <Badge>
            <Activity className="mr-1 h-3.5 w-3.5" />
            {loading ? "Loading" : user ? "Connected" : "Signed out"}
          </Badge>
        </div>
      </div>

      {error && <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.length === 0 ? (
          <Card className="sm:col-span-2 xl:col-span-4">
            <CardContent className="text-sm text-zinc-500">Login or register to load dashboard records from Supabase.</CardContent>
          </Card>
        ) : (
          kpis.map((kpi) => (
            <Card key={kpi.label}>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-zinc-500">{kpi.label}</p>
                  <HeartPulse className="h-4 w-4 text-zinc-400" />
                </div>
                <p className="text-3xl font-semibold tracking-tight">{kpi.value}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>{role === "patient" ? "Health trends" : "Analytics summary"}</CardTitle>
            <Badge>{role === "patient" ? "Prisma HealthLog" : "Prisma Analytics"}</Badge>
          </CardHeader>
          <CardContent>
            {role === "patient" ? (
              <WellnessChart data={trends} type="line" />
            ) : (
              <WellnessChart
                data={[
                  { metric: "USERS", _avg: { value: analytics?.users ?? 0 }, _count: analytics?.users ?? 0 },
                  { metric: "EVENTS", _avg: { value: analytics?.events ?? 0 }, _count: analytics?.events ?? 0 },
                  { metric: "ARTICLES", _avg: { value: analytics?.articles ?? 0 }, _count: analytics?.articles ?? 0 },
                  { metric: "MESSAGES", _avg: { value: analytics?.messages ?? 0 }, _count: analytics?.messages ?? 0 },
                ]}
                type="bar"
              />
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Database status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              ["Authentication", user ? "Session token is active" : "No active session", Users],
              ["Health data", `${trends.length} metric groups loaded`, HeartPulse],
              ["Analytics", analytics ? "Analytics query returned records" : "No analytics payload loaded", BarChart3],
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
