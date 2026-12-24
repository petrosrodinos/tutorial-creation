import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import {
  BLUE,
  NAVY,
  PALE_BLUE,
  RED,
  WHITE,
  YELLOW,
  at,
  box,
  label,
  move,
  pill,
  range,
  tile,
} from "@/features/courses/utils/scene-drawing.utils";
import { bitRow, keyIcon, pixels } from "@/features/courses/content/cryptography/drawing";
import { toBits } from "@/features/courses/utils/cryptography-maths.utils";

export default {
  id: "xor",
  flag: "E",
  name: "Flipping bits",
  summary: "XOR, one-time pads and AES: encryption with one shared key.",

  scenes: [
    {
      title: "Everything is bits",
      sentences: [
        "Computers store everything as bits: zeros and ones.",
        "The letter H is stored as the number seventy two. In binary, that is this pattern of eight bits.",
        "So to scramble a message, all we need to do is flip some of its bits.",
      ],
      draw: () =>
        tile(205, 24, "H", YELLOW, NAVY, 70) +
        at(1, label(330, 68, "= 72", { size: 28, weight: 700 }) + bitRow(134, toBits(72), WHITE, NAVY)) +
        at(
          2,
          [2, 4, 6, 7]
            .map((i, j) =>
              at(2, tile(94 + i * 37, 134, toBits(35)[i], YELLOW, NAVY, 32), {
                delay: j * 300,
                effect: "pop",
              }),
            )
            .join("") + label(240, 206, "flipped bits in yellow", { size: 18, fill: YELLOW }),
        ),
    },
    {
      title: "XOR, the flipping tool",
      sentences: [
        "The flipping tool is called XOR. You may know it from code as the caret symbol.",
        "Line up the message with a key. Where the key has a zero, leave the message bit alone.",
        "Where the key has a one, flip it.",
        "The letter H has become a hash sign. Without the key, it means nothing.",
      ],
      draw: () =>
        label(48, 48, "message", { size: 18 }) +
        bitRow(26, toBits(72), WHITE, NAVY) +
        label(48, 108, "key", { size: 18, fill: YELLOW }) +
        bitRow(86, toBits(0x6b), YELLOW, NAVY) +
        [...toBits(0x23)]
          .map((c, i) =>
            at(
              toBits(0x6b)[i] === "0" ? 1 : 2,
              tile(94 + i * 37, 156, c, toBits(0x6b)[i] === "1" ? RED : PALE_BLUE, toBits(0x6b)[i] === "1" ? WHITE : NAVY, 32),
              { delay: i * 120 },
            ),
          )
          .join("") +
        label(48, 178, "result", { size: 18 }) +
        label(424, 48, "H", { size: 24, mono: true }) +
        at(3, label(424, 180, "#", { size: 28, mono: true, fill: YELLOW })),
    },
    {
      title: "The same key undoes it",
      sentences: [
        "Now the lovely part. Take the scrambled bits, and apply the same key again.",
        "Every bit that was flipped gets flipped back. The message returns.",
        "One key both locks and unlocks. That is called symmetric encryption.",
      ],
      draw: () =>
        label(48, 48, "result", { size: 18 }) +
        bitRow(26, toBits(0x23), PALE_BLUE, NAVY) +
        at(0, label(48, 108, "key again", { size: 18, fill: YELLOW }) + bitRow(86, toBits(0x6b), YELLOW, NAVY)) +
        at(
          1,
          [...toBits(72)].map((c, i) => at(1, tile(94 + i * 37, 156, c, WHITE, NAVY, 32), { delay: i * 140 })).join("") +
            label(48, 178, "message", { size: 18 }) +
            label(424, 180, "H", { size: 28, mono: true }),
        ) +
        at(2, label(240, 228, "one shared key = symmetric", { size: 22, fill: YELLOW, weight: 700 })),
    },
    {
      title: "The unbreakable cipher",
      sentences: [
        "If the key is truly random, as long as the message, and used only once, this is a one time pad.",
        "It can never be broken. Not by any computer, quantum or otherwise, because every possible message is equally likely.",
        "But there is a catch. You must first share a secret key as long as everything you will ever say.",
      ],
      draw: () =>
        label(70, 44, "message") +
        box(130, 24, 310, 30, WHITE) +
        label(70, 88, "random key", { fill: YELLOW }) +
        box(130, 68, 310, 30, YELLOW) +
        at(
          1,
          label(240, 140, "Eve sees  X7QPA", { size: 21, mono: true }) +
            ["HELLO?", "APPLE?", "STORM?", "NEVER?"]
              .map((w, i) => at(1, pill(75 + i * 110, 176, 96, w, NAVY, WHITE), { delay: 500 + i * 350 }))
              .join(""),
        ) +
        at(2, label(240, 228, "key length = message length", { size: 21, fill: YELLOW })),
    },
    {
      title: "AES, the workhorse",
      sentences: [
        "The everyday answer is AES. It needs only a short key: 128 or 256 bits.",
        "It cuts your data into blocks of sixteen bytes, and arranges each one in a grid.",
        "Then it swaps every byte for another, using a fixed table.",
        "It slides the rows sideways, mixes up the columns, and flips bits with the key.",
        "And it repeats that ten times or more, until no trace of the original pattern is left.",
      ],
      draw: () => {
        const c = [WHITE, PALE_BLUE, YELLOW, "#ff8a8f"],
          g = (rows: (row: number, column: number) => string) =>
            `<clipPath id="aesc"><rect x="40" y="30" width="168" height="168"/></clipPath><g clip-path="url(#aesc)">` +
            range(4)
              .map((r) =>
                move(
                  3,
                  -r * 42,
                  0,
                  range(8)
                    .map((i) => tile(41 + i * 42, 31 + r * 42, rows(r, i % 4), c[i % 4], NAVY, 40))
                    .join(""),
                ),
              )
              .join("") +
            "</g>";
        return (
          at(
            1,
            g((r, i) => "HELLOFROMALICE!!"[r * 4 + i]),
            { off: 2 },
          ) +
          at(
            2,
            g((r, i) => "x7Kq2Zr9mB4wTd8p"[r * 4 + i]),
          ) +
          keyIcon(110, 4) +
          (
            [
              ["swap each byte", 2],
              ["slide the rows", 3],
              ["mix the columns", 3],
              ["XOR with the key", 3],
            ] as [string, number][]
          )
            .map(([t, n], i) =>
              at(n, box(240, 30 + i * 43, 200, 36, i == 3 ? YELLOW : NAVY) + label(340, 55 + i * 43, t, { fill: i == 3 ? NAVY : WHITE }), {
                delay: (i > 1 ? i - 1 : 0) * 900,
              }),
            )
            .join("") +
          at(4, label(240, 236, "repeat 10 to 14 times", { size: 22, fill: YELLOW, weight: 700 }))
        );
      },
    },
    {
      title: "Identical blocks leak",
      sentences: [
        "One warning. If you encrypt each block on its own, equal blocks give equal results. The picture still shows through.",
        "Real systems add a fresh starting number each time, called a nonce, so the output looks like pure noise.",
        "They also add a tamper check. In your code, that whole package is called AES GCM. Use it from a library, and never write your own.",
      ],
      draw: () =>
        pixels(20, 60, (c) => (c === "#" ? RED : c === "o" ? BLUE : WHITE)) +
        label(84, 166, "original", { size: 18 }) +
        at(
          0,
          pixels(176, 60, (c) => (c === "#" ? "#7a4bd0" : c === "o" ? "#2fb5a5" : "#c8b13a")) +
            label(240, 166, "block by block", { size: 18 }),
          { delay: 1500 },
        ) +
        at(
          1,
          pixels(
            332,
            60,
            (_, i, j) => ["#fff", YELLOW, RED, "#7a4bd0", "#2fb5a5", NAVY][(i * 37 + j * 101 + i * j * 13 + (i ^ (j * 5))) % 6],
          ) + label(396, 166, "with a nonce", { size: 18, fill: YELLOW }),
        ) +
        at(2, pill(240, 212, 260, "AES-GCM: secret + sealed")),
    },
  ],

  code: {
    note: "AES-256-GCM in the browser or Node. Never reuse the same iv (nonce) with the same key.",
    source: `const key = await crypto.subtle.generateKey(\n  { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);\nconst iv = crypto.getRandomValues(new Uint8Array(12));\nconst data = new TextEncoder().encode("HELLO");\nconst sealed = await crypto.subtle.encrypt(\n  { name: "AES-GCM", iv }, key, data);`,
  },

  quiz: [
    {
      question: "What does a key bit of 1 do in XOR?",
      options: ["Flips the message bit", "Deletes the message bit", "Leaves it alone"],
      answer: 0,
      explanation: "One means flip, zero means leave. Flipping twice restores the original.",
    },
    {
      question: "Why not use one-time pads for everything?",
      options: ["They are easy to break", "The key must be as long as the message", "They only work on text"],
      answer: 1,
      explanation: "They are perfectly secret, but sharing that much key is as hard as sharing the message.",
    },
  ],

  exercise: {
    title: "Flip the bits yourself",
    intro: "Tap the key bits. Each 1 flips the bit above it. Then see the same key bring the letter back.",
  },
} satisfies Lesson;
