"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Plus, LogOut, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Cart } from "@/components/Cart";
import { toast } from "react-hot-toast";
import { AxiosError } from "axios";

export function Header() {
  const { user, logout, isAdmin } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      toast.success("Logged out successfully");
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }> & {
        userMessage?: string;
      };
      const errorMessage =
        axiosError.userMessage ||
        axiosError.response?.data?.message ||
        "Failed to logout. Please try again.";
      toast.error(errorMessage);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleAddProduct = () => {
    // Dispatch custom event that the page can listen to
    window.dispatchEvent(new CustomEvent("openAddProductForm"));
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-8 w-8 text-[#39B54A]" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              E-Commerce Store
            </h1>
          </div>
          <div className="flex items-center gap-4">
            {user && (
              <div className="text-sm text-gray-600 dark:text-gray-400 hidden sm:block">
                <span className="font-semibold">{user.email}</span>
                <span className="ml-2 px-2 py-1 bg-[#39B54A]/10 text-[#39B54A] rounded-full text-xs">
                  {user.role}
                </span>
              </div>
            )}
            <Cart />
            {isAdmin && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={handleAddProduct}
                  className="bg-[#39B54A] hover:bg-[#2d8f3a] text-white cursor-pointer"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  <span className="hidden sm:inline">Add Product</span>
                </Button>
              </motion.div>
            )}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline ">
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </span>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
