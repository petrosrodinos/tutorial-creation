import { useId, type FC } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface ExerciseTextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  className?: string;
}

export const ExerciseTextField: FC<ExerciseTextFieldProps> = ({ label, value, onChange, maxLength, className }) => {
  const id = useId();
  return (
    <div className={cn("grid gap-1.5 font-semibold", className)}>
      <label htmlFor={id}>{label}</label>
      <Input
        id={id}
        value={value}
        maxLength={maxLength}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-[46px] border-2 border-foreground bg-field px-3 text-lg md:text-lg"
      />
    </div>
  );
};
