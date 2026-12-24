import { useId, type FC } from "react";
import { Slider } from "@/components/ui/slider";

interface ExerciseSliderProps {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
}

/** A labelled slider that shows its current number. */
export const ExerciseSlider: FC<ExerciseSliderProps> = ({ label, min, max, value, onChange }) => {
  const id = useId();
  return (
    <div className="grid gap-1.5 font-semibold">
      <span id={id}>
        {label}: <output>{value}</output>
      </span>
      <Slider
        thumbLabel={label}
        min={min}
        max={max}
        step={1}
        value={[value]}
        onValueChange={([next]) => onChange(next)}
        className="h-11 [&_[data-slot=slider-range]]:bg-alert [&_[data-slot=slider-thumb]]:size-6 [&_[data-slot=slider-thumb]]:border-2 [&_[data-slot=slider-thumb]]:border-alert [&_[data-slot=slider-track]]:h-2 [&_[data-slot=slider-track]]:bg-track"
      />
    </div>
  );
};
