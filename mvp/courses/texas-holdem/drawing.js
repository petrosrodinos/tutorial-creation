// Pictures used in the poker lessons.

import { RED, WHITE, YELLOW, at, label, pill, range } from '../../app/kit/drawing.js';

export const DARK = '#062b23';
export const FELT = '#07493a';
export const MINT = '#bfe8d6';
export const CARD_RED = '#d3202b';
export const CARD_BLACK = '#14181f';
export const CHIP_BLUE = '#1450c8';

const RAIL_EDGE = 'M-900 330Q240 196 1380 330';
export const tableRail = `<path d="${RAIL_EDGE}V460H-900z" fill="#5b2f1c"/><path d="${RAIL_EDGE}" fill="none" stroke="#8a4c2e" stroke-width="7"/>`;

/* ---------- cards: 44 x 62 ---------- */

const SUIT_SHAPES = {
  h: '<path d="M12 21C3 14 1 10 2.6 6c2-4 7.4-3.500 9.400 0 2-3.500 7.400-4 9.400 0C23 10 21 14 12 21z"/>',
  d: '<path d="M12 1.500l8 10.500-8 10.500L4 12z"/>',
  s: '<path d="M12 2C5 8 2 11 2 14.500a4.800 4.800 0 0 0 8.600 2.900L9 22h6l-1.600-4.600A4.800 4.800 0 0 0 22 14.500C22 11 19 8 12 2z"/>',
  c: '<circle cx="12" cy="7" r="5"/><circle cx="6.500" cy="14" r="5"/><circle cx="17.500" cy="14" r="5"/><path d="M10.800 11h2.400L15 22H9z"/>',
};

const CARD_BACK = `<rect width="44" height="62" rx="5" fill="${WHITE}"/><rect x="4" y="4" width="36" height="54" rx="3" fill="${CARD_RED}"/><path d="M4 22L22 4M4 40L40 4M4 58L40 22M22 58L40 40M22 4L40 22M4 4l36 36M4 22l36 36M4 40l18 18" stroke="#fff6" stroke-width="2"/>`;

/** The inside of a card's svg. No card means a face-down one. */
export const cardFace = (card, dimmed = false) => {
  if (!card) return CARD_BACK;
  const [rank, suit] = card;
  const color = 'hd'.includes(suit) ? CARD_RED : CARD_BLACK;
  const shade = dimmed ? `<rect width="44" height="62" rx="5" fill="${DARK}" opacity=".62"/>` : '';
  return `<rect width="44" height="62" rx="5" fill="${WHITE}" stroke="#0003"/><g fill="${color}"><text x="22" y="27" font-size="28" font-weight="700" text-anchor="middle">${rank === 'T' ? '10' : rank}</text><g transform="translate(10 33)">${SUIT_SHAPES[suit]}</g></g>${shade}`;
};

export const card = (x, y, name, scale = 1, dimmed = false) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${cardFace(name, dimmed)}</g>`;

/** Cards side by side. With `bright`, every other card is dimmed. */
export const cardRow = (x, y, names, scale = 1, bright) =>
  names.map((name, i) => card(x + i * 49 * scale, y, name, scale, bright && !bright.includes(name))).join('');

/** One step of the hand ranking: its name and an example. */
export const ladderRow = (sentence, row, name, names, bright) =>
  at(
    sentence,
    label(24, 40 + row * 61, name, { anchor: 'start', size: 23, weight: 700 }) +
      cardRow(218, 5 + row * 61, names, 0.9, bright),
  );

/** A frame around a card. */
export const highlight = (x, y, width = 48, height = 66, color = YELLOW) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="7" fill="none" stroke="${color}" stroke-width="4"/>`;

export const SAMPLE_BOARD = ['Ah', '9c', '7d', '4s', '2h'];

/* ---------- chips and labels ---------- */

const chip = (x, y, color = CARD_RED) =>
  `<g transform="translate(${x} ${y})"><circle r="10" fill="${color}"/><circle r="7.500" fill="none" stroke="${WHITE}" stroke-width="3" stroke-dasharray="4 3.850"/></g>`;

export const pile = (x, y, count, color) =>
  range(count)
    .map((i) => chip(x, y - i * 5, color))
    .join('');

/** A pill in the colours of this course. */
export const tag = (x, y, width, text, fill = YELLOW, ink = DARK, height = 34) =>
  pill(x, y, width, text, fill, ink, height);

/* ---------- the table: six seats, clockwise from you ---------- */

export const PLAYER_NAMES = ['You', 'Ana', 'Ben', 'Cleo', 'Dev', 'Eli'];
export const SEATS = [
  [240, 218],
  [82, 184],
  [82, 66],
  [240, 32],
  [398, 66],
  [398, 184],
];
const CENTRE = [240, 125];

/** The point at `distance` from a seat, towards the middle of the table. */
export const towardsPot = (seat, distance) => {
  const [x, y] = SEATS[seat];
  const angle = Math.atan2(CENTRE[1] - y, CENTRE[0] - x);
  return [x + distance * Math.cos(angle), y + distance * Math.sin(angle)];
};

export const player = (x, y, name, fill = DARK) =>
  `<circle cx="${x}" cy="${y}" r="25" fill="${fill}" stroke="${WHITE}" stroke-width="2.500"/>` +
  label(x, y + 6, name, { size: 18, weight: 700, fill: fill === YELLOW ? DARK : WHITE });

export const table = (activeSeat) =>
  `<ellipse cx="240" cy="125" rx="158" ry="92" fill="${FELT}" stroke="${MINT}" stroke-width="3"/>` +
  SEATS.map(([x, y], seat) => player(x, y, PLAYER_NAMES[seat], seat === activeSeat ? YELLOW : DARK)).join('');

export const dealerButton = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="12" fill="${WHITE}"/>` +
  label(x, y + 6, 'D', { fill: DARK, size: 17, weight: 700 });

export const blindChips = (seat, count) => pile(...towardsPot(seat, 46), count);
