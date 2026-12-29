"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";

import Container from "@/components/shared/Container";
import SectionTitle from "@/components/shared/SectionTitle";
import categoryService from "@/services/category.service";
import {
  getProducts,
  type Product,
} from "@/services/product.service";

const cardColors = [
  "bg-purple-100 dark:bg-purple-950/50",
  "bg-cyan-100 dark:bg-cyan-950/50",
  "bg-indigo-100 dark:bg-indigo-950/50",
  "bg-teal-100 dark:bg-teal-950/50",
];

export default function RecentlyAdded() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRecentlyAdded = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [productResponse, categoryResponse] = await Promise.all([
        getProducts({
          status: "published",
          page: 1,
          limit: 100,
        }),
        categoryService.getAllCategories(),
      ]);

      const categoryMap: Record<string, string> = {};

      categoryResponse.forEach((category) => {
        categoryMap[category._id] = category.name;
      });

      const sortedProducts = [...productResponse.products]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime(),
        )
        .slice(0, 4);

      setCategories(categoryMap);
      setProducts(sortedProducts);
    } catch (err) {
      console.error("Recently added products error:", err);
      setError("Unable to load recently added products.");
      toast.error("Failed to load recently added products.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecentlyAdded();
  }, [fetchRecentlyAdded]);

  const handleRetry = async () => {
    toast.info("Retrying to load recently added products...");
    await fetchRecentlyAdded();
  };

  const getAddedDate = (createdAt: string) => {
    const productDate = new Date(createdAt);
    const currentDate = new Date();
    const difference = currentDate.getTime() - productDate.getTime();

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    return days <= 0 ? "Just Added" : "Recently Added";
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#CFFAFE] py-20 sm:py-24 dark:bg-[#0B2028]">
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl dark:bg-cyan-700/10" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-purple-200/40 blur-3xl dark:bg-purple-700/10" />

      <Container>
        <div className="relative z-10">
          <SectionTitle
            title="Recently Added"
            subtitle="Discover fresh digital products recently published by our creative sellers."
          />

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-80 animate-pulse rounded-2xl bg-white/70 dark:bg-slate-800"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-200 bg-white p-8 text-center dark:border-red-900 dark:bg-slate-900">
              <AlertCircle className="mx-auto mb-3 h-10 w-10 text-red-500" />
              <p className="font-semibold text-red-600 dark:text-red-400">
                {error}
              </p>
              <button
                onClick={handleRetry}
                disabled={loading}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-2 text-sm font-semibold text-white hover:bg-cyan-700 disabled:opacity-50"
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-2xl border border-cyan-100 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
              <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">
                No recently added products yet.
              </p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                New products will appear here when sellers publish them.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product, index) => (
                <article
                  key={product._id}
                  className="group overflow-hidden rounded-2xl border border-cyan-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-900/10 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-cyan-700"
                >
                  <div
                    className={`relative flex h-44 items-center justify-center overflow-hidden ${cardColors[index % cardColors.length]}`}
                  >
                    {product.thumbnail ? (
                      <img
                        src={product.thumbnail}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <Sparkles className="h-16 w-16 text-cyan-600 dark:text-cyan-400" />
                    )}

                    <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 px-3 py-1 text-xs font-bold text-white shadow-md">
                      ✨ New
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                        {categories[product.category] || "Digital Product"}
                      </span>

                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {getAddedDate(product.createdAt)}
                      </span>
                    </div>

                    <h3 className="mt-3 min-h-12 font-bold text-slate-900 transition-colors group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-400">
                      {product.name}
                    </h3>

                    <div className="mt-4 flex items-center justify-between border-t border-cyan-100 pt-4 dark:border-slate-700">
                      <div>
                        {product.discountPrice &&
                        product.discountPrice < product.price ? (
                          <div className="flex flex-col">
                            <span className="text-xl font-extrabold text-purple-700 dark:text-purple-400">
                              ${product.discountPrice}
                            </span>
                            <span className="text-xs text-slate-400 line-through">
                              ${product.price}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xl font-extrabold text-purple-700 dark:text-purple-400">
                            ${product.price}
                          </span>
                        )}
                      </div>

                      <Link
                        href={`/products/${product._id}`}
                        className="rounded-lg border border-cyan-500 px-4 py-2 text-sm font-semibold text-cyan-700 transition-all hover:bg-cyan-600 hover:text-white dark:border-cyan-600 dark:text-cyan-400 dark:hover:bg-cyan-600 dark:hover:text-white"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              href="/explore?sort=newest"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-600 px-7 py-3 font-semibold text-white shadow-lg shadow-cyan-600/20 transition-all hover:-translate-y-1 hover:bg-cyan-700 hover:shadow-xl"
            >
              View All New Products →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}