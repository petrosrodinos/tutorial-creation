// Everything around the player on a lesson page: lesson menu, exercise, side panel, quiz and footer.

import { byId, exerciseRoot } from './kit/exercise.js';
import { isWatched } from './storage.js';

export function renderLessonPage(course, lesson) {
  byId('lesson-name').textContent = lesson.name;
  byId('lesson-summary').textContent = lesson.summary;
  renderProgress(course, lesson);
  renderExercise(lesson.exercise);
  renderSidePanel(lesson);
  renderQuiz(lesson.quiz);
}

/** The parts that change when a lesson has been watched. */
export function renderProgress(course, lesson) {
  renderMenu(course, lesson);
  renderFooter(course, lesson);
}

function renderMenu({ lessons, lessonIcon }, current) {
  const menu = byId('menu');
  menu.style.setProperty('--lesson-count', lessons.length);
  menu.innerHTML = lessons
    .map(
      (lesson) =>
        `<a href="#${lesson.id}" ${lesson === current ? 'aria-current="true"' : ''}>${lessonIcon(lesson)}${lesson.name}${isWatched(lesson) ? '<small>Watched</small>' : ''}</a>`,
    )
    .join('');
}

function renderFooter(course, lesson) {
  const next = course.lessons[course.lessons.indexOf(lesson) + 1];
  const allWatched = course.lessons.every(isWatched);
  byId('footer-text').textContent = allWatched
    ? course.finishedText
    : next
      ? `Up next: ${next.summary}`
      : course.lastLessonText;
  const button = byId('footer-next');
  button.textContent = next ? `Next: ${next.name}` : 'All tutorials';
  button.onclick = () => {
    location.hash = next?.id ?? 'home';
  };
}

function renderExercise({ title, intro, start }) {
  byId('exercise-title').textContent = title;
  byId('exercise-intro').textContent = intro;
  exerciseRoot().oninput = null; // left over from the previous exercise
  start();
}

/** A lesson has either `code` to copy or a table of `tips`. */
function renderSidePanel({ code, tips }) {
  const panel = byId('side-panel');
  if (tips) {
    const rows = tips.rows.map(([term, meaning]) => `<dt>${term}</dt><dd>${meaning}</dd>`);
    panel.innerHTML = `<h3>${tips.title}</h3><p>${tips.note}</p><dl>${rows.join('')}</dl>`;
    return;
  }
  panel.innerHTML = '<h3>In your code</h3><p></p><pre></pre><button>Copy code</button>';
  panel.querySelector('p').textContent = code.note;
  const pre = panel.querySelector('pre');
  pre.textContent = code.source;
  const button = panel.querySelector('button');
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.source);
      button.textContent = 'Copied';
    } catch {
      getSelection().selectAllChildren(pre);
      button.textContent = 'Selected, press Ctrl+C';
    }
  };
}

function renderQuiz(questions) {
  const quiz = byId('quiz');
  quiz.innerHTML = questions
    .map(
      ({ question, options }, i) =>
        `<fieldset data-question="${i}"><legend>${question}</legend>${options.map((option, j) => `<button data-option="${j}">${option}</button>`).join('')}<p role="status"></p></fieldset>`,
    )
    .join('');
  quiz.onclick = ({ target }) => {
    const button = target.closest('button');
    if (!button) return;
    const fieldset = button.closest('fieldset');
    const { answer, explanation } = questions[fieldset.dataset.question];
    const correct = Number(button.dataset.option) === answer;
    button.className = correct ? 'ok' : 'no';
    fieldset.querySelector('p').textContent = correct
      ? `Correct. ${explanation}`
      : 'Not that one. Try again.';
  };
}
