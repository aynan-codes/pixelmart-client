"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Search,
  Store,
  CheckCircle2,
  Clock,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Mail,
  CalendarDays,
  ShieldCheck,
  ShieldBan,
} from "lucide-react";
import { toast } from "sonner";
import sellerService, {
  type Seller,
  type SellerUser,
} from "@/services/seller.service";

const LIMIT = 10;

type ApplicationFilter = "all" | "pending" | "approved";

const getSellerUser = (
  user: string | SellerUser,
): SellerUser | null => {
  return typeof user === "string" ? null : user;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function SellerApplications() {
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ApplicationFilter>("pending");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalSellers, setTotalSellers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState<string | null>(null);

  const loadSellers = useCallback(async (showSuccessToast = false) => {
    try {
      setLoading(true);
      setError("");

      const result = await sellerService.getAllSellers({
        search: search.trim() || undefined,
        isApproved:
          filter === "all" ? undefined : filter === "approved",
        page,
        limit: LIMIT,
      });

      setSellers(result.sellers);
      setTotalSellers(result.pagination.total);
      setTotalPages(Math.max(1, result.pagination.totalPages));

      if (showSuccessToast) {
        toast.success("Seller applications refreshed successfully.");
      }

      return true;
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to load seller applications.";

      setError(message);
      toast.error(message);

      return false;
    } finally {
      setLoading(false);
    }
  }, [search, filter, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadSellers();
    }, 300);

    return () => clearTimeout(timer);
  }, [loadSellers]);

  const handleApprove = async (sellerId: string) => {
    try {
      setProcessingId(sellerId);

      await sellerService.approveSeller(sellerId);

      toast.success("Seller application approved successfully.");
      await loadSellers();
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Failed to approve seller application.",
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleStatusToggle = async (seller: Seller) => {
    try {
      setProcessingId(seller._id);

      await sellerService.updateSellerStatus(
        seller._id,
        !seller.isActive,
      );

      toast.success(
        seller.isActive
          ? "Seller account deactivated."
          : "Seller account activated.",
      );

      await loadSellers();
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Failed to update seller status.",
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleFilterChange = (value: ApplicationFilter) => {
    setFilter(value);
    setPage(1);

    toast.info(
      value === "all"
        ? "Showing all seller applications."
        : value === "pending"
          ? "Showing pending applications."
          : "Showing approved sellers.",
    );
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) return;

    setPage(newPage);
    toast.info(`Loading page ${newPage}.`);
  };

  const handleRefresh = () => {
    void loadSellers(true);
  };

  const pendingCount = sellers.filter(
    (seller) => !seller.isApproved,
  ).length;

  const approvedCount = sellers.filter(
    (seller) => seller.isApproved,
  ).length;

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Seller Applications
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Review applications and manage seller account access.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Total Applications
            </p>
            <Store size={21} className="text-violet-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {totalSellers}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Pending
            </p>
            <Clock size={21} className="text-amber-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {pendingCount}
          </p>
          <p className="mt-1 text-xs text-slate-400">On this page</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Approved
            </p>
            <CheckCircle2 size={21} className="text-emerald-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {approvedCount}
          </p>
          <p className="mt-1 text-xs text-slate-400">On this page</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search by shop name..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <select
          value={filter}
          onChange={(event) =>
            handleFilterChange(event.target.value as ApplicationFilter)
          }
          className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          <option value="pending">Pending Applications</option>
          <option value="approved">Approved Sellers</option>
          <option value="all">All Applications</option>
        </select>
      </div>

      {loading ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <RefreshCw className="animate-spin text-violet-600" size={28} />
        </div>
      ) : error ? (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-rose-500">{error}</p>
          <button
            type="button"
            onClick={() => void loadSellers()}
            className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
          >
            Try Again
          </button>
        </div>
      ) : sellers.length === 0 ? (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 text-center dark:border-slate-800 dark:bg-slate-900">
          <Store size={36} className="text-slate-300" />
          <p className="mt-3 font-semibold text-slate-700 dark:text-slate-200">
            No seller applications found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Applications matching your selected filter will appear here.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 lg:grid-cols-2">
            {sellers.map((seller) => {
              const applicant = getSellerUser(seller.user);
              const isProcessing = processingId === seller._id;

              return (
                <article
                  key={seller._id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  {seller.banner ? (
                    <div className="h-28 overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img
                        src={seller.banner}
                        alt={`${seller.shopName} banner`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-20 bg-gradient-to-r from-violet-100 to-cyan-100 dark:from-violet-950/50 dark:to-cyan-950/50" />
                  )}

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        {seller.logo ? (
                          <img
                            src={seller.logo}
                            alt={seller.shopName}
                            className="h-14 w-14 rounded-xl border border-slate-200 bg-white object-cover dark:border-slate-700"
                          />
                        ) : (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300">
                            <Store size={24} />
                          </div>
                        )}

                        <div className="min-w-0">
                          <h2 className="truncate text-lg font-bold text-slate-900 dark:text-white">
                            {seller.shopName}
                          </h2>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {applicant?.name ?? "Applicant details unavailable"}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                          seller.isApproved
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                        }`}
                      >
                        {seller.isApproved ? "Approved" : "Pending"}
                      </span>
                    </div>

                    <p className="mt-4 line-clamp-3 min-h-12 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {seller.description || "No shop description provided."}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                      {applicant?.email && (
                        <p className="flex items-center gap-2 break-all text-xs text-slate-500 dark:text-slate-400">
                          <Mail size={14} className="shrink-0" />
                          {applicant.email}
                        </p>
                      )}

                      <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <CalendarDays size={14} />
                        Applied {formatDate(seller.createdAt)}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`text-xs font-semibold ${
                          seller.isActive
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-rose-600 dark:text-rose-400"
                        }`}
                      >
                        Account: {seller.isActive ? "Active" : "Inactive"}
                      </span>

                      {seller.isApproved ? (
                        <button
                          type="button"
                          disabled={isProcessing}
                          onClick={() => void handleStatusToggle(seller)}
                          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition disabled:opacity-50 ${
                            seller.isActive
                              ? "bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-900/20 dark:text-rose-300"
                              : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-300"
                          }`}
                        >
                          {seller.isActive ? (
                            <ShieldBan size={15} />
                          ) : (
                            <ShieldCheck size={15} />
                          )}
                          {isProcessing
                            ? "Updating..."
                            : seller.isActive
                              ? "Deactivate"
                              : "Activate"}
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={isProcessing}
                          onClick={() => void handleApprove(seller._id)}
                          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-700 disabled:opacity-50"
                        >
                          <CheckCircle2 size={15} />
                          {isProcessing ? "Approving..." : "Approve"}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Showing {sellers.length} of {totalSellers} applications
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => handlePageChange(page - 1)}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="px-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Page {page} of {totalPages}
              </span>

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => handlePageChange(page + 1)}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}