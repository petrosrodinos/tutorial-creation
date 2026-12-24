import { byId, onInput, render, select, slider } from '../../../app/kit/exercise.js';

const CLOCK = 97;
const HALF_CLOCK = 48;
const PUBLIC_NUMBER = 57;
const SECRET = 23;

const encrypt = (bit, error) => (PUBLIC_NUMBER * SECRET + error + bit * HALF_CLOCK) % CLOCK;
const removeSecret = (ciphertext) => (((ciphertext - PUBLIC_NUMBER * SECRET) % CLOCK) + CLOCK) % CLOCK;
const nearestBit = (value) => (Math.min(value, CLOCK - value) > CLOCK / 4 ? 1 : 0);

export default {
  title: 'Hide a bit in the noise',
  intro:
    'Alice hides one bit with a secret number and a small error. See how much error Bob can survive on a clock of 97.',
  start() {
    render(`
      <div class="columns">
        ${select('bit', 'Bit to hide', [0, 1], 1)}${slider('error', 'Error added', 0, HALF_CLOCK, 4)}
      </div>
      <div class="columns">
        <div><p>Eve sees (a, b)</p><div class="result" id="ciphertext"></div></div>
        <div><p>Bob removes the secret</p><div class="result" id="remainder"></div></div>
      </div>
      <div class="result" id="verdict" role="status"></div>
      <p>Bob's rule: near 0 (or 97) means 0, and near 48 means 1. A small error is harmless to him, but it hides the secret from Eve. Real ML-KEM works with hundreds of such numbers at once.</p>`);

    onInput(() => {
      const bit = Number(byId('bit').value);
      const ciphertext = encrypt(bit, Number(byId('error').value));
      const remainder = removeSecret(ciphertext);
      const read = nearestBit(remainder);
      byId('ciphertext').textContent = `(${PUBLIC_NUMBER}, ${ciphertext})`;
      byId('remainder').textContent = remainder;
      byId('verdict').textContent =
        read === bit ? `Bob reads ${read}: correct` : `Bob reads ${read}: wrong, too much error`;
    });
  },
};
