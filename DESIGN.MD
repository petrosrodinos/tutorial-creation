---
version: 1.0
name: Learn-from-zero-design
description: A bold, classroom-poster interface for narrated, animated beginner tutorials. Each lesson is a full-width coloured stage (navy for cryptography, card-table green for poker) where flat SVG drawings appear sentence by sentence under a voice. Signal yellow marks the one thing to press or read next; red marks a change, a mistake or focus. Type is a condensed, sturdy sans (Barlow Semi Condensed) for headings over Barlow for reading, with Red Hat Mono for numbers, bits and code. No shadows, no gradients, no imagery other than the drawings: colour blocks carry the hierarchy.

colors:
  # Shared (light value / dark value where they differ)
  background: "#ffffff / #071433"
  foreground: "#0a1c4a / #eef3ff"
  muted-foreground: "#4a5880 / #a9b8de"
  border: "#c9d3ec / #2a3d73"
  stage: "#0b3b9e / #0a2f80"
  stage-deep: "#06205e"
  on-stage: "#ffffff"
  on-stage-soft: "#d5e1ff"
  caption-dim: "#b9ccfb"
  progress: "#6f93e6"
  exercise: "#ffd21f / #10265e"
  field: "#ffffff / #071433"
  chart: "#0b3b9e / #8fb2ff"
  track: "#00000022 / #ffffff22"
  hover: "#edf2ff / #10265e"
  signal: "#ffd21f"
  on-signal: "#06205e"
  alert: "#e0242e"
  # Texas Hold'em theme (overrides the same names)
  poker-background: "#ffffff / #051c16"
  poker-foreground: "#0a2a22 / #eafaf3"
  poker-stage: "#0b6149 / #0a4e3b"
  poker-stage-deep: "#062b23"
  poker-on-stage-soft: "#d3f0e3"
  poker-caption-dim: "#a5d6c2"
  poker-progress: "#4d9f86"
  poker-exercise: "#ffd21f / #0b3a2d"
  poker-chart: "#0b6149 / #7fd0b3"
  poker-hover: "#e4f4ed / #0d3a2d"
  # Drawing palette (inside the SVG scenes only)
  draw-yellow: "#ffd21f"
  draw-red: "#e0242e"
  draw-navy: "#06205e"
  draw-blue: "#0b3b9e"
  draw-pale-blue: "#a9c4ff"
  draw-felt: "#07493a"
  draw-mint: "#bfe8d6"
  draw-card-red: "#d3202b"
  draw-card-black: "#14181f"
  draw-chip-blue: "#1450c8"
  draw-rail: "#5b2f1c"

typography:
  site-title:
    fontFamily: "Barlow Semi Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: 23px
    fontWeight: 700
    lineHeight: 1.08
  lesson-title:
    fontFamily: "Barlow Semi Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: clamp(32px, 4.6vw, 48px)
    fontWeight: 700
    lineHeight: 1.08
  course-title:
    fontFamily: "Barlow Semi Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: clamp(30px, 3.8vw, 42px)
    fontWeight: 700
    lineHeight: 1.08
  section-title:
    fontFamily: "Barlow Semi Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.08
  category-title:
    fontFamily: "Barlow Semi Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: clamp(26px, 3.4vw, 34px)
    fontWeight: 700
  caption:
    fontFamily: "Barlow, Segoe UI, sans-serif"
    fontSize: clamp(18px, 2.1vw, 22px)
    fontWeight: 400
    lineHeight: 1.45
  scene-title:
    fontFamily: "Barlow Semi Condensed, Barlow, sans-serif"
    fontSize: 20px
    fontWeight: 700
  body:
    fontFamily: "Barlow, Segoe UI, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  button:
    fontFamily: "Barlow, Segoe UI, sans-serif"
    fontSize: 17px
    fontWeight: 600
  small:
    fontFamily: "Barlow, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.2
  result:
    fontFamily: "Red Hat Mono, Consolas, monospace"
    fontSize: clamp(24px, 3.6vw, 38px)
    fontWeight: 700
    lineHeight: 1.2
  code:
    fontFamily: "Red Hat Mono, Consolas, monospace"
    fontSize: 14.5px
    fontWeight: 500
    lineHeight: 1.6

