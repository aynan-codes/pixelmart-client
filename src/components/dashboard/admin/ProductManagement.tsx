"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import {
  Package,
  Search,
  ArrowLeft,
  Trash2,
  DollarSign,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Star,
  Eye,
} from "lucide-react";
import productService, {
  Product,
  ProductQuery,
} from "@/services/product.service";

const LIMIT = 10;

const statusStyles: Record<string, string> = {
  published:
    "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
  draft:
    "bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400",
  archived:
    "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
};

export default function ProductManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingFeatured, setUpdatingFeatured] = useState<string | null>(
    null,
  );
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);

      const query: ProductQuery = {
        page,
        limit: LIMIT,
        sort: "newest",
      };

      if (search.trim()) query.search = search.trim();

      if (statusFilter) {
        query.status = statusFilter as ProductQuery["status"];
      }

      const result = await productService.getAdminProducts(query);

      setProducts(result.products);
      setTotal(result.pagination.total);
      setTotalPages(result.pagination.totalPages || 1);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load products.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [page, search, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 300);

    return () => clearTimeout(timer);
  }, [fetchProducts]);

  const handleStatusChange = async (
    product: Product,
    status: Product["status"],
  ) => {
    if (updatingStatus === product._id) return;

    if (
      !window.confirm(
        `Are you sure you want to change "${product.name}" to ${status}?`,
      )
    ) {
      toast.info("Product status update cancelled.");
      return;
    }

    try {
      setUpdatingStatus(product._id);

      await productService.updateProduct(product._id, { status });

      toast.success("Product status updated successfully.");

      await fetchProducts();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update product.",
      );
    } finally {
      setUpdatingStatus(null);
    }
  };

  const handleFeaturedChange = async (product: Product) => {
    if (updatingFeatured === product._id) return;

    const newFeaturedStatus = !product.isFeatured;

    try {
      setUpdatingFeatured(product._id);

      setProducts((previous) =>
        previous.map((item) =>
          item._id === product._id
            ? { ...item, isFeatured: newFeaturedStatus }
            : item,
        ),
      );

      await productService.updateProduct(product._id, {
        isFeatured: newFeaturedStatus,
      });

      toast.success(
        newFeaturedStatus
          ? "Product marked as featured."
          : "Product removed from featured.",
      );

      await fetchProducts();
    } catch (error) {
      setProducts((previous) =>
        previous.map((item) =>
          item._id === product._id
            ? { ...item, isFeatured: product.isFeatured }
            : item,
        ),
      );

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update featured status.",
      );
    } finally {
      setUpdatingFeatured(null);
    }
  };

  const handleDelete = async (product: Product) => {
    if (deletingProduct === product._id) return;

    if (
      !window.confirm(
        `Are you sure you want to permanently delete "${product.name}"?`,
      )
    ) {
      toast.info("Product deletion cancelled.");
      return;
    }

    try {
      setDeletingProduct(product._id);

      await productService.deleteProduct(product._id);

      toast.success("Product deleted successfully.");

      if (products.length === 1 && page > 1) {
        setPage((previous) => previous - 1);
      } else {
        await fetchProducts();
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to delete product.",
      );
    } finally {
      setDeletingProduct(null);
    }
  };

  const handleRefresh = async () => {
    if (refreshing || loading) return;

    setRefreshing(true);

    try {
      await fetchProducts();
      toast.success("Products refreshed successfully.");
    } catch {
      toast.error("Failed to refresh products.");
    }
  };

  const publishedCount = products.filter(
    (product) => product.status === "published",
  ).length;

  const draftCount = products.filter(
    (product) => product.status === "draft",
  ).length;

  const archivedCount = products.filter(
    (product) => product.status === "archived",
  ).length;

  const totalValue = products.reduce(
    (sum, product) => sum + (product.discountPrice ?? product.price),
    0,
  );

  const stats = [
    {
      title: "Total Products",
      value: total,
      icon: Package,
      color: "purple",
    },
    {
      title: "Published",
      value: publishedCount,
      icon: Eye,
      color: "green",
    },
    {
      title: "Draft",
      value: draftCount,
      icon: Package,
      color: "orange",
    },
    {
      title: "Current Page Value",
      value: `$${totalValue.toFixed(2)}`,
      icon: DollarSign,
      color: "cyan",
    },
  ];

  const colors: Record<string, string> = {
    purple:
      "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    green:
      "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    orange:
      "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    cyan: "bg-cyan-100 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400",
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#0F172A] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600 dark:text-purple-400">
              Admin Dashboard / Products
            </p>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Manage Products
            </h1>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Review and manage all PixelMart digital products.
            </p>
          </div>

          <Link
            href="/dashboard/admin"
            onClick={() => toast.info("Returning to Admin Dashboard...")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
        </div>

        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {stat.title}
                    </p>

                    <h2 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${colors[stat.color]}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="border-b border-gray-200 p-5 dark:border-gray-700 sm:p-6">
            <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  All Products
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {total} products found
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setPage(1);
                    }}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white sm:w-56"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(event) => {
                    setStatusFilter(event.target.value);
                    setPage(1);
                    toast.info(
                      event.target.value
                        ? `Showing ${event.target.value} products.`
                        : "Showing all product statuses.",
                    );
                  }}
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                >
                  <option value="">All Status</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>

                <button
                  type="button"
                  onClick={handleRefresh}
                  disabled={loading || refreshing}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:opacity-60"
                >
                  <RefreshCw
                    size={16}
                    className={refreshing ? "animate-spin" : ""}
                  />
                  Refresh
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-gray-50 dark:bg-gray-900/60">
                <tr className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Price</th>
                  <th className="px-6 py-4 font-semibold">Sales</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Featured</th>
                  <th className="px-6 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {loading ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                    >
                      Loading products...
                    </td>
                  </tr>
                ) : products.length > 0 ? (
                  products.map((product) => {
                    const isFeatured = product.isFeatured === true;
                    const isUpdating = updatingFeatured === product._id;
                    const isUpdatingStatus = updatingStatus === product._id;
                    const isDeleting = deletingProduct === product._id;

                    return (
                      <tr
                        key={product._id}
                        className="transition hover:bg-gray-50 dark:hover:bg-gray-700/30"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-purple-100 dark:bg-purple-500/10">
                              {product.thumbnail ? (
                                <Image
                                  src={product.thumbnail}
                                  alt={product.name}
                                  fill
                                  unoptimized
                                  sizes="48px"
                                  className="object-cover"
                                />
                              ) : (
                                <Package
                                  size={20}
                                  className="text-purple-600"
                                />
                              )}
                            </div>

                            <div className="max-w-xs">
                              <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
                                {product.name}
                              </p>

                              <p className="mt-1 text-xs text-gray-400">
                                {product.slug}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-5 text-sm text-gray-700 dark:text-gray-300">
                          {product.category}
                        </td>

                        <td className="px-6 py-5">
                          <div className="text-sm font-semibold text-gray-900 dark:text-white">
                            $
                            {(
                              product.discountPrice ?? product.price
                            ).toFixed(2)}
                          </div>

                          {product.discountPrice !== undefined &&
                            product.discountPrice < product.price && (
                              <p className="text-xs text-gray-400 line-through">
                                ${product.price.toFixed(2)}
                              </p>
                            )}
                        </td>

                        <td className="px-6 py-5 text-sm text-gray-700 dark:text-gray-300">
                          {product.salesCount}
                        </td>

                        <td className="px-6 py-5">
                          <select
                            value={product.status}
                            disabled={isUpdatingStatus}
                            onChange={(event) =>
                              handleStatusChange(
                                product,
                                event.target.value as Product["status"],
                              )
                            }
                            className={`rounded-full border-0 px-3 py-1.5 text-xs font-semibold outline-none disabled:opacity-50 ${statusStyles[product.status]}`}
                          >
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                            <option value="archived">Archived</option>
                          </select>
                        </td>

                        <td className="px-6 py-5">
                          <button
                            type="button"
                            onClick={() => handleFeaturedChange(product)}
                            disabled={isUpdating}
                            title={
                              isFeatured
                                ? "Remove from Featured"
                                : "Mark as Featured"
                            }
                            aria-label={
                              isFeatured
                                ? "Remove from featured"
                                : "Add to featured"
                            }
                            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 hover:scale-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${
                              isFeatured
                                ? "border-yellow-300 bg-yellow-100 text-yellow-600 hover:bg-yellow-200 dark:border-yellow-500/30 dark:bg-yellow-500/10 dark:text-yellow-400"
                                : "border-gray-200 bg-gray-100 text-gray-400 hover:border-yellow-300 hover:bg-yellow-50 hover:text-yellow-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-yellow-500/10 dark:hover:text-yellow-400"
                            }`}
                          >
                            <Star
                              size={19}
                              fill={isFeatured ? "currentColor" : "none"}
                              strokeWidth={2}
                            />
                          </button>
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              href={`/products/${product._id}`}
                              target="_blank"
                              title="View product"
                              onClick={() =>
                                toast.info("Opening product details...")
                              }
                              className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-600 dark:text-gray-300"
                            >
                              <Eye size={16} />
                            </Link>

                            <button
                              type="button"
                              title="Delete product"
                              disabled={isDeleting}
                              onClick={() => handleDelete(product)}
                              className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-red-300 hover:text-red-600 disabled:opacity-50 dark:border-gray-600 dark:text-gray-300"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                    >
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 px-6 py-4 dark:border-gray-700 sm:flex-row">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Showing {products.length} of {total} products
              {archivedCount > 0 &&
                ` · ${archivedCount} archived on this page`}
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={page <= 1 || loading}
                onClick={() => {
                  setPage((previous) => previous - 1);
                  toast.info("Loading previous products page...");
                }}
                className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:border-purple-300 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600 dark:text-gray-300"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Page {page} of {totalPages}
              </span>

              <button
                type="button"
                disabled={page >= totalPages || loading}
                onClick={() => {
                  setPage((previous) => previous + 1);
                  toast.info("Loading next products page...");
                }}
                className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:border-purple-300 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600 dark:text-gray-300"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}