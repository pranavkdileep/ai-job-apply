"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LogOut,
  Server,
  ShieldAlert,
  Sparkles,
  Trash2,
  UserRound,
} from "lucide-react";
import type { Notify, SessionUser } from "./types";

type LLMProvider = "public" | "openai" | "google" | "anthropic" | "custom";

const PROVIDERS: {
  id: LLMProvider;
  label: string;
  hint: string;
  description: string;
}[] = [
  {
    id: "public",
    label: "Public",
    hint: "No key needed",
    description: "Uses the app's shared AI endpoint.",
  },
  {
    id: "openai",
    label: "OpenAI",
    hint: "GPT models",
    description: "Bring your own OpenAI key.",
  },
  {
    id: "google",
    label: "Google",
    hint: "Gemini models",
    description: "Bring your own Gemini key.",
  },
  {
    id: "anthropic",
    label: "Anthropic",
    hint: "Claude models",
    description: "Bring your own Claude key.",
  },
  {
    id: "custom",
    label: "Custom",
    hint: "OpenAI-compatible",
    description: "Any compatible endpoint via base URL.",
  },
];

const MODEL_HINTS: Record<Exclude<LLMProvider, "public">, string> = {
  openai: "gpt-4o, gpt-4o-mini, gpt-4.1",
  google: "gemini-2.0-flash, gemini-1.5-pro",
  anthropic: "claude-3-5-sonnet-20240620, claude-3-haiku-20240307",
  custom: "llama-3.3-70b, mistral-large, qwen2.5-72b",
};

const DEFAULT_MODELS: Record<Exclude<LLMProvider, "public">, string> = {
  openai: "gpt-4o",
  google: "gemini-1.5-flash",
  anthropic: "claude-3-5-sonnet-20240620",
  custom: "",
};

function readSavedProvider(): LLMProvider {
  if (typeof window === "undefined") return "public";
  const saved = localStorage.getItem("ai-job-apply-provider") as LLMProvider | null;
  return saved && PROVIDERS.some((item) => item.id === saved) ? saved : "public";
}

function readSaved(key: string): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(key) ?? "";
}

