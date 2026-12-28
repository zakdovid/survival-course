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


## News

Keeps the learner up to date on a subject, separate from lessons: no quiz, XP or streak. Every story is in the News tab, and a course with stories also gets a News button beside Lessons and Videos. Stories live in `feed.js`. Which ones were opened is saved on the phone.

**Only big news gets in. If nothing clears the bar that day, add nothing** and just move `FEED_CHECKED` to that day.

- Worth reading, either subject: a piece many people in the field are passing around, if it changes how the learner would think or act.
- AI: a new main model from a leading lab, or a change in what AI can do that people will notice. Not small or niche models, tools, tutorials, opinion or business news.
- Gym: a new study that could change how someone trains, such as a large trial, a review of many studies, or a clear and surprising result. Not a small study that found no difference, and not a rewrite of old advice.

A story is one object:

- `id`: unique and permanent. `c`: the course id. `d`: the date the news or study came out, not the date it was added. `when` (optional): text to show in place of `d` when only the month is known.
- `big`: the name or number that carries the story. `h`: a short headline.
- `bars`: `[[label, value, text shown]]`, two or three to compare. `unit` is an optional caption.
- `what`: what happened, in one to three sentences. `you`: what to do or think differently, or that there is nothing to do.
- `how` (behind a tap): why it works. Explain any term in plain words, and say so if nobody knows.
- `trust`: 1 early, 2 decent, 3 strong. `why` says why: who was tested, how many, and who ran the numbers. A company testing its own product is a 1.
- `read` (optional): the piece behind the big yellow button. Without it, the button opens the first source. `by` is who made it, `min` the reading time, `url` a different link, `v:1` marks a video. `full` is the name of a file in `articles/` and opens the whole text in the app. **Only do that when the license allows copying, such as CC BY**, and credit the authors, the license and any changes. Everything else links out.
- `s`: sources. Open them before writing the story, and say in `why` if only a summary could be read.

## Progress

Saved on the phone under `learn-v1`: XP, a log of lessons per day (used for day streak, week streak, best streak and the daily goal), and finished lessons and videos per course.
