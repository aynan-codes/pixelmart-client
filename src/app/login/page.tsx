"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import useAuth from "@/hooks/useAuth";
import GoogleLoginButton from "@/components/auth/GoogleLoginButton";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const getRedirectPath = () => {
    const params = new URLSearchParams(window.location.search);

    const requestedPath =
      params.get("redirect") ||
      params.get("callbackUrl") ||
      params.get("next");

    if (
      requestedPath &&
      requestedPath.startsWith("/") &&
      !requestedPath.startsWith("//") &&
      !requestedPath.startsWith("/login") &&
      !requestedPath.startsWith("/unauthorized")
    ) {
      return requestedPath;
    }

    return "/";
  };

  const handleLogin = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    if (!email || !password) {
      toast.error("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      await login(email, password);

      toast.success("Login successful!");

      const redirectPath = getRedirectPath();

      router.replace(redirectPath);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Login failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    toast.info("Password recovery will be available soon.");
  };

  const handlePasswordToggle = () => {
    setShowPassword((previous) => !previous);
    toast.info(showPassword ? "Password hidden." : "Password visible.");
  };

  const handleRememberMe = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRememberMe(event.target.checked);

    toast.info(
      event.target.checked
        ? "Remember me enabled."
        : "Remember me disabled."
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
              Welcome Back to Your Digital Marketplace
            </h1>

            <p className="mt-6 leading-8 text-white/80">
              Discover amazing digital products, connect with creators, and
              manage your purchases — all in one place.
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
              Welcome Back
            </p>

            <h2 className="mt-2 text-3xl font-extrabold">
              Login to Your Account
            </h2>

            <p className="mt-3 text-sm text-muted-foreground">
              Enter your details to access your PixelMart account.
            </p>
          </div>

          <div className="mt-8">
            <GoogleLoginButton />
          </div>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-medium text-muted-foreground">
              OR CONTINUE WITH EMAIL
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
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
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold"
                >
                  Password
                </label>

                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-sm font-semibold text-brand-purple hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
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
            </div>

            <label className="flex cursor-pointer items-center gap-3 text-sm text-muted-foreground">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={handleRememberMe}
                className="h-4 w-4 accent-[#6D28D9]"
              />
              Remember me
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-brand-purple px-5 py-4 font-bold text-white shadow-lg shadow-brand-purple/20 transition hover:-translate-y-0.5 hover:bg-purple-700 disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login →"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-bold text-brand-purple hover:underline"
            >
              Create Account
            </Link>
          </p>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            By continuing, you agree to our{" "}
            <Link href="/terms" className="underline hover:text-brand-purple">
              Terms & Conditions
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy-policy"
              className="underline hover:text-brand-purple"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}