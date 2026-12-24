import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { YELLOW, at, label, move } from "@/features/courses/utils/scene-drawing.utils";
import { RANKS, SUIT_NAMES, suitOf } from "@/features/courses/utils/poker-cards.utils";
import {
  CARD_BLACK,
  CHIP_BLUE,
  DARK,
  FELT,
  MINT,
  card,
  cardRow,
  highlight,
  pile,
  table,
  tag,
} from "@/features/courses/content/texas-holdem/drawing";

export default {
  id: "poker-goal",
  icon: "As",
  name: "The goal",
  summary: "What you are trying to do, and the two ways to win.",

  scenes: [
    {
      title: "One pot, many players",
      sentences: [
        "Texas Hold'em is a card game, usually for two to ten players. You play against each other, not against the house.",
        "Everyone competes for the same pile of chips in the middle. That pile is called the pot.",
        "So the job is simple. Win pots when you can, and lose little when you cannot.",
      ],
      draw: () =>
        table(0) +
        at(
          1,
          pile(214, 128, 4) +
            move(2, 0, 44, pile(240, 134, 6, CHIP_BLUE)) +
            pile(266, 128, 3, CARD_BLACK) +
            label(240, 90, "the pot", { fill: YELLOW, size: 21 }),
        ),
    },
    {
      title: "The deck",
      sentences: [
        "We use a normal deck of fifty two cards.",
        "There are four suits: spades, hearts, diamonds and clubs. No suit is better than another.",
        "Each suit has thirteen ranks. Two is the lowest. Then it climbs through ten, jack, queen, king, and ace.",
      ],
      draw: () =>
        at(
          0,
          [0, 1, 2].map((i) => card(200 + i * 8, 40 + i * 6, null, 1.3)).join("") + label(240, 170, "52 cards", { size: 26, weight: 700 }),
          { off: 1 },
        ) +
        at(
          1,
          ["As", "Ah", "Ad", "Ac"]
            .map((c, i) =>
              at(1, card(76 + i * 88, 12, c, 1.35) + label(106 + i * 88, 122, SUIT_NAMES[suitOf(c)], { size: 19 }), { delay: i * 450 }),
            )
            .join(""),
        ) +
        at(
          2,
          [...RANKS].map((r, i) => at(2, card(20 + i * 34, 158, r + "s", 0.72), { delay: 900 + i * 260 })).join("") +
            label(22, 236, "lowest", { anchor: "start", size: 18, fill: MINT }) +
            label(460, 236, "highest", { anchor: "end", size: 18, fill: YELLOW }),
        ),
    },
    {
      title: "Two private, five shared",
      sentences: [
        "You get two cards that only you can see. They are called your hole cards.",
        "Then five cards are placed face up in the middle. Everybody shares them. They are called the board.",
        "Your hand is the best five cards you can make out of those seven.",
        "Here, that is two aces, two nines, and a king.",
      ],
      draw: () => {
        const b = ["Ac", "9h", "9d", "4s", "2h"];
        return (
          at(0, cardRow(193, 160, ["As", "Kd"]) + label(180, 198, "yours", { anchor: "end", fill: YELLOW })) +
          at(
            1,
            b.map((c, i) => at(1, card(108 + i * 54, 40, c, 1.1), { delay: i * 350 })).join("") +
              label(240, 28, "the board, shared by all", { fill: MINT, size: 18 }),
          ) +
          at(2, label(302, 198, "best 5 of 7", { anchor: "start", fill: YELLOW })) +
          at(
            3,
            [3, 4]
              .map((i) => `<rect x="${108 + i * 54}" y="40" width="48.400" height="68.200" rx="5" fill="${FELT}" opacity=".8"/>`)
              .join("") + tag(240, 134, 190, "two pair, with a king"),
          )
        );
      },
    },
    {
      title: "You need not use both",
      sentences: [
        "You may use both of your cards, or just one, or even none of them.",
        "Look at this board. It has four hearts.",
        "Your ace of hearts makes five hearts, which is a strong hand called a flush.",
        "Your other card, the eight, simply does not count.",
      ],
      draw: () => {
        const b = ["Kh", "9h", "Js", "6h", "2h"];
        return (
          b.map((c, i) => card(108 + i * 54, 34, c, 1.1)).join("") +
          cardRow(193, 156, ["Ah", "8c"]) +
          at(1, b.map((c, i) => (c === "Js" ? "" : highlight(106 + i * 54, 32, 52.4, 72.2))).join("")) +
          at(2, highlight(191, 154) + tag(240, 130, 150, "a flush")) +
          at(
            3,
            `<rect x="242" y="156" width="44" height="62" rx="5" fill="${DARK}" opacity=".65"/>` +
              label(300, 194, "not used", { anchor: "start", fill: MINT }),
          )
        );
      },
    },
    {
      title: "Two ways to win",
      sentences: [
        "There are two ways to win a pot.",
        "The first is to show the best hand at the end. That moment is called the showdown.",
        "The second is to make everyone else give up. Then you win without showing your cards at all.",
        "That second way is what makes poker more than luck.",
      ],
      draw: () =>
        at(0, `<path d="M240 24V240" stroke="${MINT}" stroke-width="2"/>`) +
        at(
          1,
          label(120, 40, "1. Best hand", { size: 24, weight: 700 }) +
            label(70, 98, "You", { anchor: "end", fill: YELLOW }) +
            cardRow(84, 60, ["Qs", "Qd"]) +
            label(70, 172, "Ben", { anchor: "end" }) +
            cardRow(84, 134, ["Jh", "Jc"], 1, []) +
            tag(131, 226, 150, "you win"),
        ) +
        at(
          2,
          label(355, 40, "2. All others fold", { size: 24, weight: 700 }) +
            cardRow(309, 60, [null, null]) +
            label(355, 160, "nobody sees", { size: 21, fill: MINT }) +
            label(355, 184, "your cards", { size: 21, fill: MINT }) +
            tag(355, 226, 150, "you win too"),
        ),
    },
  ],

  tips: {
    title: "Words to know",
    note: "You will hear these at every table.",
    rows: [
      ["Hole cards", "Your two private cards"],
      ["Board", "The five shared cards in the middle"],
      ["Pot", "All the chips bet in this hand"],
      ["Fold", "Give up the hand and your chance at the pot"],
      ["Showdown", "The remaining players show their cards"],
    ],
  },

  quiz: [
    {
      question: "How many cards make up your final hand?",
      options: ["Two", "Five", "Seven"],
      answer: 1,
      explanation: "Always the best five, chosen from your two and the five shared cards.",
    },
    {
      question: "Everyone else folds. What happens?",
      options: ["You win the pot at once", "You must show your cards first", "The hand is dealt again"],
      answer: 0,
      explanation: "You win right there, whatever you hold.",
    },
  ],

  exercise: {
    title: "Find your best five",
    intro:
      'Two cards are yours and five are shared. Tap the five that make the strongest hand. Unsure? Press "Show me" and learn the name.',
  },
} satisfies Lesson;
