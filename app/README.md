# Learn from zero (web app)

Narrated, animated beginner tutorials: Cryptography from zero and Texas Hold'em from zero. A React single-page app built on
the shadcn/ui starter. Product: `../PRODUCT.md`. Behaviour: `../docs/Product_Specification.md`. Design: `../DESIGN.MD`.

## Run it

Needs Node 22.9 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # Vitest: content, maths, poker engine, pages and every exercise
npm run build      # type-check and build to dist/
npm run preview    # serve the build
```

## Deploy on Vercel

Import the repository in Vercel and set **Root Directory** to `app`. Everything else comes from `vercel.json` (framework
Vite, `npm run build`, output `dist`, deep links rewritten to `index.html`, cache headers for `/voice` and `/assets`).
The tutorials need no environment variables. Or from this folder: `npx vercel` then `npx vercel --prod`.

## Where things are

```
src/
  routes/                     Routes object (all paths) and the router, pages lazy-loaded
  config/
    api/routes.ts             ApiRoutes (starter API) and AssetRoutes (voice files)
    environments/             environments object, the only place that reads import.meta.env
    constants/dropdowns/      select options: playback speed, course categories, exercise choices
  features/
    courses/                  data only, no UI
      interfaces/             Course, Lesson, Scene, Quiz… types and const-object enums
      content/<course>/       course.ts, lessons/NN-*.ts, drawing helpers, voice-index.ts (generated)
      content/index.ts        COURSES and findLesson()
      hooks/use-courses.ts    useCourses(), useLesson()
      utils/                  scene drawing kit, cryptography maths, cards, hand ranking, heads-up game engine
    narration/                voice pack service (axios) and TanStack Query options
  pages/
    home/                     home page and course card
    lesson/                   lesson page; components/ (player, menu, quiz, side panel, footer, exercises/),
                              hooks/ (use-scene-player, use-course-theme), utils/ (scene-player, narrator)
  stores/progress.ts          watched lessons (Zustand, persisted)
  stores/playback.ts          speed (persisted) and voice on/off
  styles/                     scene animation classes and course colour themes (the drawings are SVG strings)
  components/layout/          site header and footer, lesson icon, page skeleton
public/voice/<course>/        one mp3 per lesson (generated)
recordings/<course>/          one mp3 per sentence, the source of the packed voice
scripts/voice/                voice:record and voice:pack
```

The sign-in and admin pages of the starter (`/auth`, `/admin`) are untouched and wait for the API integration.

## Add or change a lesson

1. Edit `src/features/courses/content/<course>/lessons/NN-name.ts`. Each scene has sentences and a `draw()` that returns SVG;
   wrap parts in `at(sentenceIndex, svg)` to reveal them with that sentence.
2. Exercises are React components in `src/pages/lesson/components/exercises/<course>/`, registered by lesson id in
   `exercises/index.ts`.
3. Record and pack the voice (below). `npm test` fails until the recordings match the text.

## Narration

```bash
npm run voice          # record missing sentences, then pack
npm run voice:record   # needs OPENAI_API_KEY
npm run voice:pack     # rebuild public/voice and voice-index.ts
```

Put `OPENAI_API_KEY=…` in `app/.env` (git-ignored) or in the shell. It is read only by the recording script. Never name it
`VITE_…`: Vite would put it into the public website.

## Stack

React 19, Vite 7, TypeScript, Tailwind CSS 4, shadcn/ui (Radix), TanStack Query, Zustand, axios, react-router 7, Vitest +
Testing Library, tsx for scripts.
