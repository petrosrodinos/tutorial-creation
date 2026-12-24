import { byId, onInput, render, slider } from '../../../app/kit/exercise.js';
import { powmod } from '../maths.js';

const BASE = 5;
const CLOCK = 23;

/** Does what Eve must do: tries every secret until one fits. */
function crackSecret(publicNumber) {
  let secret = 1;
  while (powmod(BASE, secret, CLOCK) !== publicNumber) secret++;
  return secret;
}

const steps = (secret, ownPublic, otherPublic, shared) =>
  `${BASE}^${secret} % ${CLOCK} = ${ownPublic}<br>${otherPublic}^${secret} % ${CLOCK} = ${shared}`;

export default {
  title: 'Agree on a secret',
  intro:
    "Move the two secret numbers. The shared key always matches. Then play Eve and hunt for Alice's secret.",
  start() {
    render(`
      <div class="columns">
        <div>${slider('alice-secret', "Alice's secret", 1, 21, 6)}<div class="result" id="alice-steps"></div></div>
        <div>${slider('bob-secret', "Bob's secret", 1, 21, 15)}<div class="result" id="bob-steps"></div></div>
      </div>
      <p id="eve-sees"></p>
      <div class="row"><button id="hunt">Hunt as Eve</button></div>
      <p id="hunt-result" role="status"></p>`);

    onInput(() => {
      const aliceSecret = Number(byId('alice-secret').value);
      const bobSecret = Number(byId('bob-secret').value);
      const alicePublic = powmod(BASE, aliceSecret, CLOCK);
      const bobPublic = powmod(BASE, bobSecret, CLOCK);
      const aliceShared = powmod(bobPublic, aliceSecret, CLOCK);
      const bobShared = powmod(alicePublic, bobSecret, CLOCK);

      byId('alice-steps').innerHTML = steps(aliceSecret, alicePublic, bobPublic, aliceShared);
      byId('bob-steps').innerHTML = steps(bobSecret, bobPublic, alicePublic, bobShared);
      byId('eve-sees').textContent =
        `Eve only sees ${alicePublic} and ${bobPublic}. Both sides end with ${aliceShared}.`;
      byId('hunt-result').textContent = '';
      byId('hunt').onclick = () => {
        const tries = crackSecret(alicePublic);
        byId('hunt-result').textContent =
          `Found Alice's secret, ${tries}, after ${tries} ${tries === 1 ? 'try' : 'tries'}. With a real 2048-bit clock, this loop would never finish.`;
      };
    });
  },
};
