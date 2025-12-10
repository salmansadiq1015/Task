"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { authAPI, User } from "@/lib/api";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import Cookies from "js-cookie";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      // Check if token exists in cookies
      if (typeof window !== "undefined") {
        const token = Cookies.get("token");
        if (!token) {
          setUser(null);
          setLoading(false);
          return;
        }
      }
      const response = await authAPI.getMe();
      if (response.success) {
        setUser(response.data);
      } else {
        // If auth fails, remove token
        if (typeof window !== "undefined") {
          Cookies.remove("token");
        }
        setUser(null);
      }
    } catch {
      // If auth fails, remove token
      if (typeof window !== "undefined") {
        Cookies.remove("token");
      }
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await authAPI.login(email, password);
      if (response.success) {
        setUser(response.data.user);
        // Store JWT token in cookies if provided
        if (response.data.token) {
          Cookies.set("token", response.data.token, {
            expires: 1,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax", // Changed from "strict" to "lax" for better compatibility
            path: "/",
          });
        }
        // Small delay to ensure cookie is set before redirect
        await new Promise((resolve) => setTimeout(resolve, 100));
        router.push("/products");
      }
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }> & {
        userMessage?: string;
      };
      const errorMessage =
        axiosError.userMessage ||
        axiosError.response?.data?.message ||
        "Login failed. Please try again.";
      throw new Error(errorMessage);
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;
      // If we get a 401, the session is already invalid, so we can still logout locally
      if (axiosError.response?.status !== 401) {
        console.error("Logout error:", error);
      }
    } finally {
      // Always clear local state and redirect, even if API call fails
      setUser(null);
      // Remove JWT token from cookies
      if (typeof window !== "undefined") {
        Cookies.remove("token", { path: "/" });
      }
      router.push("/login");
    }
  };

  const isAdmin = user?.role === "Admin";

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
