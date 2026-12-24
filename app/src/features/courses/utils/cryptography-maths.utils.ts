// Small, readable versions of the maths in the cryptography course. For learning only: not secure.

import { range } from "@/features/courses/utils/scene-drawing.utils";

/** Shifts letters by `key` (-25 to 25) and leaves everything else alone. */
export const caesar = (text: string, key: number): string =>
  text.replace(/[a-z]/gi, (char) => {
    const first = char < "a" ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - first + key + 26) % 26) + first);
  });

/** 72 -> "01001000" */
export const toBits = (byte: number): string => byte.toString(2).padStart(8, "0");

/** "a1" -> "10100001" */
export const hexToBits = (hex: string): string => [...hex].map((digit) => parseInt(digit, 16).toString(2).padStart(4, "0")).join("");

/** base ** exponent % modulus, without huge numbers in between. */
export const powmod = (base: number, exponent: number, modulus: number): number => {
  let result = 1;
  base %= modulus;
  while (exponent > 0) {
    if (exponent & 1) result = (result * base) % modulus;
    base = (base * base) % modulus;
    exponent >>= 1;
  }
  return result;
};

export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

const isPrime = (n: number) => {
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
};
const PRIMES = range(312).filter((n) => n > 1 && isPrime(n)); // the first 64
const fractionBits = (x: number) => ((x - Math.floor(x)) * 2 ** 32) >>> 0;
const ROUND_CONSTANTS = PRIMES.map((p) => fractionBits(Math.cbrt(p)));
const INITIAL_HASH = PRIMES.slice(0, 8).map((p) => fractionBits(Math.sqrt(p)));
const rotate = (x: number, n: number) => (x >>> n) | (x << (32 - n));

/** SHA-256 as a hex string. Written out because crypto.subtle is asynchronous, and the drawings are not. */
export function sha256(text: string): string {
  const message = new TextEncoder().encode(text);
  const padded = new Uint8Array((((message.length + 8) >> 6) + 1) * 64);
  const view = new DataView(padded.buffer);
  padded.set(message);
  padded[message.length] = 0x80;
  view.setUint32(padded.length - 4, message.length * 8);

  const hash = [...INITIAL_HASH];
  for (let block = 0; block < padded.length; block += 64) {
    const words = range(16).map((i) => view.getUint32(block + i * 4));
    for (let i = 16; i < 64; i++) {
      const w15 = words[i - 15];
      const w2 = words[i - 2];
      const s0 = rotate(w15, 7) ^ rotate(w15, 18) ^ (w15 >>> 3);
      const s1 = rotate(w2, 17) ^ rotate(w2, 19) ^ (w2 >>> 10);
      words[i] = (words[i - 16] + s0 + words[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = hash; // the names used in the standard, FIPS 180-4
    for (let i = 0; i < 64; i++) {
      const s1 = rotate(e, 6) ^ rotate(e, 11) ^ rotate(e, 25);
      const choice = (e & f) ^ (~e & g);
      const t1 = (h + s1 + choice + ROUND_CONSTANTS[i] + words[i]) >>> 0;
      const s0 = rotate(a, 2) ^ rotate(a, 13) ^ rotate(a, 22);
      const majority = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (s0 + majority) >>> 0;
      [h, g, f, e, d, c, b, a] = [g, f, e, (d + t1) >>> 0, c, b, a, (t1 + t2) >>> 0];
    }
    [a, b, c, d, e, f, g, h].forEach((value, i) => (hash[i] = (hash[i] + value) >>> 0));
  }
  return hash.map((word) => word.toString(16).padStart(8, "0")).join("");
}
