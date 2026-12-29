"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "@/components/shared/Container";
import SectionTitle from "@/components/shared/SectionTitle";
import { getProducts, type Product } from "@/services/product.service";
import categoryService, { type Category } from "@/services/category.service";
import { Star, Heart, Loader2, Package } from "lucide-react";
import { toast } from "sonner";

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const [productResult, categoryResult] = await Promise.allSettled([
          getProducts({
            isFeatured: true,
            status: "published",
            page: 1,
            limit: 4,
          }),
          categoryService.getAllCategories(),
        ]);

        if (!active) return;

        // Product API is required
        if (productResult.status === "rejected") {
          throw productResult.reason;
        }

        // Show products even if Category API fails
        setProducts(productResult.value.products);

        if (categoryResult.status === "fulfilled") {
          setCategories(categoryResult.value);
        } else {
          setCategories([]);

          console.warn(
            "Featured Products: Category API failed.",
            categoryResult.reason,
          );
        }
      } catch (err) {
        console.error("Featured products loading error:", err);

        if (active) {
          setError("Unable to load featured products.");
          toast.error("Failed to load featured products.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchFeaturedProducts();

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
    <section className="relative isolate overflow-hidden bg-[#F3E8FF] py-20 sm:py-24 dark:bg-[#171126]">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-purple-300/40 blur-3xl dark:bg-purple-700/20" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-200/50 blur-3xl dark:bg-cyan-700/10" />

      <Container>
        <div className="relative z-10">
          <SectionTitle
            title="Featured Products"
            subtitle="Explore handpicked digital products created by talented designers and creators."
          />

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-16">
              <Loader2 className="h-10 w-10 animate-spin text-purple-600" />
              <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-300">
                Loading featured products...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-white p-10 text-center dark:border-red-400/20 dark:bg-slate-900">
              <p className="font-semibold text-red-600 dark:text-red-400">
                {error}
              </p>
            </div>
          )}

          {/* Products */}
          {!loading && !error && products.length > 0 && (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => {
                const price = product.discountPrice ?? product.price;

                const hasDiscount =
                  product.discountPrice !== undefined &&
                  product.discountPrice < product.price;

                return (
                  <article
                    key={product._id}
                    className="group overflow-hidden rounded-2xl border border-purple-200/80 bg-white shadow-md shadow-purple-900/5 transition-all duration-300 hover:-translate-y-2 hover:border-purple-400 hover:shadow-xl hover:shadow-purple-900/10 dark:border-purple-900/60 dark:bg-slate-900 dark:shadow-black/20"
                  >
                    {/* Product Image */}
                    <div className="relative h-56 overflow-hidden bg-purple-100 dark:bg-slate-800">
                      <Link
                        href={`/products/${product._id}`}
                        className="block h-full w-full"
                      >
                        <img
                          src={product.thumbnail || "/placeholder.png"}
                          alt={product.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </Link>

                      <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-3 py-1.5 text-xs font-bold text-white shadow-md">
                        Featured
                      </span>

                      <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-purple-600 shadow-md backdrop-blur-sm dark:bg-slate-900/90 dark:text-purple-400">
                        <Heart size={19} />
                      </div>
                    </div>

                    {/* Product Information */}
                    <div className="p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                        {getCategoryName(product.category)}
                      </p>

                      <Link href={`/products/${product._id}`}>
                        <h3 className="mt-2 min-h-12 text-base font-bold leading-6 text-slate-900 transition-colors group-hover:text-purple-700 dark:text-white dark:group-hover:text-purple-400">
                          {product.name}
                        </h3>
                      </Link>

                      <div className="mt-3 flex items-center gap-2">
                        <Star
                          size={16}
                          className="fill-amber-400 text-amber-400"
                        />

                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {Number(product.averageRating || 0).toFixed(1)}
                        </span>

                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          ({product.salesCount || 0} sales)
                        </span>
                      </div>

                      {/* Price and Details */}
                      <div className="mt-5 flex items-center justify-between border-t border-purple-100 pt-4 dark:border-slate-700">
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Price
                          </p>

                          <div className="flex items-center gap-2">
                            <p className="text-2xl font-extrabold text-purple-700 dark:text-purple-400">
                              ${price}
                            </p>

                            {hasDiscount && (
                              <span className="text-sm text-slate-400 line-through">
                                ${product.price}
                              </span>
                            )}
                          </div>
                        </div>

                        <Link
                          href={`/products/${product._id}`}
                          className="rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-500/20 transition-all hover:-translate-y-0.5 hover:from-violet-700 hover:to-purple-700 hover:shadow-lg"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && products.length === 0 && (
            <div className="rounded-2xl border border-purple-200 bg-white px-6 py-14 text-center dark:border-purple-900/60 dark:bg-slate-900">
              <Package className="mx-auto h-12 w-12 text-purple-400" />

              <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                No Featured Products Yet
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Featured products will appear here when available.
              </p>
            </div>
          )}

          {/* Explore All */}
          <div className="mt-12 text-center">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-purple-500/20 transition-all hover:-translate-y-1 hover:from-violet-700 hover:to-cyan-700 hover:shadow-xl"
            >
              Explore All Products →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}