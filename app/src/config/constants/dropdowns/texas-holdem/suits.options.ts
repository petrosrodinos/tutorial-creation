export const SuitsOptionIds = {
  DIFFERENT: "different",
  SAME: "same",
} as const;
export type SuitsOptionId = (typeof SuitsOptionIds)[keyof typeof SuitsOptionIds];

export const SuitsOptions: { id: SuitsOptionId; label: string }[] = [
  { id: SuitsOptionIds.DIFFERENT, label: "different suits" },
  { id: SuitsOptionIds.SAME, label: "same suit" },
];
