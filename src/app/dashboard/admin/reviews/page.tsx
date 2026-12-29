"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowLeft,
  Search,
  Star,
  MessageSquare,
  Eye,
  Trash2,
  CheckCircle,
  Clock,
  RefreshCw,
} from "lucide-react";
import reviewService, {
  AdminReview,
  ReviewPagination,
} from "@/services/review.service";

const PAGE_LIMIT = 10;

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [pagination, setPagination] = useState<ReviewPagination>({
    total: 0,
    page: 1,
    limit: PAGE_LIMIT,
    totalPages: 0,
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [ratingFilter, setRatingFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [selectedReview, setSelectedReview] = useState<AdminReview | null>(
    null,
  );

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);

      const result = await reviewService.getAdminReviews({
        page: pagination.page,
        limit: PAGE_LIMIT,
        ...(ratingFilter !== "All"
          ? { rating: Number(ratingFilter) }
          : {}),
      });

      setReviews(result.reviews);
      setPagination(result.pagination);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load reviews.",
      );
    } finally {
      setLoading(false);
    }
  }, [pagination.page, ratingFilter]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const filteredReviews = useMemo(() => {
    const term = search.trim().toLowerCase();

    return reviews.filter((review) => {
      const matchesSearch =
        !term ||
        review.product.name.toLowerCase().includes(term) ||
        review.user.name.toLowerCase().includes(term) ||
        review.user.email.toLowerCase().includes(term) ||
        review.comment.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Published" && review.isApproved) ||
        (statusFilter === "Pending" && !review.isApproved);

      return matchesSearch && matchesStatus;
    });
  }, [reviews, search, statusFilter]);

  const publishedCount = reviews.filter(
    (review) => review.isApproved,
  ).length;

  const pendingCount = reviews.length - publishedCount;

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      : 0;

  const updatePage = (page: number) => {
    if (page < 1 || page > pagination.totalPages || page === pagination.page) {
      return;
    }

    setPagination((previous) => ({ ...previous, page }));
    toast.info(`Loading review page ${page}.`);
  };

  const handleApprove = async (review: AdminReview) => {
    try {
      setActionLoading(review._id);

      await reviewService.approveReview(review._id);

      toast.success("Review published successfully.");
      await fetchReviews();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to publish review.",
      );
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (review: AdminReview) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the review by ${review.user.name}?`,
    );

    if (!confirmed) {
      toast.info("Review deletion cancelled.");
      return;
    }

    try {
      setActionLoading(review._id);

      await reviewService.deleteReview(review._id);

      toast.success("Review deleted successfully.");

      if (selectedReview?._id === review._id) {
        setSelectedReview(null);
      }

      await fetchReviews();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete review.",
      );
    } finally {
      setActionLoading(null);
    }
  };

  const handleViewReview = (review: AdminReview) => {
    setSelectedReview(review);
    toast.info("Review details opened.");
  };

  const handleCloseDetails = () => {
    setSelectedReview(null);
    toast.info("Review details closed.");
  };

  const handleStatusFilter = (value: string) => {
    if (value === statusFilter) return;

    setStatusFilter(value);
    toast.info(`Review status filter changed to ${value}.`);
  };

  const handleRatingFilter = (value: string) => {
    if (value === ratingFilter) return;

    setRatingFilter(value);
    setPagination((previous) => ({ ...previous, page: 1 }));

    toast.info(
      value === "All"
        ? "Showing reviews with all ratings."
        : `Showing ${value}-star reviews.`,
    );
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
  };

  const stats = [
    {
      title: "Total Reviews",
      value: pagination.total,
      icon: MessageSquare,
      color: "purple",
    },
    {
      title: "Published (Current Page)",
      value: publishedCount,
      icon: CheckCircle,
      color: "green",
    },
    {
      title: "Pending (Current Page)",
      value: pendingCount,
      icon: Clock,
      color: "orange",
    },
    {
      title: "Average Rating (Current Page)",
      value: `${averageRating.toFixed(1)} / 5`,
      icon: Star,
      color: "yellow",
    },
  ];

  const colors: Record<string, string> = {
    purple:
      "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    green:
      "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    orange:
      "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    yellow:
      "bg-yellow-100 text-yellow-600 dark:bg-yellow-500/10 dark:text-yellow-400",
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#0F172A] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600 dark:text-purple-400">
              Admin Dashboard / Reviews
            </p>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Manage Reviews
            </h1>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Review customer feedback and manage published reviews.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                toast.info("Refreshing reviews...");
                fetchReviews();
              }}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:border-purple-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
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

        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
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

        <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search product, customer or review..."
                value={search}
                onChange={(event) => handleSearchChange(event.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => handleStatusFilter(event.target.value)}
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Pending">Pending</option>
            </select>

            <select
              value={ratingFilter}
              onChange={(event) => handleRatingFilter(event.target.value)}
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
            >
              <option value="All">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-gray-200 bg-white py-20 text-center dark:border-gray-700 dark:bg-gray-800">
            <RefreshCw
              size={32}
              className="mx-auto animate-spin text-purple-600"
            />
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Loading reviews...
            </p>
          </div>
        ) : filteredReviews.length > 0 ? (
          <div className="space-y-5">
            {filteredReviews.map((review) => (
              <div
                key={review._id}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {review.product.name}
                      </h3>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          review.isApproved
                            ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                            : "bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400"
                        }`}
                      >
                        {review.isApproved ? "Published" : "Pending"}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        {review.user.name}
                      </span>

                      <span>{review.user.email}</span>

                      <span>
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 self-start rounded-lg bg-yellow-50 px-3 py-2 dark:bg-yellow-500/10">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        size={16}
                        className={
                          index < review.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300 dark:text-gray-600"
                        }
                      />
                    ))}

                    <span className="ml-1 text-sm font-bold text-gray-700 dark:text-gray-200">
                      {review.rating}.0
                    </span>
                  </div>
                </div>

                <p className="my-5 rounded-xl bg-gray-50 p-4 text-sm leading-7 text-gray-600 dark:bg-gray-900/60 dark:text-gray-300">
                  &ldquo;{review.comment}&rdquo;
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 dark:border-gray-700">
                  <button
                    type="button"
                    onClick={() => handleViewReview(review)}
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-600 dark:text-gray-300"
                  >
                    <Eye size={16} />
                    View Details
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    {!review.isApproved && (
                      <button
                        type="button"
                        disabled={actionLoading === review._id}
                        onClick={() => handleApprove(review)}
                        className="inline-flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-100 disabled:opacity-50 dark:bg-green-500/10 dark:text-green-400"
                      >
                        <CheckCircle size={16} />
                        Publish
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={actionLoading === review._id}
                      onClick={() => handleDelete(review)}
                      className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50 dark:bg-red-500/10 dark:text-red-400"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center dark:border-gray-700 dark:bg-gray-800">
            <MessageSquare
              size={40}
              className="mx-auto mb-4 text-gray-400"
            />

            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              No Reviews Found
            </h3>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              No reviews match your current search or filters.
            </p>
          </div>
        )}

        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredReviews.length} of {pagination.total} reviews.
            Search and status filters apply to the current page.
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={pagination.page <= 1 || loading}
              onClick={() => updatePage(pagination.page - 1)}
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300"
            >
              Previous
            </button>

            <span className="text-sm text-gray-600 dark:text-gray-400">
              Page {pagination.page} of {Math.max(1, pagination.totalPages)}
            </span>

            <button
              type="button"
              disabled={
                pagination.page >= pagination.totalPages || loading
              }
              onClick={() => updatePage(pagination.page + 1)}
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {selectedReview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={handleCloseDetails}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Review Details
              </h2>

              <button
                type="button"
                onClick={handleCloseDetails}
                className="text-gray-500 hover:text-red-500"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
              <p>
                <strong>Product:</strong> {selectedReview.product.name}
              </p>
              <p>
                <strong>Customer:</strong> {selectedReview.user.name}
              </p>
              <p>
                <strong>Email:</strong> {selectedReview.user.email}
              </p>
              <p>
                <strong>Rating:</strong> {selectedReview.rating}/5
              </p>
              <p>
                <strong>Status:</strong>{" "}
                {selectedReview.isApproved ? "Published" : "Pending"}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(selectedReview.createdAt).toLocaleString()}
              </p>

              <div className="rounded-xl bg-gray-50 p-4 leading-7 dark:bg-gray-900">
                {selectedReview.comment}
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseDetails}
              className="mt-6 w-full rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}