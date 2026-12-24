import { useState, type FC } from "react";
import { shuffled, type Card } from "@/features/courses/utils/poker-cards.utils";
import { HandCategories, bestFive, categoryOf, describeHand, scoreHand, type HandScore } from "@/features/courses/utils/poker-hands.utils";
import { ExerciseButton } from "@/pages/lesson/components/exercises/shared/exercise-button";
import { ExerciseColumns, ExerciseRow } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseResult } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { CardRow } from "@/pages/lesson/components/exercises/shared/playing-cards";

const Winners = { YOU: "you", BEN: "ben", SPLIT: "split" } as const;
type Winner = (typeof Winners)[keyof typeof Winners];

const RESULTS: Record<Winner, string> = { you: "you win", ben: "Ben wins", split: "split pot" };
const ANSWERS: { id: Winner; label: string }[] = [
  { id: Winners.YOU, label: "You win" },
  { id: Winners.BEN, label: "Ben wins" },
  { id: Winners.SPLIT, label: "Split pot" },
];

interface Showdown {
  you: Card[];
  ben: Card[];
  board: Card[];
  yourScore: HandScore;
  benScore: HandScore;
  winner: Winner;
}

/** Deals both hands and the board, and works out who wins. */
function dealShowdown(): Showdown {
  const deck = shuffled();
  const [you, ben, board] = [deck.slice(0, 2), deck.slice(2, 4), deck.slice(4, 9)];
  const yourScore = scoreHand([...you, ...board]);
  const benScore = scoreHand([...ben, ...board]);
  const winner = yourScore === benScore ? Winners.SPLIT : yourScore > benScore ? Winners.YOU : Winners.BEN;
  return { you, ben, board, yourScore, benScore, winner };
}

/** Skips dull deals: never two high cards, and fewer that a single pair wins. */
function dealInterestingShowdown(): Showdown {
  while (true) {
    const showdown = dealShowdown();
    const best = categoryOf(Math.max(showdown.yourScore, showdown.benScore));
    if (best > HandCategories.PAIR || (best === HandCategories.PAIR && Math.random() > 0.6)) return showdown;
  }
}

export const ShowdownExercise: FC = () => {
  const [showdown, setShowdown] = useState(dealInterestingShowdown);
  const [answer, setAnswer] = useState<Winner | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const choose = (choice: Winner) => {
    if (answer) return;
    setAnswer(choice);
    setScore((previous) => ({ correct: previous.correct + Number(choice === showdown.winner), total: previous.total + 1 }));
  };
  const deal = () => {
    setShowdown(dealInterestingShowdown());
    setAnswer(null);
  };

  const { winner } = showdown;
  const five = answer && winner !== Winners.SPLIT ? bestFive([...showdown[winner], ...showdown.board]) : undefined;
  const yours = describeHand(showdown.yourScore);
  const bens = describeHand(showdown.benScore);
  const kicker = yours === bens && winner !== Winners.SPLIT ? " The next highest cards decide." : "";

  return (
    <>
      <div>
        <p>The board</p>
        <CardRow cards={showdown.board} bright={five} />
      </div>
      <ExerciseColumns>
        <div>
          <p>You</p>
          <CardRow cards={showdown.you} bright={winner === Winners.YOU ? five : undefined} />
        </div>
        <div>
          <p>Ben</p>
          <CardRow cards={showdown.ben} bright={winner === Winners.BEN ? five : undefined} />
        </div>
      </ExerciseColumns>
      <ExerciseRow>
        {ANSWERS.map(({ id, label }) => (
          <ExerciseButton key={id} onClick={() => choose(id)}>
            {label}
          </ExerciseButton>
        ))}
        <ExerciseButton onClick={deal}>Next hand</ExerciseButton>
      </ExerciseRow>
      <ExerciseResult live>{answer ? `${answer === winner ? "Correct" : "Not quite"}: ${RESULTS[winner]}` : "Who wins?"}</ExerciseResult>
      <p>
        {answer
          ? `You: ${yours}. Ben: ${bens}.${kicker} Score: ${score.correct} of ${score.total}.`
          : score.total
            ? `Score: ${score.correct} of ${score.total}`
            : ""}
      </p>
    </>
  );
};
