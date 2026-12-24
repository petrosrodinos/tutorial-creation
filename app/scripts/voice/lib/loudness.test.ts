// @vitest-environment node
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { expect, test } from "vitest";
import { raiseLoudness } from "./loudness";

const folder = path.resolve(__dirname, "../../../recordings/cryptography");

test("raising the loudness is stable: a second pass changes nothing", () => {
  for (const file of readdirSync(folder)) {
    const once = raiseLoudness(readFileSync(path.join(folder, file)));
    expect(raiseLoudness(once).equals(once), file).toBe(true);
  }
});

test("bytes that are not mp3 come back unchanged", () => {
  const bytes = Buffer.from("not an mp3 file at all");
  expect(raiseLoudness(bytes).equals(bytes)).toBe(true);
});
