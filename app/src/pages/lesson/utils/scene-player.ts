// Plays a lesson: draws one scene at a time and reveals it sentence by sentence, in step with the narrator.
// The scene drawings are SVG strings, so the stage element is updated directly; everything else is React state,
// published through subscribe() and getState().

import type { Course, Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { Narrator, PlayerStatuses, wait, type VoicePackLoader } from "@/pages/lesson/utils/narrator";

const SCENE_EXIT_MS = 500; // matches the "out" animation in styles/scene.css
export const ALL_SENTENCES = Number.POSITIVE_INFINITY;

export interface ScenePlayerState {
  sceneIndex: number;
  /** The sentence being spoken, or ALL_SENTENCES when the whole scene is shown. */
  sentence: number;
  playing: boolean;
  finished: boolean;
  voiceEnabled: boolean;
  status: string;
}

export class ScenePlayer {
  #state: ScenePlayerState = { sceneIndex: 0, sentence: ALL_SENTENCES, playing: false, finished: false, voiceEnabled: true, status: "" };
  #listeners = new Set<() => void>();
  #stage: HTMLElement | null = null;
  #course?: Course;
  #lesson?: Lesson;
  #run = 0; // changes on every start and stop, so an old loop can tell it should end
  #narrator: Narrator;
  #onFinished: (lesson: Lesson) => void;

  constructor(loadPack: VoicePackLoader, onFinished: (lesson: Lesson) => void) {
    this.#narrator = new Narrator(loadPack, (status) => this.#set({ status }));
    this.#onFinished = onFinished;
  }

  subscribe = (listener: () => void) => {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  };

  getState = () => this.#state;

  attach(stage: HTMLElement | null) {
    this.#stage = stage;
  }

  open(course: Course, lesson: Lesson, sceneIndex = 0) {
    this.stop();
    if (course !== this.#course) this.#stage?.replaceChildren();
    this.#course = course;
    this.#lesson = lesson;
    this.#set({ finished: false, status: "" });
    this.#showScene(sceneIndex);
    this.#reveal(ALL_SENTENCES);
  }

  toggle = () => {
    if (this.#state.playing) return this.stop();
    if (this.#state.finished) this.#showScene(0);
    this.#set({ status: this.#narrator.enabled ? PlayerStatuses.LOADING : "" });
    void this.#play();
  };

  goTo = (sceneIndex: number) => {
    if (!this.#lesson) return;
    const wasPlaying = this.#state.playing;
    this.stop();
    this.#set({ status: "", finished: false });
    this.#showScene(Math.max(0, Math.min(this.#lesson.scenes.length - 1, sceneIndex)));
    if (wasPlaying) void this.#play();
    else this.#reveal(ALL_SENTENCES);
  };

  stop = () => {
    this.#run++;
    this.#narrator.stop();
    this.#set({ playing: false });
  };

  setRate(rate: number) {
    this.#narrator.setRate(rate);
  }

  toggleVoice = () => {
    this.#narrator.enabled = !this.#narrator.enabled;
    this.#set({ voiceEnabled: this.#narrator.enabled });
    if (this.#state.playing) {
      this.stop();
      this.#set({ status: "" });
      void this.#play();
    }
  };

  dispose() {
    this.stop();
    this.#narrator.dispose();
  }

  async #play() {
    const course = this.#course;
    const lesson = this.#lesson;
    if (!course || !lesson) return;
    const run = ++this.#run;
    const outdated = () => run !== this.#run;
    let sentence = this.#state.sentence === ALL_SENTENCES ? 0 : this.#state.sentence;
    this.#set({ playing: true, finished: false });

    while (true) {
      this.#reveal(sentence);
      const speech = this.#narrator.say(course, lesson, this.#state.sceneIndex, sentence);
      await Promise.all([speech, wait(900)]);
      await wait(260);
      if (outdated()) return;

      sentence++;
      if (sentence < lesson.scenes[this.#state.sceneIndex].sentences.length) continue;
      await wait(700);
      if (outdated()) return;

      if (this.#state.sceneIndex === lesson.scenes.length - 1) return this.#finish(lesson);
      this.#showScene(this.#state.sceneIndex + 1);
      sentence = 0;
      await wait(SCENE_EXIT_MS);
      if (outdated()) return;
    }
  }

  #finish(lesson: Lesson) {
    this.stop();
    this.#reveal(ALL_SENTENCES);
    this.#set({ finished: true, status: PlayerStatuses.FINISHED });
    this.#onFinished(lesson);
  }

  #showScene(index: number) {
    this.#set({ sceneIndex: index, sentence: 0 });
    this.#drawScene();
  }

  #drawScene() {
    const stage = this.#stage;
    const scene = this.#lesson?.scenes[this.#state.sceneIndex];
    if (!stage || !scene || !this.#course) return;
    const previous = stage.querySelector("svg:not(.out)");
    if (previous) {
      previous.setAttribute("class", "out");
      setTimeout(() => previous.remove(), SCENE_EXIT_MS);
    }
    const { backdrop, foreground } = this.#course;
    const title = scene.title.replace(/"/g, "&quot;");
    stage.insertAdjacentHTML(
      "beforeend",
      `<svg class="${previous ? "in" : ""}" viewBox="0 0 480 300" role="img" aria-label="${title}">${backdrop}${scene.draw()}${foreground}</svg>`,
    );
  }

  /** Shows everything up to and including the given sentence. */
  #reveal(sentence: number) {
    this.#set({ sentence });
    const svg = this.#stage?.querySelector("svg:not(.out)");
    if (!svg) return;
    svg.getBoundingClientRect(); // lets the browser see the hidden state first, so that it animates
    for (const element of svg.querySelectorAll<SVGElement>("[data-at]")) {
      const { at, off } = element.dataset;
      element.classList.toggle("on", sentence >= Number(at));
      element.classList.toggle("gone", off != null && sentence >= Number(off));
    }
  }

  #set(patch: Partial<ScenePlayerState>) {
    this.#state = { ...this.#state, ...patch };
    this.#listeners.forEach((listener) => listener());
  }
}
