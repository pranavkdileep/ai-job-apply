import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site-chrome";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | AI Job Apply",
  description:
    "Why AI Job Apply exists, how it works, and how we handle your data and the advertising that supports the free guides.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <SiteShell>
      <article className="container pb-[var(--space-2xl)] pt-[var(--space-xl)]">
        <div className="mx-auto max-w-[65ch] text-md leading-[1.7] text-ink-2">
          <h1 className="text-display-s text-ink">About AI Job Apply</h1>

          <h2 className="mt-[var(--space-xl)] text-section text-ink">Why we built it</h2>
          <p className="mt-[var(--space-sm)]">
            Applying for jobs by email is repetitive. For every role you read a posting, work out
            which parts of your background matter, write a new message, attach the right resume and
            then keep track of what you sent. Doing that well for thirty roles takes days, and the
            temptation is to send the same generic message everywhere, which rarely works.
          </p>
          <p className="mt-[var(--space-sm)]">
            AI Job Apply was built to remove the busywork while keeping the personal part. You save
            your resume once, paste a job post (or a screenshot of one), and the app drafts an
            email that connects your experience to what the employer asked for. You read it, edit
            it and send it from your own Gmail account, so replies come straight to your inbox.
          </p>

          <h2 className="mt-[var(--space-xl)] text-section text-ink">How it works</h2>
          <ol className="mt-[var(--space-sm)] list-decimal space-y-2 pl-5">
            <li>Sign in with Google. We request send-only Gmail permission.</li>
            <li>Add your resume by pasting it or importing a text-based PDF.</li>
            <li>Paste a job post and generate a draft using the AI provider you choose.</li>
            <li>Edit the draft, attach your resume and send. The application is logged in your dashboard.</li>
          </ol>

          <h2 className="mt-[var(--space-xl)] text-section text-ink">Your data</h2>
          <p className="mt-[var(--space-sm)]">
            We cannot read your inbox. The Gmail permission we ask for can only send messages you
            approve. Custom AI provider keys stay in your browser. You can delete your account and
            data at any time. The details are in our{" "}
            <Link href="/privacy" className="font-semibold text-accent underline">
              Privacy Policy
            </Link>
            .
          </p>

          <h2 className="mt-[var(--space-xl)] text-section text-ink">Free guides and advertising</h2>
          <p className="mt-[var(--space-sm)]">
            Alongside the app we publish free{" "}
            <Link href="/guides" className="font-semibold text-accent underline">
              job application guides
            </Link>{" "}
            written to be useful whether or not you ever use the tool. These public pages may show
            advertising, which helps cover hosting and AI costs. Advertising is never shown inside
            the signed-in workspace, and your account data and Gmail data are never used to target
            ads.
          </p>

          <h2 className="mt-[var(--space-xl)] text-section text-ink">Get in touch</h2>
          <p className="mt-[var(--space-sm)]">
            Questions, corrections or feedback are welcome. See the{" "}
            <Link href="/contact" className="font-semibold text-accent underline">
              contact page
            </Link>{" "}
            or write to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-accent underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
