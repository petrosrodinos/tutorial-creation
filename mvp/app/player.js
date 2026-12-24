// Plays a lesson: draws one scene at a time and reveals it sentence by sentence, in step with the narrator.

import { byId } from './kit/exercise.js';
import { Narrator } from './narrator.js';
import { loadSpeed, saveSpeed } from './storage.js';

const SCENE_EXIT_MS = 500; // matches the "out" animation in player.css
const ALL_SENTENCES = Infinity;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export class Player {
  sceneIndex = 0;

  #course;
  #lesson;
  #sentence = 0;
  #playing = false;
  #finished = false;
  #run = 0; // changes on every start and stop, so an old loop can tell it should end
  #narrator = new Narrator((message) => this.#setStatus(message));
  #onFinished;

  constructor({ onFinished }) {
    this.#onFinished = onFinished;
    byId('play').onclick = () => this.toggle();
    byId('back').onclick = () => this.goTo(this.sceneIndex - 1);
    byId('next').onclick = () => this.goTo(this.sceneIndex + 1);
    byId('dots').onclick = ({ target }) => {
      if (target.dataset.scene) this.goTo(Number(target.dataset.scene));
    };
    byId('sound').onclick = () => this.#toggleVoice();
    this.#setUpSpeed();
  }

  open(course, lesson, sceneIndex = 0) {
    this.stop();
    if (course !== this.#course) byId('stage').replaceChildren();
    this.#course = course;
    this.#lesson = lesson;
    this.#finished = false;
    this.#setStatus('');
    this.#showScene(sceneIndex);
    this.#reveal(ALL_SENTENCES);
    this.#updateButtons();
    this.#narrator.preload(course, lesson);
  }

  toggle() {
    if (this.#playing) return this.stop();
    if (this.#finished) this.#showScene(0);
    this.#setStatus(this.#narrator.enabled ? 'Loading the voice…' : '');
    this.#play();
  }

  goTo(sceneIndex) {
    const wasPlaying = this.#playing;
    this.stop();
    this.#setStatus('');
    this.#finished = false;
    this.#showScene(Math.max(0, Math.min(this.#lesson.scenes.length - 1, sceneIndex)));
    if (wasPlaying) this.#play();
    else this.#reveal(ALL_SENTENCES);
    this.#updateButtons();
  }

  stop() {
    this.#run++;
    this.#playing = false;
    this.#narrator.stop();
    this.#updateButtons();
  }

  async #play() {
    const run = ++this.#run;
    const outdated = () => run !== this.#run;
    this.#playing = true;
    this.#finished = false;
    this.#updateButtons();

    while (true) {
      this.#reveal(this.#sentence);
      const speech = this.#narrator.say(this.#course, this.#lesson, this.sceneIndex, this.#sentence);
      await Promise.all([speech, wait(900)]);
      await wait(260);
      if (outdated()) return;

      this.#sentence++;
      if (this.#sentence < this.#scene.sentences.length) continue;
      await wait(700);
      if (outdated()) return;

      if (this.sceneIndex === this.#lesson.scenes.length - 1) return this.#finish();
      this.#showScene(this.sceneIndex + 1);
      await wait(SCENE_EXIT_MS);
      if (outdated()) return;
    }
  }

  #finish() {
    this.stop();
    this.#finished = true;
    this.#sentence = 0;
    this.#reveal(ALL_SENTENCES);
    this.#updateButtons();
    this.#setStatus('Lesson finished. Try the exercise below.');
    this.#onFinished(this.#lesson);
  }

  get #scene() {
    return this.#lesson.scenes[this.sceneIndex];
  }

  #showScene(index) {
    this.sceneIndex = index;
    this.#sentence = 0;
    this.#drawScene();
    byId('caption').innerHTML =
      `<b>${this.#scene.title}</b>` + this.#scene.sentences.map((text) => `<span>${text}</span>`).join(' ');
    byId('dots').innerHTML = this.#lesson.scenes
      .map(
        ({ title }, i) =>
          `<button data-scene="${i}" title="${title}" aria-label="Scene ${i + 1}: ${title}" class="${i < index ? 'past' : ''}" ${i === index ? 'aria-current="true"' : ''}></button>`,
      )
      .join('');
  }

  #drawScene() {
    const stage = byId('stage');
    const previous = stage.querySelector('svg:not(.out)');
    if (previous) {
      previous.setAttribute('class', 'out');
      setTimeout(() => previous.remove(), SCENE_EXIT_MS);
    }
    const { backdrop, foreground } = this.#course;
    stage.insertAdjacentHTML(
      'beforeend',
      `<svg class="${previous ? 'in' : ''}" viewBox="0 0 480 300" role="img" aria-label="${this.#scene.title}">${backdrop}${this.#scene.draw()}${foreground}</svg>`,
    );
  }

  /** Shows everything up to and including the given sentence. */
  #reveal(sentence) {
    const svg = byId('stage').querySelector('svg:not(.out)');
    svg.getBoundingClientRect(); // lets the browser see the hidden state first, so that it animates
    for (const { classList, dataset } of svg.querySelectorAll('[data-at]')) {
      classList.toggle('on', sentence >= Number(dataset.at));
      classList.toggle('gone', dataset.off != null && sentence >= Number(dataset.off));
    }
    byId('caption')
      .querySelectorAll('span')
      .forEach((span, i) => span.classList.toggle('now', i === sentence || sentence === ALL_SENTENCES));
  }

  #toggleVoice() {
    this.#narrator.enabled = !this.#narrator.enabled;
    if (this.#playing) {
      this.stop();
      this.#setStatus('');
      this.#play();
    }
    this.#updateButtons();
  }

  #setUpSpeed() {
    const speed = byId('speed');
    speed.value = loadSpeed();
    if (!speed.value) speed.value = '1';
    this.#narrator.setRate(Number(speed.value));
    speed.onchange = () => {
      this.#narrator.setRate(Number(speed.value));
      saveSpeed(speed.value);
    };
  }

  #updateButtons() {
    byId('play').textContent = this.#playing ? 'Pause' : this.#finished ? 'Play again' : 'Play';
    byId('sound').textContent = this.#narrator.enabled ? 'Voice on' : 'Voice off';
    byId('sound').setAttribute('aria-pressed', this.#narrator.enabled);
  }

  #setStatus(message) {
    byId('status').textContent = message;
  }
}
