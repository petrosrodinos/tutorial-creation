import { CourseCategories, CourseIds, type Course } from "@/features/courses/interfaces/courses.interfaces";
import { farSea, nearSea } from "@/features/courses/content/cryptography/drawing";
import { flagIcon } from "@/features/courses/content/cryptography/flags";
import { cryptographyLessons } from "@/features/courses/content/cryptography/lessons";
import { cryptographyVoice } from "@/features/courses/content/cryptography/voice-index";

export const cryptographyCourse: Course = {
  id: CourseIds.CRYPTOGRAPHY,
  category: CourseCategories.COMPUTERS_AND_SECURITY,
  name: "Cryptography from zero",
  summary: "How secrets are kept, from Caesar to post-quantum locks, and what quantum computers and AI really change.",
  intro: "Eight short lessons with voice. No maths needed. The flags spell a word.",
  finishedText: "You watched all eight lessons. The flags at the top spell KEYWORDS in the international signal alphabet.",
  lastLessonText: "That was the last lesson. Watch all eight to reveal the word in the flags.",
  credits:
    'The examples use tiny numbers for learning and are not secure. Quantum estimates: <a href="https://arxiv.org/pdf/2610.37839">2026 cat-qubit preprint</a>. Standards: <a href="https://csrc.nist.gov/Projects/post-quantum-cryptography">NIST</a>.',

  lessonIcon: flagIcon,
  backdrop: farSea,
  foreground: nearSea,

  lessons: cryptographyLessons,
  voice: cryptographyVoice,
  pronunciation: {
    KHOOR: "K, H, O, O, R",
    XOR: "ex-or",
    3233: "thirty-two thirty-three",
    "ML-KEM": "M L Kem",
    "ML-DSA": "M L D S A",
    "SLH-DSA": "S L H D S A",
    Argon2: "Argon two",
    "SHA-256": "shah two fifty-six",
    NIST: "nist",
  },
};
