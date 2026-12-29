"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle,
  Clock,
  CreditCard,
  Package,
  RefreshCw,
  ShoppingBag,
  ShoppingCart,
  Star,
  TrendingUp,
  UserRound,
  XCircle,
} from "lucide-react";

import { useCart } from "@/context/CartContext";
import orderService from "@/services/order.service";
import reviewService from "@/services/review.service";
import type { Order } from "@/services/order.service";

const activities = [
  {
    title: "Explore Products",
    description: "Discover premium templates, graphics and UI kits.",
    href: "/explore",
    icon: ShoppingBag,
    color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  },
  {
    title: "My Purchases",
    description: "View your purchased digital products.",
    href: "/dashboard/buyer/purchases",
    icon: Package,
    color: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
  },
  {
    title: "My Reviews",
    description: "Manage your product reviews.",
    href: "/dashboard/buyer/reviews",
    icon: Star,
    color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  },
  {
    title: "My Profile",
    description: "Update your personal information.",
    href: "/dashboard/buyer/profile",
    icon: UserRound,
    color: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  },
];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const formatCurrency = (amount: number) =>
  currencyFormatter.format(amount || 0);

const getStatusStyle = (status: string) => {
  switch (status?.toLowerCase()) {
    case "delivered":
    case "paid":
    case "succeeded":
      return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";

    case "processing":
    case "pending":
      return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";

    case "cancelled":
    case "failed":
    case "refunded":
      return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";

    case "shipped":
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";

    default:
      return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";
  }
};

