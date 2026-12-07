export const SITE_NAME = "AI Job Apply";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
).replace(/\/$/, "");
export const CONTACT_EMAIL = "pranavdileep10@gmail.com";

/** AdSense publisher id, e.g. "ca-pub-1234567890123456". Empty until configured. */
export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "";

export const PUBLIC_PATHS = [
  "/",
  "/guides",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];
