import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DECK, shuffled } from '../courses/texas-holdem/cards.js';
import { bestFive, categoryOf, describeHand, equity, scoreHand } from '../courses/texas-holdem/hands.js';
import { COMPUTER, HeadsUpGame, YOU } from '../courses/texas-holdem/heads-up-game.js';

const score = (cards) => scoreHand(cards.split(' '));

test('hands rank in the right order', () => {
  const ladder = [
    'Ad Js 8c 6h 3s',
    'Qh Qc 9s 5d 2c',
    'Js Jd 4h 4c As',
    '8s 8h 8d Kc 5s',
    '5h 4s 3d 2c Ah',
    '9c 8d 7s 6h 5c',
    'Kd Td 7d 6d 2d',
    'Tc Th Td 6s 6d',
    '7s 7h 7d 7c Qs',
    '9c 8c 7c 6c 5c',
    'As Ks Qs Js Ts',
  ].map(score);
  assert.deepEqual(
    ladder,
    ladder.toSorted((a, b) => a - b),
  );
  assert.equal(new Set(ladder).size, ladder.length);
});

test('hands are described in words', () => {
  assert.equal(describeHand(score('As Kd Ac 9h 9d 4s 2h')), 'Two pair, aces and nines');
  assert.equal(describeHand(score('6s 6h 6d 2c 2d')), 'Full house, sixes full of twos');
  assert.equal(describeHand(score('As Ks Qs Js Ts 7d 2c')), 'Royal flush');
});

test('all 2,598,960 five-card hands fall into the known totals', () => {
  const totals = Array(9).fill(0);
  const n = DECK.length;
  for (let a = 0; a < n; a++)
    for (let b = a + 1; b < n; b++)
      for (let c = b + 1; c < n; c++)
        for (let d = c + 1; d < n; d++)
          for (let e = d + 1; e < n; e++) {
            totals[categoryOf(scoreHand([DECK[a], DECK[b], DECK[c], DECK[d], DECK[e]]))]++;
          }
  assert.deepEqual(totals, [1302540, 1098240, 123552, 54912, 10200, 5108, 3744, 624, 40]);
});

test('scoring seven cards equals scoring the best five of them', () => {
  for (let i = 0; i < 3000; i++) {
    const seven = shuffled().slice(0, 7);
    assert.equal(scoreHand(seven), scoreHand(bestFive(seven)), seven.join(' '));
  }
});

test('win chances match known values', () => {
  const close = (hand, expected) =>
    assert.ok(Math.abs(equity(hand, [], 1, 20000) - expected) < 0.02, hand.join(' '));
  close(['As', 'Ah'], 0.852);
  close(['7s', '2h'], 0.346);
});

test('no chips appear or disappear in 500 hands of random play', () => {
  const game = new HeadsUpGame();
  for (let hand = 0; hand < 500; hand++) {
    game.deal();
    const total = () => game.chips[YOU] + game.chips[COMPUTER] + (game.over ? 0 : game.pot);
    const before = total();
    while (!game.over) {
      const moves = [() => game.checkOrCall()];
      if (game.toCall(game.turn) && Math.random() < 0.2) moves.push(() => game.fold());
      if (game.canRaise) moves.push(() => game.raise());
      moves[Math.floor(Math.random() * moves.length)]();
      assert.equal(total(), before);
      assert.ok(game.chips[YOU] >= 0 && game.chips[COMPUTER] >= 0);
    }
  }
});
