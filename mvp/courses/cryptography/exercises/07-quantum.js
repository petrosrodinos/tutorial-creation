import { range } from '../../../app/kit/drawing.js';
import { byId, onInput, render, select, slider } from '../../../app/kit/exercise.js';
import { gcd, powmod } from '../maths.js';

const BAR_COUNT = 32;

/** The number of steps after which multiplying by `multiplier` starts to repeat. */
function findPeriod(multiplier, modulus) {
  let period = 1;
  while (powmod(multiplier, period, modulus) !== 1) period++;
  return period;
}

function drawBars(number, multiplier, period) {
  byId('bars').innerHTML = range(BAR_COUNT)
    .map((i) => {
      const height = (powmod(multiplier, i + 1, number) / number) * 100;
      const accent = Math.floor(i / period) % 2 === 0; // every other repeat
      return `<div class="${accent ? 'accent' : ''}" style="height:${height}%"></div>`;
    })
    .join('');
}

function show(result, explanation) {
  byId('result').textContent = result;
  byId('explanation').textContent = explanation;
}

export default {
  title: 'Find the rhythm',
  intro:
    'Choose a number to split and a multiplier. The bars repeat, and the length of the repeat reveals the factors.',
  start() {
    render(`
      <div class="columns">
        ${select('number', 'Number to split', [15, 21, 33, 35, 55, 77], 15)}${slider('multiplier', 'Multiplier', 2, 14, 2)}
      </div>
      <div class="bars" id="bars" role="img" aria-label="Remainders repeating in a rhythm"></div>
      <div class="result" id="result" role="status"></div>
      <p id="explanation"></p>`);

    onInput(() => {
      const number = Number(byId('number').value);
      const multiplier = Number(byId('multiplier').value);
      const shared = gcd(multiplier, number);
      if (shared > 1) {
        byId('bars').innerHTML = '';
        show(
          `${multiplier} already shares the factor ${shared}`,
          'A lucky guess, so no rhythm is needed. Try another multiplier.',
        );
        return;
      }

      const period = findPeriod(multiplier, number);
      const half = powmod(multiplier, Math.floor(period / 2), number);
      drawBars(number, multiplier, period);
      if (period % 2 || half === number - 1) {
        show(
          `Repeats every ${period}: no luck`,
          "This multiplier does not help. Shor's method simply picks another one, so do the same.",
        );
        return;
      }
      const factor = gcd(half - 1, number);
      show(
        `Repeats every ${period}, so ${number} = ${factor} × ${number / factor}`,
        `Half the rhythm: ${multiplier}^${period / 2} % ${number} = ${half}. The numbers next to it, ${half - 1} and ${half + 1}, share factors with ${number}.`,
      );
    });
  },
};
