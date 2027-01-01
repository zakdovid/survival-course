// Course engine: works for any course file in courses/ (see courses/README.md).
// Nothing in here is specific to one subject.
{
const APP_V = "learn-v69"; // keep in step with version.json and CACHE in sw.js (bump.sh does all three)
const ALL = window.COURSES || [];
ALL.forEach(c => { c.why = (window.GOALS || {})[c.id] }); // the goals to pick from, goals.js
const $ = i => document.getElementById(i);
const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ymd = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today = () => ymd(new Date());

// ---------- saved progress (one record for every course) ----------
const K = "learn-v1";
// "See the app as new" (Settings): a pretend first day. It is kept in sessionStorage, so the real record in localStorage is never opened or changed,
// and closing the app ends it.
const TRY = (() => { try { return !!(window.TRY || sessionStorage.getItem("try")) } catch(e) { return !!window.TRY } })();
const box = () => TRY ? sessionStorage : localStorage;
let G = {xp:0, log:{}, goal:1, cur:null, c:{}, fb:[], mail:""};
try { const r = box().getItem(K); if (r) G = Object.assign(G, JSON.parse(r)); else { G.fresh = 1; if (!TRY) {
  const old = JSON.parse(localStorage.getItem("survival-v1") || "null"); // progress from the first survival-only version
  if (old) { G.xp = old.xp||0; (old.days||[]).forEach(d => G.log[d] = Math.max(1, G.log[d]||0));
    G.c.survival = {done: old.done||[], vids: old.vids||[]}; G.fb = old.fb||[]; G.mail = old.mail||""; G.cur = "survival"; delete G.fresh; }
}}} catch(e) {}
const save = () => { try { box().setItem(K, JSON.stringify(G)) } catch(e) {} };
// The courses this learner has. Someone new starts with none and adds them (`added`). Anyone who was here before that existed keeps every course there was.
// A course file added later isn't in the list, so it waits under Add a course.
if (!G.added) G.added = G.fresh ? [] : ALL.map(c => c.id);
const COURSES = ALL.filter(c => G.added.includes(c.id));
if (!COURSES.find(c => c.id === G.cur)) G.cur = (COURSES[0] || ALL[0] || {}).id;
const cs = id => G.c[id] || (G.c[id] = {done:[], vids:[]});
// A course rebuilt from scratch raises `rev`: finished lessons are saved by position, so the old ones would tick the wrong new lessons.
// XP and streaks stay. The old list is kept under `old`.
ALL.forEach(c => { const st = G.c[c.id]; if (!c.rev || (st && st.rev === c.rev)) return;
  if (st && st.done.length) { st.old = st.done; st.done = []; delete st.ord;
    Object.values(G.ld || {}).flat().forEach(x => { if (x.c === c.id) x.l = "old" }) }
  cs(c.id).rev = c.rev });
// `pre`: lessons already finished elsewhere (like the AI email lessons), ticked once on first load.
ALL.forEach(c => { if (!c.pre || G.fresh) return; const st = cs(c.id); if (st.pre === c.pre.join()) return;
  c.pre.forEach(id => { if (!st.done.includes(id)) st.done.push(id) }); st.pre = c.pre.join() });
// A lesson counts once a day however often it is redone. This collapses repeats saved before that rule; XP stays.
Object.entries(G.ld || {}).forEach(([k, list]) => { const seen = new Set();
  G.ld[k] = list.filter(x => { if (x.r || x.l === "old") return true; const id = x.c + "|" + x.l; if (!seen.has(id)) { seen.add(id); return true }
    if (G.log[k] > 1) G.log[k]--; const h = cs(x.c).hist || [], i = h.lastIndexOf(k); if (i >= 0) h.splice(i, 1); return false }) });
// Lessons that changed places (`moved`: {"old place": "new place"}) and tasks that used to be lessons (`was`), carried over once per phone.
ALL.forEach(c => { const all = {...(c.moved || {})}; (c.real || []).forEach(t => { if (t.was) all[t.was] = null });
  if (!Object.keys(all).length) return; const st = cs(c.id), old = st.mv || [], map = Object.fromEntries(Object.entries(all).filter(([k, v]) => !old.includes(k + ">" + v)));
  const did = (c.real || []).filter(t => t.was && t.was in map && st.done.includes(t.was)).map(t => t.id); if (did.length) st.real = [...new Set([...(st.real || []), ...did])];
  st.done = st.done.map(id => id in map ? map[id] : id).filter(Boolean);
  Object.values(G.ld || {}).flat().forEach(x => { if (x.c === c.id && x.l in map) x.l = map[x.l] || "old" });
  st.mv = Object.entries(all).map(([k, v]) => k + ">" + v) });
delete G.rev;
RW.on = () => G.snd !== 0;
const course = () => ALL.find(c => c.id === G.cur);
// In a course with an exam, units marked `exam:1` need a goal marked `full`, and lesson pages marked `exam:1` need the goal "exam". No goal picked means everything shows.
const goalIds = c => c.why && (cs(c.id).why || []).filter(id => c.why.o.some(o => o.id === id));
const noExam = c => { const w = goalIds(c); return !!(w && w.length && c.why.o.some(o => o.id === "exam") && !w.includes("exam")) };
const noUnits = c => noExam(c) && !c.why.o.some(o => o.full && goalIds(c).includes(o.id));

// ---------- streaks, weeks, levels ----------
const activeDays = () => Object.keys(G.log).filter(k => G.log[k] > 0).sort();
// Shabbat is a day off: a Saturday with no lesson doesn't add to a streak, and doesn't end it either.
const REST_DAY = 6;
const plus = (d, n) => { const x = new Date(d); x.setHours(12,0,0,0); x.setDate(x.getDate() + n); return x };
const kept = d => G.log[ymd(d)] > 0 || (ymd(d) >= (activeDays()[0] || "9") && ymd(d) <= today() && caughtUp(d)); // a day that counts
const off = d => d.getDay() === REST_DAY && !kept(d);
function dayStreak() { const first = activeDays()[0]; if (!first) return 0;
  let n = 0, d = plus(new Date(), 0); if (!kept(d)) d = plus(d, -1);
  for (; ymd(d) >= first; d = plus(d, -1)) if (kept(d)) n++; else if (!off(d)) break;
  return n }
// part of a streak on the calendar: a day that counts, or a Shabbat with the streak alive on both sides (or still open after it)
const inRun = d => kept(d) || (off(d) && ymd(d) <= today() && kept(plus(d,-1)) && (kept(plus(d,1)) || ymd(plus(d,1)) >= today()));
const monday = d => { const x = new Date(d); x.setHours(12); x.setDate(x.getDate() - (x.getDay()+6)%7); return x };
function weekStreak() { const wk = new Set(activeDays().map(s => ymd(monday(new Date(s+"T12:00")))));
  let n = 0; const d = monday(new Date()); if (!wk.has(ymd(d))) d.setDate(d.getDate()-7);
  while (wk.has(ymd(d))) { n++; d.setDate(d.getDate()-7) } return n }
function bestStreak() { const first = activeDays()[0]; if (!first) return 0; let best = 0, run = 0;
  for (let d = new Date(first+"T12:00"); ymd(d) <= today(); d = plus(d, 1)) { if (kept(d)) best = Math.max(best, ++run); else if (!off(d)) run = 0 }
  return best }
const PER_LEVEL = 100;
const level = () => Math.floor(G.xp / PER_LEVEL) + 1;
const didToday = (c, id) => ((G.ld || {})[today()] || []).some(x => x.c === c.id && x.l === id);
const todayCount = () => G.log[today()] || 0;

// ---------- cadence: how often each course comes up ----------
// {n, per} = n lessons per "day" | "week" | "month"; per "off" pauses the course.
const DEFAULT_CAD = {n:1, per:"day"};
const cad = id => (G.cad && G.cad[id]) || DEFAULT_CAD;
const pkey = (per, d) => per === "day" ? ymd(d) : per === "week" ? ymd(monday(d)) : ymd(d).slice(0,7);
const doneIn = (id, per, d) => { const k = pkey(per, d), lim = ymd(d); return (cs(id).hist||[]).filter(x => x <= lim && pkey(per, new Date(x+"T12:00")) === k).length };
const hasLessons = c => !!nextLesson(c);
// lessons still due for a course in the current period (0 = done for now)
const dueLeft = c => { const k = cad(c.id); if (k.per === "off" || !hasLessons(c)) return 0; return Math.max(0, k.n - doneIn(c.id, k.per, new Date())) };
const cadText = k => k.per === "off" ? "Paused" : k.n + (k.n === 1 ? " lesson" : " lessons") + " a " + k.per;
// a day you were fully caught up on every course counts toward your streak even with no lesson
const caughtUp = d => COURSES.every(c => { const k = cad(c.id); return k.per === "off" || !hasLessons(c) || doneIn(c.id, k.per, d) >= k.n });

// ---------- icons ----------
const ICON = {check: lu("check",32,3,"#fff"), star: lu("star",30,2.4,"#fff"), map: lu("map",30,2.4,"#fff"), lock: lu("lock",28,2.4),
 flame: lu("flame",22,2.2,"#ff8a3d"), ext: lu("external-link",16,2.4)};

// sources: shown as tappable links at the top of a lesson and again at the end
const srcLinks = L => (L.s||[]).map(([n,u]) => `<a class="srcl" href="${u}" target="_blank" rel="noopener">${ICON.ext}<span>${n}</span></a>`).join("");
const srcBox = (L) => L.s && L.s.length ? `<details class="srcbox"><summary aria-label="Sources">${ICON.ext} ${L.s.length}</summary>${srcLinks(L)}</details>` : "";

const cicon = c => lu(c.icon || "star", 22, 2);
const GAPS = [2, 7, 30];
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d) };
// ---------- missed questions come back: tomorrow, then after 2, 7 and 30 days ----------
// G.qr["course|question text"] = {stage, due}. A miss at any point starts over. Oldest first, a few a day.
const REVIEW_MAX = 5;
const qkey = (c, q) => c.id + "|" + q.q;
function noteAnswer(c, q, right) { G.qr = G.qr || {}; const k = qkey(c, q), r = G.qr[k];
  if (!right) G.qr[k] = {stage: 0, due: addDays(1)};
  else if (r && r.stage >= GAPS.length) delete G.qr[k];
  else if (r) G.qr[k] = {stage: r.stage + 1, due: addDays(GAPS[r.stage])};
  save() }
const reviewedToday = () => G.qd && G.qd.d === today() ? G.qd.n : 0;
function findQ(k) { const i = k.indexOf("|"), c = COURSES.find(x => x.id === k.slice(0, i)), t = k.slice(i + 1); if (!c || cad(c.id).per === "off") return null;
  for (let u = 0; u < c.modules.length; u++) for (let l = 0; l < c.modules[u].L.length; l++) { const L = c.modules[u].L[l], q = (L.Q || (L.ph ? photoQs(L) : (L.p || []).flatMap(scored))).find(x => x.q === t); if (q) return {c, u, l, L, q} }
  return null }
// the questions on a page that count: the page itself, or the ones inside an idea page that aren't guesses
const scored = p => p.nw ? [] : p.st ? p.st.x.filter(x => x.q && !x.try) : p.k === "say" ? [] : [p];
// ---------- photo lessons (lesson.ph): name the species from four look-alikes ----------
// One question per species, under a permanent key, so a miss comes back like any other question.
// G.ph[key] counts how often a species was shown, so each showing is a new photo until all have been seen.
const photoQs = L => L.pq || (L.pq = L.ph.map((x, i) => ({k:"photo", q:"photo:" + L.t + ":" + x.n, o:L.ph.map(y => y.n), a:i, L})));
const shuffled = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
// every species twice, never the same one twice in a row
function photoRound(L) { const Q = photoQs(L); let r; do r = [...shuffled(Q), ...shuffled(Q)]; while (r.some((q, i) => i && q === r[i-1])); return r }
const psrc = p => `photos/${p[0]}.jpg`;
const nextPhoto = q => { const p = q.L.ph[q.a].p; return p[((G.ph || {})[q.q] || 0) % p.length] };
// Daily photos: four species from photo lessons finished before today, the least seen first, once a day.
const PHOTO_DAILY = 4;
function photosDue() { if (G.pd === today()) return []; const now = ((G.ld || {})[today()] || []).map(x => x.c + "|" + x.l);
  const pool = COURSES.filter(c => cad(c.id).per !== "off").flatMap(c => c.modules.flatMap((m,u) => m.L.flatMap((L,l) => L.ph && cs(c.id).done.includes(lid(u,l)) && !now.includes(c.id + "|" + lid(u,l)) ? photoQs(L).map(q => ({c, u, l, L, q})) : [])));
  return shuffled(pool).sort((a, b) => ((G.ph || {})[a.q.q] || 0) - ((G.ph || {})[b.q.q] || 0)).slice(0, PHOTO_DAILY) }
const questionsDue = () => Object.entries(G.qr || {}).filter(([, r]) => r.due <= today()).sort((a, b) => a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : 0)
  .map(([k]) => findQ(k)).filter(Boolean).slice(0, Math.max(0, REVIEW_MAX - reviewedToday()));
// ---------- the order of the units ----------
// In a course with `any:1` the learner can drag units. `ord` in the saved course is a list of unit places as the file has them,
// so finished lessons, tasks and cards keep their ids and only what's shown, and what comes next, follows the order.
const unitOrder = c => { const all = c.modules.map((m,i) => i).filter(i => !(c.modules[i].exam && noUnits(c))), o = c.any && cs(c.id).ord; if (!o) return all;
  const k = o.filter((x,i) => all.includes(x) && o.indexOf(x) === i); return [...k, ...all.filter(i => !k.includes(i))] };
const unitNo = (c,u) => unitOrder(c).indexOf(u) + 1;
const num = (c,u,l) => unitNo(c,u)+"."+(l+1);
// the icon of a lesson or unit, from lesson-icons.js
const lic = (c, kind, t, size, w) => { const n = (((window.LICON || {})[c.id] || {})[kind] || {})[t]; return lu(n && LU[n] ? n : c.icon || "star", size, w) };
const short = c => c.short || c.title;
// ---------- course stats ----------
const total = c => (c.counts || unitOrder(c).map(i => c.modules[i].L.length + (c.modules[i].plan || []).length)).reduce((a,b) => a+b, 0);
const lid = (u,l) => u+"-"+l;
const doneN = c => { const O = unitOrder(c); return cs(c.id).done.filter(id => O.includes(+id.split("-")[0])).length }; // finished lessons among the units that show
function nextLesson(c) { const d = cs(c.id).done;
  for (const u of unitOrder(c)) for (let l = 0; l < c.modules[u].L.length; l++) if (!d.includes(lid(u,l))) return [u,l];
  return null }

