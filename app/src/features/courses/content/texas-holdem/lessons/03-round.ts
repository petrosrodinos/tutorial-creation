import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { WHITE, YELLOW, at, box, label, move, range } from "@/features/courses/utils/scene-drawing.utils";
import {
  FELT,
  MINT,
  SAMPLE_BOARD,
  SEATS,
  blindChips,
  card,
  cardRow,
  dealerButton,
  pile,
  player,
  table,
  tag,
  towardsPot,
} from "@/features/courses/content/texas-holdem/drawing";

export default {
  id: "poker-round",
  icon: "Qs",
  name: "A hand, step by step",
  summary: "Dealer button, blinds, flop, turn, river and showdown.",

  scenes: [
    {
      title: "The button and the blinds",
      sentences: [
        "A round marker, called the dealer button, moves one seat clockwise after every hand.",
        "The next player after the button must put in a small forced bet. That is the small blind.",
        "The player after that puts in the big blind, usually twice as much.",
        "The blinds make sure there is always something worth playing for.",
      ],
      draw: () =>
        table() +
        dealerButton(...towardsPot(5, 46)) +
        at(1, blindChips(0, 1) + label(258, 151, "small blind: 1", { size: 18, fill: YELLOW })) +
        at(2, blindChips(1, 2) + label(112, 134, "big blind: 2", { size: 18, fill: YELLOW, anchor: "start" })) +
        at(3, label(240, 100, "pot: 3", { size: 26, weight: 700 })),
    },
    {
      title: "Before the flop",
      sentences: [
        "Now everyone gets two hole cards, face down.",
        "The first round of betting starts with the player after the big blind.",
        "Each player can fold, match the big blind, or raise it.",
        "This round is called preflop, because the flop has not arrived yet.",
      ],
      draw: () =>
        table() +
        SEATS.map((_, i) => {
          const [x, y] = towardsPot(i, 50);
          return at(0, card(x - 17, y - 16, null, 0.5) + card(x - 5, y - 16, null, 0.5), { delay: i * 200 });
        }).join("") +
        at(1, player(...SEATS[2], "Ben", YELLOW)) +
        at(2, label(240, 134, "fold, call or raise?", { size: 21, fill: YELLOW }), { off: 3 }) +
        at(3, label(240, 134, "preflop", { size: 28, weight: 700 })),
    },
    {
      title: "The flop",
      sentences: [
        "When that betting is finished, three shared cards arrive at once. This is the flop.",
        "You have now seen five of your seven cards, so this is a big decision point.",
        "Then comes another round of betting. From now on, the first player still in, after the button, starts.",
      ],
      draw: () =>
        range(5)
          .map((i) => box(108 + i * 54, 30, 48, 68, FELT, { stroke: MINT }))
          .join("") +
        range(3)
          .map((i) => at(0, card(108 + i * 54, 30, SAMPLE_BOARD[i], 1.1), { delay: i * 300 }))
          .join("") +
        cardRow(193, 154, ["As", "Kd"]) +
        at(0, label(186, 124, "flop", { fill: YELLOW, size: 23, weight: 700 })) +
        at(1, label(302, 192, "5 of 7 seen", { anchor: "start", size: 21 })) +
        at(2, tag(100, 186, 130, "bet again")),
    },
    {
      title: "The turn and the river",
      sentences: [
        "A fourth shared card follows. It is called the turn. And then there is another round of betting.",
        "The fifth and last card is the river.",
        "After it comes the final round of betting. No more cards will come, so you know exactly what you have.",
      ],
      draw: () =>
        range(3)
          .map((i) => card(108 + i * 54, 30, SAMPLE_BOARD[i], 1.1))
          .join("") +
        range(2)
          .map((i) => box(270 + i * 54, 30, 48, 68, FELT, { stroke: MINT }))
          .join("") +
        label(186, 124, "flop", { fill: MINT, size: 21 }) +
        at(0, card(270, 30, SAMPLE_BOARD[3], 1.1) + label(294, 124, "turn", { fill: YELLOW, size: 22, weight: 700 })) +
        at(1, card(324, 30, SAMPLE_BOARD[4], 1.1) + label(350, 124, "river", { fill: YELLOW, size: 22, weight: 700 })) +
        cardRow(193, 154, ["As", "Kd"]) +
        at(2, label(302, 192, "last bets", { anchor: "start", size: 21, fill: YELLOW })),
    },
    {
      title: "Showdown",
      sentences: [
        "If two or more players are still in, they turn over their cards.",
        "You have a pair of aces. Ben has two pair, nines and sevens, so Ben wins this pot.",
        "Then the button moves one seat, and the next hand begins.",
      ],
      draw: () =>
        cardRow(120, 14, SAMPLE_BOARD) +
        label(109, 112, "You", { weight: 700 }) +
        cardRow(62, 122, ["As", "Kd"]) +
        label(369, 112, "Ben", { weight: 700 }) +
        cardRow(322, 122, [null, null]) +
        at(0, cardRow(322, 122, ["9s", "7c"])) +
        move(1, 200, -20, pile(240, 170, 5), 2600) +
        at(1, label(109, 212, "pair of aces", { size: 20, fill: MINT }) + tag(369, 208, 170, "two pair wins")) +
        at(2, dealerButton(240, 214) + label(240, 246, "next hand", { size: 18 })),
    },
    {
      title: "The whole pattern",
      sentences: [
        "So every hand follows the same pattern. There are four rounds of betting.",
        "Two cards, bet. Three cards, bet. One card, bet. One card, bet.",
        "A hand can also end early, at any point, when all but one player have folded.",
      ],
      draw: () =>
        (
          [
            ["Preflop", "2 private", [null, null]],
            ["Flop", "3 shared", SAMPLE_BOARD.slice(0, 3)],
            ["Turn", "1 more", ["4s"]],
            ["River", "1 more", ["2h"]],
          ] as [string, string, (string | null)[]][]
        )
          .map(([a, b, c], i) => {
            const x = 66 + i * 116,
              w = c.length * 34.3 - 3.5;
            return at(
              1,
              label(x, 40, a, { size: 23, weight: 700, fill: YELLOW }) +
                cardRow(x - w / 2, 56, c, 0.7) +
                label(x, 126, b, { size: 18, fill: MINT }) +
                tag(x, 160, 84, "bet", WHITE),
              { delay: i * 1300 },
            );
          })
          .join("") + at(2, label(240, 224, "only one player left? They win at once.", { size: 21 })),
    },
  ],

  tips: {
    title: "One hand on one page",
    note: "With only two players, the button pays the small blind. It acts first before the flop and last after it.",
    rows: [
      ["1. Blinds", "Two players put in forced bets"],
      ["2. Preflop", "Two private cards, then betting"],
      ["3. Flop", "Three shared cards, then betting"],
      ["4. Turn", "One shared card, then betting"],
      ["5. River", "Last shared card, then betting"],
      ["6. Showdown", "Best five cards win the pot"],
    ],
  },

  quiz: [
    {
      question: "How many shared cards come on the flop?",
      options: ["One", "Three", "Five"],
      answer: 1,
      explanation: "Three at once, then one on the turn and one on the river.",
    },
    {
      question: "Why do blinds exist?",
      options: ["To pay the dealer", "To punish slow players", "So there is always a pot worth fighting for"],
      answer: 2,
      explanation: "Without them, everyone could wait for free until they had aces.",
    },
  ],

  exercise: {
    title: "Whose turn is it?",
    intro: "The button is at a random seat, marked D. Play goes clockwise: from you to Ana, then up and around.",
  },
} satisfies Lesson;
