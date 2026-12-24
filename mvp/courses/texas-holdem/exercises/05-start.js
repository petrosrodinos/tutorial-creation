import { byId, onInput, render, select } from '../../../app/kit/exercise.js';
import { RANKS, RANK_WORDS } from '../cards.js';
import { equity } from '../hands.js';
import { meters, percent, setText, showCards } from '../widgets.js';

const RANK_CHOICES = RANK_WORDS.slice(2).reverse();
const SAME_SUIT = 'same suit';
const OTHER_SUIT = 'different suits';
const OPPONENT_COUNTS = [1, 2, 3, 5, 8];
const ROUNDS = 3000;

const rankLetter = (word) => RANKS[RANK_WORDS.indexOf(word) - 2];

export default {
  title: 'Test any starting hand',
  intro:
    'Your browser deals thousands of random hands to see how much of the pot yours wins when everyone stays to the end. A tie counts as a share of a win.',
  start() {
    render(`
      <div class="columns">
        ${select('first', 'First card', RANK_CHOICES, 'ace')}
        ${select('second', 'Second card', RANK_CHOICES, 'king')}
        ${select('suits', 'Suits', [OTHER_SUIT, SAME_SUIT], OTHER_SUIT)}
      </div>
      <div class="columns">
        <div class="stack"><div id="hand"></div><div class="result" id="result" role="status"></div></div>
        <div class="meters" id="chances"></div>
      </div>
      <p>The more opponents, the less often any hand wins. Real opponents also fold their bad cards, so expect less than this. The results are simulated, so they wobble by one or two percent.</p>`);

    onInput(() => {
      const first = rankLetter(byId('first').value);
      const second = rankLetter(byId('second').value);
      const isPair = first === second; // a pair can never share a suit
      const suited = !isPair && byId('suits').value === SAME_SUIT;
      byId('suits').disabled = isPair;

      const hand = [`${first}s`, `${second}${suited ? 's' : 'h'}`];
      const chances = OPPONENT_COUNTS.map((count) => equity(hand, [], count, ROUNDS));
      byId('hand').innerHTML = showCards(hand);
      setText('result', `Wins ${percent(chances[0])} against one random hand`);
      byId('chances').innerHTML = meters(
        OPPONENT_COUNTS.map((count, i) => [`${count} opponent${count > 1 ? 's' : ''}`, chances[i]]),
      );
    });
  },
};
