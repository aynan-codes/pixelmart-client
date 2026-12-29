"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import useAuth from "@/hooks/useAuth";
import GoogleLoginButton from "@/components/auth/GoogleLoginButton";

type RegisterRole = "buyer" | "seller";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [selectedRole, setSelectedRole] =
    useState<RegisterRole>("buyer");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!agreeTerms) {
      toast.error("Please accept the Terms & Conditions.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    const confirmPassword = String(
      formData.get("confirmPassword") || ""
    );

    if (name.length < 2) {
      toast.error("Name must contain at least 2 characters.");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      await register(name, email, password, selectedRole);

      toast.success("Account created successfully!");

      router.push(`/dashboard/${selectedRole}`);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordToggle = () => {
    setShowPassword((previous) => !previous);
    toast.info(showPassword ? "Password hidden." : "Password visible.");
  };

  const handleConfirmPasswordToggle = () => {
    setShowConfirmPassword((previous) => !previous);
    toast.info(
      showConfirmPassword
        ? "Confirm password hidden."
        : "Confirm password visible."
    );
  };

  const handleTermsChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setAgreeTerms(event.target.checked);

    toast.info(
      event.target.checked
        ? "Terms & Conditions accepted."
        : "Terms & Conditions acceptance removed."
    );
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl lg:grid-cols-2">
        <div className="hidden flex-col justify-between bg-gradient-to-br from-[#6D28D9] via-purple-700 to-[#06B6D4] p-12 text-white lg:flex">
          <div>
            <Link href="/" className="text-3xl font-extrabold">
              Pixel<span className="text-cyan-300">Mart</span>
            </Link>

            <h1 className="mt-24 text-4xl font-extrabold leading-tight">
              Join the PixelMart Community
            </h1>

            <p className="mt-6 leading-8 text-white/80">
              Create your account and explore thousands of digital products.
              Start your journey as a buyer or become a successful digital
              creator.
            </p>
          </div>

          <p className="text-sm text-white/70">
            © 2026 PixelMart. All rights reserved.
          </p>
        </div>

        <div className="p-6 sm:p-10 lg:p-12">
          <div className="mb-8 lg:hidden">
            <Link href="/" className="text-2xl font-extrabold">
              Pixel<span className="text-brand-cyan">Mart</span>
            </Link>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-purple">
              Get Started
            </p>

            <h2 className="mt-2 text-3xl font-extrabold">
              Create Your Account
            </h2>

            <p className="mt-3 text-sm text-muted-foreground">
              Join PixelMart and discover amazing digital products.
            </p>
          </div>

          {/* Account Type Selection */}
          <div className="mt-7">
            <p className="mb-3 text-sm font-semibold">
              Choose Your Account Type
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedRole("buyer")}
                aria-pressed={selectedRole === "buyer"}
                className={`rounded-xl border-2 p-4 text-left transition ${
                  selectedRole === "buyer"
                    ? "border-brand-purple bg-brand-purple/10"
                    : "border-border hover:border-brand-purple/50"
                }`}
              >
                <span className="block text-base font-bold">
                  Buyer
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  Purchase digital products
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole("seller")}
                aria-pressed={selectedRole === "seller"}
                className={`rounded-xl border-2 p-4 text-left transition ${
                  selectedRole === "seller"
                    ? "border-brand-purple bg-brand-purple/10"
                    : "border-border hover:border-brand-purple/50"
                }`}
              >
                <span className="block text-base font-bold">
                  Seller
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  Sell your digital products
                </span>
              </button>
            </div>
          </div>

          <div className="mt-7">
            <GoogleLoginButton role={selectedRole} />
          </div>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-medium text-muted-foreground">
              OR REGISTER WITH EMAIL
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold"
              >
                Full Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                required
                minLength={2}
                autoComplete="name"
                className="w-full rounded-xl border border-border bg-background px-4 py-3.5 outline-none transition focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold"
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-border bg-background px-4 py-3.5 outline-none transition focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 pr-20 outline-none transition focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20"
                />

                <button
                  type="button"
                  onClick={handlePasswordToggle}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted-foreground hover:text-brand-purple"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <p className="mt-2 text-xs text-muted-foreground">
                Password must contain at least 8 characters.
              </p>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold"
              >
                Confirm Password
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 pr-20 outline-none transition focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20"
                />

                <button
                  type="button"
                  onClick={handleConfirmPasswordToggle}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted-foreground hover:text-brand-purple"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-3 text-sm text-muted-foreground">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={handleTermsChange}
                className="mt-1 h-4 w-4 accent-[#6D28D9]"
              />

              <span>
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="font-semibold text-brand-purple hover:underline"
                >
                  Terms & Conditions
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-brand-purple hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-brand-purple px-5 py-4 font-bold text-white shadow-lg shadow-brand-purple/20 transition hover:-translate-y-0.5 hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account →"}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-brand-purple hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}