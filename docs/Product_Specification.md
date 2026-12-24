# Learn from zero: product specification

Version 1.0, the React app (`app/`). Product summary: `PRODUCT.md`. Visual system: `DESIGN.MD`.

## 1. Scope

| In scope (v1.0)                                                | Out of scope (later)                       |
| -------------------------------------------------------------- | ------------------------------------------ |
| Home page with courses grouped by category                     | Accounts, sign-in for learners             |
| Lesson pages: narrated player, exercise, side panel, quiz      | Content stored in the API, lesson editor   |
| Progress and speed remembered in the browser                   | Progress synced across devices             |
| Two courses: Cryptography (8 lessons), Texas Hold'em (7)       | Analytics, certificates                    |
| Static deployment on Vercel                                    | Changes to the NestJS API (`api/`)         |

The starter's sign-in and admin pages (`/auth/*`, `/admin/*`) are kept unchanged for the later API integration. They are not
linked from the tutorials.

## 2. Pages and addresses

| Address                | Page                                                   |
| ---------------------- | ------------------------------------------------------ |
| `/`                    | Home                                                   |
| `/lessons/:lessonId`   | Lesson. Unknown ids redirect to `/`.                   |
| any other address      | Redirects to `/`                                       |

Lesson ids are unique across courses (`keys`, `xor`, …, `poker-goal`, …). Paths are built only through `Routes` in
`app/src/routes/routes.ts`. Every page is lazy-loaded; a skeleton shows while its code downloads.

## 3. Home page

- Header: "Learn from zero" and "Short animated lessons with voice, things to try, and a quick quiz."
- One section per category, in the order of `CourseCategoryOptions` (Computers and security, Games and strategy). Empty
  categories are hidden.
- One card per course: name, summary, "N lessons" plus ", M watched" when M > 0, the lesson icons with names (links), and a
  call to action:
  - nothing watched: **Start** (first lesson);
  - some watched: **Continue: _first unwatched lesson_**;
  - all watched: **Watch again** (first lesson).

## 4. Lesson page

### 4.1 Header and menu

Course name and intro, an "All tutorials" link, and a menu with every lesson of the course (icon, name, "Watched" when
watched). The current lesson is highlighted and has `aria-current="page"`. While a lesson is open, the page takes the course's
colour theme.

### 4.2 Player

- Shows the lesson name and summary, the stage, the controls, the caption and a status line.
- A lesson is a list of **scenes**; a scene is a title, sentences, and an SVG drawing. Parts of the drawing are tied to a
  sentence and appear (or disappear) when it starts.
- **Play** starts from the current scene. While playing, the button reads **Pause**; at the end, **Play again** (restarts from
  scene 1).
- Timing per sentence: wait for the speech to end and at least 900 ms, then 260 ms. After a scene's last sentence: 700 ms, then
  the next scene slides in (500 ms).
- **Back / Next** and the scene dots jump to a scene. If playing, it continues from there; otherwise the whole scene is shown.
- **Speed**: Slower 0.85, Normal 1, Faster 1.2, Fastest 1.5. Saved in the browser.
- **Voice on / off**: off reads the captions alone, 700 ms + 340 ms per word ÷ speed per sentence. Not saved.
- Keyboard: Space toggles play, Left/Right change scene, except while focus is in a field, link, button or select.
- Caption: scene title, all sentences, the current one highlighted (all highlighted when not playing).
- Status messages:
  - while the recording loads: "Loading the voice…";
  - when it plays: "The voice is playing. No sound? Check your volume, and that this browser tab is not muted.";
  - when the recording fails: "The recorded voice did not load (_reason_). Using your browser's own voice." or "… The captions
    play on their own." if the browser has no voices. Playback continues without stopping;
  - at the end: "Lesson finished. Try the exercise below." The lesson is then marked as watched.

### 4.3 Narration audio

- One mp3 per lesson at `/voice/<course>/<lesson>.mp3` (from `app/public/voice`), fetched once per lesson with axios through
  TanStack Query (`features/narration`) and kept in memory. Each sentence is a byte range listed in
  `features/courses/content/<course>/voice-index.ts`, cut out and played as a blob at the chosen speed.
- The file starts downloading when the lesson opens. A failed download is not retried at once; the next sentence tries again.
- `VITE_VOICE_BASE_URL` (optional) serves the recordings from another host, such as a CDN.

### 4.4 Exercise

Title and intro from the lesson content; the interactive part is a React component chosen by lesson id
(`pages/lesson/components/exercises/index.ts`). All exercises run in the browser, without network calls.

