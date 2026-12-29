"use client";

import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";
import useAuth from "@/hooks/useAuth";
import GoogleLoginButton from "@/components/auth/GoogleLoginButton";

type RegisterRole = "buyer" | "seller";

export default function RegisterForm() {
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

    if (loading) return;

    if (!agreeTerms) {
      toast.error("Please accept the Terms & Conditions.");
      return;
    }

    const formData = new FormData(event.currentTarget);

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

  const handleRoleChange = (role: RegisterRole) => {
    setSelectedRole(role);
    toast.info(`Account type selected: ${role}.`);
  };

  const handlePasswordToggle = () => {
    setShowPassword((previous) => !previous);
    toast.info(
      showPassword ? "Password hidden." : "Password visible."
    );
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
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const checked = event.target.checked;
    setAgreeTerms(checked);

    toast.info(
      checked
        ? "Terms and conditions accepted."
        : "Terms and conditions acceptance removed."
    );
  };

  return (
    <>
      {/* Account Type Selection */}
      <div className="mb-7">
        <p className="mb-3 text-sm font-semibold">
          Choose Your Account Type
        </p>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleRoleChange("buyer")}
            aria-pressed={selectedRole === "buyer"}
            className={`rounded-xl border-2 p-4 text-left transition ${
              selectedRole === "buyer"
                ? "border-brand-purple bg-brand-purple/10"
                : "border-border hover:border-brand-purple/50"
            }`}
          >
            <span className="block font-bold">Buyer</span>
            <span className="mt-1 block text-xs text-muted-foreground">
              Purchase digital products
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleChange("seller")}
            aria-pressed={selectedRole === "seller"}
            className={`rounded-xl border-2 p-4 text-left transition ${
              selectedRole === "seller"
                ? "border-brand-purple bg-brand-purple/10"
                : "border-border hover:border-brand-purple/50"
            }`}
          >
            <span className="block font-bold">Seller</span>
            <span className="mt-1 block text-xs text-muted-foreground">
              Sell your digital products
            </span>
          </button>
        </div>
      </div>

      {/* Google Registration */}
      <div className="mb-7">
        <GoogleLoginButton role={selectedRole} />
      </div>

      <div className="mb-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs font-medium text-muted-foreground">
          OR REGISTER WITH EMAIL
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        <div>
          <label
            htmlFor="register-name"
            className="mb-2 block text-sm font-semibold"
          >
            Full Name
          </label>

          <input
            id="register-name"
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
            htmlFor="register-email"
            className="mb-2 block text-sm font-semibold"
          >
            Email Address
          </label>

          <input
            id="register-email"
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
            htmlFor="register-password"
            className="mb-2 block text-sm font-semibold"
          >
            Password
          </label>

          <div className="relative">
            <input
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              required
              minLength={8}
              autoComplete="new-password"
              className="w-full rounded-xl border border-border bg-background px-4 py-3.5 pr-12 outline-none transition focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20"
            />

            <button
              type="button"
              onClick={handlePasswordToggle}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-brand-purple"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <p className="mt-2 text-xs text-muted-foreground">
            Password must contain at least 8 characters.
          </p>
        </div>

        <div>
          <label
            htmlFor="register-confirm-password"
            className="mb-2 block text-sm font-semibold"
          >
            Confirm Password
          </label>

          <div className="relative">
            <input
              id="register-confirm-password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your password"
              required
              minLength={8}
              autoComplete="new-password"
              className="w-full rounded-xl border border-border bg-background px-4 py-3.5 pr-12 outline-none transition focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20"
            />

            <button
              type="button"
              onClick={handleConfirmPasswordToggle}
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-brand-purple"
            >
              {showConfirmPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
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
              onClick={() => toast.info("Opening Terms & Conditions...")}
              className="font-semibold text-brand-purple hover:underline"
            >
              Terms & Conditions
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy-policy"
              onClick={() => toast.info("Opening Privacy Policy...")}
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
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-purple px-5 py-4 font-bold text-white shadow-lg shadow-brand-purple/20 transition hover:-translate-y-0.5 hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 size={19} className="animate-spin" />
              Creating Account...
            </>
          ) : (
            "Create Account →"
          )}
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          onClick={() => toast.info("Redirecting to login...")}
          className="font-bold text-brand-purple hover:underline"
        >
          Login
        </Link>
      </p>
    </>
  );
}