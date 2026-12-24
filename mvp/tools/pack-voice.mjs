// Joins the recordings into the files the website uses: npm run voice:pack

import { mkdirSync, writeFileSync } from 'node:fs';
import { COURSES } from '../courses/index.js';
import { joinLesson, missingClips, voiceDir } from './lib/narration.mjs';

for (const course of COURSES) {
  const missing = missingClips(course);
  if (missing.length) {
    console.error(
      `${course.name}: ${missing.length} sentences have no recording. Run "npm run voice:record".`,
    );
    process.exitCode = 1;
    continue;
  }
  mkdirSync(voiceDir(course), { recursive: true });
  const entries = course.lessons.map((lesson) => {
    const { mp3, ranges } = joinLesson(course, lesson);
    writeFileSync(`${voiceDir(course)}/${lesson.id}.mp3`, mp3);
    return `  '${lesson.id}': ${JSON.stringify(ranges)},\n`;
  });
  writeFileSync(
    `${voiceDir(course)}/index.js`,
    `// Made by tools/pack-voice.mjs. For each lesson, scene and sentence: its [start, end] bytes in the mp3.\nexport default {\n${entries.join('')}};\n`,
  );
  console.log(`${course.name}: ${course.lessons.length} lessons packed.`);
}
