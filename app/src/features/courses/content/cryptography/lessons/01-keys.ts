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
  move,
  pill,
  range,
  tile,
  tiles,
} from "@/features/courses/utils/scene-drawing.utils";
import { eve, keyIcon, lock, ship } from "@/features/courses/content/cryptography/drawing";
import { caesar, hexToBits, sha256 } from "@/features/courses/utils/cryptography-maths.utils";

export default {
  id: "keys",
  flag: "K",
  name: "Secrets and keys",
  summary: "What encryption is, and why the key matters more than the method.",

  scenes: [
    {
      title: "Alice, Bob and Eve",
      sentences: [
        "Two ships want to talk. Call them Alice and Bob.",
        "Everything they send crosses open water, so a spy called Eve can read all of it.",
        "Cryptography is the craft of sending messages that Eve can copy, but cannot understand.",
      ],
      draw: () =>
        ship(20, 236, "Alice") +
        ship(356, 236, "Bob", "#1f7ae0") +
        at(1, eve(190)) +
        move(1, 108, 0, move(2, 150, 0, letter(66, 120, 90, "HELLO")), 1600) +
        at(2, letter(324, 120, 90, "KHOOR", YELLOW) + lock(345, 52, false), { delay: 900 }),
    },
    {
      title: "Slide the alphabet",
      sentences: [
        "Here is one of the oldest tricks, used by Julius Caesar.",
        "Slide every letter forward by three. H becomes K. E becomes H.",
        "Do that to the whole word, and HELLO turns into KHOOR.",
        "The readable version is called plaintext. The scrambled version is called ciphertext.",
      ],
      draw: () =>
        tiles(133, 40, "HELLO", WHITE, NAVY) +
        [..."HELLO"]
          .map((c, i) =>
            at(i < 2 ? 1 : 2, arrow(152 + i * 44, 86, 152 + i * 44, 128, YELLOW) + tile(133 + i * 44, 136, caesar(c, 3), YELLOW, NAVY), {
              delay: (i % 3) * 500,
            }),
          )
          .join("") +
        at(1, label(60, 114, "+3", { size: 34, fill: YELLOW, weight: 700 })) +
        at(3, label(420, 66, "plaintext", { size: 20 }) + label(420, 162, "ciphertext", { size: 20, fill: YELLOW })),
    },
    {
      title: "Method and key",
      sentences: [
        "The method, sliding letters, is called the cipher.",
        "The secret number, three, is called the key.",
        "As a developer, think of a function. The cipher is the code, and the key is one private argument.",
      ],
      draw: () =>
        box(120, 60, 240, 110, NAVY, { radius: 8 }) +
        label(240, 104, "cipher", { size: 28, weight: 700 }) +
        label(240, 134, "slide the letters", { size: 19, fill: PALE_BLUE }) +
        at(1, keyIcon(212, 8) + label(292, 28, "= 3", { size: 24, fill: YELLOW }) + arrow(240, 38, 240, 58, YELLOW)) +
        at(
          2,
          letter(16, 98, 74, "HELLO") +
            arrow(93, 115, 116, 115) +
            arrow(364, 115, 386, 115) +
            letter(390, 98, 78, "KHOOR", YELLOW) +
            label(240, 215, 'encrypt("HELLO", 3)', { size: 22, mono: true }),
        ),
    },
    {
      title: "Assume the enemy has your code",
      sentences: [
        "Now the most important rule in this whole course.",
        "Always assume the enemy knows exactly how your cipher works.",
        "Only the key has to stay secret. That is why real ciphers are published for everyone to attack.",
      ],
      draw: () =>
        label(240, 46, "What does Eve know?", { size: 26, weight: 700 }) +
        at(
          1,
          box(40, 76, 190, 130, NAVY) +
            label(135, 116, "The method", { size: 23, weight: 700 }) +
            label(135, 146, "public, on GitHub", { size: 19, fill: PALE_BLUE }) +
            pill(135, 180, 120, "she has it", WHITE),
        ) +
        at(
          2,
          box(250, 76, 190, 130, RED) +
            keyIcon(317, 92) +
            label(345, 146, "The key", { size: 23, weight: 700 }) +
            pill(345, 180, 120, "secret"),
        ),
    },
    {
      title: "Trying every key",
      sentences: [
        "So can Eve break the Caesar cipher? She knows the trick, but not the number.",
        "There are only twenty five useful shifts, so she simply tries them all.",
        "One of them reads as a real word, and the secret is gone. This is called brute force.",
      ],
      draw: () =>
        letter(20, 104, 96, "KHOOR", YELLOW) +
        label(68, 162, "intercepted", { size: 18 }) +
        [1, 2, 3, 4, 5]
          .map((k, i) =>
            at(
              1,
              box(160, 22 + i * 44, 280, 37, NAVY) +
                label(212, 47 + i * 44, "shift " + k, { size: 18, fill: PALE_BLUE }) +
                label(350, 47 + i * 44, caesar("KHOOR", -k), { size: 21, mono: true }),
              { delay: i * 350 },
            ),
          )
          .join("") +
        at(
          2,
          box(160, 110, 280, 37, YELLOW) +
            label(212, 135, "shift 3", { size: 18, fill: NAVY }) +
            label(350, 135, "HELLO", { size: 21, mono: true, fill: NAVY, weight: 700 }),
          { effect: "pop" },
        ),
    },
    {
      title: "Make the pile of keys enormous",
      sentences: [
        "The cure is more possible keys. A lot more.",
        "A modern key is often 128 bits. Picture 128 coin flips in a row.",
        "Every extra bit doubles the number of keys, so the total has thirty nine digits.",
        "Even at a trillion guesses every second, trying them all would take about ten billion billion years.",
      ],
      draw: () =>
        at(0, label(90, 60, "Caesar", { size: 21 }) + label(90, 96, "25 keys", { size: 25, weight: 700 })) +
        at(
          1,
          label(310, 60, "128-bit key", { size: 21, fill: YELLOW }) +
            range(128)
              .map(
                (i) =>
                  `<circle cx="${180 + (i % 16) * 17}" cy="${82 + (i >> 4) * 14}" r="5" fill="${hexToBits(sha256("coin flips"))[i] === "1" ? YELLOW : WHITE}"/>`,
              )
              .join(""),
        ) +
        at(
          2,
          label(240, 212, "340,282,366,920,938,463,463,", { size: 19, mono: true }) +
            label(240, 236, "374,607,431,768,211,456", { size: 19, mono: true }),
        ) +
        at(
          3,
          label(90, 142, "10 billion", { size: 21, fill: YELLOW, weight: 700 }) +
            label(90, 166, "billion years", { size: 21, fill: YELLOW, weight: 700 }),
        ),
    },
  ],

  code: {
    note: "Randomness is where keys come from. Use the crypto generator, never Math.random(), whose output can be predicted.",
    source: `// a 128-bit key: 16 random bytes\nconst key = crypto.getRandomValues(new Uint8Array(16));`,
  },

  quiz: [
    {
      question: "Eve gets a copy of your encryption source code. With a good cipher, what happens?",
      options: ["Everything must be re-encrypted", "Nothing, as long as the key is secret", "She can work out the key from the code"],
      answer: 1,
      explanation: "A good cipher is safe even when its method is public. Only the key is secret.",
    },
    {
      question: "You add one bit to a key. How many more keys must Eve try?",
      options: ["One more", "Ten percent more", "Twice as many"],
      answer: 2,
      explanation: "Each bit doubles the total. That is why key sizes that look small are so strong.",
    },
  ],

  exercise: {
    title: "Break a Caesar cipher",
    intro: "Write something and choose a key. Then look at it as Eve: one of the 25 lines gives you away.",
  },
} satisfies Lesson;
