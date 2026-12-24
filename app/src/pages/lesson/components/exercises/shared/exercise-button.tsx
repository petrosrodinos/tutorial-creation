import type { FC } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** The outlined button used inside exercises. */
export const ExerciseButton: FC<ButtonProps> = ({ className, ...props }) => (
  <Button variant="line" size="touch" className={cn("disabled:opacity-40", className)} {...props} />
);
