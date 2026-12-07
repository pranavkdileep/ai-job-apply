import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site-chrome";
import { GUIDES, getGuide, type Block } from "@/lib/guides";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: `${guide.title} | ${SITE_NAME}`,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      modifiedTime: guide.updated,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={i} className="mt-[var(--space-xl)] text-section">
          {block.text}
        </h2>
      );
    case "p":
      return (
        <p key={i} className="mt-[var(--space-sm)]">
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul key={i} className="mt-[var(--space-sm)] list-disc space-y-2 pl-5">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={i} className="mt-[var(--space-sm)] list-decimal space-y-2 pl-5">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "example":
      return (
        <figure key={i} className="well mt-[var(--space-md)] p-[var(--space-md)]">
          <figcaption className="text-sm font-semibold text-muted">{block.label}</figcaption>
          <div className="mt-[var(--space-xs)] text-ink">
            {block.lines.map((line, j) =>
              line === "" ? (
                <div key={j} className="h-3" aria-hidden="true" />
              ) : (
                <p key={j}>{line}</p>
              )
            )}
          </div>
        </figure>
      );
  }
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    dateModified: guide.updated,
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
    publisher: { "@type": "Organization", name: SITE_NAME },
  };

  return (
    <SiteShell>
      <article className="container pb-[var(--space-2xl)] pt-[var(--space-xl)]">
        <div className="mx-auto max-w-[65ch]">
          <p className="text-sm">
            <Link href="/guides" className="font-semibold text-accent underline">
              All guides
            </Link>
          </p>
          <h1 className="mt-[var(--space-md)] text-display-s">{guide.title}</h1>
          <p className="mt-[var(--space-sm)] text-sm text-muted">
            Updated {formatDate(guide.updated)} · {guide.readMinutes} min read
          </p>

          <div className="mt-[var(--space-lg)] text-md leading-[1.7] text-ink-2">
            {guide.blocks.map(renderBlock)}
          </div>

          <aside className="well mt-[var(--space-xl)] p-[var(--space-lg)]">
            <h2 className="text-title">Draft the email faster</h2>
            <p className="mt-[var(--space-sm)] text-ink-2">
              AI Job Apply turns a job post and your resume into a tailored application email and
              sends it from your own Gmail, so you can apply to more roles without losing the
              personal touch.
            </p>
            <a href="/api/auth/login" className="btn mt-[var(--space-md)]">
              Try it with Google
            </a>
          </aside>

          <section className="hairline mt-[var(--space-xl)] pt-[var(--space-lg)]">
            <h2 className="text-title">More guides</h2>
            <ul className="mt-[var(--space-sm)] space-y-2">
              {related.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="font-semibold text-accent underline">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </SiteShell>
  );
}
