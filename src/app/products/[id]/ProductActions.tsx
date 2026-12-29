"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart, type CartProduct } from "@/context/CartContext";

export default function ProductActions({
  product,
}: {
  product: CartProduct;
}) {
  const { addToCart } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  const handleBuyNow = () => {
    addToCart(product);
    router.push("/checkout");
  };

  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      <button
        type="button"
        onClick={handleAddToCart}
        className="w-full rounded-xl border-2 border-brand-purple px-6 py-4 font-bold text-brand-purple transition hover:bg-brand-purple/10"
      >
        {added ? "✓ Added to Cart" : "🛒 Add to Cart"}
      </button>

      <button
        type="button"
        onClick={handleBuyNow}
        className="w-full rounded-xl bg-brand-purple px-6 py-4 font-bold text-white shadow-lg shadow-brand-purple/20 transition hover:-translate-y-1 hover:bg-purple-700 hover:shadow-xl"
      >
        Buy Now →
      </button>
    </div>
  );
}