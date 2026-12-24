import { CourseCategories, CourseIds, type Course } from "@/features/courses/interfaces/courses.interfaces";
import { cardFace, tableRail } from "@/features/courses/content/texas-holdem/drawing";
import { texasHoldemLessons } from "@/features/courses/content/texas-holdem/lessons";
import { texasHoldemVoice } from "@/features/courses/content/texas-holdem/voice-index";

export const texasHoldemCourse: Course = {
  id: CourseIds.TEXAS_HOLDEM,
  category: CourseCategories.GAMES_AND_STRATEGY,
  name: "Texas Hold'em from zero",
  summary: "The most popular form of poker: the hands, the rounds, the odds, and how good players think.",
  intro: "Seven short lessons with voice. No card experience needed. The seven cards are a puzzle.",
  finishedText:
    "You watched all seven lessons. Look at the seven cards at the top: the best five are a royal flush, the hand that nothing beats.",
  lastLessonText: "That was the last lesson. Can you find the best five of the seven cards at the top?",
  credits:
    "Everything here uses play chips. Poker for money is gambling: it has an age limit, and it is not legal everywhere. The odds come from exact counting, or from simulation in your browser.",

  lessonIcon: ({ icon }) => `<svg class="card-icon" viewBox="0 0 44 62" aria-hidden="true">${cardFace(icon)}</svg>`,
  backdrop: tableRail,
  foreground: "",

  lessons: texasHoldemLessons,
  voice: texasHoldemVoice,
};
