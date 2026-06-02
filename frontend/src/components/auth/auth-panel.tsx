"use client";

import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { api } from "@/lib/api";
import { useAppStore } from "@/store/use-app-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  displayName: z.string().min(2).optional(),
});

export function AuthPanel() {
  const { user, accessToken, setSession, clearSession } = useAppStore();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [role, setRole] = useState("PATIENT");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = authSchema.safeParse({ email, password, displayName: mode === "register" ? displayName : undefined });
    if (!parsed.success) {
      toast.error("Enter a valid email and a password with at least 8 characters.");
      return;
    }
    setLoading(true);
    try {
      const result =
        mode === "login"
          ? await api.login(email, password)
          : await api.register(email, password, displayName, role);
      setSession(result.user, result.accessToken, result.session?.idleTimeoutMinutes);
      toast.success("Signed in");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    try {
      await api.logout(accessToken);
    } finally {
      clearSession();
    }
  }

  if (user) {
    return (
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Session</CardTitle>
            <p className="mt-1 text-xs text-zinc-500">{user.email} · auto logout after inactivity</p>
          </div>
          <Button variant="secondary" onClick={logout}>Logout</Button>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{mode === "login" ? "Login" : "Create account"}</CardTitle>
        <p className="mt-1 text-xs text-zinc-500">Connect to the backend and store records in Supabase.</p>
      </CardHeader>
      <CardContent>
        <form className="grid gap-3 md:grid-cols-[1fr_1fr_auto]" onSubmit={submit}>
          {mode === "register" && (
            <Input value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="Display name" />
          )}
          <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" />
          <Input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" type="password" />
          {mode === "register" && (
            <select
              className="h-10 rounded-lg border border-zinc-200 bg-white px-3 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              value={role}
              onChange={(event) => setRole(event.target.value)}
            >
              <option value="PATIENT">Patient</option>
              <option value="PROVIDER">Provider</option>
              <option value="ADMIN">Admin</option>
            </select>
          )}
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? "Working..." : mode === "login" ? "Login" : "Register"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => setMode((current) => (current === "login" ? "register" : "login"))}
          >
            {mode === "login" ? "Need an account?" : "Have an account?"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
