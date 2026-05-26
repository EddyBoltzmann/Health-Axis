"use client";

import { create } from "zustand";
import type { Role } from "@/types";

type AppState = {
  role: Role;
  sidebarCollapsed: boolean;
  mobileSidebarOpen: boolean;
  setRole: (role: Role) => void;
  toggleSidebar: () => void;
  setMobileSidebarOpen: (open: boolean) => void;
};

export const useAppStore = create<AppState>((set) => ({
  role: "patient",
  sidebarCollapsed: false,
  mobileSidebarOpen: false,
  setRole: (role) => set({ role }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setMobileSidebarOpen: (mobileSidebarOpen) => set({ mobileSidebarOpen }),
}));