// ---------- home ----------
let selDay = today(), calM = today().slice(0,7); // the day and the month shown on the streak page
// what you did on a day: exact lessons from now on; for earlier days, which course (or just how many)
function dayList(k) {
  const row = (c, small, t, at) => `<${at ? "button" : "div"} class="drow" ${at || ""} style="${c ? cvar(c) : ""}">${c ? cover(c) : `<span class="ph none">${lu("rotate-ccw",26,2)}</span>`}<span class="tx">${small ? `<small>${small}</small>` : ""}<b>${t}</b></span>${lu("check",20,3)}</${at ? "button" : "div"}>`;
  const exact = (G.ld || {})[k] || [];
  const rows = exact.map(x => { if (x.r) return x.p ? row(COURSES.find(y => y.id === x.p), "Photos", "Name that species") : row(null, "Review", many(x.r, "question")); const c = COURSES.find(y => y.id === x.c); if (!c) return "";
    const [u,l] = x.l.split("-").map(Number), L = c.modules[u] && c.modules[u].L[l];
    return L ? row(c, `${esc(short(c))} ${num(c,u,l)}`, L.t, `data-d="${c.id}" data-u="${u}" data-l="${l}"`) : row(c, "", c.title) });
  if (!exact.length) { COURSES.forEach(c => { const n = (cs(c.id).hist || []).filter(d => d === k).length; for (let i = 0; i < n; i++) rows.push(row(c, "", c.title)) });
    const extra = (G.log[k] || 0) - rows.length; if (extra > 0) rows.push(row(null, "", many(extra, "lesson"))) }
  return rows.join("");
}
function renderStreak() {
  const T = today(), first = (activeDays()[0] || T).slice(0,7), m = new Date(calM+"-01T12:00"), lead = (m.getDay()+6)%7, days = new Date(m.getFullYear(), m.getMonth()+1, 0).getDate();
  const cells = Array.from({length: days}, (_, i) => { const d = plus(m, i), k = ymd(d), on = inRun(d), rest = off(d), col = (lead+i)%7;
    const L = !col || !i || !inRun(plus(d,-1)), R = col === 6 || i === days-1 || !inRun(plus(d,1)), n = G.log[k] || 0;
    const say = d.toLocaleDateString("en-US", {weekday:"long", month:"long", day:"numeric"}) + (n ? `, ${n} lesson${n>1?"s":""}` : rest ? ", Shabbat" : "");
    return `<button class="cd${on?" on":""}${L?" l":""}${R?" r":""}${k===T?" today":""}${kept(d)?" cdone":""}" ${i?"":`style="grid-column:${lead+1}"`} data-day="${k}" aria-pressed="${k===selDay}" aria-label="${say}" ${k>T?"disabled":""}><i>${rest && on ? lu("moon",18,2.2) : i+1}</i></button>` }).join("");
  const wk = weekStreak(), ds = dayStreak(), sd = new Date(selDay+"T12:00"), list = dayList(selDay);
  const label = selDay === T ? "Today" : sd.toLocaleDateString("en-US", {weekday:"short", month:"short", day:"numeric"});
  const name = m.toLocaleDateString("en-US", {month:"long", ...(calM.slice(0,4) === T.slice(0,4) ? {} : {year:"numeric"})});
  $("streakv").innerHTML = `<div class="shero">${lu("flame",52,1.8)}<b>${ds}</b><span>${ds===1?"day":"days"}</span><small>${wk} ${wk===1?"week":"weeks"}<br>Best ${bestStreak()}</small></div>
  <button class="cgo" data-cards>${lu("sparkles",26,2)}<b>Cards</b><em>${(G.cards || []).length}/${RW.CARDS.length}</em><i>${lu("chevron-left",20,2.4)}</i></button>
  <section class="cal"><div class="calh"><h2>${name}</h2><button data-mon="-1" aria-label="Previous month" ${calM<=first?"disabled":""}>${lu("chevron-left",22,2.4)}</button><button data-mon="1" aria-label="Next month" ${calM>=T.slice(0,7)?"disabled":""}>${lu("chevron-left",22,2.4)}</button></div>
  <div class="calg dow" aria-hidden="true">${["M","T","W","T","F","S","S"].map(x => `<span>${x}</span>`).join("")}</div><div class="calg">${cells}</div></section>
  <h2 class="dayh">${label}</h2>${list || `<p class="note">${off(sd) ? "Shabbat" : selDay === T ? "No lessons yet" : "No lessons"}</p>`}`;
}
function renderXP() {
  const lv = level(), into = G.xp % PER_LEVEL;
  $("xpv").innerHTML = `<div class="panel" style="margin-top:18px"><p class="goal"><b>Level ${lv}</b></p><div class="pbig" style="margin:0"><div class="bar"><i style="width:${into}%"></i></div><b>${into}/${PER_LEVEL}</b></div></div>
${album()}`;
}
// Course photos (covers.js). A course without one shows its color and icon instead.
const cover = (c, wide) => { const v = (window.COVERS || {})[c.id]; return v ? `<span class="ph"><img src="photos/covers/${v.f || c.id}.jpg" alt="" style="object-position:${(wide && v.h) || v.p || "50% 50%"}"></span>` : `<span class="ph none">${lu(c.icon || "star", wide ? 96 : 28, wide ? 1.4 : 2)}</span>` };
const cvar = c => `--cc:${c.color || "#58cc02"};--cv:${c.deep || c.color || "#317a00"}`; // bright for fills, deep for text and for screens with white text
const many = (n, w) => `${n} ${w}${n > 1 ? "s" : ""}`;
// ---------- adding courses: every course, with a search box and a button on each ----------
// Shown under Add a course at the end of Courses, and in place of an empty Daily or Courses page. Adding stays on the list, so several can go in at once.
const ready = c => c.modules.some(m => m.L.length);
const started = c => { const s = cs(c.id); return [s.done, s.vids, s.real].some(x => x && x.length) };
const plain = t => String(t).replace(/<[^>]*>/g, "").normalize("NFD").replace(/[\u0300-\u036f’']/g, "").toLowerCase();
const wordsOf = t => plain(t).split(/[^a-z0-9]+/).filter(Boolean), SX = new Map();
// what a course can be found by: its name first, then its description, units and lessons
const sx = c => { if (!SX.has(c)) SX.set(c, {t: wordsOf(c.title + " " + (c.short || "")), b: wordsOf(c.blurb || ""), l: c.modules.flatMap(m => [m.t, ...m.L.map(l => l.t)]).map(t => [t, wordsOf(t)])}); return SX.get(c) };
// one letter wrong, missing, extra or swapped, in a word of five letters or more
const near = (a, b) => { if (a.length < 5 || a[0] !== b[0]) return false; b = b.slice(0, Math.max(a.length, Math.min(b.length, a.length + 1))); let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const r = (x, y) => a.slice(i + x) === b.slice(i + y); return r(1,1) || r(1,0) || r(0,1) || (a[i] === b[i+1] && a[i+1] === b[i] && r(2,2)) };
function findCourse(c, Q) { const s = sx(c), hit = (W, f) => Q.every(q => W.some(w => f(w, q))), pre = (w, q) => w.startsWith(q);
  if (hit(s.t, pre)) return {n: s.t[0].startsWith(Q[0]) ? 0 : 1};
  if (hit([...s.t, ...s.b], pre)) return {n: 2};
  const l = s.l.find(x => hit(x[1], pre)); if (l) return {n: 3, by: l[0]};
  if (hit(s.t, (w, q) => pre(w, q) || near(q, w))) return {n: 4};
  return hit([...s.t, ...s.b, ...s.l.flatMap(x => x[1])], pre) ? {n: 5} : null }
let LQ = "", justAdded = 0; // the search text, and how many were added on this visit to the list
const addBtn = c => { const on = COURSES.includes(c), keep = on && started(c);
  return keep ? `<i class="ab on">${lu("check",22,3)}</i>` : `<button class="ab ${on ? "on" : ""}" data-add="${c.id}" aria-pressed="${on}" aria-label="${on ? "Take off" : "Add"} ${esc(c.title)}">${on ? lu("check",22,3) : "Add"}</button>` };
function courseRows() { const Q = wordsOf(LQ), n = c => c.modules.reduce((a, m) => a + m.L.length, 0);
  const all = ALL.map(c => ({c, h: Q.length ? findCourse(c, Q) : {n: 0}})).filter(x => x.h).sort((a, b) => a.h.n - b.h.n), soon = all.filter(x => !ready(x.c));
  if (!all.length) return `<p class="nof">No course matches “${esc(LQ.trim())}”</p>`;
  return all.filter(x => ready(x.c)).map(({c, h}) => `<div class="drow al" data-row="${c.id}" style="${cvar(c)}">${cover(c).replace("<img ", '<img loading="lazy" ')}<span class="tx"><b>${c.title}</b><small>${h.by || many(n(c), "lesson")}</small></span>${addBtn(c)}</div>`).join("")
  + (soon.length ? `<h2 class="newh">Soon</h2>${soon.map(({c}) => `<div class="srow" style="${cvar(c)}"><i>${lu(c.icon || "star",22,2)}</i>${c.title}</div>`).join("")}` : "") }
const courseList = () => `<div class="cfind"><label>${lu("search",21,2.4)}<input type="search" data-find placeholder="Search courses" aria-label="Search courses" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" value="${esc(LQ)}"></label></div><div class="crows">${courseRows()}</div>`;
const firstCourse = () => `<h2 class="newh">Add your first course</h2>${courseList()}`;
document.addEventListener("input", e => { if (!e.target.matches("[data-find]")) return; LQ = e.target.value; const v = e.target.closest("section");
  v.querySelector(".crows").innerHTML = courseRows(); const top = v.querySelector(".cfind"); if (top.getBoundingClientRect().top < 70) window.scrollTo(0, 0) });
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("[data-find]")) e.target.blur() });
// Add turns into a check. Tapping the check takes the course off again, unless it has been started.
function toggleCourse(c, b) { const on = COURSES.includes(c), st = cs(c.id);
  if (on) { COURSES.splice(COURSES.indexOf(c), 1); delete st.ask; delete st.why; justAdded = Math.max(0, justAdded - 1) }
  else { COURSES.push(c); COURSES.sort((a, b) => ALL.indexOf(a) - ALL.indexOf(b)); if (c.why && !st.why) st.ask = 1; justAdded++; RW.vib() }
  G.added = [...G.added.filter(x => x !== c.id), ...(on ? [] : [c.id])]; if (!on && COURSES.length === 1) G.cur = c.id; save();
  b.outerHTML = addBtn(c); const nb = document.querySelector(`section:not([hidden]) [data-add="${c.id}"]`); if (nb) nb.focus({preventScroll:true}); addBar() }
