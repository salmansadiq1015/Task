"use client";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const ProductCardSkeleton = () => {
  return (
    <Card className="h-full flex flex-col overflow-hidden border-2 shadow-lg">
      <CardHeader className="p-0 relative h-64 bg-gray-100 dark:bg-gray-800">
        <Skeleton className="w-full h-full" />
      </CardHeader>
      <CardContent className="flex-1 p-6 flex flex-col">
        <Skeleton className="h-6 w-3/4 mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3 mb-4" />
        <div className="mt-auto">
          <Skeleton className="h-8 w-24" />
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0 gap-2">
        <Skeleton className="h-10 w-full" />
      </CardFooter>
    </Card>
  );
};

