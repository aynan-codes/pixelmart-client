"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Store,
  User,
  Mail,
  Phone,
  MapPin,
  FileText,
  Save,
  ArrowLeft,
  Package,
  Star,
  DollarSign,
  RefreshCw,
  Image as ImageIcon,
} from "lucide-react";

import sellerService, { Seller } from "@/services/seller.service";
import dashboardService, {
  SellerDashboardStats,
} from "@/services/dashboard.service";

interface ProfileForm {
  shopName: string;
  description: string;
  phone: string;
  address: string;
  logo: string;
  banner: string;
}

const initialForm: ProfileForm = {
  shopName: "",
  description: "",
  phone: "",
  address: "",
  logo: "",
  banner: "",
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 2,
  }).format(amount || 0);

const formatDate = (date?: string) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-BD", {
    year: "numeric",
    month: "long",
  });
};

export default function SellerProfilePage() {
  const [seller, setSeller] = useState<Seller | null>(null);
  const [stats, setStats] = useState<SellerDashboardStats | null>(null);
  const [formData, setFormData] = useState<ProfileForm>(initialForm);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const loadProfile = useCallback(async (showSuccessToast = false) => {
    setIsLoading(true);

    try {
      const [sellerResult, statsResult] = await Promise.allSettled([
        sellerService.getMySellerProfile(),
        dashboardService.getSellerDashboardStats(),
      ]);

      if (sellerResult.status === "fulfilled") {
        const result = sellerResult.value;

        setSeller(result);

        setFormData({
          shopName: result.shopName || "",
          description: result.description || "",
          phone: result.phone || "",
          address: result.address || "",
          logo: result.logo || "",
          banner: result.banner || "",
        });
      } else {
        throw sellerResult.reason;
      }

      if (statsResult.status === "fulfilled") {
        setStats(statsResult.value);
      } else {
        setStats(null);
        toast.error("Could not load seller statistics.");
      }

      if (showSuccessToast) {
        toast.success("Seller profile refreshed successfully.");
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load seller profile.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const owner =
    seller && typeof seller.user === "object" ? seller.user : null;

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const isValidUrl = (value: string) => {
    if (!value.trim()) return true;

    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  };

  const handleSave = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (isSaving) return;

    if (
      !formData.shopName.trim() ||
      !formData.description.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (formData.shopName.trim().length < 3) {
      toast.error("Store name must contain at least 3 characters.");
      return;
    }

    if (formData.description.trim().length > 1000) {
      toast.error("Description cannot exceed 1000 characters.");
      return;
    }

    if (!isValidUrl(formData.logo)) {
      toast.error("Please enter a valid store logo URL.");
      return;
    }

    if (!isValidUrl(formData.banner)) {
      toast.error("Please enter a valid store banner URL.");
      return;
    }

    setIsSaving(true);

    try {
      const updatedSeller = await sellerService.updateMySellerProfile({
        shopName: formData.shopName.trim(),
        description: formData.description.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        logo: formData.logo.trim(),
        banner: formData.banner.trim(),
      });

      setSeller((previous) =>
        previous
          ? { ...previous, ...updatedSeller, user: previous.user }
          : updatedSeller,
      );

      setFormData({
        shopName: updatedSeller.shopName || "",
        description: updatedSeller.description || "",
        phone: updatedSeller.phone || "",
        address: updatedSeller.address || "",
        logo: updatedSeller.logo || "",
        banner: updatedSeller.banner || "",
      });

      setIsEditing(false);
      toast.success("Seller profile updated successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update seller profile.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    toast.info("You can now edit your store information.");
  };

  const handleCancel = () => {
    if (seller) {
      setFormData({
        shopName: seller.shopName || "",
        description: seller.description || "",
        phone: seller.phone || "",
        address: seller.address || "",
        logo: seller.logo || "",
        banner: seller.banner || "",
      });
    }

    setIsEditing(false);
    toast.info("Profile editing cancelled. Changes were discarded.");
  };

  const handleDashboardNavigation = () => {
    toast.info("Returning to Seller Dashboard.");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-gray-50 dark:bg-[#0F172A]">
        <div className="text-center">
          <RefreshCw className="mx-auto animate-spin text-purple-600" size={32} />
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            Loading seller profile...
          </p>
        </div>
      </div>
    );
  }

  if (!seller) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-gray-50 px-4 dark:bg-[#0F172A]">
        <Store size={45} className="text-gray-400" />
        <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
          Seller Profile Not Found
        </h2>
        <p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-400">
          We could not find your seller profile.
        </p>
        <button
          type="button"
          onClick={() => loadProfile(true)}
          disabled={isLoading}
          className="mt-5 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
        >
          Try Again
        </button>
      </div>
    );
  }

  const statCards = [
    {
      label: "Total Products",
      value: stats?.totalProducts ?? 0,
      icon: Package,
    },
    {
      label: "Average Rating",
      value: `${(stats?.averageRating ?? 0).toFixed(1)} / 5`,
      icon: Star,
    },
    {
      label: "Total Earnings",
      value: formatCurrency(stats?.totalEarnings ?? 0),
      icon: DollarSign,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#0F172A] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600 dark:text-purple-400">
              Seller Dashboard / Profile
            </p>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Seller Profile
            </h1>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Manage your store information and seller details.
            </p>
          </div>

          <Link
            href="/dashboard/seller"
            onClick={handleDashboardNavigation}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:text-purple-400"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
        </div>

        {/* Store Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-purple-700 to-cyan-600 p-6 text-white shadow-lg sm:p-8">
          {seller.banner && (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-20"
              style={{ backgroundImage: `url("${seller.banner}")` }}
            />
          )}

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-white/15">
              {seller.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={seller.logo}
                  alt="Store logo"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Store size={38} />
              )}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-bold">
                  {seller.shopName}
                </h2>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    seller.isActive && seller.isApproved
                      ? "bg-green-400/20 text-green-100"
                      : "bg-yellow-400/20 text-yellow-100"
                  }`}
                >
                  {seller.isActive
                    ? seller.isApproved
                      ? "Approved Seller"
                      : "Pending Approval"
                    : "Inactive Seller"}
                </span>
              </div>

              <p className="mt-2 text-sm text-purple-100">
                Owned by {owner?.name || "Owner information unavailable"}
              </p>

              <p className="mt-1 text-sm text-purple-100">
                Member since {formatDate(seller.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Seller Stats */}
        <div className="mb-8 grid gap-5 sm:grid-cols-3">
          {statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {stat.label}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </h3>
                  </div>

                  <div className="rounded-xl bg-purple-100 p-3 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                    <Icon size={23} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Profile Form */}
        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex flex-col justify-between gap-3 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:p-6 dark:border-gray-700">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Store Information
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Update your store and contact information.
              </p>
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={handleEdit}
                className="rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700"
              >
                Edit Profile
              </button>
            )}
          </div>

          <form onSubmit={handleSave} className="p-5 sm:p-6">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Store Name */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  <Store size={16} />
                  Store Name *
                </label>

                <input
                  type="text"
                  name="shopName"
                  value={formData.shopName}
                  onChange={handleChange}
                  disabled={!isEditing || isSaving}
                  required
                  maxLength={100}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 disabled:cursor-not-allowed disabled:opacity-70 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                />
              </div>

              {/* Owner Name */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  <User size={16} />
                  Owner Name
                </label>

                <input
                  type="text"
                  value={owner?.name || ""}
                  disabled
                  className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-700 opacity-80 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  <Mail size={16} />
                  Email Address
                </label>

                <input
                  type="email"
                  value={owner?.email || ""}
                  disabled
                  className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-700 opacity-80 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  <Phone size={16} />
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!isEditing || isSaving}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 disabled:cursor-not-allowed disabled:opacity-70 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                />
              </div>

              {/* Address */}
              <div className="md:col-span-2">
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  <MapPin size={16} />
                  Store Address *
                </label>

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  disabled={!isEditing || isSaving}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 disabled:cursor-not-allowed disabled:opacity-70 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                />
              </div>

              {/* Logo */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  <ImageIcon size={16} />
                  Store Logo URL
                </label>

                <input
                  type="url"
                  name="logo"
                  value={formData.logo}
                  onChange={handleChange}
                  disabled={!isEditing || isSaving}
                  placeholder="https://example.com/logo.png"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 disabled:cursor-not-allowed disabled:opacity-70 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                />
              </div>

              {/* Banner */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  <ImageIcon size={16} />
                  Store Banner URL
                </label>

                <input
                  type="url"
                  name="banner"
                  value={formData.banner}
                  onChange={handleChange}
                  disabled={!isEditing || isSaving}
                  placeholder="https://example.com/banner.png"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 disabled:cursor-not-allowed disabled:opacity-70 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                />
              </div>
            </div>

            {/* Description */}
            <div className="mt-6">
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                <FileText size={16} />
                Store Description *
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                disabled={!isEditing || isSaving}
                required
                maxLength={1000}
                rows={5}
                className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm leading-7 text-gray-900 outline-none transition focus:border-purple-500 disabled:cursor-not-allowed disabled:opacity-70 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
              />

              <p className="mt-1 text-right text-xs text-gray-400">
                {formData.description.length}/1000 characters
              </p>
            </div>

            {/* Form Actions */}
            {isEditing && (
              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-200 pt-6 sm:flex-row sm:justify-end dark:border-gray-700">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={isSaving}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSaving ? (
                    <RefreshCw size={17} className="animate-spin" />
                  ) : (
                    <Save size={17} />
                  )}
                  {isSaving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}