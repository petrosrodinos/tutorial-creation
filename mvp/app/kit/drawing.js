// Drawing helpers shared by every course. They return SVG strings for a 480 x 300 stage.

export const YELLOW = '#ffd21f';
export const RED = '#e0242e';
export const WHITE = '#ffffff';
export const NAVY = '#06205e';
export const BLUE = '#0b3b9e';
export const PALE_BLUE = '#a9c4ff';

/** [0, 1, ... n - 1] */
export const range = (n) => [...Array(n).keys()];

/**
 * Shows `inner` when the given sentence (counted from 0) is spoken.
 * Options: `delay` in ms, `off` = sentence at which it disappears, `effect: 'pop'` to scale in.
 */
export const at = (sentence, inner, { delay = 0, off, effect = '' } = {}) =>
  `<g class="at ${effect}" data-at="${sentence}" ${off != null ? `data-off="${off}"` : ''} style="transition-delay:${delay}ms">${inner}</g>`;

/** Slides `inner` by (x, y) when the given sentence is spoken. */
export const move = (sentence, x, y, inner, duration = 1400) =>
  `<g class="mv" data-at="${sentence}" style="--x:${x}px;--y:${y}px;transition-duration:${duration}ms">${inner}</g>`;

export const label = (
  x,
  y,
  text,
  { size = 19, fill = WHITE, anchor = 'middle', weight = 600, mono = false } = {},
) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}" ${mono ? 'class="mono"' : ''}>${text}</text>`;

export const box = (x, y, width, height, fill, { radius = 5, stroke, strokeWidth = 2 } = {}) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" ${stroke ? `stroke="${stroke}" stroke-width="${strokeWidth}"` : ''}/>`;

/** A square holding one character. */
export const tile = (x, y, char, fill = WHITE, ink = NAVY, size = 38) =>
  box(x, y, size, size, fill) +
  label(x + size / 2, y + size * 0.7, char, { size: size * 0.56, fill: ink, weight: 700, mono: true });

/** One tile per character of `text`. */
export const tiles = (x, y, text, fill, ink, size = 38, gap = 6) =>
  [...text].map((char, i) => tile(x + i * (size + gap), y, char, fill, ink, size)).join('');

export const arrow = (x1, y1, x2, y2, color = WHITE) => {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const barb = (turn) => `${x2 - 11 * Math.cos(angle + turn)} ${y2 - 11 * Math.sin(angle + turn)}`;
  return `<path d="M${x1} ${y1}L${x2} ${y2}M${barb(0.5)}L${x2} ${y2}L${barb(-0.5)}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
};

/** A filled label, centred on (x, y). */
export const pill = (x, y, width, text, fill = YELLOW, ink = NAVY, height = 34) =>
  box(x - width / 2, y - height / 2, width, height, fill, { radius: 6 }) +
  label(x, y + 6.5, text, { fill: ink });

/** A message strip in monospace. */
export const letter = (x, y, width, text, fill = WHITE, ink = NAVY) =>
  box(x, y, width, 34, fill) +
  label(x + width / 2, y + 23, text, { fill: ink, size: 18, weight: 700, mono: true });
