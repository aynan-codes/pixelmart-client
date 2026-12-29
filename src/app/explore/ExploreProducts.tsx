"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Container from "@/components/shared/Container";
import categoryService, { type Category } from "@/services/category.service";
import { getProducts, type Product } from "@/services/product.service";
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  Package,
  Star,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Loader2,
} from "lucide-react";

const PRODUCTS_PER_PAGE = 8;

export default function ExploreProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(50);
  const [sort, setSort] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [productResponse, categoryResponse] = await Promise.all([
          getProducts({
            page: 1,
            limit: 100,
            status: "published",
          }),
          categoryService.getAllCategories(),
        ]);

        if (!active) return;

        setProducts(productResponse.products);
        setCategories(categoryResponse);
      } catch (err) {
        console.error("Explore data loading error:", err);

        if (active) {
          setError("Unable to load products. Please try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      active = false;
    };
  }, []);

  const categoryMap = useMemo(() => {
    return new Map(categories.map((item) => [item._id, item.name]));
  }, [categories]);

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const categoryName =
        categoryMap.get(product.category) || product.category;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        categoryName.toLowerCase().includes(search.toLowerCase()) ||
        product.tags?.some((tag) =>
          tag.toLowerCase().includes(search.toLowerCase()),
        );

      const matchesCategory =
        category === "All" || product.category === category;

      const price = product.discountPrice ?? product.price;
      const matchesPrice = price <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sort === "low-high") {
      result.sort(
        (a, b) =>
          (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price),
      );
    } else if (sort === "high-low") {
      result.sort(
        (a, b) =>
          (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price),
      );
    } else if (sort === "rating") {
      result.sort((a, b) => b.averageRating - a.averageRating);
    }

    return result;
  }, [products, search, category, maxPrice, sort, categoryMap]);

  const totalPages = Math.ceil(
    filteredProducts.length / PRODUCTS_PER_PAGE,
  );

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE,
  );

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setMaxPrice(50);
    setSort("default");
    setCurrentPage(1);
  }

  function getCategoryName(categoryId: string) {
    return categoryMap.get(categoryId) || categoryId;
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#0F172A]">
      {/* Hero Section */}
      <section className="bg-[#EDE9FE] py-16 dark:bg-[#211A35] sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/70 px-4 py-2 text-sm font-semibold text-purple-700 shadow-sm dark:border-purple-400/20 dark:bg-white/5 dark:text-purple-300">
              <Sparkles size={16} />
              Discover Something Amazing
            </span>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Explore Digital
              <span className="block bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] bg-clip-text text-transparent">
                Products
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
              Discover premium templates, creative graphics, UI kits and
              digital resources created by talented creators.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <div className="rounded-2xl border border-purple-200 bg-white/80 px-5 py-3 shadow-sm dark:border-purple-400/20 dark:bg-white/5">
                <p className="text-2xl font-extrabold text-purple-700 dark:text-purple-300">
                  {loading ? "..." : products.length}
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Digital Products
                </p>
              </div>

              <div className="rounded-2xl border border-cyan-200 bg-white/80 px-5 py-3 shadow-sm dark:border-cyan-400/20 dark:bg-white/5">
                <p className="text-2xl font-extrabold text-cyan-700 dark:text-cyan-300">
                  {loading ? "..." : categories.length}
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Categories
                </p>
              </div>

              <div className="rounded-2xl border border-pink-200 bg-white/80 px-5 py-3 shadow-sm dark:border-pink-400/20 dark:bg-white/5">
                <p className="text-2xl font-extrabold text-pink-700 dark:text-pink-300">
                  Real
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Marketplace Products
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Search and Filters */}
      <section className="bg-[#CFFAFE] py-12 dark:bg-[#0B2028] sm:py-16">
        <Container>
          <div className="mb-8 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
              Find Your Perfect Product
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">
              Search & Filter
            </h2>

            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Use the filters below to find exactly what you need.
            </p>
          </div>

          <div className="rounded-3xl border border-cyan-200 bg-white p-5 shadow-xl shadow-cyan-900/5 dark:border-cyan-400/20 dark:bg-[#132B35] sm:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                <SlidersHorizontal size={21} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  Product Filters
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Customize your product search
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {/* Search */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Search Products
                </label>

                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="search"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Search products..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 dark:border-white/10 dark:bg-[#0F2630] dark:text-white"
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Category
                </label>

                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500 dark:border-white/10 dark:bg-[#0F2630] dark:text-white"
                >
                  <option value="All">All Categories</option>

                  {categories.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sorting */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Sort Products
                </label>

                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500 dark:border-white/10 dark:bg-[#0F2630] dark:text-white"
                >
                  <option value="default">Default Sorting</option>
                  <option value="low-high">Price: Low to High</option>
                  <option value="high-low">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

              {/* Reset */}
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-purple-500/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-purple-500/30"
                >
                  <RotateCcw size={17} />
                  Reset Filters
                </button>
              </div>
            </div>

            {/* Price Range */}
            <div className="mt-7 rounded-2xl bg-cyan-50 p-5 dark:bg-[#0F2630]">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label
                  htmlFor="price-filter"
                  className="text-sm font-bold text-slate-800 dark:text-white"
                >
                  Maximum Price
                </label>

                <span className="rounded-lg bg-white px-3 py-1.5 text-sm font-extrabold text-cyan-700 shadow-sm dark:bg-white/10 dark:text-cyan-300">
                  ${maxPrice}
                </span>
              </div>

              <input
                id="price-filter"
                type="range"
                min="5"
                max="50"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="w-full cursor-pointer accent-cyan-600"
              />

              <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>$5</span>
                <span>$50</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Products Section */}
      <section className="bg-[#FFF1E6] py-14 dark:bg-[#241B27] sm:py-20">
        <Container>
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-orange-700 dark:text-orange-300">
                Our Collection
              </span>

              <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                Discover Products
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                Explore carefully selected digital products and find
                resources to bring your creative ideas to life.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start rounded-2xl border border-orange-200 bg-white px-4 py-3 shadow-sm dark:border-orange-400/20 dark:bg-white/5 sm:self-auto">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-700 dark:bg-orange-400/10 dark:text-orange-300">
                <Package size={21} />
              </div>

              <div>
                <p className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {filteredProducts.length}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Products Found
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-orange-200 pb-5 dark:border-white/10">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Showing{" "}
              {filteredProducts.length === 0 ? 0 : startIndex + 1}–
              {Math.min(
                startIndex + PRODUCTS_PER_PAGE,
                filteredProducts.length,
              )}{" "}
              of {filteredProducts.length} products
            </p>

            <p className="text-sm font-semibold text-orange-700 dark:text-orange-300">
              {products.length} products available
            </p>
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-10 w-10 animate-spin text-purple-600" />
              <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-300">
                Loading products...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center dark:border-red-400/20 dark:bg-red-400/10">
              <p className="font-semibold text-red-600 dark:text-red-300">
                {error}
              </p>

              <button
                onClick={() => window.location.reload()}
                className="mt-4 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Product Grid */}
          {!loading && !error && visibleProducts.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleProducts.map((product) => {
                const categoryName = getCategoryName(product.category);
                const price = product.discountPrice ?? product.price;

                return (
                  <article
                    key={product._id}
                    className="group overflow-hidden rounded-2xl border border-white bg-white shadow-md shadow-orange-900/5 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-900/10 dark:border-white/10 dark:bg-[#302530]"
                  >
                    {/* Product Image */}
                    <Link
                      href={`/products/${product._id}`}
                      className="relative block h-48 overflow-hidden bg-slate-100 dark:bg-slate-800"
                    >
                      <img
                        src={product.thumbnail || "/placeholder.png"}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />

                      <span className="absolute left-3 top-3 rounded-full border border-white/50 bg-white/95 px-3 py-1.5 text-xs font-bold text-purple-700 shadow-sm">
                        {categoryName}
                      </span>

                      <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                        <Star
                          size={12}
                          className="fill-yellow-400 text-yellow-400"
                        />
                        {Number(product.averageRating || 0).toFixed(1)}
                      </div>
                    </Link>

                    {/* Product Information */}
                    <div className="p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300">
                        {categoryName}
                      </p>

                      <Link href={`/products/${product._id}`}>
                        <h3 className="mt-2 min-h-12 text-base font-bold leading-6 text-slate-900 transition-colors group-hover:text-purple-700 dark:text-white dark:group-hover:text-cyan-300">
                          {product.name}
                        </h3>
                      </Link>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-white/10">
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Price
                          </p>

                          <div className="mt-1 flex items-center gap-2">
                            <p className="text-xl font-extrabold text-purple-700 dark:text-purple-300">
                              ${price}
                            </p>

                            {product.discountPrice &&
                              product.discountPrice < product.price && (
                                <span className="text-sm text-slate-400 line-through">
                                  ${product.price}
                                </span>
                              )}
                          </div>
                        </div>

                        <Link
                          href={`/products/${product._id}`}
                          className="rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] px-4 py-2.5 text-xs font-bold text-white transition hover:shadow-lg hover:shadow-purple-500/20"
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
          {!loading && !error && visibleProducts.length === 0 && (
            <div className="rounded-3xl border border-orange-200 bg-white px-6 py-16 text-center dark:border-white/10 dark:bg-[#302530]">
              <Package className="mx-auto h-14 w-14 text-orange-400" />

              <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                No Products Found
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Try changing your search or filters.
              </p>

              <button
                onClick={resetFilters}
                className="mt-6 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] px-6 py-3 text-sm font-bold text-white transition hover:shadow-lg"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {!loading && !error && totalPages > 1 && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage === 1}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-white text-slate-700 transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                <ChevronLeft size={18} />
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`h-10 w-10 rounded-xl text-sm font-bold transition ${
                      currentPage === page
                        ? "bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] text-white shadow-lg"
                        : "border border-orange-200 bg-white text-slate-700 hover:bg-orange-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}

              <button
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                disabled={currentPage === totalPages}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-white text-slate-700 transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}