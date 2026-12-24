import { useState, type FC } from "react";
import { toBits } from "@/features/courses/utils/cryptography-maths.utils";
import { cn } from "@/lib/utils";
import { ExerciseResult } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { ExerciseTextField } from "@/pages/lesson/components/exercises/shared/exercise-text-field";

const DEFAULT_LETTER = 72; // H, used while the box is empty
const BIT_CELL =
  "grid min-h-[46px] place-items-center rounded-[5px] border-2 border-foreground bg-field p-0 font-mono text-[21px] font-bold text-foreground";
const HOT = "border-alert bg-alert text-white";

interface BitRowProps {
  label: string;
  byte: number;
  isHot?: (index: number) => boolean;
}

const BitRow: FC<BitRowProps> = ({ label, byte, isHot = () => false }) => (
  <div>
    <p>{label}</p>
    <div className="grid grid-cols-[repeat(8,minmax(0,56px))] gap-1.5" aria-label={`${label}: ${toBits(byte)}`} role="img">
      {[...toBits(byte)].map((bit, index) => (
        <span key={index} className={cn(BIT_CELL, isHot(index) && HOT)}>
          {bit}
        </span>
      ))}
    </div>
  </div>
);

export const XorExercise: FC = () => {
  const [letter, setLetter] = useState("H");
  const [keyBits, setKeyBits] = useState([0, 1, 1, 0, 1, 0, 1, 1]);
  const message = letter.charCodeAt(0) & 255 || DEFAULT_LETTER;
  const key = parseInt(keyBits.join(""), 2);
  const encrypted = message ^ key;
  const flip = (index: number) => setKeyBits((bits) => bits.map((bit, i) => (i === index ? bit ^ 1 : bit)));

  return (
    <>
      <ExerciseTextField label="Letter" value={letter} onChange={setLetter} maxLength={1} className="max-w-40" />
      <BitRow label="Message" byte={message} />
      <div>
        <p>Key (tap to change)</p>
        <div className="grid grid-cols-[repeat(8,minmax(0,56px))] gap-1.5">
          {keyBits.map((bit, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Key bit ${index + 1}: ${bit}`}
              onClick={() => flip(index)}
              className={cn(BIT_CELL, "cursor-pointer", bit && HOT)}
            >
              {bit}
            </button>
          ))}
        </div>
      </div>
      <BitRow label="Encrypted" byte={encrypted} isHot={(index) => Boolean(keyBits[index])} />
      <ExerciseResult>
        {message} ^ {key} = {encrypted}, {encrypted} ^ {key} = {message} ({String.fromCharCode(message)})
      </ExerciseResult>
    </>
  );
};
