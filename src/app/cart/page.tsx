"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
  } = useCart();

  const handleRemove = (productId: string, productName: string) => {
    try {
      removeFromCart(productId);
      toast.success(`${productName} removed from cart`);
    } catch {
      toast.error("Failed to remove product from cart");
    }
  };

  const handleQuantity = (
    productId: string,
    quantity: number,
    productName: string,
  ) => {
    if (quantity < 1) {
      toast.error("Quantity must be at least 1");
      return;
    }

    try {
      updateQuantity(productId, quantity);
      toast.success(`${productName} quantity updated`);
    } catch {
      toast.error("Failed to update product quantity");
    }
  };

  const handleClearCart = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is already empty");
      return;
    }

    try {
      clearCart();
      toast.success("All products removed from cart");
    } catch {
      toast.error("Failed to clear your cart");
    }
  };

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-purple">
            Your Shopping Cart
          </p>
          <h1 className="text-3xl font-bold md:text-4xl">Shopping Cart</h1>
          <p className="mt-2 text-muted-foreground">
            Review your selected digital products.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card px-6 py-20 text-center">
            <div className="mb-5 text-6xl">🛒</div>
            <h2 className="text-2xl font-bold">Your cart is empty</h2>
            <p className="mt-3 text-muted-foreground">
              You haven't added any products yet.
            </p>
            <Link
              href="/explore"
              className="mt-7 inline-flex rounded-xl bg-brand-purple px-7 py-3 font-semibold text-white transition hover:bg-purple-700"
            >
              Explore Products →
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-5 lg:col-span-2">
              {cartItems.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5 sm:flex-row"
                >
                  <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:w-48">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      unoptimized
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 192px"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-sm font-medium text-brand-purple">
                        {product.category}
                      </p>
                      <h2 className="mt-1 text-xl font-bold">
                        {product.name}
                      </h2>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Seller: {product.seller}
                      </p>
                      <p className="mt-2 text-lg font-bold">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center rounded-lg border border-border">
                        <button
                          type="button"
                          onClick={() =>
                            handleQuantity(
                              product.id,
                              quantity - 1,
                              product.name,
                            )
                          }
                          disabled={quantity <= 1}
                          className="px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>

                        <span className="min-w-10 text-center font-semibold">
                          {quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            handleQuantity(
                              product.id,
                              quantity + 1,
                              product.name,
                            )
                          }
                          className="px-4 py-2"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleRemove(product.id, product.name)
                        }
                        className="text-sm font-semibold text-red-500 transition hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={handleClearCart}
                className="text-sm font-semibold text-red-500 hover:text-red-600"
              >
                Clear Entire Cart
              </button>
            </div>

            <aside className="h-fit rounded-2xl border border-border bg-card p-6">
              <h2 className="text-xl font-bold">Order Summary</h2>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Products</span>
                  <span>{cartItems.length}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Discount</span>
                  <span>$0.00</span>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-brand-purple">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-7 flex w-full justify-center rounded-xl bg-brand-purple px-5 py-4 font-bold text-white transition hover:bg-purple-700"
              >
                Proceed to Checkout →
              </Link>

              <Link
                href="/explore"
                className="mt-4 block text-center text-sm font-medium text-muted-foreground hover:text-brand-purple"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}