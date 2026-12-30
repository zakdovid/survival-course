# Courses

The app is one engine (`app.js`) plus one file per course in this folder. The engine handles the path, lessons, quizzes, scenarios, pictures, sources, streaks, XP, levels, daily goal, videos and feedback for every course.


**Adding a course.** Someone new starts with no courses and adds them from a list of every course (Add a course, the last tile on Courses). `G.added` holds the ids. A course with no lessons yet shows under Soon there and can't be added. **A new course file does not appear by itself for anyone: it waits in that list.** Tapping Add turns the button into a check and stays on the list. The search box looks through titles, blurbs, unit names and lesson names. **Every course needs a few goals in `goals.js`**: `{q, o:[{id, icon, t, s}]}`. They are asked for the first time the course is opened after being added, saved in its record as `why`, and shown on the course page, where they can be changed. So far they only change Real estate: units marked `exam:1` need a goal marked `full:1`, and lesson pages marked `exam:1` need the goal `exam`. "See the app as new" (Settings) is a pretend first day that never touches saved progress.

## Add a course

1. Copy `_template.js` to `courses/<name>.js` and fill it in.
2. Add `<script src="courses/<name>.js"></script>` to `index.html`, above `app.js`.
3. Add `"./courses/<name>.js"` to `CORE` in `sw.js`, so it works offline.
4. Add each lesson's real-life line to `can.js` (see Rewards), and an icon for each unit and lesson to `lesson-icons.js` (see Icons).
5. Run `./bump.sh learn-vN` with a new N before pushing. Phones load the new version when the app is opened or brought back while online.

## What a course file holds

- `id`: unique and permanent. Progress is saved under it.
- `title`, `blurb`, `color`, `deep`: shown on the home screen and the path. `color` is bright and fills bars and route markers. `deep` is a darker match for text and for screens with white text, so give it at least 4.5:1 contrast on white.
- `modules`: list of `{t, g, L}`: title, one-line goal, lessons. A module with no lessons shows as "being written".
- `counts` (optional): planned lessons per module.
- `pics` (optional): SVG keyed by card heading.
- `videos` (optional): full-length videos for the Videos tab.
- Course photo: `photos/covers/<id>.jpg`, about 900 px wide, plus a line in `covers.js` with the part to keep in view and the credit. Daily, Courses and the course page all use it. Without one, the course color and icon show instead. Use only CC0, CC BY or CC BY-SA photos.
- `terms` (optional): the course's word list, `{word: meaning}`, lowercase keys. Once the course has defined a word, the first use of it on each later page gets a row of dots under it on its own, and a tap shows the meaning (`words.js`). This also works in feedback and inside other meanings. The course's Words tab lists them all. For now only courses in `ON` in `words.js` do this (Real estate); in the others only `[[word]]` can be tapped.
  - Where a word is defined is found by itself when the key is the `w` of an `nw:"word"` page or the name in a `pt`. For any other word, write `{x:"meaning", at:"exact lesson title", also:["another form"]}` (`also` is optional; simple plurals are matched already). With no page and no `at`, a word is only tappable where you write `[[word]]`, and isn't on the Words tab.
  - Answer options never get dots. In a question, a word stays plain until it's answered if its meaning would give the answer away.
  - Write a meaning as one plain sentence that makes sense on its own. Leave out words with a common everyday sense, since every use is matched.
- `names:1` (optional): shows the lesson's name in the lesson header, for courses where the name matters, like Gym's lifts. The course page always shows names.
- `plan` on a module (optional): names of lessons still to be written, shown as a list under the module. Take a name off when its lesson is added. It replaces `counts`.
- `real` (optional): optional tasks for outside the app. Each one appears as a side trip on the route after its unit, and in the Real life tab, where it stays locked until that unit is finished. `{id, after:unit number, icon, t, m:"About 5 minutes", s, x:[steps], ok:"you can ...", safe, was}`. `id` is permanent. `was` is only for a task that used to be a lesson: its old place, so a finished one stays finished.
- `moved` (optional): `{"0-0":"0-1"}`, old place to new place, for lessons that shifted because one was added or removed before them. Finished lessons move with them, once per phone. Prefer this to `rev`.
- `any:1` (optional): the learner can drag whole units into another order by the six dots on each one, on the road map. Use it only when no unit needs an earlier one, and put `open:1` on its lessons. The file's order is the suggested one. The learner's order is saved on the phone as `ord` and changes the unit numbers and what comes next, never the saved place of a lesson. Don't write "as you saw in unit 2" in such a course.
- `rev` (optional): raise it when a course is rebuilt and its lessons change places. Finished lessons are saved by position, so this clears that course's ticks on the phone (XP and streaks stay).

