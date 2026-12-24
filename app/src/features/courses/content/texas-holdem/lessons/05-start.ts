import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { WHITE, YELLOW, at, box, label, range } from "@/features/courses/utils/scene-drawing.utils";
import {
  CARD_RED,
  DARK,
  FELT,
  MINT,
  PLAYER_NAMES,
  SEATS,
  cardRow,
  dealerButton,
  player,
  table,
  tag,
  towardsPot,
} from "@/features/courses/content/texas-holdem/drawing";

export default {
  id: "poker-start",
  icon: "Ts",
  name: "Which hands to play",
  summary: "Good starting cards, trap hands, and why your seat matters.",

  scenes: [
    {
      title: "Folding is a skill",
      sentences: [
        "The most common beginner mistake is playing too many hands.",
        "There are one thousand three hundred and twenty six possible pairs of starting cards. Most are not worth your chips.",
        "So careful players throw away most hands before the flop. It looks boring, but it wins.",
      ],
      draw: () =>
        at(0, label(240, 120, "too many hands", { size: 32, weight: 700 }), { off: 1 }) +
        range(65)
          .map((i) => {
            const c = i % 13,
              r = (i / 13) | 0,
              x = 78 + c * 25,
              y = 24 + r * 34;
            return (
              at(1, `<rect x="${x}" y="${y}" width="20" height="28" rx="3" fill="${WHITE}"/>`, {
                delay: i * 18,
              }) +
              (c + 2 * r < 7
                ? at(2, `<rect x="${x}" y="${y}" width="20" height="28" rx="3" fill="${YELLOW}"/>`)
                : at(2, `<rect x="${x}" y="${y}" width="20" height="28" rx="3" fill="${FELT}"/>`, {
                    delay: i * 25,
                  }))
            );
          })
          .join("") +
        at(2, label(240, 228, "play few, fold many", { size: 23, fill: YELLOW, weight: 700 })),
    },
    {
      title: "The premium hands",
      sentences: [
        "The best start is a pair of aces. You will get it only once in two hundred and twenty one hands.",
        "Kings, queens and jacks are excellent too.",
        "And ace king is the best start that is not a pair.",
        "With any of these, you should usually raise.",
      ],
      draw: () =>
        at(0, cardRow(194, 14, ["As", "Ah"]) + label(306, 52, "1 in 221", { anchor: "start", fill: YELLOW, size: 21 })) +
        at(
          1,
          [
            ["Kc", "Kd"],
            ["Qs", "Qh"],
            ["Jd", "Jc"],
          ]
            .map((h, i) => at(1, cardRow(60 + i * 134, 92, h), { delay: i * 500 }))
            .join(""),
        ) +
        at(2, cardRow(194, 170, ["Ac", "Ks"])) +
        at(3, tag(372, 201, 110, "raise")),
    },
    {
      title: "What makes a hand good?",
      sentences: [
        "Three things help. First, high cards, because they make high pairs.",
        "Second, two cards of the same suit, which can make a flush. But this adds less than most people think: only a few extra wins in a hundred.",
        "Third, cards close in rank, such as nine and eight, which can make a straight.",
        "Seven and two of different suits has none of these. It is famous for being one of the worst hands.",
      ],
      draw: () =>
        (
          [
            [0, "high", ["Ah", "Qc"], 66],
            [1, "same suit", ["Kd", "6d"], 182],
            [2, "connected", ["9s", "8h"], 298],
            [3, "nothing", ["7c", "2d"], 414],
          ] as [number, string, string[], number][]
        )
          .map(([n, t, h, x]) =>
            at(n, cardRow(x - 46.5, 56, h) + label(x, 148, t, { size: 22, weight: 700, fill: n === 3 ? "#ffc2c2" : YELLOW })),
          )
          .join("") + at(1, label(182, 176, "+2 to 4 wins", { size: 19 }) + label(182, 196, "per 100", { size: 19 })),
    },
    {
      title: "Trap hands",
      sentences: [
        "Some hands look better than they are. An ace with a small card is the classic trap.",
        "Imagine an ace arrives on the flop. You have a pair of aces. Lovely.",
        "But Ben has ace king. He has the same pair, with a better kicker. You could lose a big pot.",
        "Against ace king, your ace four wins only about one time in four.",
      ],
      draw: () =>
        label(62, 58, "You", { weight: 700, anchor: "end", fill: YELLOW }) +
        cardRow(76, 20, ["Ac", "4d"]) +
        at(2, label(424, 58, "Ben", { weight: 700, anchor: "start" }) + cardRow(317, 20, ["As", "Kh"])) +
        at(1, cardRow(170, 102, ["Ad", "8s", "6c"])) +
        at(2, tag(393, 132, 126, "king kicker", WHITE)) +
        at(
          3,
          box(60, 196, 90, 34, YELLOW, { radius: 3 }) +
            box(152, 196, 268, 34, WHITE, { radius: 3 }) +
            label(105, 220, "1 in 4", { fill: DARK, weight: 700 }) +
            label(286, 220, "ace king wins 3 in 4", { fill: DARK }),
        ),
    },
    {
      title: "Position is power",
      sentences: [
        "Your seat matters as much as your cards. The later you act, the more you know.",
        "Early players must decide without knowing what the others will do. So from there, play only strong hands.",
        "The button acts last in every round after the flop. It is the best seat at the table.",
        "From there, you can play many more hands.",
      ],
      draw: () =>
        table() +
        dealerButton(...towardsPot(5, 46)) +
        at(1, player(...SEATS[2], PLAYER_NAMES[2], CARD_RED) + label(118, 98, "early: be strict", { size: 19, anchor: "start" })) +
        at(2, player(...SEATS[5], "Eli", YELLOW) + label(330, 152, "acts last", { size: 22, fill: YELLOW, weight: 700, anchor: "end" })) +
        at(3, label(330, 176, "plays more hands", { size: 19, anchor: "end" })),
    },
    {
      title: "A simple starter plan",
      sentences: [
        "Here is a plan you can use from day one. In early seats, play pairs from tens up, ace king, and ace queen.",
        "In late seats, if everyone before you has folded, add all pairs, any two cards of ten or higher, and suited aces.",
        "When you are the first to play, raise rather than just calling. You may win the blinds at once.",
        "And if someone raises before you, become much stricter.",
      ],
      draw: () =>
        at(
          0,
          label(120, 34, "Early seats", { size: 23, weight: 700 }) +
            ["10-10 or better", "ace king", "ace queen"].map((t, i) => tag(120, 68 + i * 44, 180, t, WHITE, DARK, 36)).join(""),
        ) +
        at(
          1,
          label(355, 34, "Late seats: add", { size: 23, weight: 700, fill: YELLOW }) +
            ["every pair", "two cards 10+", "suited aces"].map((t, i) => tag(355, 68 + i * 44, 180, t, YELLOW, DARK, 36)).join(""),
        ) +
        at(2, label(240, 208, "first in? Raise, do not just call", { size: 21 })) +
        at(3, label(240, 238, "someone raised? Be stricter", { size: 20, fill: MINT })),
    },
  ],

  tips: {
    title: "Starter chart",
    note: "A deliberately simple plan for a table of six to nine. It is a safe start, not the last word.",
    rows: [
      ["Any seat", "AA, KK, QQ, JJ, 10-10, AK, AQ"],
      ["Late seats, all folded to you", "Also all pairs, two cards 10 or higher, suited aces"],
      ["Facing a raise", "AA, KK, QQ, AK. Sometimes call with JJ, 10-10, AQ"],
      ["Everything else", "Fold, and watch the others play"],
    ],
  },

  quiz: [
    {
      question: "Where is the best seat?",
      options: ["Right after the big blind", "On the button", "In the small blind"],
      answer: 1,
      explanation: "The button acts last after the flop, so it sees what everyone else does first.",
    },
    {
      question: "You hold ace four, different suits, in an early seat. What is the plan?",
      options: ["Fold", "Go all-in", "Always call"],
      answer: 0,
      explanation: "When an ace comes, a better ace often beats you. Fold and wait.",
    },
  ],

  exercise: {
    title: "Test any starting hand",
    intro:
      "Your browser deals thousands of random hands to see how much of the pot yours wins when everyone stays to the end. A tie counts as a share of a win.",
  },
} satisfies Lesson;
