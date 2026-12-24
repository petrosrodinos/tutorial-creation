import { byId, render } from '../../../app/kit/exercise.js';
import { pickOne, setText } from '../widgets.js';

const BIG_BLIND = 10;

// Each move returns [headline, explanation]. `pot` is what was in the middle before Ben's `bet`.
const MOVES = {
  fold: ({ pot, bet }) =>
    bet
      ? [
          'Costs nothing more',
          `Your hand is over, and you cannot win the ${pot + bet} in the middle any more.`,
        ]
      : [
          'Allowed, but a mistake',
          'Checking is free and keeps you in the hand. Never fold when you can check.',
        ],

  check: ({ bet }) =>
    bet
      ? ['Not possible', `Ben has bet ${bet}. You must call, raise, or fold.`]
      : ['Costs nothing', 'You stay in for free. If everyone checks, the next card comes.'],

  call: ({ pot, bet, chips }) => {
    if (!bet) return ['Not possible', 'There is no bet to match. You can check instead.'];
    if (chips > bet) {
      return [
        `Costs ${bet}`,
        `The pot becomes ${pot + 2 * bet}. You match Ben, so this round of betting is over.`,
      ];
    }
    const returned = bet > chips ? ` Ben takes back ${bet - chips}.` : '';
    return [
      `Costs ${chips}: you are all-in`,
      `You cannot put in more than you have, so you play for ${pot + 2 * chips}.${returned}`,
    ];
  },

  raise: ({ pot, bet, chips }) => {
    const minimum = bet ? bet * 2 : BIG_BLIND;
    if (chips < minimum) {
      return [
        'Not enough for a full raise',
        `The minimum is ${minimum}, and you have ${chips}. You could call, fold, or go all-in.`,
      ];
    }
    return [
      `Costs at least ${minimum}`,
      bet
        ? `The smallest raise is to ${minimum}: Ben's ${bet}, plus at least ${bet} more. Now Ben must respond.`
        : `With a big blind of ${BIG_BLIND}, that is the smallest bet. A half-pot bet would be ${pot / 2}. Now Ben must respond.`,
    ];
  },

  allIn: ({ pot, bet, chips }) => [
    `Costs ${chips}`,
    chips <= bet
      ? `Here that is the same as calling. You play for ${pot + 2 * chips}.`
      : `You bet everything. If Ben calls, there are no more decisions: the remaining cards are dealt, and the best hand wins. That is ${(chips / (pot + bet)).toFixed(1)} times what is in the middle, so have a good reason.`,
  ],
};

export default {
  title: 'What does each move do?',
  intro: 'Try every button. You see what it costs, and what happens next.',
  start() {
    render(`
      <div><div class="result" id="situation"></div><p id="chips"></p></div>
      <div class="row" id="moves">
        <button data-move="fold">Fold</button><button data-move="check">Check</button><button data-move="call">Call</button>
        <button data-move="raise">Bet or raise</button><button data-move="allIn">All-in</button>
      </div>
      <div role="status"><div class="result" id="headline"></div><p id="explanation"></p></div>
      <div class="row"><button id="another">Another situation</button></div>`);

    let situation;
    let benBets = false;

    const deal = () => {
      benBets = !benBets;
      const pot = pickOne([20, 40, 60, 90]);
      const bet = benBets ? pickOne([10, 20, 30, 60]) : 0;
      const chips = pickOne([40, 100, 200]);
      situation = { pot, bet, chips };
      setText('situation', bet ? `Ben bets ${bet}` : 'Nobody has bet yet');
      const benNote = bet ? ` (Ben's ${bet} included)` : '';
      setText('chips', `In the middle: ${pot + bet}${benNote}. Your chips: ${chips}.`);
      setText('headline', '');
      setText('explanation', 'Choose a move.');
    };

    const explain = ({ target }) => {
      const move = MOVES[target.dataset.move];
      if (!move) return;
      const [headline, explanation] = move(situation);
      setText('headline', headline);
      setText('explanation', explanation);
    };

    byId('moves').onclick = explain;
    byId('another').onclick = deal;
    deal();
  },
};
