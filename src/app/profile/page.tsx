"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  UserRound,
  ShoppingCart,
  LockKeyhole,
  LogOut,
  Pencil,
  Save,
  X,
  Loader2,
  Camera,
  ImagePlus,
} from "lucide-react";
import { toast } from "sonner";

import useAuth from "@/hooks/useAuth";
import userService from "@/services/user.service";

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [profileImage, setProfileImage] = useState("");

  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");

  const originalProfile = useRef({
    name: "",
    profileImage: "",
    phone: "",
    location: "",
  });

  // Image preview
  useEffect(() => {
    if (!selectedImage) {
      setPreviewUrl("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedImage);
    setPreviewUrl(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedImage]);

  // Load profile
  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    let active = true;

    const loadProfile = async () => {
      try {
        const profile = await userService.getMyProfile();

        if (!active) return;

        const name = profile.name || "";
        const image = profile.profileImage || "";

        setFullName(name);
        setEmail(profile.email || "");
        setProfileImage(image);

        originalProfile.current = {
          name,
          profileImage: image,
          phone: "",
          location: "",
        };
      } catch (error) {
        if (!active) return;

        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load profile."
        );

        setFullName(user.name || "");
        setEmail(user.email || "");
        setProfileImage(user.profileImage || "");

        originalProfile.current = {
          name: user.name || "",
          profileImage: user.profileImage || "",
          phone: "",
          location: "",
        };
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, [user]);

  // Select image
  const handleImageSelect = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setSelectedImage(file);
    setIsEditing(true);

    toast.success("Profile image selected successfully.");
  };

  // Save profile
  const handleSaveProfile = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!fullName.trim()) {
      toast.error("Name is required.");
      return;
    }

    try {
      setSaving(true);

      const updatedName = fullName.trim();
      let updatedImage = profileImage;

      // Upload selected image
      if (selectedImage) {
        const uploadedUser =
          await userService.uploadProfileImage(selectedImage);

        updatedImage = uploadedUser.profileImage || "";
      }

      // Update name
      const updatedUser = await userService.updateMyProfile({
        name: updatedName,
      });

      // Update local authentication user
      const savedUser = localStorage.getItem("pixelmart-user");

      if (savedUser) {
        const currentUser = JSON.parse(savedUser);

        localStorage.setItem(
          "pixelmart-user",
          JSON.stringify({
            ...currentUser,
            name: updatedUser.name,
            profileImage: updatedImage,
          })
        );
      }

      setFullName(updatedName);
      setProfileImage(updatedImage);
      setSelectedImage(null);
      setIsEditing(false);

      originalProfile.current = {
        name: updatedName,
        profileImage: updatedImage,
        phone,
        location,
      };

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      toast.success("Profile updated successfully!");

      // Refresh navbar after showing success toast
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setFullName(originalProfile.current.name);
    setProfileImage(originalProfile.current.profileImage);
    setPhone(originalProfile.current.phone);
    setLocation(originalProfile.current.location);

    setSelectedImage(null);
    setIsEditing(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    toast.info("Profile editing cancelled.");
  };

  // Logout
  const handleLogout = async () => {
    try {
      await logout();

      toast.success("Logged out successfully.");

      router.push("/login");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Logout failed. Please try again."
      );
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-brand-purple" />
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-lg">
          <UserRound className="mx-auto h-12 w-12 text-brand-purple" />

          <h1 className="mt-4 text-2xl font-bold">
            Login Required
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Please login to access your profile.
          </p>

          <Link
            href="/login"
            className="mt-6 inline-block rounded-xl bg-brand-purple px-6 py-3 font-bold text-white"
          >
            Login Now
          </Link>
        </div>
      </main>
    );
  }

  const displayedImage = previewUrl || profileImage;

  return (
    <main className="min-h-screen bg-background px-4 py-12">
      <div className="mx-auto max-w-5xl">
        {/* Page Heading */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-purple">
            My Account
          </p>

          <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">
            My Profile
          </h1>

          <p className="mt-3 text-muted-foreground">
            Manage your personal information and account settings.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Profile Sidebar */}
          <aside className="h-fit rounded-2xl border border-border bg-card p-7 text-center shadow-sm">
            {/* Profile Image */}
            <div className="relative mx-auto h-28 w-28">
              <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-brand-purple/30 bg-gradient-to-br from-brand-purple to-brand-cyan shadow-lg">
                {displayedImage ? (
                  <img
                    src={displayedImage}
                    alt={fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-5xl font-extrabold text-white">
                    {fullName.charAt(0).toUpperCase() || (
                      <UserRound size={42} />
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={saving}
                className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-card bg-brand-purple text-white shadow-lg transition hover:bg-purple-700 disabled:opacity-50"
                title="Choose profile image"
              >
                <Camera size={17} />
              </button>
            </div>

            <h2 className="mt-5 text-xl font-bold">
              {fullName}
            </h2>

            <p className="mt-2 break-all text-sm text-muted-foreground">
              {email}
            </p>

            <span className="mt-5 inline-block rounded-full bg-brand-purple/10 px-4 py-2 text-xs font-bold capitalize text-brand-purple">
              {user.role} Account
            </span>

            <div className="mt-7 border-t border-border pt-6 text-left">
              <Link
                href="/dashboard"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition hover:bg-accent"
              >
                <UserRound size={18} />
                My Dashboard
              </Link>

              <Link
                href="/cart"
                className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition hover:bg-accent"
              >
                <ShoppingCart size={18} />
                My Cart
              </Link>

              <button
                type="button"
                onClick={() =>
                  toast.info(
                    "Password change functionality will be added next."
                  )
                }
                className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition hover:bg-accent"
              >
                <LockKeyhole size={18} />
                Change Password
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-500 transition hover:bg-red-500/10"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </aside>

          {/* Personal Information */}
          <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">
                  Personal Information
                </h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  Update your personal details and profile image.
                </p>
              </div>

              {!isEditing && (
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(true);
                    toast.info("You can now edit your profile.");
                  }}
                  className="flex items-center gap-2 rounded-xl bg-brand-purple px-5 py-2.5 text-sm font-bold text-white transition hover:bg-purple-700"
                >
                  <Pencil size={16} />
                  Edit Profile
                </button>
              )}
            </div>

            <form
              onSubmit={handleSaveProfile}
              className="mt-8 space-y-6"
            >
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-semibold"
                >
                  Full Name
                </label>

                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(event) =>
                    setFullName(event.target.value)
                  }
                  disabled={!isEditing || saving}
                  required
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 outline-none transition focus:border-brand-purple disabled:cursor-not-allowed disabled:opacity-70"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  disabled
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 opacity-70"
                />

                <p className="mt-2 text-xs text-muted-foreground">
                  Email address cannot be changed here.
                </p>
              </div>

              {/* Choose Image */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Profile Picture
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageSelect}
                  className="hidden"
                />

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={saving}
                    className="flex items-center gap-2 rounded-xl border border-brand-purple px-5 py-3 font-semibold text-brand-purple transition hover:bg-brand-purple hover:text-white disabled:opacity-50"
                  >
                    <ImagePlus size={19} />
                    Choose Image
                  </button>

                  {selectedImage && (
                    <span className="max-w-full truncate text-sm text-muted-foreground">
                      {selectedImage.name}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs text-muted-foreground">
                  JPG, PNG or WEBP. Maximum size 5 MB.
                </p>

                {displayedImage && (
                  <div className="mt-5">
                    <p className="mb-3 text-sm font-semibold">
                      Image Preview
                    </p>

                    <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-brand-purple/40">
                      <img
                        src={displayedImage}
                        alt="Profile preview"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(event) =>
                    setPhone(event.target.value)
                  }
                  disabled={!isEditing || saving}
                  placeholder="Enter your phone number"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 outline-none transition focus:border-brand-purple disabled:cursor-not-allowed disabled:opacity-70"
                />
              </div>

              {/* Location */}
              <div>
                <label
                  htmlFor="location"
                  className="mb-2 block text-sm font-semibold"
                >
                  Location
                </label>

                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(event) =>
                    setLocation(event.target.value)
                  }
                  disabled={!isEditing || saving}
                  placeholder="Enter your location"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 outline-none transition focus:border-brand-purple disabled:cursor-not-allowed disabled:opacity-70"
                />
              </div>

              {/* Save / Cancel */}
              {isEditing && (
                <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 rounded-xl bg-brand-purple px-6 py-3 font-bold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? (
                      <Loader2
                        size={18}
                        className="animate-spin"
                      />
                    ) : (
                      <Save size={18} />
                    )}

                    {saving ? "Uploading..." : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={saving}
                    className="flex items-center gap-2 rounded-xl border border-border px-6 py-3 font-semibold transition hover:bg-accent disabled:opacity-50"
                  >
                    <X size={18} />
                    Cancel
                  </button>
                </div>
              )}
            </form>

            {/* Account Information */}
            <div className="mt-10 rounded-xl border border-border bg-background p-5">
              <h3 className="font-bold">
                Account Information
              </h3>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">
                  Account Type
                </span>

                <span className="text-sm font-semibold capitalize">
                  {user.role}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">
                  Account Status
                </span>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                  Active
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}