rounded:
  sm: 3px
  md: 6px
  lg: 8px
  bit: 5px
  card: 7px

spacing:
  page-max-width: 1160px
  page-gutter: max(16px, 3vw)
  touch-target: 44px
  control-gap: 10px
  section-padding-player: 22px 0 26px
  section-padding-exercise: 36px 0 42px
  section-padding-extras: 38px 0
  extras-gap: 36px 52px

components:
  button-signal:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    border: 2px solid signal
    height: 44px
  button-line:
    backgroundColor: transparent
    textColor: currentColor
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    border: 2px solid currentColor
    height: 44px
  course-card:
    backgroundColor: "{colors.stage}"
    textColor: "{colors.on-stage}"
    rounded: "{rounded.lg}"
    padding: clamp(20px, 3vw, 34px)
  stage:
    aspectRatio: 480 / 300
    maxHeight: 50vh
    backgroundColor: "{colors.stage}"
  scene-dot:
    height: 8px (current 14px), inside a 44px touch target
    color: "{colors.progress}" / past "{colors.on-stage}" / current "{colors.signal}"
  speed-select:
    backgroundColor: "{colors.stage-deep}"
    border: 2px solid white
    height: 44px
  exercise-field:
    backgroundColor: "{colors.field}"
    border: 2px solid foreground
    rounded: "{rounded.md}"
    height: 46px
  slider:
    track: "{colors.track}"
    range: "{colors.alert}"
    thumb: 24px white with 2px alert border
  meter:
    track: "{colors.track}"
    fill: "{colors.chart}"
    height: 26px
    rounded: "{rounded.sm}"
  quiz-option:
    border: 2px solid border
    correct: signal background, on-signal text
    wrong: alert background, white text
  playing-card:
    width: 62px
    selected: lifted 8px with a 4px alert outline
---

## Overview

Learn from zero teaches hard subjects to complete beginners with short narrated animations. The interface works like a classroom
poster: big blocks of flat colour, large condensed headings, and one bright yellow element that says "press me" or "read this".
The design keeps attention on the drawing and the caption, so the page around the stage stays plain white (or deep navy in
dark mode).

Each page has four bands, top to bottom:

1. **Header**: the course name and one-line intro, a link back to all tutorials, and the lesson menu (icon + name per lesson).
2. **Player** (stage colour): lesson title and summary, the animated stage, controls, and the caption.
3. **Exercise** (yellow in light mode, deep stage tone in dark mode): something to try with the idea from the lesson.
4. **Extras** (page background): the code snippet or tips table beside the quiz. Then the **footer** in stage colour.

The home page uses the same header and footer, with one card per course grouped under category headings.

## Colors

- **Stage** is the course's identity: navy for cryptography, felt green for Texas Hold'em. It fills the player, the course
  cards, the current lesson in the menu and the footer. Text on it is white, with `on-stage-soft` for secondary lines.
- **Signal yellow** (`#ffd21f`) is reserved for the main action (Play, Start, Next lesson), the current scene dot, the scene
  title in the caption, and correct answers. Never use it for decoration.
- **Alert red** (`#e0242e`) marks focus outlines, wrong answers, changed bits, slider ranges and highlighted rows.
- **Exercise** is yellow in light mode so the hands-on part reads as a separate, playful band.
- All colours are CSS variables in `app/src/index.css`, mapped to Tailwind tokens (`bg-stage`, `text-on-stage-soft`,
  `bg-signal`, `text-alert` …) and to the shadcn tokens (`primary` = stage, `ring` = alert). Light and dark values come from
  `light-dark()` and follow the system setting; the `.light` / `.dark` classes force one.
- A course theme (`app/src/styles/courses/<course>.css`) overrides the values, never the names, on
  `:root[data-course="<id>"]` while one of its lessons is open, and on `[data-course-card="<id>"]` for its home-page card.

Contrast: white on stage navy and stage green, navy on yellow, and foreground on background all pass WCAG AA for body text.

## Typography

- Headings: **Barlow Semi Condensed** 600/700, tight line height (1.08). Condensed type lets long lesson names fit the menu.
- Reading text: **Barlow** 400–600 at 17 px with 1.55 line height. Captions are larger (18–22 px) because they are read
  while listening.
