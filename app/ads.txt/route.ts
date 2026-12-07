import { ADSENSE_CLIENT } from "@/lib/site";

// Serves /ads.txt from the AdSense publisher id in NEXT_PUBLIC_ADSENSE_CLIENT.
export const dynamic = "force-static";

export function GET() {
  if (!ADSENSE_CLIENT) {
    return new Response("Not found", { status: 404 });
  }
  const pub = ADSENSE_CLIENT.replace(/^ca-/, "");
  return new Response(`google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
