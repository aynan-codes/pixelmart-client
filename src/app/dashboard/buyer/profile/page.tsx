"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowLeft,
  User,
  Mail,
  Camera,
  Save,
  X,
  CreditCard,
  Trash2,
  Plus,
  Loader2,
} from "lucide-react";

import {
  Elements,
  CardElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";

import stripePromise from "@/lib/stripe";

import userService from "@/services/user.service";
import type { User as UserProfile } from "@/services/user.service";

import paymentService, {
  type SavedCard,
} from "@/services/payment.service";

// ==========================================
// SAVED CARDS MANAGER
// ==========================================

function SavedCardsManager() {
  const stripe = useStripe();
  const elements = useElements();

  const [cards, setCards] = useState<SavedCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchCards = useCallback(async () => {
    try {
      const data = await paymentService.getSavedCards();
      setCards(data);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load saved cards.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCards();
  }, [fetchCards]);

  // Save Card
  const handleSaveCard = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!stripe || !elements) {
      toast.error("Stripe is not ready yet.");
      return;
    }

    const cardElement = elements.getElement(CardElement);

    if (!cardElement) {
      toast.error("Card input is unavailable.");
      return;
    }

    try {
      setSaving(true);

      const setupIntent = await paymentService.createSetupIntent();

      const result = await stripe.confirmCardSetup(
        setupIntent.clientSecret,
        {
          payment_method: {
            card: cardElement,
          },
        },
      );

      if (result.error) {
        throw new Error(
          result.error.message || "Unable to save card.",
        );
      }

      if (result.setupIntent?.status !== "succeeded") {
        throw new Error("Card setup was not completed.");
      }

      toast.success("Card saved successfully!");

      cardElement.clear();
      setShowForm(false);

      await fetchCards();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to save card.",
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete Card
  const handleDeleteCard = async (cardId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this saved card?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(cardId);

      await paymentService.deleteSavedCard(cardId);

      setCards((previous) =>
        previous.filter((card) => card.id !== cardId),
      );

      toast.success("Saved card deleted successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to delete card.",
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Toggle Form
  const handleToggleForm = () => {
    setShowForm((previous) => !previous);

    if (!showForm) {
      toast.info("Enter your card details to save a card.");
    } else {
      toast.info("Card form closed.");
    }
  };

  return (
    <section className="mt-7 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CreditCard className="text-primary" size={22} />

            <h2 className="text-xl font-bold">
              Saved Payment Cards
            </h2>
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            Securely manage your saved payment cards.
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleForm}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
        >
          <Plus size={17} />

          {showForm ? "Close Form" : "Add New Card"}
        </button>
      </div>

      {/* ADD CARD FORM */}

      {showForm && (
        <form
          onSubmit={handleSaveCard}
          className="mt-6 rounded-xl border border-border bg-background p-5"
        >
          <h3 className="mb-4 font-bold">
            Enter Card Details
          </h3>

          <div className="rounded-xl border border-border bg-card p-4">
            <CardElement
              options={{
                hidePostalCode: false,
                style: {
                  base: {
                    fontSize: "16px",
                    color: "#64748b",
                    fontFamily: "Arial, sans-serif",
                    "::placeholder": {
                      color: "#94a3b8",
                    },
                  },
                  invalid: {
                    color: "#dc2626",
                  },
                },
              }}
            />
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Your card details are securely processed by Stripe.
            PixelMart does not store your card number or CVC.
          </p>

          <button
            type="submit"
            disabled={!stripe || saving}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Saving Card...
              </>
            ) : (
              <>
                <CreditCard size={17} />
                Save Card
              </>
            )}
          </button>
        </form>
      )}

      {/* SAVED CARDS LIST */}

      <div className="mt-6">
        {loading ? (
          <p className="animate-pulse py-5 text-center text-muted-foreground">
            Loading saved cards...
          </p>
        ) : cards.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border py-10 text-center">
            <CreditCard
              size={36}
              className="mx-auto text-muted-foreground"
            />

            <p className="mt-3 font-semibold">
              No Saved Cards
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Add a card to save it securely for future use.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {cards.map((card) => (
              <div
                key={card.id}
                className="rounded-xl border border-border bg-background p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-primary/10 p-3 text-primary">
                      <CreditCard size={23} />
                    </div>

                    <div>
                      <h3 className="font-bold capitalize">
                        {card.brand}
                      </h3>

                      <p className="text-sm text-muted-foreground">
                        •••• {card.last4}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteCard(card.id)}
                    disabled={deletingId === card.id}
                    aria-label="Delete saved card"
                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 disabled:opacity-50 dark:hover:bg-red-950"
                  >
                    {deletingId === card.id ? (
                      <Loader2
                        size={18}
                        className="animate-spin"
                      />
                    ) : (
                      <Trash2 size={18} />
                    )}
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Expires
                  </span>

                  <span className="font-semibold">
                    {String(card.expMonth).padStart(2, "0")}/
                    {card.expYear}
                  </span>
                </div>

                {card.isDefault && (
                  <span className="mt-3 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                    Default Card
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ==========================================
// STRIPE ELEMENTS WRAPPER
// ==========================================

function SavedCardsSection() {
  return (
    <Elements stripe={stripePromise}>
      <SavedCardsManager />
    </Elements>
  );
}

// ==========================================
// BUYER PROFILE PAGE
// ==========================================

export default function BuyerProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState("");
  const [profileImage, setProfileImage] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await userService.getMyProfile();

        setProfile(data);
        setFullName(data.name);
        setProfileImage(data.profileImage || "");
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load profile.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Update Profile
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!fullName.trim()) {
      toast.error("Name is required.");
      return;
    }

    if (fullName.trim().length < 2) {
      toast.error("Name must be at least 2 characters long.");
      return;
    }

    if (
      profileImage.trim() &&
      !/^https?:\/\/.+/i.test(profileImage.trim())
    ) {
      toast.error("Please enter a valid image URL.");
      return;
    }

    try {
      setSaving(true);

      const updatedProfile = await userService.updateMyProfile({
        name: fullName.trim(),
        profileImage: profileImage.trim(),
      });

      setProfile(updatedProfile);
      setFullName(updatedProfile.name);
      setProfileImage(updatedProfile.profileImage || "");

      setIsEditing(false);

      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update profile.",
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit Profile
  const handleEdit = () => {
    setIsEditing(true);
    toast.info("You can now edit your profile.");
  };

  // Cancel Editing
  const handleCancel = () => {
    setFullName(profile?.name || "");
    setProfileImage(profile?.profileImage || "");

    setIsEditing(false);

    toast.info("Profile editing cancelled.");
  };

  const handleDashboardNavigation = () => {
    toast.info("Returning to Buyer Dashboard...");
  };

  const handleImageError = () => {
    toast.error("Unable to load profile image. Please check the URL.");
  };

  // Loading
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <p className="animate-pulse text-lg font-semibold text-primary">
          Loading your profile...
        </p>
      </main>
    );
  }

  // Profile Not Found
  if (!profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <h2 className="text-xl font-bold">
            Profile Not Available
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Please login again to access your profile.
          </p>

          <Link
            href="/login"
            className="mt-5 inline-block rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground"
            onClick={() => toast.info("Redirecting to login...")}
          >
            Login
          </Link>
        </div>
      </main>
    );
  }

  // Main UI
  return (
    <main className="min-h-screen bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* BACK TO DASHBOARD */}

        <Link
          href="/dashboard/buyer"
          onClick={handleDashboardNavigation}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* PAGE HEADER */}

        <div className="mb-8">
          <p className="font-semibold text-primary">
            Buyer Account
          </p>

          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            My Profile
          </h1>

          <p className="mt-3 text-muted-foreground">
            Manage your personal information and account details.
          </p>
        </div>

        {/* PERSONAL INFORMATION */}

        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="mb-8 flex flex-col items-center gap-5 sm:flex-row">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-4xl font-bold text-primary">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile"
                  onError={handleImageError}
                  className="h-full w-full object-cover"
                />
              ) : (
                fullName.charAt(0).toUpperCase()
              )}
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold">
                {profile.name}
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {profile.email}
              </p>

              <span className="mt-3 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                Active Account
              </span>
            </div>
          </div>

          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold">
              Personal Information
            </h2>

            {!isEditing && (
              <button
                type="button"
                onClick={handleEdit}
                className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Edit Profile
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid gap-6 sm:grid-cols-2">

              {/* FULL NAME */}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />

                  <input
                    type="text"
                    value={fullName}
                    onChange={(event) =>
                      setFullName(event.target.value)
                    }
                    disabled={!isEditing || saving}
                    required
                    className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 outline-none transition focus:border-primary disabled:opacity-70"
                  />
                </div>
              </div>

              {/* EMAIL */}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />

                  <input
                    type="email"
                    value={profile.email}
                    disabled
                    className="w-full rounded-xl border border-border bg-muted py-3 pl-11 pr-4 opacity-70"
                  />
                </div>

                <p className="mt-2 text-xs text-muted-foreground">
                  Email address cannot be changed.
                </p>
              </div>

              {/* PROFILE IMAGE */}

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Profile Image URL
                </label>

                <div className="relative">
                  <Camera
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />

                  <input
                    type="url"
                    value={profileImage}
                    onChange={(event) =>
                      setProfileImage(event.target.value)
                    }
                    disabled={!isEditing || saving}
                    placeholder="https://example.com/profile.jpg"
                    className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 outline-none transition focus:border-primary disabled:opacity-70"
                  />
                </div>

                <p className="mt-2 text-xs text-muted-foreground">
                  Enter a publicly accessible image URL.
                </p>
              </div>
            </div>

            {/* EDIT BUTTONS */}

            {isEditing && (
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Save size={17} />

                  {saving ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 font-semibold transition hover:bg-muted disabled:opacity-60"
                >
                  <X size={17} />
                  Cancel
                </button>
              </div>
            )}
          </form>
        </section>

        {/* SAVED PAYMENT CARDS */}

        <SavedCardsSection />

        {/* ACCOUNT INFORMATION */}

        <section className="mt-7 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-lg font-bold">
              Account Status
            </h3>

            <p className="mt-3 font-semibold text-green-600">
              {profile.isBlocked ? "Blocked" : "Active"}
            </p>

            <p className="mt-2 text-sm text-muted-foreground">
              Your buyer account status.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-lg font-bold">
              Account Type
            </h3>

            <p className="mt-3 font-semibold text-primary capitalize">
              {profile.role}
            </p>

            <p className="mt-2 text-sm text-muted-foreground">
              You can explore and purchase digital products on PixelMart.
            </p>
          </div>
        </section>

        {/* QUICK LINKS */}

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/dashboard/buyer/purchases"
            onClick={() => toast.info("Opening your purchases...")}
            className="rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90"
          >
            My Purchases →
          </Link>

          <Link
            href="/dashboard/buyer/reviews"
            onClick={() => toast.info("Opening your reviews...")}
            className="rounded-xl border border-border px-5 py-3 font-semibold transition hover:border-primary hover:text-primary"
          >
            My Reviews →
          </Link>
        </div>
      </div>
    </main>
  );
}