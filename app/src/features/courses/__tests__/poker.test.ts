// @vitest-environment node
import { describe, expect, test } from "vitest";
import { DECK, shuffled, type Card } from "@/features/courses/utils/poker-cards.utils";
import { bestFive, categoryOf, describeHand, equity, scoreHand } from "@/features/courses/utils/poker-hands.utils";
import { HeadsUpGame, PlayerTypes } from "@/features/courses/utils/heads-up-game.utils";

const score = (cards: string) => scoreHand(cards.split(" ") as Card[]);
const { YOU, COMPUTER } = PlayerTypes;

describe("poker hands", () => {
  test("hands rank in the right order", () => {
    const ladder = [
      "Ad Js 8c 6h 3s",
      "Qh Qc 9s 5d 2c",
      "Js Jd 4h 4c As",
      "8s 8h 8d Kc 5s",
      "5h 4s 3d 2c Ah",
      "9c 8d 7s 6h 5c",
      "Kd Td 7d 6d 2d",
      "Tc Th Td 6s 6d",
      "7s 7h 7d 7c Qs",
      "9c 8c 7c 6c 5c",
      "As Ks Qs Js Ts",
    ].map(score);
    expect(ladder).toEqual([...ladder].sort((a, b) => a - b));
    expect(new Set(ladder).size).toBe(ladder.length);
  });

  test("hands are described in words", () => {
    expect(describeHand(score("As Kd Ac 9h 9d 4s 2h"))).toBe("Two pair, aces and nines");
    expect(describeHand(score("6s 6h 6d 2c 2d"))).toBe("Full house, sixes full of twos");
    expect(describeHand(score("As Ks Qs Js Ts 7d 2c"))).toBe("Royal flush");
  });

  test("all 2,598,960 five-card hands fall into the known totals", () => {
    const totals = Array<number>(9).fill(0);
    const n = DECK.length;
    for (let a = 0; a < n; a++)
      for (let b = a + 1; b < n; b++)
        for (let c = b + 1; c < n; c++)
          for (let d = c + 1; d < n; d++)
            for (let e = d + 1; e < n; e++) totals[categoryOf(scoreHand([DECK[a], DECK[b], DECK[c], DECK[d], DECK[e]]))]++;
    expect(totals).toEqual([1302540, 1098240, 123552, 54912, 10200, 5108, 3744, 624, 40]);
  });

  test("scoring seven cards equals scoring the best five of them", () => {
    for (let i = 0; i < 3000; i++) {
      const seven = shuffled().slice(0, 7);
      expect(scoreHand(seven), seven.join(" ")).toBe(scoreHand(bestFive(seven)));
    }
  });

  test("win chances match known values", () => {
    expect(Math.abs(equity(["As", "Ah"], [], 1, 20000) - 0.852)).toBeLessThan(0.02);
    expect(Math.abs(equity(["7s", "2h"], [], 1, 20000) - 0.346)).toBeLessThan(0.02);
  });

  test("no chips appear or disappear in 500 hands of random play", () => {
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
        expect(total()).toBe(before);
        expect(game.chips[YOU]).toBeGreaterThanOrEqual(0);
        expect(game.chips[COMPUTER]).toBeGreaterThanOrEqual(0);
      }
    }
  });

  test("the computer always finds a legal move", () => {
    const game = new HeadsUpGame();
    for (let hand = 0; hand < 200; hand++) {
      game.deal();
      for (let step = 0; !game.over && step < 50; step++) game.playComputerTurn();
      expect(game.over).toBe(true);
    }
  });
});
