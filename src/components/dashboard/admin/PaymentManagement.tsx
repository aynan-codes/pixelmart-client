"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  CreditCard,
  Search,
  ArrowLeft,
  Eye,
  DollarSign,
  Clock,
  XCircle,
  Wallet,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import paymentService, {
  PaymentRecord,
  PaymentStatus,
} from "@/services/payment.service";

const statusStyles: Record<PaymentStatus, string> = {
  succeeded:
    "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
  pending:
    "bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400",
  failed:
    "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
  cancelled:
    "bg-gray-100 text-gray-700 dark:bg-gray-500/10 dark:text-gray-400",
  refunded:
    "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
};

const formatAmount = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount);

const formatDate = (date?: string) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(parsedDate);
};

export default function PaymentManagement() {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    PaymentStatus | "all"
  >("all");

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedPayment, setSelectedPayment] =
    useState<PaymentRecord | null>(null);

  const LIMIT = 10;

  const fetchPayments = useCallback(
    async (showRefresh = false) => {
      try {
        if (showRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        const response = await paymentService.getAllPayments({
          page,
          limit: LIMIT,
          ...(statusFilter !== "all" && {
            status: statusFilter,
          }),
        });

        setPayments(response.payments);
        setTotal(response.pagination.total);
        setTotalPages(response.pagination.totalPages);

        if (showRefresh) {
          toast.success("Payment records refreshed successfully.");
        }
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Unable to load payments."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [page, statusFilter]
  );

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  const filteredPayments = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    if (!searchTerm) return payments;

    return payments.filter((payment) => {
      return (
        payment.id.toLowerCase().includes(searchTerm) ||
        payment.orderId.toLowerCase().includes(searchTerm) ||
        payment.checkoutSessionId.toLowerCase().includes(searchTerm) ||
        payment.customer.toLowerCase().includes(searchTerm) ||
        payment.email.toLowerCase().includes(searchTerm)
      );
    });
  }, [payments, search]);

  const stats = useMemo(() => {
    return {
      total: payments.length,
      successful: payments.filter(
        (payment) => payment.status === "succeeded"
      ),
      pending: payments.filter(
        (payment) => payment.status === "pending"
      ).length,
      failed: payments.filter(
        (payment) => payment.status === "failed"
      ).length,
    };
  }, [payments]);

  const revenue = stats.successful.reduce(
    (sum, payment) => sum + payment.amount,
    0
  );

  const successfulRevenue = stats.successful.reduce(
    (sum, payment) => sum + payment.amount,
    0
  );

  const statsCards = [
    {
      title: "Payments (This Page)",
      value: stats.total,
      icon: CreditCard,
      color: "purple",
    },
    {
      title: "Successful Revenue (This Page)",
      value: formatAmount(revenue, "usd"),
      icon: DollarSign,
      color: "green",
    },
    {
      title: "Pending Payments",
      value: stats.pending,
      icon: Clock,
      color: "orange",
    },
    {
      title: "Failed Payments",
      value: stats.failed,
      icon: XCircle,
      color: "red",
    },
  ];

  const colors: Record<string, string> = {
    purple:
      "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    green:
      "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    orange:
      "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    red:
      "bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400",
  };

  const changeFilter = (value: PaymentStatus | "all") => {
    if (value === statusFilter) return;

    setStatusFilter(value);
    setPage(1);

    toast.info(
      value === "all"
        ? "Showing all payment statuses."
        : `Filtering payments by ${value}.`
    );
  };

  const openPaymentDetails = (payment: PaymentRecord) => {
    setSelectedPayment(payment);
    toast.info("Payment details opened.");
  };

  const closePaymentDetails = () => {
    setSelectedPayment(null);
    toast.info("Payment details closed.");
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handlePreviousPage = () => {
    if (page <= 1) return;

    setPage((previous) => previous - 1);
    toast.info("Previous payment page opened.");
  };

  const handleNextPage = () => {
    if (page >= totalPages) return;

    setPage((previous) => previous + 1);
    toast.info("Next payment page opened.");
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#0F172A] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600 dark:text-purple-400">
              Admin Dashboard / Payments
            </p>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Manage Payments
            </h1>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Monitor real Stripe transactions and payment records.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => fetchPayments(true)}
              disabled={refreshing}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            >
              <RefreshCw
                size={17}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              href="/dashboard/admin"
              onClick={() => toast.info("Returning to Admin Dashboard.")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </Link>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statsCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="flex items-center justify-between gap-3">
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

        {/* Revenue Information */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-500 p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-white/80">
                <Wallet size={20} />
                <span className="text-sm font-medium">
                  Successful Revenue (Current Page)
                </span>
              </div>

              <h2 className="text-3xl font-bold">
                {formatAmount(successfulRevenue, "usd")}
              </h2>

              <p className="mt-2 text-sm text-white/80">
                Calculated from actual successful payment records on this page.
              </p>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
              <CreditCard size={32} />
            </div>
          </div>
        </div>

        {/* Transactions */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="border-b border-gray-200 p-5 dark:border-gray-700 sm:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  All Transactions
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {total} real payment records found.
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
                    placeholder="Search payments..."
                    value={search}
                    onChange={(event) =>
                      handleSearchChange(event.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white sm:w-60"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(event) =>
                    changeFilter(
                      event.target.value as PaymentStatus | "all"
                    )
                  }
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                >
                  <option value="all">All Status</option>
                  <option value="succeeded">Successful</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="refunded">Refunded</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-gray-50 dark:bg-gray-900/60">
                <tr className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  <th className="px-6 py-4 font-semibold">Payment ID</th>
                  <th className="px-6 py-4 font-semibold">Order ID</th>
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold">Method</th>
                  <th className="px-6 py-4 font-semibold">Amount</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {loading ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                    >
                      Loading real payment records...
                    </td>
                  </tr>
                ) : filteredPayments.length > 0 ? (
                  filteredPayments.map((payment) => (
                    <tr
                      key={payment.id}
                      className="transition hover:bg-gray-50 dark:hover:bg-gray-700/30"
                    >
                      <td className="px-6 py-5 text-sm font-bold text-purple-600 dark:text-purple-400">
                        {payment.id.slice(-10)}
                      </td>

                      <td className="px-6 py-5 text-sm font-medium text-gray-700 dark:text-gray-300">
                        {payment.orderId.slice(-10)}
                      </td>

                      <td className="px-6 py-5">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {payment.customer}
                        </p>

                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                          {payment.email || "No email"}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                          <CreditCard size={16} />
                          {payment.method}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm font-semibold text-gray-900 dark:text-white">
                        {formatAmount(payment.amount, payment.currency)}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyles[payment.status]}`}
                        >
                          {payment.status === "succeeded"
                            ? "Successful"
                            : payment.status}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-500 dark:text-gray-400">
                        {formatDate(payment.date)}
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex justify-end">
                          <button
                            type="button"
                            title="View payment details"
                            onClick={() => openPaymentDetails(payment)}
                            className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-600 dark:text-gray-300"
                          >
                            <Eye size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                    >
                      {total === 0
                        ? "No payment records found."
                        : "No matching payments found. Try another search."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col justify-between gap-4 border-t border-gray-200 px-6 py-4 dark:border-gray-700 sm:flex-row sm:items-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Showing {total === 0 ? 0 : (page - 1) * LIMIT + 1}–
              {Math.min(page * LIMIT, total)} of {total} payments
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1 || loading}
                onClick={handlePreviousPage}
                className="rounded-lg border border-gray-200 p-2 text-gray-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600 dark:text-gray-300"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="px-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                {page} / {Math.max(totalPages, 1)}
              </span>

              <button
                type="button"
                disabled={page >= totalPages || loading}
                onClick={handleNextPage}
                className="rounded-lg border border-gray-200 p-2 text-gray-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600 dark:text-gray-300"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Details Modal */}
      {selectedPayment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={closePaymentDetails}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-800"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Payment Details
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Actual transaction information
                </p>
              </div>

              <button
                type="button"
                onClick={closePaymentDetails}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Payment ID", selectedPayment.id],
                ["Order ID", selectedPayment.orderId],
                ["Customer", selectedPayment.customer],
                ["Email", selectedPayment.email || "N/A"],
                ["Payment Method", selectedPayment.method],
                [
                  "Amount",
                  formatAmount(
                    selectedPayment.amount,
                    selectedPayment.currency
                  ),
                ],
                ["Status", selectedPayment.status],
                ["Date", formatDate(selectedPayment.date)],
                [
                  "Stripe Checkout Session",
                  selectedPayment.checkoutSessionId,
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl bg-gray-50 p-4 dark:bg-gray-900"
                >
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    {label}
                  </p>

                  <p className="mt-2 break-all text-sm font-semibold text-gray-900 dark:text-white">
                    {value || "N/A"}
                  </p>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <h3 className="mb-3 font-bold text-gray-900 dark:text-white">
                Purchased Items
              </h3>

              {selectedPayment.items.length > 0 ? (
                <div className="space-y-2">
                  {selectedPayment.items.map((item, index) => (
                    <div
                      key={`${item.product}-${index}`}
                      className="flex justify-between gap-4 rounded-xl bg-gray-50 p-3 dark:bg-gray-900"
                    >
                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {item.title}
                        </p>

                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {formatAmount(
                          item.price * item.quantity,
                          selectedPayment.currency
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl bg-gray-50 p-4 text-sm text-gray-500 dark:bg-gray-900 dark:text-gray-400">
                  No order items available.
                </p>
              )}
            </div>

            {selectedPayment.shippingAddress && (
              <div>
                <h3 className="mb-3 font-bold text-gray-900 dark:text-white">
                  Customer Address
                </h3>

                <div className="rounded-xl bg-gray-50 p-4 text-sm leading-6 text-gray-600 dark:bg-gray-900 dark:text-gray-300">
                  <p>{selectedPayment.shippingAddress.fullName}</p>
                  <p>{selectedPayment.shippingAddress.phone}</p>
                  <p>{selectedPayment.shippingAddress.address}</p>
                  <p>
                    {selectedPayment.shippingAddress.city},{" "}
                    {selectedPayment.shippingAddress.postalCode}
                  </p>
                  <p>{selectedPayment.shippingAddress.country}</p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={closePaymentDetails}
              className="mt-6 w-full rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}