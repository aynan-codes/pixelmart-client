"use client";

import { useState } from "react";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import useAuth from "@/hooks/useAuth";

type RegisterRole = "buyer" | "seller";

interface GoogleLoginButtonProps {
  role?: RegisterRole;
}

export default function GoogleLoginButton({
  role,
}: GoogleLoginButtonProps) {
  const router = useRouter();
  const { googleLogin } = useAuth();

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

  const handleSuccess = async (
    credentialResponse: CredentialResponse
  ) => {
    if (loading) return;

    const idToken = credentialResponse.credential;

    if (!idToken) {
      toast.error("Google authentication failed. Please try again.");
      return;
    }

    try {
      setLoading(true);

      await googleLogin(idToken, role);

      toast.success("Google authentication successful!");

      const redirectPath = getRedirectPath();

      router.replace(redirectPath);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Google authentication failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex w-full justify-center">
      {loading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-background/70 text-sm font-semibold">
          Connecting to Google...
        </div>
      )}

      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => {
          toast.error("Google sign-in failed. Please try again.");
        }}
        theme="outline"
        size="large"
        text="continue_with"
        use_fedcm_for_button={false}
        shape="rectangular"
        width="350"
      />
    </div>
  );
}