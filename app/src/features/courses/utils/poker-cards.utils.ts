// Cards are two characters, rank and suit: "As", "Td", "9c".

export type Card = string;

export const SuitTypes = {
  SPADES: "s",
  HEARTS: "h",
  DIAMONDS: "d",
  CLUBS: "c",
} as const;
export type SuitType = (typeof SuitTypes)[keyof typeof SuitTypes];

export const RANKS = "23456789TJQKA";
export const SUIT_NAMES: Record<SuitType, string> = { s: "spades", h: "hearts", d: "diamonds", c: "clubs" };
const SUITS = Object.values(SuitTypes);
export const DECK: Card[] = [...RANKS].flatMap((rank) => SUITS.map((suit) => rank + suit));

/** Indexed by rank value, 2 to 14. */
export const RANK_WORDS: (string | undefined)[] = [
  ...[undefined, undefined, "two", "three", "four", "five", "six", "seven", "eight", "nine"],
  ...["ten", "jack", "queen", "king", "ace"],
];

/** 2 to 14, with the ace high. */
export const rankOf = (card: Card): number => RANKS.indexOf(card[0]) + 2;
export const suitOf = (card: Card): SuitType => card[1] as SuitType;
export const cardName = (card: Card): string => `${RANK_WORDS[rankOf(card)]} of ${SUIT_NAMES[suitOf(card)]}`;

/** A shuffled deck without the given cards. */
export function shuffled(without: Card[] = []): Card[] {
  const deck = DECK.filter((card) => !without.includes(card));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export const pickOne = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];

/** 0.654 -> "65%", and one decimal below ten percent. */
export const percent = (share: number): string => `${(share * 100).toFixed(share < 0.1 ? 1 : 0)}%`;
