"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  DollarSign,
  TrendingUp,
  Wallet,
  ArrowUpRight,
  CalendarDays,
  Download,
  Loader2,
  RefreshCw,
  ShoppingBag,
  Receipt,
} from "lucide-react";
import { toast } from "sonner";

import dashboardService, {
  SellerEarnings,
  SellerEarningTransaction,
} from "@/services/dashboard.service";

const periods = [
  "This Month",
  "Last Month",
  "Last 3 Months",
  "This Year",
  "All Time",
];

export default function SellerEarningsPage() {
  const [period, setPeriod] = useState("This Month");
  const [earnings, setEarnings] = useState<SellerEarnings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const formatDate = (date?: string) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  const fetchEarnings = useCallback(
    async (showSuccess = false) => {
      try {
        setLoading(true);
        setError("");

        const result = await dashboardService.getSellerEarnings(period);

        setEarnings(result);

        if (showSuccess) {
          toast.success("Earnings refreshed successfully!");
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to load earnings.";

        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    },
    [period],
  );

  useEffect(() => {
    void fetchEarnings();
  }, [fetchEarnings]);

  const transactions = earnings?.transactions ?? [];
  const totalRevenue = earnings?.totalRevenue ?? 0;
  const totalSales = earnings?.totalSales ?? 0;
  const transactionCount = earnings?.transactionCount ?? 0;

  const stats = [
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      description: "From your paid product sales",
      icon: DollarSign,
    },
    {
      title: "Products Sold",
      value: totalSales.toString(),
      description: "Total units sold",
      icon: ShoppingBag,
    },
    {
      title: "Transactions",
      value: transactionCount.toString(),
      description: "Product sale records",
      icon: Receipt,
    },
  ];

  const handleDownload = () => {
    if (transactions.length === 0) {
      toast.error("No transactions available to export.");
      return;
    }

    try {
      const escapeCsv = (value: string | number) =>
        `"${String(value).replace(/"/g, '""')}"`;

      const header = [
        "Order ID",
        "Product",
        "Date",
        "Quantity",
        "Revenue",
        "Order Status",
      ];

      const rows = transactions.map((item) => [
        escapeCsv(item.id),
        escapeCsv(item.product),
        escapeCsv(formatDate(item.date)),
        item.quantity,
        item.amount.toFixed(2),
        escapeCsv(item.status),
      ]);

      const csvContent = [
        header.join(","),
        ...rows.map((row) => row.join(",")),
      ].join("\n");

      const blob = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `pixelmart-earnings-${period
        .toLowerCase()
        .replace(/\s+/g, "-")}.csv`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      toast.success("Earnings report downloaded.");
    } catch {
      toast.error("Failed to export earnings report.");
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400";
      case "shipped":
      case "processing":
        return "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400";
      case "pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#0F172A] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600 dark:text-purple-400">
              Seller Dashboard / Earnings
            </p>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              My Earnings
            </h1>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Monitor your actual product sales and revenue.
            </p>
          </div>

          <Link
            href="/dashboard/seller"
            onClick={() => toast.info("Returning to Seller Dashboard...")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:text-purple-400"
          >
            Back to Dashboard
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Period Filter */}
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <CalendarDays size={18} />
            Earnings Overview
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={period}
              onChange={(event) => {
                const selectedPeriod = event.target.value;
                setPeriod(selectedPeriod);
                toast.info(`Loading earnings for ${selectedPeriod}...`);
              }}
              className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            >
              {periods.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => void fetchEarnings(true)}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/30">
            <p className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>

            <button
              type="button"
              onClick={() => {
                toast.info("Retrying earnings data...");
                void fetchEarnings();
              }}
              disabled={loading}
              className="text-sm font-semibold text-red-700 underline disabled:opacity-50 dark:text-red-400"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="mb-8 grid gap-5 md:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      {stat.title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
                      {loading ? (
                        <span className="text-xl text-gray-400">
                          Loading...
                        </span>
                      ) : (
                        stat.value
                      )}
                    </h2>
                  </div>

                  <div className="rounded-xl bg-purple-100 p-3 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                    <Icon size={25} />
                  </div>
                </div>

                <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Revenue Card */}
        <div className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-purple-700 to-cyan-600 p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-purple-100">
                Total Sales Revenue
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                {loading ? "Loading..." : `$${totalRevenue.toFixed(2)}`}
              </h2>

              <p className="mt-3 text-sm text-purple-100">
                Gross revenue from your paid product sales. This is not a
                confirmed payout balance.
              </p>
            </div>

            <div className="rounded-2xl bg-white/15 p-4">
              <Wallet size={38} />
            </div>
          </div>
        </div>

        {/* Transactions */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex flex-col justify-between gap-4 border-b border-gray-200 p-5 dark:border-gray-700 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Earnings History
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Real transactions from your paid orders.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              disabled={loading || transactions.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download size={17} />
              Export CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-gray-50 dark:bg-gray-900/60">
                <tr className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  <th className="px-6 py-4 font-semibold">Order ID</th>
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Quantity</th>
                  <th className="px-6 py-4 font-semibold">Revenue</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-16 text-center">
                      <Loader2 className="mx-auto h-7 w-7 animate-spin text-purple-600" />
                      <p className="mt-3 text-sm text-gray-500">
                        Loading earnings...
                      </p>
                    </td>
                  </tr>
                ) : transactions.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-16 text-center">
                      <TrendingUp className="mx-auto h-10 w-10 text-gray-300 dark:text-gray-600" />
                      <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">
                        No earnings found
                      </h3>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        No paid product sales found for {period.toLowerCase()}.
                      </p>
                    </td>
                  </tr>
                ) : (
                  transactions.map((item: SellerEarningTransaction, index) => (
                    <tr
                      key={`${item.id}-${index}`}
                      className="transition hover:bg-gray-50 dark:hover:bg-gray-700/30"
                    >
                      <td className="px-6 py-5 text-sm font-semibold text-purple-600 dark:text-purple-400">
                        {item.id.slice(-8).toUpperCase()}
                      </td>

                      <td className="px-6 py-5 text-sm font-medium text-gray-900 dark:text-white">
                        {item.product}
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-500 dark:text-gray-400">
                        {formatDate(item.date)}
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-600 dark:text-gray-300">
                        {item.quantity}
                      </td>

                      <td className="px-6 py-5 text-sm font-semibold text-green-600 dark:text-green-400">
                        ${item.amount.toFixed(2)}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(item.status)}`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-200 px-6 py-4 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {loading
                ? "Loading transactions..."
                : `Showing ${transactions.length} transactions · ${period}`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}