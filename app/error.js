"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 py-24 text-center">
      <p className="eyebrow mb-4">Something went wrong</p>
      <h1 className="font-serif text-4xl sm:text-6xl text-charcoal mb-5">
        An Unexpected Pause
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-taupe mb-9">
        We encountered an issue while rendering this page. Please try again or
        return to our homepage.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button type="button" onClick={() => reset()} className="btn-primary">
          Try Again
        </button>
        <Link href="/" className="btn-secondary">
          Go Home
        </Link>
      </div>
    </main>
  );
}
