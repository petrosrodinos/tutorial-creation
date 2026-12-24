import type { FC } from "react";
import { CaesarExercise } from "@/pages/lesson/components/exercises/cryptography/caesar-exercise";
import { ExchangeExercise } from "@/pages/lesson/components/exercises/cryptography/exchange-exercise";
import { HashExercise } from "@/pages/lesson/components/exercises/cryptography/hash-exercise";
import { NoiseExercise } from "@/pages/lesson/components/exercises/cryptography/noise-exercise";
import { RhythmExercise } from "@/pages/lesson/components/exercises/cryptography/rhythm-exercise";
import { RsaExercise } from "@/pages/lesson/components/exercises/cryptography/rsa-exercise";
import { SignatureExercise } from "@/pages/lesson/components/exercises/cryptography/signature-exercise";
import { XorExercise } from "@/pages/lesson/components/exercises/cryptography/xor-exercise";
import { BestFiveExercise } from "@/pages/lesson/components/exercises/texas-holdem/best-five-exercise";
import { BettingMovesExercise } from "@/pages/lesson/components/exercises/texas-holdem/betting-moves-exercise";
import { CallDecisionExercise } from "@/pages/lesson/components/exercises/texas-holdem/call-decision-exercise";
import { HeadsUpExercise } from "@/pages/lesson/components/exercises/texas-holdem/heads-up-exercise";
import { ShowdownExercise } from "@/pages/lesson/components/exercises/texas-holdem/showdown-exercise";
import { StartingHandExercise } from "@/pages/lesson/components/exercises/texas-holdem/starting-hand-exercise";
import { TurnOrderExercise } from "@/pages/lesson/components/exercises/texas-holdem/turn-order-exercise";

/** The hands-on part of each lesson, by lesson id. Its title and intro live with the lesson content. */
export const EXERCISES: Record<string, FC> = {
  keys: CaesarExercise,
  xor: XorExercise,
  hash: HashExercise,
  exchange: ExchangeExercise,
  rsa: RsaExercise,
  signatures: SignatureExercise,
  quantum: RhythmExercise,
  postquantum: NoiseExercise,
  "poker-goal": BestFiveExercise,
  "poker-hands": ShowdownExercise,
  "poker-round": TurnOrderExercise,
  "poker-betting": BettingMovesExercise,
  "poker-start": StartingHandExercise,
  "poker-odds": CallDecisionExercise,
  "poker-think": HeadsUpExercise,
};
