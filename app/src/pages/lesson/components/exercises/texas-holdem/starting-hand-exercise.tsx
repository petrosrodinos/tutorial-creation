import { useMemo, useState, type FC } from "react";
import { CardRankOptions } from "@/config/constants/dropdowns/texas-holdem/card-rank.options";
import { SuitsOptionIds, SuitsOptions } from "@/config/constants/dropdowns/texas-holdem/suits.options";
import { percent } from "@/features/courses/utils/poker-cards.utils";
import { equity } from "@/features/courses/utils/poker-hands.utils";
import { ExerciseColumns } from "@/pages/lesson/components/exercises/shared/exercise-layout";
import { ExerciseMeters } from "@/pages/lesson/components/exercises/shared/exercise-meters";
import { ExerciseResult } from "@/pages/lesson/components/exercises/shared/exercise-result";
import { ExerciseSelect } from "@/pages/lesson/components/exercises/shared/exercise-select";
import { CardRow } from "@/pages/lesson/components/exercises/shared/playing-cards";

const OPPONENT_COUNTS = [1, 2, 3, 5, 8];
const ROUNDS = 3000;

export const StartingHandExercise: FC = () => {
  const [first, setFirst] = useState("A");
  const [second, setSecond] = useState("K");
  const [suits, setSuits] = useState<string>(SuitsOptionIds.DIFFERENT);
  const isPair = first === second; // a pair can never share a suit
  const suited = !isPair && suits === SuitsOptionIds.SAME;
  const hand = useMemo(() => [`${first}s`, `${second}${suited ? "s" : "h"}`], [first, second, suited]);
  const chances = useMemo(() => OPPONENT_COUNTS.map((count) => equity(hand, [], count, ROUNDS)), [hand]);

  return (
    <>
      <ExerciseColumns>
        <ExerciseSelect label="First card" value={first} options={CardRankOptions} onChange={setFirst} />
        <ExerciseSelect label="Second card" value={second} options={CardRankOptions} onChange={setSecond} />
        <ExerciseSelect label="Suits" value={suits} options={SuitsOptions} onChange={setSuits} disabled={isPair} />
      </ExerciseColumns>
      <ExerciseColumns>
        <div className="grid gap-3.5">
          <CardRow cards={hand} />
          <ExerciseResult live>Wins {percent(chances[0])} against one random hand</ExerciseResult>
        </div>
        <ExerciseMeters
          rows={OPPONENT_COUNTS.map((count, i) => ({ name: `${count} opponent${count > 1 ? "s" : ""}`, share: chances[i] }))}
        />
      </ExerciseColumns>
      <p>
        The more opponents, the less often any hand wins. Real opponents also fold their bad cards, so expect less than this. The results
        are simulated, so they wobble by one or two percent.
      </p>
    </>
  );
};
