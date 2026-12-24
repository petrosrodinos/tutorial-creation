// The screen for playing a hand against the computer. The rules are in ../heads-up-game.js.

import { byId, render } from '../../../app/kit/exercise.js';
import { equity } from '../hands.js';
import { COMPUTER, HeadsUpGame, STREETS, YOU } from '../heads-up-game.js';
import { percent, setText, showCards } from '../widgets.js';

const COMPUTER_THINKS_MS = 900;

const LAYOUT = `
  <div class="columns">
    <div><p id="computer-name"></p><div id="computer-cards"></div></div>
    <div><p>The board</p><div id="board"></div></div>
    <div><p id="your-name"></p><div id="your-cards"></div></div>
    <div><div class="result" id="pot"></div><p id="log" role="status"></p></div>
  </div>
  <div class="row">
    <button id="fold">Fold</button><button id="call">Check</button><button id="raise">Bet</button>
    <button id="hint">Hint</button><button id="deal">Next hand</button>
  </div>
  <p id="message" role="status"></p>`;

const faceDown = (count) => Array(count).fill(null);

function draw(game) {
  const { board } = game;
  const name = (player) => (game.button === player ? ', on the button' : '');
  byId('computer-cards').innerHTML = showCards(game.showdown ? game.hands[COMPUTER] : faceDown(2));
  byId('your-cards').innerHTML = showCards(game.hands[YOU]);
  byId('board').innerHTML = showCards([...board, ...faceDown(5 - board.length)]);
  setText('computer-name', `Computer: ${game.chips[COMPUTER]} chips${name(COMPUTER)}`);
  setText('your-name', `You: ${game.chips[YOU]} chips${name(YOU)}`);
  setText('pot', `${STREETS[game.street]}, pot ${game.pot}`);
  setText('log', game.log);

  const yourTurn = !game.over && game.turn === YOU;
  const toCall = game.toCall(YOU);
  setText('call', toCall ? `Call ${toCall}` : 'Check');
  setText('raise', game.currentBet ? `Raise to ${game.raiseTo}` : `Bet ${game.raiseTo}`);
  byId('fold').disabled = !yourTurn || !toCall;
  byId('call').disabled = byId('hint').disabled = !yourTurn;
  byId('raise').disabled = !yourTurn || !game.canRaise;
  byId('deal').disabled = !game.over;
}

function hintFor(game) {
  const chance = equity(game.hands[YOU], game.board, 1, 3000);
  let advice;
  if (game.toCall(YOU)) {
    const price = game.priceToCall(YOU);
    const move =
      chance < price + 0.08
        ? 'Folding looks right.'
        : chance > 0.65
          ? 'You could raise.'
          : 'Calling looks fine.';
    advice = `The price to call is ${percent(price)}. ${move}`;
  } else {
    advice = chance > 0.58 ? 'A bet makes sense.' : 'Checking is fine.';
  }
  return `Against a random hand you win about ${percent(chance)}. ${advice} If the computer has been raising, its hand is probably better than random, so be more careful.`;
}

export default {
  title: 'Play against the computer',
  intro:
    "Two-player Hold'em with play chips. Bets have a fixed size here, to keep it simple. The computer uses only its own cards and the board. It never looks at yours.",
  start() {
    render(LAYOUT);
    const game = new HeadsUpGame();
    const screen = byId('computer-cards');
    const stillOpen = () => byId('computer-cards') === screen; // false once the reader opens another lesson

    const update = () => {
      draw(game);
      if (game.over || game.turn !== COMPUTER) return;
      setTimeout(() => {
        if (!stillOpen()) return;
        game.playComputerTurn();
        update();
      }, COMPUTER_THINKS_MS);
    };
    const act = (move) => () => {
      setText('message', '');
      move();
      update();
    };
    const deal = () => {
      const owner = { [YOU]: 'Your', [COMPUTER]: "The computer's" };
      const refilled = game.deal();
      setText('message', refilled.map((player) => `${owner[player]} chips were refilled to 100.`).join(' '));
      update();
    };

    byId('fold').onclick = act(() => game.fold());
    byId('call').onclick = act(() => game.checkOrCall());
    byId('raise').onclick = act(() => game.raise());
    byId('hint').onclick = () => setText('message', hintFor(game));
    byId('deal').onclick = deal;
    deal();
  },
};
