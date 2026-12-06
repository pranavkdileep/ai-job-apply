"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  FileText,
  ImageIcon,
  Loader2,
  Mail,
  Send,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import type { Notify, SessionUser } from "./types";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

interface ParsedDraft {
  recipient: string;
  subject: string;
  body: string;
}

function parseDraft(raw: string): ParsedDraft {
  const lines = raw.split("\n");
  const toIndex = lines.findIndex((line) => /^\s*To:/i.test(line));
  const subjectIndex = lines.findIndex((line) => /^\s*Subject:/i.test(line));

  const recipient =
    toIndex !== -1 ? lines[toIndex].replace(/^\s*To:\s*/i, "").trim() : "";

  if (subjectIndex !== -1) {
    const subject = lines[subjectIndex].replace(/^\s*Subject:\s*/i, "").trim();
    return {
      recipient,
      subject,
      body: lines.slice(subjectIndex + 1).join("\n").trim(),
    };
  }

  const bodyLines = toIndex !== -1 ? lines.filter((_, i) => i !== toIndex) : lines;
  return { recipient, subject: "", body: bodyLines.join("\n").trim() };
}

export function Compose({
  user,
  notify,
  onOpenResume,
  onOpenSettings,
  onDirtyChange,
}: {
  user: SessionUser;
  notify: Notify;
  onOpenResume: () => void;
  onOpenSettings: () => void;
  onDirtyChange: (dirty: boolean) => void;
}) {
  const [jobDescription, setJobDescription] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedRaw, setGeneratedRaw] = useState("");
  const [recipient, setRecipient] = useState("");
  const [subject, setSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");

  const [resumePdf, setResumePdf] = useState<File | null>(null);
  const [attachStored, setAttachStored] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const imageInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);

  const applyImageFile = useCallback(
    (file: File, fallbackName?: string) => {
      if (!file.type.startsWith("image/")) {
        notify("error", "Please choose an image file (PNG, JPG, or WEBP).");
        return;
      }
      if (file.size > MAX_IMAGE_BYTES) {
        notify("error", "Image must be under 5MB.");
        return;
      }
      setImageName(file.name || fallbackName || "job-poster.png");
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    },
    [notify]
  );

  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const items = event.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (!item.type.startsWith("image/")) continue;
        const file = item.getAsFile();
        if (!file) break;
        event.preventDefault();
        applyImageFile(file, `clipboard-${Date.now()}.png`);
        break;
      }
    };
    document.addEventListener("paste", handlePaste);
    return () => document.removeEventListener("paste", handlePaste);
  }, [applyImageFile]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    const dirty =
      Boolean(jobDescription.trim()) ||
      Boolean(image) ||
      Boolean(recipient.trim()) ||
      Boolean(subject.trim()) ||
      Boolean(emailBody.trim()) ||
      Boolean(resumePdf);
    onDirtyChange(dirty && !isSending);
  }, [jobDescription, image, recipient, subject, emailBody, resumePdf, isSending, onDirtyChange]);

  const clearImage = () => {
    setImage(null);
    setImageName(null);
    if (imageInputRef.current) imageInputRef.current.value = "";
  };

  const clip = () => {
    const text = `To: ${recipient}\nSubject: ${subject}\n\n${emailBody}`;
    navigator.clipboard
      .writeText(text)
      .then(() => setCopied(true))
      .catch(() => notify("error", "Couldn't copy to clipboard."));
  };

  const generateEmail = async () => {
    if (!jobDescription.trim() && !image) {
      notify("error", "Add a job description or a poster image first.");
      return;
    }

    const savedProvider = localStorage.getItem("ai-job-apply-provider") || "public";
    const savedModel = localStorage.getItem("ai-job-apply-model") || "";
    const savedKey = localStorage.getItem("ai-job-apply-key") || "";
    const savedBaseUrl = localStorage.getItem("ai-job-apply-base-url") || "";

    if (
      (savedProvider !== "public" && savedProvider !== "custom" && !savedKey) ||
      !["public", "openai", "google", "anthropic", "custom"].includes(savedProvider)
    ) {
      notify("error", "Set up an AI provider in Settings first.");
      onOpenSettings();
      return;
    }

    if (!["public", "custom"].includes(savedProvider) && !savedModel) {
      notify("error", "Add a model name in Settings first.");
      onOpenSettings();
      return;
    }

    if (savedProvider === "custom" && (!savedModel || !savedBaseUrl)) {
      notify("error", "Add a base URL and model for your custom provider in Settings.");
      onOpenSettings();
      return;
    }

    setIsGenerating(true);
    setGeneratedRaw("");
    setRecipient("");
    setSubject("");
    setEmailBody("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobDescription,
          image,
          provider: savedProvider,
          model: savedModel,
          apiKey: savedKey || undefined,
          baseURL: savedProvider === "custom" ? savedBaseUrl : undefined,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to start generation.");
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("The server returned an empty response.");

      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        const parsed = parseDraft(accumulated);
        setGeneratedRaw(accumulated);
        if (parsed.recipient) setRecipient(parsed.recipient);
        if (parsed.subject) setSubject(parsed.subject);
        if (parsed.subject || parsed.body) setEmailBody(parsed.body);
      }

      const finalDraft = parseDraft(accumulated);
      setRecipient(finalDraft.recipient);
      setSubject(finalDraft.subject);
      setEmailBody(finalDraft.body);
      notify("success", "Your draft is ready to review.");
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Something went wrong while generating."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const sendEmail = async () => {
    if (!recipient.trim()) {
      notify("error", "Recipient email is required.");
      return;
    }
    if (!subject.trim()) {
      notify("error", "Subject is required.");
      return;
    }
    if (!emailBody.trim()) {
      notify("error", "Email body is required.");
      return;
    }

    setIsSending(true);
    try {
      const formData = new FormData();
      formData.append("to", recipient.trim());
      formData.append("subject", subject.trim());
      formData.append("body", emailBody);
      if (resumePdf) {
        formData.append("resumePdf", resumePdf);
      } else {
        formData.append("attachStoredResume", attachStored ? "true" : "false");
      }

      const res = await fetch("/api/send-email", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        notify("success", "Application sent from your Gmail.");
        setRecipient("");
        setSubject("");
        setEmailBody("");
        setGeneratedRaw("");
        setResumePdf(null);
        setAttachStored(true);
        if (pdfInputRef.current) pdfInputRef.current.value = "";
      } else {
        notify("error", data.error || "Failed to send the email.");
      }
    } catch {
      notify("error", "Connection error while sending the email.");
    } finally {
      setIsSending(false);
    }
  };

  const hasDraft = Boolean(generatedRaw) || isGenerating;

  return (
    <div className="space-y-[var(--space-lg)]">
      <header>
        <h1 className="text-3xl sm:text-4xl">New application</h1>
        <p className="lead mt-[var(--space-sm)] text-muted">
          Add the job post, generate a tailored draft, then review and send.
        </p>
      </header>

      <div className="grid grid-cols-1 items-start gap-[var(--gap-columns)] lg:grid-cols-5">
        <section className="space-y-[var(--space-lg)] lg:col-span-2">
          <div>
            <h2 className="text-title">Job details</h2>
            <p className="mt-[var(--space-2xs)] text-sm text-muted">
              Paste the description, upload the poster, or both.
            </p>
          </div>

          <div className="space-y-[var(--space-md)]">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="job-description" className="label mb-0">
                  Job description
                </label>
                <span className="num text-sm text-muted">
                  {jobDescription.length.toLocaleString("en-US")} / 10,000
                </span>
              </div>
              <textarea
                id="job-description"
                value={jobDescription}
                onChange={(event) => setJobDescription(event.target.value)}
                maxLength={10000}
                spellCheck={false}
                placeholder="Paste the role, company, responsibilities, and requirements…"
                className="field mt-[var(--space-2xs)] h-44 resize-none"
              />
            </div>

            <div>
              <span className="label">Job poster image</span>
              {image ? (
                <div className="well flex items-center justify-between gap-3 p-3">
                  <div className="flex min-w-0 items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt="Job poster preview"
                      className="h-14 w-14 shrink-0 rounded-card object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">{imageName}</p>
                      <p className="text-sm text-accent">Ready to analyze</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearImage}
                    aria-label="Remove image"
                    className="btn btn--quiet btn--sm w-9 px-0"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => imageInputRef.current?.click()}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      imageInputRef.current?.click();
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
                    if (file) applyImageFile(file);
                  }}
                  className={`well grained flex cursor-pointer flex-col items-center justify-center gap-2 p-6 text-center transition-colors duration-[var(--dur-short)] ${
                    isDragging ? "bg-paper-3" : "hover:bg-paper-3"
                  }`}
                >
                  {isDragging ? (
                    <ImageIcon className="h-5 w-5 text-ink-2" />
                  ) : (
                    <Upload className="h-5 w-5 text-ink-2" />
                  )}
                  <span className="text-sm font-semibold text-ink">
                    Drop an image or click to upload
                  </span>
                  <span className="text-sm text-muted">
                    PNG, JPG or WEBP, up to 5&nbsp;MB. Paste with Ctrl or ⌘&nbsp;V.
                  </span>
                </div>
              )}
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) applyImageFile(file);
                }}
                className="hidden"
              />
            </div>

            <button
              type="button"
              onClick={generateEmail}
              disabled={isGenerating || (!jobDescription.trim() && !image)}
              aria-busy={isGenerating}
              className="btn btn--quiet w-full whitespace-nowrap"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Writing your draft…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate application email
                </>
              )}
            </button>

            {!user.hasResume && (
              <button
                type="button"
                onClick={onOpenResume}
                className="well block w-full p-3 text-left text-sm text-ink-2 transition-colors duration-[var(--dur-short)] hover:bg-paper-3"
              >
                <AlertTriangle className="mr-2 inline h-4 w-4 text-error" />
                <span className="font-semibold">Add a resume for better drafts.</span> Right now
                the AI has no experience to draw from.
                <span className="mt-1 flex items-center gap-1 font-semibold text-accent underline">
                  Open resume <ArrowRight className="h-3 w-3" />
                </span>
              </button>
            )}
          </div>
        </section>

        <section className="lg:col-span-3">
          {!hasDraft ? (
            <div className="well grained flex min-h-[28rem] flex-col items-center justify-center p-8 text-center">
              <Mail className="h-6 w-6 text-muted" />
              <h2 className="mt-[var(--space-md)] text-title">Your draft appears here</h2>
              <p className="mt-[var(--space-2xs)] max-w-sm text-sm text-muted">
                We stream the email as it&apos;s written, so you can review and edit it before
                anything is sent.
              </p>
              <ul className="mt-[var(--space-lg)] w-full max-w-sm space-y-[var(--space-xs)] text-left">
                {[
                  "Reads the job post and your resume",
                  "Drafts a subject and body",
                  "You approve before it sends",
                ].map((item) => (
                  <li
                    key={item}
                    className="hairline flex items-center gap-2.5 pt-[var(--space-xs)] text-sm text-ink-2"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="space-y-[var(--space-lg)]">
              <div className="hairline flex flex-wrap items-center justify-between gap-3 pt-[var(--space-md)]">
                <div>
                  <h2 className="text-title">Review &amp; send</h2>
                  <p className="mt-[var(--space-2xs)] text-sm text-muted">
                    Edit anything, then send from {user.email}.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {isGenerating && (
                    <span role="status" className="chip chip--live">
                      Streaming
                    </span>
                  )}
                  <button type="button" onClick={clip} className="btn btn--quiet btn--sm">
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-accent" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-[var(--space-md)]">
                <div>
                  <label htmlFor="recipient" className="label">
                    To
                  </label>
                  <input
                    id="recipient"
                    type="email"
                    placeholder="hiring-manager@company.com"
                    value={recipient}
                    onChange={(event) => setRecipient(event.target.value)}
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="label">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="Application for Frontend Engineer"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    className="field"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label htmlFor="email-body" className="label mb-0">
                    Email body
                  </label>
                  <span className="num text-sm text-muted">
                    {emailBody.length.toLocaleString("en-US")} characters
                  </span>
                </div>
                <textarea
                  id="email-body"
                  value={emailBody}
                  onChange={(event) => setEmailBody(event.target.value)}
                  placeholder="Your tailored email will stream in here…"
                  className={`field mt-[var(--space-2xs)] h-80 ${
                    isGenerating ? "streaming-cursor" : ""
                  }`}
                />
              </div>

              <div>
                <span className="label">Resume attachment</span>
                {resumePdf ? (
                  <div className="well flex items-center justify-between gap-3 p-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <FileText className="h-4 w-4 shrink-0 text-muted" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">{resumePdf.name}</p>
                        <p className="text-sm text-muted">One-off attachment for this email</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setResumePdf(null);
                        if (pdfInputRef.current) pdfInputRef.current.value = "";
                      }}
                      aria-label="Remove attachment"
                      className="btn btn--quiet btn--sm w-9 px-0"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : user.resumePdf ? (
                  <div className="well flex items-center justify-between gap-3 p-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <FileText className="h-4 w-4 shrink-0 text-accent" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {user.resumePdf.filename}
                        </p>
                        <p className="text-sm text-muted">
                          {attachStored ? "Saved resume attaches automatically" : "Will not be attached"}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAttachStored((value) => !value)}
                        className="btn btn--quiet btn--sm"
                        aria-pressed={attachStored}
                      >
                        {attachStored ? "Don't attach" : "Attach"}
                      </button>
                      <button
                        type="button"
                        onClick={() => pdfInputRef.current?.click()}
                        className="btn btn--quiet btn--sm w-9 px-0"
                        aria-label="Attach a different PDF for this email"
                        title="Use a different PDF for this email"
                      >
                        <Upload className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => pdfInputRef.current?.click()}
                    className="well flex w-full items-center gap-3 p-3 text-left transition-colors duration-[var(--dur-short)] hover:bg-paper-3"
                  >
                    <Upload className="h-4 w-4 shrink-0 text-muted" />
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold text-ink">Attach resume PDF</span>
                      <span className="text-sm text-muted">
                        Optional, up to 5&nbsp;MB. Save a resume PDF in the Resume tab to attach it
                        automatically.
                      </span>
                    </span>
                  </button>
                )}
                <input
                  ref={pdfInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (!file) return;
                    if (file.type !== "application/pdf") {
                      notify("error", "Please upload a PDF resume.");
                      event.target.value = "";
                      return;
                    }
                    if (file.size > MAX_IMAGE_BYTES) {
                      notify("error", "Resume PDF must be under 5MB.");
                      event.target.value = "";
                      return;
                    }
                    setResumePdf(file);
                  }}
                  className="hidden"
                />
              </div>

              <button
                type="button"
                onClick={sendEmail}
                disabled={isSending || isGenerating || !recipient.trim()}
                aria-busy={isSending}
                className="btn w-full whitespace-nowrap"
              >
                {isSending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending via Gmail…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send application
                  </>
                )}
              </button>
              <p className="text-center text-sm text-muted">
                Sends with the Gmail API from your account. Replies go straight to your inbox.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
