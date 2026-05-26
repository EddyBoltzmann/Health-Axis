"use client";

import { motion } from "framer-motion";
import { Toaster } from "sonner";
import { AiAssistant } from "@/components/ai/ai-assistant";
import { RoleDashboard } from "@/components/dashboard/role-dashboard";
import { ProfileForm } from "@/components/forms/profile-form";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { MessageCenter } from "@/components/messaging/message-center";
import { UsersTable } from "@/components/tables/users-table";
import { useAppStore } from "@/store/use-app-store";

export function AppShell() {
  const { sidebarCollapsed } = useAppStore();

  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-950 dark:bg-black dark:text-zinc-50">
      <div className="flex min-h-dvh">
        <Sidebar />
        <div className={sidebarCollapsed ? "min-w-0 flex-1 lg:max-w-[calc(100%-5rem)]" : "min-w-0 flex-1"}>
          <Topbar />
          <motion.main
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 p-4 sm:p-6"
          >
            <RoleDashboard />
            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
              <MessageCenter />
              <AiAssistant />
            </div>
            <div className="grid gap-6 xl:grid-cols-[1fr_1.1fr]">
              <ProfileForm />
              <UsersTable />
            </div>
          </motion.main>
        </div>
      </div>
      <Toaster richColors closeButton position="top-right" />
    </div>
  );
}
