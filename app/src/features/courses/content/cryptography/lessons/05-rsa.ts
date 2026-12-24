import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { NAVY, PALE_BLUE, RED, WHITE, YELLOW, arrow, at, box, label, move, pill, tile } from "@/features/courses/utils/scene-drawing.utils";
import { eve, keyIcon, lock, ship } from "@/features/courses/content/cryptography/drawing";

export default {
  id: "rsa",
  flag: "O",
  name: "Open padlocks",
  summary: "RSA: a key everyone may have, and a key only you hold.",

  scenes: [
    {
      title: "Hand out the padlock",
      sentences: [
        "Imagine Bob gives everyone an open padlock, and keeps the only key.",
        "Alice puts her message in a box, and snaps Bob's padlock shut.",
        "Now nobody can open it except Bob. Not even Alice.",
        "The padlock is Bob's public key. The thing that opens it is his private key.",
      ],
      draw: () =>
        ship(20, 236, "Alice") +
        ship(356, 236, "Bob", "#1f7ae0") +
        at(0, lock(382, 88, true), { off: 1 }) +
        at(
          1,
          move(2, 236, 0, box(46, 132, 96, 42, WHITE) + label(94, 159, "HELLO", { fill: NAVY, mono: true }) + lock(70, 76, false), 2200),
        ) +
        at(
          3,
          label(94, 60, "public: lock", { fill: YELLOW, size: 21 }) +
            label(400, 44, "private: open", { fill: YELLOW, size: 20 }) +
            keyIcon(372, 54),
        ),
    },
    {
      title: "A one-way multiplication",
      sentences: [
        "RSA builds that padlock out of prime numbers: numbers that divide only by one and themselves.",
        "Multiplying two primes is easy. Sixty one times fifty three is 3233.",
        "Now go backwards. Which two primes make 3233? You have to search.",
        "Real RSA numbers have 617 digits. No ordinary computer can split them in any useful time.",
      ],
      draw: () =>
        tile(60, 66, 61, WHITE, NAVY, 70) +
        label(155, 112, "×", { size: 32 }) +
        tile(180, 66, 53, WHITE, NAVY, 70) +
        at(
          1,
          arrow(262, 101, 304, 101, YELLOW) +
            box(314, 66, 130, 70, YELLOW) +
            label(379, 112, "3233", { size: 34, fill: NAVY, weight: 700 }),
        ) +
        at(2, arrow(379, 168, 160, 168, "#ff8a8f") + label(270, 198, "going back: search", { size: 21 })) +
        at(3, label(240, 240, "617 digits = hopeless, for now", { size: 21, fill: YELLOW })),
    },
    {
      title: "Making the keys",
      sentences: [
        "Let us build a real key pair with tiny numbers. Pick two primes, three and eleven. Multiply them to get thirty three.",
        "Take one away from each, and multiply again. Two times ten is twenty. Keep this secret.",
        "For the public number, choose three.",
        "For the private number, find one that gives a remainder of one. Three times seven is twenty one, and that is one more than twenty. So it is seven.",
      ],
      draw: () =>
        (
          [
            ["3 × 11 = 33", "the clock size", 0, NAVY, WHITE],
            ["2 × 10 = 20", "secret helper", 1, RED, WHITE],
            ["public = 3", "share it", 2, WHITE, NAVY],
            ["private = 7", "3 × 7 = 21 = 20 + 1", 3, YELLOW, NAVY],
          ] as [string, string, number, string, string][]
        )
          .map(([a, b, n, f, i], j) =>
            at(
              n,
              box(40, 14 + j * 58, 400, 50, f) +
                label(60, 47 + j * 58, a, { anchor: "start", size: 23, fill: i, weight: 700 }) +
                label(422, 46 + j * 58, b, { anchor: "end", size: 19, fill: i }),
            ),
          )
          .join(""),
    },
    {
      title: "Lock and unlock",
      sentences: [
        "Alice wants to send the number four. She raises it to the public power three. That is sixty four.",
        "On a clock of thirty three, sixty four lands on thirty one. She sends thirty one.",
        "Bob raises thirty one to his private power seven, on the same clock.",
        "And out comes four. The message is back.",
      ],
      draw: () =>
        tile(30, 34, 4, WHITE, NAVY, 60) +
        at(0, arrow(98, 64, 140, 64) + label(240, 73, "4³ = 64", { size: 28, mono: true })) +
        at(
          1,
          arrow(330, 64, 372, 64) +
            tile(384, 34, 31, YELLOW, NAVY, 60) +
            label(240, 104, "64 % 33 = 31", { size: 19, mono: true, fill: PALE_BLUE }),
        ) +
        at(2, arrow(414, 102, 414, 148) + label(256, 192, "31⁷ % 33", { size: 28, mono: true }) + arrow(370, 184, 332, 184)) +
        at(3, arrow(170, 184, 104, 184) + tile(30, 154, 4, WHITE, NAVY, 60), { effect: "pop" }),
    },
    {
      title: "Why Eve is stuck",
      sentences: [
        "Eve knows thirty three and three, because they are public. What she wants is seven.",
        "To find seven she needs the secret helper, twenty. To get twenty she must split thirty three into its primes.",
        "With thirty three, a child can do it. With 617 digits, the whole internet cannot.",
        "So all of RSA rests on one belief: that splitting big numbers is hard.",
      ],
      draw: () =>
        eve(20) +
        at(0, pill(100, 60, 130, "knows 33 and 3", WHITE)) +
        at(
          1,
          arrow(170, 60, 204, 60) +
            pill(276, 60, 136, "split 33", RED, WHITE) +
            arrow(276, 80, 276, 108) +
            pill(276, 128, 136, "find 20", NAVY, WHITE) +
            arrow(276, 148, 276, 176) +
            pill(276, 196, 136, "get 7"),
        ) +
        at(
          2,
          `<path d="M224 34l104 52m0-52l-104 52" stroke="${YELLOW}" stroke-width="8"/>` +
            label(410, 66, "stuck here", { size: 20, fill: YELLOW }),
        ),
    },
    {
      title: "How it is really used",
      sentences: [
        "RSA is slow, and it can only lock small things. So nobody encrypts a film with it.",
        "Instead, you use the padlock to protect a small random AES key.",
        "Then AES does the heavy lifting. This mix is called hybrid encryption, and it is everywhere.",
        "Real RSA also adds random padding. Never use the bare version you just saw.",
      ],
      draw: () =>
        at(
          1,
          lock(60, 46, false) +
            keyIcon(68, 122) +
            label(94, 176, "RSA locks", { size: 20 }) +
            label(94, 200, "the small key", { size: 20 }),
        ) +
        at(
          2,
          label(190, 112, "+", { size: 40 }) +
            box(230, 50, 210, 100, NAVY) +
            label(335, 96, "your 4 GB film", { size: 21 }) +
            label(335, 126, "locked with AES", { size: 19, fill: YELLOW }) +
            label(335, 188, "AES locks the data", { size: 20 }),
        ) +
        at(0, label(240, 32, "RSA alone: too slow", { size: 22 }), { off: 2 }) +
        at(3, pill(240, 232, 280, "always with padding (OAEP)", RED, WHITE)),
    },
  ],

  code: {
    note: "RSA with OAEP padding protects a small key, and that key protects the data.",
    source: `import { generateKeyPairSync, publicEncrypt, randomBytes } from "node:crypto";\n\nconst bob = generateKeyPairSync("rsa", { modulusLength: 3072 });\nconst aesKey = randomBytes(32);\nconst wrapped = publicEncrypt(\n  { key: bob.publicKey, oaepHash: "sha256" }, aesKey);`,
  },

  quiz: [
    {
      question: "You want to send Bob a secret. Which key do you use?",
      options: ["Bob's public key", "Bob's private key", "Your own private key"],
      answer: 0,
      explanation: "Lock with the receiver's public padlock. Only the receiver can open it.",
    },
    {
      question: "What would break RSA?",
      options: ["A faster internet", "A quick way to split big numbers into primes", "Publishing the public key"],
      answer: 1,
      explanation: "Hold on to this answer. It is what lesson seven is about.",
    },
  ],

  exercise: {
    title: "Build your own key pair",
    intro: "Pick two primes and a message. Your browser makes the keys, locks the number, and unlocks it again.",
  },
} satisfies Lesson;
