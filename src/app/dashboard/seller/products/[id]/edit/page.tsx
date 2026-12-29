"use client";

import { FormEvent, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Image as ImageIcon,
  Loader2,
  Save,
} from "lucide-react";
import { toast } from "sonner";

import productService, { Product } from "@/services/product.service";
import categoryService, { Category } from "@/services/category.service";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    discountPrice: "",
    description: "",
    thumbnail: "",
    fileUrl: "",
    tags: "",
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const [productResponse, categoryResponse] = await Promise.all([
          productService.getMyProducts({
            page: 1,
            limit: 100,
            sort: "newest",
          }),
          categoryService.getAllCategories(),
        ]);

        const product = productResponse.products.find(
          (item: Product) => item._id === productId,
        );

        if (!product) {
          toast.error("Product not found or you do not have permission.");
          router.replace("/dashboard/seller/products");
          return;
        }

        setCategories(categoryResponse);

        setFormData({
          name: product.name || "",
          category: product.category || "",
          price: String(product.price ?? ""),
          discountPrice:
            product.discountPrice !== undefined
              ? String(product.discountPrice)
              : "",
          description: product.description || "",
          thumbnail: product.thumbnail || "",
          fileUrl: product.fileUrl || "",
          tags: product.tags?.join(", ") || "",
        });
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load product.",
        );
      } finally {
        setLoading(false);
      }
    };

    if (productId) loadData();
  }, [productId, router]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (name === "category" && value) {
      toast.success("Product category selected.");
    }
  };

  const isValidUrl = (value: string) => {
    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (saving) return;

    if (
      !formData.name.trim() ||
      !formData.category ||
      !formData.description.trim() ||
      !formData.price
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (formData.name.trim().length < 3) {
      toast.error("Product name must be at least 3 characters long.");
      return;
    }

    if (formData.description.trim().length < 10) {
      toast.error("Description must be at least 10 characters long.");
      return;
    }

    if (!isValidUrl(formData.thumbnail.trim())) {
      toast.error("Please enter a valid thumbnail URL.");
      return;
    }

    if (formData.fileUrl.trim() && !isValidUrl(formData.fileUrl.trim())) {
      toast.error("Please enter a valid digital file URL.");
      return;
    }

    const price = Number(formData.price);
    const discountPrice = formData.discountPrice
      ? Number(formData.discountPrice)
      : undefined;

    if (!Number.isFinite(price) || price < 0) {
      toast.error("Please enter a valid price.");
      return;
    }

    if (
      discountPrice !== undefined &&
      (!Number.isFinite(discountPrice) ||
        discountPrice < 0 ||
        discountPrice > price)
    ) {
      toast.error("Discount price must be valid and cannot exceed the price.");
      return;
    }

    try {
      setSaving(true);

      const extension = formData.fileUrl
        .trim()
        .split("?")[0]
        .split(".")
        .pop()
        ?.toLowerCase();

      await productService.updateProduct(productId, {
        name: formData.name.trim(),
        category: formData.category,
        price,
        discountPrice,
        description: formData.description.trim(),
        thumbnail: formData.thumbnail.trim(),
        fileUrl: formData.fileUrl.trim() || undefined,
        fileFormat: extension || undefined,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      });

      toast.success("Product updated successfully!");
      router.push("/dashboard/seller/products");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update product.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleBack = () => {
    toast.info("Returning to your products.");
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/dashboard/seller/products"
            onClick={handleBack}
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-purple-600"
          >
            <ArrowLeft size={16} />
            Back to Products
          </Link>

          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Edit Product
          </h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Update your digital product information.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-8"
      >
        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              Product Name *
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter product name"
              className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-purple-600 dark:border-gray-700 dark:text-white"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-purple-600 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Price ($) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
                placeholder="0.00"
                className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-sm outline-none focus:border-purple-600 dark:border-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Discount Price ($)
              </label>
              <input
                type="number"
                name="discountPrice"
                value={formData.discountPrice}
                onChange={handleChange}
                min="0"
                step="0.01"
                placeholder="Optional"
                className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-sm outline-none focus:border-purple-600 dark:border-gray-700 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={6}
              placeholder="Describe your digital product..."
              className="w-full resize-y rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-sm outline-none focus:border-purple-600 dark:border-gray-700 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              Thumbnail Image URL *
            </label>
            <input
              name="thumbnail"
              type="url"
              value={formData.thumbnail}
              onChange={handleChange}
              required
              placeholder="https://example.com/image.png"
              className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-sm outline-none focus:border-purple-600 dark:border-gray-700 dark:text-white"
            />

            {formData.thumbnail && isValidUrl(formData.thumbnail) && (
              <div className="mt-3 flex items-center gap-3">
                <ImageIcon size={18} className="text-purple-600" />
                <span className="text-xs text-gray-500">
                  Image URL provided
                </span>
              </div>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              Digital File URL
            </label>
            <input
              name="fileUrl"
              type="url"
              value={formData.fileUrl}
              onChange={handleChange}
              placeholder="https://example.com/product.zip"
              className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-sm outline-none focus:border-purple-600 dark:border-gray-700 dark:text-white"
            />
            <p className="mt-2 text-xs text-amber-600">
              A public file URL is not private. Do not use public links for
              paid downloads until secure buyer-only delivery is configured.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              Tags
            </label>
            <input
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="design, template, UI kit"
              className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-sm outline-none focus:border-purple-600 dark:border-gray-700 dark:text-white"
            />
            <p className="mt-2 text-xs text-gray-500">
              Separate multiple tags with commas.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-3 border-t border-gray-200 pt-5 dark:border-gray-800">
          <Link
            href="/dashboard/seller/products"
            onClick={handleBack}
            className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <Save size={17} />
            )}
            {saving ? "Updating..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}