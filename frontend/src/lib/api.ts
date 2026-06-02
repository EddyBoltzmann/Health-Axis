import type { AnalyticsDashboard, AuthUser, HealthTrend, TableUser } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

type ApiOptions = RequestInit & {
  authToken?: string | null;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
  }
}

export async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }
  if (options.authToken) {
    headers.set("Authorization", `Bearer ${options.authToken}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });

  if (!response.ok) {
    throw new ApiError(response.statusText || "Request failed", response.status);
  }
  return (await response.json()) as T;
}

export type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
  session?: {
    id: string;
    expiresAt: string;
    idleTimeoutMinutes: number;
  };
};

export const api = {
  login: (email: string, password: string) =>
    apiFetch<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  register: (email: string, password: string, displayName: string, role: string) =>
    apiFetch<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, displayName, role }),
    }),
  logout: (authToken?: string | null) => apiFetch<{ ok: boolean }>("/auth/logout", { method: "POST", authToken }),
  me: (authToken?: string | null) => apiFetch<AuthUser>("/auth/me", { authToken }),
  analytics: (authToken?: string | null) => apiFetch<AnalyticsDashboard>("/analytics/dashboard", { authToken }),
  healthTrends: (authToken?: string | null) => apiFetch<HealthTrend[]>("/health/trends", { authToken }),
  users: (authToken?: string | null) => apiFetch<TableUser[]>("/users", { authToken }),
  conversations: (authToken?: string | null) => apiFetch<Conversation[]>("/messaging/conversations", { authToken }),
  messages: (conversationId: string, authToken?: string | null) =>
    apiFetch<Message[]>(`/messaging/conversations/${conversationId}/messages`, { authToken }),
  sendMessage: (conversationId: string, body: string, authToken?: string | null) =>
    apiFetch<Message>("/messaging/messages", {
      method: "POST",
      authToken,
      body: JSON.stringify({ conversationId, body, type: "TEXT" }),
    }),
  profile: (authToken?: string | null) => apiFetch<Profile>("/profiles/me", { authToken }),
  updateProfile: (data: Partial<Profile>, authToken?: string | null) =>
    apiFetch<Profile>("/profiles/me", {
      method: "PATCH",
      authToken,
      body: JSON.stringify(data),
    }),
  aiChat: (message: string, authToken?: string | null) =>
    apiFetch<{ reply: string }>("/ai/chat", {
      method: "POST",
      authToken,
      body: JSON.stringify({ message }),
    }),
};

export type Profile = {
  id: string;
  displayName: string;
  avatarUrl?: string | null;
  phone?: string | null;
  emergencyContacts?: unknown;
  insuranceInfo?: unknown;
  address?: unknown;
};

export type Conversation = {
  id: string;
  title?: string | null;
  updatedAt?: string;
  members?: Array<{ user?: AuthUser }>;
  messages?: Message[];
};

export type Message = {
  id: string;
  body?: string | null;
  senderId: string;
  createdAt: string;
};
