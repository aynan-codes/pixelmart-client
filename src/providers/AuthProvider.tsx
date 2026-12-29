"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { useRouter } from "next/navigation";
import { GoogleOAuthProvider } from "@react-oauth/google";

import api from "@/lib/api";
import authClient from "@/lib/auth-client";

export type RegisterRole = "buyer" | "seller";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "seller" | "buyer";
  profileImage?: string;
}

interface AuthResponse {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (
    name: string,
    email: string,
    password: string,
    role: RegisterRole
  ) => Promise<AuthUser>;
  googleLogin: (
    idToken: string,
    role?: RegisterRole
  ) => Promise<AuthUser>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export default function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();

  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("pixelmart-user");

    if (savedUser && authClient.getAccessToken()) {
      try {
        setUser(JSON.parse(savedUser) as AuthUser);
      } catch {
        authClient.clearTokens();
        localStorage.removeItem("pixelmart-user");
      }
    } else {
      authClient.clearTokens();
      localStorage.removeItem("pixelmart-user");
    }

    setLoading(false);
  }, []);

  const saveAuth = useCallback((result: AuthResponse) => {
    authClient.setTokens(result.accessToken, result.refreshToken);
    localStorage.setItem("pixelmart-user", JSON.stringify(result.user));
    setUser(result.user);

    return result.user;
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const response = await api<ApiResponse<AuthResponse>>(
        "/auth/login",
        {
          method: "POST",
          body: JSON.stringify({ email, password }),
        }
      );

      return saveAuth(response.data);
    },
    [saveAuth]
  );

  const register = useCallback(
    async (
      name: string,
      email: string,
      password: string,
      role: RegisterRole
    ) => {
      const response = await api<ApiResponse<AuthResponse>>(
        "/auth/register",
        {
          method: "POST",
          body: JSON.stringify({
            name,
            email,
            password,
            role,
          }),
        }
      );

      return saveAuth(response.data);
    },
    [saveAuth]
  );

  const googleLogin = useCallback(
    async (idToken: string, role?: RegisterRole) => {
      const response = await api<ApiResponse<AuthResponse>>(
        "/auth/google",
        {
          method: "POST",
          body: JSON.stringify({
            idToken,
            ...(role ? { role } : {}),
          }),
        }
      );

      return saveAuth(response.data);
    },
    [saveAuth]
  );

  const logout = useCallback(() => {
    authClient.clearTokens();
    localStorage.removeItem("pixelmart-user");
    setUser(null);

    router.replace("/");
  }, [router]);

  return (
    <GoogleOAuthProvider
      clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ""}
    >
      <AuthContext.Provider
        value={{
          user,
          loading,
          isAuthenticated: Boolean(user),
          login,
          register,
          googleLogin,
          logout,
        }}
      >
        {children}
      </AuthContext.Provider>
    </GoogleOAuthProvider>
  );
}