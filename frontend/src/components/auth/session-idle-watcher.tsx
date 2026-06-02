"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useAppStore } from "@/store/use-app-store";

const ACTIVITY_EVENTS = ["mousedown", "mousemove", "keydown", "scroll", "touchstart", "click"] as const;

export function SessionIdleWatcher() {
  const { user, accessToken, idleTimeoutMinutes, clearSession } = useAppStore();

  useEffect(() => {
    if (!user || !accessToken) return;

    let timeout: number | undefined;
    const idleMs = idleTimeoutMinutes * 60 * 1000;

    async function logoutDueToIdle() {
      try {
        await api.logout(accessToken);
      } catch {
        // The backend may already have closed the session. The client still clears state.
      }
      clearSession();
      toast.info("You were logged out after 15 minutes of inactivity.");
    }

    function resetTimer() {
      if (timeout) window.clearTimeout(timeout);
      timeout = window.setTimeout(logoutDueToIdle, idleMs);
    }

    resetTimer();
    ACTIVITY_EVENTS.forEach((eventName) => window.addEventListener(eventName, resetTimer, { passive: true }));

    return () => {
      if (timeout) window.clearTimeout(timeout);
      ACTIVITY_EVENTS.forEach((eventName) => window.removeEventListener(eventName, resetTimer));
    };
  }, [accessToken, clearSession, idleTimeoutMinutes, user]);

  return null;
}
