"use client";

import { ChevronDown, PanelLeftClose } from "lucide-react";
import { navByRole } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/use-app-store";
import { Button } from "@/components/ui/button";

export function Sidebar() {
  const { role, activeSection, sidebarCollapsed, mobileSidebarOpen, setMobileSidebarOpen, setActiveSection } = useAppStore();
  const nav = navByRole[role];

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-30 bg-zinc-950/40 backdrop-blur-sm lg:hidden",
          mobileSidebarOpen ? "block" : "hidden",
        )}
        onClick={() => setMobileSidebarOpen(false)}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex h-dvh w-72 flex-col border-r border-zinc-200 bg-white transition-transform duration-200 dark:border-zinc-800 dark:bg-zinc-950 lg:sticky lg:translate-x-0",
          sidebarCollapsed && "lg:w-20",
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center gap-3 border-b border-zinc-100 px-4 dark:border-zinc-900">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-950 text-sm font-bold text-white dark:bg-white dark:text-zinc-950">
            HA
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-zinc-950 dark:text-zinc-50">HealthAxis</p>
              <p className="truncate text-xs text-zinc-500">Engagement OS</p>
            </div>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {nav.map((item, index) => {
            const Icon = item.icon;
            const active = activeSection === item.label || item.children?.includes(activeSection);
            return (
              <div key={item.label}>
                <button
                  type="button"
                  onClick={() => setActiveSection(item.label)}
                  className={cn(
                    "flex h-10 w-full items-center gap-3 rounded-lg px-3 text-left text-sm transition",
                    active
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                      : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!sidebarCollapsed && <span className="flex-1 truncate">{item.label}</span>}
                  {!sidebarCollapsed && item.children && <ChevronDown className="h-4 w-4" />}
                </button>
                {!sidebarCollapsed && item.children && (
                  <div className="ml-9 mt-1 space-y-1 border-l border-zinc-200 pl-3 dark:border-zinc-800">
                    {item.children.map((child) => (
                      <button
                        key={child}
                        type="button"
                        onClick={() => setActiveSection(child)}
                        className={cn(
                          "block h-8 truncate text-xs hover:text-zinc-950 dark:hover:text-zinc-50",
                          activeSection === child ? "font-medium text-zinc-950 dark:text-zinc-50" : "text-zinc-500",
                        )}
                      >
                        {child}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="border-t border-zinc-100 p-3 dark:border-zinc-900">
          <Button variant="ghost" className="w-full justify-start" onClick={() => setMobileSidebarOpen(false)}>
            <PanelLeftClose className="h-4 w-4" />
            {!sidebarCollapsed && "Close drawer"}
          </Button>
        </div>
      </aside>
    </>
  );
}
