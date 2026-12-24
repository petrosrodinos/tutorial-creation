import { useState, type FC } from "react";
import { CardsToComeIds, CardsToComeOptions } from "@/config/constants/dropdowns/texas-holdem/cards-to-come.options";
import { ExerciseColumns } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseMeters } from "@/pages/lesson/components/exercises/shared/exercise-meters";
import { ExerciseResult } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { ExerciseSelect } from "@/pages/lesson/components/exercises/shared/exercise-select";
import { ExerciseSlider } from "@/pages/lesson/components/exercises/shared/exercise-slider";

const UNSEEN_ON_FLOP = 47;
const UNSEEN_ON_TURN = 46;

function chanceToHit(outs: number, twoCards: boolean): number {
  const missRiver = (UNSEEN_ON_TURN - outs) / UNSEEN_ON_TURN;
  const missTurn = twoCards ? (UNSEEN_ON_FLOP - outs) / UNSEEN_ON_FLOP : 1;
  return 1 - missTurn * missRiver;
}

function verdict(expectedWin: number): string {
  if (Math.abs(expectedWin) < 0.5) return "Break-even: either is fine";
  return expectedWin > 0 ? "Call" : "Fold";
}

export const CallDecisionExercise: FC = () => {
  const [outs, setOuts] = useState(9);
  const [pot, setPot] = useState(80);
  const [bet, setBet] = useState(20);
  const [toCome, setToCome] = useState<string>(CardsToComeIds.ONE);

  const twoCards = toCome === CardsToComeIds.TWO;
  const chance = chanceToHit(outs, twoCards);
  const finalPot = pot + 2 * bet;
  const price = bet / finalPot;
  const expectedWin = chance * (pot + bet) - (1 - chance) * bet;
  const factor = twoCards ? 4 : 2;
  const explanation = [
    `Shortcut: ${outs} × ${factor} = ${outs * factor}%.`,
    twoCards && outs > 9 && "(Times four guesses too high with this many outs.)",
    `Price: ${bet} ÷ ${finalPot} = ${(price * 100).toFixed(1)}%.`,
    `On average, this call ${expectedWin >= 0 ? "wins" : "loses"} ${Math.abs(expectedWin).toFixed(1)} chips.`,
    "That assumes that hitting an out wins the pot, and that there is no later betting.",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <ExerciseColumns>
        <ExerciseSlider label="Your outs" min={1} max={20} value={outs} onChange={setOuts} />
        <ExerciseSlider label="Pot before the bet" min={10} max={200} value={pot} onChange={setPot} />
        <ExerciseSlider label="Ben bets" min={5} max={200} value={bet} onChange={setBet} />
        <ExerciseSelect label="Cards to come" value={toCome} options={CardsToComeOptions} onChange={setToCome} />
      </ExerciseColumns>
      <ExerciseMeters
        rows={[
          { name: "Your chance", share: chance, decimals: 1 },
          { name: "The price", share: price, decimals: 1 },
        ]}
      />
      <ExerciseResult live>{verdict(expectedWin)}</ExerciseResult>
      <p>{explanation}</p>
    </>
  );
};
