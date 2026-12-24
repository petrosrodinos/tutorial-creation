import type { FC } from "react";
import { Progress } from "@/components/ui/progress";

export interface MeterRow {
  name: string;
  /** 0 to 1 */
  share: number;
  decimals?: number;
}

interface ExerciseMetersProps {
  rows: MeterRow[];
}

/** Labelled bars with a percentage. */
export const ExerciseMeters: FC<ExerciseMetersProps> = ({ rows }) => (
  <div className="grid grid-cols-[max-content_1fr_max-content] items-center gap-x-3 gap-y-2.5 font-semibold">
    {rows.map(({ name, share, decimals = 0 }) => (
      <div key={name} className="contents">
        <span>{name}</span>
        <Progress
          value={share * 100}
          aria-label={name}
          className="h-[26px] rounded-[3px] bg-track"
          indicatorClassName="bg-chart rounded-[3px]"
        />
        <span>{(share * 100).toFixed(decimals)}%</span>
      </div>
    ))}
  </div>
);
