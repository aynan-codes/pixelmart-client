import api from "@/lib/api";
import authClient from "@/lib/auth-client";

export interface ProductQuery {
  search?: string;
  category?: string;
  seller?: string;
  minPrice?: number;
  maxPrice?: number;
  status?: "draft" | "published" | "archived";
  isFeatured?: boolean;
  page?: number;
  limit?: number;
  sort?: "newest" | "oldest" | "price-low" | "price-high" | "popular";
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  discountPrice?: number;
  category: string;
  seller: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  fileUrl?: string;
  fileSize?: number;
  fileFormat?: string;
  status: "draft" | "published" | "archived";
  isFeatured: boolean;
  averageRating: number;
  salesCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductPayload {
  name: string;
  description: string;
  shortDescription?: string;
  price: number;
  discountPrice?: number;
  category: string;
  thumbnail: string;
  images?: string[];
  tags?: string[];
  fileUrl?: string;
  fileSize?: number;
  fileFormat?: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ProductListResponse {
  products: Product[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

const buildQueryString = (query: ProductQuery = {}): string => {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.append(key, String(value));
    }
  });

  const queryString = params.toString();

  return queryString ? `?${queryString}` : "";
};

export const getProducts = async (
  query: ProductQuery = {},
): Promise<ProductListResponse> => {
  const response = await api<ApiResponse<ProductListResponse>>(
    `/products${buildQueryString(query)}`,
  );

  return response.data;
};

export const getAdminProducts = async (
  query: ProductQuery = {},
): Promise<ProductListResponse> => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await api<ApiResponse<ProductListResponse>>(
    `/products/admin/all${buildQueryString(query)}`,
    { token },
  );

  return response.data;
};

export const getProductById = async (id: string): Promise<Product> => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await api<ApiResponse<Product>>(
    `/products/${encodeURIComponent(id)}`,
    { token },
  );

  return response.data;
};

export const getMyProducts = async (
  query: ProductQuery = {},
): Promise<ProductListResponse> => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await api<ApiResponse<ProductListResponse>>(
    `/products/my-products${buildQueryString(query)}`,
    { token },
  );

  return response.data;
};

export const createProduct = async (
  payload: ProductPayload,
): Promise<Product> => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await api<ApiResponse<Product>>("/products", {
    method: "POST",
    token,
    body: JSON.stringify(payload),
  });

  return response.data;
};

export const updateProduct = async (
  id: string,
  payload: Partial<ProductPayload> & {
    status?: "draft" | "published" | "archived";
    isFeatured?: boolean;
  },
): Promise<Product> => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await api<ApiResponse<Product>>(`/products/${id}`, {
    method: "PATCH",
    token,
    body: JSON.stringify(payload),
  });

  return response.data;
};

export const deleteProduct = async (id: string): Promise<Product> => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await api<ApiResponse<Product>>(`/products/${id}`, {
    method: "DELETE",
    token,
  });

  return response.data;
};

const productService = {
  getProducts,
  getAdminProducts,
  getProductById,
  getMyProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};

export default productService;