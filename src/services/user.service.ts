import api from "@/lib/api";
import authClient from "@/lib/auth-client";

export type UserRole = "admin" | "seller" | "buyer";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  profileImage?: string;
  isBlocked: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserQuery {
  search?: string;
  role?: UserRole;
  isBlocked?: boolean;
  page?: number;
  limit?: number;
}

export interface UpdateProfilePayload {
  name?: string;
  profileImage?: string;
  [key: string]: unknown;
}

export interface AdminUpdateUserPayload {
  name?: string;
  role?: UserRole;
  isBlocked?: boolean;
  profileImage?: string;
}

export interface UserPagination {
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

interface UserListResponse {
  users: User[];
  pagination: UserPagination;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const getToken = (): string => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login first.");
  }

  return token;
};

const buildQueryString = (query: UserQuery = {}): string => {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.append(key, String(value));
    }
  });

  const queryString = params.toString();

  return queryString ? `?${queryString}` : "";
};

// Get logged-in user's profile
const getMyProfile = async (): Promise<User> => {
  const response = await api<ApiResponse<User>>("/users/me", {
    token: getToken(),
  });

  return response.data;
};

// Update logged-in user's profile
const updateMyProfile = async (
  payload: UpdateProfilePayload
): Promise<User> => {
  const response = await api<ApiResponse<User>>("/users/me", {
    method: "PATCH",
    token: getToken(),
    body: JSON.stringify(payload),
  });

  return response.data;
};

// Upload profile image
const uploadProfileImage = async (file: File): Promise<User> => {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(
    `${API_BASE_URL}/users/me/profile-image`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
      body: formData,
    }
  );

  const result: ApiResponse<User> = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Image upload failed.");
  }

  return result.data;
};

// Get all users (Admin)
const getAllUsers = async (
  query: UserQuery = {}
): Promise<UserListResponse> => {
  const response = await api<ApiResponse<UserListResponse>>(
    `/users${buildQueryString(query)}`,
    { token: getToken() }
  );

  return response.data;
};

// Get user by ID (Admin)
const getUserById = async (userId: string): Promise<User> => {
  const response = await api<ApiResponse<User>>(
    `/users/${encodeURIComponent(userId)}`,
    { token: getToken() }
  );

  return response.data;
};

// Update user (Admin)
const updateUserByAdmin = async (
  userId: string,
  payload: AdminUpdateUserPayload
): Promise<User> => {
  const response = await api<ApiResponse<User>>(
    `/users/${encodeURIComponent(userId)}`,
    {
      method: "PATCH",
      token: getToken(),
      body: JSON.stringify(payload),
    }
  );

  return response.data;
};

const userService = {
  getMyProfile,
  updateMyProfile,
  uploadProfileImage,
  getAllUsers,
  getUserById,
  updateUserByAdmin,
};

export default userService;