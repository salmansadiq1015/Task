"use client";

import { Skeleton } from "@/components/ui/skeleton";

export const ProductModalSkeleton = () => {
  return (
    <div className="grid md:grid-cols-2 gap-0">
      <div className="relative h-64 md:h-full min-h-[400px] bg-gray-100 dark:bg-gray-800">
        <Skeleton className="w-full h-full" />
      </div>
      <div className="p-8 flex flex-col space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-6 w-24" />
        </div>
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-12 w-32" />
        <div className="mt-auto space-y-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    </div>
  );
};

