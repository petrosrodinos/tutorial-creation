import { byId, render } from '../../../app/kit/exercise.js';
import { PLAYER_NAMES, dealerButton, table, towardsPot } from '../drawing.js';
import { pickOne, setText } from '../widgets.js';

// `seat` counts clockwise from the button.
const QUESTIONS = [
  { question: 'Who pays the small blind?', seat: 1, hint: 'It is the seat right after the button.' },
  { question: 'Who pays the big blind?', seat: 2, hint: 'It is two seats after the button.' },
  { question: 'Who acts first before the flop?', seat: 3, hint: 'It is the seat after the big blind.' },
  {
    question: 'Everyone is still in. Who acts first on the flop?',
    seat: 1,
    hint: 'It is the first player after the button, here the small blind.',
  },
  {
    question: 'Everyone is still in. Who acts last on the river?',
    seat: 0,
    hint: 'It is the button. That is why it is the best seat.',
  },
  { question: 'Who gets the button in the next hand?', seat: 1, hint: 'It moves one seat clockwise.' },
];

export default {
  title: 'Whose turn is it?',
  intro:
    'The button is at a random seat, marked D. Play goes clockwise: from you to Ana, then up and around.',
  start() {
    const seatButtons = PLAYER_NAMES.map((name, seat) => `<button data-seat="${seat}">${name}</button>`);
    render(`
      <div class="columns">
        <svg id="table" class="poker-table" viewBox="40 0 400 250" role="img"></svg>
        <div class="stack">
          <div class="result" id="question"></div>
          <div class="row" id="seats">${seatButtons.join('')}</div>
          <p id="feedback" role="status"></p>
          <div class="row"><button id="another">Another question</button></div>
        </div>
      </div>`);

    let buttonSeat;
    let current;

    const drawTable = (activeSeat) => {
      byId('table').innerHTML = table(activeSeat) + dealerButton(...towardsPot(buttonSeat, 46));
    };

    const ask = () => {
      buttonSeat = Math.floor(Math.random() * PLAYER_NAMES.length);
      current = pickOne(QUESTIONS.filter((question) => question !== current));
      drawTable();
      byId('table').setAttribute(
        'aria-label',
        `Six players clockwise: ${PLAYER_NAMES.join(', ')}. ${PLAYER_NAMES[buttonSeat]} has the button.`,
      );
      setText('question', current.question);
      setText('feedback', '');
    };

    const answer = ({ target }) => {
      if (!target.dataset.seat) return;
      const choice = Number(target.dataset.seat);
      const correct = choice === (buttonSeat + current.seat) % PLAYER_NAMES.length;
      drawTable(correct ? choice : undefined);
      setText(
        'feedback',
        correct ? `Correct. ${current.hint}` : `Not ${PLAYER_NAMES[choice]}. Hint: ${current.hint}`,
      );
    };

    byId('seats').onclick = answer;
    byId('another').onclick = ask;
    ask();
  },
};
