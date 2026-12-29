"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import {
  CheckCircle2,
  Clock,
  Loader2,
  ShoppingBag,
} from "lucide-react";

import { useCart } from "@/context/CartContext";
import orderService from "@/services/order.service";
import paymentService from "@/services/payment.service";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const orderId = searchParams.get("orderId");
  const sessionId = searchParams.get("session_id");

  const { clearCart } = useCart();

  const [status, setStatus] = useState<
    "checking" | "paid" | "pending" | "error"
  >("checking");

  const toastShown = useRef(false);

  useEffect(() => {
    if (!orderId || !sessionId) {
      setStatus("error");

      if (!toastShown.current) {
        toastShown.current = true;
        toast.error(
          "Payment session or Order ID is missing. Unable to verify payment."
        );
      }

      return;
    }

    let active = true;
    let attempts = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    const showStatusToast = (
      type: "success" | "error" | "info",
      message: string
    ) => {
      if (toastShown.current) return;

      toastShown.current = true;

      if (type === "success") {
        toast.success(message);
      } else if (type === "error") {
        toast.error(message);
      } else {
        toast.info(message);
      }
    };

    const verifyPayment = async () => {
      try {
        // Verify Stripe Checkout Session with backend
        const verification =
          await paymentService.verifyCheckoutSession({
            sessionId,
          });

        if (!active) return;

        // Fetch latest order information
        const order = await orderService.getOrderById(orderId);

        if (!active) return;

        if (
          verification.orderId === orderId &&
          verification.paymentStatus === "paid" &&
          verification.status === "succeeded" &&
          order.paymentStatus === "paid"
        ) {
          clearCart();
          setStatus("paid");

          showStatusToast(
            "success",
            "Payment verified successfully! Thank you for shopping with PixelMart."
          );

          return;
        }

        attempts += 1;

        if (attempts < 6) {
          timeoutId = setTimeout(verifyPayment, 2000);
        } else {
          setStatus("pending");

          showStatusToast(
            "info",
            "Payment is still processing. Please check your order status."
          );
        }
      } catch (error) {
        if (!active) return;

        console.error("Payment verification error:", error);

        attempts += 1;

        if (attempts < 6) {
          timeoutId = setTimeout(verifyPayment, 2000);
        } else {
          setStatus("error");

          showStatusToast(
            "error",
            "Unable to verify your payment. Please check your order history."
          );
        }
      }
    };

    verifyPayment();

    return () => {
      active = false;
      clearTimeout(timeoutId);
    };
  }, [orderId, sessionId, clearCart]);

  if (status === "checking") {
    return (
      <div className="py-24 text-center">
        <Loader2 className="mx-auto mb-5 h-12 w-12 animate-spin text-purple-600" />

        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Verifying Your Payment
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Please wait while we confirm your payment.
        </p>
      </div>
    );
  }

  if (status === "paid") {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto mb-6 h-20 w-20 text-green-500" />

        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Payment Successful!
        </h1>

        <p className="mt-4 text-slate-600 dark:text-slate-400">
          Your payment has been confirmed. Thank you for shopping with
          PixelMart!
        </p>

        <p className="mt-3 text-sm text-slate-500">
          Order ID: {orderId}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/dashboard/buyer"
            className="rounded-xl bg-purple-700 px-6 py-3 font-semibold text-white transition hover:bg-purple-800"
          >
            View Dashboard
          </Link>

          <Link
            href="/explore"
            className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (status === "pending") {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <Clock className="mx-auto mb-6 h-20 w-20 text-amber-500" />

        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Payment Processing
        </h1>

        <p className="mt-4 text-slate-600 dark:text-slate-400">
          Your payment is not confirmed yet. Please check your order status
          before trying again.
        </p>

        <Link
          href="/dashboard/buyer"
          className="mt-8 inline-flex rounded-xl bg-purple-700 px-6 py-3 font-semibold text-white hover:bg-purple-800"
        >
          View My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <ShoppingBag className="mx-auto mb-6 h-16 w-16 text-red-500" />

      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        Unable to Verify Payment
      </h1>

      <p className="mt-4 text-slate-600 dark:text-slate-400">
        We could not verify this order. Please check your order history or
        contact support.
      </p>

      <button
        type="button"
        onClick={() => {
          toast.info("Redirecting to your dashboard...");
          router.push("/dashboard/buyer");
        }}
        className="mt-8 rounded-xl bg-purple-700 px-6 py-3 font-semibold text-white hover:bg-purple-800"
      >
        View Dashboard
      </button>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}