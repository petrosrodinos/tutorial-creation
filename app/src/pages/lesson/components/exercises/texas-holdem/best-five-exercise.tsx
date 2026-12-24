import { useState, type FC } from "react";
import { cardName, shuffled, type Card } from "@/features/courses/utils/poker-cards.utils";
import { HandCategories, bestFive, categoryOf, describeHand, scoreHand } from "@/features/courses/utils/poker-hands.utils";
import { ExerciseButton } from "@/pages/lesson/components/exercises/shared/exercise-button";
import { ExerciseColumns, ExerciseRow } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseResult } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { PlayingCard } from "@/pages/lesson/components/exercises/shared/playing-cards";

function dealSeven(): Card[] {
  let cards: Card[];
  do cards = shuffled().slice(0, 7);
  while (categoryOf(scoreHand(cards)) === HandCategories.HIGH_CARD); // too dull to search for
  return cards;
}

interface CardPickerProps {
  cards: Card[];
  picked: Card[];
  onToggle: (card: Card) => void;
}

const CardPicker: FC<CardPickerProps> = ({ cards, picked, onToggle }) => (
  <div className="flex gap-1.5">
    {cards.map((card) => (
      <button
        key={card}
        type="button"
        aria-pressed={picked.includes(card)}
        aria-label={cardName(card)}
        onClick={() => onToggle(card)}
        className="flex-[0_1_62px] cursor-pointer rounded-[7px] transition-transform duration-150 focus-visible:shadow-[0_0_0_7px_var(--color-foreground)] aria-pressed:-translate-y-2 aria-pressed:outline-4 aria-pressed:outline-offset-1 aria-pressed:outline-alert"
      >
        <PlayingCard card={card} className="w-full" />
      </button>
    ))}
  </div>
);

export const BestFiveExercise: FC = () => {
  const [cards, setCards] = useState(dealSeven);
  const [picked, setPicked] = useState<Card[]>([]);
  const [result, setResult] = useState("Pick five cards");

  const toggle = (card: Card) => {
    if (picked.includes(card)) {
      const next = picked.filter((c) => c !== card);
      setPicked(next);
      setResult(`${next.length} of 5 picked`);
    } else if (picked.length < 5) {
      const next = [...picked, card];
      setPicked(next);
      setResult(next.length === 5 ? "Ready to check" : `${next.length} of 5 picked`);
    } else {
      setResult("That is already five. Tap one to remove it.");
    }
  };

  const check = () => {
    if (picked.length < 5) return setResult(`Pick ${5 - picked.length} more`);
    const mine = scoreHand(picked);
    const best = scoreHand(cards);
    setResult(mine === best ? `Correct: ${describeHand(best)}` : `You have: ${describeHand(mine)}. There is something better.`);
  };

  const reveal = () => {
    setPicked(bestFive(cards));
    setResult(describeHand(scoreHand(cards)));
  };

  const deal = () => {
    setCards(dealSeven());
    setPicked([]);
    setResult("Pick five cards");
  };

  return (
    <>
      <ExerciseColumns>
        <div>
          <p>Yours</p>
          <CardPicker cards={cards.slice(0, 2)} picked={picked} onToggle={toggle} />
        </div>
        <div>
          <p>The board</p>
          <CardPicker cards={cards.slice(2)} picked={picked} onToggle={toggle} />
        </div>
      </ExerciseColumns>
      <ExerciseRow>
        <ExerciseButton onClick={check}>Check my five</ExerciseButton>
        <ExerciseButton onClick={reveal}>Show me</ExerciseButton>
        <ExerciseButton onClick={deal}>New cards</ExerciseButton>
      </ExerciseRow>
      <ExerciseResult live>{result}</ExerciseResult>
    </>
  );
};
