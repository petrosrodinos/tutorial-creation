import { byId, onInput, render } from '../../../app/kit/exercise.js';
import { hexToBits, sha256 } from '../maths.js';

const fingerprint = (text) => [...hexToBits(sha256(text))];

const textField = (id, name, value) => `
  <div>
    <label>${name}<input type="text" id="${id}" value="${value}"></label>
    <div class="fingerprint" id="${id}-bits"></div>
  </div>`;

export default {
  title: 'Compare two fingerprints',
  intro: 'Change one character on the right and count how many of the 256 bits flip.',
  start() {
    render(`
      <div class="columns">
        ${textField('first', 'First text', 'pay Bob 10')}${textField('second', 'Second text', 'pay Bob 11')}
      </div>
      <div class="result" id="difference"></div>`);

    onInput(() => {
      const first = fingerprint(byId('first').value);
      const second = fingerprint(byId('second').value);
      const isFlipped = (i) => first[i] !== second[i];
      const pixel = (bit, flipped) => `<i class="${flipped ? 'flipped' : bit === '1' ? 'on' : ''}"></i>`;
      byId('first-bits').innerHTML = first.map((bit) => pixel(bit, false)).join('');
      byId('second-bits').innerHTML = second.map((bit, i) => pixel(bit, isFlipped(i))).join('');

      const flips = first.filter((_, i) => isFlipped(i)).length;
      byId('difference').textContent = flips
        ? `${flips} of 256 bits flipped (${Math.round((flips / 256) * 100)}%)`
        : 'Identical fingerprints';
    });
  },
};
