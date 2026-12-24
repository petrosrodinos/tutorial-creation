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
  tile,
} from "@/features/courses/utils/scene-drawing.utils";
import { hexToBits, sha256 } from "@/features/courses/utils/cryptography-maths.utils";

export default {
  id: "hash",
  flag: "Y",
  name: "Fingerprints",
  summary: "Hash functions: how data gets a fingerprint and passwords stay safe.",

  scenes: [
    {
      title: "A blender for data",
      sentences: [
        "A hash function is like a blender for data. There is no key here.",
        "Pour in a word, a photo, or a whole film.",
        "Out comes a fingerprint that is always the same size. For the popular SHA-256, that is 256 bits.",
      ],
      draw: () =>
        `<path d="M196 70h88l-14 100h-60z" fill="${PALE_BLUE}"/><path d="M200 100h80l-10 70h-60z" fill="${RED}"/>` +
        box(200, 170, 80, 36, NAVY) +
        label(240, 194, "SHA-256", { size: 18 }) +
        ['"hi"', "photo.jpg", "film.mp4"]
          .map((w, i) =>
            at(1, pill(84, 58 + i * 52, 116, w, WHITE) + arrow(146, 58 + i * 52, 188, 76 + i * 22), {
              delay: i * 500,
            }),
          )
          .join("") +
        at(
          2,
          arrow(290, 134, 318, 134, YELLOW) +
            range(64)
              .map(
                (i) =>
                  `<rect x="${328 + (i % 8) * 16}" y="${70 + (i >> 3) * 16}" width="14" height="14" fill="${hexToBits(sha256("hi"))[i] === "1" ? YELLOW : NAVY}"/>`,
              )
              .join("") +
            label(391, 224, "256 bits, always", { fill: YELLOW }),
        ),
    },
    {
      title: "One letter changes everything",
      sentences: [
        "The same input always gives the same fingerprint.",
        "But change a single letter, and the result is completely different.",
        "About half of the 256 bits flip. Here they are, marked in red.",
      ],
      draw: () => {
        const a = hexToBits(sha256("hello")),
          b = hexToBits(sha256("hallo")),
          g = (y: number, s: string, red = false) =>
            range(256)
              .map(
                (i) =>
                  `<rect x="${92 + (i % 32) * 11.6}" y="${y + (i >> 5) * 11.6}" width="10.4" height="10.4" fill="${red && a[i] !== b[i] ? RED : s[i] === "1" ? YELLOW : NAVY}"/>`,
              )
              .join("");
        return (
          label(46, 72, "hello", { size: 21, mono: true }) +
          g(20, a) +
          at(1, label(46, 184, "hallo", { size: 21, mono: true }) + g(132, b)) +
          at(2, g(132, b, true))
        );
      },
    },
    {
      title: "No way back",
      sentences: [
        "You cannot run a hash backwards. Here is a tiny example of why.",
        "Divide by five and keep only the remainder. Seventeen leaves two.",
        "But so does seven, and twelve, and twenty two. If I only tell you two, you cannot know where I started.",
      ],
      draw: () =>
        label(240, 46, "x % 5", { size: 30, mono: true }) +
        box(360, 96, 80, 80, YELLOW) +
        label(400, 150, "2", { size: 42, fill: NAVY, weight: 700 }) +
        [
          [17, 1],
          [7, 2],
          [12, 2],
          [22, 2],
        ]
          .map(([v, n], i) =>
            at(
              n,
              tile(40, 62 + i * 45, v, n === 1 ? WHITE : PALE_BLUE, NAVY, 38) +
                arrow(86, 81 + i * 45, 350, 118 + i * 11, n === 1 ? WHITE : PALE_BLUE),
              { delay: n === 2 ? i * 500 : 0 },
            ),
          )
          .join("") +
        at(2, label(240, 246, "which one was it?", { size: 21, fill: YELLOW }), { delay: 2200 }),
    },
    {
      title: "Storing passwords",
      sentences: [
        "This is how a careful website stores your password. It saves the fingerprint, never the password itself.",
        "When you log in, it hashes what you typed, and compares the two.",
        "Attackers fight back by hashing long lists of common passwords. So sites mix in a random value for each user, called a salt.",
        "They also pick a deliberately slow hash, such as Argon2, so that every guess is expensive.",
      ],
      draw: () =>
        letter(20, 50, 120, "tr0ub4dor") +
        at(2, label(80, 118, "+ salt 9f3c", { size: 19, fill: YELLOW, mono: true })) +
        arrow(146, 67, 180, 67) +
        box(186, 44, 100, 48, RED) +
        label(236, 75, "hash") +
        arrow(290, 67, 324, 67) +
        box(330, 28, 130, 90, NAVY) +
        label(395, 54, "database", { fill: PALE_BLUE, size: 18 }) +
        label(395, 92, "e41c…07", { mono: true, size: 20 }) +
        at(1, pill(395, 150, 116, "match: let in")) +
        at(
          3,
          label(130, 194, "SHA-256") +
            box(180, 180, 6, 18, WHITE) +
            label(225, 194, "instant", { size: 18 }) +
            label(130, 230, "Argon2", { fill: YELLOW }) +
            box(180, 215, 260, 20, YELLOW),
        ),
    },
    {
      title: "Chains of fingerprints",
      sentences: [
        "Fingerprints are everywhere. They check downloads, and they name every commit you make in Git.",
        "Put the fingerprint of one block inside the next, and you get a chain.",
        "Change an old block, and every fingerprint after it stops matching. That is the core idea behind Git history and blockchains.",
      ],
      draw: () =>
        range(3)
          .map((i) =>
            at(
              i ? 1 : 0,
              box(22 + i * 152, 64, 132, 116, WHITE) +
                label(88 + i * 152, 92, ["first", "second", "third"][i], {
                  fill: NAVY,
                  size: 20,
                  weight: 700,
                }) +
                label(88 + i * 152, 124, "before: " + ["none", "a17", "c08"][i], {
                  fill: "#3a4a75",
                  size: 18,
                }) +
                pill(88 + i * 152, 156, 106, "hash " + ["a17", "c08", "5e2"][i]) +
                (i ? arrow(4 + i * 152, 122, 19 + i * 152, 122) : ""),
              { delay: i * 500 },
            ),
          )
          .join("") +
        at(
          2,
          pill(88, 156, 106, "hash f93", RED, WHITE) +
            [1, 2]
              .map((i) =>
                at(2, `<path d="M${-2 + i * 152} 108l22 28m0-28l-22 28" stroke="${RED}" stroke-width="7"/>`, {
                  delay: i * 700,
                }),
              )
              .join("") +
            label(240, 224, "one edit breaks every link after it", { size: 21, fill: YELLOW }),
        ),
    },
  ],

  code: {
    note: "For files, use SHA-256. For passwords, use a slow password hash from a maintained library.",
    source: `import argon2 from "argon2";\n\nconst stored = await argon2.hash(password); // adds the salt for you\nconst ok = await argon2.verify(stored, typedPassword);`,
  },

  quiz: [
    {
      question: "Can you decrypt a hash?",
      options: ["Yes, with the right key", "No, you can only guess inputs and compare", "Only with a quantum computer"],
      answer: 1,
      explanation: "There is no key and no way back. Attackers can only guess inputs.",
    },
    {
      question: "What does a salt achieve?",
      options: ["It hides the password length", "It makes hashing faster", "Two users with the same password get different hashes"],
      answer: 2,
      explanation: "So one precomputed list no longer works against everybody at once.",
    },
  ],

  exercise: { title: "Compare two fingerprints", intro: "Change one character on the right and count how many of the 256 bits flip." },
} satisfies Lesson;
