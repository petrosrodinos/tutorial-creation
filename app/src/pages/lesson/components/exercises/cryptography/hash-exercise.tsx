import { useState, type FC } from "react";
import { hexToBits, sha256 } from "@/features/courses/utils/cryptography-maths.utils";
import { cn } from "@/lib/utils";
import { ExerciseColumns } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseResult } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { ExerciseTextField } from "@/pages/lesson/components/exercises/shared/exercise-text-field";

const fingerprint = (text: string) => [...hexToBits(sha256(text))];

interface FingerprintProps {
  bits: string[];
  flipped?: (index: number) => boolean;
}

const Fingerprint: FC<FingerprintProps> = ({ bits, flipped = () => false }) => (
  <div className="mt-3 grid grid-cols-[repeat(32,minmax(0,1fr))] gap-0.5" role="img" aria-label="256-bit fingerprint">
    {bits.map((bit, index) => (
      <i
        key={index}
        className={cn(
          "aspect-square bg-white dark:bg-border",
          bit === "1" && "bg-chart dark:bg-chart",
          flipped(index) && "bg-alert dark:bg-alert",
        )}
      />
    ))}
  </div>
);

export const HashExercise: FC = () => {
  const [first, setFirst] = useState("pay Bob 10");
  const [second, setSecond] = useState("pay Bob 11");
  const firstBits = fingerprint(first);
  const secondBits = fingerprint(second);
  const isFlipped = (index: number) => firstBits[index] !== secondBits[index];
  const flips = firstBits.filter((_, index) => isFlipped(index)).length;

  return (
    <>
      <ExerciseColumns>
        <div>
          <ExerciseTextField label="First text" value={first} onChange={setFirst} />
          <Fingerprint bits={firstBits} />
        </div>
        <div>
          <ExerciseTextField label="Second text" value={second} onChange={setSecond} />
          <Fingerprint bits={secondBits} flipped={isFlipped} />
        </div>
      </ExerciseColumns>
      <ExerciseResult live>
        {flips ? `${flips} of 256 bits flipped (${Math.round((flips / 256) * 100)}%)` : "Identical fingerprints"}
      </ExerciseResult>
    </>
  );
};
