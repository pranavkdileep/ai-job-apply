"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Check } from "lucide-react";
import { Brand } from "./brand";
import { ThemeToggle } from "./theme-toggle";

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  server_error:
    "We couldn't finish signing you in because the service is unavailable. Please try again in a moment.",
  token_exchange_failed:
    "Google returned an unusable sign-in response. Please try again.",
  userinfo_failed:
    "We couldn't read your Google profile. Please allow profile access and try again.",
  invalid_state:
    "Your sign-in session expired or was tampered with. Please start again.",
  no_code: "Google didn't return an authorization code. Please try again.",
};

const SCREENS = [
  {
    src: "/screens/compose-app-part.png",
    width: 2368,
    height: 1429,
    alt: "The compose screen with a job post pasted in, ready to generate",
  },
  {
    src: "/screens/resume-app-part.png",
    width: 2368,
    height: 1737,
    alt: "The resume screen with text imported from a PDF, ready to save",
  },
  {
    src: "/screens/applications-app-part.png",
    width: 2368,
    height: 1386,
    alt: "The applications ledger with two sent applications and their statuses",
  },
];

const FEATURES = [
  {
    title: "Paste or snap the job post",
    body: "Drop in a description, screenshot a poster, or paste from your clipboard. The AI reads both text and images.",
  },
  {
    title: "A draft that sounds like you",
    body: "Your saved resume drives the email, so highlights, projects, and links match the role instead of sounding generic.",
  },
  {
    title: "Send and keep track",
    body: "Send through your own Gmail, attach a PDF resume, and follow every application through interview and offer.",
  },
];

const TRUST = [
  {
    title: "Sends from your Gmail",
    body: "Emails come from your address, so replies land in your inbox.",
  },
  {
    title: "Send-only permission",
    body: "The gmail.send scope can send. It cannot read your messages.",
  },
  {
    title: "Keys stay with you",
    body: "Custom LLM API keys are stored only in your browser.",
  },
];

const STEPS = [
  {
    title: "Connect Gmail",
    body: "Sign in with Google. We only request permission to send mail you approve.",
  },
  {
    title: "Add your resume",
    body: "Paste it, or import a text-based PDF and let the app extract it for you.",
  },
  {
    title: "Generate, review, send",
    body: "Edit the draft, add an attachment, and send. It lands in your Sent folder and your dashboard.",
  },
];

function GoogleButton({
  onClick,
  label = "Continue with Google",
  prominent = false,
}: {
  onClick: () => void;
  label?: string;
  prominent?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`btn ${prominent ? "" : "btn--quiet"}`}
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-pill bg-paper">
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69c-.29 1.5-1.17 2.77-2.5 3.62v3.01h4.05c2.37-2.18 3.5-5.39 3.5-8.48z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-4.05-3.01c-1.12.75-2.56 1.19-3.91 1.19-3.12 0-5.76-2.11-6.71-4.96H1.14v3.11C3.13 21.49 7.19 24 12 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.29 14.65a7.7 7.7 0 0 1 0-5.3V6.24H1.14a11.96 11.96 0 0 0 0 11.52l4.15-3.11z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.96 1.19 15.24 0 12 0 7.19 0 3.13 2.51 1.14 6.24l4.15 3.11c.95-2.85 3.59-4.6 6.71-4.6z"
          />
        </svg>
      </span>
      {label}
      {prominent && <ArrowRight className="h-4 w-4" />}
    </button>
  );
}

