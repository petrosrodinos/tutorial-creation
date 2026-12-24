import type { FC, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ExerciseResultProps {
  children: ReactNode;
  /** Set when the text changes in answer to the reader, so screen readers announce it. */
  live?: boolean;
  className?: string;
}

/** A big monospace answer. */
export const ExerciseResult: FC<ExerciseResultProps> = ({ children, live = false, className }) => (
  <div
    role={live ? "status" : undefined}
    className={cn("font-mono text-[clamp(24px,3.6vw,38px)] leading-[1.2] font-bold [overflow-wrap:anywhere]", className)}
  >
    {children}
  </div>
);

interface ExerciseValueProps {
  label: string;
  children: ReactNode;
}

/** A caption with a result under it. */
export const ExerciseValue: FC<ExerciseValueProps> = ({ label, children }) => (
  <div>
    <p>{label}</p>
    <ExerciseResult>{children}</ExerciseResult>
  </div>
);
