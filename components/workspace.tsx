"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  FileText,
  LayoutDashboard,
  Loader2,
  LogOut,
  PenLine,
  Settings as SettingsIcon,
} from "lucide-react";
import { Brand } from "./brand";
import { ThemeToggle } from "./theme-toggle";
import { Toast } from "./toast";
import { ConfirmDialog } from "./confirm-dialog";
import { Compose } from "./compose";
import { Applications } from "./applications";
import { ResumeEditor } from "./resume-editor";
import { Settings } from "./settings";
import type { Notice, Notify, SessionUser } from "./types";

type Tab = "compose" | "applications" | "resume" | "settings";

const NAV: {
  id: Tab;
  label: string;
  shortLabel: string;
  icon: typeof PenLine;
}[] = [
  { id: "compose", label: "Compose", shortLabel: "Compose", icon: PenLine },
  { id: "applications", label: "Applications", shortLabel: "Apps", icon: LayoutDashboard },
  { id: "resume", label: "Resume", shortLabel: "Resume", icon: FileText },
  { id: "settings", label: "Settings", shortLabel: "Settings", icon: SettingsIcon },
];

const TAB_TITLES: Record<Tab, string> = {
  compose: "Compose",
  applications: "Applications",
  resume: "Resume",
  settings: "Settings",
};

