"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { toast } from "sonner";

export default function PaymentFailedPage() {
  const toastShown = useRef(false);

  useEffect(() => {
    if (!toastShown.current) {
      toastShown.current = true;
      toast.error("Payment failed! Please try again.");
    }
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <div className="w-full max-w-xl rounded-3xl border border-border bg-card p-8 text-center shadow-xl md:p-12">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-100 text-5xl text-red-600 dark:bg-red-900/30">
          ✕
        </div>

        <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
          Payment Failed
        </p>

        <h1 className="mt-3 text-3xl font-bold md:text-4xl">
          Oops! Payment Unsuccessful
        </h1>

        <p className="mx-auto mt-5 max-w-md leading-7 text-muted-foreground">
          Unfortunately, your payment could not be completed. Don't worry!
          Your selected products are still in your cart. Please try again.
        </p>

        <div className="mt-8 rounded-2xl border border-border bg-background p-5 text-left">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Order Status</span>
            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700 dark:bg-red-900/30 dark:text-red-400">
              Failed
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Payment Status
            </span>
            <span className="font-semibold text-red-500">Unsuccessful</span>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Link
            href="/payment"
            onClick={() => toast.info("Redirecting to payment page...")}
            className="rounded-xl bg-brand-purple px-6 py-4 font-bold text-white transition hover:bg-purple-700"
          >
            Try Again →
          </Link>

          <Link
            href="/cart"
            onClick={() => toast.info("Redirecting to your cart...")}
            className="rounded-xl border border-border px-6 py-4 font-bold transition hover:bg-accent"
          >
            Back to Cart
          </Link>
        </div>

        <p className="mt-8 text-xs text-muted-foreground">
          Need help? Contact our support team.
        </p>
      </div>
    </main>
  );
}