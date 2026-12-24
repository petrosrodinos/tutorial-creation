import { range } from '../../../app/kit/drawing.js';
import { byId, onInput, render, slider } from '../../../app/kit/exercise.js';
import { caesar } from '../maths.js';

const KEYS = range(25).map((i) => i + 1);

const attempt = (ciphertext, guess, key) => {
  const line = document.createElement('div');
  line.textContent = `${String(guess).padStart(2)}  ${caesar(ciphertext, -guess)}`;
  if (guess === key) line.className = 'hit';
  return line;
};

export default {
  title: 'Break a Caesar cipher',
  intro: 'Write something and choose a key. Then look at it as Eve: one of the 25 lines gives you away.',
  start() {
    render(`
      <div class="columns">
        <label>Your message<input type="text" id="message" maxlength="40" value="Meet me at noon"></label>
        ${slider('key', 'Key', 1, 25, 3)}
      </div>
      <div><p>What Eve intercepts</p><div class="result" id="ciphertext"></div></div>
      <div class="list" id="attempts"></div>`);

    onInput(() => {
      const key = Number(byId('key').value);
      const ciphertext = caesar(byId('message').value, key);
      byId('ciphertext').textContent = ciphertext || '…';
      byId('attempts').replaceChildren(...KEYS.map((guess) => attempt(ciphertext, guess, key)));
    });
  },
};
