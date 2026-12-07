/**
 * The AdSense snippet. React moves async scripts into <head>.
 * Render this on public pages only, never on the signed-in workspace.
 */
export function AdSenseScript() {
  return (
    <script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7032805300320761"
      crossOrigin="anonymous"
    />
  );
}