- Numbers, bits, ciphertext, code and exercise results: **Red Hat Mono** 500/700, so digits line up and changes are visible.
- Fonts load from Google Fonts in `app/index.html` with `display=swap`; fallbacks are Segoe UI / Arial Narrow / Consolas.

## Layout

- Content width is 1160 px with `max(16px, 3vw)` gutters (`page-container` utility).
- The stage keeps a 480 × 300 aspect ratio and is capped at half the viewport height. The drawing's backdrop (sea, table rail)
  may extend past the stage to the window edges; it is clipped only top and bottom.
- Exercise and extras use auto-fit grids: columns of at least 300 px (exercise) or 400 px (extras), stacking on small screens.
- The lesson menu is one row of equal columns on desktop and a 4-column grid below 768 px.

## Elevation & Depth

None. The system is flat: no shadows, no gradients, no blur. Depth comes from colour blocks and from motion (new scenes slide
in from the right while the old one slides out to the left).

## Shapes

- Radius 6 px for buttons, fields and code; 8 px for course cards and the table; 3 px for meters; 5 px for bit cells.
- Drawings use simple geometric shapes, 2–3 px strokes, and rounded line caps.
- Lesson icons are 44 × 62 playing cards (poker) or maritime signal flags (cryptography: together they spell KEYWORDS).

## Components

- **Buttons** (`Button` variants `signal` and `line`, size `touch`): 44 px high, 2 px border, semibold 17 px text, underline on
  hover. `signal` = yellow fill; `line` = transparent with a border in the current text colour, so it works on any band.
- **Scene dots**: one per scene, filling the remaining row width. Past scenes white, current yellow and thicker, upcoming
  pale. Each is a 44 px tall button with an accessible "Scene n: title" label.
- **Speed select**: shadcn `Select` on deep stage colour with a white border. Options come from
  `config/constants/dropdowns/shared/playback-speed.options.ts`.
- **Caption**: the scene title in yellow, then every sentence; the one being spoken is white, the others dimmed.
- **Status line**: 15 px soft text under the caption, only when there is something to say (voice loading, fallback, finished).
- **Exercise parts** (`pages/lesson/components/exercises/shared`): `ExerciseSlider` (shadcn Slider with its number shown),
  `ExerciseSelect` (shadcn Select), `ExerciseTextField`, `ExerciseResult` (big mono answer), `ExerciseMeters` (shadcn
  Progress bars), `ExerciseButton`, `PlayingCard` / `CardRow`.
- **Quiz option**: full-width outlined button. A wrong choice turns red and stays red; the right one turns yellow and the
  explanation appears below.
- **Course card**: stage-coloured block with title, summary, progress ("8 lessons, 3 watched"), a yellow call to action
  (Start / Continue: … / Watch again) and the lesson icons in a 4-column grid.

## Do's and Don'ts

- Do keep one yellow action per band. Do let the drawing carry the explanation; text on the stage stays short.
- Do use the mono font for anything the reader compares digit by digit.
- Don't add shadows, gradients, photos or emoji. Don't put body text on yellow except in the exercise band.
- Don't hard-code hex colours in components: use the tokens. Inside SVG drawings, use the drawing palette constants from
  `features/courses/utils/scene-drawing.utils.ts` and `content/texas-holdem/drawing.ts`.
- Don't animate anything that is not tied to a sentence; respect `prefers-reduced-motion` (all motion is switched off).

## Responsive Behavior

- Down to 360 px wide without sideways scrolling. The stage scales with the width; controls wrap onto two lines; the menu
  becomes 4 columns with smaller icons; course cards stack their lesson grid under the text.
- Touch targets are at least 44 px, including scene dots and quiz options.
- Keyboard: Space plays or pauses, Left/Right change scene (ignored while typing in a field or using a control). Focus is a
  3 px red outline with a 2 px offset.

## Iteration Guide

- New course: add a stage colour pair, a `styles/courses/<id>.css` theme and a lesson icon style. Keep signal yellow and alert
  red unchanged across courses so they always mean the same thing.
- New exercise widget: build it from the shared exercise parts and shadcn components before creating new styles.

## Known Gaps

- No high-contrast theme beyond the system dark mode.
- Drawings are described by their scene title only; the caption carries the full narration for screen readers.
