import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import {
  NAVY,
  PALE_BLUE,
  RED,
  WHITE,
  YELLOW,
  arrow,
  at,
  box,
  label,
  move,
  pill,
  range,
  tile,
} from "@/features/courses/utils/scene-drawing.utils";
import { clockFace, eve, keyIcon, ship } from "@/features/courses/content/cryptography/drawing";
import { powmod } from "@/features/courses/utils/cryptography-maths.utils";

export default {
  id: "exchange",
  flag: "W",
  name: "Sharing a key in public",
  summary: "Diffie-Hellman: agreeing on a secret while the spy is listening.",

  scenes: [
    {
      title: "The delivery problem",
      sentences: [
        "Symmetric encryption has a hole in it. Alice and Bob both need the same key.",
        "If Alice simply sends the key across, Eve copies it, and every later message is open.",
        "For thousands of years there was no good answer. Then in 1976, Whitfield Diffie and Martin Hellman published one.",
      ],
      draw: () =>
        ship(20, 236, "Alice") +
        ship(356, 236, "Bob", "#1f7ae0") +
        at(1, eve(190)) +
        move(1, 260, 0, keyIcon(75, 130), 2600) +
        at(1, keyIcon(214, 180, "#ff8a8f") + label(302, 198, "copied", { size: 18 }), { delay: 1300 }) +
        at(2, label(240, 60, "1976", { size: 46, weight: 700, fill: YELLOW })),
    },
    {
      title: "Clock arithmetic",
      sentences: [
        "We need one small piece of maths, and you already use it every day.",
        "Ten o'clock, plus five hours, is three o'clock. The numbers wrap around.",
        "Programmers write that with the percent sign, and call it modulo. Fifteen modulo twelve is three.",
      ],
      draw: () =>
        clockFace(140, 125, 100) +
        `<g transform="translate(140 125)"><g class="hand" data-at="1"><path d="M0 8V-62" stroke="${RED}" stroke-width="7" stroke-linecap="round"/></g><circle r="7" fill="${RED}"/></g>` +
        at(1, label(350, 90, "10 + 5 → 3", { size: 30, weight: 700 })) +
        at(2, label(350, 150, "15 % 12 = 3", { size: 26, mono: true, fill: YELLOW })),
    },
    {
      title: "Easy forward, hard back",
      sentences: [
        "Now take a clock with twenty three hours, and keep multiplying by five.",
        "Five, two, ten, four, twenty. The answers jump around with no visible pattern.",
        "Going forward is easy. But if I only show you the answer eight, how many times did I multiply?",
        "You have to hunt for it. With huge numbers, that hunt is hopeless for ordinary computers.",
      ],
      draw: () =>
        label(240, 38, "5 × 5 × 5 …  % 23", { size: 24, mono: true }) +
        range(10)
          .map((i) => {
            const x = 28 + (i % 5) * 88,
              y = 62 + Number(i > 4) * 84;
            return at(
              1,
              label(x + 36, y + 14, "step " + (i + 1), { size: 17, fill: PALE_BLUE }) +
                box(x, y + 22, 72, 44, WHITE) +
                label(x + 36, y + 53, powmod(5, i + 1, 23), { size: 25, fill: NAVY, weight: 700 }),
              { delay: i * 260 },
            );
          })
          .join("") +
        at(2, box(28, 168, 72, 44, YELLOW) + label(64, 199, "8", { size: 25, fill: NAVY, weight: 700 }), {
          effect: "pop",
        }) +
        at(3, label(240, 246, "answer: 6 steps, found only by searching", { size: 20, fill: YELLOW })),
    },
    {
      title: "The exchange",
      sentences: [
        "Here is the trick. Everyone, even Eve, knows the numbers five and twenty three.",
        "Alice picks a secret number, six. She multiplies by five six times on the clock, gets eight, and sends that.",
        "Bob picks his own secret, fifteen. He does the same, gets nineteen, and sends that.",
        "Eve sees eight and nineteen. But she never sees six or fifteen.",
      ],
      draw: () =>
        label(240, 34, "public: 5 and 23", { size: 21 }) +
        ship(20, 236, "Alice") +
        ship(356, 236, "Bob", "#1f7ae0") +
        at(1, pill(74, 128, 116, "secret 6", RED, WHITE)) +
        at(2, pill(406, 128, 116, "secret 15", RED, WHITE)) +
        at(1, move(1, 270, 0, tile(60, 62, 8, YELLOW, NAVY, 40), 2400)) +
        at(2, move(2, -270, 0, tile(380, 62, 19, WHITE, NAVY, 40), 2400)) +
        at(3, eve(190) + label(240, 176, "8 and 19… so what?", { size: 19 })),
    },
    {
      title: "The same number, never sent",
      sentences: [
        "Now Alice takes Bob's nineteen, and multiplies it by itself using her secret six. She gets two.",
        "Bob takes Alice's eight, and uses his secret fifteen. He also gets two.",
        "They now share a number that never crossed the water. That number becomes their key.",
      ],
      draw: () =>
        ship(20, 236, "Alice") +
        ship(356, 236, "Bob", "#1f7ae0") +
        at(0, label(120, 60, "19⁶ % 23", { size: 25, mono: true }) + arrow(120, 74, 120, 98) + tile(98, 104, 2, YELLOW, NAVY, 44)) +
        at(1, label(360, 60, "8¹⁵ % 23", { size: 25, mono: true }) + arrow(360, 74, 360, 98) + tile(338, 104, 2, YELLOW, NAVY, 44)) +
        at(
          2,
          `<path d="M150 126H330" stroke="${YELLOW}" stroke-width="3" stroke-dasharray="6 7"/>` +
            keyIcon(212, 86) +
            label(240, 160, "shared key", { fill: YELLOW }),
        ),
    },
    {
      title: "Curves instead of clocks",
      sentences: [
        "Real systems use numbers with over six hundred digits, or they swap the clock for an elliptic curve.",
        "There, you hop from point to point instead of multiplying. Counting the hops afterwards is even harder.",
        "So 256 bit curve keys are enough, and your browser uses them all day long.",
        "Remember one thing for later. A big quantum computer could solve both of these puzzles.",
      ],
      draw: () => {
        const f = (x: number) => Math.sqrt(Math.max(0, x ** 3 - 2 * x + 2)),
          X = (x: number) => 170 + x * 62,
          V = (y: number) => 125 - y * 27,
          xs = range(60).map((i) => -1.7692 + i * 0.079),
          pt = [
            [-1, f(-1)],
            [2.1, -f(2.1)],
            [0.3, f(0.3)],
            [1.5, f(1.5)],
            [-0.6, -f(-0.6)],
          ];
        return (
          `<path d="M${[
            ...xs
              .slice()
              .reverse()
              .map((x) => [x, f(x)]),
            ...xs.map((x) => [x, -f(x)]),
          ]
            .map(([x, y]) => `${X(x).toFixed(1)} ${V(y).toFixed(1)}`)
            .filter((s) => {
              const y = +s.split(" ")[1];
              return y > 6 && y < 246;
            })
            .join("L")}" fill="none" stroke="${WHITE}" stroke-width="4"/>` +
          pt
            .map(([x, y], i) =>
              at(
                1,
                (i
                  ? `<path d="M${X(pt[i - 1][0])} ${V(pt[i - 1][1])}L${X(x)} ${V(y)}" stroke="${YELLOW}" stroke-width="2" stroke-dasharray="4 5"/>`
                  : "") + `<circle cx="${X(x)}" cy="${V(y)}" r="8" fill="${YELLOW}"/>`,
                { delay: i * 500 },
              ),
            )
            .join("") +
          at(2, label(400, 90, "256 bits", { size: 26, weight: 700 }) + label(400, 116, "is plenty", { size: 20 })) +
          at(3, pill(400, 176, 136, "quantum: broken", RED, WHITE))
        );
      },
    },
  ],

  code: {
    note: "X25519 is the usual curve version. Both sides derive the same bytes without sending them.",
    source: `import { generateKeyPairSync, diffieHellman } from "node:crypto";\n\nconst alice = generateKeyPairSync("x25519");\nconst bob = generateKeyPairSync("x25519");\nconst secret = diffieHellman({\n  privateKey: alice.privateKey, publicKey: bob.publicKey });`,
  },

  quiz: [
    {
      question: "What is 20 % 12?",
      options: ["8", "2", "1.67"],
      answer: 0,
      explanation: "Go round the clock once, and eight hours are left over.",
    },
    {
      question: "What does Eve see during the exchange?",
      options: ["Both secret numbers", "The shared key", "Only the two mixed results"],
      answer: 2,
      explanation: "She sees 8 and 19. To go further she must undo the clock, which is the hard part.",
    },
  ],

  exercise: {
    title: "Agree on a secret",
    intro: "Move the two secret numbers. The shared key always matches. Then play Eve and hunt for Alice's secret.",
  },
} satisfies Lesson;
