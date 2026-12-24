export const CardsToComeIds = {
  ONE: "one",
  TWO: "two",
} as const;
export type CardsToComeId = (typeof CardsToComeIds)[keyof typeof CardsToComeIds];

export const CardsToComeOptions: { id: CardsToComeId; label: string }[] = [
  { id: CardsToComeIds.ONE, label: "one" },
  { id: CardsToComeIds.TWO, label: "two, after an all-in" },
];
