"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";

interface OrderSummaryProps {
  showItems?: boolean;
}

export default function OrderSummary({
  showItems = true,
}: OrderSummaryProps) {
  const { cartItems, cartTotal } = useCart();

  return (
    <aside className="h-fit rounded-2xl border border-border bg-card p-6">
      <h2 className="text-xl font-bold">Order Summary</h2>

      {showItems && (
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
      )}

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
    </aside>
  );
}