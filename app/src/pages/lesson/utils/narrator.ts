// Speaks one sentence at a time: the recorded voice first, then the browser's own voice, then silence with
// enough time to read the caption.

import type { Course, Lesson } from "@/features/courses/interfaces/courses.interfaces";

const MS_PER_WORD = 340;

export const PlayerStatuses = {
  LOADING: "Loading the voice…",
  PLAYING: "The voice is playing. No sound? Check your volume, and that this browser tab is not muted.",
  FINISHED: "Lesson finished. Try the exercise below.",
} as const;

export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Downloads a lesson's recording: one mp3 holding every sentence. */
export type VoicePackLoader = (course: Course, lesson: Lesson) => Promise<ArrayBuffer>;

export class Narrator {
  rate = 1;
  enabled = true;
  /** Chrome drops the speech events if nothing holds a reference to the utterance. */
  utterance?: SpeechSynthesisUtterance;

  #audio = new Audio();
  #blobUrl?: string;
  #turn = 0; // changes on every say() and stop(), so late callbacks can tell they are outdated
  #loadPack: VoicePackLoader;
  #onStatus: (message: string) => void;

  constructor(loadPack: VoicePackLoader, onStatus: (message: string) => void) {
    this.#loadPack = loadPack;
    this.#onStatus = onStatus;
    window.speechSynthesis?.getVoices(); // browsers load this list lazily
  }

  setRate(rate: number) {
    this.rate = rate;
    this.#audio.playbackRate = rate;
  }

  /** Resolves when the sentence has been spoken. After stop() it may never resolve. */
  async say(course: Course, lesson: Lesson, scene: number, sentence: number): Promise<void> {
    const turn = ++this.#turn;
    const text = lesson.scenes[scene].sentences[sentence];
    if (!this.enabled) return wait(this.#readingTime(text));
    try {
      await this.#playRecording(course, lesson, scene, sentence, turn);
    } catch (error) {
      if (turn === this.#turn) await this.#speakWithoutRecording(text, (error as Error).message);
    }
  }

  stop() {
    this.#turn++;
    this.#audio.pause();
    window.speechSynthesis?.cancel();
  }

  /** Frees the last sentence's audio. Call when the player goes away. */
  dispose() {
    this.stop();
    if (this.#blobUrl) URL.revokeObjectURL(this.#blobUrl);
  }

  #readingTime(text: string) {
    return 700 + (text.split(" ").length * MS_PER_WORD) / this.rate;
  }

  // The lesson's mp3 is cut into sentences by byte ranges, and each one plays from a blob.
  async #playRecording(course: Course, lesson: Lesson, scene: number, sentence: number, turn: number) {
    const pack = await this.#loadPack(course, lesson);
    if (turn !== this.#turn) return;
    const range = course.voice[lesson.id]?.[scene]?.[sentence];
    if (!range) throw new Error("no recording for this sentence");
    const [start, end] = range;
    if (this.#blobUrl) URL.revokeObjectURL(this.#blobUrl);
    this.#blobUrl = URL.createObjectURL(new Blob([pack.slice(start, end)], { type: "audio/mpeg" }));

    const audio = this.#audio;
    const finished = new Promise<void>((resolve, reject) => {
      audio.onended = () => resolve();
      audio.onerror = () => reject(new Error(audio.error?.message || "media error"));
    });
    audio.src = this.#blobUrl;
    audio.playbackRate = audio.defaultPlaybackRate = this.rate;
    finished.catch(() => {}); // play() reports the same error first
    await audio.play();
    if (turn === this.#turn) this.#onStatus(PlayerStatuses.PLAYING);
    await finished;
  }

  #speakWithoutRecording(text: string, reason: string): Promise<unknown> {
    const speech = window.speechSynthesis;
    const canSpeak = (speech?.getVoices().length ?? 0) > 0;
    this.#onStatus(
      `The recorded voice did not load (${reason}). ` + (canSpeak ? "Using your browser's own voice." : "The captions play on their own."),
    );
    if (!canSpeak) return wait(this.#readingTime(text));

    const spoken = new Promise((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text);
      this.utterance = utterance;
      utterance.lang = "en-US";
      utterance.rate = this.rate;
      utterance.onend = utterance.onerror = resolve;
      speech.speak(utterance);
    });
    return Promise.race([spoken, wait(this.#readingTime(text) * 3 + 4000)]);
  }
}