function addBar() { $("addbar").hidden = !justAdded; $("addbar").querySelector("span").textContent = many(justAdded, "course") + " added" }
// after the first ones, straight to Daily, where the first lesson is waiting
$("adddone").addEventListener("click", () => tab(tabNow === "daily" || COURSES.length <= justAdded ? "daily" : "home"));
function renderDaily() {
  const due = COURSES.filter(c => dueLeft(c) > 0), later = COURSES.filter(c => hasLessons(c) && !dueLeft(c));
  const pd = photosDue(); // missed questions are still saved (G.qr) but not shown here: they wait for practice stops inside the courses
  const tc = todayCount(), left = due.reduce((a,c) => a + (cad(c.id).per === "day" ? dueLeft(c) : 1), 0) + (pd.length ? 1 : 0), tot = tc + left;
  const lesson = (c, n) => { const [u,l] = nextLesson(c), L = c.modules[u].L[l]; return {c, at:`data-d="${c.id}" data-u="${u}" data-l="${l}"`, k:`${esc(short(c))} ${num(c,u,l)}`, t:L.t, n: n > 1 ? n : 0, say:`${c.title}: ${L.t}`} };
  const list = [...(pd.length ? [{c:pd[0].c, at:"data-photos", k:"Photos", t:"Name that species", n:0, say:`Name ${pd.length} animals or plants from photos`}] : []),
    ...due.map(c => lesson(c, dueLeft(c)))];
  const row = x => `<button class="drow" ${x.at} style="${cvar(x.c)}" aria-label="${esc(x.say)}">${cover(x.c)}<span class="tx"><small>${x.k}</small><b>${x.t}</b></span>${x.n ? `<span class="n">${x.n}</span>` : ""}</button>`;
  const big = x => `<button class="pcard dbig" ${x.at} style="${cvar(x.c)}" aria-label="Start ${esc(x.say)}">${cover(x.c, 1)}<span class="tx"><small>${x.k}${x.n ? `<span class="n">${x.n}</span>` : ""}</small><b>${x.t}</b><span class="pbtn">${lu("play",18,2.4)}Start</span></span></button>`;
  // finished today: the same rows in green, under what's left, newest last
  const drow = (c, small, t, at, say) => `<${at ? "button" : "div"} class="drow dn" ${at || ""} style="${cvar(c)}" aria-label="Done: ${esc(say)}">${cover(c)}<span class="tx"><small>${small}</small><b>${t}</b></span><i class="ok">${lu("check",18,3.4)}</i></${at ? "button" : "div"}>`;
  const did = ((G.ld || {})[today()] || []).map(x => { if (x.r) { const c = COURSES.find(y => y.id === x.p); return c ? drow(c, "Photos", "Name that species", "", "Name that species") : "" }
    const c = COURSES.find(y => y.id === x.c); if (!c) return ""; const [u,l] = x.l.split("-").map(Number), L = c.modules[u] && c.modules[u].L[l]; if (!L) return "";
    return drow(c, `${esc(short(c))} ${num(c,u,l)}`, L.t, `data-d="${c.id}" data-u="${u}" data-l="${l}"`, L.t) }).join("");
  $("daily").innerHTML = `
  <div class="dprog" ${COURSES.length ? "" : "hidden"} aria-label="${tc} of ${tot} lessons done today"><div class="bar"><i style="width:${tot?tc/tot*100:100}%"></i></div><b>${tc}/${tot}</b></div>
  ${list.length ? big(list[0]) + `<div class="dlist">${list.slice(1).map(row).join("")}</div>` : !COURSES.length ? firstCourse() : `<div class="alldone" aria-label="All caught up">${lu("check",56,3)}</div>`}
  ${did ? `<div class="dlist">${did}</div>` : ""}
  ${later.length ? `<details class="more"><summary aria-label="${later.length} courses not due yet">+${later.length}${lu("chevron-left",20,2.2)}</summary><div class="dlist">${later.map(c => row(lesson(c, 0))).join("")}</div></details>` : ""}`;
}
function renderSet() {
  const pause = lu("pause",22,2.2);
  const play = lu("play",22,2.2);
  $("set").innerHTML = `<button class="askset" data-try>${lu("eye",22,2)}${TRY ? "Back to my app" : "See the app as new"}<span>${TRY ? "" : "Your progress stays"}</span></button><button class="askset" data-snd aria-pressed="${G.snd !== 0}">${lu(G.snd === 0 ? "volume-x" : "volume-2",22,2)}Lesson sounds<span>${G.snd === 0 ? "Off" : "On"}</span></button><div class="panel" style="margin-top:18px">
  ${COURSES.map(c => { const k = cad(c.id), off = k.per === "off";
    return `<div class="cad" style="${cvar(c)}"><h3><i class="ci sm">${cicon(c)}</i>${c.title}</h3><button class="x pz" style="color:var(--ink)" data-cp="${c.id}" data-p="${off?"day":"off"}" aria-label="${off?"Resume":"Pause"} ${esc(c.title)}">${off?play:pause}</button>
    <div class="ctl ${off?"off":""}"><div class="step"><button data-cn="${c.id}" data-dn="-1" aria-label="Fewer">−</button><b>${k.n}</b><button data-cn="${c.id}" data-dn="1" aria-label="More">+</button></div>
    <div class="seg">${["day","week","month"].map(p => `<button data-cp="${c.id}" data-p="${p}" aria-pressed="${k.per===p}" aria-label="per ${p}">/${p}</button>`).join("")}</div></div></div>` }).join("")}</div>
  <details class="plan creds"><summary>Photo credits</summary>${Object.values(window.COVERS || {}).map(v => `<p><a href="${v.u}" target="_blank" rel="noopener">${esc(v.t)}</a>, ${esc(v.by)}, ${v.l}</p>`).join("")}<p>Cropped and recolored.</p></details>`;
}
function renderHome() {
  const did = doneN, last = c => (cs(c.id).hist || []).at(-1) || "";
  const soon = COURSES.filter(c => !hasLessons(c) && !did(c)), live = COURSES.filter(c => !soon.includes(c));
  // the one you studied last comes first and large, then the others you've started, then the rest
  const on = live.filter(did).sort((a, b) => last(b).localeCompare(last(a)) || did(b) - did(a)), [top, ...rest] = [...on, ...live.filter(c => !did(c))];
  const say = c => `aria-label="${esc(c.title)}, ${did(c)} of ${total(c)} lessons"`, pr = c => `<span class="pr">${did(c)}/${total(c)}${did(c) ? `<span class="bar"><i style="width:${did(c)/total(c)*100}%"></i></span>` : ""}</span>`;
  $("home").innerHTML = !COURSES.length ? firstCourse() : (top ? `<button class="pcard ctop" data-c="${top.id}" style="${cvar(top)}" ${say(top)}>${cover(top, 1)}<span class="tx"><b>${top.title}</b>${pr(top)}</span></button>` : "")
  + `<div class="cgrid">${rest.map(c => `<button class="ctile" data-c="${c.id}" style="${cvar(c)}" ${say(c)}>${cover(c)}<b>${c.title}</b>${pr(c)}</button>`).join("")}<button class="ctile cplus" data-goadd><span class="ph"><i aria-hidden="true">+</i></span><b>Add a course</b></button></div>`
  + (soon.length ? `<details class="more soon"><summary><b>Soon</b> ${soon.length}<span class="ics">${soon.map(c => `<i style="${cvar(c)}">${lu(c.icon || "star",20,2)}</i>`).join("")}</span>${lu("chevron-left",20,2.2)}</summary>${soon.map(c => `<button class="srow" data-c="${c.id}" style="${cvar(c)}" aria-label="${esc(c.title)}, coming soon"><i>${lu(c.icon || "star",22,2)}</i>${c.title}</button>`).join("")}</details>` : "")
}
// ---------- goals: why you want this course ----------
// Every course has a few goals to pick from (goals.js). They are asked for the first time the course is opened, not on the list. `ask` in the saved course means it is still to come.
let AD = null, addFrom = "home"; // {c, on: the goals picked, go: what to do next, edit: changing them later}
const enter = (c, go) => { if (!cs(c.id).ask) { go(); return } addFrom = tabNow; AD = {c, on: [], go}; tab("add") };
function renderAdd() { if (!AD) return; const {c, on} = AD;
  $("add").innerHTML = `<div class="addc" style="${cvar(c)}">${cover(c, 1)}</div><h2>${c.why.q}</h2><p class="note">Pick as many as you like.</p>
  ${c.why.o.map(o => `<button class="tk wy" data-why="${o.id}" aria-pressed="${on.includes(o.id)}"><i>${lu(o.icon,26,2)}</i><span><b>${o.t}</b><small>${o.s}</small></span><em>${lu("check",18,3.4)}</em></button>`).join("")}
  <button class="btn" data-addgo ${on.length ? "" : "disabled"}>${AD.edit ? "Save" : "Continue"}</button>${AD.edit ? "" : `<button class="lnk" data-addskip>Skip for now</button>`}` }
$("add").addEventListener("click", e => { const w = e.target.closest("[data-why]");
  if (w) { const id = w.dataset.why; AD.on = AD.on.includes(id) ? AD.on.filter(x => x !== id) : [...AD.on, id]; renderAdd(); $("add").querySelector(`[data-why="${id}"]`).focus({preventScroll:true}); return }
  if (e.target.closest("[data-addskip]")) { const {c, go} = AD; AD = null; delete cs(c.id).ask; save(); go(); return }
  if (e.target.closest("[data-addgo]")) { const {c, on, go} = AD, st = cs(c.id); AD = null; st.why = on; delete st.ask; save(); go() } });
// Settings, and the bar shown while looking at the app as new
document.addEventListener("click", e => { const a = e.target.closest("[data-add]"); if (a) { toggleCourse(ALL.find(c => c.id === a.dataset.add), a); return }
  const r = e.target.closest("[data-row]"), rc = r && COURSES.find(c => c.id === r.dataset.row); if (rc) { enter(rc, () => { G.cur = rc.id; save(); tab("path") }); return }
  if (e.target.closest("[data-goadd]")) { tab("list"); return } if (!e.target.closest("[data-try]")) return;
  try { sessionStorage.removeItem(K); if (TRY) sessionStorage.removeItem("try"); else sessionStorage.setItem("try", "1"); location.reload() } catch(x) {} });
$("goalgo").addEventListener("click", () => { const c = course(); addFrom = "path"; AD = {c, on: [...goalIds(c)], go: () => tab("path"), edit: 1}; tab("add") });
$("tryb").hidden = !TRY; document.body.classList.toggle("try", TRY);

// ---------- Real life: optional tasks for outside the app (`real` in a course file) ----------
// Finishing a unit opens its tasks: a side trip on the route, and a line in the Real life tab. Nothing waits for them, and they give no XP.
// Saved per course: `real` holds the ids done, `fold` the ones put off with "Not now".
const has = (c, k, t) => (cs(c.id)[k] || []).includes(t.id);
const realOpen = (c, t) => { const m = c.modules[t.after-1]; return has(c, "real", t) || unitDone(c, t.after-1) || (!m.L.length && !(m.plan || []).length && !(c.counts || [])[t.after-1]) };
const realLeft = c => (c.real || []).filter(t => realOpen(c, t) && !has(c, "real", t));
const realRow = (c, t, side) => { const ok = has(c, "real", t), on = realOpen(c, t);
  return `<button class="tk ${ok ? "ok" : on ? "" : "lk"}" data-real="${t.id}" ${on ? "" : "disabled"}><i>${lu(t.icon,26,2)}</i><span><b>${t.t}</b><small>${ok ? "Done" : !on ? "Opens after unit " + unitNo(c, t.after-1) : side ? "Side trip, optional" : t.m}</small></span>${lu(ok ? "check" : on ? "chevron-left" : "lock",20,2.4)}</button>` };
const sideTrips = (c, ui) => (c.real || []).filter(t => t.after === ui+1 && realOpen(c, t)).map(t => has(c, "real", t) || has(c, "fold", t)
  ? `<button class="fold" data-real="${t.id}"><i>${lu(has(c, "real", t) ? "check" : t.icon,14,2.6)}</i>${has(c, "real", t) ? "Done: " : "Side trip: "}${t.t}</button>` : `<div class="side">${realRow(c, t, 1)}</div>`).join("");
let RT = null;
function taskSheet(c, id) { const t = c.real.find(x => x.id === id), ok = has(c, "real", t); RT = {c, t};
  $("taskb").innerHTML = `<h2 id="taskt"><small>${t.m}, optional</small>${t.t}</h2><ol>${t.x.map(x => `<li>${x}</li>`).join("")}</ol><p class="ps"><b>You’ve got it when</b> ${t.ok}</p>${t.safe ? `<p class="safe">${lu("triangle-alert",18,2.4)} <span>${t.safe}</span></p>` : ""}${srcBox(t)}
    <button class="btn" data-did autofocus>${ok ? "Close" : "I did it"}</button><button class="lnk" data-not>${ok ? "I haven’t done this" : "Not now"}</button>`;
  $("taskd").showModal() }
$("taskd").addEventListener("click", e => { const d = e.target.closest("[data-did]"), n = e.target.closest("[data-not]"); if (e.target === $("taskd")) { $("taskd").close(); return } if (!d && !n) return;
  const {c, t} = RT, st = cs(c.id), ok = has(c, "real", t), put = (k, on) => st[k] = [...(st[k] || []).filter(x => x !== t.id), ...(on ? [t.id] : [])];
  if (d && !ok) { put("real", 1); RW.chime(3); RW.vib() } else if (n) { put("real", 0); put("fold", 1) }
  save(); $("taskd").close(); render() });
document.addEventListener("click", e => { const t = e.target.closest("[data-real]"); if (t) taskSheet(course(), t.dataset.real) });

// ---------- path for the current course ----------
function render() {
  const c = course(), st = cs(c.id);
  $("xp").textContent = G.xp; $("streak").textContent = dayStreak();
  const inC = ["path","vids","cnews","real","words"].includes(tabNow);
  const PAGE = {daily:"Daily lessons", home:"Courses", news:"News", fb:"Feedback", set:"Settings", add: AD ? esc(short(AD.c)) : "", list:"Add a course", streak:"Streak", xpv:"Level"}[tabNow];
  const back = (inC || ["add","list","set","streak","xpv"].includes(tabNow)) ? `<button class="hback" data-back aria-label="${inC?"All courses":"Back"}">${lu("chevron-left",26,2.4)}</button>` : "";
  $("title").innerHTML = back + `<span>${inC ? esc(short(c)) : PAGE}</span>`;
  document.title = inC ? c.title : "Learn";
  renderDaily(); renderHome(); $("list").innerHTML = courseList(); renderAdd(); renderSet(); renderStreak(); renderXP(); renderNews();
  document.body.classList.toggle("inc", inC); headBar();
  const n = doneN(c), T = total(c), next = nextLesson(c);
  $("hero").hidden = !inC; $("hero").style.cssText = cvar(c); $("units").style.cssText = cvar(c);
  if (inC) $("hero").innerHTML = (T ? reveal(c, 1, n) : cover(c, 1)) + `<div class="tx"><h2>${c.title}</h2>${T ? `<span class="pr">${n}/${T}<span class="bar"><i style="width:${n/T*100}%"></i></span></span>` : ""}</div>`;
  const gl = c.why ? c.why.o.filter(o => goalIds(c).includes(o.id)) : []; $("goalgo").hidden = !c.why;
  $("goalgo").innerHTML = c.why ? `${lu("target",20,2.2)}<span>${gl.length ? gl.map(o => o.t).join(" · ") : "Pick your goals"}</span>${lu("chevron-left",18,2.4)}` : "";
  $("gamego").hidden = !c.game; if (c.game) $("gamego").innerHTML = `<i class="ci sm" style="background:${c.deep || c.color}">${cicon(c)}</i><span><b>${esc(c.game.t)}</b><small>${esc(c.game.s)}</small></span>`;
  // The route: each lesson is a row that draws its own piece of the line, so rows can be any height.
  const WX = [40,72,96,72,48,84], wx = i => WX[i % WX.length];
  const UO = unitOrder(c), own = UO.some((x,i) => x !== i);
  $("units").innerHTML = (own ? `<div class="uord">Your order<button data-ordreset>${lu("rotate-ccw",16,2.4)}Suggested order</button></div>` : "") + UO.map((ui,k) => { const u = c.modules[ui];
    const plan = u.plan ? `<details class="plan"><summary>${u.plan.length} ${u.L.length ? "more " : ""}coming</summary><ol start="${u.L.length+1}">${u.plan.map((x,i) => `<li>${lic(c,"lessons",x,18,2)}<small>${num(c,ui,u.L.length+i)}</small><span>${x}</span></li>`).join("")}</ol></details>` : "";
    const cnt = c.counts ? c.counts[ui] : u.L.length + (u.plan || []).length, dn = u.L.filter((l,li) => st.done.includes(lid(ui,li))).length;
    const head = `<div class="unit ${u.L.length || sideTrips(c, ui) ? "" : "off"}"><i>${lic(c,"units",u.t,23,2)}</i><h2><span class="un">${k+1}</span>${u.t}</h2>${cnt ? `<em>${dn}/${cnt}</em>` : ""}${c.any ? `<button class="grip" aria-label="Move unit ${k+1}, ${esc(u.t)}. Use the up and down keys.">${lu("grip-vertical",24,2.6)}</button>` : ""}</div>`;
    const state = u.L.map((l,li) => st.done.includes(lid(ui,li)) ? "done" : next && next[0] === ui && next[1] === li ? "now" : l.open ? "free" : "");
    return `<div class="ublk" data-unit="${ui}">` + head + `<div class="ub">` + (u.L.length ? `<div class="route">${u.L.map((l,li) => { const s = state[li], x = wx(li), p = li ? wx(li-1) : 0, q = wx(li+1), reach = k => ["done","now"].includes(state[k]) ? "on" : "";
      const line = (li ? `<path class="${reach(li)}" d="M${(p+x)/2} -1V0C${(p+3*x)/4} 12.5 ${x} 25 ${x} 50"/>` : "") + (li < u.L.length-1 ? `<path class="${reach(li+1)}" d="M${x} 50C${x} 75 ${(3*x+q)/4} 87.5 ${(x+q)/2} 100V101"/>` : "");
      return `<button class="node ${s}" data-u="${ui}" data-l="${li}" ${s ? "" : "disabled"} aria-label="Lesson ${num(c,ui,li)}: ${esc(l.t)}${{done:", done", now:", start", free:", open"}[s] || ", locked"}"><svg class="ln" viewBox="0 0 136 100" preserveAspectRatio="none" aria-hidden="true">${line}</svg><i style="left:${x}px">${s === "done" ? lu("check",20,3) : lic(c,"lessons",l.t,s === "now" ? 32 : 19,2.1)}</i><span class="tx"><small>${num(c,ui,li)}${s ? "" : lu("lock",12,2.6)}</small><b>${l.t}</b></span></button>` }).join("")}</div>` : "") + sideTrips(c, ui) + plan + "</div></div>" }).join("");
  const T1 = c.real || [], left = realLeft(c).length;
  $("s-real").hidden = !T1.length; $("s-real").innerHTML = `Real life${left ? `<em>${left}</em>` : ""}`;
  $("real").innerHTML = T1.length ? `<p class="note">Optional. Try these whenever you like.</p>${T1.map(t => realRow(c, t)).join("")}` : "";
  $("s-words").hidden = !WORDS.all(c).length; WORDS.page($("words"), c, (u,l) => num(c,u,l));
  const V = c.videos || [];
  $("s-vids").hidden = !V.length; $("chead").hidden = !inC || ["s-vids","s-cnews","s-real","s-words"].every(k => $(k).hidden);
  $("vq").innerHTML = V.length ? V.map(v => { const on = st.vids.includes(v.id); return `<div class="item"><h3>${v.t}</h3><small>${v.s}</small><a class="go" href="${v.u}" target="_blank" rel="noopener" aria-label="Watch ${esc(v.t)}">▶</a><button class="tick ${on?"on":""}" data-v="${v.id}" aria-label="${on?"Watched":"Mark watched"}: ${esc(v.t)}" aria-pressed="${on}">${on?ICON.check:""}</button></div>` }).join("")
    : '';
}

