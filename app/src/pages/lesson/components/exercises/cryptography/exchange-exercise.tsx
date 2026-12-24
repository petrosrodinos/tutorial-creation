import { useState, type FC } from "react";
import { powmod } from "@/features/courses/utils/cryptography-maths.utils";
import { ExerciseButton } from "@/pages/lesson/components/exercises/shared/exercise-button";
import { ExerciseColumns, ExerciseRow } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseResult } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { ExerciseSlider } from "@/pages/lesson/components/exercises/shared/exercise-slider";

const BASE = 5;
const CLOCK = 23;

/** Does what Eve must do: tries every secret until one fits. */
function crackSecret(publicNumber: number): number {
  let secret = 1;
  while (powmod(BASE, secret, CLOCK) !== publicNumber) secret++;
  return secret;
}

interface StepsProps {
  secret: number;
  ownPublic: number;
  otherPublic: number;
  shared: number;
}

const Steps: FC<StepsProps> = ({ secret, ownPublic, otherPublic, shared }) => (
  <ExerciseResult>
    {BASE}^{secret} % {CLOCK} = {ownPublic}
    <br />
    {otherPublic}^{secret} % {CLOCK} = {shared}
  </ExerciseResult>
);

export const ExchangeExercise: FC = () => {
  const [aliceSecret, setAliceSecret] = useState(6);
  const [bobSecret, setBobSecret] = useState(15);
  const [hunt, setHunt] = useState("");
  const alicePublic = powmod(BASE, aliceSecret, CLOCK);
  const bobPublic = powmod(BASE, bobSecret, CLOCK);
  const aliceShared = powmod(bobPublic, aliceSecret, CLOCK);
  const bobShared = powmod(alicePublic, bobSecret, CLOCK);

  const change = (set: (value: number) => void) => (value: number) => {
    set(value);
    setHunt("");
  };
  const huntAsEve = () => {
    const tries = crackSecret(alicePublic);
    setHunt(
      `Found Alice's secret, ${tries}, after ${tries} ${tries === 1 ? "try" : "tries"}. With a real 2048-bit clock, this loop would never finish.`,
    );
  };

  return (
    <>
      <ExerciseColumns>
        <div>
          <ExerciseSlider label="Alice's secret" min={1} max={21} value={aliceSecret} onChange={change(setAliceSecret)} />
          <Steps secret={aliceSecret} ownPublic={alicePublic} otherPublic={bobPublic} shared={aliceShared} />
        </div>
        <div>
          <ExerciseSlider label="Bob's secret" min={1} max={21} value={bobSecret} onChange={change(setBobSecret)} />
          <Steps secret={bobSecret} ownPublic={bobPublic} otherPublic={alicePublic} shared={bobShared} />
        </div>
      </ExerciseColumns>
      <p>
        Eve only sees {alicePublic} and {bobPublic}. Both sides end with {aliceShared}.
      </p>
      <ExerciseRow>
        <ExerciseButton onClick={huntAsEve}>Hunt as Eve</ExerciseButton>
      </ExerciseRow>
      <p role="status">{hunt}</p>
    </>
  );
};
