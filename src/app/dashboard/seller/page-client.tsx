"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  DollarSign,
  Package,
  Plus,
  ShoppingBag,
  Star,
  TrendingUp,
  RefreshCw,
  BarChart3,
} from "lucide-react";
import { toast } from "sonner";
import dashboardService, {
  SellerDashboardStats,
} from "@/services/dashboard.service";

const quickActions = [
  {
    title: "Add New Product",
    description: "Upload a new digital product to your store.",
    href: "/dashboard/seller/products/add",
    icon: Plus,
    color: "purple",
  },
  {
    title: "Manage Products",
    description: "Edit, update or remove your products.",
    href: "/dashboard/seller/products",
    icon: Package,
    color: "cyan",
  },
  {
    title: "View Sales",
    description: "Check your recent sales and orders.",
    href: "/dashboard/seller/sales",
    icon: ShoppingBag,
    color: "green",
  },
  {
    title: "Manage Earnings",
    description: "Track your income and payments.",
    href: "/dashboard/seller/earnings",
    icon: DollarSign,
    color: "yellow",
  },
];

const iconColors: Record<string, string> = {
  purple:
    "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  cyan:
    "bg-cyan-100 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400",
  green:
    "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
  yellow:
    "bg-yellow-100 text-yellow-600 dark:bg-yellow-500/10 dark:text-yellow-400",
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);

const formatDate = (date?: string) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getStatusStyle = (status: string) => {
  switch (status.toLowerCase()) {
    case "delivered":
      return "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400";
    case "shipped":
      return "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400";
    case "processing":
      return "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400";
    case "cancelled":
      return "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400";
    default:
      return "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300";
  }
};

