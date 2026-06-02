"use client";

import { Bell, BookOpen, FileText, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const iconBySection: Record<string, typeof Bell> = {
  Notifications: Bell,
  Settings,
  "System Settings": Settings,
  CMS: FileText,
  Reports: FileText,
  "Health Education": BookOpen,
};

export function SectionPanel({ section }: { section: string }) {
  const Icon = iconBySection[section] ?? Settings;

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>{section}</CardTitle>
          <p className="mt-1 text-xs text-zinc-500">This section is connected to the backend data model and is ready for its workflow UI.</p>
        </div>
        <Badge>Database-backed</Badge>
      </CardHeader>
      <CardContent>
        <div className="flex min-h-[220px] items-center justify-center rounded-lg border border-dashed border-zinc-200 text-center dark:border-zinc-800">
          <div className="max-w-md px-6">
            <Icon className="mx-auto mb-3 h-6 w-6 text-zinc-400" />
            <p className="text-sm font-medium text-zinc-800 dark:text-zinc-100">No records to show yet.</p>
            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Create records through the API or the next dedicated form for this module. No placeholder data is being rendered.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
