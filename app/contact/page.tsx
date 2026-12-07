import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site-chrome";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | AI Job Apply",
  description:
    "How to reach the AI Job Apply team for support, feedback, privacy requests or account deletion.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <SiteShell>
      <article className="container pb-[var(--space-2xl)] pt-[var(--space-xl)]">
        <div className="mx-auto max-w-[65ch] text-md leading-[1.7] text-ink-2">
          <h1 className="text-display-s text-ink">Contact us</h1>
          <p className="mt-[var(--space-md)]">
            We read every message. Email us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-accent underline">
              {CONTACT_EMAIL}
            </a>{" "}
            and we aim to reply within three business days.
          </p>

          <h2 className="mt-[var(--space-xl)] text-section text-ink">What to write to us about</h2>
          <ul className="mt-[var(--space-sm)] list-disc space-y-2 pl-5">
            <li>
              <strong className="font-semibold text-ink">Support:</strong> sign-in problems, drafts
              that fail to generate, or emails that did not send. Include the time it happened and
              any error message you saw.
            </li>
            <li>
              <strong className="font-semibold text-ink">Privacy and deletion:</strong> requests to
              delete your account, or to receive a copy of your data. Send these from the email
              address on your account so we can verify them. See the{" "}
              <Link href="/privacy" className="font-semibold text-accent underline">
                Privacy Policy
              </Link>
              .
            </li>
            <li>
              <strong className="font-semibold text-ink">Guides:</strong> corrections, suggestions
              or topics you would like us to cover in our{" "}
              <Link href="/guides" className="font-semibold text-accent underline">
                job application guides
              </Link>
              .
            </li>
            <li>
              <strong className="font-semibold text-ink">Ads:</strong> if an ad on a public page
              looks inappropriate, tell us the page and a description so we can report and block it.
            </li>
          </ul>

          <p className="mt-[var(--space-xl)] text-sm text-muted">
            We cannot help with individual hiring decisions by employers, and we do not have access
            to the contents of your Gmail inbox.
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
