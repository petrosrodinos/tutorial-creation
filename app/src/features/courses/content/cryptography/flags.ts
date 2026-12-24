// International maritime signal flags, on a 60 x 48 field. The lessons' flags spell KEYWORDS.

import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { RED, WHITE, YELLOW, range } from "@/features/courses/utils/scene-drawing.utils";

const FLAG_BLUE = "#1450c8";
const patch = (x: number, y: number, width: number, height: number, fill: string) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"/>`;
const field = (fill: string) => patch(0, 0, 60, 48, fill);

const FLAGS: Record<string, string> = {
  K: patch(0, 0, 30, 48, YELLOW) + patch(30, 0, 30, 48, FLAG_BLUE),
  E: patch(0, 0, 60, 24, FLAG_BLUE) + patch(0, 24, 60, 24, RED),
  Y:
    field(YELLOW) +
    range(6)
      .map((i) => `<path d="M${-48 + i * 20} 48l48-48h10l-48 48z" fill="${RED}"/>`)
      .join(""),
  W: field(FLAG_BLUE) + patch(12, 10, 36, 28, WHITE) + patch(22, 18, 16, 12, RED),
  O: field(YELLOW) + `<path d="M0 0h60v48z" fill="${RED}"/>`,
  R: field(RED) + patch(24, 0, 12, 48, YELLOW) + patch(0, 18, 60, 12, YELLOW),
  D: field(YELLOW) + patch(0, 12, 60, 24, FLAG_BLUE),
  S: field(WHITE) + patch(18, 13, 24, 22, FLAG_BLUE),
};

export const flagIcon = ({ flag = "" }: Lesson): string =>
  `<svg class="flag" viewBox="0 0 60 48" aria-hidden="true">${FLAGS[flag] ?? ""}</svg>`;
