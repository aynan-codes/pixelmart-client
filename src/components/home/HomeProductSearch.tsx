"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, X, Star, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { getProducts, type Product } from "@/services/product.service";
import categoryService from "@/services/category.service";

export default function HomeProductSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchCategories = async () => {
      try {
        const categoryList = await categoryService.getAllCategories();
        const categoryMap: Record<string, string> = {};

        categoryList.forEach((category) => {
          categoryMap[category._id] = category.name;
        });

        if (active) {
          setCategories(categoryMap);
        }
      } catch (err) {
        console.error("Category loading error:", err);
      }
    };

    fetchCategories();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const query = searchTerm.trim();

    if (!query) {
      setFilteredProducts([]);
      setLoading(false);
      setError("");
      return;
    }

    let cancelled = false;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getProducts({
          search: query,
          status: "published",
          page: 1,
          limit: 8,
        });

        if (!cancelled) {
          setFilteredProducts(response.products);
        }
      } catch (err) {
        console.error("Product search error:", err);

        if (!cancelled) {
          setError("Unable to search products. Please try again.");
          setFilteredProducts([]);
          toast.error("Product search failed. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchTerm]);

  return (
    <section className="bg-[#F5F0FF] py-16 dark:bg-[#211A35]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-purple-100 px-4 py-1.5 text-sm font-semibold text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">
            Find Your Product
          </span>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Search Digital Products
          </h2>

          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Search by product name and find exactly what you need.
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          <div className="flex items-center rounded-2xl border border-purple-200 bg-white px-4 shadow-lg shadow-purple-200/30 focus-within:border-purple-500 dark:border-slate-700 dark:bg-slate-900">
            <Search className="h-5 w-5 shrink-0 text-purple-600" />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search product by name..."
              className="h-14 w-full bg-transparent px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
                className="rounded-full p-2 text-slate-500 transition hover:bg-purple-100 hover:text-purple-700 dark:hover:bg-slate-700"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {searchTerm.trim() && (
          <div className="mt-10">
            {loading ? (
              <div className="flex flex-col items-center py-12">
                <Loader2 className="h-9 w-9 animate-spin text-purple-600" />
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  Searching products...
                </p>
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-dashed border-red-300 bg-white/70 py-12 text-center dark:border-red-900 dark:bg-slate-900/50">
                <p className="font-semibold text-red-600 dark:text-red-400">
                  {error}
                </p>
              </div>
            ) : filteredProducts.length > 0 ? (
              <>
                <h3 className="mb-6 text-lg font-semibold text-slate-900 dark:text-white">
                  Found {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "product" : "products"}
                </h3>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {filteredProducts.map((product) => (
                    <Link
                      key={product._id}
                      href={`/products/${product._id}`}
                      className="group overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-purple-100 dark:bg-slate-800">
                        {product.thumbnail ? (
                          <img
                            src={product.thumbnail}
                            alt={product.name}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-purple-400">
                            <Search size={40} />
                          </div>
                        )}
                      </div>

                      <div className="p-5">
                        <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">
                          {categories[product.category] || "Digital Product"}
                        </span>

                        <h4 className="mt-2 line-clamp-2 font-bold text-slate-900 dark:text-white">
                          {product.name}
                        </h4>

                        <div className="mt-3 flex items-center justify-between">
                          <div>
                            {product.discountPrice &&
                            product.discountPrice < product.price ? (
                              <div className="flex flex-col">
                                <span className="text-lg font-bold text-purple-700 dark:text-purple-400">
                                  ${product.discountPrice}
                                </span>

                                <span className="text-xs text-slate-400 line-through">
                                  ${product.price}
                                </span>
                              </div>
                            ) : (
                              <span className="text-lg font-bold text-purple-700 dark:text-purple-400">
                                ${product.price}
                              </span>
                            )}
                          </div>

                          <span className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                            <Star
                              size={15}
                              className="fill-yellow-400 text-yellow-400"
                            />
                            {product.averageRating ?? 0}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-purple-300 bg-white/70 py-12 text-center dark:border-slate-700 dark:bg-slate-900/50">
                <Search className="mx-auto mb-3 h-9 w-9 text-purple-400" />

                <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                  No products found
                </h3>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Try searching with a different product name.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}