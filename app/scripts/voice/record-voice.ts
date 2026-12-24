// Records every sentence that has no recording yet: npm run voice:record
// Needs OPENAI_API_KEY in the terminal or in app/.env. It is only read here, on your computer:
// never give it a VITE_ prefix, which would put it into the website.

import { mkdirSync, writeFileSync } from "node:fs";
import { COURSES } from "@/features/courses/content";
import { raiseLoudness } from "./lib/loudness";
import { missingClips, recordingsDir, type Clip } from "./lib/narration";

const PARALLEL = 5;
const ATTEMPTS = 5;
const VOICE_SETTINGS = {
  model: "gpt-4o-mini-tts",
  voice: "coral",
  response_format: "mp3",
  instructions:
    "A warm, calm, friendly teacher talking to a curious beginner. Clear, natural, unhurried but not slow. Same steady tone every time.",
};

class FatalError extends Error {}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function requestSpeech(text: string): Promise<Uint8Array> {
  const response = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ ...VOICE_SETTINGS, input: text }),
  });
  if (response.status === 401) throw new FatalError("OpenAI did not accept the API key");
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
}

/** Returns whether it worked. */
async function record(clip: Clip): Promise<boolean> {
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      writeFileSync(clip.path, raiseLoudness(await requestSpeech(clip.text)));
      return true;
    } catch (error) {
      console.error(`${clip.name}: ${(error as Error).message}`);
      if (error instanceof FatalError) return false;
      await wait(3000 * attempt);
    }
  }
  return false;
}

const queue = COURSES.flatMap(missingClips);
if (!queue.length) {
  console.log("Every sentence already has a recording.");
} else if (!process.env.OPENAI_API_KEY) {
  console.error(`${queue.length} sentences need a recording. Set OPENAI_API_KEY first, see .env.template.`);
  process.exitCode = 1;
} else {
  for (const course of COURSES) mkdirSync(recordingsDir(course), { recursive: true });
  const total = queue.length;
  let failed = 0;
  const worker = async () => {
    while (queue.length) if (!(await record(queue.shift()!))) failed++;
  };
  await Promise.all(Array.from({ length: PARALLEL }, worker));
  console.log(`Recorded ${total - failed} of ${total} sentences.`);
  if (failed) process.exitCode = 1;
}
