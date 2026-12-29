"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  Store,
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  UserRound,
  PieChart,
  Layers,
} from "lucide-react";

import dashboardService, {
  type DashboardStats,
  type DashboardOrder,
} from "@/services/dashboard.service";

const quickLinks = [
  {
    title: "Manage Users",
    description: "View and manage registered users.",
    href: "/dashboard/admin/users",
    icon: Users,
  },
  {
    title: "Manage Sellers",
    description: "Review and manage seller accounts.",
    href: "/dashboard/admin/sellers",
    icon: Store,
  },
  {
    title: "Manage Products",
    description: "Review and control marketplace products.",
    href: "/dashboard/admin/products",
    icon: Package,
  },
  {
    title: "Manage Orders",
    description: "Track customer orders and transactions.",
    href: "/dashboard/admin/orders",
    icon: ShoppingBag,
  },
  {
    title: "Manage Payments",
    description: "Monitor payment records.",
    href: "/dashboard/admin/payments",
    icon: DollarSign,
  },
  {
    title: "Manage Reviews",
    description: "Monitor customer feedback.",
    href: "/dashboard/admin/reviews",
    icon: CheckCircle,
  },
];

const colorClasses: Record<string, string> = {
  blue: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
  purple:
    "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  cyan: "bg-cyan-100 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400",
  orange:
    "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
  green:
    "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
  pink: "bg-pink-100 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400",
};

const chartColors = [
  "bg-purple-600",
  "bg-cyan-500",
  "bg-blue-500",
  "bg-orange-500",
  "bg-pink-500",
  "bg-green-500",
];

const chartHexColors = [
  "#9333EA",
  "#06B6D4",
  "#3B82F6",
  "#F97316",
  "#EC4899",
  "#16A34A",
];

const roleColors: Record<string, string> = {
  admin: "bg-purple-600",
  seller: "bg-cyan-500",
  buyer: "bg-blue-500",
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 2,
  }).format(amount);

