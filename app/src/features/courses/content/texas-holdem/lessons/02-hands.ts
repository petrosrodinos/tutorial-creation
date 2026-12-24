import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { WHITE, YELLOW, at, box, label } from "@/features/courses/utils/scene-drawing.utils";
import { MINT, card, cardRow, highlight, ladderRow, tag } from "@/features/courses/content/texas-holdem/drawing";

export default {
  id: "poker-hands",
  icon: "Ks",
  name: "Hand rankings",
  summary: "The ladder from a high card to a royal flush, and how ties are settled.",

  scenes: [
    {
      title: "The bottom of the ladder",
      sentences: [
        "Every poker hand has a name, and a fixed place on a ladder. Let us climb it from the bottom.",
        "With nothing special, you only have a high card. Here, it is the ace.",
        "Two cards of the same rank make a pair.",
        "Two different pairs are called two pair.",
        "And three cards of the same rank are three of a kind.",
      ],
      draw: () =>
        ladderRow(1, 0, "High card", ["Ad", "Js", "8c", "6h", "3s"], ["Ad"]) +
        ladderRow(2, 1, "Pair", ["Qh", "Qc", "9s", "5d", "2c"], ["Qh", "Qc"]) +
        ladderRow(3, 2, "Two pair", ["Js", "Jd", "4h", "4c", "As"], ["Js", "Jd", "4h", "4c"]) +
        ladderRow(4, 3, "Three of a kind", ["8s", "8h", "8d", "Kc", "5s"], ["8s", "8h", "8d"]),
    },
    {
      title: "Straights and flushes",
      sentences: [
        "Next comes the straight. That is five ranks in a row, in any mix of suits.",
        "The ace can sit at the top, above the king, or at the bottom, below the two.",
        "Above that is the flush. Five cards of one suit, in any order.",
        "And above the flush is the full house. Three of one rank, plus two of another.",
      ],
      draw: () =>
        ladderRow(0, 0, "Straight", ["9c", "8d", "7s", "6h", "5c"]) +
        ladderRow(1, 1, "Lowest straight", ["5h", "4s", "3d", "2c", "Ah"]) +
        ladderRow(2, 2, "Flush", ["Kd", "Td", "7d", "6d", "2d"]) +
        ladderRow(3, 3, "Full house", ["Tc", "Th", "Td", "6s", "6d"]),
    },
    {
      title: "The monsters",
      sentences: [
        "Near the top is four of a kind. All four cards of one rank.",
        "Higher still is the straight flush. Five in a row, all in one suit.",
        "And when that runs from ten up to the ace, it is the royal flush. Nothing beats it.",
      ],
      draw: () =>
        ladderRow(0, 0, "Four of a kind", ["7s", "7h", "7d", "7c", "Qs"], ["7s", "7h", "7d", "7c"]) +
        ladderRow(1, 1, "Straight flush", ["9c", "8c", "7c", "6c", "5c"]) +
        at(
          2,
          label(24, 196, "Royal flush", { anchor: "start", size: 25, weight: 700, fill: YELLOW }) +
            ["As", "Ks", "Qs", "Js", "Ts"]
              .map((c, i) => at(2, card(178 + i * 56, 152, c, 1.15), { delay: i * 260, effect: "pop" }))
              .join(""),
        ),
    },
    {
      title: "Rare beats common",
      sentences: [
        "You do not need to take that order on faith. The rarer a hand is, the higher it ranks.",
        "Deal five random cards, and half of the time you get nothing at all.",
        "A straight comes about once in two hundred and fifty five deals. A flush, about once in five hundred and nine.",
        "A royal flush? About once in six hundred and fifty thousand.",
      ],
      draw: () =>
        label(240, 30, "Five random cards", { size: 23, weight: 700 }) +
        (
          [
            ["High card", "1 in 2", 1, 0.3],
            ["Straight", "1 in 255", 2, 2.41],
            ["Flush", "1 in 509", 2, 2.71],
            ["Royal flush", "1 in 649,740", 3, 5.81],
          ] as [string, string, number, number][]
        )
          .map(([a, b, n, v], i) =>
            at(
              n,
              label(130, 73 + i * 46, a, { anchor: "end", size: 21 }) +
                box(142, 52 + i * 46, v * 32 + 6, 30, i === 3 ? YELLOW : WHITE, { radius: 3 }) +
                label(158 + v * 32, 74 + i * 46, b, {
                  anchor: "start",
                  size: 20,
                  fill: i === 3 ? YELLOW : WHITE,
                }),
              { delay: i === 2 ? 3800 : 0 },
            ),
          )
          .join("") +
        label(240, 244, "longer bar = rarer (log scale)", { size: 17, fill: MINT }),
    },
    {
      title: "Ties and kickers",
      sentences: [
        "What if two players have the same kind of hand? Then the ranks inside it decide.",
        "Here, both players have a pair of aces. So we look at their next best card, called the kicker.",
        "A king beats a queen, so you win.",
        "If all five cards are equal in rank, the players split the pot.",
      ],
      draw: () =>
        cardRow(120, 20, ["Ac", "9d", "7s", "4h", "2c"]) +
        label(110, 56, "board", { fill: MINT, size: 18, anchor: "end" }) +
        label(62, 156, "You", { weight: 700, fill: YELLOW, anchor: "end" }) +
        cardRow(72, 118, ["As", "Kd"]) +
        label(422, 156, "Ben", { weight: 700, anchor: "start" }) +
        cardRow(319, 118, ["Ah", "Qc"]) +
        at(1, highlight(70, 116) + highlight(317, 116) + highlight(118, 18)) +
        at(2, highlight(119, 116, 48, 66, WHITE) + tag(243, 150, 116, "king kicker")) +
        at(3, label(240, 222, "all five equal = split the pot", { size: 21, fill: MINT })),
    },
  ],

  tips: {
    title: "The ladder, best first",
    note: "Suits never break a tie.",
    rows: [
      ["Royal flush", "Ten to ace, one suit"],
      ["Straight flush", "Five in a row, one suit"],
      ["Four of a kind", "All four of one rank"],
      ["Full house", "Three plus a pair"],
      ["Flush", "Five of one suit"],
      ["Straight", "Five in a row"],
      ["Three of a kind", "Three of one rank"],
      ["Two pair", "Two different pairs"],
      ["Pair", "Two of one rank"],
      ["High card", "None of the above"],
    ],
  },

  quiz: [
    {
      question: "Which hand is stronger?",
      options: ["A straight", "A flush", "They are equal"],
      answer: 1,
      explanation: "Among five random cards, a flush is about twice as rare as a straight, so it ranks higher.",
    },
    {
      question: "Ana has a pair of nines with an ace. Ben has a pair of tens with a three. Who wins?",
      options: ["Ana, because of the ace", "Ben, because tens beat nines", "They split the pot"],
      answer: 1,
      explanation: "Compare the pairs first. Kickers only matter when the pairs are equal.",
    },
  ],

  exercise: { title: "Who wins this pot?", intro: "You and Ben share the board. Choose the winner, and see why." },
} satisfies Lesson;
