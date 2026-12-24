import type { FC, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

/** Side by side when there is room, stacked when there is not. */
export const ExerciseColumns: FC<LayoutProps> = ({ children, className }) => (
  <div className={cn("grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] items-start gap-x-9 gap-y-[18px]", className)}>
    {children}
  </div>
);

/** A wrapping row of buttons. */
export const ExerciseRow: FC<LayoutProps> = ({ children, className }) => (
  <div className={cn("flex flex-wrap gap-x-3.5 gap-y-1.5", className)}>{children}</div>
);
