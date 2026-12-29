"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ShoppingBag,
  Search,
  Eye,
  Package,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import orderService, {
  Order,
  OrderStatus,
  PaymentStatus,
} from "@/services/order.service";

const statusOptions: OrderStatus[] = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const paymentColors: Record<PaymentStatus, string> = {
  unpaid:
    "bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400",
  paid: "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
  failed: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
  refunded:
    "bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400",
};

const statusColors: Record<OrderStatus, string> = {
  pending:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400",
  processing:
    "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  shipped:
    "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-400",
  delivered:
    "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
  cancelled: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
};

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
};

const formatStatus = (status: string) =>
  status.charAt(0).toUpperCase() + status.slice(1);

export default function OrderManagement() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const fetchOrders = useCallback(async (showSuccessToast = false) => {
    try {
      setLoading(true);

      const response = await orderService.getAllOrders({
        page: 1,
        limit: 100,
      });

      setOrders(response.orders);

      if (showSuccessToast) {
        toast.success("Orders refreshed successfully.");
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load orders.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchOrders();
  }, [fetchOrders]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const query = search.toLowerCase();

      const customerName =
        order.shippingAddress?.name ||
        (order.shippingAddress as { fullName?: string })?.fullName ||
        "";

      const matchesSearch =
        order._id.toLowerCase().includes(query) ||
        customerName.toLowerCase().includes(query) ||
        order.items.some((item) => item.title.toLowerCase().includes(query));

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      const matchesPayment =
        paymentFilter === "All" || order.paymentStatus === paymentFilter;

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
    (order) => order.status === "pending" || order.status === "processing",
  ).length;

  const updateOrderStatus = async (
    order: Order,
    status: OrderStatus,
  ) => {
    if (order.status === status) return;

    if (
      !window.confirm(
        `Are you sure you want to change this order status to ${status}?`,
      )
    ) {
      toast.info("Order status change cancelled.");
      return;
    }

    try {
      setUpdatingId(order._id);

      const updatedOrder = await orderService.updateOrderStatus(order._id, {
        status,
      });

      setOrders((previous) =>
        previous.map((item) =>
          item._id === order._id ? updatedOrder : item,
        ),
      );

      if (selectedOrder?._id === order._id) {
        setSelectedOrder(updatedOrder);
      }

      toast.success("Order status updated successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update order status.",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    toast.info("Order details opened.");
  };

  const handleCloseDetails = () => {
    setSelectedOrder(null);
    toast.info("Order details closed.");
  };

  const handleStatusFilter = (value: string) => {
    setStatusFilter(value);

    toast.info(
      value === "All"
        ? "Showing orders with all statuses."
        : `Showing ${formatStatus(value)} orders.`,
    );
  };

  const handlePaymentFilter = (value: string) => {
    setPaymentFilter(value);

    toast.info(
      value === "All"
        ? "Showing orders with all payment statuses."
        : `Showing ${formatStatus(value)} payments.`,
    );
  };

  const stats = [
    {
      title: "Total Orders",
      value: orders.length.toLocaleString(),
      icon: ShoppingBag,
      color:
        "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    },
    {
      title: "Total Paid Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color:
        "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    },
    {
      title: "Delivered Orders",
      value: completedOrders.toLocaleString(),
      icon: CheckCircle,
      color: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    },
    {
      title: "Pending Orders",
      value: pendingOrders.toLocaleString(),
      icon: Clock,
      color:
        "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    },
  ];

  return (
    <section>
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
                  <h3 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </h3>
                </div>

                <div className={`rounded-xl p-3 ${stat.color}`}>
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
                Manage orders retrieved from your marketplace database.
              </p>
            </div>

            <button
              type="button"
              onClick={() => void fetchOrders(true)}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 disabled:opacity-50 dark:border-gray-600 dark:text-gray-200"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white sm:w-60"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => handleStatusFilter(event.target.value)}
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
              onChange={(event) => handlePaymentFilter(event.target.value)}
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
            >
              <option value="All">All Payments</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
              <option value="failed">Failed</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-gray-50 dark:bg-gray-900/60">
              <tr className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                <th className="px-6 py-4 font-semibold">Order ID</th>
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Products</th>
                <th className="px-6 py-4 font-semibold">Amount</th>
                <th className="px-6 py-4 font-semibold">Payment</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-6 py-16 text-center">
                    <Loader2
                      className="mx-auto animate-spin text-purple-600"
                      size={30}
                    />
                    <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                      Loading orders...
                    </p>
                  </td>
                </tr>
              ) : filteredOrders.length > 0 ? (
                filteredOrders.map((order) => {
                  const customerName =
                    order.shippingAddress?.name ||
                    (order.shippingAddress as { fullName?: string })
                      ?.fullName ||
                    "Customer";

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
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                          {order.shippingAddress?.phone || "No phone"}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          {order.items.length > 0
                            ? order.items[0].title
                            : "No products"}
                        </p>
                        {order.items.length > 1 && (
                          <p className="mt-1 text-xs text-gray-500">
                            +{order.items.length - 1} more products
                          </p>
                        )}
                      </td>

                      <td className="px-6 py-5 text-sm font-semibold text-gray-900 dark:text-white">
                        ${order.total.toFixed(2)}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${paymentColors[order.paymentStatus]}`}
                        >
                          {formatStatus(order.paymentStatus)}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[order.status]}`}
                        >
                          {formatStatus(order.status)}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-500 dark:text-gray-400">
                        {formatDate(order.createdAt)}
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            title="View order"
                            onClick={() => handleViewOrder(order)}
                            className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-600 dark:text-gray-300"
                          >
                            <Eye size={16} />
                          </button>

                          <select
                            aria-label="Update order status"
                            value={order.status}
                            disabled={
                              updatingId === order._id ||
                              (order.paymentMethod === "stripe" &&
                                order.paymentStatus !== "paid")
                            }
                            onChange={(event) =>
                              updateOrderStatus(
                                order,
                                event.target.value as OrderStatus,
                              )
                            }
                            className="max-w-[125px] rounded-lg border border-gray-200 bg-white px-2 py-2 text-xs text-gray-700 outline-none focus:border-purple-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                          >
                            {statusOptions.map((status) => (
                              <option key={status} value={status}>
                                {formatStatus(status)}
                              </option>
                            ))}
                          </select>

                          {updatingId === order._id && (
                            <Loader2
                              size={16}
                              className="animate-spin text-purple-600"
                            />
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                  >
                    {orders.length === 0
                      ? "No orders found in the database."
                      : "No matching orders found. Try changing your filters."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-200 px-6 py-4 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredOrders.length} of {orders.length} retrieved orders
          </p>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={handleCloseDetails}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-details-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3
                id="order-details-title"
                className="text-xl font-bold text-gray-900 dark:text-white"
              >
                Order Details
              </h3>

              <button
                type="button"
                onClick={handleCloseDetails}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <XCircle size={21} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-900">
                <p className="text-xs text-gray-500">Order ID</p>
                <p className="mt-1 break-all font-semibold text-gray-900 dark:text-white">
                  {selectedOrder._id}
                </p>
              </div>

              <div>
                <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                  Shipping Address
                </h4>
                <div className="rounded-xl border border-gray-200 p-4 text-sm leading-6 text-gray-600 dark:border-gray-700 dark:text-gray-300">
                  <p>
                    {selectedOrder.shippingAddress?.name ||
                      (selectedOrder.shippingAddress as { fullName?: string })
                        ?.fullName ||
                      "Customer"}
                  </p>
                  <p>{selectedOrder.shippingAddress?.phone}</p>
                  <p>{selectedOrder.shippingAddress?.address}</p>
                  <p>{selectedOrder.shippingAddress?.city}</p>
                  <p>{selectedOrder.shippingAddress?.country}</p>
                </div>
              </div>

              <div>
                <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                  Order Items
                </h4>

                <div className="space-y-3">
                  {selectedOrder.items.map((item, index) => (
                    <div
                      key={`${item.product}-${index}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-3 dark:border-gray-700"
                    >
                      <div className="flex items-center gap-2">
                        <Package size={18} className="text-purple-500" />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {item.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            Quantity: {item.quantity}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-gray-200 pt-4 text-sm dark:border-gray-700">
                <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  <span>Subtotal</span>
                  <span>${selectedOrder.subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between font-bold text-gray-900 dark:text-white">
                  <span>Total</span>
                  <span>${selectedOrder.total.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  <span>Payment Method</span>
                  <span>{selectedOrder.paymentMethod}</span>
                </div>

                <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  <span>Payment Status</span>
                  <span>{formatStatus(selectedOrder.paymentStatus)}</span>
                </div>

                <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  <span>Order Status</span>
                  <span>{formatStatus(selectedOrder.status)}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseDetails}
              className="mt-6 w-full rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </section>
  );
}