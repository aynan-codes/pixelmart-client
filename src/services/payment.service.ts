import api from "@/lib/api";
import authClient from "@/lib/auth-client";

export type PaymentStatus =
  | "pending"
  | "succeeded"
  | "failed"
  | "cancelled"
  | "refunded";

export interface CreatePaymentPayload {
  orderId: string;
}

export interface CheckoutSessionResponse {
  checkoutSessionId: string;
  url: string;
  amount: number;
  currency: string;
}

export interface VerifyCheckoutSessionPayload {
  sessionId: string;
}

export interface VerifyPaymentResponse {
  orderId: string;
  paymentStatus: "paid" | "unpaid";
  status: string;
  message: string;
}

export interface SetupIntentResponse {
  setupIntentId: string;
  clientSecret: string;
  customerId: string;
}

export interface SavedCard {
  id: string;
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
  isDefault: boolean;
}

export interface PaymentRecord {
  id: string;
  checkoutSessionId: string;
  orderId: string;
  customer: string;
  email: string;
  method: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  date: string;
  shippingAddress: {
    fullName?: string;
    phone?: string;
    address?: string;
    city?: string;
    postalCode?: string;
    country?: string;
  } | null;
  items: {
    product: string;
    title: string;
    price: number;
    quantity: number;
  }[];
}

export interface PaymentQuery {
  page?: number;
  limit?: number;
  status?: PaymentStatus;
}

export interface PaymentPagination {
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

interface PaymentListResponse {
  payments: PaymentRecord[];
  pagination: PaymentPagination;
}

const getToken = () => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  return token;
};

// Create Stripe Checkout Session
const createCheckoutSession = async (
  payload: CreatePaymentPayload
): Promise<CheckoutSessionResponse> => {
  const response = await api<ApiResponse<CheckoutSessionResponse>>(
    "/payments/create-checkout-session",
    {
      method: "POST",
      token: getToken(),
      body: JSON.stringify(payload),
    }
  );

  return response.data;
};

// Verify Stripe Checkout Session
const verifyCheckoutSession = async (
  payload: VerifyCheckoutSessionPayload
): Promise<VerifyPaymentResponse> => {
  const response = await api<ApiResponse<VerifyPaymentResponse>>(
    "/payments/verify-checkout-session",
    {
      method: "POST",
      token: getToken(),
      body: JSON.stringify(payload),
    }
  );

  return response.data;
};

// Create Setup Intent (Save Card)
const createSetupIntent = async (): Promise<SetupIntentResponse> => {
  const response = await api<ApiResponse<SetupIntentResponse>>(
    "/payments/setup-intent",
    {
      method: "POST",
      token: getToken(),
    }
  );

  return response.data;
};

// Get Saved Cards
const getSavedCards = async (): Promise<SavedCard[]> => {
  const response = await api<ApiResponse<SavedCard[]>>(
    "/payments/saved-cards",
    {
      method: "GET",
      token: getToken(),
    }
  );

  return response.data;
};

// Delete Saved Card
const deleteSavedCard = async (
  paymentMethodId: string
): Promise<void> => {
  await api<
    ApiResponse<{
      success: boolean;
      message: string;
    }>
  >(
    `/payments/saved-cards/${encodeURIComponent(paymentMethodId)}`,
    {
      method: "DELETE",
      token: getToken(),
    }
  );
};

// Get Real Payments (Admin)
const getAllPayments = async (
  query: PaymentQuery = {}
): Promise<PaymentListResponse> => {
  const params = new URLSearchParams();

  if (query.page) params.set("page", String(query.page));
  if (query.limit) params.set("limit", String(query.limit));
  if (query.status) params.set("status", query.status);

  const queryString = params.toString();

  const response = await api<ApiResponse<PaymentListResponse>>(
    `/payments${queryString ? `?${queryString}` : ""}`,
    {
      method: "GET",
      token: getToken(),
    }
  );

  return response.data;
};

const paymentService = {
  createCheckoutSession,
  verifyCheckoutSession,
  createSetupIntent,
  getSavedCards,
  deleteSavedCard,
  getAllPayments,
};

export default paymentService;