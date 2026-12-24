import { useId, type FC } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ExerciseSelectProps {
  label: string;
  value: string;
  options: { id: string; label: string }[];
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const ExerciseSelect: FC<ExerciseSelectProps> = ({ label, value, options, onChange, disabled }) => {
  const id = useId();
  return (
    <div className="grid gap-1.5 font-semibold">
      <span id={id}>{label}</span>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger aria-labelledby={id} className="min-h-[46px] border-2 border-foreground bg-field text-[17px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.id} value={option.id}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
