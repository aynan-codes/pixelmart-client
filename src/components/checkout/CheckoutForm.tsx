"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/context/CartContext";
import OrderSummary from "./OrderSummary";

export default function CheckoutForm() {
  const { cartItems } = useCart();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleCheckout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    const formData = new FormData(event.currentTarget);

    const firstName = String(formData.get("firstName") || "").trim();
    const lastName = String(formData.get("lastName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const address = String(formData.get("address") || "").trim();

    if (!firstName || !lastName || !email || !phone || !address) {
      toast.error("Please complete all customer information.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const customerInfo = {
        firstName,
        lastName,
        email,
        phone,
        address,
      };

      sessionStorage.setItem(
        "pixelmart-checkout",
        JSON.stringify(customerInfo),
      );

      toast.success("Customer information submitted!");

      router.push("/payment");
    } catch {
      toast.error("Unable to save checkout information.");
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleCheckout}
      className="grid gap-8 lg:grid-cols-3"
    >
      <section className="space-y-6 lg:col-span-2">
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
          <h2 className="text-xl font-bold">Customer Information</h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Provide your details for order confirmation.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="firstName"
                className="mb-2 block text-sm font-medium"
              >
                First Name
              </label>

              <input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="Enter first name"
                required
                autoComplete="given-name"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-purple"
              />
            </div>

            <div>
              <label
                htmlFor="lastName"
                className="mb-2 block text-sm font-medium"
              >
                Last Name
              </label>

              <input
                id="lastName"
                name="lastName"
                type="text"
                placeholder="Enter last name"
                required
                autoComplete="family-name"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-purple"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-email"
                className="mb-2 block text-sm font-medium"
              >
                Email Address
              </label>

              <input
                id="checkout-email"
                name="email"
                type="email"
                placeholder="example@email.com"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-purple"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium"
              >
                Phone Number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter phone number"
                required
                autoComplete="tel"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-purple"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="address"
                className="mb-2 block text-sm font-medium"
              >
                Billing Address
              </label>

              <textarea
                id="address"
                name="address"
                rows={3}
                placeholder="Enter your address"
                required
                autoComplete="street-address"
                className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-purple"
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
          <h2 className="text-xl font-bold">Payment Method</h2>

          <div className="mt-5 flex items-center gap-4 rounded-xl border border-brand-purple bg-brand-purple/5 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-purple text-white">
              <CreditCard size={25} />
            </div>

            <div>
              <h3 className="font-semibold">
                Stripe Secure Payment
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Continue to the payment page to proceed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-fit space-y-5">
        <OrderSummary />

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-purple px-5 py-4 font-bold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 size={19} className="animate-spin" />
              Processing...
            </>
          ) : (
            "Continue to Payment →"
          )}
        </button>
      </div>
    </form>
  );
}