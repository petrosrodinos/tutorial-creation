import { useState, type FC } from "react";
import { HiddenBitOptions } from "@/config/constants/dropdowns/cryptography/hidden-bit.options";
import { ExerciseColumns } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseResult, ExerciseValue } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { ExerciseSelect } from "@/pages/lesson/components/exercises/shared/exercise-select";
import { ExerciseSlider } from "@/pages/lesson/components/exercises/shared/exercise-slider";

const CLOCK = 97;
const HALF_CLOCK = 48;
const PUBLIC_NUMBER = 57;
const SECRET = 23;

const encrypt = (bit: number, error: number) => (PUBLIC_NUMBER * SECRET + error + bit * HALF_CLOCK) % CLOCK;
const removeSecret = (ciphertext: number) => (((ciphertext - PUBLIC_NUMBER * SECRET) % CLOCK) + CLOCK) % CLOCK;
const nearestBit = (value: number) => (Math.min(value, CLOCK - value) > CLOCK / 4 ? 1 : 0);

export const NoiseExercise: FC = () => {
  const [bit, setBit] = useState("1");
  const [error, setError] = useState(4);
  const ciphertext = encrypt(Number(bit), error);
  const remainder = removeSecret(ciphertext);
  const read = nearestBit(remainder);

  return (
    <>
      <ExerciseColumns>
        <ExerciseSelect label="Bit to hide" value={bit} options={HiddenBitOptions} onChange={setBit} />
        <ExerciseSlider label="Error added" min={0} max={HALF_CLOCK} value={error} onChange={setError} />
      </ExerciseColumns>
      <ExerciseColumns>
        <ExerciseValue label="Eve sees (a, b)">
          ({PUBLIC_NUMBER}, {ciphertext})
        </ExerciseValue>
        <ExerciseValue label="Bob removes the secret">{remainder}</ExerciseValue>
      </ExerciseColumns>
      <ExerciseResult live>
        {read === Number(bit) ? `Bob reads ${read}: correct` : `Bob reads ${read}: wrong, too much error`}
      </ExerciseResult>
      <p>
        Bob's rule: near 0 (or 97) means 0, and near 48 means 1. A small error is harmless to him, but it hides the secret from Eve. Real
        ML-KEM works with hundreds of such numbers at once.
      </p>
    </>
  );
};
