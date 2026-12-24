import { useState, type FC } from "react";
import { range } from "@/features/courses/utils/scene-drawing.utils";
import { caesar } from "@/features/courses/utils/cryptography-maths.utils";
import { cn } from "@/lib/utils";
import { ExerciseColumns } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseResult } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { ExerciseSlider } from "@/pages/lesson/components/exercises/shared/exercise-slider";
import { ExerciseTextField } from "@/pages/lesson/components/exercises/shared/exercise-text-field";

const KEYS = range(25).map((i) => i + 1);

export const CaesarExercise: FC = () => {
  const [message, setMessage] = useState("Meet me at noon");
  const [key, setKey] = useState(3);
  const ciphertext = caesar(message, key);

  return (
    <>
      <ExerciseColumns>
        <ExerciseTextField label="Your message" value={message} onChange={setMessage} maxLength={40} />
        <ExerciseSlider label="Key" min={1} max={25} value={key} onChange={setKey} />
      </ExerciseColumns>
      <div>
        <p>What Eve intercepts</p>
        <ExerciseResult>{ciphertext || "…"}</ExerciseResult>
      </div>
      <div data-testid="attempts" className="columns-[3_180px] font-mono text-base leading-[1.9] font-medium">
        {KEYS.map((guess) => (
          <div key={guess} className={cn("truncate whitespace-pre", guess === key && "bg-alert px-1.5 text-white")}>
            {String(guess).padStart(2)} {caesar(ciphertext, -guess)}
          </div>
        ))}
      </div>
    </>
  );
};
