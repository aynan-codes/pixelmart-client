"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Package,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { toast } from "sonner";

import orderService, { Order } from "@/services/order.service";
import downloadService from "@/services/download.service";

interface PurchasedProduct {
  key: string;
  orderId: string;
  productId: string;
  title: string;
  price: number;
  quantity: number;
  paymentStatus: string;
  orderDate: string;
}

export default function PurchasedProductsPage() {
  const [products, setProducts] = useState<PurchasedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloading, setDownloading] = useState<string | null>(null);

  const fetchProducts = useCallback(async (showToast = false) => {
    try {
      setLoading(true);
      setError("");

      const firstResponse = await orderService.getMyOrders({
        page: 1,
        limit: 100,
      });

      let allOrders: Order[] = [...firstResponse.orders];

      for (
        let page = 2;
        page <= firstResponse.pagination.totalPages;
        page++
      ) {
        const response = await orderService.getMyOrders({
          page,
          limit: 100,
        });

        allOrders = [...allOrders, ...response.orders];
      }

      const purchasedProducts: PurchasedProduct[] = allOrders.flatMap(
        (order) =>
          order.items.map((item, index) => ({
            key: `${order._id}-${item.product}-${index}`,
            orderId: order._id,
            productId: item.product,
            title: item.title,
            price: Number(item.price || 0),
            quantity: Number(item.quantity || 0),
            paymentStatus: order.paymentStatus,
            orderDate: order.createdAt,
          })),
      );

      setProducts(purchasedProducts);

      if (showToast) {
        toast.success("Purchased products refreshed successfully.");
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to load purchased products.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  const handleDownload = async (
    orderId: string,
    productId: string,
    key: string,
  ) => {
    const newWindow = window.open("about:blank", "_blank");

    try {
      setDownloading(key);

      const result = await downloadService.createDownload({
        orderId,
        productId,
      });

      if (!result.downloadUrl) {
        throw new Error("Download URL is not available.");
      }

      if (newWindow) {
        newWindow.location.href = result.downloadUrl;
      } else {
        window.location.href = result.downloadUrl;
      }

      toast.success("Download started successfully.");
    } catch (err) {
      newWindow?.close();

      toast.error(
        err instanceof Error
          ? err.message
          : "Unable to download this product.",
      );
    } finally {
      setDownloading(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-[#0F172A] dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/dashboard/buyer"
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400"
        >
          <ArrowLeft size={17} />
          Back to Buyer Dashboard
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
              <Package size={17} />
              Buyer Dashboard
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl">
              Purchased Products
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              View and download your purchased digital products.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void fetchProducts(true)}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              href="/explore"
              className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              Explore Products
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Total Purchased Items
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                {loading ? "..." : products.length}
              </h2>
            </div>

            <div className="rounded-xl bg-purple-100 p-4 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
              <ShoppingBag size={27} />
            </div>
          </div>
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="border-b border-slate-200 px-6 py-5 dark:border-slate-700">
            <h2 className="text-xl font-bold">My Products</h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              All products included in your orders.
            </p>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center px-6 py-20">
              <RefreshCw
                className="mb-4 animate-spin text-purple-600"
                size={32}
              />
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Loading purchased products...
              </p>
            </div>
          ) : error ? (
            <div className="px-6 py-16 text-center">
              <p className="font-semibold text-red-500">{error}</p>

              <button
                type="button"
                onClick={() => void fetchProducts()}
                className="mt-4 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
              >
                Try Again
              </button>
            </div>
          ) : products.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <Package
                size={45}
                className="mx-auto mb-4 text-slate-300 dark:text-slate-600"
              />

              <h3 className="text-lg font-bold">
                No Purchased Products Yet
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Products from your orders will appear here.
              </p>

              <Link
                href="/explore"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
              >
                Explore Products
                <ArrowUpRight size={17} />
              </Link>
            </div>
          ) : (
            <div className="grid gap-5 p-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => {
                const canDownload =
                  product.paymentStatus === "paid";

                return (
                  <div
                    key={product.key}
                    className="rounded-2xl border border-slate-200 p-5 transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700"
                  >
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                      <Package size={28} />
                    </div>

                    <h3 className="text-lg font-bold">
                      {product.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      Quantity: {product.quantity}
                    </p>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Price: $
                      {(product.price * product.quantity).toFixed(2)}
                    </p>

                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Payment: {product.paymentStatus}
                    </p>

                    <p className="mt-2 break-all text-xs text-slate-400">
                      Order ID: {product.orderId}
                    </p>

                    {canDownload ? (
                      <button
                        type="button"
                        disabled={downloading === product.key}
                        onClick={() =>
                          handleDownload(
                            product.orderId,
                            product.productId,
                            product.key,
                          )
                        }
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:opacity-50"
                      >
                        <Download size={16} />
                        {downloading === product.key
                          ? "Preparing..."
                          : "Download Product"}
                      </button>
                    ) : (
                      <div className="mt-5 rounded-xl bg-yellow-100 px-4 py-3 text-center text-sm font-semibold text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400">
                        Payment required
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}