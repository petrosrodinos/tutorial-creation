// Hand evaluator for 5 to 7 cards, and win chances by simulation.

import { RANK_WORDS, rankOf, shuffled, suitOf } from './cards.js';

export const CATEGORY = {
  HIGH_CARD: 0,
  PAIR: 1,
  TWO_PAIR: 2,
  THREE_OF_A_KIND: 3,
  STRAIGHT: 4,
  FLUSH: 5,
  FULL_HOUSE: 6,
  FOUR_OF_A_KIND: 7,
  STRAIGHT_FLUSH: 8,
};

const ACE = 14;
const BASE = 15; // one more than the highest rank
const TIEBREAKERS = 5;

/** Packs a category and up to five ranks into one number, so that hands compare with < and >. */
export function encodeHand(category, ranks = []) {
  let code = category;
  for (let i = 0; i < TIEBREAKERS; i++) code = code * BASE + (ranks[i] ?? 0);
  return code;
}

function decodeHand(code) {
  const ranks = [];
  for (let i = 0; i < TIEBREAKERS; i++) {
    ranks.unshift(code % BASE);
    code = Math.floor(code / BASE);
  }
  return { category: code, ranks };
}

export const categoryOf = (code) => decodeHand(code).category;

/** The top rank of the best straight, or 0. `has(rank)` tells whether a rank is present. */
function straightTop(has) {
  for (let top = ACE; top >= 5; top--) {
    const complete = [0, 1, 2, 3, 4].every((i) => has(top - i === 1 ? ACE : top - i)); // the ace also counts as 1
    if (complete) return top;
  }
  return 0;
}

/** The value of the best five cards. A higher number is a better hand; equal numbers split the pot. */
export function scoreHand(cards) {
  const counts = Array(BASE).fill(0);
  const ranksBySuit = { s: [], h: [], d: [], c: [] };
  for (const card of cards) {
    counts[rankOf(card)]++;
    ranksBySuit[suitOf(card)].push(rankOf(card));
  }
  const flush = Object.values(ranksBySuit).find((ranks) => ranks.length >= 5);
  if (flush) {
    const top = straightTop((rank) => flush.includes(rank));
    if (top) return encodeHand(CATEGORY.STRAIGHT_FLUSH, [top]);
  }

  const present = [];
  for (let rank = ACE; rank >= 2; rank--) if (counts[rank]) present.push(rank);
  const withCount = (count) => present.filter((rank) => counts[rank] === count);
  const kickers = (...used) => present.filter((rank) => !used.includes(rank));
  const [four] = withCount(4);
  const [three, secondThree = 0] = withCount(3);
  const [pair = 0, secondPair] = withCount(2);

  if (four) return encodeHand(CATEGORY.FOUR_OF_A_KIND, [four, kickers(four)[0]]);
  if (three && (secondThree || pair))
    return encodeHand(CATEGORY.FULL_HOUSE, [three, Math.max(secondThree, pair)]);
  if (flush) return encodeHand(CATEGORY.FLUSH, flush.sort((a, b) => b - a).slice(0, 5));
  const top = straightTop((rank) => counts[rank] > 0);
  if (top) return encodeHand(CATEGORY.STRAIGHT, [top]);
  if (three) return encodeHand(CATEGORY.THREE_OF_A_KIND, [three, ...kickers(three).slice(0, 2)]);
  if (secondPair) return encodeHand(CATEGORY.TWO_PAIR, [pair, secondPair, kickers(pair, secondPair)[0]]);
  if (pair) return encodeHand(CATEGORY.PAIR, [pair, ...kickers(pair).slice(0, 3)]);
  return encodeHand(CATEGORY.HIGH_CARD, present.slice(0, 5));
}

const plural = (rank) => RANK_WORDS[rank] + (RANK_WORDS[rank] === 'six' ? 'es' : 's');

/** 'Two pair, aces and nines' */
export function describeHand(code) {
  const { category, ranks } = decodeHand(code);
  const [first, second] = ranks;
  switch (category) {
    case CATEGORY.HIGH_CARD:
      return `High card, ${RANK_WORDS[first]}`;
    case CATEGORY.PAIR:
      return `Pair of ${plural(first)}`;
    case CATEGORY.TWO_PAIR:
      return `Two pair, ${plural(first)} and ${plural(second)}`;
    case CATEGORY.THREE_OF_A_KIND:
      return `Three ${plural(first)}`;
    case CATEGORY.STRAIGHT:
      return `Straight, ${RANK_WORDS[first]} high`;
    case CATEGORY.FLUSH:
      return `Flush, ${RANK_WORDS[first]} high`;
    case CATEGORY.FULL_HOUSE:
      return `Full house, ${plural(first)} full of ${plural(second)}`;
    case CATEGORY.FOUR_OF_A_KIND:
      return `Four ${plural(first)}`;
    case CATEGORY.STRAIGHT_FLUSH:
      return first === ACE ? 'Royal flush' : `Straight flush, ${RANK_WORDS[first]} high`;
  }
}

const allFives = (cards) =>
  cards.length <= 5 ? [cards] : cards.flatMap((_, i) => allFives(cards.filter((_, j) => j !== i)));

export const bestFive = (cards) =>
  allFives(cards).reduce((best, five) => (scoreHand(five) > scoreHand(best) ? five : best));

/** Your average share of the pot (0 to 1) against random hands, found by dealing the missing cards many times. */
export function equity(hole, board, opponents = 1, rounds = 2000) {
  const deck = shuffled([...hole, ...board]);
  const needed = 2 * opponents + 5 - board.length;
  let won = 0;
  for (let round = 0; round < rounds; round++) {
    for (let i = 0; i < needed; i++) {
      const j = i + Math.floor(Math.random() * (deck.length - i));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    const fullBoard = [...board, ...deck.slice(2 * opponents, needed)];
    const mine = scoreHand([...hole, ...fullBoard]);
    let winners = 1; // including me; 0 once someone beats me
    for (let o = 0; o < opponents && winners; o++) {
      const theirs = scoreHand([deck[2 * o], deck[2 * o + 1], ...fullBoard]);
      if (theirs > mine) winners = 0;
      else if (theirs === mine) winners++;
    }
    if (winners) won += 1 / winners;
  }
  return won / rounds;
}