// ---------- lesson player ----------
let P = null;
function open(u,l) { hideUndo(); const c = course(), L = c.modules[u].L[l], viv = !!(L.v || L.p || L.ph);
  P = {c, u, l, L, viv, steps: L.rd ? [{k:"r"}, ...(L.Q||[]).map(q => ({k:"q", q})), {k:"w"}] : L.ph ? [...photoRound(L).map(q => ({k:"q", q})), {k:"w"}] : L.p ? [...L.p.filter(p => !(p.exam && noExam(c))).map(p => p.nw ? {k:"nw", nw:p} : p.st ? {k:"st", st:p.st} : {k:"q", q:p}), {k:"w"}] : L.v ? [...L.v.map(v => ({k:"v", v})), ...L.Q.map(q => ({k:"q", q})), {k:"w"}] : L.sc ? [{k:"s", n:L.sc.start, first:1}, {k:"w"}] : [...L.c.map((x,i) => ({k:"c", c:x, first:i===0})), ...L.Q.map(q => ({k:"q", q})), {k:"w"}], i:0, sel:null, checked:false, miss:0, pick:[]};
  $("lnum").textContent = num(c,u,l) + " " + (c.names ? L.t : short(c)); const le = $("lesson"); le.style.cssText = cvar(c); le.classList.add("open"); draw() }
// a short round of questions missed on earlier days, from any course
function openReview() { hideUndo(); const Q = questionsDue(); if (!Q.length) return;
  P = {...Q[0], review: 1, viv: 1, n: 0, steps: [...Q.map(r => ({k:"q", q:r.q, r})), {k:"w"}], i:0, sel:null, checked:false, miss:0, pick:[]};
  $("lesson").classList.add("open"); draw() }
function openPhotos() { hideUndo(); const Q = photosDue(); if (!Q.length) return;
  P = {...Q[0], photos: 1, viv: 1, n: 0, steps: [...Q.map(r => ({k:"q", q:r.q, r})), {k:"w"}], i:0, sel:null, checked:false, miss:0, pick:[]};
  $("lesson").classList.add("open"); draw() }
function close() { START.hush(); WORDS.shut(); $("lesson").classList.remove("open"); $("lfbbox").hidden = true; P = null; render() }
function draw() { START.hush(); WORDS.shut();
  const s = P.steps[P.i], fin = s.k === "w" && !P.review && !P.photos, end = ["w","rt","cd"].includes(s.k);
  const le = $("lesson"); le.classList.toggle("fin", fin); le.classList.toggle("after", s.k === "rt" || s.k === "cd"); le.classList.toggle("vivid", !!P.viv && !fin && s.k !== "rt" && s.k !== "cd"); if (!P.i) glow(0); setXP();
  if (s.r) { Object.assign(P, {c:s.r.c, u:s.r.u, l:s.r.l, L:s.r.L}); $("lnum").textContent = num(P.c,P.u,P.l) + " " + short(P.c); $("lesson").style.cssText = cvar(P.c) }
  const f = $("lfoot"), b = $("lbody"), pics = P.c.pics || {}; f.className = "lfoot"; $("fb").innerHTML = "";
  $("lbar").style.width = (end ? 100 : P.i/(P.steps.length-1)*100)+"%";
  const nb = $("next"); nb.disabled = false; nb.hidden = false;
  if (s.k === "r") { b.innerHTML = `<div class="rd">${P.L.rd}</div>`; nb.textContent = "I've finished it";
  } else if (s.k === "v") { drawV(s, b, nb);
  } else if (s.k === "nw") { START.open(s.nw, b, pageKit); return;
  } else if (s.k === "st") { ideaOpen(s, b); return;
  } else if (s.k === "q" && s.q.k === "sort") { sortOpen(s, b, nb);
  } else if (s.k === "q" && s.q.k === "say") { sayOpen(s, b, nb);
  } else if (s.k === "c") {
    b.innerHTML = `${pics[s.c.h]?`<figure class="pic">${pics[s.c.h]}</figure>`:""}<h2>${s.c.h}</h2>${s.c.b.map(p => `<p>${p}</p>`).join("")}<div class="extras">${s.c.q&&s.c.q.length?`<details class="askd"><summary aria-label="Follow-up questions">${lu("circle-help",18,2.4)} ${s.c.q.length}</summary>${s.c.q.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</details>`:""}${srcBox(P.L)}</div>`;
    nb.textContent = "Continue";
  } else if (s.k === "s") {
    const n = P.L.sc.N[s.n];
    b.innerHTML = `${s.first?`<p class="intro">${P.L.sc.intro}</p>`:""}<div class="scene ${n.end?"end":""}">${n.x}</div>${n.end?"":`<div class="opts">${mix(n.c.map(c => c.t)).map(i => `<button class="opt" data-i="${i}">${n.c[i].t}</button>`).join("")}</div>`}<div class="extras">${srcBox(P.L)}</div>`;
    if (n.end) nb.textContent = "Continue"; else { nb.textContent = "Choose"; nb.disabled = true; P.sel = null; P.checked = false }
  } else if (s.k === "rt") { drawRoute(b, s); nb.textContent = "Continue";
  } else if (s.k === "cd") { drawCard(b, nb, s.card);
  } else if (s.k === "q" && s.q.k === "order") {
    P.pick = []; P.checked = false; P.bank = s.q.o.map((x,i) => i).sort(() => Math.random()-.5);
    if (P.bank.every((x,i) => x===i)) P.bank.reverse();
    b.innerHTML = `<h2>${s.q.q}</h2><div class="ord" id="ans"></div><div class="opts" id="bank"></div>`;
    drawOrder(); nb.textContent = "Check"; nb.disabled = true;
  } else if (s.k === "q" && s.q.k === "photo") { photoOpen(s, b, nb);
  } else if (s.k === "q") {
    b.innerHTML = `${START.top(s.q)}<h2 class="${s.q.sit ? "pq" : ""}">${terms(s.q.q)}</h2><div class="opts">${mix(s.q.o).map(i => `<button class="opt" data-i="${i}">${s.q.o[i]}</button>`).join("")}</div>`;
    nb.textContent = "Check"; nb.disabled = true; P.sel = null; P.checked = false;
  } else {
    const replay = isReplay(), gain = (P.review || P.photos || replay ? 5 : 10 + Math.max(0, 5 - P.miss*2)) + (P.got || 0); P.gain = gain;
    const first = todayCount() === 0, hitGoal = !P.review && !P.photos && !didToday(P.c, lid(P.u,P.l)) && dueLeft(P.c) === 1 && COURSES.filter(c => dueLeft(c) > 0).length === 1, newLv = Math.floor((G.xp+gain)/PER_LEVEL) + 1 > level();
    const ds = first ? dayStreak() + 1 : dayStreak();
    const perks = [first ? `${ICON.flame}<b>${ds}-day streak</b>` : "", hitGoal ? "<b>All caught up</b>" : "", newLv ? `<b>Level ${Math.floor((G.xp+gain)/PER_LEVEL) + 1}!</b>` : ""].filter(Boolean).map(p => `<span>${p}</span>`).join("");
    if (fin) finish(b, gain, replay, perks);
    else b.innerHTML = `<div class="win"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="var(--moss)"/><path d="M60 22l10 21 23 3-17 16 4 23-20-11-20 11 4-23-17-16 23-3z" fill="#ffd166"/></svg><div class="big">+${gain} XP</div>${perks ? `<div class="perks">${perks}</div>` : ""}</div>`;
    nb.textContent = fin && !replay ? "Continue" : "Finish";
  }
  b.scrollTop = 0; $("nbz").hidden = true;
  if (s.k === "q" && s.q.k === "photo") RW.arm(optAt(s.q.a)); else if (s.k === "v" && s.v.k === "guess") RW.arm(optAt(s.v.a, "g"));
}
// What a start page (start.js) can use: the foot of the lesson, the rewards and the next page.
const pageKit = {
  foot(cls, text, label, on = true) { $("lfoot").className = "lfoot " + cls; $("fb").innerHTML = text || ""; $("next").textContent = label || "Continue"; $("next").disabled = !on; $("next").hidden = label === null },
  part(k) { $("lbar").style.width = (P.i + k) / (P.steps.length-1) * 100 + "%" },
  mix: o => mix(o), good: el => good(el), missed: () => missed(), arm: el => RW.arm(el), disarm: () => setTimeout(() => RW.disarm($("lbody")), 0), credit: p => credit(p), next() { P.i++; draw() } };
// ---------- rewards (sounds, buzz and movement are in rewards.js, the "You can now" lines in can.js) ----------
const isReplay = () => cs(P.c.id).done.includes(lid(P.u,P.l));
const PER_ANSWER = 2; // XP for a scored question right the first time
function setXP() { $("lxp").hidden = !P.got; if (P.got) $("lxpn").textContent = P.got }
function glow(n) { $("lesson").querySelector(".lhead .bar").className = "bar" + (n >= 10 ? " g3" : n >= 5 ? " g2" : n >= 3 ? " g1" : "");
  if (n === 3 || (n && n % 5 === 0)) { const c = $("combo"); c.textContent = n + " in a row"; RW.move(c, [{opacity:0, transform:"scale(.4)"},{opacity:1, transform:"scale(1)", offset:.2},{opacity:1, transform:"scale(1)", offset:.8},{opacity:0, transform:"scale(1)"}], {duration:1800}) } }
// A right answer: el bounces, the ding is a note higher than the last one, and XP flies up when it counts.
function good(el, xp) { P.run = (P.run || 0) + 1; RW.chime(P.run); RW.vib(); glow(P.run); if (!el) return; RW.bounce(el);
  if (!xp || (!P.review && !P.photos && isReplay())) return;
  const p = P; P.got = (P.got || 0) + PER_ANSWER; $("lxp").hidden = false;
  RW.fly($("lesson"), el, $("lxp"), `+${PER_ANSWER} XP`, () => { if (P === p) { setXP(); RW.bounce($("lxp")) } }) }
const missed = () => { P.run = 0; glow(0) };
// The Check button buzzes only when the answer about to be checked is right.
function armCheck() { const s = P && P.steps[P.i]; let ok = false;
  if (s && !P.checked && !$("next").disabled) {
    if (s.k === "q" && s.q.k === "sort") ok = s.q.o.every((x,i) => P.so[i] === x[1]);
    else if (s.k === "q" && s.q.k === "order") ok = P.pick.every((x,i) => x === i);
    else if (s.k === "q" && s.q.k !== "say" && s.q.k !== "photo") ok = P.sel === s.q.a;
    else if (s.k === "s" && !P.L.sc.N[s.n].end) ok = P.sel != null && P.L.sc.N[s.n].c[P.sel].ok > 0;
    else if (s.k === "nw") ok = START.ready() }
  $("nbz").hidden = !(ok && RW.sw) }
// The finish screen: the course photo, in color as far as you've come, and what you can do now.
const inColor = (n, T) => !n ? "0%" : n >= T ? "114%" : Math.max(12, n / T * 100) + "%";
const reveal = (c, wide, n) => { const v = (window.COVERS || {})[c.id]; if (!v) return cover(c, wide);
  const im = k => `<img class="${k}" src="photos/covers/${v.f || c.id}.jpg" alt="" style="object-position:${(wide && v.h) || v.p || "50% 50%"}${k === "col" ? ";--p:" + inColor(n, total(c)) : ""}">`; return `<span class="ph">${im("gry")}${im("col")}</span>` };
function finish(b, gain, replay, perks) { const c = P.c, n = doneN(c), m = replay ? n : n + 1, T = total(c), can = ((window.CAN || {})[c.id] || {})[P.L.t];
  b.innerHTML = `<div class="finp" style="${cvar(c)}">${reveal(c, 0, n)}</div><div class="fint"><div class="gain"><i>${lu("check",22,3)}</i>+${gain} XP</div>${perks ? `<div class="perks">${perks}</div>` : ""}
    ${can ? `<small>You can now</small><h2>${can.split(" ").map(w => `<span>${esc(w)}</span>`).join(" ")}</h2>` : `<h2>${P.L.t}</h2>`}<span class="pr">${m}/${T}<span class="bar"><i style="width:${n/T*100}%"></i></span></span>
    ${P.L.safe ? `<p class="safe">${lu("triangle-alert",18,2.4)} ${P.L.safe}</p>` : ""}<div class="extras">${srcBox(P.L)}</div></div>`;
  RW.move(b.querySelector(".gain i"), [{transform:"scale(0)"},{transform:"scale(1.2)"},{transform:"scale(1)"}], {duration:450});
  b.querySelectorAll(".fint h2 span").forEach((x,i) => RW.move(x, [{opacity:0, transform:"translateY(14px)"},{opacity:1, transform:"none"}], {duration:400, delay:250 + i*70, easing:"ease-out"}));
  setTimeout(() => { if (!b.isConnected) return; const col = b.querySelector(".finp .col"), bar = b.querySelector(".fint .pr i"); if (col) col.style.setProperty("--p", inColor(m, T)); if (bar) bar.style.width = m/T*100 + "%" }, 500) }
// After the finish screen: the marker moves along the route, and now and then a card turns up. Only the first time through a lesson.
const flat = c => unitOrder(c).flatMap(u => c.modules[u].L.map((L,l) => ({u, l, L})));
function routeStep() { const A = flat(P.c), i = A.findIndex(x => x.u === P.u && x.l === P.l), nx = nextLesson(P.c), y = A[i+1]; return y && nx && nx[0] === y.u && nx[1] === y.l ? {k:"rt", A, i} : null }
// A card is only won by studying its species: finishing the photo lesson it's in, or later naming it in Daily photos (every third round).
function cardStep(names, always) { const got = G.cards = G.cards || [], x = RW.CARDS.find(y => names.includes(y.n) && !got.includes(y.id)); if (!x || !navigator.onLine) return null;
  if (!always) { G.cn = (G.cn || 0) + 1; if (G.cn < 3) return null; G.cn = 0 }
  got.push(x.id); return {k:"cd", card:x} }
// Every unit with lessons has a card (`c` course, `unit` number), won by finishing the unit's last lesson.
// The card with `by` is a rare bonus: 1 lesson in 8 that wins nothing else, and at the latest at lesson `by`.
const unitDone = (c, u) => { const m = c.modules[u]; return !!(m && m.L.length) && m.L.every((L,l) => cs(c.id).done.includes(lid(u,l))) };
function unitCards(c, u) { const got = G.cards = G.cards || [], S = RW.CARDS.filter(x => x.c === c.id && !got.includes(x.id)); if (!S.length || !navigator.onLine) return [];
  let x = unitDone(c, u) && S.find(y => y.unit === u + 1); if (!x) { x = S.find(y => y.by); if (x && cs(c.id).done.length < x.by && Math.random() >= 1/8) x = null }
  if (!x) return []; got.push(x.id); return [{k:"cd", card:x}] }
// A unit finished before its card existed, or while offline: the card goes straight into the album when the app opens.
for (const x of RW.CARDS) if (x.unit && !(G.cards || []).includes(x.id)) { const c = COURSES.find(y => y.id === x.c); if (c && unitDone(c, x.unit - 1)) (G.cards = G.cards || []).push(x.id) }
// Version 44 to 52 dealt cards after any lesson. Take back the ones whose species hasn't been studied yet, so they turn up at the right time.
if (G.cards && !G.cv) G.cards = G.cards.filter(id => { const x = RW.CARDS.find(y => y.id === id); return x && x.c || x && COURSES.some(c => c.modules.some((m,u) => m.L.some((L,l) => L.ph && L.ph.some(y => y.n === x.n) && cs(c.id).done.includes(lid(u,l))))) });
G.cv = 1;
function drawRoute(b, s) { const from = Math.max(0, s.i - 1), R = s.A.slice(from, s.i + 3), a = s.i - from, H = 92, WX = [40,72,96,72,48,84], M = P.c.modules[P.u], dn = M.L.filter((x,l) => cs(P.c.id).done.includes(lid(P.u,l))).length;
  const pt = k => [WX[R[k].l % WX.length], H * k + (k > a ? 56 : 42)], seg = k => { const [x,y] = pt(k), [X,Y] = pt(k+1), m = (y+Y)/2; return `M${x} ${y}C${x} ${m} ${X} ${m} ${X} ${Y}` };
  b.innerHTML = `<div class="rtv" style="${cvar(P.c)}"><h2 class="unit"><span class="un">${unitNo(P.c,P.u)}</span>${M.t}<em>${dn}/${M.L.length + (M.plan || []).length}</em></h2><div class="rtr" style="height:${H*R.length}px"><svg aria-hidden="true">${R.slice(1).map((x,k) => k === a ? `<path d="${seg(k)}"/><path class="on" id="rgo" d="${seg(k)}"/>` : `<path class="${k < a ? "on" : ""}" d="${seg(k)}"/>`).join("")}</svg>
    ${R.map((x,k) => { const [X,Y] = pt(k); return `<i class="nd ${k <= a ? "dn" : ""}" style="left:${X}px;top:${Y}px">${k <= a ? lu("check",20,3) : lic(P.c,"lessons",x.L.t,19,2.1)}</i><div class="rr ${k < a ? "dn" : k === a ? "nw" : ""}" style="top:${Y}px"><small>${num(P.c,x.u,x.l)}</small><b>${x.L.t}</b></div>` }).join("")}<i class="ring" style="left:${pt(a+1)[0]}px;top:${pt(a+1)[1]}px"></i><i class="mk">${lic(P.c,"lessons",R[a+1].L.t,30,2.1)}</i></div>${unitDone(P.c, P.u) ? realLeft(P.c).filter(t => t.after === P.u+1 && !has(P.c, "fold", t)).slice(0, 1).map(t => `<p class="rtt"><i>${lu(t.icon,20,2.2)}</i><span>Side trip opened, if you feel like it: <b>${t.t}</b></span></p>`).join("") : ""}</div>`;
  const go = $("rgo"), len = go.getTotalLength(), mk = b.querySelector(".mk"), rows = b.querySelectorAll(".rr");
  const at = k => { const p = go.getPointAtLength(len*k); mk.style.transform = `translate(${p.x}px,${p.y}px)`; go.style.strokeDasharray = `${len*k} ${len+9}`; go.style.opacity = k ? 1 : 0 }; at(0);
  setTimeout(() => { if (!mk.isConnected) return; RW.tune(); rows[a].className = "rr dn"; const t0 = performance.now(), T = RW.calm ? 1 : 850;
    const f = t => { if (!mk.isConnected) return; const k = Math.min(1, Math.max(0, (t - t0) / T)); at(k < .5 ? 2*k*k : 1 - (2 - 2*k)**2 / 2); if (k < 1) { requestAnimationFrame(f); return }
      RW.land(); rows[a+1].className = "rr nw"; RW.move(mk.firstChild, [{transform:"scale(.6)"},{transform:"scale(1.3)"},{transform:"scale(1)"}], {duration:450}); RW.move(b.querySelector(".ring"), [{opacity:1, transform:"scale(1)"},{opacity:0, transform:"scale(2.6)"}], {duration:900, easing:"ease-out"}) };
    requestAnimationFrame(f) }, 450) }
// Trading cards. One look everywhere: full size when won or opened, and small (`mini`) in the album on the Level page.
const RAR = ["","Common","Uncommon","Rare","Epic","Legendary"];
const setOf = x => RW.CARDS.filter(y => y.g === x.g);
const cardFace = (x, mini) => { const S = setOf(x); return `<span class="tc r${x.r} ${mini ? "mini" : ""}"><span class="foil"></span><span class="tci"><span class="tch"><b>${esc(x.n)}</b><i>${RAR[x.r]}</i></span><span class="tcp"><img src="${psrc(x.p)}" alt="" ${mini ? 'loading="lazy"' : ""}><span class="foil"></span></span>
  ${mini ? "" : `<span class="tck">${esc(x.k)}</span><span class="tcx">${esc(x.x)}</span><span class="tcs">${x.st.map(([l,v]) => `<span><small>${esc(l)}</small><b>${esc(v)}</b></span>`).join("")}</span>`}<span class="tcn"><span>${esc(RW.SETS[x.g])}</span><span>${S.indexOf(x)+1}/${S.length}</span></span></span></span>` };
const cardSrc = x => `Fact: ${[x.s, x.s2].filter(Boolean).map(y => `<a href="${y[1]}" target="_blank" rel="noopener">${esc(y[0])}</a>`).join(", ")}. Photo: ${x.u ? `<a href="${x.u}" target="_blank" rel="noopener">${esc(x.p[1])}</a>, ${x.lu ? `<a href="${x.lu}" target="_blank" rel="noopener">${x.p[2]}</a>` : x.p[2]}` : credit([x.p[0], "", x.p[1], x.p[2]])}, cropped`;
// Dragging a finger over an open card tilts it and moves the shine.
function tilt(el) { const c = el.querySelector(".tc"); if (RW.calm) return;
  const set = (x,y) => { c.style.setProperty("--x", x); c.style.setProperty("--y", y) };
  el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))); c.classList.add("held") });
  ["pointerleave","pointerup","pointercancel"].forEach(k => el.addEventListener(k, () => { set(.5,.5); c.classList.remove("held") })) }
