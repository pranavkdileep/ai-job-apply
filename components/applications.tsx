"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Inbox,
  Loader2,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from "lucide-react";

type ApplicationStatus = "sent" | "interview" | "offer" | "rejected" | "withdrawn";

interface Application {
  id: string;
  recipientEmail: string;
  subject: string;
  status: ApplicationStatus;
  resumeAttached: boolean;
  sentAt: string | null;
}

interface Stats {
  total: number;
  last7Days: number;
  withResume: number;
  interviews: number;
  offers: number;
}

interface ApplicationsResponse {
  applications: Application[];
  stats: Stats;
}

const STATUS_META: Record<ApplicationStatus, { label: string; live: boolean }> = {
  sent: { label: "Sent", live: false },
  interview: { label: "Interview", live: false },
  offer: { label: "Offer", live: true },
  rejected: { label: "Rejected", live: false },
  withdrawn: { label: "Withdrawn", live: false },
};

const STATUS_ORDER: ApplicationStatus[] = [
  "sent",
  "interview",
  "offer",
  "rejected",
  "withdrawn",
];

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function formatDate(iso: string | null) {
  if (!iso) return "Unknown";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return dateFormatter.format(date);
}

function initialOf(email: string) {
  return (email.trim()[0] || "?").toUpperCase();
}