export default function BuyerDashboardPage() {
  const { cartCount, cartTotal } = useCart();

  const [orders, setOrders] = useState<Order[]>([]);
  const [totalPurchases, setTotalPurchases] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [ordersResponse, reviewsResponse] = await Promise.all([
        orderService.getMyOrders({ page: 1, limit: 100 }),
        reviewService.getMyReviews(),
      ]);

      const myOrders: Order[] = ordersResponse.orders;

      setOrders(myOrders);
      setTotalPurchases(ordersResponse.pagination.total);

      // Total Spent: Calculate all order amounts using item price and quantity.
      const totalAmount = myOrders.reduce((orderTotal, order) => {
        const amount = Array.isArray(order.items)
          ? order.items.reduce(
              (itemTotal, item) =>
                itemTotal +
                Number(item.price || 0) * Number(item.quantity || 0),
              0,
            )
          : Number(order.total || order.subtotal || 0);

        return orderTotal + amount;
      }, 0);

      setTotalSpent(totalAmount);
      setTotalReviews(reviewsResponse.length);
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
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Monthly spending based on paid orders.
  const monthlySpending = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();

    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));

    const month = date.toLocaleString("en-US", {
      month: "short",
    });

    const year = date.getFullYear();

    const amount = orders
      .filter((order) => {
        if (order.paymentStatus !== "paid" || !order.createdAt) {
          return false;
        }

        const orderDate = new Date(order.createdAt);

        return (
          !Number.isNaN(orderDate.getTime()) &&
          orderDate.getMonth() === date.getMonth() &&
          orderDate.getFullYear() === year
        );
      })
      .reduce((total, order) => total + Number(order.total || 0), 0);

    return {
      month,
      amount,
    };
  });

  const maxSpending = Math.max(
    ...monthlySpending.map((item) => item.amount),
    1,
  );

  // Purchase status breakdown.
  const statusCounts = [
    {
      label: "Delivered",
      count: orders.filter((order) => order.status === "delivered").length,
      color: "bg-green-500",
      icon: CheckCircle,
    },
    {
      label: "Processing",
      count: orders.filter((order) => order.status === "processing").length,
      color: "bg-yellow-500",
      icon: Clock,
    },
    {
      label: "Shipped",
      count: orders.filter((order) => order.status === "shipped").length,
      color: "bg-blue-500",
      icon: ShoppingBag,
    },
    {
      label: "Cancelled",
      count: orders.filter((order) => order.status === "cancelled").length,
      color: "bg-red-500",
      icon: XCircle,
    },
  ];

  const totalStatusOrders = statusCounts.reduce(
    (total, item) => total + item.count,
    0,
  );

  const recentOrders = [...orders]
    .sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;

      return dateB - dateA;
    })
    .slice(0, 5);

  const stats = [
    {
      title: "Total Purchases",
      value: String(totalPurchases),
      icon: Package,
      color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    },
    {
      title: "Total Spent",
      value: formatCurrency(totalSpent),
      icon: CreditCard,
      color: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
    },
    {
      title: "My Reviews",
      value: String(totalReviews),
      icon: Star,
      color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    },
    {
      title: "Cart Items",
      value: String(cartCount),
      icon: ShoppingCart,
      color: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
    },
  ];

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-primary">Buyer Account</p>

            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              Buyer Dashboard
            </h1>

            <p className="mt-3 text-muted-foreground">
              Welcome back! Track your purchases and manage your account.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchDashboardData}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </section>

        {/* Welcome Banner */}
        <section className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-purple-700 to-cyan-600 p-6 text-white sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-semibold text-white/80">
                YOUR BUYER OVERVIEW
              </p>

              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                Welcome to Your Dashboard!
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-white/80">
                Manage your purchases, check your spending, track your orders
                and discover your next favorite digital product.
              </p>

              <Link
                href="/explore"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-purple-700 transition hover:bg-gray-100"
              >
                Explore Products
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="hidden rounded-2xl bg-white/15 p-6 md:block">
              <ShoppingBag size={64} strokeWidth={1.4} />
            </div>
          </div>
        </section>

        {/* Error Message */}
        {error && (
          <div className="mb-6 flex flex-col justify-between gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400 sm:flex-row sm:items-center">
            <p>{error}</p>

            <button
              type="button"
              onClick={fetchDashboardData}
              className="font-semibold underline"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Statistics */}
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold">Overview</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              A summary of your buyer account.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {stat.title}
                      </p>

                      <h3 className="mt-3 text-2xl font-bold">
                        {loading ? "..." : stat.value}
                      </h3>
                    </div>

                    <div className={`rounded-xl p-4 ${stat.color}`}>
                      <Icon size={25} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Cart Summary */}
        <section className="mb-10 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                  <ShoppingCart size={24} />
                </div>

                <h2 className="text-xl font-bold">Your Shopping Cart</h2>
              </div>

              <p className="mt-3 text-sm text-muted-foreground">
                You currently have {cartCount} item(s) in your cart.
              </p>

              <p className="mt-2 text-xl font-bold text-primary">
                Cart Total: {formatCurrency(cartTotal)}
              </p>
            </div>

            <Link
              href="/cart"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90"
            >
              View Cart
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>

        {/* Analytics */}
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold">Purchase Analytics</h2>

            <p className="mt-1 text-sm text-muted-foreground">
              An overview of your spending and purchase activity.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Monthly Spending */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold">Monthly Spending</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Paid purchases over the last 6 months
                  </p>
                </div>

                <div className="rounded-xl bg-cyan-100 p-3 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400">
                  <TrendingUp size={22} />
                </div>
              </div>

              <div className="flex h-56 items-end justify-between gap-3 border-b border-border pb-2">
                {monthlySpending.map((item) => {
                  const height =
                    item.amount > 0
                      ? Math.max((item.amount / maxSpending) * 100, 5)
                      : 0;

                  return (
                    <div
                      key={item.month}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <span className="text-center text-[10px] font-semibold text-muted-foreground sm:text-xs">
                        {item.amount > 0
                          ? formatCurrency(item.amount)
                          : ""}
                      </span>

                      <div
                        className="flex w-full items-end justify-center"
                        style={{ height: "75%" }}
                      >
                        <div
                          className="w-full max-w-12 rounded-t-lg bg-gradient-to-t from-purple-700 to-cyan-500 transition-all duration-500"
                          style={{ height: `${height}%` }}
                          title={`${item.month}: ${formatCurrency(item.amount)}`}
                        />
                      </div>

                      <span className="text-xs font-medium text-muted-foreground">
                        {item.month}
                      </span>
                    </div>
                  );
                })}
              </div>

              {!loading &&
                monthlySpending.every((item) => item.amount === 0) && (
                  <p className="mt-4 text-center text-xs text-muted-foreground">
                    No paid purchases found in the last 6 months.
                  </p>
                )}
            </div>

            {/* Purchase Status */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold">Purchase Status</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Your order delivery overview
                  </p>
                </div>

                <div className="rounded-xl bg-purple-100 p-3 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
                  <BarChart3 size={22} />
                </div>
              </div>

              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Total Orders
                  </span>

                  <span className="text-2xl font-bold">
                    {loading ? "..." : totalPurchases}
                  </span>
                </div>

                <div className="flex h-3 overflow-hidden rounded-full bg-muted">
                  {statusCounts.map((item) => (
                    <div
                      key={item.label}
                      className={`${item.color} transition-all duration-500`}
                      style={{
                        width:
                          totalStatusOrders > 0
                            ? `${(item.count / totalStatusOrders) * 100}%`
                            : "0%",
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {statusCounts.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`rounded-lg p-2 ${item.color} bg-opacity-15`}
                        >
                          <Icon size={17} />
                        </div>

                        <span className="text-sm font-medium">
                          {item.label}
                        </span>
                      </div>

                      <span className="font-bold">
                        {loading ? "..." : item.count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Recent Purchases */}
        <section className="mb-10 rounded-2xl border border-border bg-card shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-border p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold">Recent Purchases</h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Your latest order activity.
              </p>
            </div>

            <Link
              href="/dashboard/buyer/purchases"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              View All
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-6 py-4 font-semibold">Order ID</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Amount</th>
                  <th className="px-6 py-4 font-semibold">Payment</th>
                  <th className="px-6 py-4 font-semibold">Order Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-10 text-center text-muted-foreground"
                    >
                      Loading purchases...
                    </td>
                  </tr>
                ) : recentOrders.length > 0 ? (
                  recentOrders.map((order) => (
                    <tr
                      key={order._id}
                      className="transition hover:bg-muted/30"
                    >
                      <td className="px-6 py-4 font-semibold">
                        #{String(order._id).slice(-8)}
                      </td>

                      <td className="px-6 py-4 text-muted-foreground">
                        {order.createdAt &&
                        !Number.isNaN(new Date(order.createdAt).getTime())
                          ? new Date(order.createdAt).toLocaleDateString()
                          : "—"}
                      </td>

                      <td className="px-6 py-4 font-semibold">
                        {formatCurrency(order.total)}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(order.paymentStatus)}`}
                        >
                          {order.paymentStatus}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(order.status)}`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center"
                    >
                      <Package
                        size={35}
                        className="mx-auto mb-3 text-muted-foreground"
                      />

                      <p className="font-semibold">No purchases yet</p>

                      <p className="mt-1 text-sm text-muted-foreground">
                        Explore products and make your first purchase.
                      </p>

                      <Link
                        href="/explore"
                        className="mt-4 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                      >
                        Explore Products
                        <ArrowUpRight size={16} />
                      </Link>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-10">
          <div className="mb-6">
            <h2 className="text-xl font-bold">Quick Actions</h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Everything you need to manage your buyer account.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {activities.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
                >
                  <div className={`mb-5 inline-flex rounded-xl p-4 ${item.color}`}>
                    <Icon size={26} />
                  </div>

                  <h3 className="text-lg font-bold transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>

                  <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Open Page
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Final CTA */}
        <section className="rounded-2xl bg-gradient-to-r from-purple-700 to-cyan-600 p-8 text-white">
          <h2 className="text-2xl font-bold">
            Discover Your Next Favorite Product!
          </h2>

          <p className="mt-3 max-w-xl leading-7 text-white/80">
            Explore digital products and find the perfect resources for your
            creative projects.
          </p>

          <Link
            href="/explore"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-purple-700 transition hover:bg-gray-100"
          >
            Start Exploring
            <ArrowUpRight size={18} />
          </Link>
        </section>
      </div>
    </main>
  );
}