function drawCard(b, nb, x) { const S = setOf(x); nb.textContent = "Finish"; nb.disabled = true;
  b.innerHTML = `<h2 class="cdh">You won a card!</h2><div class="cdw"><button class="cdx" aria-label="Open the card you won"><span class="cdb">${lu("sparkles",64,1.8)}Tap to open</span><span class="cdf">${cardFace(x)}</span></button></div><p class="cdc" style="visibility:hidden"><b>${S.filter(y => G.cards.includes(y.id)).length} of ${S.length} in ${esc(RW.SETS[x.g])}. Saved on your Level page.</b>${cardSrc(x)}</p>`;
  const c = b.querySelector(".cdx"), w = b.querySelector(".cdw"); RW.arm(c); b.querySelector(".cdf img").onerror = e => e.target.remove();
  RW.move(w, [{transform:"translateY(-120%) rotate(-14deg)"},{transform:"rotate(3deg)", offset:.75},{transform:"none"}], {duration:650, easing:"ease-out"});
  c.onclick = () => { if (c.classList.contains("on")) return; c.classList.add("on"); c.setAttribute("aria-label", x.n + ". " + x.x); RW.open(); RW.vib(); nb.disabled = false; b.querySelector(".cdc").style.visibility = ""; tilt(c); setTimeout(() => RW.disarm(b), 0) } }
// The album: every set, with a blank for each one still to win. Tap a card to see it full size.
const album = () => Object.keys(RW.SETS).map(g => { const S = RW.CARDS.filter(x => x.g === g), n = S.filter(x => (G.cards || []).includes(x.id)).length;
  return `<h2 class="unit">${esc(RW.SETS[g])}<em>${n}/${S.length}</em></h2><div class="alb">${S.map((x,i) => (G.cards || []).includes(x.id) ? `<button data-card="${x.id}" aria-label="${esc(x.n)}, open card">${cardFace(x,1)}</button>` : `<span class="tcq" aria-label="Card ${i+1}, not won yet">${lu("lock",22,2.2)}<b>${i+1}</b></span>`).join("")}</div>` }).join("");
document.addEventListener("click", e => { const t = e.target.closest("[data-card]"); if (!t) return; const x = RW.CARDS.find(y => y.id === t.dataset.card), d = document.createElement("dialog"); d.className = "cdd";
  d.innerHTML = `<div class="cdw">${cardFace(x)}</div><p class="cdc">${cardSrc(x)}</p><button class="btn" autofocus>Close</button>`; document.body.append(d); d.showModal(); tilt(d.querySelector(".cdw"));
  d.onclick = v => { if (v.target === d || v.target.closest(".btn")) d.close() }; d.onclose = () => d.remove() });
// ---------- visual screens (lesson.v) ----------
// big: one idea in big type · guess: pick, then the answer shows · lev: leverage slider
// sides: two cards to flip · steps: tap to reveal one beat at a time
// options are shown in a random order each time; data-i / data-g keep the written index.
// True/false stays put, and catch-alls like "Same" stay last.
function mix(o) { const ix = o.map((x,i) => i); if (o.length < 3 && /^true$/i.test(o[0])) return ix;
  const tail = ix.filter(i => /^(same|both|both the same|neither|equal|nobody|none|all of (them|these)|none of (them|these))$/i.test(o[i])), m = ix.filter(i => !tail.includes(i));
  for (let i = m.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [m[i], m[j]] = [m[j], m[i]] }
  return [...m, ...tail] }
// ---------- pages (lesson.p): each one holds everything needed to answer it ----------
// [[term]] is tappable and shows its meaning from the course's `terms`
const terms = t => t.replace(/\[\[(.+?)\]\]/g, (_, w) => WORDS.mark(w));
// Words defined earlier in the course get their dots on their own (words.js), each time the lesson screen changes.
// Until a question is answered, a word whose meaning would give the answer away stays plain.
function dotWords() { const s = P && P.steps[P.i]; if (!s || ["w","rt","cd"].includes(s.k)) return;
  const pos = [P.u, P.l, (P.L.p || []).findIndex(p => p === s.nw || p === s.q || (p.st && p.st === s.st))];
  const q = s.k === "st" ? P.sq : P.checked || $("fb").innerHTML ? null : s.q || s.nw || s.v, c = P.c;
  const ok = w => w.at && (WORDS.after(pos, w.at) || (c.any && (w.at[0] !== P.u || w.at[1] !== P.l))) && !WORDS.tells(w, q);
  WORDS.under($("lbody"), c, ok); WORDS.under($("fb"), c, ok) }
{ const o = new MutationObserver(dotWords); for (const k of ["lbody","fb"]) o.observe($(k), {childList:true, subtree:true}) }
WORDS.wire(() => P ? P.c : course(), (u,l) => num(P ? P.c : course(), u, l));
// Pinned picture. art: a drawing from SKETCH in scenes.js · paper: an exam question, with <mark> on the words to notice · body: muscles, 1 main 2 helper · bars: amounts side by side [label, size, text, class]
const drawPic = p => p.art ? `<svg class="art" viewBox="0 0 340 186" role="img" aria-label="${esc(p.alt || "")}">${SKETCH[p.art]}</svg>` : p.paper ? `<div class="paper">${p.paper}${p.o ? `<ol>${p.o.map((x,i) => `<li class="${i === p.a ? "y" : ""}">${x}</li>`).join("")}</ol>` : ""}</div>` : (p.t ? `<b class="pich">${p.t}</b>` : "") + (p.body ? `${bodyPic(p.body)}<div class="keyl">${p.main ? `<span class="m1">${p.main}</span>` : ""}${p.help ? `<span class="m2">${p.help}</span>` : ""}</div>`
  : `<div class="hbars">${p.bars.map(([l,v,t,k]) => `<div><span>${l}</span><i><em class="${k||""}" style="width:${v / Math.max(...p.bars.map(x => x[1])) * 100}%"></em></i><b>${t}</b></div>`).join("")}</div>`);
