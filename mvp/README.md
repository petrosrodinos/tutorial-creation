# Learn from zero

Narrated, animated beginner tutorials. Plain HTML, CSS and JavaScript modules: no build step and nothing to install except [Node](https://nodejs.org) 22.9 or newer, for the local server and the tools.

| Command         | What it does                                                                |
| --------------- | --------------------------------------------------------------------------- |
| `npm start`     | Opens the site on your computer. On Windows, `start.cmd` does the same.     |
| `npm test`      | Checks every course, the maths, the poker rules and the voice files.        |
| `npm run voice` | Records sentences that have no recording yet, then packs them for the site. |

## Layout

```
index.html            the page itself
app/                  the engine: knows nothing about any specific course
  main.js             start here: decides which page to show
  home-page.js        the start page
  lesson-page.js      menu, exercise, side panel, quiz and footer of a lesson
  player.js           plays the scenes in step with the voice
  narrator.js         plays the sound
  storage.js          remembers watched lessons and the speed
  kit/                helpers that every course can use, for drawings and exercises
  styles/
courses/
  index.js            the list of courses
  themes.css          the list of course themes
  <course>/
    course.js         name, texts, category, pronunciation
    theme.css         colours and styles of this course only
    lessons/          one file per lesson: scenes, tips or code, quiz
    exercises/        one file per lesson: the hands-on part
    voice/            made by the tools, do not edit
    *.js              drawings and logic shared by the lessons of this course
recordings/           one recording per sentence, the source of the voice folders
tools/                local server and voice tools
tests/
```

The website is `index.html`, `app/` and `courses/`. Everything else stays on your computer.

## Change or add a lesson

1. Edit a file in `courses/<course>/lessons/`, or copy one and add it to `lessons/index.js` in the same folder. A lesson's `id` is its web address, so it must be unique across all courses.
2. A scene has a `title`, `sentences`, and a `draw()` function that returns SVG for a 480 × 300 stage. `at(1, …)` shows a part when sentence 1 starts. Counting starts at 0.
3. Run `npm run voice`. A recording is named after its sentence, so only new or changed sentences are recorded.
4. Run `npm test`.

## Add a course

1. Create `courses/<id>/` with the same files as an existing course. The folder name must equal the `id` in `course.js`. Start `voice/index.js` with `export default {};`.
2. Add it to `courses/index.js`, and its theme to `courses/themes.css`. The home page groups courses by `category`, so a new category appears by itself.
3. Record and test, as above.

## Recording

Recording uses the OpenAI speech API and costs money. Copy `.env.example` to `.env` and put your key there. Keep `.env` private: Git ignores it and the local server never serves it.
