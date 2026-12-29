"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import orderService from "@/services/order.service";

export default function CheckoutPage() {
  const { cartItems, cartTotal } = useCart();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleCheckout = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    const formData = new FormData(e.currentTarget);

    const firstName = String(formData.get("firstName") || "").trim();
    const lastName = String(formData.get("lastName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const address = String(formData.get("address") || "").trim();

    if (!firstName || !lastName || !email || !phone || !address) {
      toast.error("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const order = await orderService.createOrder({
        items: cartItems.map(({ product, quantity }) => ({
          product: product.id,
          quantity,
        })),
        shippingAddress: {
          name: `${firstName} ${lastName}`,
          email,
          phone,
          address,
          country: "Bangladesh",
        },
        paymentMethod: "stripe",
      });

      toast.success("Order created successfully!");

      router.push(`/payment?orderId=${encodeURIComponent(order._id)}`);
    } catch (error) {
      console.error("Checkout error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to create your order. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-background px-4 py-20">
        <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-10 text-center">
          <div className="text-6xl">🛒</div>
          <h1 className="mt-5 text-3xl font-bold">Your Cart Is Empty</h1>
          <p className="mt-3 text-muted-foreground">
            Please add some products before proceeding to checkout.
          </p>
          <Link
            href="/explore"
            className="mt-7 inline-block rounded-xl bg-brand-purple px-7 py-3 font-semibold text-white hover:bg-purple-700"
          >
            Explore Products →
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-purple">
            Secure Checkout
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">
            Complete Your Order
          </h1>
          <p className="mt-3 text-muted-foreground">
            Enter your information and review your order.
          </p>
        </div>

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
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-brand-purple"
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
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-brand-purple"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@email.com"
                    required
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-brand-purple"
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
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-brand-purple"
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
                    className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-brand-purple"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h2 className="text-xl font-bold">Payment Method</h2>

              <div className="mt-5 flex items-center gap-4 rounded-xl border border-brand-purple bg-brand-purple/5 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-purple text-2xl text-white">
                  💳
                </div>
                <div>
                  <h3 className="font-semibold">Stripe Secure Payment</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Continue to the payment page to proceed.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <aside className="h-fit rounded-2xl border border-border bg-card p-6">
            <h2 className="text-xl font-bold">Order Summary</h2>

            <div className="mt-6 space-y-5">
              {cartItems.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      unoptimized
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 text-sm font-semibold">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Quantity: {quantity}
                    </p>
                    <p className="mt-1 font-bold text-brand-purple">
                      ${(product.price * quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4 border-t border-border pt-5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Discount</span>
                <span>$0.00</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax</span>
                <span>$0.00</span>
              </div>

              <div className="flex justify-between border-t border-border pt-4 text-lg font-bold">
                <span>Total</span>
                <span className="text-brand-purple">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-7 w-full rounded-xl bg-brand-purple px-5 py-4 font-bold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Order..." : "Continue to Payment →"}
            </button>

            <Link
              href="/cart"
              className="mt-4 block text-center text-sm font-medium text-muted-foreground hover:text-brand-purple"
            >
              ← Back to Cart
            </Link>

            <p className="mt-5 text-center text-xs text-muted-foreground">
              🔒 Your information will be handled securely.
            </p>
          </aside>
        </form>
      </div>
    </main>
  );
}