const showEnd = el => el.scrollIntoView({block:"end", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
// Idea page: unfolds a tap at a time. b: text · q: question (try:1 is a guess, not scored) · pt: the idea's name · rc: short list · pic: changes the picture, 0 takes it away
function ideaOpen(s, b) { const S = s.st; P.si = 0; P.sq = null; P.bm = 0;
  b.innerHTML = `<div class="story"><div class="shead"><i class="ico">${lu(S.icon,26,2.2)}</i><b>${S.title}</b></div><div id="sbar"></div><div id="slines"></div><div class="extras">${srcBox(P.L)}</div></div>`;
  // a missed page comes back as its picture, the idea's name and the scored question
  if (s.again) { P.si = S.x.findIndex(y => y.pt); const pic = S.x.slice(0, P.si).filter(y => y.pic).pop(); if (pic) $("sbar").innerHTML = drawPic(pic.pic) }
  b.scrollTop = 0; ideaNext(); ideaNext() }
function ideaNext() { const s = P.steps[P.i], S = s.st, x = S.x[P.si], nb = $("next");
  if (!x) { if (P.bm) P.steps.splice(P.steps.length-1, 0, {...s, again:1}); P.i++; draw(); return }
  const el = document.createElement("div"); nb.textContent = "Continue"; nb.disabled = false; P.sq = null;
  if (x.q) { el.className = "sq"; el.innerHTML = `<small>${x.try ? "Your guess" : "Now you"}</small><p>${terms(x.q)}</p><div class="opts">${mix(x.o).map(i => `<button class="opt" data-s="${i}">${x.o[i]}</button>`).join("")}</div>`; P.sq = x; nb.disabled = true; RW.arm(el.querySelector(`[data-s="${x.a}"]`)) }
  else if (x.pt) { el.className = "pt"; el.innerHTML = `${lu("lightbulb",26,2.2)}<div><b>${x.pt[0]}</b><span>${x.pt[1]}</span></div>` }
  else if (x.rc) { el.className = "rcl"; el.innerHTML = `<b>${x.rc[0]}</b><ol>${x.rc[1].map(y => `<li>${y}</li>`).join("")}</ol>` }
  else { el.className = "bt"; el.innerHTML = terms(x.b) }
  if (x.pic !== undefined) $("sbar").innerHTML = x.pic ? drawPic(x.pic) : "";
  $("slines").appendChild(el); P.si++; $("lbar").style.width = ((P.i + P.si / S.x.length) / (P.steps.length-1) * 100) + "%"; if (P.si > 2) showEnd(el) }
function ideaTap(e) { const o = e.target.closest("[data-s]"), x = P.sq; if (!o || !x) return; P.sq = null; const box = o.closest(".sq"), k = +o.dataset.s, ok = k === x.a;
  box.querySelectorAll(".opt").forEach(y => { y.disabled = true; if (+y.dataset.s === x.a) y.classList.add("ok") });
  setTimeout(() => RW.disarm(box), 0);
  if (!ok) o.classList.add(x.try ? "meh" : "no");
  if (x.try) { if (ok) { RW.vib(); RW.bounce(o) } } else if (ok) good(o, !P.steps[P.i].again); else missed();
  if (!x.try) { if (!ok) { P.miss++; P.bm++ } if (!P.steps[P.i].again && !ok) noteAnswer(P.c, x, false) }
  box.insertAdjacentHTML("beforeend", `<p class="why">${terms([x.f && x.f[k], x.w].filter(Boolean).join(" "))}</p>`); $("next").disabled = false; showEnd(box) }
// Sort: put each thing in one of two groups
function sortOpen(s, b, nb) { P.checked = false; P.so = {}; b.innerHTML = `<h2 class="pq">${terms(s.q.q)}</h2><div class="srt">${mix(s.q.o.map((x,i) => " " + i)).map(i => `<div data-r="${i}"><b>${s.q.o[i][0]}</b><span>${s.q.bins.map((n,j) => `<button data-b2="${j}" aria-pressed="false">${n}</button>`).join("")}</span></div>`).join("")}</div>`; nb.textContent = "Check"; nb.disabled = true }
function sortTap(e) { const c = e.target.closest("[data-b2]"); if (!c || P.checked) return; const w = c.closest("[data-r]"); w.querySelectorAll("button").forEach(x => { x.classList.toggle("on", x === c); x.setAttribute("aria-pressed", x === c) }); P.so[w.dataset.r] = +c.dataset.b2; $("next").disabled = Object.keys(P.so).length < P.steps[P.i].q.o.length }
function sortCheck(q) { let ok = true; document.querySelectorAll(".srt>div").forEach(w => { const i = w.dataset.r, r = P.so[i] === q.o[i][1]; if (!r) ok = false; w.classList.add(r ? "ok" : "fix"); w.querySelectorAll("button").forEach((x,j) => { x.disabled = true; x.classList.toggle("on", j === q.o[i][1]) }) }); return ok }
// Photo: one tap answers. A miss puts the photo beside one of the species that was picked.
const LIC = {"CC0":"publicdomain/zero/1.0/", "CC BY":"licenses/by/4.0/", "CC BY-SA":"licenses/by-sa/4.0/"};
const credit = p => `<a href="https://www.inaturalist.org/photos/${p[0]}" target="_blank" rel="noopener">${esc(p[2])}</a>, <a href="https://creativecommons.org/${LIC[p[3]]}" target="_blank" rel="noopener">${p[3]}</a>`;
function photoOpen(s, b, nb) { const q = s.q, p = s.ph = nextPhoto(q); G.ph = G.ph || {}; G.ph[q.q] = (G.ph[q.q] || 0) + 1; save();
  P.sel = null; P.checked = false; nb.hidden = true;
  b.innerHTML = `<div class="phw"><img src="${psrc(p)}" alt="Photo to identify" width="840" height="672"></div><p class="cred">Photo: ${esc(p[2])}, ${p[3]}, cropped</p><h2 class="pq">Which one is this?</h2><div class="opts two">${mix(q.o).map(i => `<button class="opt" data-i="${i}">${q.o[i]}</button>`).join("")}</div>`;
  b.querySelector("img").onerror = e => { e.target.parentNode.innerHTML = `<p class="phoff">This photo needs the internet.</p>` };
  const n = P.steps[P.i+1]; if (n && n.q && n.q.k === "photo") new Image().src = psrc(nextPhoto(n.q)) }
function photoShow(s, right) { const q = s.q, p = s.ph, w = q.L.ph[P.sel].p[0];
  document.querySelector(".cred").innerHTML = right ? `Photo: ${credit(p)}, cropped` : `Photos: ${credit(p)}; ${credit(w)}, cropped`;
  if (!right) document.querySelector(".phw").outerHTML = `<div class="duo">${[[p, q.a], [w, P.sel]].map(([x, i]) => `<figure><img src="${psrc(x)}" alt="${esc(q.o[i])}"><figcaption>${q.o[i]}</figcaption></figure>`).join("")}</div>` }
// Say: explain it in your own words, then tick what you covered. Not scored.
function sayOpen(s, b, nb) { P.checked = false; b.innerHTML = `<div class="shead"><i class="ico">${lu("message-circle",26,2.2)}</i><b>Say it yourself</b></div><h2 class="pq">${terms(s.q.q)}</h2><textarea id="say" rows="4" aria-label="Your answer" placeholder="Type it, or just say it out loud"></textarea><div id="mpw" hidden><p class="why">Tick what you covered:</p>${s.q.o.map(x => `<button class="mp" aria-pressed="false"><i>${lu("check",16,3)}</i><span>${x}</span></button>`).join("")}</div>`; nb.textContent = "Compare" }
const optAt = (i, a = "i") => document.querySelector(`.opt[data-${a}="${i}"]`);
const tag = v => v.tag ? `<p class="vtag">${v.tag}</p>` : "";
const pct = x => (x>0?"+":"")+Math.round(x)+"%", usd = x => { const k = Math.abs(x)/1000; return "$"+(k<10&&k%1?k.toFixed(1):Math.round(k))+"k" };
function labView() { const ltv = +$("lab-l").value/100, mv = +$("lab-m").value/100, rt = +$("lab-r").value/100, V = 100000;
  const loan = V*ltv, eq = V-loan, intr = loan*rt, pl = V*mv - intr, r = pl/eq*100, lev = V/eq, wipe = (1-ltv)*100;
  const bar = (lab, x) => `<div class="lrow"><span>${lab}</span><div class="ltrack"><i class="${x<0?"neg":"pos"}" style="${x<0?"right:50%":"left:50%"};width:${Math.min(50,Math.abs(x)/2)}%"></i></div><b class="${x<0?"neg":"pos"}">${pct(Math.max(-100,x))}</b></div>`;
  $("lab-l-v").textContent = Math.round(ltv*100)+"%"; $("lab-m-v").textContent = pct(mv*100); $("lab-r-v").textContent = Math.round(rt*100)+"%";
  $("labv").innerHTML = `<div class="lstats"><div><small>Yours</small><b>${usd(eq)}</b></div><div><small>Loan</small><b>${usd(loan)}</b></div><div><small>Leverage</small><b>${lev.toFixed(lev<10?1:0)}×</b></div><div><small>Debt/equity</small><b>${(loan/eq).toFixed(1)}</b></div></div>
    ${bar("All cash", mv*100)}${bar("Leveraged", r)}
    <p class="vx">${r <= -100 ? "Wiped out. You still owe the loan." : `Interest ${usd(intr)} a year · wiped out at −${Math.round(wipe)}%`}</p>` }
function eqView() { const m = +$("eq-m").value, P0 = 100, down = 20, p = P0*(1+m/100), eq = p-(P0-down), r = (eq-down)/down*100;
  $("eq-m-v").textContent = pct(m);
  $("eqv").innerHTML = `<div class="house"><div class="hbar"><i class="debt" style="flex:${P0-down}">Owe $${P0-down}k</i><i class="mine ${eq<=0?"gone":""}" style="flex:${Math.max(0.001,eq)}">${eq>0?"Yours $"+eq.toFixed(0)+"k":""}</i></div><small>Worth $${p.toFixed(0)}k</small></div>
    <div class="lrow"><span>Price</span><div class="ltrack"><i class="${m<0?"neg":"pos"}" style="${m<0?"right:50%":"left:50%"};width:${Math.min(50,Math.abs(m)/2)}%"></i></div><b class="${m<0?"neg":"pos"}">${pct(m)}</b></div>
    <div class="lrow"><span>Your money</span><div class="ltrack"><i class="${r<0?"neg":"pos"}" style="${r<0?"right:50%":"left:50%"};width:${Math.min(50,Math.abs(r)/2)}%"></i></div><b class="${r<0?"neg":"pos"}">${pct(Math.max(-100,r))}</b></div>
    <p class="vx">${eq<=0?"Your $20k is gone. The house is worth less than the loan.":"Every price move hits your money 5×."}</p>` }
function cmpView() { const r = +$("cm-r").value, y = +$("cm-y").value, P0 = 1000, c = P0*Math.pow(1+r/100, y), si = P0*(1+r/100*y);
  $("cm-r-v").textContent = r+"%"; $("cm-y-v").textContent = y+"y";
  const f = x => "$"+Math.round(x).toLocaleString("en-US"), w = x => Math.max(2, x/c*100);
  $("cmv").innerHTML = `<div class="vbig">${f(c)}</div><p class="vhint">$1,000 after ${y} years at ${r}%</p>
    <div class="cbars"><div><span>Interest on interest</span><i style="width:${w(c)}%"></i><b>${f(c)}</b></div><div><span>Interest only on the $1,000</span><i class="flat" style="width:${w(si)}%"></i><b>${f(si)}</b></div></div>
    <p class="vx">Doubles about every ${(72/r).toFixed(r>=8?0:1)} years</p>` }
function sl(id, lab, min, max, step, val) { return `<label class="sl"><span>${lab}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><b id="${id}-v"></b></label>` }
function drawV(s, b, nb) { const v = s.v, last = P.steps[P.i+1]?.k !== "v";
  const more = last ? `<div class="extras" style="justify-content:center">${srcBox(P.L)}</div>` : "";
  if (v.k === "big") b.innerHTML = `<div class="vs">${tag(v)}${v.icon?`<div class="vic">${lu(v.icon,56,2)}</div>`:""}<div class="vbig">${v.big}</div>${v.x?`<p class="vx">${v.x}</p>`:""}${more}</div>`;
  else if (v.k === "guess") { b.innerHTML = `<div class="vs">${tag(v)}<div class="vq">${v.q}</div>${v.h?`<p class="vhint">${v.h}</p>`:""}<div class="opts ${v.o.some(o => o.length > 12) ? "vcol" : "vrow"}">${mix(v.o).map(i => `<button class="opt" data-g="${i}">${v.o[i]}</button>`).join("")}</div><p class="vx vans" hidden>${v.x}</p>${more}</div>`; nb.disabled = true; P.checked = false }
  else if (v.k === "lab") { b.innerHTML = `<div class="vs">${tag(v)}<p class="vx">${v.x||"A $100k asset. Move the sliders."}</p><div id="labv" class="labv"></div><div class="sls">${sl("lab-l","Borrowed",0,95,5,80)}${sl("lab-m","Price move",-50,50,5,-10)}${sl("lab-r","Interest",0,12,1,7)}</div>${more}</div>`;
    labView(); b.querySelectorAll("input[type=range]").forEach(x => x.addEventListener("input", labView)) }
  else if (v.k === "eq") { b.innerHTML = `<div class="vs">${tag(v)}${v.x?`<p class="vx">${v.x}</p>`:""}<div id="eqv" class="labv"></div><div class="sls">${sl("eq-m","Price move",-30,30,5,10)}</div>${more}</div>`;
    eqView(); $("eq-m").addEventListener("input", eqView) }
  else if (v.k === "cmp") { b.innerHTML = `<div class="vs">${tag(v)}${v.x?`<p class="vx">${v.x}</p>`:""}<div id="cmv" class="labv"></div><div class="sls">${sl("cm-r","Rate",1,15,1,8)}${sl("cm-y","Years",1,40,1,36)}</div>${more}</div>`;
    cmpView(); b.querySelectorAll("input[type=range]").forEach(x => x.addEventListener("input", cmpView)) }
  else if (v.k === "terms") b.innerHTML = `<div class="vs">${tag(v)}${v.big?`<div class="vq">${v.big}</div>`:""}<div class="terms">${v.x.map(([t,d,e]) => `<div class="term"><b>${t}</b><span>${d}</span>${e?`<em>${e}</em>`:""}</div>`).join("")}</div>${more}</div>`;
  else if (v.k === "sides") { b.innerHTML = `<div class="vs">${tag(v)}<div class="sides">${[v.a,v.b].map(([ic,who,x]) => `<button class="flip"><span class="fr">${lu(ic,44,2)}<b>${who}</b><small>tap</small></span><span class="bk"><b>${who}</b>${[].concat(x).map(y => `<i>${y}</i>`).join("")}</span></button>`).join("")}</div>${more}</div>`; nb.disabled = true }
  else if (v.k === "steps") { P.rev = 1; b.innerHTML = `<div class="vs">${tag(v)}<div class="beats">${v.x.map(([ic,big,x],i) => `<div class="beat" ${i?"hidden":""}><i>${lu(ic,28,2.2)}</i><div><b>${big}</b><span>${x}</span></div></div>`).join("")}</div>${more}</div>`; nb.textContent = v.x.length > 1 ? "Next" : "Continue"; return }
  nb.textContent = "Continue" }
function drawOrder() { const q = P.steps[P.i].q; $("ans").innerHTML = P.pick.map((x,j) => `<button class="chip" data-p="${j}"><b>${j+1}</b>${q.o[x]}</button>`).join("") || '<span class="note">1, 2, 3…</span>'; $("bank").innerHTML = P.bank.filter(x => !P.pick.includes(x)).map(x => `<button class="opt" data-b="${x}">${q.o[x]}</button>`).join(""); $("next").disabled = P.pick.length !== q.o.length }
$("lbody").addEventListener("click", e => {
  if (P && P.steps[P.i].k === "nw") { START.tap(e); return }
  if (P && P.steps[P.i].k === "st") { ideaTap(e); return }
  if (P && P.steps[P.i].q?.k === "sort") { sortTap(e); return }
  if (P && P.steps[P.i].q?.k === "say") { const l = e.target.closest(".mp"); if (l) l.setAttribute("aria-pressed", l.classList.toggle("on")); return }
  if (P && P.steps[P.i].k === "v") { const v = P.steps[P.i].v;
    const g = e.target.closest("[data-g]"); if (g && !P.checked) { P.checked = true; const os = document.querySelectorAll("[data-g]"); os.forEach(x => x.disabled = true); setTimeout(() => RW.disarm($("lbody")), 0); if (+g.dataset.g === v.a) { RW.vib(); RW.bounce(g) }
      optAt(v.a, "g").classList.add("ok"); if (+g.dataset.g !== v.a) g.classList.add("no"); document.querySelector(".vans").hidden = false; $("next").disabled = false }
    const f = e.target.closest(".flip"); if (f) { f.classList.toggle("on"); f.dataset.seen = 1; if (document.querySelectorAll(".flip[data-seen]").length === 2) $("next").disabled = false }
    return }
  if (P && !P.checked && P.steps[P.i].q?.k === "order") { const c = e.target.closest("[data-b],[data-p]"); if (!c) return; if (c.dataset.b != null) P.pick.push(+c.dataset.b); else P.pick.splice(+c.dataset.p,1); drawOrder(); return }
  const o = e.target.closest(".opt"); if (!o || !P || P.checked) return;
  document.querySelectorAll(".opt").forEach(x => x.classList.remove("sel")); o.classList.add("sel"); P.sel = +o.dataset.i; $("next").disabled = false;
  if (P.steps[P.i].q?.tag) START.say(o.textContent);
  if (P.steps[P.i].q?.k === "photo") { $("next").hidden = false; $("next").click() } });
$("lbody").addEventListener("click", armCheck);
$("next").addEventListener("click", () => {
  const s = P.steps[P.i], f = $("lfoot"); $("nbz").hidden = true;
  if (s.k === "rt" || s.k === "cd") { if (P.i === P.steps.length-1) close(); else { P.i++; draw() } return }
  if (s.k === "v" && s.v.k === "steps" && P.rev < s.v.x.length) { document.querySelectorAll(".beat")[P.rev++].hidden = false; if (P.rev === s.v.x.length) $("next").textContent = "Continue"; return }
  if (s.k === "s") { const n = P.L.sc.N[s.n];
    if (n.end) { P.i++; draw(); return }
    if (!P.checked) { const ch = n.c[P.sel]; P.checked = true; document.querySelectorAll(".opt").forEach(x => x.disabled = true);
      const cls = ch.ok > 0 ? "ok" : ch.ok < 0 ? "no" : "meh"; if (ch.ok < 0) P.miss++;
      optAt(P.sel).classList.add(cls); if (ch.ok > 0) good(optAt(P.sel), 1); else if (ch.ok < 0) missed();
      f.classList.add(cls); $("fb").innerHTML = `${ch.ok>0?"Good call.":ch.ok<0?"That went badly.":"Okay, but not the best move."}<span>${ch.w}</span>`;
      $("next").textContent = "Continue"; P.steps.splice(P.i+1, 0, {k:"s", n:ch.to}); return }
    P.i++; draw(); return }
  if (s.k === "nw") { START.next(); return }
  if (s.k === "st") { ideaNext(); return }
  if (s.k === "q" && s.q.k === "say" && !P.checked) { P.checked = true; $("say").readOnly = true; $("mpw").hidden = false; showEnd($("mpw")); $("next").textContent = "Continue"; return }
  if (s.k === "q" && !P.checked) { P.checked = true;
    let right;
    if (s.q.k === "sort") right = sortCheck(s.q);
    else if (s.q.k === "order") { right = P.pick.every((x,i) => x === i); document.querySelectorAll(".chip").forEach((c,i) => c.classList.add(P.pick[i] === i ? "ok" : "no")) }
    else { right = P.sel === s.q.a; const os = document.querySelectorAll(".opt"); os.forEach(x => x.disabled = true); optAt(s.q.a).classList.add("ok"); if (!right) optAt(P.sel).classList.add("no"); if (s.ph) photoShow(s, right); START.shown(s.q) }
    f.classList.add(right ? "ok" : "no"); setTimeout(() => RW.disarm($("lbody")), 0);
    if (right) good(s.q.k === "sort" ? document.querySelector(".srt") : s.q.k === "order" ? $("ans") : optAt(s.q.a), !s.again); else missed();
    $("fb").innerHTML = (right ? "Nice." : s.q.k === "sort" ? "Not quite. The orange ones are fixed for you." : s.q.k === "order" ? "Right order: " + s.q.o.join(" → ") : s.ph ? "It’s " + s.q.L.ph[s.q.a].a + "." : "Answer: " + s.q.o[s.q.a]) + `<span>${!right && s.q.f && s.q.f[P.sel] ? s.q.f[P.sel] + " " : ""}${s.ph ? s.ph[1] : s.q.w}</span>`;
    if (!s.again) { if (P.review) { G.qd = {d: today(), n: reviewedToday() + 1}; P.n++ } if (P.photos) P.n++; if (!right || P.review) noteAnswer(P.c, s.q, right) }
    if (!right) { P.miss++; P.steps.splice(P.steps.length-1, 0, {...s, again: 1}) }
    $("next").textContent = "Continue"; return }
  if (s.k === "w" && P.review) { G.xp += P.gain; G.log[today()] = todayCount() + 1; ((G.ld = G.ld || {})[today()] = G.ld[today()] || []).push({r: P.n}); save(); close(); return }
  if (s.k === "w" && P.photos) { G.pd = today(); G.xp += P.gain; G.log[today()] = todayCount() + 1; ((G.ld = G.ld || {})[today()] = G.ld[today()] || []).push({r: P.n, p: P.c.id});
    const card = cardStep(P.steps.filter(x => x.q && !x.again).map(x => x.q.o[x.q.a])); save(); if (!card) { close(); return } RW.wake(); P.steps.push(card); P.i++; draw(); return }
  if (s.k === "w") { const st = cs(P.c.id), id = lid(P.u,P.l), fresh = !st.done.includes(id); RW.wake();
    if (!st.done.includes(id)) st.done.push(id);
    G.xp += P.gain; if (!didToday(P.c, id)) { G.log[today()] = todayCount() + 1; (st.hist = st.hist || []).push(today()); ((G.ld = G.ld || {})[today()] = G.ld[today()] || []).push({c: P.c.id, l: id}) }
    const more = fresh ? [routeStep(), P.L.ph && cardStep(P.L.ph.map(x => x.n), 1), ...unitCards(P.c, P.u)].filter(Boolean) : []; save(); if (!more.length) { close(); return } P.steps.push(...more); P.i++; draw(); return }
  P.i++; draw();
});
$("close").addEventListener("click", close);
$("units").addEventListener("click", e => { const n = e.target.closest(".node"); if (!n || n.disabled) return;
  const u = +n.dataset.u, l = +n.dataset.l; if (cs(G.cur).done.includes(lid(u,l))) doneSheet(u,l); else open(u,l) });
// Dragging a unit by its six dots. The unit stays in the page and the others move around it, since phones drop the touch if it is taken out.
let dragOn = false;
function setOrder(c, o, say) { const st = cs(c.id); hideUndo(); undo = {st, was: {ord: st.ord}}; if (o.some((x,i) => x !== i)) st.ord = o; else delete st.ord; save(); render();
  $("undot").textContent = say; $("undob").hidden = false; undoT = setTimeout(hideUndo, 10000) }
$("units").addEventListener("pointerdown", e => { const g = e.target.closest(".grip"); if (!g || e.button || dragOn) return; e.preventDefault(); dragOn = true;
  const c = course(), box = $("units"), el = g.closest(".ublk"), hd = el.querySelector(".unit"), r = hd.getBoundingClientRect(), y0 = e.clientY, dy = y0 - r.top; let y = y0, card = null, on = true;
  const blocks = () => [...box.querySelectorAll(".ublk")], mid = b => { const q = b.querySelector(".unit").getBoundingClientRect(); return q.top + q.height/2 };
  // fold every unit to its name, keeping this one under the finger
  const start = () => { card = hd.cloneNode(true); card.classList.add("lift"); card.setAttribute("aria-hidden", "true"); card.style.cssText = `left:${r.left}px;width:${r.width}px`;
    document.body.classList.add("sorting"); el.classList.add("hole"); box.style.paddingBottom = "100vh";
    const d = hd.getBoundingClientRect().top - r.top; if (scrollY + d < 0) box.style.paddingTop = -(scrollY + d) + "px"; window.scrollTo(0, Math.max(0, scrollY + d)); box.append(card); RW.vib(); tick() };
  const move = () => { card.style.top = y - dy + "px"; const m = y - dy + card.offsetHeight/2; let n, ch = 0;
    while ((n = el.previousElementSibling) && n.matches(".ublk") && m < mid(n)) { el.after(n); ch = 1 }
    while ((n = el.nextElementSibling) && n.matches(".ublk") && m > mid(n)) { el.before(n); ch = 1 }
    if (ch) { blocks().forEach((b,i) => b.querySelector(".un").textContent = i + 1); card.querySelector(".un").textContent = el.querySelector(".un").textContent } };
  const tick = () => { if (!on) return; const B = blocks(), top = document.querySelector("header").getBoundingClientRect().bottom, end = innerHeight - 80;
    if (y > end - 60 && B.at(-1).getBoundingClientRect().bottom > end - 8) window.scrollBy(0, 7); else if (y < top + 70 && B[0].getBoundingClientRect().top < top + 8) window.scrollBy(0, -7);
    move(); requestAnimationFrame(tick) };
  const hold = setTimeout(() => { if (!card) start() }, 160);
  const mv = v => { if (v.pointerId !== e.pointerId) return; y = v.clientY; if (!card && Math.abs(y - y0) > 4) start() };
  const stop = v => { if (v.pointerId !== e.pointerId) return; clearTimeout(hold); on = dragOn = false; removeEventListener("pointermove", mv); removeEventListener("pointerup", stop); removeEventListener("pointercancel", stop); if (!card) return;
    move(); const at = Math.max(90, Math.min(r.top, card.getBoundingClientRect().top)), o = blocks().map(b => +b.dataset.unit), u = +el.dataset.unit, was = unitOrder(c);
    document.body.classList.remove("sorting"); box.style.padding = "";
    if (v.type === "pointerup" && o.join() !== was.join()) setOrder(c, o, `${c.modules[u].t} is now unit ${o.indexOf(u) + 1}`); else render();
    window.scrollTo(0, scrollY + box.querySelector(`[data-unit="${u}"]`).getBoundingClientRect().top - at) };
  addEventListener("pointermove", mv); addEventListener("pointerup", stop); addEventListener("pointercancel", stop) });
document.addEventListener("touchmove", e => { if (dragOn) e.preventDefault() }, {passive:false});
$("units").addEventListener("keydown", e => { const g = e.target.closest(".grip"), d = {ArrowUp:-1, ArrowDown:1}[e.key]; if (!g || !d) return; e.preventDefault();
  const c = course(), o = unitOrder(c), u = +g.closest(".ublk").dataset.unit, i = o.indexOf(u), j = i + d; if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]];
  setOrder(c, o, `${c.modules[u].t} is now unit ${j + 1}`); $("units").querySelector(`[data-unit="${u}"] .grip`).focus() });
