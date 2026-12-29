"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";

import Container from "@/components/shared/Container";
import SectionTitle from "@/components/shared/SectionTitle";
import { getProducts, type Product } from "@/services/product.service";
import categoryService, { type Category } from "@/services/category.service";
import { Flame, Loader2, Package } from "lucide-react";

const cardColors = [
  "bg-purple-100 dark:bg-purple-950/50",
  "bg-cyan-100 dark:bg-cyan-950/50",
  "bg-indigo-100 dark:bg-indigo-950/50",
  "bg-fuchsia-100 dark:bg-fuchsia-950/50",
];

export default function TrendingProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchTrendingProducts = async () => {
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

        if (!active) return;

        const trending = [...productResponse.products]
          .sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0))
          .slice(0, 4);

        setProducts(trending);
        setCategories(categoryResponse);
      } catch (err) {
        console.error("Trending products loading error:", err);

        if (active) {
          setError("Unable to load trending products.");
          toast.error("Failed to load trending products.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchTrendingProducts();

    return () => {
      active = false;
    };
  }, []);

  const getCategoryName = (categoryId: string) => {
    return (
      categories.find((category) => category._id === categoryId)?.name ||
      "Digital Product"
    );
  };

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 dark:bg-slate-950">
      <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-cyan-100/60 blur-3xl dark:bg-cyan-900/10" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-purple-100/60 blur-3xl dark:bg-purple-900/10" />

      <Container>
        <div className="relative z-10">
          <SectionTitle
            title="Trending Products"
            subtitle="Discover the digital products that creators and customers love the most."
          />

          {loading && (
            <div className="flex flex-col items-center justify-center py-16">
              <Loader2 className="h-10 w-10 animate-spin text-purple-600" />
              <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-300">
                Loading trending products...
              </p>
            </div>
          )}

          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-10 text-center dark:border-red-400/20 dark:bg-red-950/20">
              <p className="font-semibold text-red-600 dark:text-red-400">
                {error}
              </p>
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product, index) => {
                const price = product.discountPrice ?? product.price;

                return (
                  <article
                    key={product._id}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-900/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-purple-700"
                  >
                    <Link
                      href={`/products/${product._id}`}
                      className={`relative block h-44 overflow-hidden ${cardColors[index % cardColors.length]}`}
                    >
                      <img
                        src={product.thumbnail || "/placeholder.png"}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <span className="absolute left-4 top-4 rounded-full border border-purple-100 bg-white px-3 py-1 text-xs font-bold text-purple-700 shadow-sm dark:border-purple-800 dark:bg-slate-900 dark:text-purple-300">
                        #{index + 1} Trending
                      </span>
                    </Link>

                    <div className="p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                        {getCategoryName(product.category)}
                      </p>

                      <Link href={`/products/${product._id}`}>
                        <h3 className="mt-2 min-h-12 font-bold text-slate-900 transition-colors group-hover:text-purple-700 dark:text-white dark:group-hover:text-purple-400">
                          {product.name}
                        </h3>
                      </Link>

                      <div className="mt-4 flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                          <Flame size={16} className="text-orange-500" />
                          {product.salesCount || 0} sales
                        </span>

                        <div className="flex items-center gap-2">
                          <span className="text-xl font-extrabold text-purple-700 dark:text-purple-400">
                            ${price}
                          </span>

                          {product.discountPrice &&
                            product.discountPrice < product.price && (
                              <span className="text-xs text-slate-400 line-through">
                                ${product.price}
                              </span>
                            )}
                        </div>
                      </div>

                      <Link
                        href={`/products/${product._id}`}
                        className="mt-5 block rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-md shadow-purple-500/20 transition-all hover:-translate-y-0.5 hover:from-violet-700 hover:to-purple-700 hover:shadow-lg"
                      >
                        View Product →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="rounded-2xl border border-purple-200 bg-purple-50 px-6 py-14 text-center dark:border-purple-900 dark:bg-purple-950/20">
              <Package className="mx-auto h-12 w-12 text-purple-400" />

              <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                No Trending Products Yet
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Trending products will appear here when available.
              </p>
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-6 py-3 font-semibold text-purple-700 transition-all hover:border-purple-400 hover:bg-purple-100 hover:text-purple-900 dark:border-purple-800 dark:bg-purple-950/40 dark:text-purple-300 dark:hover:bg-purple-900/50"
            >
              Discover More Trending Products →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}