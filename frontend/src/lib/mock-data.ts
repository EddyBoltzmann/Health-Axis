import {
  Activity,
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
import type { Kpi, NavItem, Role, TableUser } from "@/types";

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

export const kpisByRole: Record<Role, Kpi[]> = {
  patient: [
    { label: "Health score", value: "86", delta: "+4.2%", tone: "emerald" },
    { label: "Avg. sleep", value: "7.2h", delta: "+38m", tone: "sky" },
    { label: "Resting HR", value: "68 bpm", delta: "-3 bpm", tone: "violet" },
    { label: "Reminders", value: "5", delta: "2 due", tone: "amber" },
  ],
  provider: [
    { label: "Active patients", value: "284", delta: "+18", tone: "sky" },
    { label: "Care flags", value: "12", delta: "-5", tone: "rose" },
    { label: "Collab threads", value: "46", delta: "+9", tone: "violet" },
    { label: "Response SLA", value: "94%", delta: "+3%", tone: "emerald" },
  ],
  admin: [
    { label: "Users", value: "18.4k", delta: "+11.8%", tone: "sky" },
    { label: "Engagement", value: "72%", delta: "+6%", tone: "emerald" },
    { label: "Content views", value: "94k", delta: "+22%", tone: "violet" },
    { label: "Open reports", value: "8", delta: "-4", tone: "amber" },
  ],
};

export const trendData = [
  { day: "Mon", bp: 118, glucose: 92, sleep: 6.8, weight: 174, engagement: 58 },
  { day: "Tue", bp: 121, glucose: 96, sleep: 7.1, weight: 173, engagement: 64 },
  { day: "Wed", bp: 116, glucose: 91, sleep: 7.4, weight: 173, engagement: 69 },
  { day: "Thu", bp: 119, glucose: 94, sleep: 6.6, weight: 172, engagement: 67 },
  { day: "Fri", bp: 114, glucose: 89, sleep: 7.8, weight: 172, engagement: 74 },
  { day: "Sat", bp: 117, glucose: 90, sleep: 8.1, weight: 171, engagement: 79 },
  { day: "Sun", bp: 115, glucose: 88, sleep: 7.7, weight: 171, engagement: 82 },
];

export const users: TableUser[] = [
  { id: "U-1024", name: "Maya Chen", role: "Patient", status: "Active", risk: "Low", lastSeen: "2m ago" },
  { id: "U-1041", name: "Daniel Brooks", role: "Patient", status: "Active", risk: "High", lastSeen: "11m ago" },
  { id: "U-1118", name: "Dr. Sofia Patel", role: "Provider", status: "Pending", risk: "Low", lastSeen: "1h ago" },
  { id: "U-1199", name: "Noah Williams", role: "Admin", status: "Active", risk: "Low", lastSeen: "Today" },
  { id: "U-1220", name: "Avery Morgan", role: "Patient", status: "Suspended", risk: "Medium", lastSeen: "Yesterday" },
];

export const messages = [
  { from: "Care Team", text: "Your weekly wellness check-in is ready.", time: "09:18", mine: false },
  { from: "You", text: "Can you review my sleep trend and reminders?", time: "09:19", mine: true },
  { from: "Care Team", text: "Dr. Patel is online and will respond shortly.", time: "09:20", mine: false },
];
