// Drawing helpers shared by every course. They return SVG markup for a 480 x 300 stage.
// The classes and data attributes are animated by src/styles/scene.css.

export const YELLOW = "#ffd21f";
export const RED = "#e0242e";
export const WHITE = "#ffffff";
export const NAVY = "#06205e";
export const BLUE = "#0b3b9e";
export const PALE_BLUE = "#a9c4ff";

/** [0, 1, ... n - 1] */
export const range = (n: number): number[] => [...Array(n).keys()];

interface AtOptions {
  /** Waits this many milliseconds after the sentence starts. */
  delay?: number;
  /** Disappears again when this sentence starts. */
  off?: number;
  /** "pop" scales in instead of sliding up. */
  effect?: "" | "pop";
}

/** Shows `inner` when the given sentence (counted from 0) is spoken. */
export const at = (sentence: number, inner: string, { delay = 0, off, effect = "" }: AtOptions = {}): string =>
  `<g class="at ${effect}" data-at="${sentence}" ${off != null ? `data-off="${off}"` : ""} style="transition-delay:${delay}ms">${inner}</g>`;

/** Slides `inner` by (x, y) when the given sentence is spoken. */
export const move = (sentence: number, x: number, y: number, inner: string, duration = 1400): string =>
  `<g class="mv" data-at="${sentence}" style="--x:${x}px;--y:${y}px;transition-duration:${duration}ms">${inner}</g>`;

interface LabelOptions {
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  mono?: boolean;
}

export const label = (
  x: number,
  y: number,
  text: string | number,
  { size = 19, fill = WHITE, anchor = "middle", weight = 600, mono = false }: LabelOptions = {},
): string =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}" ${mono ? 'class="mono"' : ""}>${text}</text>`;

interface BoxOptions {
  radius?: number;
  stroke?: string;
  strokeWidth?: number;
}

export const box = (
  x: number,
  y: number,
  width: number,
  height: number,
  fill: string,
  { radius = 5, stroke, strokeWidth = 2 }: BoxOptions = {},
): string =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" ${stroke ? `stroke="${stroke}" stroke-width="${strokeWidth}"` : ""}/>`;

/** A square holding one character. */
export const tile = (x: number, y: number, char: string | number, fill = WHITE, ink = NAVY, size = 38): string =>
  box(x, y, size, size, fill) + label(x + size / 2, y + size * 0.7, char, { size: size * 0.56, fill: ink, weight: 700, mono: true });

/** One tile per character of `text`. */
export const tiles = (x: number, y: number, text: string | number, fill?: string, ink?: string, size = 38, gap = 6): string =>
  [...String(text)].map((char, i) => tile(x + i * (size + gap), y, char, fill, ink, size)).join("");

export const arrow = (x1: number, y1: number, x2: number, y2: number, color = WHITE): string => {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const barb = (turn: number) => `${x2 - 11 * Math.cos(angle + turn)} ${y2 - 11 * Math.sin(angle + turn)}`;
  return `<path d="M${x1} ${y1}L${x2} ${y2}M${barb(0.5)}L${x2} ${y2}L${barb(-0.5)}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
};

/** A filled label, centred on (x, y). */
export const pill = (x: number, y: number, width: number, text: string | number, fill = YELLOW, ink = NAVY, height = 34): string =>
  box(x - width / 2, y - height / 2, width, height, fill, { radius: 6 }) + label(x, y + 6.5, text, { fill: ink });

/** A message strip in monospace. */
export const letter = (x: number, y: number, width: number, text: string | number, fill = WHITE, ink = NAVY): string =>
  box(x, y, width, 34, fill) + label(x + width / 2, y + 23, text, { fill: ink, size: 18, weight: 700, mono: true });
