import { useState, type FC } from "react";
import { powmod, sha256 } from "@/features/courses/utils/cryptography-maths.utils";
import { ExerciseColumns } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseResult, ExerciseValue } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { ExerciseTextField } from "@/pages/lesson/components/exercises/shared/exercise-text-field";

// A tiny RSA key pair: 3233 = 53 x 61.
const MODULUS = 3233;
const PUBLIC_EXPONENT = 17;
const PRIVATE_EXPONENT = 2753;

const fingerprint = (text: string) => parseInt(sha256(text).slice(0, 8), 16) % MODULUS;

export const SignatureExercise: FC = () => {
  const [signedText, setSignedText] = useState("Send the gold to harbour 9");
  const [receivedText, setReceivedText] = useState("Send the gold to harbour 9");
  const signature = powmod(fingerprint(signedText), PRIVATE_EXPONENT, MODULUS);
  const received = fingerprint(receivedText);
  const signed = powmod(signature, PUBLIC_EXPONENT, MODULUS);

  return (
    <>
      <ExerciseColumns>
        <ExerciseTextField label="Alice signs" value={signedText} onChange={setSignedText} />
        <ExerciseTextField label="Bob receives" value={receivedText} onChange={setReceivedText} />
      </ExerciseColumns>
      <ExerciseColumns>
        <ExerciseValue label="Signature, made with Alice's private key">{signature}</ExerciseValue>
        <ExerciseValue label="Fingerprint Bob makes, and the one inside the signature">
          {received} and {signed}
        </ExerciseValue>
      </ExerciseColumns>
      <ExerciseResult live>{received === signed ? "Valid: this is what Alice signed" : "Rejected: the message was changed"}</ExerciseResult>
    </>
  );
};
