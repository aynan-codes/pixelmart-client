"use client";

import { useCallback, useEffect, useState } from "react";
import productService, {
  type Product,
  type ProductQuery,
} from "@/services/product.service";

interface UseProductsOptions {
  search?: string;
  category?: string;
  sort?: "newest" | "price-low" | "price-high" | "rating";
}

const useProducts = (options: UseProductsOptions = {}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const pageSize = 8;

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const query: ProductQuery = {
        page: currentPage,
        limit: pageSize,
        search: options.search?.trim() || undefined,
        category:
          options.category && options.category !== "All"
            ? options.category
            : undefined,
        sort:
          options.sort === "rating"
            ? "popular"
            : options.sort || "newest",
      };

      const result = await productService.getProducts(query);

      setProducts(result.products);
      setTotalPages(result.pagination.totalPages);
      setTotalProducts(result.pagination.total);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load products.",
      );
    } finally {
      setLoading(false);
    }
  }, [currentPage, options.search, options.category, options.sort]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    setCurrentPage(1);
  }, [options.search, options.category, options.sort]);

  return {
    products,
    allProducts: products,
    currentPage,
    setCurrentPage,
    totalPages,
    totalProducts,
    loading,
    error,
    refetch: fetchProducts,
  };
};

export default useProducts;