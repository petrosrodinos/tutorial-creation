import { cardFace, tableRail } from './drawing.js';
import lessons from './lessons/index.js';
import voice from './voice/index.js';

export default {
  id: 'texas-holdem', // must match the folder name
  category: 'Games and strategy',
  name: "Texas Hold'em from zero",
  summary: 'The most popular form of poker: the hands, the rounds, the odds, and how good players think.',
  intro: 'Seven short lessons with voice. No card experience needed. The seven cards are a puzzle.',
  finishedText:
    'You watched all seven lessons. Look at the seven cards at the top: the best five are a royal flush, the hand that nothing beats.',
  lastLessonText: 'That was the last lesson. Can you find the best five of the seven cards at the top?',
  credits:
    'Everything here uses play chips. Poker for money is gambling: it has an age limit, and it is not legal everywhere. The odds come from exact counting, or from simulation in your browser.',

  lessonIcon: ({ icon }) =>
    `<svg class="card-icon" viewBox="0 0 44 62" aria-hidden="true">${cardFace(icon)}</svg>`,
  backdrop: tableRail,
  foreground: '',

  lessons,
  voice,
};
