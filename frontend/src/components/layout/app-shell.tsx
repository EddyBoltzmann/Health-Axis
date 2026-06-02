"use client";

import { motion } from "framer-motion";
import { Toaster } from "sonner";
import { AuthPanel } from "@/components/auth/auth-panel";
import { SessionIdleWatcher } from "@/components/auth/session-idle-watcher";
import { AiAssistant } from "@/components/ai/ai-assistant";
import { RoleDashboard } from "@/components/dashboard/role-dashboard";
import { ProfileForm } from "@/components/forms/profile-form";
import { Sidebar } from "@/components/layout/sidebar";
import { SectionPanel } from "@/components/layout/section-panel";
import { Topbar } from "@/components/layout/topbar";
import { MessageCenter } from "@/components/messaging/message-center";
import { UsersTable } from "@/components/tables/users-table";
import { useAppStore } from "@/store/use-app-store";

export function AppShell() {
  const { activeSection, sidebarCollapsed } = useAppStore();

  const section = (() => {
    switch (activeSection) {
      case "Dashboard":
      case "Analytics":
        return <RoleDashboard />;
      case "Profile":
        return <ProfileForm />;
      case "Messages":
      case "Collaborations":
        return <MessageCenter />;
      case "AI Assistant":
        return <AiAssistant />;
      case "Users":
      case "Patients":
        return <UsersTable />;
      case "Health Tracker":
      case "Blood pressure":
      case "Sleep":
      case "Weight":
        return <RoleDashboard />;
      default:
        return <SectionPanel section={activeSection} />;
    }
  })();

  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-950 dark:bg-black dark:text-zinc-50">
      <div className="flex min-h-dvh">
        <SessionIdleWatcher />
        <Sidebar />
        <div className={sidebarCollapsed ? "min-w-0 flex-1 lg:max-w-[calc(100%-5rem)]" : "min-w-0 flex-1"}>
          <Topbar />
          <motion.main
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 p-4 sm:p-6"
          >
            <AuthPanel />
            {section}
          </motion.main>
        </div>
      </div>
      <Toaster richColors closeButton position="top-right" />
    </div>
  );
}
