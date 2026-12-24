import { farSea, nearSea } from './drawing.js';
import { flagIcon } from './flags.js';
import lessons from './lessons/index.js';
import voice from './voice/index.js';

export default {
  id: 'cryptography', // must match the folder name
  category: 'Computers and security',
  name: 'Cryptography from zero',
  summary:
    'How secrets are kept, from Caesar to post-quantum locks, and what quantum computers and AI really change.',
  intro: 'Eight short lessons with voice. No maths needed. The flags spell a word.',
  finishedText:
    'You watched all eight lessons. The flags at the top spell KEYWORDS in the international signal alphabet.',
  lastLessonText: 'That was the last lesson. Watch all eight to reveal the word in the flags.',
  credits:
    'The examples use tiny numbers for learning and are not secure. Quantum estimates: <a href="https://arxiv.org/pdf/2610.37839">2026 cat-qubit preprint</a>. Standards: <a href="https://csrc.nist.gov/Projects/post-quantum-cryptography">NIST</a>.',

  lessonIcon: flagIcon,
  backdrop: farSea,
  foreground: nearSea,

  lessons,
  voice,
  /** How the narrator should read words that look different from how they sound. */
  pronunciation: {
    KHOOR: 'K, H, O, O, R',
    XOR: 'ex-or',
    3233: 'thirty-two thirty-three',
    'ML-KEM': 'M L Kem',
    'ML-DSA': 'M L D S A',
    'SLH-DSA': 'S L H D S A',
    Argon2: 'Argon two',
    'SHA-256': 'shah two fifty-six',
    NIST: 'nist',
  },
};
