import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { NAVY, PALE_BLUE, RED, WHITE, YELLOW, arrow, at, box, label, pill } from "@/features/courses/utils/scene-drawing.utils";
import { eve, ship } from "@/features/courses/content/cryptography/drawing";

export default {
  id: "signatures",
  flag: "R",
  name: "Proving who you are",
  summary: "Signatures, certificates, and what the browser padlock means.",

  scenes: [
    {
      title: "Who really sent this?",
      sentences: [
        "Secrecy is only half of the story. Bob receives a message that says: send the gold to harbour nine.",
        "Did it come from Alice, or did Eve write it?",
        "Alice needs a signature that only she can make, but that everyone can check.",
      ],
      draw: () =>
        ship(356, 236, "Bob", "#1f7ae0") +
        ship(20, 236, "Alice") +
        box(130, 44, 220, 76, WHITE) +
        label(240, 76, "Send the gold", { fill: NAVY, size: 22 }) +
        label(240, 104, "to harbour 9", { fill: NAVY, size: 22 }) +
        at(1, eve(190) + label(240, 166, "from whom?", { size: 24, fill: YELLOW })) +
        at(
          2,
          `<circle cx="340" cy="118" r="25" fill="${RED}"/><path d="M329 118l8 9 15-18" fill="none" stroke="${WHITE}" stroke-width="5"/>`,
          { effect: "pop" },
        ),
    },
    {
      title: "Turn the keys around",
      sentences: [
        "The trick is to use the key pair the other way round.",
        "Alice signs with her private key. Nobody else has it, so nobody else can make that signature.",
        "Everyone can verify it with her public key.",
      ],
      draw: () =>
        label(140, 50, "Encrypting", { size: 24, weight: 700 }) +
        label(350, 50, "Signing", { size: 24, weight: 700, fill: YELLOW }) +
        `<path d="M245 26V220" stroke="${PALE_BLUE}" stroke-width="2"/>` +
        pill(140, 100, 170, "public key locks", WHITE) +
        pill(140, 160, 170, "private key opens", NAVY, WHITE) +
        at(1, pill(350, 100, 170, "private key signs")) +
        at(2, pill(350, 160, 170, "public key checks", NAVY, WHITE)),
    },
    {
      title: "Signing step by step",
      sentences: [
        "First, Alice takes the fingerprint of the message, using a hash.",
        "She signs that short fingerprint with her private key, and attaches the result.",
        "Bob makes his own fingerprint of what arrived, and checks it against the signature. They match.",
        "If Eve changes one letter on the way, the fingerprints no longer match, and Bob throws it away.",
      ],
      draw: () =>
        box(20, 30, 120, 50, WHITE) +
        label(80, 62, "message", { fill: NAVY }) +
        at(0, arrow(146, 55, 176, 55) + box(182, 30, 110, 50, NAVY) + label(237, 62, "hash a17")) +
        at(1, arrow(298, 55, 328, 55) + box(334, 30, 126, 50, RED) + label(397, 62, "signature")) +
        at(
          2,
          arrow(80, 86, 80, 134) +
            box(20, 142, 120, 50, NAVY) +
            label(80, 174, "hash a17") +
            arrow(397, 86, 397, 134) +
            box(334, 142, 126, 50, NAVY) +
            label(397, 174, "signed a17") +
            at(2, pill(237, 167, 110, "match"), { off: 3 }),
        ) +
        at(3, box(20, 142, 120, 50, RED) + label(80, 174, "hash 6bd") + pill(237, 167, 130, "no match", WHITE, "#b3121b")),
    },
    {
      title: "Who vouches for the key?",
      sentences: [
        "One gap is left. Eve could hand Bob her own key, and claim it belongs to Alice.",
        "So we ask someone trusted to vouch for it. That is a certificate authority.",
        "It checks who controls the website, and signs a small file saying: this key belongs to this name.",
        "Your browser comes with a list of authorities it already trusts.",
      ],
      draw: () =>
        at(
          1,
          box(20, 60, 140, 86, RED) +
            label(90, 98, "Certificate", { size: 21, weight: 700 }) +
            label(90, 124, "authority", { size: 21, weight: 700 }),
        ) +
        at(
          2,
          arrow(168, 103, 196, 103) +
            box(204, 40, 156, 130, WHITE) +
            label(282, 72, "example.com", { fill: NAVY, size: 21, weight: 700 }) +
            label(282, 102, "key: 8f2c…", { fill: NAVY, mono: true, size: 18 }) +
            pill(282, 140, 110, "signed", YELLOW),
        ) +
        at(
          3,
          arrow(366, 103, 388, 103) +
            box(394, 72, 72, 62, NAVY) +
            label(430, 100, "your", { size: 18 }) +
            label(430, 122, "browser", { size: 18 }),
        ) +
        at(0, label(240, 216, "Is this key really hers?", { size: 22 })),
    },
    {
      title: "Everything together: HTTPS",
      sentences: [
        "Now you can understand the padlock in your browser, step by step.",
        "First, your browser and the website agree on a fresh key, in public, as in lesson four.",
        "Then the website proves who it is, with a certificate and a signature.",
        "From then on, everything travels under a fast symmetric cipher, such as AES.",
        "Every tool from this course, in a fraction of a second.",
      ],
      draw: () =>
        label(62, 34, "browser", { weight: 700 }) +
        label(418, 34, "website", { weight: 700 }) +
        `<path d="M62 46V236M418 46V236" stroke="${PALE_BLUE}" stroke-width="4"/>` +
        at(1, arrow(70, 74, 408, 74) + arrow(410, 88, 72, 88) + pill(240, 81, 230, "agree on a key", WHITE)) +
        at(2, arrow(410, 140, 72, 140) + pill(240, 140, 230, "certificate + signature", RED, WHITE)) +
        at(3, arrow(70, 192, 408, 192, YELLOW) + arrow(410, 206, 72, 206, YELLOW) + pill(240, 199, 230, "AES from now on")) +
        at(4, label(240, 246, "that is TLS, the S in HTTPS", { size: 20, fill: YELLOW })),
    },
  ],

  code: {
    note: "Ed25519 signatures. Always check the result, and reject the message when it is false.",
    source: `import { generateKeyPairSync, sign, verify } from "node:crypto";\n\nconst alice = generateKeyPairSync("ed25519");\nconst msg = Buffer.from("Send the gold to harbour 9");\nconst sig = sign(null, msg, alice.privateKey);\nconst ok = verify(null, msg, alice.publicKey, sig); // true`,
  },

  quiz: [
    {
      question: "Which key makes a signature?",
      options: ["The sender's private key", "The sender's public key", "The receiver's public key"],
      answer: 0,
      explanation: "Only the sender has it, so only the sender could have signed.",
    },
    {
      question: "What does the browser padlock promise?",
      options: ["The site is honest", "The connection is private and goes to that domain", "The site has no bugs"],
      answer: 1,
      explanation: "A scam site can have a padlock too. It proves the address, not the intentions.",
    },
  ],

  exercise: { title: "Catch the forger", intro: "Alice signed the first text. Edit what arrives and watch Bob's check fail." },
} satisfies Lesson;
