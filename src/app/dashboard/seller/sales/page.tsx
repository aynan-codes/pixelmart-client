"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  DollarSign,
  Package,
  ArrowUpRight,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import dashboardService, {
  type SellerRecentSale,
} from "@/services/dashboard.service";

export default function SellerSalesPage() {
  const [sales, setSales] = useState<SellerRecentSale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchSales = useCallback(async (showSuccessToast = false) => {
    try {
      setLoading(true);
      setError("");

      const result = await dashboardService.getSellerDashboardStats();
      setSales(result.recentSales ?? []);

      if (showSuccessToast) {
        toast.success("Sales refreshed successfully!");
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load sales.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchSales();
  }, [fetchSales]);

  const filteredSales = useMemo(() => {
    return sales.filter((sale) => {
      const matchesSearch =
        sale.orderId.toLowerCase().includes(search.toLowerCase()) ||
        sale.product.toLowerCase().includes(search.toLowerCase()) ||
        sale.buyer.toLowerCase().includes(search.toLowerCase());

      const normalizedStatus = sale.status.toLowerCase();

      const matchesStatus =
        statusFilter === "All" ||
        normalizedStatus === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [sales, search, statusFilter]);

  const totalSales = sales.reduce(
    (total, sale) => total + sale.quantity,
    0,
  );

  const completedSales = sales.filter(
    (sale) => sale.status.toLowerCase() === "delivered",
  ).length;

  const totalRevenue = sales.reduce(
    (total, sale) => total + sale.amount,
    0,
  );

  const formatCurrency = (amount: number) =>
    `৳${amount.toLocaleString("en-BD", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const formatDate = (date?: string) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400";
      case "processing":
        return "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400";
      case "shipped":
        return "bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400";
      case "pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400";
      case "cancelled":
        return "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  const handleStatusFilter = (value: string) => {
    setStatusFilter(value);

    toast.info(
      value === "All"
        ? "Showing sales with all statuses."
        : `Showing ${value.toLowerCase()} sales.`,
    );
  };

  const stats = [
    {
      title: "Products Sold",
      value: totalSales.toString(),
      description: "From recent sales",
      icon: ShoppingBag,
    },
    {
      title: "Delivered Orders",
      value: completedSales.toString(),
      description: "Successfully delivered",
      icon: Package,
    },
    {
      title: "Recent Revenue",
      value: formatCurrency(totalRevenue),
      description: "From recent sales",
      icon: DollarSign,
    },
    {
      title: "Total Transactions",
      value: sales.length.toString(),
      description: "Recent sales records",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#0F172A] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600 dark:text-purple-400">
              Seller Dashboard / Sales
            </p>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              My Sales
            </h1>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Track your product sales and transaction history.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void fetchSales(true)}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              href="/dashboard/seller"
              onClick={() => toast.info("Returning to Seller Dashboard.")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            >
              Back to Dashboard
              <ArrowUpRight size={16} />
            </Link>
          </div>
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
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      {stat.title}
                    </p>

                    <h2 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </h2>
                  </div>

                  <div className="rounded-xl bg-purple-100 p-3 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                    <Icon size={23} />
                  </div>
                </div>

                <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="border-b border-gray-200 p-5 dark:border-gray-700 sm:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Sales History
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  View your recent transactions from the server.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    placeholder="Search sales..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 dark:border-gray-600 dark:bg-gray-900 dark:text-white sm:w-60"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(event) =>
                    handleStatusFilter(event.target.value)
                  }
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                >
                  <option value="All">All Status</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>

          {error && (
            <div className="m-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400">
              {error}
              <button
                type="button"
                onClick={() => void fetchSales(true)}
                disabled={loading}
                className="ml-2 font-semibold underline disabled:opacity-50"
              >
                Retry
              </button>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-gray-50 dark:bg-gray-900/60">
                <tr className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  <th className="px-6 py-4 font-semibold">Order ID</th>
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Buyer</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Amount</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                    >
                      Loading sales...
                    </td>
                  </tr>
                ) : filteredSales.length > 0 ? (
                  filteredSales.map((sale, index) => (
                    <tr
                      key={`${sale.orderId}-${sale.product}-${index}`}
                      className="transition hover:bg-gray-50 dark:hover:bg-gray-700/30"
                    >
                      <td className="px-6 py-5 text-sm font-semibold text-purple-600 dark:text-purple-400">
                        {sale.orderId.slice(-8).toUpperCase()}
                      </td>

                      <td className="px-6 py-5 text-sm font-medium text-gray-900 dark:text-white">
                        {sale.product}
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-600 dark:text-gray-300">
                        {sale.buyer}
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-500 dark:text-gray-400">
                        {formatDate(sale.date)}
                      </td>

                      <td className="px-6 py-5 text-sm font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(sale.amount)}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(sale.status)}`}
                        >
                          {sale.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                    >
                      No sales found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-200 px-6 py-4 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Showing {filteredSales.length} of {sales.length} recent sales
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}