import { useState, type FC } from "react";
import { PLAYER_NAMES, dealerButton, table, towardsPot } from "@/features/courses/content/texas-holdem/drawing";
import { pickOne } from "@/features/courses/utils/poker-cards.utils";
import { ExerciseButton } from "@/pages/lesson/components/exercises/shared/exercise-button";
import { ExerciseColumns, ExerciseRow } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseResult } from "@/pages/lesson/components/exercises/shared/exercise-result";

interface TurnQuestion {
  question: string;
  /** Counts clockwise from the button. */
  seat: number;
  hint: string;
}

const QUESTIONS: TurnQuestion[] = [
  { question: "Who pays the small blind?", seat: 1, hint: "It is the seat right after the button." },
  { question: "Who pays the big blind?", seat: 2, hint: "It is two seats after the button." },
  { question: "Who acts first before the flop?", seat: 3, hint: "It is the seat after the big blind." },
  {
    question: "Everyone is still in. Who acts first on the flop?",
    seat: 1,
    hint: "It is the first player after the button, here the small blind.",
  },
  { question: "Everyone is still in. Who acts last on the river?", seat: 0, hint: "It is the button. That is why it is the best seat." },
  { question: "Who gets the button in the next hand?", seat: 1, hint: "It moves one seat clockwise." },
];

const randomSeat = () => Math.floor(Math.random() * PLAYER_NAMES.length);

export const TurnOrderExercise: FC = () => {
  const [round, setRound] = useState(() => ({ buttonSeat: randomSeat(), question: pickOne(QUESTIONS) }));
  const [activeSeat, setActiveSeat] = useState<number>();
  const [feedback, setFeedback] = useState("");
  const { buttonSeat, question } = round;

  const ask = () => {
    setRound({ buttonSeat: randomSeat(), question: pickOne(QUESTIONS.filter((q) => q !== question)) });
    setActiveSeat(undefined);
    setFeedback("");
  };
  const answer = (choice: number) => {
    const correct = choice === (buttonSeat + question.seat) % PLAYER_NAMES.length;
    setActiveSeat(correct ? choice : undefined);
    setFeedback(correct ? `Correct. ${question.hint}` : `Not ${PLAYER_NAMES[choice]}. Hint: ${question.hint}`);
  };

  return (
    <ExerciseColumns>
      <svg
        className="poker-table max-h-[330px] w-full rounded-lg bg-stage"
        viewBox="40 0 400 250"
        role="img"
        aria-label={`Six players clockwise: ${PLAYER_NAMES.join(", ")}. ${PLAYER_NAMES[buttonSeat]} has the button.`}
        dangerouslySetInnerHTML={{ __html: table(activeSeat) + dealerButton(...towardsPot(buttonSeat, 46)) }}
      />
      <div className="grid gap-3.5">
        <ExerciseResult>{question.question}</ExerciseResult>
        <ExerciseRow>
          {PLAYER_NAMES.map((name, seat) => (
            <ExerciseButton key={name} onClick={() => answer(seat)}>
              {name}
            </ExerciseButton>
          ))}
        </ExerciseRow>
        <p role="status">{feedback}</p>
        <ExerciseRow>
          <ExerciseButton onClick={ask}>Another question</ExerciseButton>
        </ExerciseRow>
      </div>
    </ExerciseColumns>
  );
};
