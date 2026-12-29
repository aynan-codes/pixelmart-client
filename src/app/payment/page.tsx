"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Loader2,
  LockKeyhole,
  CreditCard,
} from "lucide-react";
import { toast } from "sonner";

import paymentService from "@/services/payment.service";
import orderService from "@/services/order.service";

function PaymentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const orderId = searchParams.get("orderId");

  const [amount, setAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) {
      const message = "Order ID is missing. Please checkout again.";
      setError(message);
      setLoading(false);
      toast.error(message);
      return;
    }

    let active = true;

    const initializePayment = async () => {
      try {
        const order = await orderService.getOrderById(orderId);

        if (!active) return;

        setAmount(order.total);
      } catch (err) {
        if (!active) return;

        const message =
          err instanceof Error
            ? err.message
            : "Unable to load order details.";

        setError(message);
        toast.error(message);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    initializePayment();

    return () => {
      active = false;
    };
  }, [orderId]);

  const handlePayment = async () => {
    if (!orderId || paymentLoading) return;

    setPaymentLoading(true);

    try {
      const response =
        await paymentService.createCheckoutSession({ orderId });

      if (!response.url) {
        throw new Error("Unable to create Stripe Checkout session.");
      }

      // Redirect buyer to Stripe Hosted Checkout
      window.location.href = response.url;
    } catch (err) {
      console.error("Stripe Checkout error:", err);

      const message =
        err instanceof Error
          ? err.message
          : "Unable to start payment. Please try again.";

      toast.error(message);
      setPaymentLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950">
          <p className="font-semibold text-red-600 dark:text-red-400">
            {error}
          </p>

          <button
            type="button"
            onClick={() => router.push("/checkout")}
            className="mt-6 rounded-xl bg-purple-700 px-6 py-3 font-semibold text-white transition hover:bg-purple-800"
          >
            Back to Checkout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
          <CreditCard className="h-8 w-8" />
        </div>

        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Secure Checkout
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Complete your purchase securely with Stripe.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-5 dark:border-slate-700">
          <span className="text-slate-600 dark:text-slate-300">
            Order Amount
          </span>

          <span className="text-2xl font-bold text-slate-900 dark:text-white">
            ${amount.toFixed(2)}
          </span>
        </div>

        <button
          type="button"
          onClick={handlePayment}
          disabled={paymentLoading || amount <= 0}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 px-6 py-4 font-semibold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {paymentLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Redirecting to Stripe...
            </>
          ) : (
            <>
              <LockKeyhole className="h-5 w-5" />
              Pay Now
            </>
          )}
        </button>

        <p className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">
          Secure payment powered by Stripe Test Mode.
        </p>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
        </div>
      }
    >
      <PaymentContent />
    </Suspense>
  );
}