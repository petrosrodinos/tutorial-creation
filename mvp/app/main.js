// Entry point: shows the home page or a lesson, depending on the address (#lesson-id).

import { COURSES } from '../courses/index.js';
import { renderHomePage } from './home-page.js';
import { byId, exerciseRoot } from './kit/exercise.js';
import { renderLessonPage, renderProgress } from './lesson-page.js';
import { Player } from './player.js';
import { markWatched } from './storage.js';

let current = null; // { course, lesson }, or null on the home page

const player = new Player({
  onFinished: (lesson) => {
    markWatched(lesson);
    renderProgress(current.course, lesson);
  },
});

function findLesson(id) {
  for (const course of COURSES) {
    const lesson = course.lessons.find((l) => l.id === id);
    if (lesson) return { course, lesson };
  }
  return null;
}

function showFrame(course) {
  byId('home').hidden = Boolean(course);
  for (const id of ['lesson', 'menu', 'home-link', 'footer-text', 'footer-next']) byId(id).hidden = !course;
  document.body.dataset.course = course?.id ?? '';
  byId('site-name').textContent = course?.name ?? 'Learn from zero';
  byId('site-intro').textContent =
    course?.intro ?? 'Short animated lessons with voice, things to try, and a quick quiz.';
  byId('credits').innerHTML = course?.credits ?? '';
}

function open(id, sceneIndex) {
  current = findLesson(id);
  showFrame(current?.course);
  if (current) {
    player.open(current.course, current.lesson, sceneIndex);
    renderLessonPage(current.course, current.lesson);
  } else {
    player.stop();
    renderHomePage(COURSES);
  }
}

addEventListener('hashchange', () => {
  open(location.hash.slice(1));
  scrollTo(0, 0);
});

addEventListener('keydown', (event) => {
  const typing = event.target.closest?.('input, select, button, a, pre');
  if (!current || typing || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === ' ') {
    event.preventDefault();
    player.toggle();
  }
  if (event.key === 'ArrowRight') player.goTo(player.sceneIndex + 1);
  if (event.key === 'ArrowLeft') player.goTo(player.sceneIndex - 1);
});

// claude.ai reloads the page when a new version is saved. These two functions keep the reader's place.
const exerciseFields = () => [...exerciseRoot().querySelectorAll('input, select')];

const takeSnapshot = () => ({
  id: current?.lesson.id ?? 'home',
  scene: player.sceneIndex,
  fields: current ? exerciseFields().map((field) => [field.id, field.value]) : [],
});

function start({ id = location.hash.slice(1), scene, fields = [] } = {}) {
  open(id, scene);
  for (const [fieldId, value] of fields) {
    const field = exerciseFields().find((f) => f.id === fieldId);
    if (!field) continue;
    field.value = value;
    field.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

const hot = window.claude?.hot;
hot?.snapshot?.(takeSnapshot);
if (hot?.ready) hot.ready(start);
else start(hot?.data);
