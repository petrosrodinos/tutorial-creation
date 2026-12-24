// Connects sentences to their recordings.
//
// recordings/<course>/<lesson>-<hash>.mp3   one file per sentence, named after what is said
// courses/<course>/voice/<lesson>.mp3       all sentences of a lesson joined, for the website
// courses/<course>/voice/index.js           where each sentence starts and ends in that file
//
// Because the name depends on the text, an edited sentence simply has no recording yet.

import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));

export const recordingsDir = (course) => `${ROOT}recordings/${course.id}`;
export const voiceDir = (course) => `${ROOT}courses/${course.id}/voice`;

function spokenText(course, sentence) {
  return Object.entries(course.pronunciation ?? {}).reduce(
    (text, [written, spoken]) => text.replaceAll(written, spoken),
    sentence,
  );
}

function clipFor(course, lesson, sentence) {
  const text = spokenText(course, sentence);
  const hash = createHash('sha256').update(text).digest('hex').slice(0, 10);
  const name = `${lesson.id}-${hash}.mp3`;
  return { name, text, path: `${recordingsDir(course)}/${name}` };
}

/** Every sentence of a course as { name, text, path }. */
export const allClips = (course) =>
  course.lessons.flatMap((lesson) =>
    lesson.scenes.flatMap((scene) => scene.sentences.map((sentence) => clipFor(course, lesson, sentence))),
  );

export const missingClips = (course) => allClips(course).filter((clip) => !existsSync(clip.path));

/** Joins a lesson's recordings. Returns the mp3 and, per scene and sentence, its [start, end] bytes. */
export function joinLesson(course, lesson) {
  const parts = [];
  let end = 0;
  const ranges = lesson.scenes.map((scene) =>
    scene.sentences.map((sentence) => {
      const mp3 = readFileSync(clipFor(course, lesson, sentence).path);
      parts.push(mp3);
      const start = end;
      end += mp3.length;
      return [start, end];
    }),
  );
  return { mp3: Buffer.concat(parts), ranges };
}
