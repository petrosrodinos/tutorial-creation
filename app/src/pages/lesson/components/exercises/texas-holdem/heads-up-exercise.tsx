// The screen for playing a hand against the computer. The rules are in features/courses/utils/heads-up-game.utils.ts.

import { useEffect, useReducer, useState, type FC } from "react";
import { percent } from "@/features/courses/utils/poker-cards.utils";
import { equity } from "@/features/courses/utils/poker-hands.utils";
import { HeadsUpGame, PlayerTypes, STREETS, type PlayerType } from "@/features/courses/utils/heads-up-game.utils";
import { ExerciseButton } from "@/pages/lesson/components/exercises/shared/exercise-button";
import { ExerciseColumns, ExerciseRow } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseResult } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { CardRow } from "@/pages/lesson/components/exercises/shared/playing-cards";

const COMPUTER_THINKS_MS = 900;
const { YOU, COMPUTER } = PlayerTypes;
const OWNERS: Record<PlayerType, string> = { [YOU]: "Your", [COMPUTER]: "The computer's" };

const faceDown = (count: number) => Array<null>(count).fill(null);

function hintFor(game: HeadsUpGame): string {
  const chance = equity(game.hands[YOU], game.board, 1, 3000);
  let advice: string;
  if (game.toCall(YOU)) {
    const price = game.priceToCall(YOU);
    const move = chance < price + 0.08 ? "Folding looks right." : chance > 0.65 ? "You could raise." : "Calling looks fine.";
    advice = `The price to call is ${percent(price)}. ${move}`;
  } else {
    advice = chance > 0.58 ? "A bet makes sense." : "Checking is fine.";
  }
  return `Against a random hand you win about ${percent(chance)}. ${advice} If the computer has been raising, its hand is probably better than random, so be more careful.`;
}

const startGame = () => {
  const game = new HeadsUpGame();
  game.deal();
  return game;
};

export const HeadsUpExercise: FC = () => {
  const [game] = useState(startGame);
  const [, redraw] = useReducer((count: number) => count + 1, 0);
  const [message, setMessage] = useState("");

  // The computer moves after a pause, whenever it is its turn.
  const computerToMove = !game.over && game.turn === COMPUTER;
  useEffect(() => {
    if (!computerToMove) return;
    const timer = setTimeout(() => {
      game.playComputerTurn();
      redraw();
    }, COMPUTER_THINKS_MS);
    return () => clearTimeout(timer);
  });

  const act = (move: () => void) => () => {
    setMessage("");
    move();
    redraw();
  };
  const deal = () => {
    const refilled = game.deal();
    setMessage(refilled.map((player) => `${OWNERS[player]} chips were refilled to 100.`).join(" "));
    redraw();
  };

  const onButton = (player: PlayerType) => (game.button === player ? ", on the button" : "");
  const yourTurn = !game.over && game.turn === YOU;
  const toCall = game.toCall(YOU);

  return (
    <>
      <ExerciseColumns>
        <div>
          <p>
            Computer: {game.chips[COMPUTER]} chips{onButton(COMPUTER)}
          </p>
          <CardRow cards={game.showdown ? game.hands[COMPUTER] : faceDown(2)} />
        </div>
        <div>
          <p>The board</p>
          <CardRow cards={[...game.board, ...faceDown(5 - game.board.length)]} />
        </div>
        <div>
          <p>
            You: {game.chips[YOU]} chips{onButton(YOU)}
          </p>
          <CardRow cards={game.hands[YOU]} />
        </div>
        <div>
          <ExerciseResult>
            {STREETS[game.street]}, pot {game.pot}
          </ExerciseResult>
          <p role="status">{game.log}</p>
        </div>
      </ExerciseColumns>
      <ExerciseRow>
        <ExerciseButton disabled={!yourTurn || !toCall} onClick={act(() => game.fold())}>
          Fold
        </ExerciseButton>
        <ExerciseButton disabled={!yourTurn} onClick={act(() => game.checkOrCall())}>
          {toCall ? `Call ${toCall}` : "Check"}
        </ExerciseButton>
        <ExerciseButton disabled={!yourTurn || !game.canRaise} onClick={act(() => game.raise())}>
          {game.currentBet ? `Raise to ${game.raiseTo}` : `Bet ${game.raiseTo}`}
        </ExerciseButton>
        <ExerciseButton disabled={!yourTurn} onClick={() => setMessage(hintFor(game))}>
          Hint
        </ExerciseButton>
        <ExerciseButton disabled={!game.over} onClick={deal}>
          Next hand
        </ExerciseButton>
      </ExerciseRow>
      <p role="status">{message}</p>
    </>
  );
};
