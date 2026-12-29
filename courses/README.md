# Courses

The app is one engine (`app.js`) plus one file per course in this folder. The engine handles the path, lessons, quizzes, scenarios, pictures, sources, streaks, XP, levels, daily goal, videos and feedback for every course.

## Add a course

1. Copy `_template.js` to `courses/<name>.js` and fill it in.
2. Add `<script src="courses/<name>.js"></script>` to `index.html`, above `app.js`.
3. Add `"./courses/<name>.js"` to `CORE` in `sw.js`, so it works offline.
4. Run `./bump.sh learn-vN` with a new N before pushing. Phones load the new version when the app is opened or brought back while online.

## What a course file holds

- `id`: unique and permanent. Progress is saved under it.
- `title`, `blurb`, `color`: shown on the home screen and the path.
- `modules`: list of `{t, g, L}`: title, one-line goal, lessons. A module with no lessons shows as "being written".
- `counts` (optional): planned lessons per module.
- `pics` (optional): SVG keyed by card heading.
- `videos` (optional): full-length videos for the Videos tab.
- `hero` (optional): SVG banner at the top of the path.

## Lessons

- Normal lesson: `{t, s, c, Q}`. `s` is a list of `[name, url]` sources, shown as links at the start and end of the lesson. Every factual lesson should have at least one.
- Cards `c`: `{h, b, q}`: heading, paragraphs, and "You might ask" pairs.
- Quiz `Q`: multiple choice `{q, o, a, w}`, true/false (two options), or order `{k:"order", q, o, w}` with `o` in the right order.
- Scenario: `{t, s, sc:{start, intro, N}}`. Each node is `{x, c:[{t, to, ok, w}]}` or `{x, end:1}`. `ok` is 1 good, 0 okay, -1 bad.
- Do it (a real-life task): `{t, s, do:{x:[steps], ok:"pass label", safe:"safety note", once:1}}`. Passing brings it back after 2, 7 and 30 days; "Not yet" brings it back in 2. `once:1` is for one-off tasks that shouldn't repeat. End each module with one.
- `ask` (optional, any lesson): `[["Likely question?","Short answer."], ...]`. The **?** button shows these as saved answers, along with each card's `q` pairs. They are free and work offline. Aim for three, using the lesson's own example.
- `open:1` on a lesson unlocks it right away.
- Visual lesson: `{t, s, v, Q}`. Shown in the course color, one idea per screen. Screen kinds in `v`:
  - `{k:"steps", tag, x:[[icon, big, line], ...]}`: tap to reveal one beat at a time. Use it to teach and to work an example.
  - `{k:"guess", tag, q, h, o, a, x}`: the learner tries first (`h` is an optional hint), then `x` explains. Not graded.
  - `{k:"sides", tag, a:[icon, who, [lines]], b:[...]}`: two cards to flip, one per side of a deal.
  - `{k:"big", tag, icon, big, x}`, `{k:"terms", tag, big, x:[[term, meaning, example]]}`.
  - Widgets: `{k:"eq"}` (leverage price slider), `{k:"cmp"}` (compounding slider), `{k:"lab"}` (borrow, price and rate sliders).

## How to write a lesson

Teach, don't just tell and quiz.

1. **One story, same numbers.** Start from a problem the learner cares about, and keep the same small numbers all the way through.
2. **A term only when the story needs it.** Say it in plain words, built on the one before. If a lesson gets crowded, move terms to the next lesson.
3. **Work one example fully**, step by step, saying why each thing happens.
4. **Then the learner does it, with a hint**, using the same story.
5. **Both sides**: who wants it and why.
6. **Little text per screen.** Lead with a number, a picture or something to tap.

Quizzes follow one rule:

- **Definitions, equations and rules** get simple recall questions, asked a few times. Spread the repeats: one or two recall questions per lesson, and bring earlier terms back in later lessons' quizzes.
- **Application** gets several iterations in different scenarios (a house, then a stock, then a business), not one example. Each application question should need a small calculation or a judgment, not a remembered phrase.
- Quiz only what the lesson taught.

The engine handles two things, so a course file doesn't have to:

- **Order.** Options are shuffled every time they're shown, so write the right answer anywhere. True/false keeps its order, and "Same", "Both", "Neither" and the like stay last. Don't write "the first one" or "option B" in a question or explanation.
- **Missed questions.** A quiz question missed in a lesson repeats at the end of that lesson, then comes back on Daily the next day, and after 2, 7 and 30 more days. Missing it again starts over. At most 5 a day, oldest first. It is tracked by the question's exact text, so rewording a question drops its review.


## Ask Claude

The **?** in a lesson (`ask.js`) shows saved answers first. The typed chat box is shown but switched off until a key is added. Live answers use the learner's own Claude API key, pasted into the app and kept in that browser under `learn-claude-key`. This repository and its pages are public, so never put a key in any file here.

## Progress

Saved on the phone under `learn-v1`: XP, a log of lessons per day (used for day streak, week streak, best streak and the daily goal), finished lessons and videos per course, and missed questions waiting for review (`qr`).
