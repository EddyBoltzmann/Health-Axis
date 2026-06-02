import {
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  FileText,
  HeartPulse,
  LayoutDashboard,
  MessageSquare,
  Settings,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import type { NavItem, Role } from "@/types";

export const navByRole: Record<Role, NavItem[]> = {
  patient: [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Profile", icon: Users },
    { label: "Messages", icon: MessageSquare },
    { label: "Health Tracker", icon: HeartPulse, children: ["Blood pressure", "Sleep", "Weight"] },
    { label: "AI Assistant", icon: Bot },
    { label: "Health Education", icon: BookOpen },
    { label: "Notifications", icon: Bell },
    { label: "Settings", icon: Settings },
  ],
  provider: [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Patients", icon: Stethoscope, children: ["High risk", "Timelines", "Care flags"] },
    { label: "Collaborations", icon: MessageSquare },
    { label: "AI Assistant", icon: Bot },
    { label: "Analytics", icon: BarChart3 },
    { label: "Notifications", icon: Bell },
    { label: "Settings", icon: Settings },
  ],
  admin: [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Users", icon: Users },
    { label: "CMS", icon: FileText, children: ["Articles", "FAQs", "Announcements"] },
    { label: "Analytics", icon: BarChart3 },
    { label: "Notifications", icon: Bell },
    { label: "System Settings", icon: Settings },
    { label: "Reports", icon: ShieldCheck },
  ],
};
