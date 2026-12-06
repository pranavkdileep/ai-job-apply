"use client";

import { AlertTriangle, CheckCircle2 } from "lucide-react";
import type { Notice } from "./types";

export function Toast({ notice }: { notice: Notice | null }) {
  if (!notice) return null;

  const success = notice.type === "success";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`toast-enter well fixed right-4 top-20 z-[var(--z-toast)] flex max-w-sm items-start gap-2.5 px-4 py-3 text-sm font-semibold shadow-card sm:right-6 ${
        success ? "text-ink" : "text-error"
      }`}
    >
      {success ? (
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
      ) : (
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
      )}
      <span className="leading-snug">{notice.text}</span>
    </div>
  );
}
