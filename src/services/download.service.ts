import api from "@/lib/api";
import authClient from "@/lib/auth-client";

export interface DownloadRecord {
  _id: string;
  user: string;
  product: string;
  order: string;
  downloadCount: number;
  lastDownloadedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DownloadQuery {
  page?: number;
  limit?: number;
}

export interface CreateDownloadPayload {
  productId: string;
  orderId: string;
}

export interface DownloadResult {
  downloadUrl: string;
  fileName: string;
  fileFormat?: string;
  fileSize?: number;
  download: DownloadRecord;
}

export interface DownloadHistoryResponse {
  downloads: DownloadRecord[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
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

const createDownload = async (
  payload: CreateDownloadPayload,
): Promise<DownloadResult> => {
  const response = await api<ApiResponse<DownloadResult>>(
    "/downloads",
    {
      method: "POST",
      token: getToken(),
      body: JSON.stringify(payload),
    },
  );

  return response.data;
};

const getMyDownloads = async (
  query: DownloadQuery = {},
): Promise<DownloadHistoryResponse> => {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined) {
      params.append(key, String(value));
    }
  });

  const queryString = params.toString();

  const response = await api<ApiResponse<DownloadHistoryResponse>>(
    `/downloads/history${queryString ? `?${queryString}` : ""}`,
    { token: getToken() },
  );

  return response.data;
};

const downloadService = {
  createDownload,
  getMyDownloads,
};

export default downloadService;
