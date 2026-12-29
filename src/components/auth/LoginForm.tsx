"use client";

import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import useAuth from "@/hooks/useAuth";

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    if (!email || !password) {
      toast.error("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const user = await login(email, password);

      toast.success("Login successful!");

      if (user.role === "admin") {
        router.push("/dashboard/admin");
      } else if (user.role === "seller") {
        router.push("/dashboard/seller");
      } else {
        router.push("/dashboard/buyer");
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Login failed.",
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
    toast.info(
      showPassword ? "Password hidden." : "Password visible.",
    );
  };

  const handleRememberMe = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const checked = event.target.checked;
    setRememberMe(checked);

    toast.info(
      checked
        ? "Remember me enabled."
        : "Remember me disabled.",
    );
  };

  return (
    <form onSubmit={handleLogin} className="space-y-5">
      <div>
        <label
          htmlFor="login-email"
          className="mb-2 block text-sm font-semibold"
        >
          Email Address
        </label>

        <input
          id="login-email"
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
            htmlFor="login-password"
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
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            required
            autoComplete="current-password"
            className="w-full rounded-xl border border-border bg-background px-4 py-3.5 pr-12 outline-none transition focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20"
          />

          <button
            type="button"
            onClick={handlePasswordToggle}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-brand-purple"
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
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
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-purple px-5 py-4 font-bold text-white shadow-lg shadow-brand-purple/20 transition hover:-translate-y-0.5 hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 size={19} className="animate-spin" />
            Logging in...
          </>
        ) : (
          "Login →"
        )}
      </button>
    </form>
  );
}