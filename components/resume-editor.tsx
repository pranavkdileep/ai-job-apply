"use client";

import { useEffect, useRef, useState } from "react";
import { Check, FileText, Info, Loader2, Lock, Sparkles, Upload } from "lucide-react";
import { ResumePdfCard } from "./resume-pdf-card";
import type { Notify, ResumePdfInfo } from "./types";

const MAX_PDF_BYTES = 5 * 1024 * 1024;

export function ResumeEditor({
  notify,
  onSaved,
  onDirtyChange,
  pdf,
  onPdfChanged,
}: {
  notify: Notify;
  onSaved: (hasResume: boolean) => void;
  onDirtyChange: (dirty: boolean) => void;
  pdf: ResumePdfInfo | null;
  onPdfChanged: (pdf: ResumePdfInfo | null) => void;
}) {
  const [resumeText, setResumeText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [importMeta, setImportMeta] = useState<{ pages: number; characters: number } | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const savedTextRef = useRef("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/resume");
        const data = await res.json().catch(() => ({}));
        if (!cancelled && res.ok) {
          const text = data.resume || "";
          savedTextRef.current = text;
          setResumeText(text);
        }
      } catch {
        if (!cancelled) notify("error", "Couldn't load your resume.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    onDirtyChange(!loading && resumeText !== savedTextRef.current);
  }, [resumeText, loading, onDirtyChange]);

  const importPdf = async (file: File) => {
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      notify("error", "Choose a PDF file to import.");
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      notify("error", "Resume PDF must be under 5MB.");
      return;
    }
    if (
      resumeText.trim() &&
      !window.confirm(
        "Replace the current resume text with the contents of this PDF?"
      )
    ) {
      return;
    }

    setImporting(true);
    setImportMeta(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/resume/import", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Couldn't extract text from that PDF.");

      setResumeText(data.text || "");
      setImportMeta({ pages: data.pages ?? 0, characters: data.characters ?? 0 });
      notify("success", "PDF imported. Review the text, then save.");

      if (!pdf) {
        try {
          const pdfForm = new FormData();
          pdfForm.append("file", file);
          const pdfRes = await fetch("/api/resume/pdf", { method: "POST", body: pdfForm });
          if (pdfRes.ok) {
            const pdfData = await pdfRes.json().catch(() => ({}));
            if (pdfData.pdf) {
              onPdfChanged({
                filename: pdfData.pdf.filename,
                size: pdfData.pdf.size,
                updatedAt: pdfData.pdf.updatedAt,
              });
            }
          }
        } catch {
          /* text import already succeeded; PDF saving is best-effort */
        }
      }
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Couldn't extract text from that PDF."
      );
    } finally {
      setImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const saveResume = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume: resumeText }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Couldn't save your resume.");
      }
      onSaved(Boolean(resumeText.trim()));
      savedTextRef.current = resumeText;
      notify("success", "Resume saved.");
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Couldn't save your resume.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-[var(--space-lg)]">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl sm:text-4xl">Resume</h1>
          <p className="lead mt-[var(--space-sm)] text-muted">
            This is the experience the AI pulls from when tailoring every email.
          </p>
        </div>
        <span
          role="status"
          className={`chip w-fit ${resumeText.trim() ? "chip--live" : "chip--quiet"}`}
        >
          {resumeText.trim() ? "Resume added" : "Resume missing"}
        </span>
      </header>

      <div className="grid grid-cols-1 items-start gap-[var(--gap-columns)] lg:grid-cols-3">
        <section className="space-y-[var(--space-md)] lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-title">Resume content</h2>
              <p className="mt-[var(--space-2xs)] text-sm text-muted">
                Plain text works best. Keep it up to date.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="num text-sm text-muted">
                {resumeText.length.toLocaleString("en-US")} / 50,000
              </span>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={importing}
                aria-busy={importing}
                className="btn btn--quiet btn--sm"
              >
                {importing ? (
                  <Loader2 className="keep-motion h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Upload className="h-3.5 w-3.5" />
                )}
                Import PDF
              </button>
            </div>
          </div>

          {importMeta && (
            <p className="well flex items-center gap-1.5 p-3 text-sm font-semibold text-accent">
              <Check className="h-3.5 w-3.5 shrink-0" />
              Imported {importMeta.characters.toLocaleString("en-US")} characters from{" "}
              {importMeta.pages} {importMeta.pages === 1 ? "page" : "pages"}. Save to keep it.
            </p>
          )}

          <div>
            <label htmlFor="resume-text" className="visually-hidden">
              Resume text
            </label>
            {loading ? (
              <div className="well flex h-[26rem] items-center justify-center">
                <Loader2 className="keep-motion h-5 w-5 animate-spin text-muted" />
              </div>
            ) : (
              <textarea
                id="resume-text"
                value={resumeText}
                onChange={(event) => setResumeText(event.target.value)}
                maxLength={50000}
                placeholder={`Alex Doe\nFrontend Engineer, alex@example.com, github.com/alex\n\nExperience\nCompany, Role (2022 to present)\nBuilt …\n\nProjects\nProject: what it does, stack, links\n\nEducation\nDegree, College, Year`}
                className="field h-[26rem]"
              />
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">Saved to your account, never shared publicly.</p>
            <button
              type="button"
              onClick={saveResume}
              disabled={saving || loading}
              aria-busy={saving}
              className="btn"
            >
              {saving ? (
                <>
                  <Loader2 className="keep-motion h-4 w-4 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Check className="h-4 w-4" />
                  Save resume
                </>
              )}
            </button>
          </div>
        </section>

        <aside className="space-y-[var(--space-md)]">
          <ResumePdfCard pdf={pdf} notify={notify} onChanged={onPdfChanged} />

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
              if (file) importPdf(file);
            }}
            className={`well grained flex cursor-pointer flex-col items-center justify-center gap-2 p-8 text-center transition-colors duration-[var(--dur-short)] ${
              isDragging ? "bg-paper-3" : "hover:bg-paper-3"
            }`}
          >
            {importing ? (
              <Loader2 className="keep-motion h-5 w-5 animate-spin text-ink-2" />
            ) : (
              <FileText className="h-5 w-5 text-ink-2" />
            )}
            <span className="text-sm font-semibold text-ink">
              {importing ? "Extracting text…" : "Drop your resume PDF"}
            </span>
            <span className="text-sm text-muted">
              Text-based PDFs only, up to 5&nbsp;MB. Scanned images need manual pasting.
            </span>
          </div>

          <div className="well p-5">
            <h2 className="flex items-center gap-2 text-title">
              <Sparkles className="h-4 w-4 text-accent" />
              Make it count
            </h2>
            <ul className="mt-[var(--space-md)] space-y-[var(--space-sm)] text-sm text-muted">
              {[
                "Lead with contact info, GitHub, and portfolio links.",
                "Quantify impact: numbers beat adjectives.",
                "List the projects and education you want mentioned.",
                "Keep it current; every email is tailored from this text.",
              ].map((tip) => (
                <li key={tip} className="hairline flex gap-2 pt-[var(--space-sm)]">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <p className="flex items-start gap-2.5 text-sm text-muted">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-ink-2" />
            Your resume is stored with your account and only used to generate your own
            application emails.
          </p>

          <p className="flex items-start gap-2.5 text-sm text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-ink-2" />
            PDF import extracts selectable text. If the result looks empty, the PDF is likely a
            scan, so paste the text manually instead.
          </p>
        </aside>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) importPdf(file);
        }}
        className="hidden"
      />
    </div>
  );
}
