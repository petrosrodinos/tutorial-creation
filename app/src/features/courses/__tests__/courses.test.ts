// Checks that apply to every course, so a new one is covered as soon as it is listed in content/index.ts.
// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { CourseCategoryOptions } from "@/config/constants/dropdowns/courses/course-category.options";
import { COURSES, findLesson } from "@/features/courses/content";
import { EXERCISES } from "@/pages/lesson/components/exercises";
import { joinLesson, missingClips, packDir } from "../../../../scripts/voice/lib/narration";

test("lesson ids are unique, because they are the page addresses", () => {
  const ids = COURSES.flatMap((course) => course.lessons.map((lesson) => lesson.id));
  expect(ids).toEqual([...new Set(ids)]);
  expect(ids.every((id) => /^[a-z0-9-]+$/.test(id))).toBe(true);
});

test("findLesson finds every lesson and nothing else", () => {
  for (const course of COURSES) for (const lesson of course.lessons) expect(findLesson(lesson.id)).toEqual({ course, lesson });
  expect(findLesson("nope")).toBeNull();
  expect(findLesson(undefined)).toBeNull();
});

for (const course of COURSES) {
  describe(course.id, () => {
    test("has everything the home page needs", () => {
      for (const field of ["name", "summary", "intro", "finishedText", "lastLessonText", "credits"] as const)
        expect(course[field], field).toBeTruthy();
      expect(CourseCategoryOptions.map(({ id }) => id)).toContain(course.category);
    });

    test("every recording exists and the packed voice is up to date", () => {
      expect(
        missingClips(course).map((clip) => clip.text),
        "run: npm run voice",
      ).toEqual([]);
      for (const lesson of course.lessons) {
        const { mp3, ranges } = joinLesson(course, lesson);
        expect(course.voice[lesson.id], `${lesson.id}: run npm run voice:pack`).toEqual(ranges);
        expect(mp3.equals(readFileSync(path.join(packDir(course), `${lesson.id}.mp3`))), `${lesson.id}: run npm run voice:pack`).toBe(true);
      }
    });

    for (const lesson of course.lessons) {
      test(`${lesson.id}: content is complete`, () => {
        expect(lesson.name && lesson.summary).toBeTruthy();
        expect(course.lessonIcon(lesson).startsWith("<svg")).toBe(true);
        expect(Boolean(lesson.code) !== Boolean(lesson.tips), "has either code or tips").toBe(true);
        expect(lesson.exercise.title && lesson.exercise.intro).toBeTruthy();
        expect(EXERCISES[lesson.id], "has an exercise component").toBeTypeOf("function");
        for (const { question, options, answer, explanation } of lesson.quiz) expect(options[answer] && explanation, question).toBeTruthy();
      });

      test(`${lesson.id}: drawings are valid`, () => {
        for (const { title, sentences, draw } of lesson.scenes) {
          const svg = draw();
          expect(svg, title).not.toMatch(/undefined|NaN/);
          for (const [, sentence] of svg.matchAll(/data-(?:at|off)="(\d+)"/g)) {
            expect(Number(sentence), `${title}: waits for sentence ${sentence}`).toBeLessThan(sentences.length);
          }
        }
      });
    }
  });
}
