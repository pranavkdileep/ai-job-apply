import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site-chrome";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Job Application Guides | AI Job Apply",
  description:
    "Free, practical guides on writing job application emails, subject lines, follow-ups, resumes and cold outreach.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndex() {
  return (
    <SiteShell>
      <section className="container pb-[var(--space-2xl)] pt-[var(--space-xl)]">
        <div className="max-w-2xl">
          <h1>Job application guides</h1>
          <p className="lead mt-[var(--space-md)] text-ink-2">
            Plain-language advice on writing application emails, following up and tailoring your
            resume. Written to be used, with examples you can adapt.
          </p>
        </div>

        <ul className="mt-[var(--space-xl)] grid grid-cols-1 gap-[var(--space-lg)] md:grid-cols-2">
          {GUIDES.map((guide) => (
            <li key={guide.slug} className="well p-[var(--space-lg)]">
              <p className="text-sm text-muted">{guide.readMinutes} min read</p>
              <h2 className="mt-[var(--space-xs)] text-title">
                <Link href={`/guides/${guide.slug}`} className="hover:text-accent">
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-[var(--space-sm)] text-ink-2">{guide.description}</p>
              <Link
                href={`/guides/${guide.slug}`}
                className="mt-[var(--space-md)] inline-block font-semibold text-accent underline"
              >
                Read the guide
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
