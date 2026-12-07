import Script from "next/script";
import { ADSENSE_CLIENT } from "@/lib/site";

/**
 * Loads the AdSense (Auto ads) library. Render this only on public content
 * pages, never on the signed-in workspace. No-op until
 * NEXT_PUBLIC_ADSENSE_CLIENT is set.
 */
export function AdSenseScript() {
  if (!ADSENSE_CLIENT) return null;
  return (
    <Script
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
