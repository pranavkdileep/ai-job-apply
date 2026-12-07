import { cookies } from "next/headers";
import { AdSenseScript } from "@/components/adsense";
import { HomeApp } from "@/components/home-app";
import { Landing } from "@/components/landing";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const rawError = params.auth_error;
  const authError = (Array.isArray(rawError) ? rawError[0] : rawError) ?? null;

  const cookieStore = await cookies();
  const hasSessionCookie = Boolean(cookieStore.get("session_id")?.value);

  // Returning users: confirm the session on the client and show the workspace.
  // No ads are ever loaded on this branch.
  if (hasSessionCookie) {
    return <HomeApp initialError={authError} />;
  }

  // Everyone else (visitors, crawlers, the AdSense reviewer) gets the full
  // landing page in the server-rendered HTML.
  return (
    <>
      <Landing authError={authError} />
      <AdSenseScript />
    </>
  );
}
