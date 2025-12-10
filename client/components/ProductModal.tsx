"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/lib/api";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/contexts/CartContext";

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, isInCart } = useCart();

  if (!product) return null;

  const isInStock = product.availability === "In Stock";
  const alreadyInCart = isInCart(product._id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setQuantity(1);
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= 99) {
      setQuantity(newQuantity);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog open={isOpen} onOpenChange={onClose}>
          <DialogContent className="max-w-[calc(100%-2rem)] sm:max-w-4xl max-h-[90vh] overflow-y-auto p-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-full min-h-[400px] bg-gray-100 dark:bg-gray-800">
                  <Image
                    src={
                      product.image ||
                      "https://via.placeholder.com/800x800?text=No+Image"
                    }
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    unoptimized
                  />
                </div>

                <div className="p-8 flex flex-col">
                  <DialogHeader>
                    <div className="flex items-center justify-between mb-4">
                      <DialogTitle className="text-3xl font-bold">
                        {product.name}
                      </DialogTitle>
                      <Badge
                        variant={isInStock ? "default" : "secondary"}
                        className={
                          isInStock
                            ? "bg-[#39B54A] text-white"
                            : "bg-gray-500 text-white"
                        }
                      >
                        {product.availability}
                      </Badge>
                    </div>
                    <DialogDescription className="text-lg text-gray-600 dark:text-gray-400">
                      {product.description}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="mt-6 mb-8">
                    <p className="text-4xl font-bold text-[#39B54A]">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="mt-auto space-y-4">
                    {isInStock && (
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Quantity:
                        </span>
                        <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleQuantityChange(quantity - 1)}
                            className="h-9 w-9 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700"
                            disabled={quantity <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-12 text-center font-semibold">
                            {quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleQuantityChange(quantity + 1)}
                            className="h-9 w-9 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700"
                            disabled={quantity >= 99}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        className="w-full bg-[#39B54A] hover:bg-[#2d8f3a] text-white h-12 text-lg cursor-pointer"
                        disabled={!isInStock}
                        onClick={handleAddToCart}
                      >
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        {isInStock
                          ? alreadyInCart
                            ? "Add More to Cart"
                            : "Add to Cart"
                          : "Out of Stock"}
                      </Button>
                    </motion.div>
                    <Button
                      variant="outline"
                      className="w-full h-12 cursor-pointer"
                      onClick={onClose}
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </DialogContent>
        </Dialog>
      )}
    </AnimatePresence>
  );
};
