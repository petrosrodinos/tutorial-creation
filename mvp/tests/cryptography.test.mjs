import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { caesar, gcd, hexToBits, powmod, sha256, toBits } from '../courses/cryptography/maths.js';

test('sha256 matches Node, also around the block size', () => {
  for (const text of ['', 'hello', 'é😀', 'x'.repeat(55), 'x'.repeat(56), 'x'.repeat(64), 'x'.repeat(1000)]) {
    assert.equal(sha256(text), createHash('sha256').update(text).digest('hex'));
  }
});

test('caesar shifts letters and can be undone', () => {
  assert.equal(caesar('HELLO', 3), 'KHOOR');
  assert.equal(caesar('Zoo, 9!', 1), 'App, 9!');
  for (let key = 1; key <= 25; key++)
    assert.equal(caesar(caesar('Meet me at noon', key), -key), 'Meet me at noon');
});

test('modular maths gives the numbers used in the lessons', () => {
  assert.equal(powmod(5, 6, 23), 8);
  assert.equal(powmod(5, 15, 23), 19);
  assert.equal(powmod(19, 6, 23), powmod(8, 15, 23));
  assert.equal(powmod(powmod(4, 3, 33), 7, 33), 4);
  assert.equal(gcd(48, 18), 6);
});

test('bit strings', () => {
  assert.equal(toBits(72), '01001000');
  assert.equal(hexToBits('a1'), '10100001');
});
