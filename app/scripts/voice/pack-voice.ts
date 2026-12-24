// Joins the recordings into the files the website uses: npm run voice:pack

import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { COURSES } from "@/features/courses/content";
import type { ByteRange } from "@/features/courses/interfaces/courses.interfaces";
import { joinLesson, missingClips, packDir, voiceIndexFile, voiceIndexSource } from "./lib/narration";

for (const course of COURSES) {
  const missing = missingClips(course);
  if (missing.length) {
    console.error(`${course.name}: ${missing.length} sentences have no recording. Run "npm run voice:record".`);
    process.exitCode = 1;
    continue;
  }
  mkdirSync(packDir(course), { recursive: true });
  const ranges: Record<string, ByteRange[][]> = {};
  for (const lesson of course.lessons) {
    const joined = joinLesson(course, lesson);
    writeFileSync(path.join(packDir(course), `${lesson.id}.mp3`), joined.mp3);
    ranges[lesson.id] = joined.ranges;
  }
  writeFileSync(voiceIndexFile(course), voiceIndexSource(course, ranges));
  console.log(`${course.name}: ${course.lessons.length} lessons packed.`);
}
