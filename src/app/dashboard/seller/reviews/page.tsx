"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Star,
  MessageSquare,
  TrendingUp,
  Search,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import reviewService, { SellerReview } from "@/services/review.service";

export default function SellerReviewsPage() {
  const [reviews, setReviews] = useState<SellerReview[]>([]);
  const [totalReviews, setTotalReviews] = useState(0);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReviews = useCallback(async (showSuccessToast = false) => {
    try {
      setLoading(true);
      setError("");

      const result = await reviewService.getSellerReviews({
        page: 1,
        limit: 100,
      });

      setReviews(result.reviews);
      setTotalReviews(result.pagination.total);

      if (showSuccessToast) {
        toast.success("Reviews refreshed successfully!");
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load reviews.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchReviews();
  }, [fetchReviews]);

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const matchesSearch =
        review.user.name.toLowerCase().includes(search.toLowerCase()) ||
        review.product.name.toLowerCase().includes(search.toLowerCase()) ||
        review.comment.toLowerCase().includes(search.toLowerCase());

      const matchesRating =
        ratingFilter === "All" ||
        review.rating === Number(ratingFilter);

      return matchesSearch && matchesRating;
    });
  }, [reviews, search, ratingFilter]);

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      : 0;

  const positiveReviews = reviews.filter(
    (review) => review.rating >= 4,
  ).length;

  const positivePercentage =
    reviews.length > 0
      ? Math.round((positiveReviews / reviews.length) * 100)
      : 0;

  const stats = [
    {
      title: "Total Reviews",
      value: totalReviews.toString(),
      icon: MessageSquare,
      description: "Customer feedback received",
    },
    {
      title: "Average Rating",
      value: `${averageRating.toFixed(1)} / 5`,
      icon: Star,
      description: "Based on loaded reviews",
    },
    {
      title: "Positive Reviews",
      value: `${positivePercentage}%`,
      icon: TrendingUp,
      description: "Ratings of 4 stars or higher",
    },
  ];

  const handleRatingFilter = (value: string) => {
    setRatingFilter(value);

    toast.info(
      value === "All"
        ? "Showing reviews with all ratings."
        : `Showing ${value}-star reviews.`,
    );
  };

  const handleDashboardNavigation = () => {
    toast.info("Returning to Seller Dashboard.");
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#0F172A] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600 dark:text-purple-400">
              Seller Dashboard / Reviews
            </p>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Customer Reviews
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              See what buyers think about your digital products.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => fetchReviews(true)}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>

            <Link
              href="/dashboard/seller"
              onClick={handleDashboardNavigation}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            >
              Back to Dashboard
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {error && (
          <div className="mb-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300 sm:flex-row sm:items-center sm:justify-between">
            <p>{error}</p>
            <button
              type="button"
              onClick={() => fetchReviews(true)}
              disabled={loading}
              className="font-semibold underline disabled:opacity-50"
            >
              Try again
            </button>
          </div>
        )}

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
                    <h2 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
                      {loading ? "..." : stat.value}
                    </h2>
                  </div>
                  <div className="rounded-xl bg-purple-100 p-3 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                    <Icon size={24} />
                  </div>
                </div>
                <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="text-center sm:min-w-40">
              <h2 className="text-5xl font-bold text-gray-900 dark:text-white">
                {loading ? "..." : averageRating.toFixed(1)}
              </h2>

              <div className="my-2 flex justify-center gap-1 text-yellow-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={19}
                    fill={
                      index < Math.round(averageRating)
                        ? "currentColor"
                        : "none"
                    }
                  />
                ))}
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400">
                Based on {reviews.length} loaded reviews
              </p>
            </div>

            <div className="h-px bg-gray-200 sm:h-24 sm:w-px dark:bg-gray-700" />

            <div className="flex-1 space-y-3">
              {[5, 4, 3, 2, 1].map((rating) => {
                const count = reviews.filter(
                  (review) => review.rating === rating,
                ).length;

                const percentage =
                  reviews.length > 0
                    ? (count / reviews.length) * 100
                    : 0;

                return (
                  <div
                    key={rating}
                    className="flex items-center gap-3 text-sm"
                  >
                    <span className="w-8 text-gray-600 dark:text-gray-300">
                      {rating} star
                    </span>

                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                      <div
                        className="h-full rounded-full bg-yellow-400"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <span className="w-6 text-right text-gray-500 dark:text-gray-400">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex flex-col justify-between gap-4 border-b border-gray-200 p-5 dark:border-gray-700 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                All Reviews
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Read feedback from your customers.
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
                  placeholder="Search reviews..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none transition focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white sm:w-56"
                />
              </div>

              <select
                value={ratingFilter}
                onChange={(event) => handleRatingFilter(event.target.value)}
                className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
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

          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {loading ? (
              <div className="px-6 py-16 text-center text-sm text-gray-500 dark:text-gray-400">
                Loading customer reviews...
              </div>
            ) : filteredReviews.length > 0 ? (
              filteredReviews.map((review) => (
                <div
                  key={review._id}
                  className="p-5 transition hover:bg-gray-50 dark:hover:bg-gray-700/20 sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {review.user.name}
                      </h3>

                      <p className="mt-1 text-sm text-purple-600 dark:text-purple-400">
                        {review.product.name}
                      </p>

                      <div className="mt-2 flex items-center gap-1 text-yellow-400">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star
                            key={index}
                            size={16}
                            fill={
                              index < review.rating
                                ? "currentColor"
                                : "none"
                            }
                          />
                        ))}
                        <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                          {review.rating}.0 / 5
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-2 sm:items-end">
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(review.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          },
                        )}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          review.isApproved
                            ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                        }`}
                      >
                        {review.isApproved ? "Approved" : "Pending Approval"}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-300">
                    {review.comment}
                  </p>
                </div>
              ))
            ) : (
              <div className="px-6 py-12 text-center">
                <MessageSquare
                  size={36}
                  className="mx-auto mb-3 text-gray-300 dark:text-gray-600"
                />
                <p className="font-medium text-gray-700 dark:text-gray-300">
                  {reviews.length === 0
                    ? "No customer reviews yet."
                    : "No reviews found."}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {reviews.length === 0
                    ? "Reviews for your products will appear here."
                    : "Try a different search or rating."}
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-gray-200 px-6 py-4 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Showing {filteredReviews.length} of {totalReviews} reviews
              {totalReviews > reviews.length
                ? " (first 100 loaded)"
                : ""}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}