export function Settings({
  user,
  notify,
  onLoggedOut,
  onAccountDeleted,
  onDirtyChange,
}: {
  user: SessionUser;
  notify: Notify;
  onLoggedOut: () => void;
  onAccountDeleted: () => void;
  onDirtyChange: (dirty: boolean) => void;
}) {
  const [provider, setProvider] = useState<LLMProvider>(readSavedProvider);
  const [model, setModel] = useState(() => readSaved("ai-job-apply-model"));
  const [baseUrl, setBaseUrl] = useState(() => readSaved("ai-job-apply-base-url"));
  const [apiKey, setApiKey] = useState(() => readSaved("ai-job-apply-key"));
  const [showKey, setShowKey] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const savedRef = useRef({
    provider: readSavedProvider(),
    model: readSaved("ai-job-apply-model"),
    baseUrl: readSaved("ai-job-apply-base-url"),
    apiKey: readSaved("ai-job-apply-key"),
  });

  useEffect(() => {
    const saved = savedRef.current;
    onDirtyChange(
      provider !== saved.provider ||
        model !== saved.model ||
        baseUrl !== saved.baseUrl ||
        apiKey !== saved.apiKey
    );
  }, [provider, model, baseUrl, apiKey, onDirtyChange]);

  const chooseProvider = (next: LLMProvider) => {
    setProvider(next);
    if (next !== "public") setModel(DEFAULT_MODELS[next]);
  };

  const saveConfig = (event: React.FormEvent) => {
    event.preventDefault();
    if (provider !== "public" && !model.trim()) {
      notify("error", "Add a model name first.");
      return;
    }
    if (provider === "custom") {
      if (!baseUrl.trim()) {
        notify("error", "Add the base URL for your custom endpoint.");
        return;
      }
      try {
        new URL(baseUrl.trim());
      } catch {
        notify("error", "Enter a valid base URL (for example https://api.example.com/v1).");
        return;
      }
    }
    if (provider !== "public" && provider !== "custom" && !apiKey.trim()) {
      notify("error", "Add an API key for this provider.");
      return;
    }
    localStorage.setItem("ai-job-apply-provider", provider);
    localStorage.setItem("ai-job-apply-model", model);
    localStorage.setItem("ai-job-apply-base-url", provider === "custom" ? baseUrl.trim() : "");
    localStorage.setItem("ai-job-apply-key", apiKey);
    savedRef.current = {
      provider,
      model,
      baseUrl: provider === "custom" ? baseUrl.trim() : "",
      apiKey,
    };
    onDirtyChange(false);
    notify("success", "AI settings saved in this browser.");
  };

  const logout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      onLoggedOut();
    } catch {
      notify("error", "Couldn't sign out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  const deleteAccount = async () => {
    setDeleting(true);
    try {
      const res = await fetch("/api/account", { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Couldn't delete your account.");
      }
      onAccountDeleted();
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Couldn't delete your account."
      );
    } finally {
      setDeleting(false);
    }
  };

  const providerMeta = PROVIDERS.find((item) => item.id === provider)!;

  return (
    <div className="space-y-[var(--space-lg)]">
      <header>
        <h1 className="text-3xl sm:text-4xl">Settings</h1>
        <p className="lead mt-[var(--space-sm)] text-muted">
          Choose the AI that writes your drafts and manage your account.
        </p>
      </header>

      <div className="grid grid-cols-1 items-start gap-[var(--gap-columns)] lg:grid-cols-3">
        <form onSubmit={saveConfig} className="space-y-[var(--space-md)] lg:col-span-2">
          <div>
            <h2 className="flex items-center gap-2 text-title">
              <Sparkles className="h-4 w-4 text-accent" />
              AI provider
            </h2>
            <p className="mt-[var(--space-2xs)] text-sm text-muted">
              The public option needs no setup. Custom keys stay in this browser only.
            </p>
          </div>

          <div className="grid gap-[var(--space-xs)] sm:grid-cols-2 xl:grid-cols-3">
            {PROVIDERS.map((item) => {
              const active = provider === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => chooseProvider(item.id)}
                  aria-pressed={active}
                  className={`well p-3 text-left transition-colors duration-[var(--dur-short)] ${
                    active
                      ? "bg-accent text-accent-ink"
                      : "hover:bg-paper-3"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{item.label}</span>
                    {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                  </div>
                  <p className={`mt-1 text-sm ${active ? "" : "text-muted"}`}>{item.hint}</p>
                  <p className={`mt-1 text-sm ${active ? "" : "text-muted"}`}>
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          {provider === "public" ? (
            <p className="well flex items-start gap-2.5 p-3 text-sm text-muted">
              <Server className="mt-0.5 h-4 w-4 shrink-0 text-ink-2" />
              {providerMeta.description} Generation is rate-limited per account to keep the
              shared endpoint healthy.
            </p>
          ) : (
            <div className="space-y-[var(--space-md)]">
              {provider === "custom" && (
                <div>
                  <label htmlFor="base-url" className="label">
                    Base URL
                  </label>
                  <input
                    id="base-url"
                    type="url"
                    value={baseUrl}
                    onChange={(event) => setBaseUrl(event.target.value)}
                    placeholder="https://api.example.com/v1"
                    autoComplete="off"
                    spellCheck={false}
                    className="field"
                  />
                  <p className="help">
                    The OpenAI-compatible endpoint root, usually ending in /v1.
                  </p>
                </div>
              )}

              <div>
                <label htmlFor="model" className="label">
                  Model name
                </label>
                <input
                  id="model"
                  type="text"
                  value={model}
                  onChange={(event) => setModel(event.target.value)}
                  placeholder={DEFAULT_MODELS[provider] || "model-name"}
                  className="field"
                />
                <p className="help">Suggestions: {MODEL_HINTS[provider]}</p>
              </div>

              <div>
                <label htmlFor="api-key" className="label">
                  API key
                  {provider === "custom" && (
                    <span className="ml-1 font-normal text-muted">(optional)</span>
                  )}
                </label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    id="api-key"
                    type={showKey ? "text" : "password"}
                    value={apiKey}
                    onChange={(event) => setApiKey(event.target.value)}
                    placeholder={`Paste your ${providerMeta.label} key…`}
                    autoComplete="off"
                    className="field pl-10 pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey((value) => !value)}
                    aria-label={showKey ? "Hide API key" : "Show API key"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-pill p-1 text-muted transition-colors duration-[var(--dur-short)] hover:text-ink"
                  >
                    {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="hairline flex flex-col gap-3 pt-[var(--space-md)] sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">
              Keys are saved in localStorage and sent only with your generation requests.
            </p>
            <button type="submit" className="btn">
              <Check className="h-4 w-4" />
              Save settings
            </button>
          </div>
        </form>

        <aside className="space-y-[var(--space-md)]">
          <div className="well grained p-5">
            <h2 className="flex items-center gap-2 text-title">
              <UserRound className="h-4 w-4 text-ink-2" />
              Account
            </h2>
            <div className="mt-[var(--space-md)] flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user.picture}
                alt=""
                className="h-11 w-11 shrink-0 rounded-pill object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
                <p className="truncate text-sm text-muted">{user.email}</p>
              </div>
            </div>
            <p className="chip chip--quiet mt-[var(--space-md)]">Signed in with Google</p>
            <button
              type="button"
              onClick={logout}
              disabled={loggingOut}
              aria-busy={loggingOut}
              className="btn btn--quiet mt-[var(--space-md)] w-full"
            >
              {loggingOut ? (
                <Loader2 className="keep-motion h-4 w-4 animate-spin" />
              ) : (
                <LogOut className="h-4 w-4" />
              )}
              Sign out
            </button>
          </div>

          <div className="well p-5">
            <h2 className="flex items-center gap-2 text-title text-error">
              <ShieldAlert className="h-4 w-4" />
              Danger zone
            </h2>
            <p className="mt-[var(--space-sm)] text-sm text-muted">
              Deleting your account removes your resume, application history, sessions, and
              stored Gmail tokens. This cannot be undone.
            </p>

            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="btn btn--quiet mt-[var(--space-md)] w-full text-error"
              >
                <Trash2 className="h-4 w-4" />
                Delete account
              </button>
            ) : (
              <div className="mt-[var(--space-md)] space-y-[var(--space-xs)]">
                <p className="flex items-start gap-1.5 text-sm font-semibold text-error">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  Are you absolutely sure?
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={deleteAccount}
                    disabled={deleting}
                    aria-busy={deleting}
                    className="btn btn--sm flex-1 bg-error text-paper hover:bg-error hover:opacity-90"
                  >
                    {deleting && <Loader2 className="keep-motion h-3.5 w-3.5 animate-spin" />}
                    Yes, delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    disabled={deleting}
                    className="btn btn--quiet btn--sm flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