$("units").addEventListener("click", e => { if (e.target.closest("[data-ordreset]")) setOrder(course(), course().modules.map((m,i) => i), "Back to the suggested order") });
// Tapping a finished lesson: do just that one again, or go back to it. Going back to the first lesson restarts the course.
// Going back only unticks lessons. Streak, XP, the day log and missed questions stay.
let DS = null, undo = null, undoT = 0;
const doneFrom = (c,u,l) => { const d = cs(c.id).done, A = flat(c); return A.slice(A.findIndex(x => x.u === u && x.l === l)).filter(x => d.includes(lid(x.u,x.l))) };
function doneSheet(u,l) { const c = course(), D = doneFrom(c,u,l), first = flat(c)[0].u === u && !l, z = D.at(-1); DS = {c, u, l, first};
  const A = flat(c), run = A.indexOf(A.find(x => x.u === z.u && x.l === z.l)) - A.findIndex(x => x.u === u && x.l === l) + 1 === D.length;
  $("dst").innerHTML = `<small>${num(c,u,l)}</small>${c.modules[u].L[l].t}`;
  $("dsback").querySelector("b").textContent = first ? "Restart the course" : "Go back to here";
  $("dsback").querySelector("small").textContent = (D.length === 1 ? num(c,u,l) + " becomes unfinished." : run ? `${num(c,u,l)} to ${num(c,z.u,z.l)} become unfinished.` : D.length + " lessons become unfinished.") + " Your streak and XP stay.";
  $("doned").showModal() }
function goBack() { const {c, u, l, first} = DS, st = cs(c.id), ids = doneFrom(c,u,l).map(x => lid(x.u,x.l));
  undo = {st, was: {done: st.done}}; st.done = st.done.filter(id => !ids.includes(id)); save(); tab("path");
  $("undot").textContent = first ? short(c) + " restarted" : "Back to " + num(c,u,l); $("undob").hidden = false; clearTimeout(undoT); undoT = setTimeout(hideUndo, 10000) }
function hideUndo() { clearTimeout(undoT); undo = null; $("undob").hidden = true }
$("dsagain").addEventListener("click", () => { $("doned").close(); open(DS.u, DS.l) });
$("dsback").addEventListener("click", () => { $("doned").close(); goBack() });
$("doned").addEventListener("click", e => { if (e.target === $("doned")) $("doned").close() });
$("undo").addEventListener("click", () => { if (!undo) return; Object.assign(undo.st, undo.was); save(); hideUndo(); render() });
$("vq").addEventListener("click", e => { const t = e.target.closest(".tick"); if (!t) return; const st = cs(G.cur), id = t.dataset.v;
  st.vids = st.vids.includes(id) ? st.vids.filter(x => x !== id) : [...st.vids, id]; save(); render() });
$("home").addEventListener("click", e => {
  const c = e.target.closest("[data-c]"); if (c) enter(ALL.find(x => x.id === c.dataset.c), () => { G.cur = c.dataset.c; save(); tab("path") }) });

