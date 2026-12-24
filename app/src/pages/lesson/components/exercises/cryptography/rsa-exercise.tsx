import { useState, type FC } from "react";
import { RsaPrimeOptions } from "@/config/constants/dropdowns/cryptography/rsa-prime.options";
import { gcd, powmod } from "@/features/courses/utils/cryptography-maths.utils";
import { ExerciseColumns } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseValue } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { ExerciseSelect } from "@/pages/lesson/components/exercises/shared/exercise-select";
import { ExerciseSlider } from "@/pages/lesson/components/exercises/shared/exercise-slider";

function makeKeys(p: number, q: number) {
  const helper = (p - 1) * (q - 1);
  let publicExponent = 3;
  while (gcd(publicExponent, helper) > 1) publicExponent += 2;
  let privateExponent = 1;
  while ((privateExponent * publicExponent) % helper !== 1) privateExponent++;
  return { modulus: p * q, publicExponent, privateExponent };
}

/** How many divisors Eve tries before she finds the smaller prime. */
function divisionsToSplit(modulus: number): number {
  let divisor = 2;
  while (modulus % divisor) divisor++;
  return divisor - 1;
}

export const RsaExercise: FC = () => {
  const [p, setP] = useState("53");
  const [q, setQ] = useState("61");
  const [message, setMessage] = useState(42);
  const same = p === q;
  const {
    modulus: n,
    publicExponent: e,
    privateExponent: d,
  } = same ? { modulus: 0, publicExponent: 0, privateExponent: 0 } : makeKeys(Number(p), Number(q));
  const locked = same ? 0 : powmod(message, e, n);
  const dash = "–";

  return (
    <>
      <ExerciseColumns>
        <ExerciseSelect label="First prime" value={p} options={RsaPrimeOptions} onChange={setP} />
        <ExerciseSelect label="Second prime" value={q} options={RsaPrimeOptions} onChange={setQ} />
      </ExerciseColumns>
      <ExerciseSlider label="Message (a number)" min={2} max={99} value={message} onChange={setMessage} />
      <ExerciseColumns>
        <ExerciseValue label="Public key (share it)">{same ? dash : `n=${n} e=${e}`}</ExerciseValue>
        <ExerciseValue label="Private key (hide it)">{same ? dash : `d=${d}`}</ExerciseValue>
        <ExerciseValue label="Locked">{same ? dash : `${message}^${e} % ${n} = ${locked}`}</ExerciseValue>
        <ExerciseValue label="Unlocked">{same ? dash : `${locked}^${d} % ${n} = ${powmod(locked, d, n)}`}</ExerciseValue>
      </ExerciseColumns>
      <p>{same ? "Choose two different primes." : `Eve splits ${n} after ${divisionsToSplit(n)} divisions. A real n has 617 digits.`}</p>
    </>
  );
};
