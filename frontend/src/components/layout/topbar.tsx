"use client";

import { Bell, Command, Menu, Moon, Search, Sun, UserCircle } from "lucide-react";
import { useTheme } from "next-themes";
import { navByRole } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/use-app-store";
import type { Role } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const roles: Role[] = ["patient", "provider", "admin"];

export function Topbar() {
  const { role, user, activeSection, setRole, toggleSidebar, setMobileSidebarOpen } = useAppStore();
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-20 flex min-h-16 items-center gap-3 border-b border-zinc-200 bg-white/85 px-4 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/85">
      <Button className="hidden lg:inline-flex" variant="ghost" size="icon" onClick={toggleSidebar} aria-label="Toggle sidebar">
        <Menu className="h-4 w-4" />
      </Button>
      <Button className="lg:hidden" variant="ghost" size="icon" onClick={() => setMobileSidebarOpen(true)} aria-label="Open sidebar">
        <Menu className="h-4 w-4" />
      </Button>

      <div className="hidden min-w-0 text-sm text-zinc-500 md:block">
        Home <span className="mx-2 text-zinc-300">/</span>
        <span className="font-medium capitalize text-zinc-950 dark:text-zinc-50">{role}</span>
        <span className="mx-2 text-zinc-300">/</span>
        {activeSection}
      </div>

      <div className="relative ml-auto hidden w-full max-w-md md:block">
        <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-zinc-400" />
        <Input className="pl-9 pr-10" placeholder="Search patients, articles, messages..." />
        <Command className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-zinc-400" />
      </div>

      <div className="flex rounded-lg border border-zinc-200 p-1 dark:border-zinc-800">
        {roles.map((item) => (
          <button
            key={item}
            onClick={() => setRole(item)}
            className={cn(
              "rounded-md px-2.5 py-1.5 text-xs font-medium capitalize transition",
              role === item ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
        <Sun className="h-4 w-4 dark:hidden" />
        <Moon className="hidden h-4 w-4 dark:block" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Notifications">
        <Bell className="h-4 w-4" />
      </Button>
      <Button variant="secondary" className="hidden sm:inline-flex">
        <UserCircle className="h-4 w-4" />
        {user?.profile?.displayName ?? user?.email ?? "Not signed in"}
      </Button>
    </header>
  );
}
