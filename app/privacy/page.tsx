import type { Metadata } from "next";
import Link from "next/link";
import "./legal.css";
import { AdSenseScript } from "@/components/adsense";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Privacy Policy | AI Job Apply",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicy() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main id="main" className="container flex-1 pb-[var(--space-2xl)] pt-[var(--space-xl)]">
        <article className="mx-auto max-w-[65ch]">
          <div className="mb-[var(--space-lg)]">
            <Link href="/" className="btn btn--quiet">
              Back to app
            </Link>
          </div>
          <h1 className="text-display-s">Privacy Policy</h1>
          <p className="mt-[var(--space-sm)] text-sm text-muted">Last updated: December 2026</p>

          <div className="doc mt-[var(--space-lg)] text-md leading-[1.7] text-ink-2">
            <section className="hairline pt-[var(--space-lg)] first:border-t-0 first:pt-0">
              <h2 className="clause-head text-section break-words min-w-0 text-ink">1. Introduction</h2>
              <p className="mt-[var(--space-sm)]">
                AI Job Apply (&quot;we&quot;, &quot;our&quot;, &quot;app&quot;) is an AI-assisted job application tool
                that helps users draft and send tailored application emails via their Gmail account.
                This privacy policy explains what data we collect, how we use it, and your rights.
              </p>
            </section>

            <section className="hairline pt-[var(--space-lg)]">
              <h2 className="clause-head text-section break-words min-w-0 text-ink">2. Data We Collect</h2>
              <ul className="mt-[var(--space-sm)] list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-ink">Google Account Information:</strong> Your name, email address,
                  and profile picture, obtained through Google OAuth for authentication.
                </li>
                <li>
                  <strong className="font-semibold text-ink">OAuth Tokens:</strong> Access and refresh tokens needed to
                  send emails on your behalf via the Gmail API. These are stored securely in our database.
                </li>
                <li>
                  <strong className="font-semibold text-ink">Resume Content:</strong> Plain-text resume you voluntarily
                  provide to personalize generated emails.
                </li>
                <li>
                  <strong className="font-semibold text-ink">Application Records:</strong> Metadata about emails sent
                  through the app (recipient, subject, send timestamp, Gmail message ID).
                </li>
                <li>
                  <strong className="font-semibold text-ink">LLM API Keys:</strong> Stored only in your browser&apos;s
                  localStorage. We never transmit these to our server database.
                </li>
              </ul>
            </section>

            <section className="hairline pt-[var(--space-lg)]">
              <h2 className="clause-head text-section break-words min-w-0 text-ink">3. How We Use Your Data</h2>
              <ul className="mt-[var(--space-sm)] list-disc space-y-2 pl-5">
                <li>To authenticate you via Google Sign-In.</li>
                <li>To generate tailored job application emails using your resume and job details.</li>
                <li>To send application emails through your Gmail account using the Gmail API.</li>
                <li>To store your resume for future email generations.</li>
                <li>To maintain a record of sent applications for your reference.</li>
              </ul>
            </section>

            <section className="hairline pt-[var(--space-lg)]">
              <h2 className="clause-head text-section break-words min-w-0 text-ink">4. Data Sharing, Transfer &amp; Disclosure</h2>
              <p className="mt-[var(--space-sm)]">
                We share, transfer, or disclose your Google user data only with the following third
                parties, and solely for the purposes described in this policy:
              </p>
              <ul className="mt-[var(--space-sm)] list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-ink">Google LLC:</strong> We disclose your Google account
                  information (name, email address, profile picture) and OAuth access/refresh tokens to
                  Google&apos;s OAuth 2.0 and Gmail APIs in order to authenticate you and to send emails
                  that you initiate through the app.
                </li>
                <li>
                  <strong className="font-semibold text-ink">LLM Providers you configure (OpenAI, Anthropic, Google, or a custom OpenAI-compatible endpoint):</strong>{" "}
                  When you connect an LLM provider, the resume text and job details you submit, together
                  with your Google account name and email used for personalization, are transmitted to
                  that provider to generate your email draft.
                </li>
                <li>
                  <strong className="font-semibold text-ink">MongoDB (database hosting):</strong> Your account data,
                  OAuth tokens, and application records are stored on MongoDB&apos;s managed infrastructure.
                </li>
              </ul>
              <p className="mt-[var(--space-sm)]">
                We do <strong className="font-semibold text-ink">not</strong> sell your Google user data. We do{" "}
                <strong className="font-semibold text-ink">not</strong> transfer or disclose your Google user data to
                any third party for any purpose other than those described above. We do not share Google
                user data with advertisers, data brokers, or information resellers.
              </p>
            </section>

            <section className="hairline pt-[var(--space-lg)]">
              <h2 className="clause-head text-section break-words min-w-0 text-ink">5. Limited Use</h2>
              <p className="mt-[var(--space-sm)]">
                AI Job Apply uses Google user data (obtained via the Gmail{" "}
                <code className="font-semibold text-ink">gmail.send</code> scope) only to provide and improve
                user-facing functionality: authenticating you and sending job application emails that you
                compose. Google user data is not used for advertising, targeted or interest-based ads,
                determining creditworthiness, or lending. Google user data is never used to develop,
                improve, or train generalized or non-personalized artificial intelligence (AI) or machine
                learning (ML) models.
              </p>
            </section>

            <section className="hairline pt-[var(--space-lg)]">
              <h2 className="clause-head text-section break-words min-w-0 text-ink">6. Data Storage, Security &amp; Protection</h2>
              <p className="mt-[var(--space-sm)]">
                User data is stored in MongoDB. OAuth access and refresh tokens are encrypted at rest in
                our database. Session cookies are HTTP-only, Secure (in production), and SameSite-protected.
                All data transmitted between your browser and our servers is protected with HTTPS/TLS
                encryption. LLM API keys are stored exclusively in your browser&apos;s localStorage and are
                never transmitted to or persisted on our servers.
              </p>
            </section>

            <section className="hairline pt-[var(--space-lg)]">
              <h2 className="clause-head text-section break-words min-w-0 text-ink">7. Data Retention</h2>
              <ul className="mt-[var(--space-sm)] list-disc space-y-2 pl-5">
                <li>Sessions expire after 7 days and are automatically deleted.</li>
                <li>User accounts and associated data are retained until you request deletion.</li>
                <li>Application records are retained until account deletion.</li>
              </ul>
            </section>

            <section className="hairline pt-[var(--space-lg)]">
              <h2 className="clause-head text-section break-words min-w-0 text-ink">8. Third-Party Services</h2>
              <ul className="mt-[var(--space-sm)] list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-ink">Google OAuth &amp; Gmail API:</strong> Used for
                  authentication and sending emails. Subject to{" "}
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline">
                    Google&apos;s Privacy Policy
                  </a>.
                </li>
                <li>
                  <strong className="font-semibold text-ink">MongoDB:</strong> Database hosting for user data and sessions.
                </li>
                <li>
                  <strong className="font-semibold text-ink">LLM Providers (user-configured):</strong> OpenAI, Anthropic,
                  Google, or a custom OpenAI-compatible endpoint you specify, used to generate email
                  content. The API key and endpoint URL you configure are kept in your browser and used
                  only to call that provider for the request; they are not stored in our database.
                </li>
              </ul>
            </section>

            <section className="hairline pt-[var(--space-lg)]">
              <h2 className="clause-head text-section break-words min-w-0 text-ink">9. Advertising &amp; Cookies on Public Pages</h2>
              <p className="mt-[var(--space-sm)]">
                Our public pages (the home page for signed-out visitors, the guides, About, Contact, Privacy, and Terms) may display
                advertisements served by Google AdSense. Ads are never shown inside the signed-in workspace, and
                your Google account data, Gmail data, resume, and application records are never used to select or
                target ads.
              </p>
              <ul className="mt-[var(--space-sm)] list-disc space-y-2 pl-5">
                <li>
                  Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to
                  this website or other websites.
                </li>
                <li>
                  Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your
                  visit to our site and/or other sites on the Internet.
                </li>
                <li>
                  You can opt out of personalized advertising by visiting{" "}
                  <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline">
                    Google Ads Settings
                  </a>
                  . You can also opt out of some third-party vendors&apos; use of cookies for personalized advertising at{" "}
                  <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline">
                    aboutads.info
                  </a>
                  .
                </li>
                <li>
                  Visitors in the European Economic Area, the United Kingdom, and Switzerland are asked for consent
                  before ad cookies are used, and can change their choice at any time.
                </li>
                <li>
                  To learn how Google uses data from sites that use its services, see{" "}
                  <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline">
                    How Google uses information from sites or apps that use our services
                  </a>
                  .
                </li>
              </ul>
              <p className="mt-[var(--space-sm)]">
                Separately from advertising, we use a strictly necessary session cookie to keep you signed in and a
                local-storage entry to remember your light/dark theme preference.
              </p>
            </section>

            <section className="hairline pt-[var(--space-lg)]">
              <h2 className="clause-head text-section break-words min-w-0 text-ink">10. Your Rights</h2>
              <ul className="mt-[var(--space-sm)] list-disc space-y-2 pl-5">
                <li>You may request deletion of your account and all associated data at any time.</li>
                <li>You may revoke Google access at any time via your{" "}
                  <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline">
                    Google Account settings
                  </a>.
                </li>
                <li>You may request a copy of the data we hold about you.</li>
              </ul>
            </section>

            <section className="hairline pt-[var(--space-lg)]">
              <h2 className="clause-head text-section break-words min-w-0 text-ink">11. Contact</h2>
              <p className="mt-[var(--space-sm)]">
                For privacy-related questions or deletion requests, contact us at{" "}
                <a href="mailto:pranavdileep10@gmail.com" className="font-semibold text-accent underline">
                  pranavdileep10@gmail.com
                </a>.
              </p>
            </section>
          </div>

          <div className="hairline mt-[var(--space-xl)] pt-[var(--space-lg)]">
            <Link href="/" className="btn btn--quiet">
              Back to app
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
      <AdSenseScript />
    </div>
  );
}