export function Applications({ onCompose }: { onCompose: () => void }) {
  const [data, setData] = useState<ApplicationsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<ApplicationStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchApplications = useCallback(async () => {
    const res = await fetch("/api/applications");
    if (!res.ok) throw new Error("Couldn't load applications.");
    return (await res.json()) as ApplicationsResponse;
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const json = await fetchApplications();
        if (!cancelled) setData(json);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Couldn't load applications.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [fetchApplications]);

  const applications = useMemo(() => data?.applications ?? [], [data]);
  const stats = data?.stats;

  const refresh = async () => {
    setRefreshing(true);
    setError(null);
    try {
      setData(await fetchApplications());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't load applications.");
    } finally {
      setRefreshing(false);
    }
  };

  const retry = async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchApplications());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't load applications.");
    } finally {
      setLoading(false);
    }
  };

  const counts = useMemo(() => {
    const base: Record<string, number> = { all: applications.length };
    for (const status of STATUS_ORDER) base[status] = 0;
    for (const app of applications) base[app.status] += 1;
    return base;
  }, [applications]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return applications.filter((app) => {
      if (filter !== "all" && app.status !== filter) return false;
      if (!needle) return true;
      return (
        app.recipientEmail.toLowerCase().includes(needle) ||
        app.subject.toLowerCase().includes(needle)
      );
    });
  }, [applications, filter, query]);

  const updateStatus = async (id: string, status: ApplicationStatus) => {
    setUpdatingId(id);
    const previous = data;
    if (data) {
      setData({
        ...data,
        applications: data.applications.map((app) =>
          app.id === id ? { ...app, status } : app
        ),
      });
    }
    try {
      const res = await fetch("/api/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error("Couldn't update the status.");
      setData(await fetchApplications());
    } catch {
      if (previous) setData(previous);
      setError("Couldn't update that application. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  };

  const statCards = [
    {
      label: "Total sent",
      value: stats?.total ?? 0,
      hint: stats ? `${stats.withResume} with a resume` : " ",
    },
    {
      label: "This week",
      value: stats?.last7Days ?? 0,
      hint: "Last 7 days",
    },
    {
      label: "Interviews",
      value: stats?.interviews ?? 0,
      hint: stats?.total
        ? `${Math.round((stats.interviews / stats.total) * 100)}% of applications`
        : "No data yet",
    },
    {
      label: "Offers",
      value: stats?.offers ?? 0,
      hint: stats?.offers ? "Congratulations!" : "Keep going",
    },
  ];

  return (
    <div className="space-y-[var(--space-lg)]">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl sm:text-4xl">Applications</h1>
          <p className="lead mt-[var(--space-sm)] text-muted">
            Every email you send is tracked here, update the status as you hear back.
          </p>
        </div>
        <button type="button" onClick={onCompose} className="btn btn--sm w-fit">
          <Sparkles className="h-4 w-4" />
          New application
        </button>
      </header>

      <div className="stats hairline pt-[var(--space-md)]">
        {statCards.map((card) => (
          <div key={card.label}>
            <b className="num">{loading ? "…" : card.value}</b>
            <small>{card.label}</small>
            <span className="mt-[var(--space-2xs)] block text-sm text-muted">{card.hint}</span>
          </div>
        ))}
      </div>

      <div className="well grained">
        <div className="flex flex-col gap-3 border-b border-rule p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by status">
            {(["all", ...STATUS_ORDER] as const).map((status) => {
              const active = filter === status;
              const label = status === "all" ? "All" : STATUS_META[status].label;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  aria-pressed={active}
                  className={`chip transition-colors duration-[var(--dur-short)] ${
                    active ? "chip--live" : "chip--quiet hover:bg-paper-3"
                  }`}
                >
                  {label}
                  <span className="num text-xs">{counts[status] ?? 0}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 lg:w-56 lg:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search recipient or subject"
                aria-label="Search applications"
                className="field min-h-10 py-0 pl-9 pr-8 text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-pill p-1 text-muted transition-colors duration-[var(--dur-short)] hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => refresh()}
              disabled={refreshing}
              aria-label="Refresh applications"
              className="btn btn--quiet btn--sm w-9 px-0"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center gap-3 px-6 py-20 text-center">
            <Loader2 className="keep-motion h-6 w-6 animate-spin text-accent" />
            <p className="text-sm text-muted">Loading your applications…</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
            <p className="text-sm font-semibold text-error">{error}</p>
            <button type="button" onClick={() => retry()} className="btn btn--quiet btn--sm">
              Try again
            </button>
          </div>
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <Inbox className="h-6 w-6 text-muted" />
            <h2 className="mt-[var(--space-md)] text-title">
              {applications.length === 0 ? "No applications yet" : "Nothing matches this filter"}
            </h2>
            <p className="mt-[var(--space-2xs)] max-w-sm text-sm text-muted">
              {applications.length === 0
                ? "Generate and send your first application, it will show up here automatically."
                : "Try a different status or clear your search."}
            </p>
            {applications.length === 0 && (
              <button type="button" onClick={onCompose} className="btn btn--sm mt-[var(--space-lg)] whitespace-nowrap">
                Write your first application
                <ArrowUpRight className="h-4 w-4" />
              </button>
            )}
          </div>
        ) : (
          <table className="table">
            <thead className="hidden md:table-header-group">
              <tr>
                <th scope="col">Recipient and subject</th>
                <th scope="col">Sent</th>
                <th scope="col">Resume</th>
                <th scope="col" className="text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((app) => (
                <tr key={app.id}>
                  <td>
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="chip h-9 w-9 shrink-0 justify-center rounded-pill px-0 text-sm">
                        {initialOf(app.recipientEmail)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {app.recipientEmail || "Unknown recipient"}
                        </p>
                        <p className="truncate text-sm text-muted">{app.subject || "No subject"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="num hidden whitespace-nowrap text-ink-2 md:table-cell">
                    {formatDate(app.sentAt)}
                  </td>
                  <td className="hidden text-muted md:table-cell">
                    {app.resumeAttached ? "Attached" : "None"}
                  </td>
                  <td className="text-right">
                    <div className="relative inline-flex">
                      <select
                        value={app.status}
                        disabled={updatingId === app.id}
                        onChange={(event) =>
                          updateStatus(app.id, event.target.value as ApplicationStatus)
                        }
                        aria-label={`Status for ${app.subject}`}
                        className={`chip appearance-none pr-7 outline-offset-2 ${
                          STATUS_META[app.status].live ? "chip--live" : ""
                        }`}
                      >
                        {STATUS_ORDER.map((status) => (
                          <option key={status} value={status}>
                            {STATUS_META[status].label}
                          </option>
                        ))}
                      </select>
                      {updatingId === app.id ? (
                        <Loader2 className="keep-motion pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 animate-spin" />
                      ) : (
                        <span className="pointer-events-none absolute right-2.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rotate-45 border-b border-r border-current" />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <p className="text-center text-sm text-muted">
        Showing up to 200 recent applications. Status changes are saved to your account.
      </p>
    </div>
  );
}