export function Landing({
  authError,
  onLogin,
}: {
  authError: string | null;
  onLogin: () => void;
}) {
  const [active, setActive] = useState(0);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.panel);
            setActive(index);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    panelRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const errorMessage = authError
    ? AUTH_ERROR_MESSAGES[authError] ??
      "Authentication failed. Please try signing in again."
    : null;

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-[var(--z-sticky-nav)] h-[var(--banner-height)] border-b border-rule bg-paper">
        <div className="container flex h-full items-center justify-between gap-4">
          <Brand />
          <nav className="hidden items-center gap-6 text-sm font-semibold text-ink-2 md:flex" aria-label="Sections">
            <a className="transition-colors duration-[var(--dur-short)] hover:text-accent" href="#features">
              Features
            </a>
            <a className="transition-colors duration-[var(--dur-short)] hover:text-accent" href="#how-it-works">
              How it works
            </a>
            <a className="transition-colors duration-[var(--dur-short)] hover:text-accent" href="#security">
              Security
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button type="button" onClick={onLogin} className="btn btn--sm inline-flex">
              Sign in
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        <section className="container grid min-h-[calc(100dvh-var(--banner-height))] grid-cols-1 items-center gap-[var(--space-2xl)] py-[var(--space-xl)] lg:grid-cols-[7fr_5fr]">
          <div>
            {errorMessage && (
              <div
                role="alert"
                className="well mb-[var(--space-lg)] flex items-start gap-3 p-4 text-sm font-semibold text-error"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <h1>
              Apply smarter.
              <br />
              Land faster.
            </h1>

            <p className="lead mt-[var(--space-lg)] text-ink-2">
              Turn any job post into a tailored email, sent from your Gmail.
            </p>

            <div className="mt-[var(--space-lg)] flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <GoogleButton onClick={onLogin} prominent />
              <a href="#how-it-works" className="btn btn--quiet">
                See how it works
              </a>
            </div>

            <ul className="mt-[var(--space-lg)] flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {["Free to start", "No credit card", "Inbox stays private"].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-accent" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-[var(--space-md)] max-w-xl text-sm text-muted">
              We request the <code className="font-semibold text-ink-2">gmail.send</code> scope
              only to send the emails you draft. We never read, delete, or manage your inbox.{" "}
              <Link href="/privacy" className="font-semibold text-accent underline">
                Privacy
              </Link>{" "}
              and{" "}
              <Link href="/terms" className="font-semibold text-accent underline">
                Terms
              </Link>
              .
            </p>
          </div>

          <figure
            data-slot="hero"
            data-kind="product"
            data-alt="The compose screen with a real job post pasted in"
            className="m-0 aspect-[16/10] rounded-card"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- product capture in a Hallmark slot, swapped by the slot script */}
            <img
              src={SCREENS[0].src}
              width={SCREENS[0].width}
              height={SCREENS[0].height}
              alt={SCREENS[0].alt}
              fetchPriority="high"
              style={{ objectPosition: "0% 50%" }}
            />
          </figure>
        </section>

        <section id="features" className="grained border-t border-rule bg-paper-2 py-[var(--section-gap-s)]">
          <div className="container">
            <div className="max-w-2xl">
              <h2>Less busywork. More interviews.</h2>
              <p className="lead mt-[var(--space-md)] text-ink-2">
                Built for the repetitive part of job hunting, so your time goes to conversations
                instead of copy-paste.
              </p>
            </div>

            <div className="mt-[var(--space-2xl)] grid grid-cols-1 items-start gap-[var(--gap-columns)] lg:grid-cols-12">
              <figure
                data-slot="demo"
                data-kind="product"
                data-alt="The screen each step describes, captured from the running app"
                className="pinned-visual m-0 rounded-card lg:col-span-7"
                style={{ aspectRatio: `${SCREENS[active].width} / ${SCREENS[active].height}` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- product capture in a Hallmark slot, swapped by the slot script */}
                <img
                  src={SCREENS[active].src}
                  width={SCREENS[active].width}
                  height={SCREENS[active].height}
                  alt={SCREENS[active].alt}
                  loading="lazy"
                />
              </figure>

              <div className="space-y-[var(--space-md)] lg:col-span-5">
                {FEATURES.map((feature, index) => (
                  <section
                    key={feature.title}
                    data-panel={index}
                    ref={(el) => {
                      panelRefs.current[index] = el;
                    }}
                    className={`rounded-card p-5 transition-colors duration-[var(--dur-short)] ${
                      active === index ? "well grained bg-paper-3" : ""
                    }`}
                  >
                    <h3>{feature.title}</h3>
                    <p className="mt-[var(--space-sm)] text-sm text-ink-2">{feature.body}</p>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="security" className="py-[var(--section-gap)]">
          <div className="container grid grid-cols-1 gap-[var(--gap-columns)] lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="balance-head">What we can and cannot do</h2>
            </div>
            <div className="lg:col-span-8">
              {TRUST.map((item) => (
                <div
                  key={item.title}
                  className="hairline grid gap-2 py-[var(--space-lg)] first:border-t-0 first:pt-0 lg:grid-cols-2 lg:gap-[var(--gap-columns)]"
                >
                  <h3>{item.title}</h3>
                  <p className="text-sm text-ink-2">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-t border-rule py-[var(--section-gap)]">
          <div className="container">
            <div className="grid grid-cols-1 gap-[var(--space-md)] lg:grid-cols-12 lg:items-end">
              <h2 className="balance-head lg:col-span-7">Three steps to your next application</h2>
              <p className="lead text-ink-2 lg:col-span-5">
                No new email account, no spreadsheet setup, no copy-pasting from a doc.
              </p>
            </div>

            <ol className="steps mt-[var(--space-2xl)]">
              {STEPS.map((step) => (
                <li
                  key={step.title}
                  className="hairline grid gap-2 py-[var(--space-lg)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]"
                >
                  <h3 className="lg:col-span-4">{step.title}</h3>
                  <p className="text-sm text-ink-2 lg:col-span-7">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="grained bg-ink py-[var(--section-gap-s)] text-paper">
          <div className="container flex flex-col items-start gap-[var(--space-lg)]">
            <h2 className="display-s balance-head max-w-3xl">Your next role is one email away.</h2>
            <p className="max-w-lg text-sm text-band-sub">
              Connect your Google account and send your first tailored application in under a
              minute.
            </p>
            <GoogleButton onClick={onLogin} label="Get started with Google" prominent />
          </div>
        </section>
      </main>

      <footer className="border-t border-rule py-[var(--space-xl)]">
        <div className="container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Brand compact />
            <p className="text-sm text-muted">© {new Date().getFullYear()} AI Job Apply</p>
          </div>
          <div className="flex items-center gap-6 text-sm font-semibold text-ink-2">
            <Link href="/privacy" className="transition-colors duration-[var(--dur-short)] hover:text-accent">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors duration-[var(--dur-short)] hover:text-accent">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
