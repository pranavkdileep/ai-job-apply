import type { NextConfig } from "next";

// Sources AdSense needs; only allowed when a publisher id is configured.
const adsEnabled = Boolean(process.env.NEXT_PUBLIC_ADSENSE_CLIENT);
const adScript = adsEnabled
  ? " https://pagead2.googlesyndication.com https://partner.googleadservices.com https://tpc.googlesyndication.com https://www.googletagservices.com https://*.adtrafficquality.google https://*.google.com"
  : "";
const adConnect = adsEnabled
  ? " https://pagead2.googlesyndication.com https://*.google.com https://*.doubleclick.net https://*.adtrafficquality.google https://ep1.adtrafficquality.google"
  : "";
const adFrame = adsEnabled
  ? "frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://*.google.com https://*.adtrafficquality.google"
  : "";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline' 'unsafe-eval'${adScript}`,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      adsEnabled
        ? "img-src 'self' data: blob: https:"
        : "img-src 'self' data: blob: https://lh3.googleusercontent.com",
      `connect-src 'self' https://oauth2.googleapis.com https://www.googleapis.com https://gmail.googleapis.com https://ai-sdk.dev${adConnect}`,
      adFrame,
      "frame-ancestors 'none'",
    ]
      .filter(Boolean)
      .join("; "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
