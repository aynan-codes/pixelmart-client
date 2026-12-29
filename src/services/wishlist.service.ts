import api from "@/lib/api";
import authClient from "@/lib/auth-client";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface WishlistData {
  wishlist: {
    products: string[];
  };
  products: unknown[];
}

const getToken = (): string => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  return token;
};

const getWishlist = async (): Promise<WishlistData> => {
  const response = await api<ApiResponse<WishlistData>>("/wishlist", {
    token: getToken(),
  });

  return response.data;
};

const wishlistService = {
  getWishlist,
};

export default wishlistService;
