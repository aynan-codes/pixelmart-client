"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ShoppingBag,
  Search,
  ArrowLeft,
  Eye,
  Package,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  Loader2,
} from "lucide-react";

import orderService, {
  type Order,
  type OrderStatus,
  type PaymentStatus,
} from "@/services/order.service";

const PAGE_LIMIT = 10;

const statusOptions: OrderStatus[] = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const formatStatus = (status: string) =>
  status.charAt(0).toUpperCase() + status.slice(1);

const formatDate = (date: string) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const getPaymentLabel = (status: PaymentStatus) => {
  if (status === "paid") return "Paid";
  if (status === "refunded") return "Refunded";
  return "Unpaid";
};

// Safely convert customer name to string
const getCustomerName = (order: Order): string => {
  return String(
    order.shippingAddress?.fullName ||
      order.shippingAddress?.name ||
      "Customer",
  );
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingOrder, setUpdatingOrder] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const fetchOrders = useCallback(
    async (showToast = false, pageNumber = page) => {
      try {
        if (showToast) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        const response = await orderService.getAllOrders({
          page: pageNumber,
          limit: PAGE_LIMIT,
        });

        setOrders(response.orders);
        setTotalOrders(response.pagination.total);
        setTotalPages(Math.max(1, response.pagination.totalPages));

        if (showToast) {
          toast.success("Orders refreshed successfully.");
        }
      } catch (error) {
        console.error("Failed to load orders:", error);

        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load orders.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [page],
  );

  useEffect(() => {
    fetchOrders(false, page);
  }, [fetchOrders, page]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const customerName = getCustomerName(order);

      const productNames = order.items
        .map((item) => item.title)
        .join(" ");

      const matchesSearch =
        order._id.toLowerCase().includes(search.toLowerCase()) ||
        order.user.toLowerCase().includes(search.toLowerCase()) ||
        customerName.toLowerCase().includes(search.toLowerCase()) ||
        productNames.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      const matchesPayment =
        paymentFilter === "All" ||
        order.paymentStatus === paymentFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [orders, search, statusFilter, paymentFilter]);

  const totalRevenue = orders
    .filter((order) => order.paymentStatus === "paid")
    .reduce((total, order) => total + order.total, 0);

  const completedOrders = orders.filter(
    (order) => order.status === "delivered",
  ).length;

  const pendingOrders = orders.filter(
    (order) =>
      order.status === "pending" ||
      order.status === "processing",
  ).length;

  const updateOrderStatus = async (
    order: Order,
    status: OrderStatus,
  ) => {
    if (order.status === status) return;

    const confirmed = window.confirm(
      `Are you sure you want to change order ${order._id.slice(-8)} to ${formatStatus(status)}?`,
    );

    if (!confirmed) {
      toast.info("Order status update cancelled.");
      return;
    }

    try {
      setUpdatingOrder(order._id);

      const updatedOrder = await orderService.updateOrderStatus(
        order._id,
        { status },
      );

      setOrders((previous) =>
        previous.map((item) =>
          item._id === order._id ? updatedOrder : item,
        ),
      );

      toast.success(
        `Order status changed to ${formatStatus(status)}.`,
      );
    } catch (error) {
      console.error("Order status update failed:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update order status.",
      );
    } finally {
      setUpdatingOrder(null);
    }
  };

  const cancelOrder = async (order: Order) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel order ${order._id.slice(-8)}?`,
    );

    if (!confirmed) {
      toast.info("Order cancellation cancelled.");
      return;
    }

    try {
      setUpdatingOrder(order._id);

      const updatedOrder = await orderService.cancelOrder(order._id);

      setOrders((previous) =>
        previous.map((item) =>
          item._id === order._id ? updatedOrder : item,
        ),
      );

      toast.success("Order cancelled successfully.");
    } catch (error) {
      console.error("Order cancellation failed:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to cancel order.",
      );
    } finally {
      setUpdatingOrder(null);
    }
  };

  const viewOrder = (order: Order) => {
    const products = order.items
      .map(
        (item) =>
          `${item.title} × ${item.quantity} — $${(
            item.price * item.quantity
          ).toFixed(2)}`,
      )
      .join("\n");

    toast.info(`Order #${order._id.slice(-8)}`, {
      description: `Buyer: ${getCustomerName(order)}\nTotal: $${order.total.toFixed(2)}\nPayment: ${getPaymentLabel(order.paymentStatus)}\nStatus: ${formatStatus(order.status)}\n\n${products}`,
      duration: 10000,
    });
  };

  const stats = [
    {
      title: "Total Orders",
      value: totalOrders,
      icon: ShoppingBag,
      color: "purple",
    },
    {
      title: "Total Paid Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: "green",
    },
    {
      title: "Delivered Orders",
      value: completedOrders,
      icon: CheckCircle,
      color: "blue",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: Clock,
      color: "orange",
    },
  ];

  const colors: Record<string, string> = {
    purple:
      "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    green:
      "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    blue:
      "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    orange:
      "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#0F172A] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600 dark:text-purple-400">
              Admin Dashboard / Orders
            </p>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Manage Orders
            </h1>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Monitor real customer orders, payments, and order statuses.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => fetchOrders(true)}
              disabled={refreshing}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            >
              <RefreshCw
                size={17}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              href="/dashboard/admin"
              onClick={() => toast.info("Returning to Admin Dashboard...")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </Link>
          </div>
        </div>

        {/* Statistics */}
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

        {/* Orders Table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="border-b border-gray-200 p-5 dark:border-gray-700 sm:p-6">
            <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  All Orders
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Real orders retrieved from MongoDB.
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
                    placeholder="Search orders..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white sm:w-52"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(event) => {
                    setStatusFilter(event.target.value);
                    toast.info("Order status filter updated.");
                  }}
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                >
                  <option value="All">All Order Status</option>
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {formatStatus(status)}
                    </option>
                  ))}
                </select>

                <select
                  value={paymentFilter}
                  onChange={(event) => {
                    setPaymentFilter(event.target.value);
                    toast.info("Payment filter updated.");
                  }}
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                >
                  <option value="All">All Payments</option>
                  <option value="unpaid">Unpaid</option>
                  <option value="paid">Paid</option>
                  <option value="refunded">Refunded</option>
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-gray-50 dark:bg-gray-900/60">
                <tr className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  <th className="px-6 py-4 font-semibold">Order ID</th>
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold">Products</th>
                  <th className="px-6 py-4 font-semibold">Amount</th>
                  <th className="px-6 py-4 font-semibold">Payment</th>
                  <th className="px-6 py-4 font-semibold">Order Status</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-16 text-center">
                      <Loader2
                        className="mx-auto animate-spin text-purple-600"
                        size={32}
                      />
                      <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                        Loading orders...
                      </p>
                    </td>
                  </tr>
                ) : filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => {
                    const customerName = getCustomerName(order);

                    const isUpdating = updatingOrder === order._id;

                    return (
                      <tr
                        key={order._id}
                        className="transition hover:bg-gray-50 dark:hover:bg-gray-700/30"
                      >
                        <td className="px-6 py-5 text-sm font-bold text-purple-600 dark:text-purple-400">
                          #{order._id.slice(-8).toUpperCase()}
                        </td>

                        <td className="px-6 py-5">
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">
                            {customerName}
                          </p>

                          <p className="mt-1 max-w-36 truncate text-xs text-gray-500 dark:text-gray-400">
                            ID: {order.user}
                          </p>
                        </td>

                        <td className="px-6 py-5 text-sm text-gray-700 dark:text-gray-300">
                          <div className="flex items-center gap-2">
                            <Package
                              size={17}
                              className="shrink-0 text-gray-400"
                            />

                            <span>
                              {order.items.length === 1
                                ? order.items[0].title
                                : `${order.items[0]?.title || "Product"} + ${order.items.length - 1} more`}
                            </span>
                          </div>

                          <p className="mt-1 text-xs text-gray-500">
                            {order.items.length} item(s)
                          </p>
                        </td>

                        <td className="px-6 py-5 text-sm font-semibold text-gray-900 dark:text-white">
                          ${order.total.toFixed(2)}
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              order.paymentStatus === "paid"
                                ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                                : order.paymentStatus === "unpaid"
                                  ? "bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400"
                                  : "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                            }`}
                          >
                            {getPaymentLabel(order.paymentStatus)}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <select
                            value={order.status}
                            disabled={isUpdating}
                            onChange={(event) =>
                              updateOrderStatus(
                                order,
                                event.target.value as OrderStatus,
                              )
                            }
                            className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:border-purple-500 disabled:opacity-50 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                          >
                            {statusOptions.map((status) => (
                              <option key={status} value={status}>
                                {formatStatus(status)}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="px-6 py-5 text-sm text-gray-500 dark:text-gray-400">
                          {formatDate(order.createdAt)}
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              title="View order"
                              onClick={() => viewOrder(order)}
                              className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-600 dark:text-gray-300"
                            >
                              <Eye size={16} />
                            </button>

                            {order.status !== "cancelled" &&
                              order.status !== "delivered" && (
                                <button
                                  type="button"
                                  title="Cancel order"
                                  disabled={isUpdating}
                                  onClick={() => cancelOrder(order)}
                                  className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-red-300 hover:text-red-600 disabled:opacity-50 dark:border-gray-600 dark:text-gray-300"
                                >
                                  {isUpdating ? (
                                    <Loader2
                                      size={16}
                                      className="animate-spin"
                                    />
                                  ) : (
                                    <XCircle size={16} />
                                  )}
                                </button>
                              )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={8} className="px-6 py-16 text-center">
                      <ShoppingBag
                        size={40}
                        className="mx-auto text-gray-300 dark:text-gray-600"
                      />

                      <p className="mt-4 font-semibold text-gray-700 dark:text-gray-300">
                        {orders.length === 0
                          ? "No orders available yet."
                          : "No matching orders found."}
                      </p>

                      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        {orders.length === 0
                          ? "Customer orders will appear here after purchases."
                          : "Try changing your search or filters."}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col justify-between gap-4 border-t border-gray-200 px-6 py-4 dark:border-gray-700 sm:flex-row sm:items-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Showing {filteredOrders.length} orders on page {page} of{" "}
              {totalPages} · Total {totalOrders} orders
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1 || loading}
                onClick={() => setPage((previous) => previous - 1)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-purple-300 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600 dark:text-gray-300"
              >
                Previous
              </button>

              <span className="px-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                {page} / {totalPages}
              </span>

              <button
                type="button"
                disabled={page >= totalPages || loading}
                onClick={() => setPage((previous) => previous + 1)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-purple-300 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600 dark:text-gray-300"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}