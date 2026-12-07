"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Landing } from "@/components/landing";
import { LogoMark } from "@/components/brand";
import { Workspace } from "@/components/workspace";
import type { SessionUser } from "@/components/types";

/**
 * Client shell for visitors who already carry a session cookie. It confirms the
 * session and renders the workspace. Visitors without a cookie get the
 * server-rendered landing page instead (see app/page.tsx).
 */
export function HomeApp({ initialError }: { initialError: string | null }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loadingSession, setLoadingSession] = useState(true);
  const [authError, setAuthError] = useState<string | null>(initialError);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch("/api/auth/session");
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;

        if (data.user) {
          setUser(data.user as SessionUser);
        } else if (!res.ok && !initialError) {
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
  }, [initialError]);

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
    return <Landing authError={authError} />;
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
