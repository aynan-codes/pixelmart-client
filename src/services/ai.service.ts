import api from "@/lib/api";
import authClient from "@/lib/auth-client";

export interface AIChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AIProduct {
  name: string;
  description: string;
  price: number;
  category: string;
  tags: string[];
  rating: number;
  sales: number;
}

interface AIChatResponse {
  answer: string;
  products: AIProduct[];
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

const sendAIMessage = async (
  message: string,
  history: AIChatMessage[] = []
): Promise<AIChatResponse> => {
  const token = authClient.getAccessToken();

  if (!token) {
    throw new Error("Please login to use PixelMart AI Assistant.");
  }

  const response = await api<ApiResponse<AIChatResponse>>(
    "/ai/chat",
    {
      method: "POST",
      token,
      body: JSON.stringify({
        message,
        history: history.slice(-10),
      }),
    }
  );

  return response.data;
};

const aiService = {
  sendAIMessage,
};

export default aiService;