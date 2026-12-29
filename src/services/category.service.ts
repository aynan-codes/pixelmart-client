import api from "@/lib/api";

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  isActive: boolean;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface CategoryListResponse {
  categories: Category[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

const getAllCategories = async (): Promise<Category[]> => {
  const response = await api<ApiResponse<CategoryListResponse>>(
    "/categories?isActive=true&limit=100",
  );

  return response.data.categories;
};

const categoryService = {
  getAllCategories,
};

export default categoryService;
