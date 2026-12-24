# Learn from zero

Short, narrated, animated tutorials that take a complete beginner from nothing to a real understanding of a hard subject.

## The problem

People hear about topics like quantum computers breaking encryption, or want to learn a game like poker, but most material
assumes maths or prior knowledge. Text explanations are dense; videos are long and cannot be explored.

## The product

A website of courses grouped by category. Each course is a handful of lessons of a few minutes each. A lesson:

1. **Plays like a short film**: a voice explains one sentence at a time while a drawing builds up in step with it.
   The reader can pause, go back, skip scenes, change the speed or turn the voice off and read the captions.
2. **Lets you try it**: an interactive exercise under the player (break a Caesar cipher, build an RSA key, play a hand of
   poker against the computer…).
3. **Checks understanding**: a three-question quiz with explanations, and a code snippet or a table of tips.

Progress (watched lessons) and the chosen speed are remembered in the browser. No account is needed.

## Who it is for

- Beginners with no maths background who are curious about a subject (the first audience: a software developer who wants to
  understand cryptography and post-quantum security).
- People who learn better by watching and trying than by reading.

## Courses today

| Category               | Course                  | Lessons | Exercises                                                    |
| ---------------------- | ----------------------- | ------- | ------------------------------------------------------------ |
| Computers and security | Cryptography from zero  | 8       | Caesar, XOR, hashes, key exchange, RSA, signatures, Shor, LWE |
| Games and strategy     | Texas Hold'em from zero | 7       | Best five, showdowns, turn order, betting, odds, heads-up game |

## Principles

- **No prior knowledge.** Every term is introduced before it is used; numbers are tiny so they can be followed by hand.
- **Honest.** Simplifications are labelled ("tiny numbers for learning, not secure"); sources are credited; poker uses play
  chips only and notes that gambling has age and legal limits.
- **Short.** A lesson is 2–4 minutes of narration plus optional exercise and quiz.
- **Works for everyone.** Keyboard and screen-reader friendly, captions always on screen, works on a phone, and falls back to
  the browser's own voice (or silent captions) when the recording cannot load.

## Status

- MVP (vanilla JavaScript, `mvp/`) validated the format.
- The app is now a React + shadcn/ui single-page app in `app/`, deployable as a static site on Vercel. Course content ships
  with the app; the NestJS API in `api/` is not used yet.

## Next

- Move course content and progress to the API (accounts, sync across devices).
- More courses, and an editor to write lessons without code.
- Measure completion and quiz results per lesson.

See `docs/Product_Specification.md` for the detailed behaviour and `DESIGN.MD` for the visual system.
