import api from "@/lib/api";
import authClient from "@/lib/auth-client";

export interface SellerUser {
  _id: string;
  name: string;
  email: string;
}

export interface Seller {
  _id: string;
  user: string | SellerUser;
  shopName: string;
  description: string;
  logo?: string;
  banner?: string;
  phone?: string;
  address?: string;
  isApproved: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SellerQuery {
  search?: string;
  isApproved?: boolean;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface CreateSellerPayload {
  shopName: string;
  description: string;
  [key: string]: unknown;
}

export interface UpdateSellerPayload {
  shopName?: string;
  description?: string;
  logo?: string;
  banner?: string;
  phone?: string;
  address?: string;
  [key: string]: unknown;
}

export interface SellerPagination {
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

interface SellerListResponse {
  sellers: Seller[];
  pagination: SellerPagination;
}

const getToken = (): string => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  return token;
};

const buildQueryString = (query: SellerQuery = {}): string => {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.append(key, String(value));
    }
  });

  const queryString = params.toString();

  return queryString ? `?${queryString}` : "";
};

const getAllSellers = async (
  query: SellerQuery = {},
): Promise<SellerListResponse> => {
  const response = await api<ApiResponse<SellerListResponse>>(
    `/sellers${buildQueryString(query)}`,
  );

  return response.data;
};

const getSellerById = async (sellerId: string): Promise<Seller> => {
  const response = await api<ApiResponse<Seller>>(
    `/sellers/${encodeURIComponent(sellerId)}`,
  );

  return response.data;
};

const createSellerApplication = async (
  payload: CreateSellerPayload,
): Promise<Seller> => {
  const response = await api<ApiResponse<Seller>>("/sellers/apply", {
    method: "POST",
    token: getToken(),
    body: JSON.stringify(payload),
  });

  return response.data;
};

const getMySellerProfile = async (): Promise<Seller> => {
  const response = await api<ApiResponse<Seller>>("/sellers/me", {
    token: getToken(),
  });

  return response.data;
};

const updateMySellerProfile = async (
  payload: UpdateSellerPayload,
): Promise<Seller> => {
  const response = await api<ApiResponse<Seller>>("/sellers/me", {
    method: "PATCH",
    token: getToken(),
    body: JSON.stringify(payload),
  });

  return response.data;
};

const approveSeller = async (sellerId: string): Promise<Seller> => {
  const response = await api<ApiResponse<Seller>>(
    `/sellers/${encodeURIComponent(sellerId)}/approve`,
    {
      method: "PATCH",
      token: getToken(),
    },
  );

  return response.data;
};

const updateSellerStatus = async (
  sellerId: string,
  isActive: boolean,
): Promise<Seller> => {
  const response = await api<ApiResponse<Seller>>(
    `/sellers/${encodeURIComponent(sellerId)}/status`,
    {
      method: "PATCH",
      token: getToken(),
      body: JSON.stringify({ isActive }),
    },
  );

  return response.data;
};

const sellerService = {
  getAllSellers,
  getSellerById,
  createSellerApplication,
  getMySellerProfile,
  updateMySellerProfile,
  approveSeller,
  updateSellerStatus,
};

export default sellerService;