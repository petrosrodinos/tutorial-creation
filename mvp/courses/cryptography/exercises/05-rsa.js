import { byId, onInput, render, select, slider } from '../../../app/kit/exercise.js';
import { gcd, powmod } from '../maths.js';

const PRIMES = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61];
const RESULT_IDS = ['public-key', 'private-key', 'locked', 'unlocked'];

function makeKeys(p, q) {
  const helper = (p - 1) * (q - 1);
  let publicExponent = 3;
  while (gcd(publicExponent, helper) > 1) publicExponent += 2;
  let privateExponent = 1;
  while ((privateExponent * publicExponent) % helper !== 1) privateExponent++;
  return { modulus: p * q, publicExponent, privateExponent };
}

/** How many divisors Eve tries before she finds the smaller prime. */
function divisionsToSplit(modulus) {
  let divisor = 2;
  while (modulus % divisor) divisor++;
  return divisor - 1;
}

const resultField = (id, name) => `<div><p>${name}</p><div class="result" id="${id}"></div></div>`;

export default {
  title: 'Build your own key pair',
  intro:
    'Pick two primes and a message. Your browser makes the keys, locks the number, and unlocks it again.',
  start() {
    render(`
      <div class="columns">${select('p', 'First prime', PRIMES, 53)}${select('q', 'Second prime', PRIMES, 61)}</div>
      ${slider('message', 'Message (a number)', 2, 99, 42)}
      <div class="columns">
        ${resultField('public-key', 'Public key (share it)')}${resultField('private-key', 'Private key (hide it)')}
        ${resultField('locked', 'Locked')}${resultField('unlocked', 'Unlocked')}
      </div>
      <p id="eve"></p>`);

    onInput(() => {
      const p = Number(byId('p').value);
      const q = Number(byId('q').value);
      if (p === q) {
        for (const id of RESULT_IDS) byId(id).textContent = '–';
        byId('eve').textContent = 'Choose two different primes.';
        return;
      }
      const { modulus: n, publicExponent: e, privateExponent: d } = makeKeys(p, q);
      const message = Number(byId('message').value);
      const locked = powmod(message, e, n);
      byId('public-key').textContent = `n=${n} e=${e}`;
      byId('private-key').textContent = `d=${d}`;
      byId('locked').textContent = `${message}^${e} % ${n} = ${locked}`;
      byId('unlocked').textContent = `${locked}^${d} % ${n} = ${powmod(locked, d, n)}`;
      byId('eve').textContent =
        `Eve splits ${n} after ${divisionsToSplit(n)} divisions. A real n has 617 digits.`;
    });
  },
};
