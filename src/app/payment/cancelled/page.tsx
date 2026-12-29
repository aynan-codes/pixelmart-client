"use client";

import { Suspense, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { AlertCircle, Loader2 } from "lucide-react";

function PaymentCancelledContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  const toastShown = useRef(false);

  useEffect(() => {
    if (!toastShown.current) {
      toastShown.current = true;
      toast.info(
        "Payment was cancelled. No payment has been completed."
      );
    }
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <div className="w-full max-w-xl rounded-3xl border border-border bg-card p-8 text-center shadow-xl md:p-12">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-900/30">
          <AlertCircle className="h-14 w-14" />
        </div>

        <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
          Payment Cancelled
        </p>

        <h1 className="mt-3 text-3xl font-bold md:text-4xl">
          Payment Was Cancelled
        </h1>

        <p className="mx-auto mt-5 max-w-md leading-7 text-muted-foreground">
          You cancelled the payment process before completing your purchase.
          No successful payment has been recorded. You can return to checkout
          and try again.
        </p>

        {orderId && (
          <p className="mt-4 text-sm text-muted-foreground">
            Order ID: {orderId}
          </p>
        )}

        <div className="mt-8 rounded-2xl border border-border bg-background p-5 text-left">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Order Status
            </span>

            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
              Pending
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Payment Status
            </span>

            <span className="font-semibold text-amber-600">
              Not Completed
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {orderId ? (
            <Link
              href={`/payment?orderId=${encodeURIComponent(orderId)}`}
              onClick={() =>
                toast.info("Redirecting to payment page...")
              }
              className="rounded-xl bg-brand-purple px-6 py-4 font-bold text-white transition hover:bg-purple-700"
            >
              Continue Payment →
            </Link>
          ) : (
            <Link
              href="/dashboard/buyer"
              onClick={() =>
                toast.info("Redirecting to your dashboard...")
              }
              className="rounded-xl bg-brand-purple px-6 py-4 font-bold text-white transition hover:bg-purple-700"
            >
              View My Orders →
            </Link>
          )}

          <Link
            href="/explore"
            onClick={() => toast.info("Opening products...")}
            className="rounded-xl border border-border px-6 py-4 font-bold transition hover:bg-accent"
          >
            Explore Products
          </Link>
        </div>

        <p className="mt-8 text-xs text-muted-foreground">
          Thank you for visiting PixelMart.
        </p>
      </div>
    </main>
  );
}

export default function PaymentCancelledPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
        </div>
      }
    >
      <PaymentCancelledContent />
    </Suspense>
  );
}