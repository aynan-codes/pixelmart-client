"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  MessageSquare,
  Package,
  Pencil,
  Star,
  Trash2,
  Plus,
  X,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

import reviewService, { Review } from "@/services/review.service";
import orderService from "@/services/order.service";

interface PurchasedProduct {
  id: string;
  name: string;
}

export default function BuyerReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [purchasedProducts, setPurchasedProducts] = useState<
    PurchasedProduct[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);

  const [selectedProduct, setSelectedProduct] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const fetchData = useCallback(async (showToast = false) => {
    try {
      setLoading(true);

      const [reviewsResponse, ordersResponse] = await Promise.all([
        reviewService.getMyReviews(),
        orderService.getMyOrders({ page: 1, limit: 100 }),
      ]);

      setReviews(reviewsResponse);

      const productMap = new Map<string, string>();

      ordersResponse.orders
        .filter((order) => order.paymentStatus === "paid")
        .forEach((order) => {
          order.items.forEach((item) => {
            if (!productMap.has(item.product)) {
              productMap.set(item.product, item.title);
            }
          });
        });

      setPurchasedProducts(
        Array.from(productMap.entries()).map(([id, name]) => ({
          id,
          name,
        })),
      );

      if (showToast) {
        toast.success("Reviews refreshed successfully.");
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load your reviews.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return "0.0";

    return (
      reviews.reduce((total, review) => total + review.rating, 0) /
      reviews.length
    ).toFixed(1);
  }, [reviews]);

  const reviewedProductIds = useMemo(
    () => new Set(reviews.map((review) => review.product)),
    [reviews],
  );

  const availableProducts = purchasedProducts.filter(
    (product) => !reviewedProductIds.has(product.id),
  );

  const openCreateModal = () => {
    if (availableProducts.length === 0) {
      toast.info(
        "No eligible purchased products available for a new review.",
      );
      return;
    }

    setEditingReview(null);
    setSelectedProduct(availableProducts[0].id);
    setRating(5);
    setComment("");
    setModalOpen(true);

    toast.info("Write your product review.");
  };

  const openEditModal = (review: Review) => {
    setEditingReview(review);
    setSelectedProduct(review.product);
    setRating(review.rating);
    setComment(review.comment);
    setModalOpen(true);

    toast.info("You can now edit your review.");
  };

  const closeModal = () => {
    if (saving) return;

    setModalOpen(false);
    setEditingReview(null);
    setComment("");
    setRating(5);

    toast.info("Review form closed.");
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!editingReview && !selectedProduct) {
      toast.error("Please select a product.");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please write your review.");
      return;
    }

    if (comment.trim().length < 5) {
      toast.error("Review must be at least 5 characters long.");
      return;
    }

    try {
      setSaving(true);

      if (editingReview) {
        await reviewService.updateReview(editingReview._id, {
          rating,
          comment: comment.trim(),
        });

        toast.success("Review updated. It is pending approval.");
      } else {
        await reviewService.createReview({
          product: selectedProduct,
          rating,
          comment: comment.trim(),
        });

        toast.success("Review submitted successfully.");
      }

      setModalOpen(false);
      setEditingReview(null);
      setComment("");

      await fetchData();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to save your review.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (reviewId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?",
    );

    if (!confirmed) {
      toast.info("Review deletion cancelled.");
      return;
    }

    try {
      await reviewService.deleteReview(reviewId);

      setReviews((previous) =>
        previous.filter((review) => review._id !== reviewId),
      );

      toast.success("Review deleted successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to delete review.",
      );
    }
  };

  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
    toast.info(`You selected ${newRating} out of 5 stars.`);
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-[#0F172A] dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/dashboard/buyer"
          onClick={() =>
            toast.info("Returning to Buyer Dashboard...")
          }
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400"
        >
          <ArrowLeft size={17} />
          Back to Buyer Dashboard
        </Link>

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
              <MessageSquare size={17} />
              Buyer Dashboard
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl">
              My Reviews
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Manage your product reviews and share your experience.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void fetchData(true)}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              href="/dashboard/buyer/purchases"
              onClick={() => toast.info("Opening your purchases...")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              My Purchases
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Total Reviews
                </p>
                <h2 className="mt-2 text-3xl font-bold">
                  {loading ? "..." : reviews.length}
                </h2>
              </div>

              <div className="rounded-xl bg-purple-100 p-3 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                <MessageSquare size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Average Rating
                </p>

                <h2 className="mt-2 flex items-center gap-2 text-3xl font-bold">
                  {loading ? "..." : averageRating}
                  <Star
                    size={23}
                    className="fill-yellow-400 text-yellow-400"
                  />
                </h2>
              </div>

              <div className="rounded-xl bg-yellow-100 p-3 text-yellow-600 dark:bg-yellow-500/10 dark:text-yellow-400">
                <Star size={25} />
              </div>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-6 py-5 sm:flex-row sm:items-center dark:border-slate-700">
            <div>
              <h2 className="text-xl font-bold">Your Reviews</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Feedback you have shared about purchased products.
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateModal}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:opacity-50"
            >
              <Plus size={17} />
              Write a Review
            </button>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center px-6 py-20">
              <RefreshCw
                size={32}
                className="mb-4 animate-spin text-purple-600"
              />
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Loading your reviews...
              </p>
            </div>
          ) : reviews.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <MessageSquare
                size={45}
                className="mx-auto mb-4 text-slate-300 dark:text-slate-600"
              />

              <h3 className="text-lg font-bold">No Reviews Yet</h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Share your experience with products you have purchased.
              </p>

              <button
                type="button"
                onClick={openCreateModal}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
              >
                <Plus size={17} />
                Write Your First Review
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
              {reviews.map((review) => {
                const productName =
                  purchasedProducts.find(
                    (product) => product.id === review.product,
                  )?.name || "Product";

                return (
                  <article key={review._id} className="p-6">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="flex gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                          <Package size={24} />
                        </div>

                        <div>
                          <h3 className="font-bold">{productName}</h3>

                          <div className="mt-3 flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }).map((_, index) => (
                                <Star
                                  key={index}
                                  size={16}
                                  className={
                                    index < review.rating
                                      ? "fill-yellow-400 text-yellow-400"
                                      : "text-slate-300 dark:text-slate-600"
                                  }
                                />
                              ))}
                            </div>

                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              {formatDate(review.createdAt)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                            review.isApproved
                              ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                              : "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400"
                          }`}
                        >
                          {review.isApproved ? "Published" : "Pending"}
                        </span>

                        <button
                          type="button"
                          onClick={() => openEditModal(review)}
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium transition hover:border-purple-500 hover:text-purple-600 dark:border-slate-600 dark:hover:text-purple-400"
                        >
                          <Pencil size={15} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(review._id)}
                          className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:border-red-500/30 dark:hover:bg-red-500/10"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 rounded-xl bg-slate-50 p-4 dark:bg-slate-700/40">
                      <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                        &ldquo;{review.comment}&rdquo;
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Bottom CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-purple-700 to-cyan-600 p-7 text-white sm:p-9">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold">
                Share Your Experience
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
                Help other buyers make better decisions by sharing your
                experience with digital products.
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-purple-700 transition hover:bg-slate-100"
            >
              <Star size={17} />
              Write a Review
            </button>
          </div>
        </div>
      </div>

      {/* Create / Edit Review Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  {editingReview ? "Edit Review" : "Write a Review"}
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Share your honest product experience.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {!editingReview && (
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Select Product
                  </label>

                  <select
                    value={selectedProduct}
                    onChange={(event) => {
                      setSelectedProduct(event.target.value);
                      toast.info("Product selected for your review.");
                    }}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500 dark:border-slate-600 dark:bg-slate-900"
                  >
                    {availableProducts.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="mb-3 block text-sm font-semibold">
                  Your Rating
                </label>

                <div className="flex items-center gap-2">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleRatingChange(index + 1)}
                      className="transition hover:scale-110"
                      aria-label={`Rate ${index + 1} stars`}
                    >
                      <Star
                        size={30}
                        className={
                          index < rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-slate-300 dark:text-slate-600"
                        }
                      />
                    </button>
                  ))}

                  <span className="ml-2 text-sm font-semibold">
                    {rating}/5
                  </span>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Your Review
                </label>

                <textarea
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder="Write your experience with this product..."
                  rows={5}
                  maxLength={1000}
                  required
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 dark:border-slate-600 dark:bg-slate-900"
                />

                <p className="mt-1 text-right text-xs text-slate-400">
                  {comment.length}/1000
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold transition hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || !comment.trim()}
                  className="rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingReview
                      ? "Update Review"
                      : "Submit Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}