const formatCompactCurrency = (amount: number) =>
  new Intl.NumberFormat("en-BD", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(amount);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const getStatusStyle = (status: string) => {
  switch (status.toLowerCase()) {
    case "delivered":
    case "completed":
      return "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400";
    case "pending":
      return "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400";
    case "processing":
    case "shipped":
      return "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400";
    case "cancelled":
    case "failed":
      return "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400";
    default:
      return "bg-gray-100 text-gray-700 dark:bg-gray-500/10 dark:text-gray-400";
  }
};

const chartCardClass =
  "rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-6";

const chartTitleClass = "text-lg font-bold text-gray-900 dark:text-white";

export default function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await dashboardService.getDashboardStats();
      setDashboard(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load dashboard information.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const stats = [
    {
      title: "Total Users",
      value: dashboard?.totalUsers ?? 0,
      icon: Users,
      color: "blue",
    },
    {
      title: "Total Sellers",
      value: dashboard?.totalSellers ?? 0,
      icon: Store,
      color: "purple",
    },
    {
      title: "Total Buyers",
      value: dashboard?.totalBuyers ?? 0,
      icon: UserRound,
      color: "cyan",
    },
    {
      title: "Total Products",
      value: dashboard?.totalProducts ?? 0,
      icon: Package,
      color: "orange",
    },
    {
      title: "Published Products",
      value: dashboard?.totalPublishedProducts ?? 0,
      icon: CheckCircle,
      color: "green",
    },
    {
      title: "Draft Products",
      value: dashboard?.totalDraftProducts ?? 0,
      icon: Layers,
      color: "pink",
    },
    {
      title: "Total Orders",
      value: dashboard?.totalOrders ?? 0,
      icon: ShoppingBag,
      color: "blue",
    },
    {
      title: "Verified Revenue",
      value: formatCurrency(dashboard?.totalRevenue ?? 0),
      icon: DollarSign,
      color: "green",
    },
    {
      title: "Successful Payments",
      value: dashboard?.totalSuccessfulPayments ?? 0,
      icon: TrendingUp,
      color: "purple",
    },
  ];

  const getOrderProducts = (order: DashboardOrder) => {
    if (!order.items?.length) return "Digital Product";

    return order.items
      .map((item) => `${item.title} × ${item.quantity}`)
      .join(", ");
  };

  const monthlyData = dashboard?.monthlyAnalytics ?? [];

  const maxRevenue = Math.max(
    ...monthlyData.map((item) => item.revenue),
    1,
  );

  const maxOrders = Math.max(
    ...monthlyData.map((item) => item.orders),
    1,
  );

  const categories = dashboard?.categoryDistribution ?? [];
  const roles = dashboard?.userRoleBreakdown ?? [];

  const totalCategoryProducts = categories.reduce(
    (sum, item) => sum + item.count,
    0,
  );

  const totalRoleUsers = roles.reduce(
    (sum, item) => sum + item.count,
    0,
  );

  let categoryOffset = 0;

  const categoryGradient = categories.length
    ? `conic-gradient(${categories
        .map((item, index) => {
          const percentage =
            totalCategoryProducts > 0
              ? (item.count / totalCategoryProducts) * 100
              : 0;

          const start = categoryOffset;
          categoryOffset += percentage;

          return `${chartHexColors[index % chartHexColors.length]} ${start}% ${categoryOffset}%`;
        })
        .join(", ")})`
    : "conic-gradient(#e5e7eb 0% 100%)";

  const totalRevenue = dashboard?.totalRevenue ?? 0;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#0F172A] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600 dark:text-purple-400">
              PixelMart / Admin Panel
            </p>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Monitor your marketplace and manage platform activities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={fetchDashboard}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-400">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Admin Panel Active
            </div>
          </div>
        </div>

        <div className="mb-8 rounded-2xl bg-gradient-to-r from-purple-700 to-cyan-600 p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-purple-100">
                Welcome Back, Admin!
              </p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                Manage PixelMart with Confidence
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-purple-100">
                Keep track of users, sellers, products, orders, payments, and
                reviews from one central dashboard.
              </p>
            </div>
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <TrendingUp size={34} />
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6 flex flex-col justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400 sm:flex-row sm:items-center">
            <p className="text-sm">{error}</p>
            <button
              onClick={fetchDashboard}
              className="text-sm font-semibold underline"
            >
              Try Again
            </button>
          </div>
        )}

        <section className="mb-8">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Platform Overview
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Live statistics from your marketplace.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        {stat.title}
                      </p>
                      <h3 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
                        {loading ? "..." : stat.value}
                      </h3>
                    </div>
                    <div
                      className={`rounded-xl p-3 ${colorClasses[stat.color]}`}
                    >
                      <Icon size={24} />
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                    Live data from marketplace
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-8">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Analytics & Reports
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Real-time insights into your marketplace performance.
            </p>
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            <div className={chartCardClass}>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className={chartTitleClass}>
                    Monthly Verified Revenue
                  </h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Revenue from successful payments · Last 6 months
                  </p>
                </div>
                <div className="rounded-xl bg-purple-100 p-3 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                  <DollarSign size={22} />
                </div>
              </div>

              <div className="mb-5">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {loading ? "..." : formatCurrency(totalRevenue)}
                </p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Total verified platform revenue
                </p>
              </div>

              {loading ? (
                <div className="flex h-52 items-center justify-center text-sm text-gray-400">
                  Loading chart...
                </div>
              ) : monthlyData.length ? (
                <div className="flex h-52 items-end gap-3 border-b border-gray-200 pb-2 dark:border-gray-700 sm:gap-5">
                  {monthlyData.map((item) => (
                    <div
                      key={item.month}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400 sm:text-xs">
                        {formatCompactCurrency(item.revenue)}
                      </span>
                      <div className="flex h-[75%] w-full items-end">
                        <div
                          title={formatCurrency(item.revenue)}
                          className="w-full rounded-t-lg bg-gradient-to-t from-purple-700 to-purple-400 transition-all duration-500 hover:from-cyan-600 hover:to-cyan-400"
                          style={{
                            height: `${
                              item.revenue > 0
                                ? Math.max(
                                    (item.revenue / maxRevenue) * 100,
                                    4,
                                  )
                                : 2
                            }%`,
                          }}
                        />
                      </div>
                      <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400 sm:text-xs">
                        {item.month.split(" ")[0]}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-52 items-center justify-center rounded-xl bg-gray-50 text-sm text-gray-500 dark:bg-gray-900/40 dark:text-gray-400">
                  No revenue data available yet.
                </div>
              )}
            </div>

            <div className={chartCardClass}>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className={chartTitleClass}>Monthly Orders</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Order volume · Last 6 months
                  </p>
                </div>
                <div className="rounded-xl bg-cyan-100 p-3 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400">
                  <ShoppingBag size={22} />
                </div>
              </div>

              <div className="mb-5">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {loading ? "..." : dashboard?.totalOrders ?? 0}
                </p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Total marketplace orders
                </p>
              </div>

              {loading ? (
                <div className="flex h-52 items-center justify-center text-sm text-gray-400">
                  Loading chart...
                </div>
              ) : monthlyData.length ? (
                <div className="flex h-52 items-end gap-3 border-b border-gray-200 pb-2 dark:border-gray-700 sm:gap-5">
                  {monthlyData.map((item) => (
                    <div
                      key={item.month}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                        {item.orders}
                      </span>
                      <div className="flex h-[75%] w-full items-end">
                        <div
                          title={`${item.orders} orders`}
                          className="w-full rounded-t-lg bg-gradient-to-t from-cyan-600 to-cyan-400 transition-all duration-500 hover:from-purple-700 hover:to-purple-400"
                          style={{
                            height: `${
                              item.orders > 0
                                ? Math.max(
                                    (item.orders / maxOrders) * 100,
                                    4,
                                  )
                                : 2
                            }%`,
                          }}
                        />
                      </div>
                      <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400 sm:text-xs">
                        {item.month.split(" ")[0]}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-52 items-center justify-center rounded-xl bg-gray-50 text-sm text-gray-500 dark:bg-gray-900/40 dark:text-gray-400">
                  No order data available yet.
                </div>
              )}
            </div>

            <div className={chartCardClass}>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className={chartTitleClass}>
                    Product Category Distribution
                  </h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Products grouped by category
                  </p>
                </div>
                <div className="rounded-xl bg-orange-100 p-3 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
                  <PieChart size={22} />
                </div>
              </div>

              {loading ? (
                <div className="flex h-52 items-center justify-center text-sm text-gray-400">
                  Loading chart...
                </div>
              ) : categories.length ? (
                <div className="flex flex-col items-center gap-8 py-4 sm:flex-row">
                  <div className="relative h-48 w-48 shrink-0">
                    <div
                      className="h-full w-full rounded-full"
                      style={{ background: categoryGradient }}
                    />
                    <div className="absolute inset-7 flex flex-col items-center justify-center rounded-full bg-white dark:bg-gray-800">
                      <span className="text-3xl font-bold text-gray-900 dark:text-white">
                        {totalCategoryProducts}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Products
                      </span>
                    </div>
                  </div>

                  <div className="w-full space-y-4">
                    {categories.map((item, index) => {
                      const percentage =
                        totalCategoryProducts > 0
                          ? (item.count / totalCategoryProducts) * 100
                          : 0;

                      return (
                        <div key={item.category}>
                          <div className="mb-2 flex items-center justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className={`h-3 w-3 shrink-0 rounded-full ${chartColors[index % chartColors.length]}`}
                              />
                              <span className="truncate text-sm font-medium capitalize text-gray-700 dark:text-gray-300">
                                {item.category}
                              </span>
                            </div>
                            <span className="text-sm font-semibold text-gray-900 dark:text-white">
                              {item.count}
                            </span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                            <div
                              className={`h-full rounded-full ${chartColors[index % chartColors.length]}`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="flex h-52 items-center justify-center rounded-xl bg-gray-50 text-sm text-gray-500 dark:bg-gray-900/40 dark:text-gray-400">
                  No product categories available.
                </div>
              )}
            </div>

            <div className={chartCardClass}>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className={chartTitleClass}>User Role Breakdown</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Platform users by account type
                  </p>
                </div>
                <div className="rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <Users size={22} />
                </div>
              </div>

              {loading ? (
                <div className="flex h-52 items-center justify-center text-sm text-gray-400">
                  Loading chart...
                </div>
              ) : roles.length ? (
                <div className="space-y-6 py-3">
                  <div className="flex items-center justify-between gap-4 rounded-xl bg-gray-50 p-4 dark:bg-gray-900/40">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Total Registered Users
                      </p>
                      <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
                        {totalRoleUsers}
                      </p>
                    </div>
                    <div className="rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                      <UserRound size={25} />
                    </div>
                  </div>

                  <div className="flex h-5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                    {roles.map((item) => (
                      <div
                        key={item.role}
                        className={`${roleColors[item.role] || "bg-gray-500"} transition-all`}
                        style={{
                          width: `${
                            totalRoleUsers > 0
                              ? (item.count / totalRoleUsers) * 100
                              : 0
                          }%`,
                        }}
                        title={`${item.role}: ${item.count}`}
                      />
                    ))}
                  </div>

                  <div className="space-y-4">
                    {roles.map((item) => {
                      const percentage =
                        totalRoleUsers > 0
                          ? (item.count / totalRoleUsers) * 100
                          : 0;

                      return (
                        <div
                          key={item.role}
                          className="flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`h-3 w-3 rounded-full ${roleColors[item.role] || "bg-gray-500"}`}
                            />
                            <span className="text-sm font-medium capitalize text-gray-700 dark:text-gray-300">
                              {item.role}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-bold text-gray-900 dark:text-white">
                              {item.count}
                            </span>
                            <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                              ({percentage.toFixed(1)}%)
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="flex h-52 items-center justify-center rounded-xl bg-gray-50 text-sm text-gray-500 dark:bg-gray-900/40 dark:text-gray-400">
                  No user role data available.
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="mb-8">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Platform Management
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Manage all major sections of your marketplace.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-purple-500"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-purple-100 p-3 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                      <Icon size={23} />
                    </div>
                    <ArrowUpRight
                      size={20}
                      className="text-gray-400 transition group-hover:text-purple-600 dark:group-hover:text-purple-400"
                    />
                  </div>
                  <h3 className="mt-5 font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex flex-col justify-between gap-3 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:p-6 dark:border-gray-700">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Recent Orders
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Latest marketplace transactions.
              </p>
            </div>
            <Link
              href="/dashboard/admin/orders"
              className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700 dark:text-purple-400"
            >
              View All Orders
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-gray-50 dark:bg-gray-900/60">
                <tr className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  <th className="px-6 py-4 font-semibold">Order ID</th>
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Amount</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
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
                      Loading recent orders...
                    </td>
                  </tr>
                ) : dashboard?.recentOrders?.length ? (
                  dashboard.recentOrders.map((order) => (
                    <tr
                      key={order._id}
                      className="transition hover:bg-gray-50 dark:hover:bg-gray-700/30"
                    >
                      <td className="px-6 py-5 text-sm font-semibold text-purple-600 dark:text-purple-400">
                        #{order._id.slice(-8).toUpperCase()}
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                          {order.user?.name || "Unknown Customer"}
                        </p>
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                          {order.user?.email || "No email"}
                        </p>
                      </td>
                      <td className="max-w-[240px] px-6 py-5 text-sm text-gray-700 dark:text-gray-300">
                        <p className="line-clamp-2">
                          {getOrderProducts(order)}
                        </p>
                      </td>
                      <td className="px-6 py-5 text-sm font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(order.total ?? order.totalAmount ?? 0)}
                      </td>
                      <td className="px-6 py-5 text-sm text-gray-600 dark:text-gray-400">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(order.status)}`}
                        >
                          {order.status.toLowerCase() === "delivered" ? (
                            <CheckCircle size={13} />
                          ) : order.status.toLowerCase() === "pending" ? (
                            <Clock size={13} />
                          ) : (
                            <AlertCircle size={13} />
                          )}
                          {order.status}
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
                      No orders found yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}