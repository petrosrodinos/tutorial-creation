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
  letter,
  pill,
  range,
} from "@/features/courses/utils/scene-drawing.utils";
import { eve, wave } from "@/features/courses/content/cryptography/drawing";
import { powmod } from "@/features/courses/utils/cryptography-maths.utils";

export default {
  id: "quantum",
  flag: "D",
  name: "The quantum threat",
  summary: "What a quantum computer can break, what it cannot, and when.",

  scenes: [
    {
      title: "What a qubit is",
      sentences: [
        "An ordinary bit is like a coin lying on the table. It is heads or tails.",
        "A quantum bit, or qubit, is more like a coin that is still spinning. It is a blend of both.",
        "The moment you look, which is called measuring, it falls, and you get plain heads or tails.",
      ],
      draw: () =>
        label(110, 40, "bit", { size: 24, weight: 700 }) +
        `<circle cx="110" cy="125" r="52" fill="${WHITE}"/>` +
        label(110, 143, "1", { size: 50, fill: NAVY, weight: 700 }) +
        at(
          1,
          label(350, 40, "qubit", { size: 24, weight: 700, fill: YELLOW }) +
            `<g transform="translate(350 125)"><g class="spin"><circle r="52" fill="${YELLOW}"/>${label(-18, 14, "0", { size: 40, fill: NAVY, weight: 700 })}${label(18, 14, "1", { size: 40, fill: NAVY, weight: 700 })}</g></g>`,
        ) +
        at(2, arrow(240, 220, 300, 220) + label(170, 227, "measure", { size: 21 }) + label(350, 229, "0 or 1", { size: 25, weight: 700 })),
    },
    {
      title: "It does not try every answer",
      sentences: [
        "You may have heard that a quantum computer tries every answer at once. That is not quite right.",
        "If it did only that, measuring would hand you one random answer. Useless.",
        "The real power is that qubits behave like waves. Waves can cancel out, or add up.",
        "A good quantum algorithm makes wrong answers cancel, and the right one grow.",
      ],
      draw: () =>
        at(
          2,
          wave(48, 20, 80, 0, WHITE) +
            wave(48, 20, 80, Math.PI, PALE_BLUE) +
            arrow(240, 78, 240, 98) +
            `<path d="M40 112H443" stroke="${RED}" stroke-width="4"/>` +
            label(240, 136, "opposite waves cancel", { size: 18 }),
          { off: 3 },
        ) +
        at(2, wave(192, 34, 80, 0, YELLOW) + label(240, 250, "matching waves add up", { size: 18 }), {
          delay: 900,
          off: 3,
        }) +
        at(0, label(240, 120, "“every answer at once”", { size: 28 }), { off: 2 }) +
        at(1, `<path d="M100 112H380" stroke="${RED}" stroke-width="7"/>`, { off: 2 }) +
        at(
          3,
          range(12)
            .map((i) => {
              const h = i === 7 ? 180 : 10 + ((i * 7) % 13);
              return box(42 + i * 34, 220 - h, 26, h, i === 7 ? YELLOW : PALE_BLUE, { radius: 2 });
            })
            .join("") + label(293, 246, "right answer", { fill: YELLOW }),
        ),
    },
    {
      title: "Shor finds the rhythm",
      sentences: [
        "In 1994, Peter Shor found a puzzle that fits this perfectly. It is finding a repeating rhythm.",
        "Go back to the clock. On a clock of fifteen, keep doubling: two, four, eight, one. Then it starts again.",
        "The rhythm is four steps long, and a little school maths on that four splits fifteen into three times five.",
        "For real RSA numbers the rhythm is far too long for us to find. A quantum computer can bring it out with waves.",
      ],
      draw: () =>
        label(240, 34, "2 × 2 × 2 …  % 15", { size: 22, mono: true }) +
        range(8)
          .map((i) => {
            const v = powmod(2, i + 1, 15);
            return at(
              1,
              box(34 + i * 53, 170 - v * 13, 42, v * 13, i < 4 ? YELLOW : WHITE, { radius: 3 }) +
                label(55 + i * 53, 192, v, { size: 21, weight: 700 }),
              { delay: i * 420 },
            );
          })
          .join("") +
        at(
          2,
          `<path d="M34 204v8H235v-8" fill="none" stroke="${YELLOW}" stroke-width="3"/>` +
            label(134, 236, "repeats every 4", { fill: YELLOW }) +
            label(350, 236, "15 = 3 × 5", { size: 24, weight: 700 }),
        ),
    },
    {
      title: "What breaks, what bends",
      sentences: [
        "So a large quantum computer would break RSA, Diffie-Hellman, and elliptic curves. All of them.",
        "AES and hashes are different. They have no hidden rhythm. The best known attack, called Grover's algorithm, only speeds up guessing.",
        "It cuts a 128 bit key to about 64 bits of work, at least on paper. So use 256 bits, and you are safe again.",
      ],
      draw: () =>
        at(
          0,
          label(130, 38, "Broken", { size: 26, weight: 700 }) +
            ["RSA", "Diffie-Hellman", "Elliptic curves"]
              .map((t, i) => at(0, pill(130, 74 + i * 48, 180, t, RED, WHITE, 38), { delay: 600 + i * 500 }))
              .join(""),
        ) +
        at(
          1,
          label(350, 38, "Still standing", { size: 26, weight: 700, fill: YELLOW }) +
            ["AES", "SHA-256", "Argon2"].map((t, i) => at(1, pill(350, 74 + i * 48, 180, t, WHITE, NAVY, 38), { delay: i * 400 })).join(""),
        ) +
        at(2, label(240, 232, "fix: prefer AES-256", { size: 23, fill: YELLOW, weight: 700 })),
    },
    {
      title: "How close is it?",
      sentences: [
        "Nobody has publicly broken real RSA with a quantum computer. The machines are still too small and make too many errors.",
        "But the target keeps moving closer. In 2019, the estimate was twenty million physical qubits.",
        "In 2025, it was under one million. In 2026, one new study says about twenty three thousand, on a type of machine that has not been built at that size.",
        "These are estimates on paper, and nobody knows the date. But waiting for certainty is a bad plan.",
      ],
      draw: () =>
        label(240, 34, "Qubits needed to break RSA-2048", { size: 22, weight: 700 }) +
        (
          [
            ["2019", "20 million", 7.3, 1],
            ["2025", "under 1 million", 6, 2],
            ["2026", "about 23,000", 4.36, 2],
          ] as [string, string, number, number][]
        )
          .map(([y, t, v, n], i) =>
            at(
              n,
              label(52, 86 + i * 56, y, { size: 21 }) +
                box(86, 60 + i * 56, (v - 3) * 48, 40, i === 2 ? YELLOW : WHITE) +
                label(98 + (v - 3) * 48, 87 + i * 56, t, {
                  anchor: "start",
                  size: 19,
                  fill: i === 2 ? YELLOW : WHITE,
                }),
              { delay: i === 2 ? 3500 : 0 },
            ),
          )
          .join("") +
        at(3, label(240, 244, "log scale; paper estimates", { size: 17, fill: PALE_BLUE })),
    },
    {
      title: "Record now, read later",
      sentences: [
        "Here is why it matters today. Eve can record encrypted traffic now, even though she cannot read it.",
        "She stores it, and waits.",
        "If a big enough quantum computer arrives in ten or fifteen years, she opens everything.",
        "So secrets that must last, like health records, need new protection now, not later.",
      ],
      draw: () =>
        at(
          0,
          eve(40) +
            range(3)
              .map((i) => at(0, letter(40, 40 + i * 44, 110, ["x7Qp…", "Lm2k…", "9vRt…"][i]), { delay: i * 600 }))
              .join(""),
        ) +
        at(1, arrow(166, 100, 300, 100) + label(232, 86, "waiting", { size: 20 })) +
        at(
          2,
          label(382, 34, "one day", { fill: YELLOW, size: 21 }) +
            range(3)
              .map((i) =>
                at(2, letter(316, 50 + i * 44, 134, ["HEALTH", "BANK", "LOVE"][i], YELLOW), {
                  delay: i * 500,
                }),
              )
              .join(""),
        ) +
        at(3, label(330, 226, "protect long secrets now", { size: 21, weight: 700 })),
    },
  ],

  code: {
    note: "A first step in any codebase is finding where quantum-breakable algorithms are used.",
    source: `# search a project for algorithms Shor would break\ngit grep -nEi "rsa|ecdsa|ecdh|ed25519|x25519|secp256"`,
  },

  quiz: [
    {
      question: "Which of these does Shor's algorithm break?",
      options: ["AES-256", "RSA", "SHA-256"],
      answer: 1,
      explanation: "RSA has a hidden rhythm that waves can reveal. AES and hashes do not.",
    },
    {
      question: "Why act before quantum computers are ready?",
      options: ["Traffic recorded today can be opened later", "AES has already been broken", "Old keys stop working"],
      answer: 0,
      explanation: "Data that must stay secret for years is already at risk.",
    },
  ],

  exercise: {
    title: "Find the rhythm",
    intro: "Choose a number to split and a multiplier. The bars repeat, and the length of the repeat reveals the factors.",
  },
} satisfies Lesson;