| Lesson          | Exercise                       | Behaviour                                                                         |
| --------------- | ------------------------------ | --------------------------------------------------------------------------------- |
| keys            | Break a Caesar cipher          | Message + key 1–25 → ciphertext and all 25 decryptions, the right one highlighted |
| xor             | Flip the bits yourself         | Letter, 8 tappable key bits, encrypted bits, round trip shown                     |
| hash            | Compare two fingerprints       | Two texts → 256-bit SHA-256 grids, flipped bits in red, count and percentage      |
| exchange        | Agree on a secret              | Two secrets 1–21 on clock 23, matching shared key, "Hunt as Eve" brute force      |
| rsa             | Build your own key pair        | Two primes 11–61 + message 2–99 → keys, lock, unlock; equal primes refused        |
| signatures      | Catch the forger               | Signed vs received text → toy RSA signature check, valid or rejected              |
| quantum         | Find the rhythm                | Number 15–77 + multiplier → repeating bars, period, factors (Shor's idea)         |
| postquantum     | Hide a bit in the noise        | Bit + error 0–48 on clock 97 → what Eve sees, Bob's reading, right or wrong       |
| poker-goal      | Find your best five            | Seven cards, pick five, check / show me / new cards                               |
| poker-hands     | Who wins this pot?             | Two hands and a board, choose the winner, winning cards highlighted, score        |
| poker-round     | Whose turn is it?              | Random button seat and question, answer by seat, hint                             |
| poker-betting   | What does each move do?        | Pot, bet and chips; each move explains cost and outcome; alternates bet / no bet  |
| poker-start     | Test any starting hand         | Two ranks + suits → simulated win share against 1, 2, 3, 5, 8 opponents          |
| poker-odds      | Should you call?               | Outs, pot, bet, cards to come → chance vs price, call / fold / break-even         |
| poker-think     | Play against the computer      | Heads-up Hold'em, fixed bets, 100 chips each, refills at zero, hints              |

### 4.5 Side panel and quiz

- Cryptography lessons show **In your code**: a note, a code snippet and **Copy code** (falls back to selecting the text,
  "Selected, press Ctrl+C"). Poker lessons show a table of tips instead. Exactly one of the two exists per lesson.
- **Check yourself**: three questions. A wrong option turns red ("Not that one. Try again."); the right one turns yellow and
  shows "Correct." with the explanation. Answers are not saved.

### 4.6 Footer

- Text: the course's finished text if every lesson is watched; else "Up next: _next summary_"; on the last lesson the course's
  last-lesson text.
- Button: **Next: _next lesson_**, or **All tutorials** on the last lesson.
- Credits: "The narration is an AI-generated voice." plus the course credits (sources, disclaimers).

## 5. Saved state (browser localStorage)

| Key        | Content                                 | Store               |
| ---------- | --------------------------------------- | ------------------- |
| `progress` | `{ watchedLessonIds: string[] }`        | `stores/progress.ts` |
| `playback` | `{ speed: "0.85" \| "1" \| "1.2" \| "1.5" }` | `stores/playback.ts` |

Storage that is blocked or cleared simply resets progress; nothing else depends on it. (The MVP used `czero-done` and
`czero-speed`; those are not migrated.)

## 6. Content model

`features/courses/interfaces/courses.interfaces.ts`:

- `Course`: id, category, name, summary, intro, finishedText, lastLessonText, credits (HTML), lessonIcon(lesson) → SVG,
  backdrop / foreground SVG, lessons, voice index, pronunciation map (written → spoken, for recording only).
- `Lesson`: id, name, summary, flag or icon, scenes, code or tips, quiz, exercise { title, intro }.
- `Scene`: title, sentences, draw() → SVG markup for a 480 × 300 stage. Helpers `at(sentence, …)` and `move(sentence, …)`
  tie parts to sentences.

To add a course: create `features/courses/content/<id>/` (course.ts, lessons/, drawing helpers), list it in
`content/index.ts`, add its id to `CourseIds`, a category if new (plus its label in `CourseCategoryOptions`), a theme in
`styles/courses/<id>.css`, its exercise components, and record the voice.

## 7. Recording the narration (developers)

- `npm run voice:record` records every sentence that has no recording yet with OpenAI `gpt-4o-mini-tts` (voice "coral"),
  raises the loudness losslessly, and saves `recordings/<course>/<lesson>-<hash>.mp3`. The file name is a hash of the spoken
  text, so an edited sentence is recorded again and unchanged ones are kept.
- `npm run voice:pack` joins the recordings into `public/voice/<course>/<lesson>.mp3` and regenerates `voice-index.ts`.
- `OPENAI_API_KEY` is read only by the recording script, from the shell or `app/.env`. It must never get a `VITE_` prefix
  (that would publish it in the website).
- A test fails if a sentence has no recording or the packed files are out of date.

## 8. Quality requirements

- Accessibility: all controls reachable by keyboard and labelled (scene dots, sliders, selects, bit buttons, cards); live
  status regions for results; 44 px touch targets; visible focus; captions always shown; reduced motion respected.
- Responsive from 360 px wide without horizontal scrolling; light and dark mode from the system setting.
- Performance: each page is its own code chunk, so the tutorials never download the admin pages (the shared bundle is about
  110 kB gzipped). Recordings load per lesson (1.7–2.7 MB each) and are cached by the browser for a day.
- Tests (`npm test`, Vitest): content integrity and voice packs, maths against Node's crypto, all 2,598,960 poker hands,
  equity, chip conservation, the player (play, pause, keyboard, fallback, finish), quiz, speed, copy, and every exercise.

## 9. Deployment

Vercel project with **Root Directory `app`**. `app/vercel.json` sets framework Vite, `npm run build`, output `dist`, rewrites
every address except `/voice/*` and `/assets/*` to `index.html` (so deep links work), and cache headers. Environment variables
are only needed for the starter's API pages (`VITE_API_URL`, …); the tutorials need none.
