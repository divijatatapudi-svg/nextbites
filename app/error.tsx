"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="state-page">
      <section className="state-panel" role="alert">
        <h1>Something went wrong</h1>
        <p>We couldn&apos;t load this page. Please try again.</p>
        <button className="state-link state-button" onClick={reset} type="button">
          Try again
        </button>
      </section>
    </main>
  );
}
