"use client";

import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center px-6">
      <div className="well grained flex w-full max-w-md flex-col items-center gap-6 p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-pill bg-paper-3 font-display text-2xl text-error">
          !
        </div>
        <div>
          <h2 className="mb-2 text-title">Something went wrong</h2>
          <p className="text-sm text-muted">An unexpected error occurred. Please try again.</p>
        </div>
        <button type="button" onClick={reset} className="btn">
          Try again
        </button>
      </div>
    </div>
  );
}
