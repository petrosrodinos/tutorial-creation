// Cards are two characters, rank and suit: 'As', 'Td', '9c'.

export const RANKS = '23456789TJQKA';
export const SUIT_NAMES = { s: 'spades', h: 'hearts', d: 'diamonds', c: 'clubs' };
export const DECK = [...RANKS].flatMap((rank) => Object.keys(SUIT_NAMES).map((suit) => rank + suit));

/** Indexed by rank value, 2 to 14. */
export const RANK_WORDS = [
  ...[undefined, undefined, 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'],
  ...['ten', 'jack', 'queen', 'king', 'ace'],
];

/** 2 to 14, with the ace high. */
export const rankOf = (card) => RANKS.indexOf(card[0]) + 2;
export const suitOf = (card) => card[1];
export const cardName = (card) => `${RANK_WORDS[rankOf(card)]} of ${SUIT_NAMES[suitOf(card)]}`;

/** A shuffled deck without the given cards. */
export function shuffled(without = []) {
  const deck = DECK.filter((card) => !without.includes(card));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}
