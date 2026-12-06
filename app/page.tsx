"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Landing } from "@/components/landing";
import { LogoMark } from "@/components/brand";
import { Workspace } from "@/components/workspace";
import type { SessionUser } from "@/components/types";

export default function Home() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loadingSession, setLoadingSession] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch("/api/auth/session");
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;

        const params = new URLSearchParams(window.location.search);
        const error = params.get("auth_error");
        if (error) {
          setAuthError(error);
          window.history.replaceState({}, document.title, window.location.pathname);
        }

        if (data.user) {
          setUser(data.user as SessionUser);
        } else if (!res.ok && !error) {
          setAuthError("server_error");
        }
      } catch {
        if (!cancelled) setAuthError("server_error");
      } finally {
        if (!cancelled) setLoadingSession(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loadingSession) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-6">
        <div className="flex flex-col items-center gap-4">
          <LogoMark className="h-12 w-12" />
          <p className="flex items-center gap-2 text-sm text-muted">
            <Loader2 className="keep-motion h-3.5 w-3.5 animate-spin" />
            Loading your workspace…
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Landing
        authError={authError}
        onLogin={() => {
          window.location.href = "/api/auth/login";
        }}
      />
    );
  }

  return (
    <Workspace
      user={user}
      onUserChange={setUser}
      onLoggedOut={() => {
        setUser(null);
        setAuthError(null);
      }}
    />
  );
}
