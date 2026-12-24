// Pictures used in the cryptography lessons.

import { BLUE, NAVY, PALE_BLUE, RED, WHITE, YELLOW, box, label, range, tiles } from "@/features/courses/utils/scene-drawing.utils";

const SPY_BLACK = "#111b33";

const waves = (y: number, className: string) => `<path class="${className}" d="M-900 ${y}q30-8 60 0${"t60 0".repeat(38)}V400H-900z"/>`;
export const farSea = waves(256, "sea");
export const nearSea = waves(284, "sea2");

export const ship = (x: number, y: number, name: string, hull = RED): string => `<g transform="translate(${x} ${y})"><g class="bob">
  <path d="M46 0V-58" stroke="${WHITE}" stroke-width="3"/><path d="M48-57h26l-8 8 8 8H48z" fill="${YELLOW}"/>
  <path d="M22 0v-20h50V0z" fill="${WHITE}"/><path d="M58 0v-20h14V0z" fill="${PALE_BLUE}"/>
  <circle cx="34" cy="-10" r="4" fill="${BLUE}"/><circle cx="48" cy="-10" r="4" fill="${BLUE}"/>
  <path d="M-4 0h108l-16 32H12z" fill="${hull}"/><path d="M4 16h92l-8 16H12z" fill="#000" opacity=".18"/>
  ${label(50, 20, name, { size: 17, weight: 700 })}</g></g>`;

/** The spy, in a submarine. */
export const eve = (
  x: number,
  y = 0,
): string => `<g transform="translate(${x} ${y})"><g class="bob b2"><path d="M40 262v-30h16" fill="none" stroke="${SPY_BLACK}" stroke-width="7" stroke-linejoin="round"/>
  <circle cx="57" cy="232" r="5" fill="${YELLOW}"/><path d="M0 284c0-26 90-26 100-6v14H8z" fill="${SPY_BLACK}"/>${label(48, 282, "Eve", { size: 16, weight: 700 })}</g></g>`;

export const lock = (x: number, y: number, open: boolean, color = YELLOW): string =>
  `<g transform="translate(${x} ${y})"><path d="M10 26V${open ? 6 : 14}a14 14 0 0 1 28 0V${open ? 8 : 26}" fill="none" stroke="${WHITE}" stroke-width="6"/>${box(0, 24, 48, 38, color)}<circle cx="24" cy="40" r="5" fill="${NAVY}"/><path d="M22 40h4v12h-4z" fill="${NAVY}"/></g>`;

export const keyIcon = (x: number, y: number, color = YELLOW): string =>
  `<g transform="translate(${x} ${y})"><circle cx="12" cy="12" r="9" fill="none" stroke="${color}" stroke-width="6"/><path d="M22 12h32M44 12v10M53 12v10" stroke="${color}" stroke-width="6" fill="none"/></g>`;

/** Eight bits in a row, in the same columns on every scene. */
export const bitRow = (y: number, bits: string | number, fill?: string, ink?: string): string => tiles(94, y, bits, fill, ink, 32, 5);

export const clockFace = (cx: number, cy: number, radius: number): string => {
  const hours = range(12).map((i) => {
    const angle = ((i + 1) * Math.PI) / 6;
    const distance = radius - 17;
    return label(cx + distance * Math.sin(angle), cy - distance * Math.cos(angle) + 6, i + 1, { fill: NAVY, size: 17 });
  });
  return `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${WHITE}"/>${hours.join("")}`;
};

const PIXEL_SHIP = [
  "................",
  ".......#........",
  ".......##.......",
  ".......###......",
  ".......#........",
  ".....#####......",
  ".....#o#o#......",
  ".##############.",
  "..############..",
  "...##########...",
];

/** A small pixel ship. `colorOf(char, column, row)` picks the colour of each pixel. */
export const pixels = (x: number, y: number, colorOf: (char: string, column: number, row: number) => string): string =>
  PIXEL_SHIP.map((row, j) =>
    [...row].map((char, i) => `<rect x="${x + i * 8}" y="${y + j * 8}" width="8.3" height="8.3" fill="${colorOf(char, i, j)}"/>`).join(""),
  ).join("");

/** Calls `drawPoint(x, y)` for every visible point of a slanted grid. */
export const latticePoints = (drawPoint: (x: number, y: number) => string): string =>
  range(9)
    .flatMap((i) =>
      range(6).map((j) => {
        const x = 30 + i * 52 + j * 17 - 40;
        const y = 28 + j * 40;
        return x > 12 && x < 470 ? drawPoint(x, y) : "";
      }),
    )
    .join("");

export const wave = (y: number, amplitude: number, length: number, phase: number, color: string): string => {
  const points = range(97).map((i) => {
    const dx = i * 4.2;
    return `${40 + dx} ${(y - amplitude * Math.sin((dx / length) * 2 * Math.PI + phase)).toFixed(1)}`;
  });
  return `<path d="M${points.join("L")}" fill="none" stroke="${color}" stroke-width="3.5"/>`;
};
