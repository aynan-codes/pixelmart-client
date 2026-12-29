import api from "@/lib/api";
import authClient from "@/lib/auth-client";

export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentStatus = "unpaid" | "paid" | "failed" | "refunded";

export interface OrderItem {
  product: string;
  title: string;
  price: number;
  quantity: number;
}

export interface ShippingAddress {
  name?: string;
  phone?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  country?: string;
  [key: string]: unknown;
}

export interface Order {
  _id: string;
  user: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  subtotal: number;
  total: number;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderPayload {
  items: {
    product: string;
    quantity: number;
  }[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
}

export interface OrderQuery {
  page?: number;
  limit?: number;
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
}

export interface UpdateOrderStatusPayload {
  status: OrderStatus;
}

export interface Pagination {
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

interface OrderListResponse {
  orders: Order[];
  pagination: Pagination;
}

const buildQueryString = (query: OrderQuery = {}): string => {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.append(key, String(value));
    }
  });

  const queryString = params.toString();

  return queryString ? `?${queryString}` : "";
};

const getToken = (): string => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  return token;
};

// Create a new order (Buyer)
const createOrder = async (
  payload: CreateOrderPayload,
): Promise<Order> => {
  const response = await api<ApiResponse<Order>>("/orders", {
    method: "POST",
    token: getToken(),
    body: JSON.stringify(payload),
  });

  return response.data;
};

// Get logged-in buyer's orders
const getMyOrders = async (
  query: OrderQuery = {},
): Promise<OrderListResponse> => {
  const response = await api<ApiResponse<OrderListResponse>>(
    `/orders/my-orders${buildQueryString(query)}`,
    { token: getToken() },
  );

  return response.data;
};

// Get all orders (Admin)
const getAllOrders = async (
  query: OrderQuery = {},
): Promise<OrderListResponse> => {
  const response = await api<ApiResponse<OrderListResponse>>(
    `/orders${buildQueryString(query)}`,
    { token: getToken() },
  );

  return response.data;
};

// Get a single order
const getOrderById = async (orderId: string): Promise<Order> => {
  const response = await api<ApiResponse<Order>>(
    `/orders/${encodeURIComponent(orderId)}`,
    { token: getToken() },
  );

  return response.data;
};

// Update order status (Admin)
const updateOrderStatus = async (
  orderId: string,
  payload: UpdateOrderStatusPayload,
): Promise<Order> => {
  const response = await api<ApiResponse<Order>>(
    `/orders/${encodeURIComponent(orderId)}/status`,
    {
      method: "PATCH",
      token: getToken(),
      body: JSON.stringify(payload),
    },
  );

  return response.data;
};

// Cancel an order
const cancelOrder = async (orderId: string): Promise<Order> => {
  const response = await api<ApiResponse<Order>>(
    `/orders/${encodeURIComponent(orderId)}/cancel`,
    {
      method: "PATCH",
      token: getToken(),
    },
  );

  return response.data;
};

const orderService = {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
};

export default orderService;