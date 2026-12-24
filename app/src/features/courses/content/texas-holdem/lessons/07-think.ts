import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { WHITE, YELLOW, arrow, at, label } from "@/features/courses/utils/scene-drawing.utils";
import {
  CARD_BLACK,
  CARD_RED,
  CHIP_BLUE,
  DARK,
  FELT,
  MINT,
  card,
  cardRow,
  pile,
  player,
  tag,
} from "@/features/courses/content/texas-holdem/drawing";

export default {
  id: "poker-think",
  icon: "2c",
  name: "Think like a player",
  summary: "Reading opponents, honest bluffing, beginner mistakes, and staying safe.",

  scenes: [
    {
      title: "Think in ranges",
      sentences: [
        "Beginners ask: which hand do they have? Good players ask: which hands could they have?",
        "That whole group of possible hands is called a range.",
        "Ben raises from an early seat. The weak hands mostly disappear from his range.",
        "Then he bets again on a low flop. Now big pairs look more likely. You never know for sure, but you keep narrowing.",
      ],
      draw: () => {
        const h = ["AA", "KK", "QQ", "AK", "AQ", "10-10", "KJ", "87", "55", "A4", "Q8", "72", "J5", "93", "10-6"];
        return (
          player(52, 104, "Ben") +
          h
            .map((t, i) => {
              const x = 140 + (i % 5) * 70,
                y = 48 + ((i / 5) | 0) * 56,
                s = (f: string, k?: string) => tag(x, y, 60, t, f, k, 42);
              return at(1, s(WHITE), { delay: i * 60 }) + (i > 5 ? at(2, s(FELT, MINT)) : i > 2 ? "" : at(3, s(YELLOW)));
            })
            .join("") +
          at(3, label(280, 224, "yellow = more likely now", { size: 20, fill: YELLOW }))
        );
      },
    },
    {
      title: "Bluffing, honestly",
      sentences: [
        "A bluff is a bet with a weak hand, hoping that better hands will fold.",
        "It does not need to work every time. Bet fifty into a pot of one hundred, and you break even if it works one time in three.",
        "But it must tell a believable story. Would you really bet this way with a strong hand?",
        "And do not bluff someone who never folds. That is an expensive beginner habit.",
      ],
      draw: () =>
        cardRow(60, 20, ["7c", "6d"]) +
        label(107, 106, "weak hand", { size: 19 }) +
        at(
          0,
          arrow(168, 52, 206, 52) +
            pile(240, 70, 5) +
            label(240, 106, "big bet", { size: 19 }) +
            arrow(276, 52, 314, 52) +
            cardRow(326, 20, [null, null]) +
            label(373, 106, "they fold?", { size: 19 }),
        ) +
        at(1, label(240, 154, "50 ÷ 150 = 1 in 3", { size: 27, weight: 700, fill: YELLOW })) +
        at(2, tag(125, 206, 210, "does the story fit?", WHITE)) +
        at(3, tag(355, 206, 210, "can they fold at all?", CARD_RED, WHITE)),
    },
    {
      title: "Semi-bluffs",
      sentences: [
        "The best bluffs have a backup plan.",
        "Here you have nothing yet, but nine cards make you a flush.",
        "If you bet, two good things can happen. They fold now, or you hit your flush later.",
        "This is called a semi-bluff, and it is safer than a bluff with no hope.",
      ],
      draw: () =>
        cardRow(60, 20, ["Ah", "7h"]) +
        cardRow(270, 20, ["Kh", "8s", "3h"]) +
        at(1, label(240, 116, "nothing yet, but 9 outs", { size: 21, fill: YELLOW })) +
        at(2, tag(125, 160, 200, "they fold: you win", WHITE) + tag(355, 160, 200, "or your flush comes")) +
        at(3, label(240, 224, "semi-bluff", { size: 28, weight: 700 })),
    },
    {
      title: "Four expensive habits",
      sentences: [
        "Four habits cost beginners the most. One: playing too many hands.",
        "Two: calling too often, just to see what the other player has.",
        "Three: forgetting position.",
        "And four: playing angry after bad luck. Players call that tilt. When you feel it, stand up and take a break.",
      ],
      draw: () =>
        ["playing too many hands", "calling out of curiosity", "forgetting position", "playing angry: tilt"]
          .map((t, i) =>
            at(
              i,
              `<circle cx="90" cy="${38 + i * 54}" r="20" fill="${i === 3 ? CARD_RED : YELLOW}"/>` +
                label(90, 46 + i * 54, i + 1, { fill: i === 3 ? WHITE : DARK, weight: 700, size: 23 }) +
                label(128, 46 + i * 54, t, { anchor: "start", size: 25 }),
            ),
          )
          .join(""),
    },
    {
      title: "Money and manners",
      sentences: [
        "At a real table, wait for your turn, say your action clearly, and do not discuss your cards while others are playing.",
        "Remember that poker for money is gambling. Even good players have long losing runs.",
        "So learn with play chips. If you ever play for money, choose an amount you can afford to lose, and stop there.",
        "And if it stops being fun, stop, and talk to someone. Many countries have free, confidential help lines.",
      ],
      draw: () =>
        at(
          0,
          (
            [
              ["wait for your turn", 125],
              ["say it clearly", 355],
            ] as [string, number][]
          )
            .map(([t, x]) => tag(x, 46, 200, t, WHITE, DARK, 40))
            .join(""),
        ) +
        at(1, label(240, 106, "For money, it is gambling.", { size: 25, weight: 700 })) +
        at(2, tag(240, 150, 330, "set a limit before you sit down", YELLOW, DARK, 40)) +
        at(3, label(240, 212, "Not fun any more? Stop, and talk to someone.", { size: 21 })),
    },
    {
      title: "Your turn",
      sentences: [
        "You now know the ladder, the rounds, the bets, and the odds. That is a solid start.",
        "Below, a real hand is waiting for you, against a simple computer player, with play chips.",
        "Fold more than you want to. Bet when you have a reason. And enjoy it.",
      ],
      draw: () =>
        ["As", "Ks", "Qs", "Js", "Ts"]
          .map((c, i) =>
            at(0, `<g transform="rotate(${(i - 2) * 11} 240 330)">${card(210, 66, c, 1.35)}</g>`, {
              delay: i * 250,
            }),
          )
          .join("") +
        at(1, label(240, 40, "your turn", { size: 28, weight: 700, fill: YELLOW })) +
        at(2, pile(60, 220, 6) + pile(86, 226, 9, CHIP_BLUE) + pile(394, 226, 8, CARD_BLACK) + pile(420, 220, 5)),
    },
  ],

  tips: {
    title: "Before every decision",
    note: "Four questions. They become automatic with practice.",
    rows: [
      ["1. What can they have?", "Think of a range, not of one hand"],
      ["2. Where am I?", "Acting last is worth chips"],
      ["3. What is the price?", "Call only if your chance is higher"],
      ["4. Why am I betting?", "Worse hands call, or better hands fold"],
    ],
  },

  quiz: [
    {
      question: "You bluff 50 into a pot of 100. How often must it work to break even?",
      options: ["One time in three", "Half of the time", "Every time"],
      answer: 0,
      explanation: "You risk 50 to win 100. One success pays for two failures.",
    },
    {
      question: "You just lost a big pot to bad luck and feel angry. Best move?",
      options: ["Play more hands to win it back", "Take a break", "Bluff the winner"],
      answer: 1,
      explanation: "Chasing losses is tilt. The break is the skilled play.",
    },
  ],

  exercise: {
    title: "Play against the computer",
    intro:
      "Two-player Hold'em with play chips. Bets have a fixed size here, to keep it simple. The computer uses only its own cards and the board. It never looks at yours.",
  },
} satisfies Lesson;