export default function SellerDashboardPage() {
  const [stats, setStats] = useState<SellerDashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async (showSuccess = false) => {
    try {
      setLoading(true);
      setError("");

      const data = await dashboardService.getSellerDashboardStats();

      setStats(data);

      if (showSuccess) {
        toast.success("Seller dashboard refreshed successfully!");
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to load seller dashboard.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchDashboard();
  }, [fetchDashboard]);

  const handleNavigation = (message: string) => {
    toast.info(message);
  };

  // Analytics from actual API sales records.
  const salesAnalytics = useMemo(() => {
    const sales = stats?.recentSales ?? [];
    const grouped = new Map<string, { amount: number; orders: number }>();

    sales.forEach((sale) => {
      if (!sale.date) return;

      const date = new Date(sale.date);

      if (Number.isNaN(date.getTime())) return;

      const key = date.toISOString().slice(0, 10);
      const existing = grouped.get(key) ?? { amount: 0, orders: 0 };

      existing.amount += sale.amount;
      existing.orders += sale.quantity;

      grouped.set(key, existing);
    });

    return Array.from(grouped.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-7)
      .map(([date, value]) => ({
        date,
        label: new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        ...value,
      }));
  }, [stats]);

  const maxSalesAmount = Math.max(
    ...salesAnalytics.map((item) => item.amount),
    1,
  );

  const maxSalesOrders = Math.max(
    ...salesAnalytics.map((item) => item.orders),
    1,
  );

  const statCards = [
    {
      title: "Total Products",
      value: stats?.totalProducts ?? 0,
      description: "Your listed products",
      icon: Package,
      color: "purple",
    },
    {
      title: "Total Sales",
      value: stats?.totalSales ?? 0,
      description: "Units sold from paid orders",
      icon: ShoppingBag,
      color: "cyan",
    },
    {
      title: "Total Earnings",
      value: formatCurrency(stats?.totalEarnings ?? 0),
      description: "Revenue from paid orders",
      icon: DollarSign,
      color: "green",
    },
    {
      title: "Average Rating",
      value: (stats?.averageRating ?? 0).toFixed(1),
      description: `${stats?.totalReviews ?? 0} customer reviews`,
      icon: Star,
      color: "yellow",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-[#0F172A] dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
              <BadgeCheck size={17} />
              Seller Dashboard
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl">
              Welcome Back, Seller!
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Manage your digital products, track sales and grow your business.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void fetchDashboard(true)}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              href="/dashboard/seller/products/add"
              onClick={() =>
                handleNavigation("Opening Add New Product...")
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              <Plus size={18} />
              Add New Product
            </Link>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 flex flex-col justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-500/30 dark:bg-red-500/10 sm:flex-row sm:items-center">
            <p className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>

            <button
              type="button"
              onClick={() => {
                toast.info("Retrying dashboard data...");
                void fetchDashboard();
              }}
              disabled={loading}
              className="text-sm font-semibold text-red-600 hover:underline disabled:opacity-50 dark:text-red-400"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Statistics */}
        <section className="mb-8">
          <div className="mb-5">
            <h2 className="text-xl font-bold">Business Overview</h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Your store performance at a glance.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statCards.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {stat.title}
                      </p>

                      <h2 className="mt-2 text-3xl font-bold">
                        {loading ? "..." : stat.value}
                      </h2>
                    </div>

                    <div
                      className={`rounded-xl p-3 ${iconColors[stat.color]}`}
                    >
                      <Icon size={25} />
                    </div>
                  </div>

                  <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {loading ? "Loading..." : stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Analytics */}
        <section className="mb-8">
          <div className="mb-5 flex items-center gap-2">
            <BarChart3 className="text-purple-600 dark:text-purple-400" />

            <div>
              <h2 className="text-xl font-bold">Sales Analytics</h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Sales activity from the recent records returned by the server.
              </p>
            </div>
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            {/* Revenue Chart */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold">Recent Sales Revenue</h3>

                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Revenue grouped by sale date
                  </p>
                </div>

                <div className="rounded-xl bg-purple-100 p-3 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                  <DollarSign size={21} />
                </div>
              </div>

              {loading ? (
                <div className="flex h-56 items-center justify-center text-sm text-slate-400">
                  Loading analytics...
                </div>
              ) : salesAnalytics.length ? (
                <>
                  <div className="mb-3 flex items-end justify-between">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Revenue
                    </span>

                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {salesAnalytics.length} sale dates
                    </span>
                  </div>

                  <div className="flex h-48 items-end gap-3 border-b border-l border-slate-200 px-2 dark:border-slate-700">
                    {salesAnalytics.map((item) => (
                      <div
                        key={item.date}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                      >
                        <span className="text-center text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                          {formatCurrency(item.amount)}
                        </span>

                        <div
                          className="w-full max-w-12 rounded-t-lg bg-gradient-to-t from-purple-700 to-purple-400 transition-all"
                          style={{
                            height: `${Math.max((item.amount / maxSalesAmount) * 75, 4)}%`,
                          }}
                          title={`${item.label}: ${formatCurrency(item.amount)}`}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex gap-3">
                    {salesAnalytics.map((item) => (
                      <span
                        key={item.date}
                        className="flex-1 text-center text-[10px] text-slate-500 dark:text-slate-400"
                      >
                        {item.label}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex h-56 flex-col items-center justify-center text-center">
                  <BarChart3 size={35} className="mb-3 text-slate-400" />

                  <p className="font-semibold">No sales analytics yet</p>

                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Your sales chart will appear when you make sales.
                  </p>
                </div>
              )}
            </div>

            {/* Units Sold Chart */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold">Recent Units Sold</h3>

                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Units grouped by sale date
                  </p>
                </div>

                <div className="rounded-xl bg-cyan-100 p-3 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400">
                  <ShoppingBag size={21} />
                </div>
              </div>

              {loading ? (
                <div className="flex h-56 items-center justify-center text-sm text-slate-400">
                  Loading analytics...
                </div>
              ) : salesAnalytics.length ? (
                <>
                  <div className="mb-3 flex items-end justify-between">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Units sold
                    </span>

                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {salesAnalytics.reduce(
                        (total, item) => total + item.orders,
                        0,
                      )}{" "}
                      total units
                    </span>
                  </div>

                  <div className="flex h-48 items-end gap-3 border-b border-l border-slate-200 px-2 dark:border-slate-700">
                    {salesAnalytics.map((item) => (
                      <div
                        key={item.date}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                      >
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {item.orders}
                        </span>

                        <div
                          className="w-full max-w-12 rounded-t-lg bg-gradient-to-t from-cyan-700 to-cyan-400 transition-all"
                          style={{
                            height: `${Math.max((item.orders / maxSalesOrders) * 75, 4)}%`,
                          }}
                          title={`${item.label}: ${item.orders} units`}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex gap-3">
                    {salesAnalytics.map((item) => (
                      <span
                        key={item.date}
                        className="flex-1 text-center text-[10px] text-slate-500 dark:text-slate-400"
                      >
                        {item.label}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex h-56 flex-col items-center justify-center text-center">
                  <ShoppingBag size={35} className="mb-3 text-slate-400" />

                  <p className="font-semibold">No sales activity yet</p>

                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Your units sold chart will appear here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-8">
          <div className="mb-5">
            <h2 className="text-xl font-bold">Quick Actions</h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage your seller account easily.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  href={action.href}
                  onClick={() =>
                    handleNavigation(`Opening ${action.title}...`)
                  }
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple-300 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:hover:border-purple-500"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className={`rounded-xl p-3 ${iconColors[action.color]}`}
                    >
                      <Icon size={23} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-slate-400 transition group-hover:text-purple-600"
                    />
                  </div>

                  <h3 className="font-bold">{action.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {action.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recent Sales */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-6 py-5 sm:flex-row sm:items-center dark:border-slate-700">
            <div>
              <h2 className="text-xl font-bold">Recent Sales</h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Your latest successful product sales.
              </p>
            </div>

            <Link
              href="/dashboard/seller/sales"
              onClick={() => handleNavigation("Opening all seller sales...")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 transition hover:text-purple-700 dark:text-purple-400"
            >
              View All Sales
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-700/50 dark:text-slate-400">
                <tr>
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Order ID</th>
                  <th className="px-6 py-4 font-semibold">Buyer</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Amount</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-slate-500 dark:text-slate-400"
                    >
                      Loading recent sales...
                    </td>
                  </tr>
                ) : stats?.recentSales.length ? (
                  stats.recentSales.map((sale, index) => (
                    <tr
                      key={`${sale.orderId}-${sale.product}-${index}`}
                      className="transition hover:bg-slate-50 dark:hover:bg-slate-700/30"
                    >
                      <td className="px-6 py-5 font-semibold">
                        {sale.product}
                      </td>

                      <td className="px-6 py-5 text-slate-500 dark:text-slate-400">
                        #{sale.orderId.slice(-8).toUpperCase()}
                      </td>

                      <td className="px-6 py-5">{sale.buyer}</td>

                      <td className="px-6 py-5 text-slate-500 dark:text-slate-400">
                        {formatDate(sale.date)}
                      </td>

                      <td className="px-6 py-5 font-bold">
                        {formatCurrency(sale.amount)}

                        {sale.quantity > 1 && (
                          <span className="ml-1 text-xs font-normal text-slate-500">
                            ({sale.quantity} units)
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(sale.status)}`}
                        >
                          {sale.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center">
                      <ShoppingBag
                        size={35}
                        className="mx-auto mb-3 text-slate-400"
                      />

                      <p className="font-semibold">No sales yet</p>

                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Your successful sales will appear here.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Seller Tips */}
        <section className="mt-8 rounded-2xl bg-gradient-to-r from-purple-700 to-cyan-600 p-7 text-white sm:p-9">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-white/80">
                <TrendingUp size={19} />

                <span className="text-sm font-semibold">
                  Grow Your Business
                </span>
              </div>

              <h2 className="text-2xl font-bold">
                Ready to reach more customers?
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
                Add quality digital products, improve your listings and
                provide great customer experiences.
              </p>
            </div>

            <Link
              href="/dashboard/seller/products/add"
              onClick={() =>
                handleNavigation("Opening Add New Product...")
              }
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-purple-700 transition hover:bg-slate-100"
            >
              Add Product
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}