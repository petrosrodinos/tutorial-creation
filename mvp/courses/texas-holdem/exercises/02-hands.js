import { byId, exerciseRoot, render } from '../../../app/kit/exercise.js';
import { shuffled } from '../cards.js';
import { CATEGORY, bestFive, categoryOf, describeHand, scoreHand } from '../hands.js';
import { setText, showCards } from '../widgets.js';

const RESULTS = { you: 'you win', ben: 'Ben wins', split: 'split pot' };

/** Deals both hands and the board, and works out who wins. */
function dealShowdown() {
  const deck = shuffled();
  const [you, ben, board] = [deck.slice(0, 2), deck.slice(2, 4), deck.slice(4, 9)];
  const yourScore = scoreHand([...you, ...board]);
  const benScore = scoreHand([...ben, ...board]);
  const winner = yourScore === benScore ? 'split' : yourScore > benScore ? 'you' : 'ben';
  return { you, ben, board, yourScore, benScore, winner };
}

/** Skips dull deals: never two high cards, and fewer that a single pair wins. */
function dealInterestingShowdown() {
  while (true) {
    const showdown = dealShowdown();
    const best = categoryOf(Math.max(showdown.yourScore, showdown.benScore));
    if (best > CATEGORY.PAIR || (best === CATEGORY.PAIR && Math.random() > 0.6)) return showdown;
  }
}

/** Dims every card that is not part of the winning five. */
function showWinningCards({ winner, board, ...hands }) {
  if (winner === 'split') return;
  const five = bestFive([...hands[winner], ...board]);
  byId('board').innerHTML = showCards(board, five);
  byId(winner).innerHTML = showCards(hands[winner], five);
}

export default {
  title: 'Who wins this pot?',
  intro: 'You and Ben share the board. Choose the winner, and see why.',
  start() {
    render(`
      <div><p>The board</p><div id="board"></div></div>
      <div class="columns"><div><p>You</p><div id="you"></div></div><div><p>Ben</p><div id="ben"></div></div></div>
      <div class="row">
        <button data-answer="you">You win</button><button data-answer="ben">Ben wins</button>
        <button data-answer="split">Split pot</button><button id="next-hand">Next hand</button>
      </div>
      <div class="result" id="result" role="status"></div>
      <p id="explanation"></p>`);

    let showdown;
    let answered;
    let correct = 0;
    let total = 0;

    const answer = (choice) => {
      if (answered) return;
      answered = true;
      total++;
      const isCorrect = choice === showdown.winner;
      if (isCorrect) correct++;
      showWinningCards(showdown);

      const yours = describeHand(showdown.yourScore);
      const bens = describeHand(showdown.benScore);
      const kicker = yours === bens && showdown.winner !== 'split' ? ' The next highest cards decide.' : '';
      setText('result', `${isCorrect ? 'Correct' : 'Not quite'}: ${RESULTS[showdown.winner]}`);
      setText('explanation', `You: ${yours}. Ben: ${bens}.${kicker} Score: ${correct} of ${total}.`);
    };

    const deal = () => {
      showdown = dealInterestingShowdown();
      answered = false;
      for (const part of ['board', 'you', 'ben']) byId(part).innerHTML = showCards(showdown[part]);
      setText('result', 'Who wins?');
      setText('explanation', total ? `Score: ${correct} of ${total}` : '');
    };

    for (const button of exerciseRoot().querySelectorAll('[data-answer]')) {
      button.onclick = () => answer(button.dataset.answer);
    }
    byId('next-hand').onclick = deal;
    deal();
  },
};
