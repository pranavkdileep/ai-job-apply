import Link from "next/link";
import { Brand } from "./brand";
import { ThemeToggle } from "./theme-toggle";
import { AdSenseScript } from "./adsense";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

const NAV = [
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-[var(--z-sticky-nav)] h-[var(--banner-height)] border-b border-rule bg-paper">
      <div className="container flex h-full items-center justify-between gap-4">
        <Brand />
        <div className="flex items-center gap-3 sm:gap-6">
          <nav className="flex items-center gap-4 text-sm font-semibold text-ink-2 sm:gap-6" aria-label="Site">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors duration-[var(--dur-short)] hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <a href="/api/auth/login" className="btn btn--sm hidden sm:inline-flex">
            Sign in
          </a>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-rule py-[var(--space-xl)]">
      <div className="container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Brand compact />
          <p className="text-sm text-muted">© {new Date().getFullYear()} {SITE_NAME}</p>
        </div>
        <nav
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-ink-2"
          aria-label="Footer"
        >
          <Link href="/guides" className="transition-colors duration-[var(--dur-short)] hover:text-accent">
            Guides
          </Link>
          <Link href="/about" className="transition-colors duration-[var(--dur-short)] hover:text-accent">
            About
          </Link>
          <Link href="/contact" className="transition-colors duration-[var(--dur-short)] hover:text-accent">
            Contact
          </Link>
          <Link href="/privacy" className="transition-colors duration-[var(--dur-short)] hover:text-accent">
            Privacy Policy
          </Link>
          <Link href="/terms" className="transition-colors duration-[var(--dur-short)] hover:text-accent">
            Terms of Service
          </Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors duration-[var(--dur-short)] hover:text-accent">
            {CONTACT_EMAIL}
          </a>
        </nav>
      </div>
    </footer>
  );
}

/** Header + footer shell for every public content page. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <AdSenseScript />
    </div>
  );
}
