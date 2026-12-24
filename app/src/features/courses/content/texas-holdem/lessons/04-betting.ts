import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { WHITE, YELLOW, arrow, at, box, label } from "@/features/courses/utils/scene-drawing.utils";
import { CARD_BLACK, CARD_RED, CHIP_BLUE, DARK, MINT, pile, player, tag } from "@/features/courses/content/texas-holdem/drawing";

export default {
  id: "poker-betting",
  icon: "Js",
  name: "Betting",
  summary: "Check, bet, call, raise, fold, and what all-in really means.",

  scenes: [
    {
      title: "Your five moves",
      sentences: [
        "If nobody has bet yet, you can check. That means you stay in, for free.",
        "Or you can bet, by putting chips in.",
        "If somebody has already bet, you have three choices. Fold: give up your cards, and lose what you have put in so far.",
        "Call: match the bet.",
        "Or raise: make it bigger.",
      ],
      draw: () =>
        label(125, 40, "No bet yet", { size: 23, weight: 700 }) +
        label(355, 40, "Facing a bet", { size: 23, weight: 700 }) +
        `<path d="M240 24V230" stroke="${MINT}" stroke-width="2"/>` +
        (
          [
            [0, 125, "Check: free", WHITE, DARK, 0],
            [1, 125, "Bet: put chips in", YELLOW, DARK, 1],
            [2, 355, "Fold: give up", CARD_RED, WHITE, 0],
            [3, 355, "Call: match it", WHITE, DARK, 1],
            [4, 355, "Raise: more", YELLOW, DARK, 2],
          ] as [number, number, string, string, string, number][]
        )
          .map(([n, x, t, f, k, r]) => at(n, tag(x, 84 + r * 56, 180, t, f, k, 42)))
          .join(""),
    },
    {
      title: "When is a round over?",
      sentences: [
        "A betting round ends when everyone has had a turn, and everyone still in has put in the same amount.",
        "Watch. First, Ana puts in ten chips.",
        "Ben raises to thirty. You fold.",
        "Ana has only put in ten, so she must add twenty more to stay in. She calls.",
        "Now both have thirty in. The round is over, and the next card comes.",
      ],
      draw: () =>
        (
          [
            ["Ana", 90],
            ["Ben", 240],
            ["You", 390],
          ] as [string, number][]
        )
          .map(([n, x]) => player(x, 46, n))
          .join("") +
        at(1, pile(90, 122, 1) + label(90, 158, "10", { size: 24, weight: 700 }), { off: 3 }) +
        at(
          2,
          pile(240, 122, 3) +
            label(240, 158, "30", { size: 24, weight: 700 }) +
            at(2, label(390, 126, "fold", { size: 22, fill: MINT }), { delay: 1500 }),
        ) +
        at(3, pile(90, 122, 3) + label(90, 158, "10 + 20 = 30", { size: 22, weight: 700, fill: YELLOW })) +
        at(4, tag(240, 206, 300, "equal: the round is over")),
    },
    {
      title: "No-limit",
      sentences: [
        "The most popular version is called no-limit. You may bet any amount, up to everything you have.",
        "There is a minimum, though. A raise must be at least as big as the last bet or raise.",
        "So if someone bets ten, the smallest raise is to twenty.",
        "Putting in all of your chips is called going all-in.",
      ],
      draw: () =>
        at(
          0,
          label(240, 36, "any amount you like", { size: 24, weight: 700 }) + `<path d="M50 56H430" stroke="${MINT}" stroke-width="3"/>`,
        ) +
        at(1, label(100, 90, "bet", { size: 20 }) + pile(100, 172, 2) + label(100, 212, "10", { size: 26, weight: 700 })) +
        at(
          2,
          arrow(136, 164, 184, 164) +
            label(234, 90, "smallest raise", { size: 20 }) +
            pile(234, 172, 4) +
            label(234, 212, "20", { size: 26, weight: 700, fill: YELLOW }),
        ) +
        at(
          3,
          label(390, 90, "all-in", { size: 22, fill: YELLOW, weight: 700 }) +
            pile(366, 178, 13) +
            pile(390, 182, 15, CHIP_BLUE) +
            pile(414, 178, 11, CARD_BLACK) +
            label(390, 212, "everything", { size: 20 }),
        ),
    },
    {
      title: "All-in protects you",
      sentences: [
        "You can never lose more than the chips in front of you.",
        "Say you have forty chips left, and Ben bets one hundred. You can still call, with your forty.",
        "You then play only for the part you matched. That is forty from you, and forty from Ben, plus what was already in the pot.",
        "Ben's other sixty come back, or go into a side pot, if other players are still in.",
      ],
      draw: () => {
        const b = (x: number, y: number, w: number, t: string, f: string) =>
          box(x, y, w, 40, f, { radius: 3 }) + label(x + w / 2, y + 27, t, { fill: DARK, weight: 700, size: 22 });
        return (
          player(70, 60, "You") +
          player(70, 160, "Ben") +
          at(1, b(120, 40, 112, "40", YELLOW) + b(120, 140, 280, "100", WHITE)) +
          at(
            2,
            b(120, 140, 112, "40", YELLOW) +
              b(234, 140, 166, "60", WHITE) +
              `<path d="M242 40h12v88" fill="none" stroke="${YELLOW}" stroke-width="3"/>` +
              label(266, 90, "you play for this", { anchor: "start", fill: YELLOW, size: 21 }),
          ) +
          at(3, label(317, 208, "back to Ben, or a side pot", { size: 20 }))
        );
      },
    },
    {
      title: "How big, and why?",
      sentences: [
        "Good players think of a bet as a share of the pot, not as a number of chips.",
        "With sixty in the pot, a bet of thirty is half the pot. That is a very common size.",
        "Before you bet, know your reason. There are two good ones.",
        "Either worse hands will call and pay you. That is a value bet.",
        "Or better hands will fold. That is a bluff. If neither will happen, just check.",
      ],
      draw: () =>
        at(
          0,
          label(120, 32, "pot", { size: 19 }) +
            box(40, 42, 160, 34, WHITE, { radius: 3 }) +
            label(120, 66, "60", { fill: DARK, weight: 700, size: 21 }),
        ) +
        at(
          1,
          label(320, 32, "half-pot bet", { size: 19 }) +
            box(280, 42, 80, 34, YELLOW, { radius: 3 }) +
            label(320, 66, "30", { fill: DARK, weight: 700, size: 21 }),
        ) +
        at(2, label(240, 120, "Why am I betting?", { size: 23, weight: 700 })) +
        at(3, tag(125, 162, 200, "worse hands call", YELLOW, DARK, 40) + label(125, 210, "value bet", { size: 21 })) +
        at(4, tag(355, 162, 200, "better hands fold", CARD_RED, WHITE, 40) + label(355, 210, "bluff", { size: 21 })),
    },
  ],

  tips: {
    title: "Bet sizes that make sense",
    note: "A simple starting point. You can adjust later.",
    rows: [
      ["Before the flop", "Raise to about 3 big blinds"],
      ["One third of the pot", "Cheap pressure on a harmless board"],
      ["Half of the pot", "A solid default"],
      ["Two thirds or more", "Strong hands, when others may be drawing"],
      ["Check", "When you have no reason to bet"],
    ],
  },

  quiz: [
    {
      question: "Nobody has bet. You do not want to put chips in. What do you do?",
      options: ["Fold", "Check", "Call"],
      answer: 1,
      explanation: "Checking is free. Never fold when you can check.",
    },
    {
      question: "Someone bets 10. What is the smallest full raise in no-limit?",
      options: ["To 11", "To 15", "To 20"],
      answer: 2,
      explanation: "The raise must add at least as much as the last bet, so 10 more, to 20.",
    },
  ],

  exercise: { title: "What does each move do?", intro: "Try every button. You see what it costs, and what happens next." },
} satisfies Lesson;
