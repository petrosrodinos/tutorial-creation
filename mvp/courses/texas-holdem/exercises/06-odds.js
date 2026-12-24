import { byId, onInput, render, select, slider } from '../../../app/kit/exercise.js';
import { meters, setText } from '../widgets.js';

const ONE_CARD = 'one';
const TWO_CARDS = 'two, after an all-in';
const UNSEEN_ON_FLOP = 47;
const UNSEEN_ON_TURN = 46;

function chanceToHit(outs, twoCards) {
  const missRiver = (UNSEEN_ON_TURN - outs) / UNSEEN_ON_TURN;
  const missTurn = twoCards ? (UNSEEN_ON_FLOP - outs) / UNSEEN_ON_FLOP : 1;
  return 1 - missTurn * missRiver;
}

function verdict(expectedWin) {
  if (Math.abs(expectedWin) < 0.5) return 'Break-even: either is fine';
  return expectedWin > 0 ? 'Call' : 'Fold';
}

export default {
  title: 'Should you call?',
  intro: 'Set the situation. The page compares your chance with the price.',
  start() {
    render(`
      <div class="columns">
        ${slider('outs', 'Your outs', 1, 20, 9)}${slider('pot', 'Pot before the bet', 10, 200, 80)}
        ${slider('bet', 'Ben bets', 5, 200, 20)}${select('to-come', 'Cards to come', [ONE_CARD, TWO_CARDS], ONE_CARD)}
      </div>
      <div class="meters" id="comparison"></div>
      <div class="result" id="verdict" role="status"></div>
      <p id="explanation"></p>`);

    onInput(() => {
      const outs = Number(byId('outs').value);
      const pot = Number(byId('pot').value);
      const bet = Number(byId('bet').value);
      const twoCards = byId('to-come').value === TWO_CARDS;

      const chance = chanceToHit(outs, twoCards);
      const finalPot = pot + 2 * bet;
      const price = bet / finalPot;
      const expectedWin = chance * (pot + bet) - (1 - chance) * bet;
      const factor = twoCards ? 4 : 2;

      byId('comparison').innerHTML = meters([
        ['Your chance', chance, 1],
        ['The price', price, 1],
      ]);
      setText('verdict', verdict(expectedWin));
      const sentences = [
        `Shortcut: ${outs} × ${factor} = ${outs * factor}%.`,
        twoCards && outs > 9 && '(Times four guesses too high with this many outs.)',
        `Price: ${bet} ÷ ${finalPot} = ${(price * 100).toFixed(1)}%.`,
        `On average, this call ${expectedWin >= 0 ? 'wins' : 'loses'} ${Math.abs(expectedWin).toFixed(1)} chips.`,
        'That assumes that hitting an out wins the pot, and that there is no later betting.',
      ];
      setText('explanation', sentences.filter(Boolean).join(' '));
    });
  },
};
