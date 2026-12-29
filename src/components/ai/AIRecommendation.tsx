"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, RefreshCw, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import aiService, { type AIProduct } from "@/services/ai.service";
import formatPrice from "@/utils/formatPrice";

export default function AIRecommendation() {
  const [products, setProducts] = useState<AIProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const getRecommendations = async () => {
    if (loading) return;

    try {
      setLoading(true);

      const response = await aiService.sendAIMessage(
        "Recommend some of the best available digital products from PixelMart. Give me a helpful selection with brief explanations.",
      );

      const recommendations = response.products || [];

      setProducts(recommendations);
      setHasGenerated(true);

      if (recommendations.length > 0) {
        toast.success(
          `${recommendations.length} product recommendations found!`,
        );
      } else {
        toast.info("No product recommendations found.");
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to get recommendations.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 via-white to-cyan-50 p-6 dark:border-purple-900 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2 text-purple-600 dark:text-purple-400">
            <Sparkles size={20} />
            <span className="text-sm font-semibold">
              Powered by PixelMart AI
            </span>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Discover Your Next Favorite Product
          </h2>

          <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Let our AI assistant find useful digital products for you.
          </p>
        </div>

        <button
          type="button"
          onClick={getRecommendations}
          disabled={loading}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <RefreshCw size={17} className="animate-spin" />
              Finding Products...
            </>
          ) : (
            <>
              <Sparkles size={17} />
              {hasGenerated
                ? "Refresh Recommendations"
                : "Get Recommendations"}
            </>
          )}
        </button>
      </div>

      {products.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <article
              key={`${product.name}-${index}`}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white">
                {product.name}
              </h3>

              <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">
                {product.description}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="font-bold text-purple-600 dark:text-purple-400">
                  {formatPrice(product.price)}
                </span>

                <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                  {product.category}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {hasGenerated && products.length === 0 && (
        <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">
          No recommendations are available right now.
        </p>
      )}

      <div className="mt-6">
        <Link
          href="/explore"
          onClick={() => toast.info("Opening all products...")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 transition hover:text-purple-700 dark:text-purple-400"
        >
          Explore All Products
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}