// Speaks one sentence at a time: the recorded voice first, then the browser's own voice, then silence with
// enough time to read the caption.

const MS_PER_WORD = 340;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export class Narrator {
  rate = 1;
  enabled = true;

  #audio = new Audio();
  #packs = new Map();
  #blobUrl;
  #turn = 0; // changes on every say() and stop(), so late callbacks can tell they are outdated
  #onStatus;

  constructor(onStatus) {
    this.#onStatus = onStatus;
    window.speechSynthesis?.getVoices(); // browsers load this list lazily
  }

  setRate(rate) {
    this.rate = rate;
    this.#audio.playbackRate = rate;
  }

  /** Starts downloading a lesson's recording. Failures surface later, in say(). */
  preload(course, lesson) {
    this.#loadPack(course, lesson).catch(() => {});
  }

  /** Resolves when the sentence has been spoken. After stop() it may never resolve. */
  async say(course, lesson, scene, sentence) {
    const turn = ++this.#turn;
    const text = lesson.scenes[scene].sentences[sentence];
    if (!this.enabled) return wait(this.#readingTime(text));
    try {
      await this.#playRecording(course, lesson, scene, sentence, turn);
    } catch (error) {
      if (turn === this.#turn) await this.#speakWithoutRecording(text, error.message);
    }
  }

  stop() {
    this.#turn++;
    this.#audio.pause();
    window.speechSynthesis?.cancel();
  }

  #readingTime(text) {
    return 700 + (text.split(' ').length * MS_PER_WORD) / this.rate;
  }

  // Each lesson is one mp3, cut into sentences here. They play from blobs, because the hosted page
  // is not allowed to stream media files directly.
  #loadPack(course, lesson) {
    const url = `courses/${course.id}/voice/${lesson.id}.mp3`;
    if (!this.#packs.has(url)) {
      const pack = fetch(url).then((response) => {
        if (!response.ok) throw Error(`HTTP ${response.status}`);
        return response.arrayBuffer();
      });
      pack.catch(() => this.#packs.delete(url)); // allow another try
      this.#packs.set(url, pack);
    }
    return this.#packs.get(url);
  }

  async #playRecording(course, lesson, scene, sentence, turn) {
    const pack = await this.#loadPack(course, lesson);
    if (turn !== this.#turn) return;
    const [start, end] = course.voice[lesson.id][scene][sentence];
    if (this.#blobUrl) URL.revokeObjectURL(this.#blobUrl);
    this.#blobUrl = URL.createObjectURL(new Blob([pack.slice(start, end)], { type: 'audio/mpeg' }));

    const audio = this.#audio;
    const finished = new Promise((resolve, reject) => {
      audio.onended = resolve;
      audio.onerror = () => reject(Error(audio.error?.message || 'media error'));
    });
    audio.src = this.#blobUrl;
    audio.playbackRate = audio.defaultPlaybackRate = this.rate;
    finished.catch(() => {}); // play() reports the same error first
    await audio.play();
    if (turn === this.#turn) {
      this.#onStatus(
        'The voice is playing. No sound? Check your volume, and that this browser tab is not muted.',
      );
    }
    await finished;
  }

  #speakWithoutRecording(text, reason) {
    const speech = window.speechSynthesis;
    const canSpeak = speech?.getVoices().length > 0;
    this.#onStatus(
      `The recorded voice did not load (${reason}). ` +
        (canSpeak ? "Using your browser's own voice." : 'The captions play on their own.'),
    );
    if (!canSpeak) return wait(this.#readingTime(text));

    const spoken = new Promise((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text);
      this.utterance = utterance; // Chrome drops the events if nothing holds a reference
      utterance.lang = 'en-US';
      utterance.rate = this.rate;
      utterance.onend = utterance.onerror = resolve;
      speech.speak(utterance);
    });
    return Promise.race([spoken, wait(this.#readingTime(text) * 3 + 4000)]);
  }
}