## Lessons

- Normal lesson: `{t, s, c, Q}`. `s` is a list of `[name, url]` sources, shown as links at the start and end of the lesson. Every factual lesson should have at least one.
- Cards `c`: `{h, b, q}`: heading, paragraphs, and "You might ask" pairs.
- Quiz `Q`: multiple choice `{q, o, a, w}`, true/false (two options), or order `{k:"order", q, o, w}` with `o` in the right order.
- Scenario: `{t, s, sc:{start, intro, N}}`. Each node is `{x, c:[{t, to, ok, w}]}` or `{x, end:1}`. `ok` is 1 good, 0 okay, -1 bad.
- There is no "do this in your house" lesson. Anything done outside the app goes in the course's `real` list (below) and never blocks a lesson.
- `ask` (optional, any lesson): `[["Likely question?","Short answer."], ...]`. The **?** button shows these as saved answers, along with each card's `q` pairs. They are free and work offline. Aim for three, using the lesson's own example.
- `open:1` on a lesson unlocks it right away. In a course whose lessons can be done in any order, like Handyman, put it on every lesson. The first unfinished one is still shown as the suggested next.
- Page lesson: `{t, s, ask, p}`, the format for new lessons. `p` is a list of pages, and each page holds everything needed to answer it:
  - Idea page `{st:{icon, title, x:[...]}}`: unfolds a tap at a time. Beats: `{b}` text, `{q, o, a, try:1, f}` a guess that isn't scored, `{rc:[title, [steps]]}` a short list, `{pt:[name, meaning]}` the idea's name, `{q, o, a, f, w}` a new problem that is scored. Every idea page needs one `pt` and one scored question after it. `f` has a reply for each option.
  - `pic` on a beat changes the pinned picture: `{bars:[[label, size, text, "hi"|"lo"]], t}` or `{body:{chest:1, triceps:2}, main, help}` (1 main muscle, 2 helper, names in `body.js`) or `{art:"name", alt}` (a drawing from `SKETCH` in `scenes.js`) or `{paper:"question", o:[options], a}` (an exam question being solved: put `<mark>` on the words to notice, and add `a` once it’s answered). `pic:0` takes the picture away.
  - `{k:"sort", q, bins:[A,B], o:[[thing, 0|1]], w}`, `{k:"say", q, o:[points to tick]}` (not scored), and multiple choice `{q, o, a, f, w}`.
  - Meeting something new (`start.js` plays these; the first tries aren't scored):
    - `{nw:"word", tag, w, x, q, o:[{p, n, s}], a, f}`: a name, one plain sentence, and four picture cards that speak when tapped. The wrong cards should be clearly wrong. `p` is a drawing's name from `PICS` in `scenes.js` or a photo `[id, "", photographer, license]`.
    - `{nw:"hear", p, line, w, say, q, o, a, f}`: someone uses the word in a sentence. Put the word in `[[ ]]` inside `line`.
    - `{nw:"isit", q, yes, no, y, n, rule, o:[{p, n, s, ok}]}`: one thing at a time, is it or isn't it, then the rule.
    - `{nw:"signs", q, p:photo, dots:[[x%, y%, title, text]]}`: tap the dots to see how to recognize it. Look at the page to check that each dot sits on its feature.
    - `{nw:"pick", q, o:[{p, alt}], a, f}`: tap the right photo.
    - `{nw:"scene", id}`: a drawing you work yourself, for a thing with parts or something that happens. Each one is code in `SCENE` in `scenes.js`. Label every part, say what to do next, and let every tap change something.
  - Extras on a scored multiple choice question: `tag` ("Now use it"), `sit` (the situation, above the question), `two:[[picture, name, detail], ...]` two cards to compare, `photo` with `ring:[x%, y%, text]`, a circle that appears after the answer.
  - A scored question can come back days later on its own, so write it to make sense without the rest of its page.
- Gym is split over several files. `gym.js` holds the course, the first module and the first Push lessons. The other lift lessons are in `gym-push`, `gym-pull`, `gym-legs`, `gym-core` and `gym-more.js`, written with the short builders in `gym-kit.js` (`idea`, `b`, `guess`, `rc`, `pt`, `quiz`, `sort`, `say`, `body`, `bars`). They load before `gym.js`. Add new lessons at the end of a module: a lesson's position is what saved progress points to.
- Photo lesson: `{t, s, safe, ph}`. The learner names the species in a photo. `ph` is four species that really get confused with each other, `{n:name, a:"a name", p:[[iNaturalist photo id, tip, photographer, license], ...]}`, with three or more photos each from different angles.
  - The file is `photos/<id>.jpg`, 840 by 672, named by id so it doesn't give the answer away. Use only CC0, CC BY or CC BY-SA photos from research-grade observations, and look at each one: the feature in the tip must be visible in it.
  - The tip says what gives it away, from the lesson's sources. `safe` is a warning shown at the end.
  - Each species comes up twice per lesson, always with its next photo. A miss comes back on later days, and Daily shows four species a day from finished photo lessons. Keep `t` and `n` as they are once released, since reviews are saved under them.
- Visual lesson (older style): `{t, s, v, Q}`. Shown in the course color, one idea per screen. Screen kinds in `v`:
  - `{k:"steps", tag, x:[[icon, big, line], ...]}`: tap to reveal one beat at a time. Use it to teach and to work an example.
  - `{k:"guess", tag, q, h, o, a, x}`: the learner tries first (`h` is an optional hint), then `x` explains. Not graded.
  - `{k:"sides", tag, a:[icon, who, [lines]], b:[...]}`: two cards to flip, one per side of a deal.
  - `{k:"big", tag, icon, big, x}`, `{k:"terms", tag, big, x:[[term, meaning, example]]}`.
  - Widgets: `{k:"eq"}` (leverage price slider), `{k:"cmp"}` (compounding slider), `{k:"lab"}` (borrow, price and rate sliders).

## Icons

Every unit and lesson has its own icon on the road map. They are in `lesson-icons.js`, by course id and the exact title, for written lessons and for the names in `plan`. Pick one that shows what the lesson is about and that no other lesson in its unit uses. The names are from Lucide, and the drawing must be in `icons.js`. Renaming a lesson means renaming its key. Without one, the course's icon shows. A finished lesson shows a check instead.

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
- **Missed questions.** A quiz question missed in a lesson repeats at the end of that lesson, and is saved with a due date (`qr`) for the planned practice stops inside the course. Daily doesn't show missed questions, so until those stops exist a miss doesn't come back on later days. It is tracked by the question's exact text, so rewording a question drops its review.


## Games

A course can have one game that is a page of its own. Put `game:{t:"title",s:"one line about it",u:"folder/"}` in the course file and it shows as a button above the lessons, opening over the app. `prices/` is the Florida home price game: real sales from the state tax roll, with public-domain USGS aerial photos. Add its page to `CORE` in `sw.js`. The photos are cached for good, so give a changed photo a new file name.

## Ask Claude

The **?** in a lesson (`ask.js`) shows saved answers first. The typed chat box is shown but switched off until a key is added. Live answers use the learner's own Claude API key, pasted into the app and kept in that browser under `learn-claude-key`. This repository and its pages are public, so never put a key in any file here.

## News

A plain news feed that keeps the learner up to date on a subject, separate from lessons: no quiz, XP or streak. Every article is in the News tab, and a course with articles also gets a News button beside Lessons and Videos. The list is `feed.js`. Which ones were opened is saved on the phone.

**It lists real articles and never rewrites them.** The headline, publisher, date and picture are the publisher's own. Open the page and copy the headline exactly; if the page can't be opened, leave the article out.

**Few and important. An article gets in only if it could change what the learner does.** Before adding one, finish the sentence "after reading this, I might…". If it ends in "know more about the topic", leave it out. On a day with nothing, add nothing.

- Gym: findings that could change a routine: how many sets, how heavy, how often, which exercise, what to do between workouts. New official guidelines count. Not general advice, supplements, animal studies, or a study that has no results yet.
- AI and tech: a new main model from a leading lab, or something an AI can now do for you that it couldn't before. Not opinion, business, funding, policy, benchmarks or research with nothing to use yet.
- Tech (`c:"tech"`, no course needed): two real updates a day, the ones that matter most in software, security, chips and the web, and not already under AI. Same rule against teasers, opinion and business news. If only one is worth it, add one.
- Link to the original study or announcement when there is one. Use a news story only when it adds something or is the only source. Skip headlines that tease ("the one rule", "scientists reveal") and find the original instead.
- Several articles on one finding: keep the original only.

One article is one object:

- `id`: unique and permanent. `c`: the course id. `d`: the date on the article. `when` (optional): text to show instead when only the month is known.
- `by`: the publisher. `t`: the exact headline. `url`: the article.
- `img` (optional): the link to the article's own share picture (`og:image`). Link to it; don't copy the file here. Without one, or if it can't load, the row is text only.
- `day` (Tech only): the day it was picked for, which is the heading it sits under.
- `what` and `why` (Tech only): what happened and why it matters, two to four plain sentences each, explaining any term. They sit behind a "Why it matters" tap under the headline. Say who measured it and what is still unproven.
- `about` (not needed when `what` and `why` are there): two to four sentences of facts from the article and how solid they are. Shown as a saved answer in the chat, so write it to be read.
- `full` (optional): the name of a file in `articles/` with the whole text, which then opens in the app. **Only when the license allows copying, such as CC BY.** Credit the authors, the license and any changes.

News is checked once a day. When stories are added, run `./bump.sh` too, so apps already open pick them up. Tech keeps the last 14 days; AI and Gym keep articles until something newer replaces them or they pass 120 days.

## Rewards

The engine plays these for every course (`rewards.js` holds the sounds, buzz, movement and cards; `app.js` decides when). A course author writes only the real-life line.

- **Real-life line: write one for every new lesson.** The finish screen says "You can now" and then the words in `can.js`, under the course id and the lesson's exact title: `"finance":{"Leverage":"see how a 10% drop can cost you 40%"}`. Start with a verb, name one thing the learner can do in real life, keep it under 60 letters, and claim only what the lesson taught. Renaming a lesson means renaming its key. Without a line, the finish screen shows the lesson's title.
- **Right answers.** Each one in a row dings a note higher, bounces and buzzes. At 3, 5 and 10 in a row the progress bar glows. A scored question right the first time adds 2 XP, which flies to the counter at the top. A miss starts the row over. Guesses (`try:1`) only bounce and buzz.
- **Finish.** The course photo is in color as far as the learner has come and gray for the rest, here and at the top of the course page. Then the marker moves along the route to the next lesson with a short tune. The route is skipped for a repeated lesson, or when the next lesson isn't the one right after.
- **Surprise cards** look like trading cards and are kept in an album on the Level page. The list is `CARDS` in `rewards.js`: `{id, g:set, r:rarity 1-5, k:"kind line", st:[[label, value]], n:name, p:[photo file, photographer, license], x:fact, s:[source name, url]}`. `SETS` names the sets. **Every card needs a source that states the fact and the stats**; open the page and check it. `id` is permanent. Photos are 840 by 672, CC0, CC BY, CC BY-SA or public domain. For a photo that isn't from iNaturalist, add `u` (its page) and `lu` (its license page). **A card must belong to what was just studied.** Two ways to win one:
  - Animals and plants: `n` is the species name exactly as in a photo lesson (`ph`). Finishing that lesson wins one of its cards, and the rest are won by naming the species in Daily photos, every third round.
  - Units: **every unit that has lessons has its own card**, so add one when you write a unit's first lessons. `c` is the course id and `unit` the unit's number, counted from 1. Finishing the unit's last lesson wins it. A unit finished before its card existed puts the card straight in the album. If units move, change `unit` to match. A course can also have one bonus card with `by` instead of `unit`: a 1 in 8 chance on a lesson that wins nothing else, and certain from lesson `by`. Use `s2` for a second source. Animals and Plants win theirs from photo lessons instead.
- **Sound switch.** Settings has "Lesson sounds". Sounds play even when an iPhone's ringer is off, which also pauses music from other apps.

## Progress

Saved on the phone under `learn-v1`: XP, a log of lessons per day (used for day streak, week streak, best streak and the daily goal; a Saturday with no lesson neither adds to nor ends a streak), finished lessons and videos per course, and missed questions waiting for review (`qr`).

Tapping a finished lesson on the course page offers "Do it again" or "Go back to here" (on the first lesson, "Restart the course"). Going back unticks that lesson and every finished one after it, with an Undo for 10 seconds. XP, streaks and missed questions stay. A lesson redone the same day still counts once that day.
