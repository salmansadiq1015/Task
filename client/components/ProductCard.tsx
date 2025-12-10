"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/lib/api";
import { Eye, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  index: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewDetails,
  index,
}) => {
  const { addToCart, isInCart } = useCart();
  const isInStock = product.availability === "In Stock";
  const alreadyInCart = isInCart(product._id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInStock) {
      addToCart(product, 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="h-full"
    >
      <Card className="h-full flex flex-col py-0 overflow-hidden border-2 hover:border-[#39B54A]/50 transition-all duration-300 shadow-lg hover:shadow-xl">
        <CardHeader className="p-0 relative h-64 bg-gray-100 dark:bg-gray-800">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-full"
          >
            <Image
              src={
                product.image ||
                "https://via.placeholder.com/400x400?text=No+Image"
              }
              alt={product.name}
              fill
              className="object-cover min-h-64"
              // sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              unoptimized
            />
            <div className="absolute top-2 right-2">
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
          </motion.div>
        </CardHeader>
        <CardContent className="flex-1 px-6 py-0 flex flex-col">
          <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 flex-1">
            {product.description}
          </p>
          <div className="mt-auto">
            <p className="text-2xl font-bold text-[#39B54A] mb-4">
              ${product.price.toFixed(2)}
            </p>
          </div>
        </CardContent>
        <CardFooter className="p-6 pt-0 gap-2">
          {isInStock && (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleQuickAdd}
                variant="outline"
                className="flex-1 cursor-pointer border-[#39B54A] text-[#39B54A] hover:bg-[#39B54A] hover:text-white"
                disabled={!isInStock}
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                {alreadyInCart ? "Add More" : "Quick Add"}
              </Button>
            </motion.div>
          )}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={isInStock ? "flex-1" : "w-full"}
          >
            <Button
              onClick={() => onViewDetails(product)}
              className="w-full bg-[#39B54A] hover:bg-[#2d8f3a] text-white cursor-pointer"
            >
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </Button>
          </motion.div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