export function Workspace({
  user,
  onUserChange,
  onLoggedOut,
}: {
  user: SessionUser;
  onUserChange: (user: SessionUser) => void;
  onLoggedOut: () => void;
}) {
  const [tab, setTab] = useState<Tab>("compose");
  const [notice, setNotice] = useState<Notice | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const [dirtyTabs, setDirtyTabs] = useState<Record<Tab, boolean>>({
    compose: false,
    applications: false,
    resume: false,
    settings: false,
  });
  const [pendingNav, setPendingNav] = useState<Tab | "logout" | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const anyDirty = Object.values(dirtyTabs).some(Boolean);

  const setTabDirty = useCallback((id: Tab, dirty: boolean) => {
    setDirtyTabs((prev) => (prev[id] === dirty ? prev : { ...prev, [id]: dirty }));
  }, []);

  const markComposeDirty = useCallback(
    (dirty: boolean) => setTabDirty("compose", dirty),
    [setTabDirty]
  );
  const markResumeDirty = useCallback(
    (dirty: boolean) => setTabDirty("resume", dirty),
    [setTabDirty]
  );
  const markSettingsDirty = useCallback(
    (dirty: boolean) => setTabDirty("settings", dirty),
    [setTabDirty]
  );

  const notify: Notify = useCallback((type, text) => {
    setNotice({ type, text });
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 5000);
  }, []);

  useEffect(() => {
    return () => {
      if (noticeTimer.current) clearTimeout(noticeTimer.current);
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [tab]);

  useEffect(() => {
    if (!anyDirty) return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [anyDirty]);

  const doLogout = useCallback(async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      onLoggedOut();
    } catch {
      notify("error", "Couldn't sign out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  }, [notify, onLoggedOut]);

  const logout = () => {
    if (anyDirty) {
      setPendingNav("logout");
      return;
    }
    void doLogout();
  };

  const requestTab = useCallback(
    (next: Tab) => {
      if (next === tab) return;
      if (dirtyTabs[tab]) {
        setPendingNav(next);
        return;
      }
      setTab(next);
    },
    [tab, dirtyTabs]
  );

  const confirmDiscard = useCallback(() => {
    if (!pendingNav) return;
    const from = tab;
    const next = pendingNav;
    setDirtyTabs((prev) => ({ ...prev, [from]: false }));
    setPendingNav(null);
    if (next === "logout") {
      void doLogout();
    } else {
      setTab(next);
    }
  }, [pendingNav, tab, doLogout]);

  return (
    <div className="min-h-dvh lg:flex">
      <aside className="fixed inset-y-0 left-0 z-[var(--z-sticky)] hidden w-64 flex-col border-r border-rule bg-paper-2 px-4 py-6 lg:flex">
        <Brand className="px-2" />

        <nav className="mt-8 flex flex-1 flex-col gap-1" aria-label="Main">
          {NAV.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => requestTab(item.id)}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-pill px-3 py-2 text-sm font-semibold transition-colors duration-[var(--dur-short)] ${
                  active
                    ? "bg-accent text-accent-ink"
                    : "text-ink-2 hover:bg-paper-3 hover:text-ink"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
                {item.id === "resume" && !user.hasResume && (
                  <span className="chip chip--quiet ml-auto min-h-6 text-xs">no resume</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="well grained mt-6 p-3">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user.picture}
              alt=""
              className="h-9 w-9 shrink-0 rounded-pill object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
              <p className="truncate text-sm text-muted">{user.email}</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="chip chip--quiet">Gmail connected</span>
            <button
              type="button"
              onClick={logout}
              disabled={loggingOut}
              aria-label="Sign out"
              title="Sign out"
              className="btn btn--quiet btn--sm w-9 px-0"
            >
              {loggingOut ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <LogOut className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-[var(--z-sticky-nav)] h-[var(--banner-height)] border-b border-rule bg-paper">
          <div className="mx-auto flex h-full w-full max-w-[var(--container)] items-center justify-between gap-3 px-[var(--gutter)]">
            <div className="flex min-w-0 items-center gap-3">
              <div className="lg:hidden">
                <Brand compact />
              </div>
              <p className="hidden truncate text-sm font-semibold text-muted lg:block">
                {TAB_TITLES[tab]}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span
                role="status"
                className={`chip hidden sm:inline-flex ${
                  user.hasResume ? "chip--live" : "chip--quiet"
                }`}
              >
                {user.hasResume ? "Resume ready" : "Add resume"}
              </span>
              <ThemeToggle />
              <button
                type="button"
                onClick={() => requestTab("settings")}
                className="rounded-pill transition-opacity duration-[var(--dur-short)] hover:opacity-80"
                aria-label="Open account settings"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={user.picture}
                  alt={user.name}
                  className="h-8 w-8 rounded-pill object-cover"
                />
              </button>
            </div>
          </div>
        </header>

        <main
          id="main"
          className="mx-auto w-full max-w-[var(--container)] flex-1 px-[var(--gutter)] py-[var(--space-xl)] pb-28 lg:pb-[var(--space-xl)]"
        >
          {tab === "compose" && (
            <Compose
              user={user}
              notify={notify}
              onOpenResume={() => requestTab("resume")}
              onOpenSettings={() => requestTab("settings")}
              onDirtyChange={markComposeDirty}
            />
          )}
          {tab === "applications" && <Applications onCompose={() => requestTab("compose")} />}
          {tab === "resume" && (
            <ResumeEditor
              notify={notify}
              onSaved={(hasResume) => onUserChange({ ...user, hasResume })}
              onDirtyChange={markResumeDirty}
              pdf={user.resumePdf}
              onPdfChanged={(resumePdf) => onUserChange({ ...user, resumePdf })}
            />
          )}
          {tab === "settings" && (
            <Settings
              user={user}
              notify={notify}
              onLoggedOut={onLoggedOut}
              onAccountDeleted={onLoggedOut}
              onDirtyChange={markSettingsDirty}
            />
          )}
        </main>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-[var(--z-sticky-nav)] border-t border-rule bg-paper-2 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 lg:hidden"
        aria-label="Main"
      >
        <div className="mx-auto flex max-w-md items-center justify-around">
          {NAV.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => requestTab(item.id)}
                aria-current={active ? "page" : undefined}
                className={`flex flex-1 flex-col items-center gap-1 rounded-pill py-1.5 text-xs font-semibold transition-colors duration-[var(--dur-short)] ${
                  active ? "text-accent" : "text-muted"
                }`}
              >
                <span
                  className={`flex h-8 w-12 items-center justify-center rounded-pill ${
                    active ? "bg-accent text-accent-ink" : ""
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                </span>
                {item.shortLabel}
              </button>
            );
          })}
        </div>
      </nav>

      <Toast notice={notice} />

      <ConfirmDialog
        open={pendingNav !== null}
        title={pendingNav === "logout" ? "Sign out without saving?" : "Leave without saving?"}
        description={
          pendingNav === "logout"
            ? "You have unsaved changes. Signing out now will lose them."
            : "You have unsaved changes on this page. If you leave now, they will be lost."
        }
        confirmLabel={pendingNav === "logout" ? "Sign out" : "Discard changes"}
        cancelLabel={pendingNav === "logout" ? "Stay signed in" : "Keep editing"}
        onConfirm={confirmDiscard}
        onCancel={() => setPendingNav(null)}
      />
    </div>
  );
}
