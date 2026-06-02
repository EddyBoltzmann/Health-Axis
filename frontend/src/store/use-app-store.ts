"use client";

import { create } from "zustand";
import type { AuthUser, Role } from "@/types";

type AppState = {
  role: Role;
  user: AuthUser | null;
  accessToken: string | null;
  idleTimeoutMinutes: number;
  activeSection: string;
  sidebarCollapsed: boolean;
  mobileSidebarOpen: boolean;
  setRole: (role: Role) => void;
  setActiveSection: (section: string) => void;
  setSession: (user: AuthUser, accessToken: string, idleTimeoutMinutes?: number) => void;
  clearSession: () => void;
  toggleSidebar: () => void;
  setMobileSidebarOpen: (open: boolean) => void;
};

export const useAppStore = create<AppState>((set) => ({
  role: "patient",
  user: null,
  accessToken: null,
  idleTimeoutMinutes: 15,
  activeSection: "Dashboard",
  sidebarCollapsed: false,
  mobileSidebarOpen: false,
  setRole: (role) => set({ role, activeSection: "Dashboard" }),
  setActiveSection: (activeSection) => set({ activeSection, mobileSidebarOpen: false }),
  setSession: (user, accessToken, idleTimeoutMinutes = 15) => {
    const roleMap = { PATIENT: "patient", PROVIDER: "provider", ADMIN: "admin" } as const;
    set({ user, accessToken, idleTimeoutMinutes, role: roleMap[user.role], activeSection: "Dashboard" });
  },
  clearSession: () => set({ user: null, accessToken: null, idleTimeoutMinutes: 15, role: "patient", activeSection: "Dashboard" }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setMobileSidebarOpen: (mobileSidebarOpen) => set({ mobileSidebarOpen }),
}));
