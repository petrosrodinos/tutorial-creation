// Checks that apply to every course, so a new one is covered as soon as it is in courses/index.js.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { COURSES } from '../courses/index.js';
import { joinLesson, missingClips, voiceDir } from '../tools/lib/narration.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('lesson ids are unique, because they are the page addresses', () => {
  const ids = COURSES.flatMap((course) => course.lessons.map((lesson) => lesson.id));
  assert.deepEqual(ids, [...new Set(ids)]);
});

for (const course of COURSES) {
  test(`${course.id}: has everything the home page needs`, () => {
    for (const field of [
      'category',
      'name',
      'summary',
      'intro',
      'finishedText',
      'lastLessonText',
      'credits',
    ]) {
      assert.ok(course[field], field);
    }
    assert.ok(read('courses/themes.css').includes(`./${course.id}/theme.css`), 'theme is imported');
  });

  test(`${course.id}: every recording exists and the packed voice is up to date`, () => {
    assert.deepEqual(
      missingClips(course).map((clip) => clip.text),
      [],
      'run: npm run voice',
    );
    for (const lesson of course.lessons) {
      const { mp3, ranges } = joinLesson(course, lesson);
      assert.deepEqual(course.voice[lesson.id], ranges, `${lesson.id}: run npm run voice:pack`);
      assert.ok(
        mp3.equals(readFileSync(`${voiceDir(course)}/${lesson.id}.mp3`)),
        `${lesson.id}: run npm run voice:pack`,
      );
    }
  });

  for (const lesson of course.lessons) {
    test(`${course.id}/${lesson.id}: content is complete`, () => {
      assert.ok(lesson.name && lesson.summary);
      assert.ok(course.lessonIcon(lesson).startsWith('<svg'));
      assert.ok(Boolean(lesson.code) !== Boolean(lesson.tips), 'has either code or tips');
      assert.ok(lesson.exercise.title && lesson.exercise.intro);
      assert.equal(typeof lesson.exercise.start, 'function');
      for (const { question, options, answer, explanation } of lesson.quiz) {
        assert.ok(options[answer] && explanation, question);
      }
    });

    test(`${course.id}/${lesson.id}: drawings are valid`, () => {
      for (const { title, sentences, draw } of lesson.scenes) {
        const svg = draw();
        assert.doesNotMatch(svg, /undefined|NaN/, title);
        for (const [, sentence] of svg.matchAll(/data-(?:at|off)="(\d+)"/g)) {
          assert.ok(Number(sentence) < sentences.length, `${title}: waits for sentence ${sentence}`);
        }
      }
    });
  }
}

test('exercises do not reuse an element id from index.html', () => {
  const idsIn = (html) => [...html.matchAll(/\bid="([\w-]+)"/g)].map(([, id]) => id);
  const pageIds = new Set(idsIn(read('index.html')));
  for (const course of COURSES) {
    for (const [, file] of read(`courses/${course.id}/lessons/index.js`).matchAll(/'\.\/(.+?)'/g)) {
      const source = read(`courses/${course.id}/exercises/${file}`);
      const helperIds = [...source.matchAll(/\b(?:slider|select|\w+Field)\('([\w-]+)'/g)].map(([, id]) => id);
      for (const id of [...idsIn(source), ...helperIds]) assert.ok(!pageIds.has(id), `${file}: ${id}`);
    }
  }
});
