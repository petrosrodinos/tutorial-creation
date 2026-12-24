import { useState, type FC } from "react";
import { NumberToSplitOptions } from "@/config/constants/dropdowns/cryptography/number-to-split.options";
import { gcd, powmod } from "@/features/courses/utils/cryptography-maths.utils";
import { range } from "@/features/courses/utils/scene-drawing.utils";
import { ExerciseColumns } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseResult } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { ExerciseSelect } from "@/pages/lesson/components/exercises/shared/exercise-select";
import { ExerciseSlider } from "@/pages/lesson/components/exercises/shared/exercise-slider";

const BAR_COUNT = 32;
const BAR_WIDTH = 10;
const BAR_GAP = 3;

/** The number of steps after which multiplying by `multiplier` starts to repeat. */
function findPeriod(multiplier: number, modulus: number): number {
  let period = 1;
  while (powmod(multiplier, period, modulus) !== 1) period++;
  return period;
}

interface BarsProps {
  number: number;
  multiplier: number;
  period: number;
}

/** Remainders as bars; every other repeat is red. */
const Bars: FC<BarsProps> = ({ number, multiplier, period }) => (
  <svg
    className="h-[190px] w-full"
    viewBox={`0 0 ${BAR_COUNT * (BAR_WIDTH + BAR_GAP) - BAR_GAP} 100`}
    preserveAspectRatio="none"
    role="img"
    aria-label="Remainders repeating in a rhythm"
  >
    {range(BAR_COUNT).map((i) => {
      const height = (powmod(multiplier, i + 1, number) / number) * 100;
      const accent = Math.floor(i / period) % 2 === 0;
      return (
        <rect
          key={i}
          x={i * (BAR_WIDTH + BAR_GAP)}
          y={100 - height}
          width={BAR_WIDTH}
          height={height}
          className={accent ? "fill-alert" : "fill-chart"}
        />
      );
    })}
  </svg>
);

function explain(number: number, multiplier: number) {
  const shared = gcd(multiplier, number);
  if (shared > 1) {
    return {
      result: `${multiplier} already shares the factor ${shared}`,
      explanation: "A lucky guess, so no rhythm is needed. Try another multiplier.",
    };
  }
  const period = findPeriod(multiplier, number);
  const half = powmod(multiplier, Math.floor(period / 2), number);
  if (period % 2 || half === number - 1) {
    return {
      period,
      result: `Repeats every ${period}: no luck`,
      explanation: "This multiplier does not help. Shor's method simply picks another one, so do the same.",
    };
  }
  const factor = gcd(half - 1, number);
  return {
    period,
    result: `Repeats every ${period}, so ${number} = ${factor} × ${number / factor}`,
    explanation: `Half the rhythm: ${multiplier}^${period / 2} % ${number} = ${half}. The numbers next to it, ${half - 1} and ${half + 1}, share factors with ${number}.`,
  };
}

export const RhythmExercise: FC = () => {
  const [number, setNumber] = useState("15");
  const [multiplier, setMultiplier] = useState(2);
  const { period, result, explanation } = explain(Number(number), multiplier);

  return (
    <>
      <ExerciseColumns>
        <ExerciseSelect label="Number to split" value={number} options={NumberToSplitOptions} onChange={setNumber} />
        <ExerciseSlider label="Multiplier" min={2} max={14} value={multiplier} onChange={setMultiplier} />
      </ExerciseColumns>
      {period ? <Bars number={Number(number)} multiplier={multiplier} period={period} /> : <div className="h-[190px]" />}
      <ExerciseResult live>{result}</ExerciseResult>
      <p>{explanation}</p>
    </>
  );
};
