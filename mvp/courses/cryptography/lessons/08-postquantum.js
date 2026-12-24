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
  pill,
  tile,
} from '../../../app/kit/drawing.js';
import { keyIcon, latticePoints, lock } from '../drawing.js';
import exercise from '../exercises/08-postquantum.js';

export default {
  id: 'postquantum',
  flag: 'S',
  name: 'New locks, and AI',
  summary: 'Post-quantum cryptography, what AI changes, and what to do now.',

  scenes: [
    {
      title: 'New puzzles, same computers',
      sentences: [
        'The answer to quantum computers is not a quantum lock. It is new maths.',
        'Post-quantum cryptography runs on the phone and laptop you have now.',
        'It swaps the old puzzles for ones where nobody has found a quantum shortcut.',
      ],
      draw: () =>
        at(
          1,
          box(50, 60, 130, 84, NAVY, { stroke: WHITE, strokeWidth: 5 }) +
            `<path d="M34 152h162l12 14H22z" fill="${WHITE}"/>` +
            lock(92, 66, false) +
            label(115, 196, 'your laptop'),
        ) +
        at(
          2,
          pill(340, 66, 220, 'splitting numbers', RED, WHITE) +
            `<path d="M226 66H454" stroke="${WHITE}" stroke-width="4"/>` +
            arrow(340, 88, 340, 116) +
            pill(340, 140, 220, 'points in a lattice') +
            label(340, 190, 'no known shortcut', { size: 20 }),
        ),
    },
    {
      title: 'Lost in a lattice',
      sentences: [
        'The main new puzzle is about grids of points, called lattices.',
        'I drop a cross somewhere between the points. Which point is closest? In a flat picture, your eyes see it at once.',
        'Now imagine the same grid in hundreds of dimensions. No known method finds it in useful time, not even a quantum one.',
      ],
      draw: () =>
        latticePoints((x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="${WHITE}"/>`) +
        at(1, `<path d="M234 109l18 18m0-18l-18 18" stroke="${RED}" stroke-width="7"/>`, { effect: 'pop' }) +
        at(1, `<circle cx="232" cy="108" r="13" fill="none" stroke="${YELLOW}" stroke-width="4"/>`, {
          delay: 2600,
        }) +
        at(
          2,
          box(130, 176, 220, 46, NAVY) +
            label(240, 206, 'hundreds of dimensions', { size: 20, fill: YELLOW }),
        ),
    },
    {
      title: 'Hide it with small errors',
      sentences: [
        'Here is the same puzzle as school equations. Two apples plus three pears cost thirteen. You can solve that with enough lines.',
        'Now I add a small random error to every line. Thirteen becomes fourteen. Nine becomes eight.',
        'The neat solution falls apart. With hundreds of unknowns, the secret is buried.',
        'This is called learning with errors, and it is behind most of the new standards.',
      ],
      draw: () =>
        [
          ['2a + 3b', 13, 14],
          ['3a + 1b', 9, 8],
          ['1a + 4b', 14, 15],
        ]
          .map(
            ([e, v, w], i) =>
              label(60, 66 + i * 54, e + ' =', { anchor: 'start', size: 28, mono: true }) +
              at(0, tile(236, 36 + i * 54, v, WHITE, NAVY, 44), { off: 1 }) +
              at(1, tile(236, 36 + i * 54, w, RED, WHITE, 44), { delay: i * 500, effect: 'pop' }),
          )
          .join('') +
        at(
          0,
          label(380, 100, 'a = 2', { size: 28, mono: true, fill: YELLOW }) +
            label(380, 138, 'b = 3', { size: 28, mono: true, fill: YELLOW }),
          { off: 2, delay: 1500 },
        ) +
        at(
          2,
          label(380, 120, 'a = ?', { size: 28, mono: true }) +
            label(380, 158, 'b = ?', { size: 28, mono: true }),
        ) +
        at(3, label(240, 230, 'learning with errors', { size: 23, fill: YELLOW, weight: 700 })),
    },
    {
      title: 'The new standards',
      sentences: [
        'In 2024, the American standards body NIST published the first three. Learn these names.',
        'ML-KEM replaces the key exchange from lesson four.',
        'ML-DSA replaces the signatures from lesson six. SLH-DSA is a backup built only from hashes.',
        'You already use this. Many browsers combine the old curve with ML-KEM, so an attacker must break both.',
      ],
      draw: () =>
        label(110, 34, 'old', { size: 20, fill: PALE_BLUE }) +
        label(340, 34, 'new', { size: 20, fill: YELLOW }) +
        at(
          1,
          pill(110, 72, 170, 'Diffie-Hellman', NAVY, WHITE, 40) +
            arrow(202, 72, 236, 72) +
            pill(340, 72, 190, 'ML-KEM', YELLOW, NAVY, 40),
        ) +
        at(
          2,
          pill(110, 128, 170, 'RSA signatures', NAVY, WHITE, 40) +
            arrow(202, 128, 236, 128) +
            pill(340, 128, 190, 'ML-DSA', YELLOW, NAVY, 40) +
            pill(340, 180, 190, 'SLH-DSA (backup)', WHITE, NAVY, 40),
        ) +
        at(3, label(240, 236, 'in browsers: X25519 + ML-KEM', { size: 21, weight: 700 })),
    },
    {
      title: 'Does AI break encryption?',
      sentences: [
        'What about AI? Good news first. AI does not undo the maths. There is no known AI attack on AES or on proper RSA.',
        'What it does change is everything around the maths. It writes convincing scam messages, and copies voices.',
        'It also helps people find bugs faster, both attackers and defenders.',
        'Most real break-ins go around the lock, through a stolen password, a tricked person, or old software.',
      ],
      draw: () =>
        lock(66, 74, false) +
        label(90, 164, 'the maths', { size: 20 }) +
        at(0, pill(90, 196, 100, 'holds'), { delay: 2500 }) +
        ['scam messages', 'copied voices', 'faster bug hunting']
          .map((t, i) =>
            at(i < 2 ? 1 : 2, pill(340, 54 + i * 52, 200, t, RED, WHITE, 40), { delay: i === 1 ? 1500 : 0 }),
          )
          .join('') +
        at(
          3,
          `<path d="M34 128C10 40 150 14 226 40" fill="none" stroke="${YELLOW}" stroke-width="4" stroke-dasharray="7 7"/>` +
            label(340, 220, 'attackers walk around the lock', { size: 18, fill: YELLOW }),
        ),
    },
    {
      title: 'What you can do now',
      sentences: [
        'So, what should you do? As a person: use passkeys, install updates, and call back on a known number when a request feels urgent.',
        'As a developer: use trusted libraries, and never invent your own cipher.',
        'Make algorithms easy to swap, keep a list of where you use them, and turn on ML-KEM where your tools support it.',
        'You started with Caesar and ended with lattices. The idea never changed: easy with the key, hopeless without it.',
      ],
      draw: () =>
        label(120, 36, 'You', { size: 24, weight: 700 }) +
        at(
          0,
          ['passkeys', 'updates', 'call back']
            .map((t, i) => pill(120, 72 + i * 46, 180, t, WHITE, NAVY, 38))
            .join(''),
        ) +
        label(355, 36, 'Your code', { size: 24, weight: 700, fill: YELLOW }) +
        at(1, pill(355, 72, 200, 'trusted libraries', YELLOW, NAVY, 38)) +
        at(
          2,
          pill(355, 118, 200, 'easy to swap', YELLOW, NAVY, 38) +
            pill(355, 164, 200, 'turn on ML-KEM', YELLOW, NAVY, 38),
        ) +
        at(3, keyIcon(150, 208) + label(222, 228, 'easy with the key', { anchor: 'start', size: 21 })),
    },
  ],

  code: {
    note: 'Node 24.7 or newer includes ML-KEM. In production, prefer TLS that already combines it with X25519.',
    source: `import { generateKeyPairSync, encapsulate, decapsulate } from "node:crypto";\n\nconst bob = generateKeyPairSync("ml-kem-768");\n// Alice makes a shared key, plus a locked copy for Bob\nconst { sharedKey, ciphertext } = encapsulate(bob.publicKey);\n// Bob opens the locked copy and gets the same sharedKey\nconst same = decapsulate(bob.privateKey, ciphertext);`,
  },

  quiz: [
    {
      question: 'What do you need to run post-quantum cryptography?',
      options: ['A quantum computer', 'An ordinary computer', 'A special network card'],
      answer: 1,
      explanation: 'It is ordinary software, built on different maths.',
    },
    {
      question: 'A caller who sounds like your boss urgently wants a code. What do you do?',
      options: [
        'Hang up and call back on a known number',
        'Send it, you know the voice',
        'Ask them to prove they are human',
      ],
      answer: 0,
      explanation: 'Voices can be copied. A second channel that you choose is much harder to fake.',
    },
  ],

  exercise,
};
