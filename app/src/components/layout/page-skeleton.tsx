import type { FC } from "react";
import { Skeleton } from "@/components/ui/skeleton";

/** Shown while a page's code downloads. */
export const PageSkeleton: FC = () => (
  <div className="page-container grid gap-5 py-6" aria-busy="true">
    <Skeleton className="h-7 w-64" />
    <Skeleton className="aspect-[480/300] max-h-[50vh] w-full" />
    <Skeleton className="h-5 w-3/4" />
  </div>
);
