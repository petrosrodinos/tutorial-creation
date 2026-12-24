// Rules for a two-player, fixed-limit hand of Hold'em. No drawing here, so it can be tested on its own.

import { shuffled, type Card } from "@/features/courses/utils/poker-cards.utils";
import { describeHand, equity, scoreHand } from "@/features/courses/utils/poker-hands.utils";

export const PlayerTypes = {
  YOU: "you",
  COMPUTER: "computer",
} as const;
export type PlayerType = (typeof PlayerTypes)[keyof typeof PlayerTypes];

const { YOU, COMPUTER } = PlayerTypes;

export const STREETS = ["Preflop", "Flop", "Turn", "River"];

const CARDS_ON_BOARD = [0, 3, 4, 5];
const SMALL_BLIND = 1;
const BIG_BLIND = 2;
const BIG_BET = 4;
const MAX_BETS_PER_STREET = 4;
const STARTING_CHIPS = 100;
const REFILL_BELOW = 60; // more than one hand can ever cost, so nobody has to go all-in

type PerPlayer<T> = Record<PlayerType, T>;

const opponentOf = (player: PlayerType): PlayerType => (player === YOU ? COMPUTER : YOU);

export class HeadsUpGame {
  chips: PerPlayer<number> = { [YOU]: STARTING_CHIPS, [COMPUTER]: STARTING_CHIPS };
  button: PlayerType = COMPUTER;
  hands: PerPlayer<Card[]> = { [YOU]: [], [COMPUTER]: [] };
  bets: PerPlayer<number> = { [YOU]: 0, [COMPUTER]: 0 };
  fullBoard: Card[] = [];
  pot = 0;
  street = 0;
  turn: PlayerType = YOU;
  over = true;
  showdown = false;
  log = "";

  /** Starts the next hand. Returns the players whose chips were refilled. */
  deal(): PlayerType[] {
    this.button = opponentOf(this.button);
    const refilled = [YOU, COMPUTER].filter((player) => this.chips[player] < REFILL_BELOW);
    for (const player of refilled) this.chips[player] = STARTING_CHIPS;

    const deck = shuffled();
    this.hands = { [YOU]: deck.slice(0, 2), [COMPUTER]: deck.slice(2, 4) };
    this.fullBoard = deck.slice(4, 9);
    this.pot = 0;
    this.street = 0;
    this.over = false;
    this.showdown = false;
    this.#startStreet(this.button); // with two players, the button acts first before the flop
    this.#pay(this.button, SMALL_BLIND);
    this.#pay(opponentOf(this.button), BIG_BLIND);
    this.log =
      this.button === YOU
        ? "You have the button and paid the small blind, 1. With two players, you act first before the flop."
        : "The computer has the button and acts first. You paid the big blind, 2.";
    return refilled;
  }

  get board(): Card[] {
    return this.fullBoard.slice(0, CARDS_ON_BOARD[this.street]);
  }

  /** The highest amount anyone has bet on this street. */
  get currentBet(): number {
    return Math.max(this.bets[YOU], this.bets[COMPUTER]);
  }

  get raiseTo(): number {
    return this.currentBet + this.#betSize;
  }

  get canRaise(): boolean {
    return this.currentBet < this.#betSize * MAX_BETS_PER_STREET;
  }

  toCall(player: PlayerType): number {
    return this.currentBet - this.bets[player];
  }

  /** The share of the final pot that a call costs. */
  priceToCall(player: PlayerType): number {
    return this.toCall(player) / (this.pot + this.toCall(player));
  }

  fold(): void {
    const player = this.turn;
    const { pot } = this;
    this.#finish(opponentOf(player), player === YOU ? `You fold. The computer wins ${pot}.` : `The computer folds. You win ${pot}.`);
  }

  checkOrCall(): void {
    const player = this.turn;
    const amount = this.toCall(player);
    this.#pay(player, amount);
    this.#acted.add(player);
    this.log = amount ? this.#sentence(player, "call", amount) : this.#sentence(player, "check");
    if (this.#acted.size === 2) this.#endStreet();
    else this.turn = opponentOf(player);
  }

  raise(): void {
    const player = this.turn;
    const to = this.raiseTo;
    this.log = this.currentBet ? this.#sentence(player, "raise", `to ${to}`) : this.#sentence(player, "bet", to);
    this.#pay(player, to - this.bets[player]);
    this.#acted = new Set([player]); // the other player must respond
    this.turn = opponentOf(player);
  }

  /** The computer's move. It sees only its own cards and the board. */
  playComputerTurn(): void {
    const chance = equity(this.hands[COMPUTER], this.board, 1, 400);
    const mood = Math.random(); // a few bluffs and curious calls, so it is not predictable
    if (this.toCall(COMPUTER)) {
      if (chance > 0.7 && this.canRaise) this.raise();
      else if (chance < this.priceToCall(COMPUTER) + 0.1 && mood > 0.06) this.fold();
      else this.checkOrCall();
    } else if ((chance > 0.58 || mood < 0.12) && this.canRaise) this.raise();
    else this.checkOrCall();
  }

  #acted = new Set<PlayerType>();

  get #betSize(): number {
    return this.street < 2 ? BIG_BLIND : BIG_BET;
  }

  #sentence(player: PlayerType, verb: string, detail?: string | number): string {
    const subject = player === YOU ? `You ${verb}` : `The computer ${verb}s`;
    return detail == null ? `${subject}.` : `${subject} ${detail}.`;
  }

  #pay(player: PlayerType, amount: number): void {
    this.chips[player] -= amount;
    this.bets[player] += amount;
    this.pot += amount;
  }

  #startStreet(firstToAct: PlayerType): void {
    this.bets = { [YOU]: 0, [COMPUTER]: 0 };
    this.#acted = new Set();
    this.turn = firstToAct;
  }

  #endStreet(): void {
    if (this.street === STREETS.length - 1) return this.#showDown();
    this.street++;
    this.#startStreet(opponentOf(this.button));
    this.log += ` Then the ${STREETS[this.street].toLowerCase()} is dealt.`;
  }

  #showDown(): void {
    this.showdown = true;
    const yours = scoreHand([...this.hands[YOU], ...this.fullBoard]);
    const theirs = scoreHand([...this.hands[COMPUTER], ...this.fullBoard]);
    const winner = yours === theirs ? null : yours > theirs ? YOU : COMPUTER;
    const result = winner === YOU ? "You win" : winner === COMPUTER ? "The computer wins" : "You split";
    this.#finish(winner, `${result} ${this.pot}. You: ${describeHand(yours)}. Computer: ${describeHand(theirs)}.`);
  }

  /** Pays out the pot. Without a winner, it is split. */
  #finish(winner: PlayerType | null, log: string): void {
    for (const player of [YOU, COMPUTER]) {
      if (!winner) this.chips[player] += this.pot / 2;
      else if (player === winner) this.chips[player] += this.pot;
    }
    this.over = true;
    this.log = log;
  }
}
