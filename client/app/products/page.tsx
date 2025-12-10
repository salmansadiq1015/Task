"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { productsAPI, Product } from "@/lib/api";
import { ProductCard } from "@/components/ProductCard";
import { ProductCardSkeleton } from "@/components/ProductCardSkeleton";
import { ProductModal } from "@/components/ProductModal";
import { AddProductForm } from "@/components/AddProductForm";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";

export default function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const {
    data: productsData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["products"],
    queryFn: () => productsAPI.getAll(),
    enabled: !!user && !loading, // Only fetch when user is authenticated
  });

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  // Listen for Add Product button click from Header
  useEffect(() => {
    const handleOpenAddProduct = () => {
      setIsAddFormOpen(true);
    };

    window.addEventListener("openAddProductForm", handleOpenAddProduct);
    return () => {
      window.removeEventListener("openAddProductForm", handleOpenAddProduct);
    };
  }, []);

  // Show loading or redirect if not authenticated
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-[#39B54A] border-t-transparent rounded-full"
        />
      </div>
    );
  }

  // Don't render if user is not authenticated (will redirect)
  if (!user) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    const axiosError = error as AxiosError<{ message?: string }> & {
      userMessage?: string;
    };
    const errorMessage =
      axiosError.userMessage ||
      axiosError.response?.data?.message ||
      "Error loading products. Please try again.";
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md p-6">
          <p className="text-red-500 mb-4 font-semibold">{errorMessage}</p>
          <Button onClick={() => refetch()} className="cursor-pointer">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const products = productsData?.data || [];

  return (
    <>
      {products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No products available</p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {products.map((product, index) => (
            <ProductCard
              key={product._id}
              product={product}
              onViewDetails={handleViewDetails}
              index={index}
            />
          ))}
        </motion.div>
      )}

      {/* Modals */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      <AddProductForm
        isOpen={isAddFormOpen}
        onClose={() => setIsAddFormOpen(false)}
        onSuccess={() => refetch()}
      />
    </>
  );
}
