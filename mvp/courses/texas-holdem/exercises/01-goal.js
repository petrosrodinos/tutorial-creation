import { byId, render } from '../../../app/kit/exercise.js';
import { cardName, shuffled } from '../cards.js';
import { CATEGORY, bestFive, categoryOf, describeHand, scoreHand } from '../hands.js';
import { cardSvg, setText } from '../widgets.js';

function dealSeven() {
  let cards;
  do cards = shuffled().slice(0, 7);
  while (categoryOf(scoreHand(cards)) === CATEGORY.HIGH_CARD); // too dull to search for
  return cards;
}

export default {
  title: 'Find your best five',
  intro:
    'Two cards are yours and five are shared. Tap the five that make the strongest hand. Unsure? Press "Show me" and learn the name.',
  start() {
    render(`
      <div class="columns">
        <div><p>Yours</p><div class="cards" id="hole"></div></div>
        <div><p>The board</p><div class="cards" id="board"></div></div>
      </div>
      <div class="row">
        <button id="check">Check my five</button><button id="reveal">Show me</button><button id="deal">New cards</button>
      </div>
      <div class="result" id="result" role="status"></div>`);

    let cards;
    let picked;

    const cardButton = (card) =>
      `<button class="card-button" data-card="${card}" aria-pressed="${picked.has(card)}" aria-label="${cardName(card)}">${cardSvg(card)}</button>`;

    const draw = () => {
      byId('hole').innerHTML = cards.slice(0, 2).map(cardButton).join('');
      byId('board').innerHTML = cards.slice(2).map(cardButton).join('');
    };

    const toggle = ({ target }) => {
      const card = target.closest('button')?.dataset.card;
      if (!card) return;
      if (picked.has(card)) picked.delete(card);
      else if (picked.size < 5) picked.add(card);
      else return setText('result', 'That is already five. Tap one to remove it.');
      draw();
      document.querySelector(`[data-card="${card}"]`).focus(); // the button was redrawn
      setText('result', picked.size === 5 ? 'Ready to check' : `${picked.size} of 5 picked`);
    };

    const check = () => {
      if (picked.size < 5) return setText('result', `Pick ${5 - picked.size} more`);
      const mine = scoreHand([...picked]);
      const best = scoreHand(cards);
      setText(
        'result',
        mine === best
          ? `Correct: ${describeHand(best)}`
          : `You have: ${describeHand(mine)}. There is something better.`,
      );
    };

    const reveal = () => {
      picked = new Set(bestFive(cards));
      draw();
      setText('result', describeHand(scoreHand(cards)));
    };

    const deal = () => {
      cards = dealSeven();
      picked = new Set();
      draw();
      setText('result', 'Pick five cards');
    };

    byId('hole').onclick = toggle;
    byId('board').onclick = toggle;
    byId('check').onclick = check;
    byId('reveal').onclick = reveal;
    byId('deal').onclick = deal;
    deal();
  },
};
