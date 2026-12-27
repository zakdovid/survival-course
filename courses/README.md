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

## Progress

Saved on the phone under `learn-v1`: XP, a log of lessons per day (used for day streak, week streak, best streak and the daily goal), and finished lessons and videos per course.