// ---------- news feed (articles in feed.js) ----------
// Subjects with news: every course, plus Tech, which has no course.
const subj = id => id === "tech" ? "Tech" : (c => c && short(c))(ALL.find(c => c.id === id));
const FEED = (window.FEED || []).filter(s => subj(s.c)).sort((a,b) => a.d < b.d ? 1 : a.d > b.d ? -1 : 0);
const myFeed = () => FEED.filter(s => s.c === "tech" || COURSES.some(c => c.id === s.c)); // no news for courses that aren't added
const seen = id => !!(G.news && G.news[id]);
let newsC = "";
const fdate = d => { const x = new Date(d+"T12:00"), o = {month:"short", day:"numeric"}; if (x.getFullYear() !== new Date().getFullYear()) o.year = "numeric"; return x.toLocaleDateString("en-US", o) };
// One article: the publisher's own headline, name, date and picture. Tapping it opens the article.
function frow(s, i) {
  const inner = `${s.img ? `<img src="${esc(s.img)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ""}<span class="fsrc">${esc(s.by)} · ${s.when || fdate(s.d)} · ${esc(subj(s.c))}${s.full ? " · Opens here" : ""}</span><b class="ft">${esc(s.t)}</b>`;
  return `<article class="fi ${i === 0 && s.img ? "lead" : ""} ${seen(s.id) ? "seen" : ""}" data-s="${s.id}">
    ${s.full ? `<button class="fa" data-read="${s.full}">${inner}</button>` : `<a class="fa" href="${esc(s.url)}" target="_blank" rel="noopener">${inner}</a>`}
    <div class="fm">${s.why ? `<details class="fw"><summary>Why it matters</summary><p>${esc(s.what)}</p><p>${esc(s.why)}</p></details>` : ""}<button data-ask="${s.id}" aria-label="Ask Claude about this article">${lu("message-circle",20,2)}</button></div></article>` }
const feedList = list => `<div class="feed">${list.map(frow).join("")}</div>`;
// Tech is a daily pair, grouped by the day it was picked for.
const newsDays = list => [...new Set(list.map(s => s.day))].sort().reverse().map(d => `<h2 class="fday">${new Date(d+"T12:00").toLocaleDateString("en-US", {weekday:"long", month:"short", day:"numeric"})}</h2>${feedList(list.filter(s => s.day === d))}`).join("");
function renderNews() {
  const mine = FEED.filter(s => s.c === G.cur), cats = [...COURSES.map(c => c.id), "tech"].filter(id => FEED.some(s => s.c === id)), shown = myFeed().filter(s => !newsC || s.c === newsC);
  $("s-cnews").hidden = !mine.length; $("cdot").hidden = mine.every(s => seen(s.id)); $("cnews").innerHTML = feedList(mine);
  $("ndot").hidden = myFeed().every(s => seen(s.id));
  $("news").innerHTML = `<div class="fchips">${[["","All"], ...cats.map(id => [id, subj(id)])].map(([id,t]) => `<button data-nc="${id}" aria-pressed="${newsC===id}">${esc(t)}</button>`).join("")}</div>${newsC === "tech" ? newsDays(shown) : feedList(shown)}`;
}
let R = null, want = ""; // article open in the reader, and the one being loaded
window.ART = window.ART || {};
function openReader(id) {
  want = id;
  if (!ART[id]) { const j = document.createElement("script"); j.src = `articles/${id}.js`; j.onload = () => { if (want === id && ART[id]) openReader(id) };
    j.onerror = () => { j.remove(); const s = FEED.find(x => x.full === id); if (s) window.open(s.url, "_blank", "noopener") }; document.head.append(j); return }
  R = ART[id];
  $("rbody").innerHTML = `<h2>${R.t}</h2><p class="rby">${R.by}<br>${R.note}</p>${R.x.map(([h,b,o]) => `<details ${o?"open":""}><summary>${h}</summary>${b}</details>`).join("")}`;
  $("rlink").href = R.url; $("reader").classList.add("open"); $("rbody").scrollTop = 0; readBar(); $("rbody").focus({preventScroll:true});
}
const readBar = () => { const b = $("rbody"), h = b.scrollHeight - b.clientHeight; $("rbar").style.width = (h > 0 ? Math.min(100, b.scrollTop / h * 100) : 0) + "%" };
function closeReader() { $("reader").classList.remove("open"); R = null; want = ""; const b = document.querySelector("section:not([hidden]) [data-read]"); if (b) b.focus({preventScroll:true}) }
$("rbody").addEventListener("scroll", readBar, {passive:true});
$("rclose").addEventListener("click", closeReader);
for (const v of ["news","cnews"]) {
  $(v).addEventListener("click", e => {
    const n = e.target.closest("[data-nc]"); if (n) { newsC = n.dataset.nc; renderNews(); return }
    const a = e.target.closest(".fa"); if (!a) return;
    const row = a.closest("[data-s]"); G.news = G.news || {}; G.news[row.dataset.s] = 1; save(); row.classList.add("seen");
    $("ndot").hidden = myFeed().every(s => seen(s.id)); $("cdot").hidden = FEED.every(s => s.c !== G.cur || seen(s.id));
    if (a.dataset.read) openReader(a.dataset.read) });
  // A picture that can't load is taken out, so the row reads as plain text.
  $(v).addEventListener("error", e => { if (e.target.tagName === "IMG") { e.target.closest(".fi").classList.remove("lead"); e.target.remove() } }, true);
}

// ---------- course game (its own page, listed as game in the course file) ----------
$("gamego").addEventListener("click", () => { const g = course().game, f = document.createElement("iframe"); f.src = g.u; f.title = g.t; $("gname").textContent = g.t; $("gamev").append(f); $("gamev").classList.add("open"); document.body.style.overflow = "hidden"; $("gclose").focus({preventScroll:true}) });
$("gclose").addEventListener("click", () => { $("gamev").classList.remove("open"); $("gamev").querySelector("iframe").remove(); document.body.style.overflow = ""; $("gamego").focus({preventScroll:true}) });

// ---------- tabs ----------
let tabNow = "daily";
const tab = w => { if (w !== tabNow) hideUndo(); if (w !== tabNow || !COURSES.length) LQ = ""; justAdded = 0; addBar(); tabNow = w; const inC = ["path","vids","cnews","real","words"].includes(w);
  for (const k of ["daily","home","news","fb"]) $("t-"+k).setAttribute("aria-selected", k === w || (k === "home" && (inC || w === "add" || w === "list")));
  for (const k of ["daily","home","news","cnews","path","vids","real","words","fb","set","streak","xpv","add","list"]) $("v-"+k).hidden = w !== k;
  $("s-path").setAttribute("aria-pressed", w === "path"); $("s-vids").setAttribute("aria-pressed", w === "vids"); $("s-real").setAttribute("aria-pressed", w === "real"); $("s-words").setAttribute("aria-pressed", w === "words"); WORDS.shut(); $("s-cnews").setAttribute("aria-pressed", w === "cnews");
  if (w === "fb") drawFb(); render(); window.scrollTo(0,0);
  // deep into a course, start at the next lesson instead of the top
  if (w === "path") { const n = document.querySelector(".node.now"), r = n && n.getBoundingClientRect(); if (r && r.bottom > innerHeight - 90) window.scrollTo(0, r.top - innerHeight * .4) } headBar() };
// over a course photo the header is see-through until you scroll past the photo
function headBar() { document.querySelector("header").classList.toggle("over", document.body.classList.contains("inc") && scrollY < 130) }
window.addEventListener("scroll", headBar, {passive:true});
for (const k of ["daily","home","news","fb"]) $("t-"+k).addEventListener("click", () => tab(k));
$("s-path").addEventListener("click", () => tab("path"));
$("s-vids").addEventListener("click", () => tab("vids"));
$("s-real").addEventListener("click", () => tab("real"));
$("s-words").addEventListener("click", () => tab("words"));
$("s-cnews").addEventListener("click", () => tab("cnews"));
$("gear").addEventListener("click", () => sheet("set"));
let lastTab = "daily";
const sheet = w => { if (!["set","streak","xpv"].includes(tabNow)) lastTab = tabNow; tab(w) };
$("b-streak").addEventListener("click", () => { selDay = today(); calM = selDay.slice(0,7); sheet("streak") });
$("streakv").addEventListener("click", e => { if (e.target.closest("[data-cards]")) { tab("xpv"); return } const again = q => { renderStreak(); const b = $("streakv").querySelector(q); if (b) b.focus({preventScroll:true}) };
  const d = e.target.closest("[data-day]"); if (d) { selDay = d.dataset.day; again(`[data-day="${selDay}"]`); return }
  const m = e.target.closest("[data-mon]"); if (m) { const x = new Date(calM+"-01T12:00"); x.setMonth(x.getMonth() + +m.dataset.mon); calM = ymd(x).slice(0,7); again(`[data-mon="${m.dataset.mon}"]`); return }
  const l = e.target.closest("[data-d]"); if (l) { G.cur = l.dataset.d; save(); open(+l.dataset.u, +l.dataset.l) } });
$("b-xp").addEventListener("click", () => sheet("xpv"));
document.addEventListener("click", e => { if (e.target.closest("[data-back]")) tab(tabNow === "add" ? addFrom : ["path","vids","cnews","real","words","list"].includes(tabNow) ? "home" : lastTab) });
$("set").addEventListener("click", e => {
  G.cad = G.cad || {};
  if (e.target.closest("[data-snd]")) { G.snd = G.snd === 0 ? 1 : 0; save(); renderSet(); if (G.snd) RW.chime(1); return }
  const n = e.target.closest("[data-cn]"); if (n) { const k = {...cad(n.dataset.cn)}; k.n = Math.min(10, Math.max(1, k.n + +n.dataset.dn)); if (k.per === "off") k.per = "day"; G.cad[n.dataset.cn] = k; save(); render(); return }
  const p = e.target.closest("[data-cp]"); if (p) { G.cad[p.dataset.cp] = {...cad(p.dataset.cp), per: p.dataset.p}; save(); render() } });
$("daily").addEventListener("click", e => {
  if (e.target.closest("[data-review]")) { openReview(); return }
  if (e.target.closest("[data-photos]")) { openPhotos(); return }
  const d = e.target.closest("[data-d]"); if (d) { const c = ALL.find(x => x.id === d.dataset.d); enter(c, () => { G.cur = c.id; save(); if (tabNow === "add") tab("path"); const n = nextLesson(c); if (n) open(...(cs(c.id).done.length ? [+d.dataset.u, +d.dataset.l] : n)) }) } });

// ---------- feedback, saved offline and sent by email ----------
const stamp = () => { const d = new Date(); return today()+" "+String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0") };
const addFb = (text, where) => { text = text.trim(); if (!text) return false; const n = {t:text, w:where, d:stamp(), sent:false}; G.fb.push(n); save();
  // a note written while looking at the app as new is worth keeping, so it is the one thing that also goes into the real record
  if (TRY) try { const r = JSON.parse(localStorage.getItem(K)); if (r) { (r.fb = r.fb || []).push({...n, w: n.w + " (as new)"}); localStorage.setItem(K, JSON.stringify(r)) } } catch(e) {}
  drawFb(); return true };
const pending = () => G.fb.filter(f => !f.sent);
const body = () => pending().map(f => "- ["+f.w+", "+f.d+"] "+f.t).join("\n");
function drawFb() { const n = pending().length; $("fbn").textContent = n || "";
  $("fblist").innerHTML = G.fb.length ? G.fb.slice().reverse().map(f => `<div class="fbi ${f.sent?"sent":""}"><small>${esc(f.w)} · ${f.d}${f.sent?" · sent":""}</small>${esc(f.t)}</div>`).join("") : "";
  $("fbsend").hidden = !G.fb.length; $("fbmail").value = G.mail || "";
  $("fbgo").href = "mailto:"+encodeURIComponent(G.mail||"")+"?subject="+encodeURIComponent("Course feedback")+"&body="+encodeURIComponent("Course feedback:\n"+body());
  $("fbgo").textContent = n ? "Send "+n+" note"+(n>1?"s":"")+" by email" : "No new notes to send" }
$("fbadd").addEventListener("click", () => { if (addFb($("fbtxt").value, course().title + ", general")) $("fbtxt").value = "" });
$("fbmail").addEventListener("input", () => { G.mail = $("fbmail").value; save(); drawFb() });
$("fbgo").addEventListener("click", e => { if (!pending().length) { e.preventDefault(); return } if (!(G.mail||"").includes("@")) { e.preventDefault(); $("fbmail").focus(); return } setTimeout(() => { G.fb.forEach(f => f.sent = true); save(); drawFb() }, 800) });
$("fbcopy").addEventListener("click", async () => { try { await navigator.clipboard.writeText("Course feedback:\n"+body()); $("fbcopy").textContent = "Copied. Paste it into Claude." } catch(e) { $("fbcopy").textContent = "Couldn't copy on this device" } });
$("fbclear").addEventListener("click", () => { G.fb = pending(); save(); drawFb() });
$("lfb").addEventListener("click", () => { $("lfbbox").hidden = !$("lfbbox").hidden; if (!$("lfbbox").hidden) $("lfbtxt").focus() });
$("lfbsave").addEventListener("click", () => { if (P && addFb($("lfbtxt").value, P.c.title+", module "+(P.u+1)+": "+P.L.t)) { $("lfbtxt").value = ""; $("lfbbox").hidden = true; $("lfb").setAttribute("aria-label","Note saved. Leave another") } });

window.SURV = {open:(u,l) => open(u,l), get P() { return P }, FEED, get R() { return R }, get G() { return G }, tab};
document.addEventListener("keydown", e => { if (e.key === "Escape" && R) { closeReader(); return } if (e.key === "Escape" && P && e.target.tagName !== "TEXTAREA") close() });
drawFb(); tab(COURSES.length ? "daily" : "home"); save();
if ("serviceWorker" in navigator && location.protocol === "https:" && !location.hostname.endsWith("claude.ai") && !location.hostname.endsWith("claudeusercontent.com")) {
  // When a new version installs, reload once so it shows right away. Progress is in localStorage, so nothing is lost.
  const hadSW = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadSW && !reloaded && !P && !R && !document.querySelector("dialog[open]")) { reloaded = true; location.reload() } });
  navigator.serviceWorker.register("sw.js", {updateViaCache: "none"}).then(reg => {
    // iPhone keeps the app open in the background, so check for a new version each time it comes back.
    const check = async () => { reg.update().catch(() => {});
      try { const r = await fetch("version.json", {cache: "no-store"}); const v = (await r.json()).v;
        const busy = P || R || document.querySelector("dialog[open]") || [...document.querySelectorAll("textarea")].some(t => t.value.trim());
        const n = +(sessionStorage.getItem("reloads") || 0), last = +(sessionStorage.getItem("reloadAt") || 0), recent = Date.now() - last < 60000;
        if (v && v !== APP_V && !busy && !reloaded && !(recent && n >= 2)) { reloaded = true; sessionStorage.setItem("reloads", recent ? n + 1 : 1); sessionStorage.setItem("reloadAt", Date.now()); location.reload() } } catch(e) {} };
    check();
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check() });
    window.addEventListener("pageshow", e => { if (e.persisted) check() });
    window.addEventListener("focus", check);
  }).catch(() => {});
}
}
