// @vitest-environment node
import { createHash } from "node:crypto";
import { describe, expect, test } from "vitest";
import { caesar, gcd, hexToBits, powmod, sha256, toBits } from "@/features/courses/utils/cryptography-maths.utils";

describe("cryptography maths", () => {
  test("sha256 matches Node, also around the block size", () => {
    for (const text of ["", "hello", "é😀", "x".repeat(55), "x".repeat(56), "x".repeat(64), "x".repeat(1000)]) {
      expect(sha256(text)).toBe(createHash("sha256").update(text).digest("hex"));
    }
  });

  test("caesar shifts letters and can be undone", () => {
    expect(caesar("HELLO", 3)).toBe("KHOOR");
    expect(caesar("Zoo, 9!", 1)).toBe("App, 9!");
    for (let key = 1; key <= 25; key++) expect(caesar(caesar("Meet me at noon", key), -key)).toBe("Meet me at noon");
  });

  test("modular maths gives the numbers used in the lessons", () => {
    expect(powmod(5, 6, 23)).toBe(8);
    expect(powmod(5, 15, 23)).toBe(19);
    expect(powmod(19, 6, 23)).toBe(powmod(8, 15, 23));
    expect(powmod(powmod(4, 3, 33), 7, 33)).toBe(4);
    expect(gcd(48, 18)).toBe(6);
  });

  test("bit strings", () => {
    expect(toBits(72)).toBe("01001000");
    expect(hexToBits("a1")).toBe("10100001");
  });
});
