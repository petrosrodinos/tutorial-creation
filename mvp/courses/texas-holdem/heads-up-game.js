// Rules for a two-player, fixed-limit hand of Hold'em. No drawing here, so it can be tested on its own.

import { shuffled } from './cards.js';
import { describeHand, equity, scoreHand } from './hands.js';

export const YOU = 'you';
export const COMPUTER = 'computer';
export const STREETS = ['Preflop', 'Flop', 'Turn', 'River'];

const CARDS_ON_BOARD = [0, 3, 4, 5];
const SMALL_BLIND = 1;
const BIG_BLIND = 2;
const BIG_BET = 4;
const MAX_BETS_PER_STREET = 4;
const STARTING_CHIPS = 100;
const REFILL_BELOW = 60; // more than one hand can ever cost, so nobody has to go all-in

const opponentOf = (player) => (player === YOU ? COMPUTER : YOU);

export class HeadsUpGame {
  chips = { [YOU]: STARTING_CHIPS, [COMPUTER]: STARTING_CHIPS };
  button = COMPUTER;

  /** Starts the next hand. Returns the players whose chips were refilled. */
  deal() {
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
        ? 'You have the button and paid the small blind, 1. With two players, you act first before the flop.'
        : 'The computer has the button and acts first. You paid the big blind, 2.';
    return refilled;
  }

  get board() {
    return this.fullBoard.slice(0, CARDS_ON_BOARD[this.street]);
  }

  /** The highest amount anyone has bet on this street. */
  get currentBet() {
    return Math.max(this.bets[YOU], this.bets[COMPUTER]);
  }

  get raiseTo() {
    return this.currentBet + this.#betSize;
  }

  get canRaise() {
    return this.currentBet < this.#betSize * MAX_BETS_PER_STREET;
  }

  toCall(player) {
    return this.currentBet - this.bets[player];
  }

  /** The share of the final pot that a call costs. */
  priceToCall(player) {
    return this.toCall(player) / (this.pot + this.toCall(player));
  }

  fold() {
    const player = this.turn;
    const { pot } = this;
    this.#finish(
      opponentOf(player),
      player === YOU ? `You fold. The computer wins ${pot}.` : `The computer folds. You win ${pot}.`,
    );
  }

  checkOrCall() {
    const player = this.turn;
    const amount = this.toCall(player);
    this.#pay(player, amount);
    this.#acted.add(player);
    this.log = amount ? this.#sentence(player, 'call', amount) : this.#sentence(player, 'check');
    if (this.#acted.size === 2) this.#endStreet();
    else this.turn = opponentOf(player);
  }

  raise() {
    const player = this.turn;
    const to = this.raiseTo;
    this.log = this.currentBet
      ? this.#sentence(player, 'raise', `to ${to}`)
      : this.#sentence(player, 'bet', to);
    this.#pay(player, to - this.bets[player]);
    this.#acted = new Set([player]); // the other player must respond
    this.turn = opponentOf(player);
  }

  /** The computer's move. It sees only its own cards and the board. */
  playComputerTurn() {
    const chance = equity(this.hands[COMPUTER], this.board, 1, 400);
    const mood = Math.random(); // a few bluffs and curious calls, so it is not predictable
    if (this.toCall(COMPUTER)) {
      if (chance > 0.7 && this.canRaise) this.raise();
      else if (chance < this.priceToCall(COMPUTER) + 0.1 && mood > 0.06) this.fold();
      else this.checkOrCall();
    } else if ((chance > 0.58 || mood < 0.12) && this.canRaise) this.raise();
    else this.checkOrCall();
  }

  #acted = new Set();

  get #betSize() {
    return this.street < 2 ? BIG_BLIND : BIG_BET;
  }

  #sentence(player, verb, detail) {
    const subject = player === YOU ? `You ${verb}` : `The computer ${verb}s`;
    return detail == null ? `${subject}.` : `${subject} ${detail}.`;
  }

  #pay(player, amount) {
    this.chips[player] -= amount;
    this.bets[player] += amount;
    this.pot += amount;
  }

  #startStreet(firstToAct) {
    this.bets = { [YOU]: 0, [COMPUTER]: 0 };
    this.#acted = new Set();
    this.turn = firstToAct;
  }

  #endStreet() {
    if (this.street === STREETS.length - 1) return this.#showDown();
    this.street++;
    this.#startStreet(opponentOf(this.button));
    this.log += ` Then the ${STREETS[this.street].toLowerCase()} is dealt.`;
  }

  #showDown() {
    this.showdown = true;
    const yours = scoreHand([...this.hands[YOU], ...this.fullBoard]);
    const theirs = scoreHand([...this.hands[COMPUTER], ...this.fullBoard]);
    const winner = yours === theirs ? null : yours > theirs ? YOU : COMPUTER;
    const result = { [YOU]: 'You win', [COMPUTER]: 'The computer wins' }[winner] ?? 'You split';
    this.#finish(
      winner,
      `${result} ${this.pot}. You: ${describeHand(yours)}. Computer: ${describeHand(theirs)}.`,
    );
  }

  /** Pays out the pot. Without a winner, it is split. */
  #finish(winner, log) {
    for (const player of [YOU, COMPUTER]) {
      if (!winner) this.chips[player] += this.pot / 2;
      else if (player === winner) this.chips[player] += this.pot;
    }
    this.over = true;
    this.log = log;
  }
}
