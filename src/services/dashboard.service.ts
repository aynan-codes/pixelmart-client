import api from "@/lib/api";
import authClient from "@/lib/auth-client";

export interface DashboardOrder {
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
    profileImage?: string;
  } | null;
  totalAmount: number;
  total?: number;
  status: string;
  paymentStatus?: string;
  createdAt: string;
  items?: {
    product: string;
    title: string;
    price: number;
    quantity: number;
  }[];
}

export interface MonthlyAnalytics {
  month: string;
  revenue: number;
  orders: number;
}

export interface CategoryDistribution {
  category: string;
  count: number;
}

export interface UserRoleBreakdown {
  role: string;
  count: number;
}

export interface DashboardStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalSellers: number;
  totalBuyers: number;
  totalRevenue: number;
  totalSuccessfulPayments: number;
  totalPublishedProducts: number;
  totalDraftProducts: number;
  monthlyAnalytics: MonthlyAnalytics[];
  categoryDistribution: CategoryDistribution[];
  userRoleBreakdown: UserRoleBreakdown[];
  recentOrders: DashboardOrder[];
}

export interface SellerRecentSale {
  orderId: string;
  product: string;
  buyer: string;
  date?: string;
  amount: number;
  quantity: number;
  status: string;
}

export interface SellerDashboardStats {
  totalProducts: number;
  totalSales: number;
  totalEarnings: number;
  averageRating: number;
  totalReviews: number;
  recentSales: SellerRecentSale[];
}

export interface SellerEarningTransaction {
  id: string;
  product: string;
  date?: string;
  amount: number;
  quantity: number;
  status: string;
}

export interface SellerEarnings {
  period: string;
  totalRevenue: number;
  totalSales: number;
  transactionCount: number;
  transactions: SellerEarningTransaction[];
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

const getToken = (): string => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  return token;
};

// Admin Dashboard
const getDashboardStats = async (): Promise<DashboardStats> => {
  const response = await api<ApiResponse<DashboardStats>>(
    "/dashboard/stats",
    { token: getToken() },
  );

  return response.data;
};

// Seller Dashboard
const getSellerDashboardStats =
  async (): Promise<SellerDashboardStats> => {
    const response = await api<ApiResponse<SellerDashboardStats>>(
      "/dashboard/seller/stats",
      { token: getToken() },
    );

    return response.data;
  };

// Seller Earnings
const getSellerEarnings = async (
  period: string = "This Month",
): Promise<SellerEarnings> => {
  const params = new URLSearchParams({ period });

  const response = await api<ApiResponse<SellerEarnings>>(
    `/dashboard/seller/earnings?${params.toString()}`,
    { token: getToken() },
  );

  return response.data;
};

const dashboardService = {
  getDashboardStats,
  getSellerDashboardStats,
  getSellerEarnings,
};

export default dashboardService;