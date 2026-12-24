// Records every sentence that has no recording yet: npm run voice:record
// Needs OPENAI_API_KEY, from the terminal or from a .env file (see .env.example).

import { mkdirSync, writeFileSync } from 'node:fs';
import { COURSES } from '../courses/index.js';
import { raiseLoudness } from './lib/loudness.mjs';
import { missingClips, recordingsDir } from './lib/narration.mjs';

const PARALLEL = 5;
const ATTEMPTS = 5;
const VOICE_SETTINGS = {
  model: 'gpt-4o-mini-tts',
  voice: 'coral',
  response_format: 'mp3',
  instructions:
    'A warm, calm, friendly teacher talking to a curious beginner. Clear, natural, unhurried but not slow. Same steady tone every time.',
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function requestSpeech(text) {
  const response = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...VOICE_SETTINGS, input: text }),
  });
  if (response.status === 401)
    throw Object.assign(Error('OpenAI did not accept the API key'), { fatal: true });
  if (!response.ok) throw Error(`HTTP ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

/** Returns whether it worked. */
async function record(clip) {
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      writeFileSync(clip.path, raiseLoudness(await requestSpeech(clip.text)));
      return true;
    } catch (error) {
      console.error(`${clip.name}: ${error.message}`);
      if (error.fatal) return false;
      await wait(3000 * attempt);
    }
  }
  return false;
}

const queue = COURSES.flatMap(missingClips);
if (!queue.length) {
  console.log('Every sentence already has a recording.');
} else if (!process.env.OPENAI_API_KEY) {
  console.error(`${queue.length} sentences need a recording. Set OPENAI_API_KEY first, see .env.example.`);
  process.exitCode = 1;
} else {
  for (const course of COURSES) mkdirSync(recordingsDir(course), { recursive: true });
  const total = queue.length;
  let failed = 0;
  const worker = async () => {
    while (queue.length) if (!(await record(queue.shift()))) failed++;
  };
  await Promise.all(Array.from({ length: PARALLEL }, worker));
  console.log(`Recorded ${total - failed} of ${total} sentences.`);
  if (failed) process.exitCode = 1;
}
