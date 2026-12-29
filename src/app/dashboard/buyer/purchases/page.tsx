"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Download,
  FileText,
  Package,
  ShoppingBag,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

import orderService, { Order } from "@/services/order.service";
import downloadService from "@/services/download.service";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const formatStatus = (status: string) =>
  status.charAt(0).toUpperCase() + status.slice(1);

const statusColor = (status: string) => {
  switch (status) {
    case "paid":
    case "delivered":
      return "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400";
    case "cancelled":
    case "refunded":
      return "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400";
    case "processing":
    case "shipped":
      return "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400";
    default:
      return "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400";
  }
};

export default function BuyerPurchasesPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [totalPurchases, setTotalPurchases] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloading, setDownloading] = useState<string | null>(null);

  const fetchPurchases = useCallback(async (showToast = false) => {
    try {
      setLoading(true);
      setError("");

      const firstResponse = await orderService.getMyOrders({
        page: 1,
        limit: 100,
      });

      let allOrders = [...firstResponse.orders];

      const totalPages = firstResponse.pagination.totalPages;

      for (let page = 2; page <= totalPages; page++) {
        const response = await orderService.getMyOrders({
          page,
          limit: 100,
        });

        allOrders = [...allOrders, ...response.orders];
      }

      setOrders(allOrders);
      setTotalOrders(firstResponse.pagination.total);

      const productCount = allOrders.reduce(
        (total, order) =>
          total +
          order.items.reduce(
            (itemTotal, item) => itemTotal + item.quantity,
            0,
          ),
        0,
      );

      setTotalPurchases(productCount);

      if (showToast) {
        toast.success("Purchase history refreshed successfully.");
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to load purchase history.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchPurchases();
  }, [fetchPurchases]);

  // Total amount of all orders
  const totalSpent = orders.reduce(
    (total, order) => total + order.total,
    0,
  );

  const completedOrders = orders.filter(
    (order) => order.status === "delivered",
  ).length;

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

  const handleExplore = () => {
    toast.info("Opening PixelMart Explore...");
  };

  const handleDashboard = () => {
    toast.info("Returning to Buyer Dashboard...");
  };

  const handleRetry = () => {
    toast.info("Retrying purchase history...");
    void fetchPurchases();
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-[#0F172A] dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/dashboard/buyer"
          onClick={handleDashboard}
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400"
        >
          <ArrowLeft size={17} />
          Back to Buyer Dashboard
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
              <ShoppingBag size={17} />
              Buyer Dashboard
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl">
              My Purchases
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              View your purchased digital products and order information.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void fetchPurchases(true)}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              href="/explore"
              onClick={handleExplore}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              Explore Products
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Total Purchases
                </p>
                <h2 className="mt-2 text-3xl font-bold">
                  {loading ? "..." : totalPurchases}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  {totalOrders} orders
                </p>
              </div>

              <div className="rounded-xl bg-purple-100 p-3 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                <Package size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Total Amount Spent
                </p>
                <h2 className="mt-2 text-3xl font-bold">
                  {loading ? "..." : `$${totalSpent.toFixed(2)}`}
                </h2>
              </div>

              <div className="rounded-xl bg-cyan-100 p-3 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400">
                <ShoppingBag size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Completed Orders
                </p>
                <h2 className="mt-2 text-3xl font-bold">
                  {loading ? "..." : completedOrders}
                </h2>
              </div>

              <div className="rounded-xl bg-green-100 p-3 text-green-600 dark:bg-green-500/10 dark:text-green-400">
                <FileText size={25} />
              </div>
            </div>
          </div>
        </div>

        {/* Purchase List */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 px-6 py-5 sm:flex-row sm:items-center dark:border-slate-700">
            <div>
              <h2 className="text-xl font-bold">Purchase History</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Your recent digital product orders.
              </p>
            </div>

            <span className="text-sm text-slate-500 dark:text-slate-400">
              {totalOrders} total orders
            </span>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center px-6 py-20">
              <RefreshCw
                className="mb-4 animate-spin text-purple-600"
                size={32}
              />
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Loading your purchases...
              </p>
            </div>
          ) : error ? (
            <div className="px-6 py-16 text-center">
              <p className="font-semibold text-red-500">{error}</p>

              <button
                type="button"
                onClick={handleRetry}
                className="mt-4 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
              >
                Try Again
              </button>
            </div>
          ) : orders.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <ShoppingBag
                size={45}
                className="mx-auto mb-4 text-slate-300 dark:text-slate-600"
              />

              <h3 className="text-lg font-bold">No Purchases Yet</h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Your purchased products will appear here.
              </p>

              <Link
                href="/explore"
                onClick={handleExplore}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
              >
                Explore Products
                <ArrowUpRight size={17} />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="p-6 transition hover:bg-slate-50 dark:hover:bg-slate-700/30"
                >
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Order ID
                      </p>

                      <p className="mt-1 break-all text-sm font-bold">
                        {order._id}
                      </p>

                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <CalendarDays size={13} />
                        {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusColor(order.status)}`}
                      >
                        {formatStatus(order.status)}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusColor(order.paymentStatus)}`}
                      >
                        Payment: {formatStatus(order.paymentStatus)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {order.items.map((item, index) => {
                      const downloadKey = `${order._id}-${item.product}`;

                      const canDownload =
                        order.paymentStatus === "paid" &&
                        order.status !== "cancelled";

                      return (
                        <div
                          key={downloadKey || index}
                          className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                              <Package size={24} />
                            </div>

                            <div>
                              <h3 className="font-bold">{item.title}</h3>

                              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Quantity: {item.quantity}
                              </p>

                              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                Product ID: {item.product}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-4">
                            <div>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                Amount
                              </p>

                              <p className="mt-1 font-bold">
                                ${(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>

                            {canDownload ? (
                              <button
                                type="button"
                                disabled={downloading === downloadKey}
                                onClick={() =>
                                  handleDownload(
                                    order._id,
                                    item.product,
                                    downloadKey,
                                  )
                                }
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                <Download size={16} />

                                {downloading === downloadKey
                                  ? "Preparing..."
                                  : "Download"}
                              </button>
                            ) : (
                              <span className="rounded-lg bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-500 dark:bg-slate-700 dark:text-slate-400">
                                Payment required
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-700">
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      Payment Method:{" "}
                      <span className="font-semibold capitalize text-slate-700 dark:text-slate-200">
                        {order.paymentStatus === "paid" &&
                        order.paymentMethod === "stripe"
                          ? "Stripe (Test Mode)"
                          : order.paymentMethod}
                      </span>
                    </div>

                    <p className="text-lg font-bold">
                      Order Total: ${order.total.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Bottom CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-purple-700 to-cyan-600 p-7 text-white sm:p-9">
          <h2 className="text-2xl font-bold">
            Looking for more digital products?
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
            Discover premium templates, graphics, UI kits and other digital
            resources to improve your next project.
          </p>

          <Link
            href="/explore"
            onClick={handleExplore}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-purple-700 transition hover:bg-slate-100"
          >
            Browse Products
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
}