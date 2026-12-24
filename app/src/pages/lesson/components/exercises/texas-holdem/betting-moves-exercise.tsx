import { useState, type FC } from "react";
import { pickOne } from "@/features/courses/utils/poker-cards.utils";
import { ExerciseButton } from "@/pages/lesson/components/exercises/shared/exercise-button";
import { ExerciseRow } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseResult } from "@/pages/lesson/components/exercises/shared/exercise-result";

const BIG_BLIND = 10;

interface Situation {
  /** What was in the middle before Ben's bet. */
  pot: number;
  bet: number;
  chips: number;
}

type Move = (situation: Situation) => [headline: string, explanation: string];

const MOVES: { label: string; explain: Move }[] = [
  {
    label: "Fold",
    explain: ({ pot, bet }) =>
      bet
        ? ["Costs nothing more", `Your hand is over, and you cannot win the ${pot + bet} in the middle any more.`]
        : ["Allowed, but a mistake", "Checking is free and keeps you in the hand. Never fold when you can check."],
  },
  {
    label: "Check",
    explain: ({ bet }) =>
      bet
        ? ["Not possible", `Ben has bet ${bet}. You must call, raise, or fold.`]
        : ["Costs nothing", "You stay in for free. If everyone checks, the next card comes."],
  },
  {
    label: "Call",
    explain: ({ pot, bet, chips }) => {
      if (!bet) return ["Not possible", "There is no bet to match. You can check instead."];
      if (chips > bet) return [`Costs ${bet}`, `The pot becomes ${pot + 2 * bet}. You match Ben, so this round of betting is over.`];
      const returned = bet > chips ? ` Ben takes back ${bet - chips}.` : "";
      return [`Costs ${chips}: you are all-in`, `You cannot put in more than you have, so you play for ${pot + 2 * chips}.${returned}`];
    },
  },
  {
    label: "Bet or raise",
    explain: ({ pot, bet, chips }) => {
      const minimum = bet ? bet * 2 : BIG_BLIND;
      if (chips < minimum) {
        return ["Not enough for a full raise", `The minimum is ${minimum}, and you have ${chips}. You could call, fold, or go all-in.`];
      }
      return [
        `Costs at least ${minimum}`,
        bet
          ? `The smallest raise is to ${minimum}: Ben's ${bet}, plus at least ${bet} more. Now Ben must respond.`
          : `With a big blind of ${BIG_BLIND}, that is the smallest bet. A half-pot bet would be ${pot / 2}. Now Ben must respond.`,
      ];
    },
  },
  {
    label: "All-in",
    explain: ({ pot, bet, chips }) => [
      `Costs ${chips}`,
      chips <= bet
        ? `Here that is the same as calling. You play for ${pot + 2 * chips}.`
        : `You bet everything. If Ben calls, there are no more decisions: the remaining cards are dealt, and the best hand wins. That is ${(chips / (pot + bet)).toFixed(1)} times what is in the middle, so have a good reason.`,
    ],
  },
];

const newSituation = (benBets: boolean): Situation => ({
  pot: pickOne([20, 40, 60, 90]),
  bet: benBets ? pickOne([10, 20, 30, 60]) : 0,
  chips: pickOne([40, 100, 200]),
});

export const BettingMovesExercise: FC = () => {
  const [situation, setSituation] = useState(() => newSituation(true));
  const [outcome, setOutcome] = useState<[string, string]>(["", "Choose a move."]);
  const { pot, bet, chips } = situation;

  const another = () => {
    setSituation(newSituation(!bet)); // alternate between a bet and no bet
    setOutcome(["", "Choose a move."]);
  };

  return (
    <>
      <div>
        <ExerciseResult>{bet ? `Ben bets ${bet}` : "Nobody has bet yet"}</ExerciseResult>
        <p>
          In the middle: {pot + bet}
          {bet ? ` (Ben's ${bet} included)` : ""}. Your chips: {chips}.
        </p>
      </div>
      <ExerciseRow>
        {MOVES.map(({ label, explain }) => (
          <ExerciseButton key={label} onClick={() => setOutcome(explain(situation))}>
            {label}
          </ExerciseButton>
        ))}
      </ExerciseRow>
      <div role="status">
        <ExerciseResult>{outcome[0]}</ExerciseResult>
        <p>{outcome[1]}</p>
      </div>
      <ExerciseRow>
        <ExerciseButton onClick={another}>Another situation</ExerciseButton>
      </ExerciseRow>
    </>
  );
};
