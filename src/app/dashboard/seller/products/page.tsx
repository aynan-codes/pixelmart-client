"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Filter,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import productService, { type Product } from "@/services/product.service";

type StatusFilter = "all" | "draft" | "published" | "archived";

export default function SellerProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const fetchProducts = useCallback(async (showToast = false) => {
    try {
      setIsLoading(true);
      setError("");

      const response = await productService.getMyProducts({
        page: 1,
        limit: 100,
        sort: "newest",
      });

      setProducts(response.products);

      if (showToast) {
        toast.success("Products refreshed successfully.");
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load products.";

      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.tags.some((tag) =>
          tag.toLowerCase().includes(searchTerm.toLowerCase()),
        );

      const matchesStatus =
        statusFilter === "all" || product.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [products, searchTerm, statusFilter]);

  const summary = useMemo(
    () => ({
      total: products.length,
      published: products.filter((p) => p.status === "published").length,
      draft: products.filter((p) => p.status === "draft").length,
      archived: products.filter((p) => p.status === "archived").length,
    }),
    [products],
  );

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product? This action cannot be undone.",
    );

    if (!confirmed) {
      toast.info("Product deletion cancelled.");
      return;
    }

    try {
      setDeletingId(id);

      await productService.deleteProduct(id);

      setProducts((previous) =>
        previous.filter((product) => product._id !== id),
      );

      toast.success("Product deleted successfully.");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to delete product.";

      toast.error(message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleStatusFilter = (value: StatusFilter) => {
    setStatusFilter(value);

    const labels: Record<StatusFilter, string> = {
      all: "All Status",
      published: "Published",
      draft: "Draft",
      archived: "Archived",
    };

    toast.info(`Showing ${labels[value]} products.`);
  };

  const statusLabels: Record<Product["status"], string> = {
    published: "Published",
    draft: "Draft",
    archived: "Archived",
  };

  const statusColors: Record<Product["status"], string> = {
    published:
      "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
    draft:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400",
    archived:
      "bg-slate-100 text-slate-700 dark:bg-slate-500/10 dark:text-slate-400",
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-[#0F172A] dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <Link
          href="/dashboard/seller"
          onClick={() => toast.info("Returning to Seller Dashboard...")}
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400"
        >
          <ArrowLeft size={17} />
          Back to Seller Dashboard
        </Link>

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
              <Package size={17} />
              Seller Dashboard
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl">
              My Products
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Manage your digital products, prices and product status.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void fetchProducts(true)}
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold transition hover:bg-slate-100 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              <RefreshCw
                size={17}
                className={isLoading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              href="/dashboard/seller/products/add"
              onClick={() => toast.info("Opening Add New Product page...")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              <Plus size={18} />
              Add New Product
            </Link>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Total Products",
              value: summary.total,
              color: "purple",
            },
            {
              title: "Published",
              value: summary.published,
              color: "green",
            },
            {
              title: "Draft",
              value: summary.draft,
              color: "yellow",
            },
            {
              title: "Archived",
              value: summary.archived,
              color: "slate",
            },
          ].map((item) => {
            const colors: Record<string, string> = {
              purple:
                "text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-500/10",
              green:
                "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-500/10",
              yellow:
                "text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-500/10",
              slate:
                "text-slate-600 bg-slate-100 dark:text-slate-400 dark:bg-slate-500/10",
            };

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {item.title}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <h2 className="text-3xl font-bold">{item.value}</h2>

                  <span
                    className={`rounded-xl px-3 py-2 text-sm font-bold ${colors[item.color]}`}
                  >
                    {item.value}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Product Management */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="border-b border-slate-200 p-6 dark:border-slate-700">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-xl font-bold">All Products</h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {filteredProducts.length} products found
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                {/* Search */}
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search products..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-purple-500 sm:w-64 dark:border-slate-600 dark:bg-slate-700"
                  />
                </div>

                {/* Status Filter */}
                <div className="relative">
                  <Filter
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <select
                    value={statusFilter}
                    onChange={(e) =>
                      handleStatusFilter(e.target.value as StatusFilter)
                    }
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-8 text-sm outline-none transition focus:border-purple-500 sm:w-44 dark:border-slate-600 dark:bg-slate-700"
                  >
                    <option value="all">All Status</option>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Products Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-700/50 dark:text-slate-400">
                <tr>
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Price</th>
                  <th className="px-6 py-4 font-semibold">Sales</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-16 text-center">
                      <Loader2
                        size={30}
                        className="mx-auto animate-spin text-purple-600"
                      />
                      <p className="mt-3 text-sm text-slate-500">
                        Loading your products...
                      </p>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-14 text-center">
                      <Package
                        size={35}
                        className="mx-auto mb-3 text-red-400"
                      />
                      <h3 className="font-bold">Unable to Load Products</h3>
                      <p className="mt-1 text-sm text-red-500">{error}</p>

                      <button
                        type="button"
                        onClick={() => void fetchProducts()}
                        className="mt-4 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700"
                      >
                        Try Again
                      </button>
                    </td>
                  </tr>
                ) : filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-14 text-center">
                      <Package
                        size={35}
                        className="mx-auto mb-3 text-slate-400"
                      />

                      <h3 className="font-bold">No Products Found</h3>

                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {products.length === 0
                          ? "You have not added any products yet."
                          : "Try changing your search or status filter."}
                      </p>

                      {products.length === 0 && (
                        <Link
                          href="/dashboard/seller/products/add"
                          onClick={() =>
                            toast.info("Opening Add New Product page...")
                          }
                          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700"
                        >
                          <Plus size={16} />
                          Add Your First Product
                        </Link>
                      )}
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr
                      key={product._id}
                      className="transition hover:bg-slate-50 dark:hover:bg-slate-700/30"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.thumbnail}
                            alt={product.name}
                            className="h-11 w-11 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-slate-600"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />

                          <span className="font-semibold">{product.name}</span>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-slate-500 dark:text-slate-400">
                        {product.category}
                      </td>

                      <td className="px-6 py-5 font-bold">
                        ${product.price.toFixed(2)}
                      </td>

                      <td className="px-6 py-5">{product.salesCount}</td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusColors[product.status]}`}
                        >
                          {statusLabels[product.status]}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/dashboard/seller/products/${product._id}/edit`}
                            onClick={() =>
                              toast.info(`Opening ${product.name} editor...`)
                            }
                            title="Edit Product"
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-purple-100 hover:text-purple-600 dark:hover:bg-purple-500/10 dark:hover:text-purple-400"
                          >
                            <Pencil size={17} />
                          </Link>

                          <button
                            type="button"
                            onClick={() => handleDelete(product._id)}
                            disabled={deletingId === product._id}
                            title="Delete Product"
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-red-100 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                          >
                            {deletingId === product._id ? (
                              <Loader2 size={17} className="animate-spin" />
                            ) : (
                              <Trash2 size={17} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          {!isLoading && !error && (
            <div className="border-t border-slate-200 px-6 py-4 dark:border-slate-700">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>
          )}
        </section>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-r from-purple-700 to-cyan-600 p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-2xl font-bold">
              Have a new product to sell?
            </h2>

            <p className="mt-2 text-sm text-white/80">
              Add your next digital product and grow your store.
            </p>
          </div>

          <Link
            href="/dashboard/seller/products/add"
            onClick={() => toast.info("Opening Add New Product page...")}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-purple-700 transition hover:bg-slate-100"
          >
            <Plus size={17} />
            Add Product
          </Link>
        </div>
      </div>
    </main>
  );
}