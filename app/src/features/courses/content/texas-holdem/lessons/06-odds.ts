import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { WHITE, YELLOW, at, box, label } from "@/features/courses/utils/scene-drawing.utils";
import { CARD_RED, DARK, MINT, card, cardRow, highlight, tag } from "@/features/courses/content/texas-holdem/drawing";

export default {
  id: "poker-odds",
  icon: "7d",
  name: "Odds without fear",
  summary: "Count your outs, use one shortcut, and know when a call is worth it.",

  scenes: [
    {
      title: "Counting outs",
      sentences: [
        "Poker maths is mostly counting. A card that would complete your hand is called an out.",
        "You hold two hearts, and there are two more on the flop. One more heart gives you a flush.",
        "There are thirteen hearts in the deck. You can see four of them.",
        "Thirteen minus four is nine. You have nine outs.",
      ],
      draw: () =>
        cardRow(60, 16, ["Ah", "7h"]) +
        cardRow(270, 16, ["Kh", "8s", "3h"]) +
        label(107, 100, "yours", { size: 18, fill: MINT }) +
        label(341, 100, "flop", { size: 18, fill: MINT }) +
        at(1, highlight(58, 14) + highlight(107, 14) + highlight(268, 14) + highlight(366, 14)) +
        at(2, [..."AK73"].map((r, i) => card(50 + i * 28, 122, r + "h", 0.55)).join("") + label(104, 180, "4 seen", { size: 19 })) +
        at(
          3,
          [..."QJT986542"].map((r, i) => at(3, card(180 + i * 28, 122, r + "h", 0.55), { delay: i * 180 })).join("") +
            label(304, 180, "9 outs", { size: 21, fill: YELLOW, weight: 700 }) +
            label(240, 226, "13 − 4 = 9", { size: 26, weight: 700 }),
        ),
    },
    {
      title: "The rule of two and four",
      sentences: [
        "Now turn outs into a chance. With one card to come, multiply your outs by two.",
        "Nine times two is eighteen percent. The exact answer is about twenty, so that is close enough.",
        "If you will certainly see two more cards, multiply by four instead. Nine times four is thirty six. The exact answer is thirty five.",
        "Use times four only when no more betting can happen, for example after an all-in on the flop.",
      ],
      draw: () =>
        at(0, label(120, 40, "one card to come", { size: 21 }) + label(120, 84, "9 × 2", { size: 34, weight: 700 })) +
        at(
          1,
          label(120, 128, "= 18%", { size: 34, weight: 700, fill: YELLOW }) + label(120, 162, "exact: 19.6%", { size: 19, fill: MINT }),
        ) +
        `<path d="M240 24V180" stroke="${MINT}" stroke-width="2"/>` +
        at(
          2,
          label(355, 40, "two cards to come", { size: 21 }) +
            label(355, 84, "9 × 4", { size: 34, weight: 700 }) +
            label(355, 128, "= 36%", { size: 34, weight: 700, fill: YELLOW }) +
            label(355, 162, "exact: 35.0%", { size: 19, fill: MINT }),
        ) +
        at(3, tag(355, 208, 220, "only after an all-in", WHITE)),
    },
    {
      title: "The price of a call",
      sentences: [
        "So is it worth calling? Compare your chance with the price.",
        "The pot has eighty chips, and Ben bets twenty. You must pay twenty to continue.",
        "If you call, the pot becomes one hundred and twenty. Twenty of that is yours.",
        "Twenty out of one hundred and twenty is one sixth, or about seventeen percent. That is your price. It is called pot odds.",
      ],
      draw: () =>
        at(
          1,
          box(40, 34, 266, 50, WHITE, { radius: 3 }) +
            label(173, 67, "pot 80", { fill: DARK, weight: 700, size: 22 }) +
            box(308, 34, 65, 50, CARD_RED, { radius: 3 }) +
            label(340, 67, "20", { weight: 700, size: 22 }) +
            label(340, 108, "Ben", { size: 19 }),
        ) +
        at(
          2,
          box(375, 34, 65, 50, YELLOW, { radius: 3 }) +
            label(407, 67, "20", { fill: DARK, weight: 700, size: 22 }) +
            label(407, 108, "you", { size: 19, fill: YELLOW }) +
            `<path d="M40 120v10h400v-10" fill="none" stroke="${MINT}" stroke-width="3"/>` +
            label(240, 158, "120 in total", { size: 22 }),
        ) +
        at(3, label(240, 216, "20 ÷ 120 ≈ 17%", { size: 34, weight: 700, fill: YELLOW })),
    },
    {
      title: "Call or fold?",
      sentences: [
        "The rule is simple. If your chance is higher than the price, call.",
        "Your flush comes about twenty percent of the time. The price is seventeen. So calling is right.",
        "Now imagine Ben bets eighty instead. You pay eighty, into a total of two hundred and forty. The price is one third.",
        "Twenty percent is less than thirty three. So you fold.",
      ],
      draw: () => {
        const bar = (n: number, y: number, v: number, f: string, t: string) =>
          at(
            n,
            box(150, y, v * 5, 32, f, { radius: 3 }) +
              label(158 + v * 5, y + 23, v + "%", { anchor: "start", size: 21, weight: 700 }) +
              label(140, y + 23, t, { anchor: "end", size: 20 }),
          );
        return (
          label(240, 32, "chance above price? Call.", { size: 23, weight: 700 }) +
          bar(1, 50, 20, YELLOW, "your chance") +
          bar(1, 88, 17, WHITE, "price") +
          at(1, tag(420, 85, 80, "call"), { delay: 3500 }) +
          bar(2, 148, 20, YELLOW, "your chance") +
          bar(2, 186, 33, CARD_RED, "price") +
          at(3, tag(420, 183, 80, "fold", CARD_RED, WHITE))
        );
      },
    },
    {
      title: "Think in thousands",
      sentences: [
        "Here is the hard part. A correct call like this still loses, about four times out of five.",
        "This line shows one simulated player making that same good call a thousand times. It dips, it stalls, and over time it climbs.",
        "Luck decides a single hand. Good decisions decide the long run.",
        "So judge your choice, not the result.",
      ],
      draw: () => {
        let x = 11,
          sum = 0;
        const rnd = () => (x = (x * 48271) % 2147483647) / 2147483647,
          pts = [0];
        for (let i = 1; i <= 1000; i++) {
          sum += rnd() < 9 / 46 ? 100 : -20;
          if (i % 8 === 0) pts.push(sum);
        }
        const hi = Math.max(...pts),
          lo = Math.min(...pts),
          Yy = (v: number) => 214 - ((v - lo) / (hi - lo)) * 172;
        return (
          `<path d="M50 26V218H450" fill="none" stroke="${MINT}" stroke-width="2"/><path d="M50 ${Yy(0)}H450" stroke="${MINT}" stroke-dasharray="5 6"/>` +
          label(44, Yy(0) + 6, "0", { anchor: "end", size: 17, fill: MINT }) +
          label(450, 240, "1,000 calls", { anchor: "end", size: 18, fill: MINT }) +
          label(58, 40, "chips won", { anchor: "start", size: 18, fill: MINT }) +
          `<clipPath id="lineclip"><rect class="wipe" data-at="1" x="48" y="0" width="406" height="250"/></clipPath><path clip-path="url(#lineclip)" d="M${pts.map((v, i) => `${(50 + i * 3.2).toFixed(1)} ${Yy(v).toFixed(1)}`).join("L")}" fill="none" stroke="${YELLOW}" stroke-width="3" stroke-linejoin="round"/>` +
          at(3, label(350, 196, "judge the choice", { size: 22, weight: 700 }))
        );
      },
    },
  ],

  tips: {
    title: "Common draws",
    note: "Chance to improve with one card to come (from turn to river).",
    rows: [
      ["Flush draw: 9 outs", "19.6%"],
      ["Open straight draw: 8 outs", "17.4%, for example 9-8-7-6"],
      ["Two higher cards: 6 outs", "13.0%, to make a top pair"],
      ["Inside straight draw: 4 outs", "8.7%, for example 9-8-6-5"],
      ["Pair to three of a kind: 2 outs", "4.3%"],
    ],
  },

  quiz: [
    {
      question: "You have eight outs and one card to come. Roughly what is your chance?",
      options: ["8%", "16%", "32%"],
      answer: 1,
      explanation: "Eight times two is sixteen. The exact figure is 17.4 percent.",
    },
    {
      question: "The pot is 50 and Ben bets 50. What price are you getting?",
      options: ["25%", "33%", "50%"],
      answer: 1,
      explanation: "You pay 50 into a total of 150, so one third.",
    },
  ],

  exercise: { title: "Should you call?", intro: "Set the situation. The page compares your chance with the price." },
} satisfies Lesson;
