"use client";

import { useRef, useState } from "react";
import {
  Download,
  FileCheck,
  Loader2,
  RefreshCw,
  Trash2,
  Upload,
} from "lucide-react";
import type { Notify, ResumePdfInfo } from "./types";

const MAX_PDF_BYTES = 5 * 1024 * 1024;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ResumePdfCard({
  pdf,
  notify,
  onChanged,
}: {
  pdf: ResumePdfInfo | null;
  notify: Notify;
  onChanged: (pdf: ResumePdfInfo | null) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const upload = async (file: File) => {
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      notify("error", "Choose a PDF file to save.");
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      notify("error", "Resume PDF must be under 5MB.");
      return;
    }
    if (
      pdf &&
      !window.confirm("Replace the resume PDF saved to your account?")
    ) {
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/resume/pdf", { method: "POST", body: formData });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Couldn't save that PDF.");

      onChanged({
        filename: data.pdf.filename,
        size: data.pdf.size,
        updatedAt: data.pdf.updatedAt,
      });
      notify("success", "Resume PDF saved. It will be attached to every application.");
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Couldn't save that PDF.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const remove = async () => {
    setDeleting(true);
    try {
      const res = await fetch("/api/resume/pdf", { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Couldn't remove the saved PDF.");
      }
      onChanged(null);
      notify("success", "Saved resume PDF removed.");
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Couldn't remove the saved PDF.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section className="well p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-title">
            <FileCheck className="h-4 w-4 text-accent" />
            Resume PDF
          </h2>
          <p className="mt-[var(--space-2xs)] text-sm text-muted">
            Saved to your account and attached to every application email.
          </p>
        </div>
        {pdf && (
          <span className="chip chip--live shrink-0">Saved</span>
        )}
      </div>

      {pdf ? (
        <div className="mt-[var(--space-md)] space-y-[var(--space-sm)]">
          <div className="hairline flex items-center justify-between gap-3 pt-[var(--space-sm)]">
            <div className="flex min-w-0 items-center gap-3">
              <FileCheck className="h-4 w-4 shrink-0 text-accent" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{pdf.filename}</p>
                <p className="num text-sm text-muted">
                  {formatBytes(pdf.size)} · updated{" "}
                  {new Date(pdf.updatedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <a
                href="/api/resume/pdf"
                className="btn btn--quiet btn--sm w-9 px-0"
                aria-label="Download saved resume PDF"
                title="Download"
              >
                <Download className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                aria-busy={uploading}
                className="btn btn--quiet btn--sm w-9 px-0"
                aria-label="Replace saved resume PDF"
                title="Replace"
              >
                {uploading ? (
                  <Loader2 className="keep-motion h-4 w-4 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={remove}
                disabled={deleting}
                aria-busy={deleting}
                className="btn btn--quiet btn--sm w-9 px-0"
                aria-label="Delete saved resume PDF"
                title="Delete"
              >
                {deleting ? (
                  <Loader2 className="keep-motion h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            const file = event.dataTransfer.files?.[0];
            if (file) upload(file);
          }}
          className={`mt-[var(--space-md)] flex cursor-pointer flex-col items-center justify-center gap-2 rounded-card border border-dashed border-rule p-6 text-center transition-colors duration-[var(--dur-short)] ${
            isDragging ? "bg-paper-3" : "hover:bg-paper-3"
          }`}
        >
          {uploading ? (
            <Loader2 className="keep-motion h-5 w-5 animate-spin text-ink-2" />
          ) : (
            <Upload className="h-5 w-5 text-ink-2" />
          )}
          <span className="text-sm font-semibold text-ink">
            {uploading ? "Saving…" : "Save your resume PDF"}
          </span>
          <span className="text-sm text-muted">PDF up to 5&nbsp;MB. Attached automatically when you send.</span>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) upload(file);
        }}
        className="hidden"
      />
    </section>
  );
}
