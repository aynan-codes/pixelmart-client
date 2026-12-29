"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  ArrowLeft,
  ImagePlus,
  Package,
  Save,
  Upload,
  X,
  Loader2,
  Link2,
} from "lucide-react";
import { toast } from "sonner";
import categoryService, { type Category } from "@/services/category.service";
import productService, { type ProductPayload } from "@/services/product.service";

export default function AddProductPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    features: "",
    tags: "",
    thumbnail: "",
    fileUrl: "",
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [categoryError, setCategoryError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoadingCategories(true);
        setCategoryError("");

        const result = await categoryService.getAllCategories();
        setCategories(result);

        if (result.length === 0) {
          toast.info("No active product categories are currently available.");
        }
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Failed to load categories.";

        setCategoryError(message);
        toast.error(message);
      } finally {
        setIsLoadingCategories(false);
      }
    };

    void fetchCategories();
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const isValidUrl = (value: string): boolean => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch {
      return false;
    }
  };

  const getFileFormat = (fileUrl: string): string | undefined => {
    try {
      const pathname = new URL(fileUrl).pathname;
      const extension = pathname.split(".").pop();

      if (!extension || extension === pathname) return undefined;

      return extension.toLowerCase();
    } catch {
      return undefined;
    }
  };

  const handleRemoveThumbnail = () => {
    setFormData((previous) => ({
      ...previous,
      thumbnail: "",
    }));

    toast.info("Product image URL removed.");
  };

  const handleRemoveFileUrl = () => {
    setFormData((previous) => ({
      ...previous,
      fileUrl: "",
    }));

    toast.info("Digital product file URL removed.");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!formData.name.trim()) {
      toast.error("Please enter a product name.");
      return;
    }

    if (formData.name.trim().length < 3) {
      toast.error("Product name must be at least 3 characters long.");
      return;
    }

    if (!formData.category) {
      toast.error("Please select a product category.");
      return;
    }

    if (
      !formData.price ||
      !Number.isFinite(Number(formData.price)) ||
      Number(formData.price) <= 0
    ) {
      toast.error("Please enter a valid product price.");
      return;
    }

    if (!formData.description.trim()) {
      toast.error("Please enter a product description.");
      return;
    }

    if (formData.description.trim().length < 10) {
      toast.error("Product description must be at least 10 characters long.");
      return;
    }

    if (!formData.thumbnail.trim() || !isValidUrl(formData.thumbnail)) {
      toast.error("Please enter a valid product image URL.");
      return;
    }

    if (!formData.fileUrl.trim() || !isValidUrl(formData.fileUrl)) {
      toast.error("Please enter a valid digital product file URL.");
      return;
    }

    const features = formData.features
      .split("\n")
      .map((feature) => feature.trim())
      .filter(Boolean);

    const tags = formData.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    const description = features.length
      ? `${formData.description.trim()}\n\nFeatures:\n${features
          .map((feature) => `• ${feature}`)
          .join("\n")}`
      : formData.description.trim();

    const payload: ProductPayload = {
      name: formData.name.trim(),
      category: formData.category,
      price: Number(formData.price),
      description,
      thumbnail: formData.thumbnail.trim(),
      fileUrl: formData.fileUrl.trim(),
      tags,
      fileFormat: getFileFormat(formData.fileUrl.trim()),
    };

    try {
      setIsSubmitting(true);

      await productService.createProduct(payload);

      toast.success("Product created successfully!");

      router.push("/dashboard/seller/products");
      router.refresh();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to create product.";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 dark:bg-[#0F172A] dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Back Button */}
        <Link
          href="/dashboard/seller/products"
          onClick={() => toast.info("Returning to My Products...")}
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400"
        >
          <ArrowLeft size={17} />
          Back to My Products
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
            <Package size={17} />
            Seller Dashboard
          </div>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Add New Product
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Fill in the details below to create a new digital product listing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          {/* Basic Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-6">
              <h2 className="text-xl font-bold">Basic Information</h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Provide the main information about your product.
              </p>
            </div>

            <div className="space-y-5">
              {/* Product Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Product Name <span className="text-red-500">*</span>
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Modern Dashboard UI Kit"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 dark:border-slate-600 dark:bg-slate-700"
                />
              </div>

              {/* Category and Price */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="category"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Category <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    disabled={isLoadingCategories || categories.length === 0}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-600 dark:bg-slate-700"
                  >
                    <option value="">
                      {isLoadingCategories
                        ? "Loading categories..."
                        : "Select Category"}
                    </option>

                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </select>

                  {categoryError && (
                    <p className="mt-2 text-xs text-red-500">
                      {categoryError}
                    </p>
                  )}

                  {!isLoadingCategories &&
                    !categoryError &&
                    categories.length === 0 && (
                      <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">
                        No active categories available.
                      </p>
                    )}
                </div>

                <div>
                  <label
                    htmlFor="price"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Price (USD) <span className="text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                      $
                    </span>

                    <input
                      id="price"
                      name="price"
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="29.00"
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-4 text-sm outline-none transition focus:border-purple-500 dark:border-slate-600 dark:bg-slate-700"
                    />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="description"
                  className="mb-2 block text-sm font-semibold"
                >
                  Product Description <span className="text-red-500">*</span>
                </label>

                <textarea
                  id="description"
                  name="description"
                  rows={5}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your digital product, its purpose and benefits..."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 dark:border-slate-600 dark:bg-slate-700"
                />
              </div>

              {/* Features */}
              <div>
                <label
                  htmlFor="features"
                  className="mb-2 block text-sm font-semibold"
                >
                  Product Features
                </label>

                <textarea
                  id="features"
                  name="features"
                  rows={4}
                  value={formData.features}
                  onChange={handleChange}
                  placeholder={
                    "Enter one feature per line:\nFully responsive design\nEasy customization\nLifetime updates"
                  }
                  className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 dark:border-slate-600 dark:bg-slate-700"
                />

                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  Enter each feature on a separate line.
                </p>
              </div>

              {/* Tags */}
              <div>
                <label
                  htmlFor="tags"
                  className="mb-2 block text-sm font-semibold"
                >
                  Tags
                </label>

                <input
                  id="tags"
                  name="tags"
                  type="text"
                  value={formData.tags}
                  onChange={handleChange}
                  placeholder="dashboard, ui kit, responsive, design"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 dark:border-slate-600 dark:bg-slate-700"
                />

                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  Separate multiple tags using commas.
                </p>
              </div>
            </div>
          </section>

          {/* Product Image URL */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-6">
              <h2 className="text-xl font-bold">Product Preview Image</h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Provide a publicly accessible image URL for your product.
              </p>
            </div>

            <div className="mb-4 flex items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center dark:border-slate-600 dark:bg-slate-700/30">
              <div>
                <div className="mx-auto mb-4 w-fit rounded-full bg-purple-100 p-4 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                  <ImagePlus size={30} />
                </div>

                <p className="font-semibold">Product Preview Image</p>

                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  PNG, JPG or WEBP image URL
                </p>
              </div>
            </div>

            <label
              htmlFor="thumbnail"
              className="mb-2 block text-sm font-semibold"
            >
              Image URL <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <Link2
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="thumbnail"
                name="thumbnail"
                type="url"
                value={formData.thumbnail}
                onChange={handleChange}
                placeholder="https://example.com/product-image.jpg"
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-purple-500 dark:border-slate-600 dark:bg-slate-700"
              />
            </div>

            {formData.thumbnail && isValidUrl(formData.thumbnail) && (
              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Image URL Preview
                </p>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={formData.thumbnail}
                  alt="Product preview"
                  className="h-40 w-full rounded-xl border border-slate-200 object-cover dark:border-slate-600"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    toast.error("Unable to load the product preview image.");
                  }}
                />
              </div>
            )}

            {formData.thumbnail && (
              <button
                type="button"
                onClick={handleRemoveThumbnail}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-600"
              >
                <X size={14} />
                Remove Image URL
              </button>
            )}
          </section>

          {/* Digital Product File URL */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-6">
              <h2 className="text-xl font-bold">Digital Product File</h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Provide the URL of the digital file that buyers will receive
                after purchasing.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center dark:border-slate-600 dark:bg-slate-700/30">
              <div className="mb-4 rounded-full bg-cyan-100 p-4 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400">
                <Upload size={30} />
              </div>

              <span className="font-semibold">
                Digital Product File URL
              </span>

              <span className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                ZIP, PDF, PSD, AI or other digital files
              </span>

              {formData.fileUrl && (
                <span className="mt-4 flex items-center gap-2 break-all text-sm font-medium text-green-600 dark:text-green-400">
                  <Package size={15} />
                  URL provided
                </span>
              )}
            </div>

            <label
              htmlFor="fileUrl"
              className="mb-2 mt-5 block text-sm font-semibold"
            >
              Digital File URL <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <Link2
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="fileUrl"
                name="fileUrl"
                type="url"
                value={formData.fileUrl}
                onChange={handleChange}
                placeholder="https://example.com/digital-product.zip"
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-cyan-500 dark:border-slate-600 dark:bg-slate-700"
              />
            </div>

            {formData.fileUrl && (
              <button
                type="button"
                onClick={handleRemoveFileUrl}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-600"
              >
                <X size={14} />
                Remove File URL
              </button>
            )}

            <div className="mt-5 rounded-xl bg-yellow-50 p-4 text-sm leading-6 text-yellow-800 dark:bg-yellow-500/10 dark:text-yellow-300">
              <strong>Important:</strong> This version stores the URL only.
              A publicly accessible file URL is not private. Do not use a
              public link for paid downloads until secure buyer-only file
              delivery is implemented.
            </div>
          </section>

          {/* Form Buttons */}
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <Link
              href="/dashboard/seller/products"
              onClick={() => toast.info("Product creation cancelled.")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={
                isSubmitting ||
                isLoadingCategories ||
                categories.length === 0
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}

              {isSubmitting ? "Submitting..." : "Submit Product"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}