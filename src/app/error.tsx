"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <h1 className="text-6xl font-extrabold text-primary">Oops!</h1>

      <h2 className="mt-5 text-2xl font-bold">
        Something Went Wrong
      </h2>

      <p className="mt-3 max-w-md text-muted-foreground">
        An unexpected error occurred. Please try again.
      </p>

      <div className="mt-7 flex gap-4">
        <button
          onClick={() => reset()}
          className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground"
        >
          Try Again
        </button>

        <Link
          href="/"
          className="rounded-lg border border-border px-6 py-3 font-semibold"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}