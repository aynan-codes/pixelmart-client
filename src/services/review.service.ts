import api from "@/lib/api";
import authClient from "@/lib/auth-client";

export interface Review {
  _id: string;
  product: string;
  user: string;
  rating: number;
  comment: string;
  isApproved: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminReview extends Omit<Review, "product" | "user"> {
  product: {
    _id: string;
    name: string;
  };
  user: {
    _id: string;
    name: string;
    email: string;
  };
}


export interface SellerReview extends Omit<Review, "product" | "user"> {
  product: {
    _id: string;
    name: string;
  };
  user: {
    _id: string;
    name: string;
    email: string;
  };
}
export interface ReviewQuery {
  product?: string;
  user?: string;
  rating?: number;
  page?: number;
  limit?: number;
}

export interface CreateReviewPayload {
  product: string;
  rating: number;
  comment: string;
}

export interface UpdateReviewPayload {
  rating?: number;
  comment?: string;
}

export interface ReviewPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface ReviewListResponse {
  reviews: Review[];
  pagination: ReviewPagination;
}

export interface AdminReviewListResponse {
  reviews: AdminReview[];
  pagination: ReviewPagination;
}

const getToken = (): string => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  return token;
};

const buildQueryString = (query: ReviewQuery = {}): string => {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.append(key, String(value));
    }
  });

  const queryString = params.toString();

  return queryString ? `?${queryString}` : "";
};

// Get approved reviews (Public)
const getAllReviews = async (
  query: ReviewQuery = {},
): Promise<ReviewListResponse> => {
  const response = await api<ApiResponse<ReviewListResponse>>(
    `/reviews${buildQueryString(query)}`,
  );

  return response.data;
};

// Get all reviews (Admin)
const getAdminReviews = async (
  query: ReviewQuery = {},
): Promise<AdminReviewListResponse> => {
  const response = await api<ApiResponse<AdminReviewListResponse>>(
    `/reviews/admin/all${buildQueryString(query)}`,
    {
      token: getToken(),
    },
  );

  return response.data;
};

// Create review

// Get reviews for the logged-in seller's products
const getSellerReviews = async (
  query: ReviewQuery = {},
): Promise<AdminReviewListResponse> => {
  const response = await api<ApiResponse<AdminReviewListResponse>>(
    `/reviews/seller/my-reviews${buildQueryString(query)}`,
    { token: getToken() },
  );

  return response.data;
};
const createReview = async (
  payload: CreateReviewPayload,
): Promise<Review> => {
  const response = await api<ApiResponse<Review>>("/reviews", {
    method: "POST",
    token: getToken(),
    body: JSON.stringify(payload),
  });

  return response.data;
};

// Get logged-in user's reviews
const getMyReviews = async (): Promise<Review[]> => {
  const response = await api<ApiResponse<Review[]>>(
    "/reviews/my-reviews",
    { token: getToken() },
  );

  return response.data;
};

// Update review
const updateReview = async (
  reviewId: string,
  payload: UpdateReviewPayload,
): Promise<Review> => {
  const response = await api<ApiResponse<Review>>(
    `/reviews/${encodeURIComponent(reviewId)}`,
    {
      method: "PATCH",
      token: getToken(),
      body: JSON.stringify(payload),
    },
  );

  return response.data;
};

// Delete review
const deleteReview = async (reviewId: string): Promise<Review> => {
  const response = await api<ApiResponse<Review>>(
    `/reviews/${encodeURIComponent(reviewId)}`,
    {
      method: "DELETE",
      token: getToken(),
    },
  );

  return response.data;
};

// Approve review (Admin)
const approveReview = async (reviewId: string): Promise<Review> => {
  const response = await api<ApiResponse<Review>>(
    `/reviews/${encodeURIComponent(reviewId)}/approve`,
    {
      method: "PATCH",
      token: getToken(),
    },
  );

  return response.data;
};

const reviewService = {
  getAllReviews,
  getAdminReviews,
  createReview,
  getMyReviews,
  getSellerReviews,
  updateReview,
  deleteReview,
  approveReview,
};

export default reviewService;
