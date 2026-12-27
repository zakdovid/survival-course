// Course engine: works for any course file in courses/ (see courses/README.md).
// Nothing in here is specific to one subject.
{
const COURSES = window.COURSES || [];
const $ = i => document.getElementById(i);
const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ymd = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today = () => ymd(new Date());

// ---------- saved progress (one record for every course) ----------
const K = "learn-v1";
let G = {xp:0, log:{}, goal:1, cur:null, c:{}, fb:[], mail:""};
try { const r = localStorage.getItem(K); if (r) G = Object.assign(G, JSON.parse(r)); else {
  const old = JSON.parse(localStorage.getItem("survival-v1") || "null"); // progress from the first survival-only version
  if (old) { G.xp = old.xp||0; (old.days||[]).forEach(d => G.log[d] = Math.max(1, G.log[d]||0));
    G.c.survival = {done: old.done||[], vids: old.vids||[]}; G.fb = old.fb||[]; G.mail = old.mail||""; G.cur = "survival"; }
}} catch(e) {}
const save = () => { try { localStorage.setItem(K, JSON.stringify(G)) } catch(e) {} };
if (!COURSES.find(c => c.id === G.cur)) G.cur = COURSES[0] && COURSES[0].id;
const cs = id => G.c[id] || (G.c[id] = {done:[], vids:[]});
const course = () => COURSES.find(c => c.id === G.cur);

// ---------- streaks, weeks, levels ----------
const activeDays = () => Object.keys(G.log).filter(k => G.log[k] > 0).sort();
function dayStreak() { let n = 0; const d = new Date(); const first = activeDays()[0]; if (!first) return 0;
  const ok = x => G.log[ymd(x)] > 0 || (ymd(x) >= first && caughtUp(x));
  if (!ok(d)) d.setDate(d.getDate()-1); while (ok(d) && n < 3650) { n++; d.setDate(d.getDate()-1) } return n }
const monday = d => { const x = new Date(d); x.setHours(12); x.setDate(x.getDate() - (x.getDay()+6)%7); return x };
function weekStreak() { const wk = new Set(activeDays().map(s => ymd(monday(new Date(s+"T12:00")))));
  let n = 0; const d = monday(new Date()); if (!wk.has(ymd(d))) d.setDate(d.getDate()-7);
  while (wk.has(ymd(d))) { n++; d.setDate(d.getDate()-7) } return n }
function bestStreak() { let best = 0, run = 0, prev = null;
  for (const s of activeDays()) { const d = new Date(s+"T12:00");
    run = prev && Math.round((d - prev) / 864e5) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = d } return best }
const PER_LEVEL = 100;
const level = () => Math.floor(G.xp / PER_LEVEL) + 1;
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
const ICON = {check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 3l2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.8z"/></svg>',
 map:'<svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke="#fff" stroke-width="2.2"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" opacity=".45"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4" opacity=".45"/></svg>',
 flame:'<svg viewBox="0 0 24 24"><path fill="#ff8a3d" d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2.4 1.2-3.8 2.3-5 .3 1.8 1 2.8 2 3.2C11 8.6 11.3 5 12 2z"/><path fill="#ffd166" d="M12 12c.6 1.6 2.3 2.2 2.3 4.2a2.3 2.3 0 0 1-4.6 0c0-1.3.8-2 1.4-2.6.1.6.4 1 .9 1.1-.2-1-.2-1.8 0-2.7z"/></svg>',
 ext:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
const DEFAULT_HERO = c => `<svg viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="640" height="220" fill="${c.color||"#1f3d2b"}"/><circle cx="520" cy="60" r="120" fill="#fff" opacity=".08"/><circle cx="90" cy="230" r="150" fill="#fff" opacity=".06"/></svg>`;

// sources: shown as tappable links at the top of a lesson and again at the end
const srcLinks = L => (L.s||[]).map(([n,u]) => `<a class="srcl" href="${u}" target="_blank" rel="noopener">${ICON.ext}<span>${n}</span></a>`).join("");
const srcBox = (L, title) => L.s && L.s.length ? `<div class="srcbox"><h4>${title}</h4>${srcLinks(L)}</div>` : "";

// ---------- course stats ----------
const total = c => (c.counts || c.modules.map(m => m.L.length)).reduce((a,b) => a+b, 0);
const lid = (u,l) => u+"-"+l;
function nextLesson(c) { const d = cs(c.id).done;
  for (let u = 0; u < c.modules.length; u++) for (let l = 0; l < c.modules[u].L.length; l++) if (!d.includes(lid(u,l))) return [u,l];
  return null }

// ---------- home ----------
function renderStreak() {
  const m = monday(new Date()); const names = ["M","T","W","T","F","S","S"];
  const week = names.map((n,i) => { const d = new Date(m); d.setDate(m.getDate()+i); const k = ymd(d), on = G.log[k] > 0, t = k === today();
    return `<div class="wd ${on?"on":""} ${t?"today":""}"><span>${n}</span><i>${on?ICON.flame:""}</i></div>` }).join("");
  $("streakv").innerHTML = `<h2 class="fbh">Your streak</h2>
  <div class="stats"><div class="st"><b>${ICON.flame}${dayStreak()}</b><span>day streak</span></div><div class="st"><b>${weekStreak()}</b><span>week streak</span></div><div class="st"><b>${bestStreak()}</b><span>best run of days</span></div></div>
  <div class="panel"><p class="goal"><b>This week</b></p><div class="week">${week}</div>
  <p class="note">A day counts if you do a lesson, or if every course was already on schedule that day. So a course you set to once a week or once a month won't break your streak on its off days.</p></div>
  <button class="lnk" data-back>‹ Back</button>`;
}
function renderXP() {
  const lv = level(), into = G.xp % PER_LEVEL;
  $("xpv").innerHTML = `<h2 class="fbh">Level ${lv}</h2><div class="panel"><p class="goal"><b>${G.xp} XP</b></p><div class="bar"><i style="width:${into}%"></i></div><p class="note">${PER_LEVEL-into} XP to level ${lv+1}.</p></div>
  <div class="panel"><p class="goal"><b>How XP works</b></p><p class="note">10 XP per lesson plus up to 5 for no mistakes. Replays earn 5. Every ${PER_LEVEL} XP is a new level.</p></div>
  <button class="lnk" data-back>‹ Back</button>`;
}
function renderDaily() {
  const due = COURSES.filter(c => dueLeft(c) > 0), later = COURSES.filter(c => hasLessons(c) && !dueLeft(c));
  const tc = todayCount(), left = due.reduce((a,c) => a + (cad(c.id).per === "day" ? dueLeft(c) : 1), 0), tot = tc + left;
  const card = (c, note) => { const nx = nextLesson(c), L = c.modules[nx[0]].L[nx[1]];
    return `<button class="tl" data-d="${c.id}" data-u="${nx[0]}" data-l="${nx[1]}" style="--cc:${c.color}"><i>${L.sc?ICON.map:ICON.star}</i><small>${esc(c.title)}</small><b>${L.t}</b><em>${note}</em></button>` };
  const why = c => { const k = cad(c.id), d = dueLeft(c); return k.per === "day" ? (d > 1 ? d+" left today" : "Due today") : d+" left this "+k.per };
  $("daily").innerHTML = `
  <div class="panel"><p class="goal"><b>${left ? "Today: "+tc+" done, "+left+" to go" : tc ? "All caught up for today" : "Nothing due today"}</b></p><div class="bar"><i style="width:${tot?tc/tot*100:100}%"></i></div></div>
  <h2 class="fbh">Due now</h2>
  <div class="today">${due.map(c => card(c, why(c))).join("") || '<p class="note">You\'re on schedule in every course. Take a rest day, or do one from below.</p>'}</div>
  ${later.length ? `<details class="later"><summary>Not due yet (${later.length})</summary><div class="today">${later.map(c => card(c, cad(c.id).per === "off" ? "Paused" : "On schedule · "+cadText(cad(c.id)))).join("")}</div></details>` : ""}
  <p class="note" style="margin-top:14px">Change how often each course comes up in Settings (gear icon).</p>`;
}
function renderSet() {
  $("set").innerHTML = `<h2 class="fbh">Settings</h2><div class="panel"><p class="goal"><b>How often each course comes up</b></p>
  <p class="note">Set a number of lessons per day, week or month. Courses show up on Daily until you've done that many.</p>
  ${COURSES.map(c => { const k = cad(c.id), off = k.per === "off";
    return `<div class="cad" style="--cc:${c.color}"><h3><i></i>${c.title}</h3><button class="lnk pz" data-cp="${c.id}" data-p="${off?"day":"off"}">${off?"Resume":"Pause"}</button><span class="sum">${cadText(k)}${hasLessons(c)?"":" · no lessons yet"}</span>
    <div class="ctl ${off?"off":""}"><div class="step"><button data-cn="${c.id}" data-dn="-1" aria-label="Fewer">−</button><b>${k.n}</b><button data-cn="${c.id}" data-dn="1" aria-label="More">+</button></div>
    <div class="seg">${["day","week","month"].map(p => `<button data-cp="${c.id}" data-p="${p}" aria-pressed="${k.per===p}" aria-label="per ${p}">${p}</button>`).join("")}</div></div></div>` }).join("")}</div>
  <button class="lnk" data-back>‹ Back</button>`;
}
function renderHome() {
  $("home").innerHTML = `
  <h2 class="fbh">Your courses</h2>
  <div class="courses">${COURSES.map(c => { const n = cs(c.id).done.length, t = total(c), nx = nextLesson(c);
    return `<button class="ccard" data-c="${c.id}" style="--cc:${c.color||"var(--pine)"}"><span class="cbar"></span><h3>${c.title}</h3><p>${c.blurb||""}</p>
      <div class="bar"><i style="width:${t?n/t*100:0}%"></i></div><small>${nx?n+" of "+t+" lessons · next: "+esc(c.modules[nx[0]].L[nx[1]].t):n?n+" of "+t+" lessons · more being written":"Coming soon · "+c.modules.length+" modules planned"}</small></button>` }).join("")}</div>`;
}

// ---------- path for the current course ----------
function render() {
  const c = course(), st = cs(c.id);
  $("xp").textContent = G.xp; $("streak").textContent = dayStreak();
  const inC = tabNow === "path" || tabNow === "vids";
  $("title").textContent = inC ? c.title : "Learn";
  document.title = inC ? c.title : "Learn";
  renderDaily(); renderHome(); renderSet(); renderStreak(); renderXP();
  const inCourse = tabNow === "path" || tabNow === "vids";
  document.querySelector("header").style.background = inCourse ? c.color : "";
  document.querySelector('meta[name="theme-color"]').content = inCourse ? c.color : "#1f3d2b";
  const n = st.done.length, T = total(c), next = nextLesson(c);
  $("hero").innerHTML = (c.hero || DEFAULT_HERO(c)) + `<p id="sum">${n} of ${T} lessons done${next?" · Module "+(next[0]+1):""}</p>`;
  $("pbar").style.width = (T?n/T*100:0)+"%";
  const off = [60,-60,0];
  $("units").innerHTML = c.modules.map((u,ui) => {
    const ready = u.L.length > 0, more = (c.counts ? c.counts[ui] : u.L.length) - u.L.length;
    const nodes = ready ? u.L.map((l,li) => { const id = lid(ui,li), d = st.done.includes(id), now = next && next[0]===ui && next[1]===li;
      const cls = d ? "done" : (now || l.open) ? "now" : "", x = off[li%3]*(li%2?1:-1)/1.5;
      return `<div style="transform:translateX(${x}px);display:grid;justify-items:center;gap:10px"><button class="node ${cls}" data-u="${ui}" data-l="${li}" ${d||now||l.open?"":"disabled"} aria-label="Lesson ${li+1}: ${esc(l.t)}${d?", done":now?", start":", locked"}">${d?ICON.check:(now||l.open)?(l.sc?ICON.map:ICON.star):ICON.lock}</button><div class="lab">${l.t}</div></div>` }).join("")
      : `<p class="note" style="text-align:center">${c.counts?c.counts[ui]:0} lessons · being written</p>`;
    return `<div class="unit ${ready?"":"off"}" style="${ready?"background:"+(c.color||"var(--moss)"):""}"><h2>Module ${ui+1}: ${u.t}</h2><p>${u.g}</p></div><div class="path">${nodes}${ready&&more>0?`<p class="note" style="text-align:center">${more} more lessons · being written</p>`:""}</div>` }).join("");
  const V = c.videos || [];
  $("vq").innerHTML = V.length ? V.map(v => { const on = st.vids.includes(v.id); return `<div class="item"><h3>${v.t}</h3><small>${v.s}</small><a class="go" href="${v.u}" target="_blank" rel="noopener">Watch</a><button class="tick ${on?"on":""}" data-v="${v.id}" aria-label="${on?"Watched":"Mark watched"}: ${esc(v.t)}" aria-pressed="${on}">${on?ICON.check:""}</button></div>` }).join("")
    : '<p class="note">No full-length videos for this course yet.</p>';
}

// ---------- lesson player ----------
let P = null;
function open(u,l) { const c = course(), L = c.modules[u].L[l];
  P = {c, u, l, L, steps: L.sc ? [{k:"s", n:L.sc.start, first:1}, {k:"w"}] : [...L.c.map((x,i) => ({k:"c", c:x, first:i===0})), ...L.Q.map(q => ({k:"q", q})), {k:"w"}], i:0, sel:null, checked:false, miss:0, pick:[]};
  $("lesson").classList.add("open"); draw() }
function close() { $("lesson").classList.remove("open"); $("lfbbox").hidden = true; P = null; render() }
function draw() {
  const s = P.steps[P.i], f = $("lfoot"), b = $("lbody"), pics = P.c.pics || {}; f.className = "lfoot"; $("fb").innerHTML = "";
  $("lbar").style.width = (P.i/(P.steps.length-1)*100)+"%";
  const nb = $("next"); nb.disabled = false;
  if (s.k === "c") {
    b.innerHTML = `<p class="kick">${P.L.t}</p>${s.first?srcBox(P.L,"This lesson is built on"):""}<h2>${s.c.h}</h2>${pics[s.c.h]?`<figure class="pic">${pics[s.c.h]}</figure>`:""}${s.c.b.map(p => `<p>${p}</p>`).join("")}${s.c.q&&s.c.q.length?`<div class="ask"><h4>You might ask</h4>${s.c.q.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`:""}${!s.first&&P.L.s?`<p class="src">Sources: ${P.L.s.map(([n,u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(" · ")}</p>`:""}`;
    nb.textContent = "Continue";
  } else if (s.k === "s") {
    const n = P.L.sc.N[s.n];
    b.innerHTML = `<p class="kick">${P.L.t}</p>${s.first?srcBox(P.L,"This scenario is built on")+`<p class="intro">${P.L.sc.intro}</p>`:""}<div class="scene ${n.end?"end":""}">${n.x}</div>${n.end?"":`<div class="opts">${n.c.map((c,i) => `<button class="opt" data-i="${i}">${c.t}</button>`).join("")}</div>`}`;
    if (n.end) nb.textContent = "Continue"; else { nb.textContent = "Choose"; nb.disabled = true; P.sel = null; P.checked = false }
  } else if (s.k === "q" && s.q.k === "order") {
    P.pick = []; P.checked = false; P.bank = s.q.o.map((x,i) => i).sort(() => Math.random()-.5);
    if (P.bank.every((x,i) => x===i)) P.bank.reverse();
    b.innerHTML = `<p class="kick">Put in order</p><h2>${s.q.q}</h2><div class="ord" id="ans"></div><div class="opts" id="bank"></div>`;
    drawOrder(); nb.textContent = "Check"; nb.disabled = true;
  } else if (s.k === "q") {
    b.innerHTML = `<p class="kick">Quick check</p><h2>${s.q.q}</h2><div class="opts">${s.q.o.map((o,i) => `<button class="opt" data-i="${i}">${o}</button>`).join("")}</div>`;
    nb.textContent = "Check"; nb.disabled = true; P.sel = null; P.checked = false;
  } else {
    const replay = cs(P.c.id).done.includes(lid(P.u,P.l)), gain = replay ? 5 : 10 + Math.max(0, 5 - P.miss*2); P.gain = gain;
    const first = todayCount() === 0, hitGoal = dueLeft(P.c) === 1 && COURSES.filter(c => dueLeft(c) > 0).length === 1, newLv = Math.floor((G.xp+gain)/PER_LEVEL) + 1 > level();
    const ds = first ? dayStreak() + 1 : dayStreak();
    const perks = [first ? `${ICON.flame}<b>${ds}-day streak</b>` : "", hitGoal ? "<b>All caught up</b>" : "", newLv ? `<b>Level ${level()+1}!</b>` : ""].filter(Boolean);
    b.innerHTML = `<div class="win"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="var(--moss)"/><path d="M60 22l10 21 23 3-17 16 4 23-20-11-20 11 4-23-17-16 23-3z" fill="#ffd166"/></svg><p class="kick">${P.L.sc?"Scenario complete":"Lesson complete"}</p><div class="big">+${gain} XP</div>${replay?'<p class="note">Practice round: replays earn 5 XP and still count for your streak.</p>':""}${perks.length?`<div class="perks">${perks.map(p => `<span>${p}</span>`).join("")}</div>`:""}<p>${P.L.sc?(P.miss?P.miss+" risky call"+(P.miss>1?"s":"")+". Try it again for a cleaner run.":"Clean run, no risky calls."):(P.miss?P.miss+" to review next time.":"No mistakes.")}</p>${srcBox(P.L,"Go deeper: the sources")}</div>`;
    nb.textContent = "Finish";
  }
  b.scrollTop = 0;
}
function drawOrder() { const q = P.steps[P.i].q; $("ans").innerHTML = P.pick.map((x,j) => `<button class="chip" data-p="${j}"><b>${j+1}</b>${q.o[x]}</button>`).join("") || '<span class="note">Tap the items below in order</span>'; $("bank").innerHTML = P.bank.filter(x => !P.pick.includes(x)).map(x => `<button class="opt" data-b="${x}">${q.o[x]}</button>`).join(""); $("next").disabled = P.pick.length !== q.o.length }
$("lbody").addEventListener("click", e => {
  if (P && !P.checked && P.steps[P.i].q?.k === "order") { const c = e.target.closest("[data-b],[data-p]"); if (!c) return; if (c.dataset.b != null) P.pick.push(+c.dataset.b); else P.pick.splice(+c.dataset.p,1); drawOrder(); return }
  const o = e.target.closest(".opt"); if (!o || !P || P.checked) return;
  document.querySelectorAll(".opt").forEach(x => x.classList.remove("sel")); o.classList.add("sel"); P.sel = +o.dataset.i; $("next").disabled = false });
$("next").addEventListener("click", () => {
  const s = P.steps[P.i], f = $("lfoot");
  if (s.k === "s") { const n = P.L.sc.N[s.n];
    if (n.end) { P.i++; draw(); return }
    if (!P.checked) { const ch = n.c[P.sel]; P.checked = true; document.querySelectorAll(".opt").forEach(x => x.disabled = true);
      const cls = ch.ok > 0 ? "ok" : ch.ok < 0 ? "no" : "meh"; if (ch.ok < 0) P.miss++;
      document.querySelectorAll(".opt")[P.sel].classList.add(cls);
      f.classList.add(cls); $("fb").innerHTML = `${ch.ok>0?"Good call.":ch.ok<0?"That went badly.":"Okay, but not the best move."}<span>${ch.w}</span>`;
      $("next").textContent = "Continue"; P.steps.splice(P.i+1, 0, {k:"s", n:ch.to}); return }
    P.i++; draw(); return }
  if (s.k === "q" && !P.checked) { P.checked = true;
    let right;
    if (s.q.k === "order") { right = P.pick.every((x,i) => x === i); document.querySelectorAll(".chip").forEach((c,i) => c.classList.add(P.pick[i] === i ? "ok" : "no")) }
    else { right = P.sel === s.q.a; const os = document.querySelectorAll(".opt"); os.forEach(x => x.disabled = true); os[s.q.a].classList.add("ok"); if (!right) os[P.sel].classList.add("no") }
    f.classList.add(right ? "ok" : "no");
    $("fb").innerHTML = (right ? "Nice." : s.q.k === "order" ? "Right order: " + s.q.o.join(" → ") : "Answer: " + s.q.o[s.q.a]) + `<span>${s.q.w}</span>`;
    if (!right) { P.miss++; P.steps.splice(P.steps.length-1, 0, {k:"q", q:s.q}) }
    $("next").textContent = "Continue"; return }
  if (s.k === "w") { const st = cs(P.c.id), id = lid(P.u,P.l);
    if (!st.done.includes(id)) st.done.push(id);
    G.xp += P.gain; G.log[today()] = todayCount() + 1; (st.hist = st.hist || []).push(today()); save(); close(); return }
  P.i++; draw();
});
$("close").addEventListener("click", close);
$("units").addEventListener("click", e => { const n = e.target.closest(".node"); if (n && !n.disabled) open(+n.dataset.u, +n.dataset.l) });
$("vq").addEventListener("click", e => { const t = e.target.closest(".tick"); if (!t) return; const st = cs(G.cur), id = t.dataset.v;
  st.vids = st.vids.includes(id) ? st.vids.filter(x => x !== id) : [...st.vids, id]; save(); render() });
$("home").addEventListener("click", e => {
  const c = e.target.closest("[data-c]"); if (c) { G.cur = c.dataset.c; save(); tab("path") } });

// ---------- tabs ----------
let tabNow = "daily";
const tab = w => { tabNow = w; const inC = w === "path" || w === "vids";
  for (const k of ["daily","home","fb"]) $("t-"+k).setAttribute("aria-selected", k === w || (k === "home" && inC));
  for (const k of ["daily","home","path","vids","fb","set","streak","xpv"]) $("v-"+k).hidden = w !== k;
  $("chead").hidden = !inC; $("s-path").setAttribute("aria-pressed", w === "path"); $("s-vids").setAttribute("aria-pressed", w === "vids");
  if (w === "fb") drawFb(); render(); window.scrollTo(0,0) };
for (const k of ["daily","home","fb"]) $("t-"+k).addEventListener("click", () => tab(k));
$("back").addEventListener("click", () => tab("home"));
$("s-path").addEventListener("click", () => tab("path"));
$("s-vids").addEventListener("click", () => tab("vids"));
$("gear").addEventListener("click", () => sheet("set"));
let lastTab = "daily";
const sheet = w => { if (!["set","streak","xpv"].includes(tabNow)) lastTab = tabNow; tab(w) };
$("b-streak").addEventListener("click", () => sheet("streak"));
$("b-xp").addEventListener("click", () => sheet("xpv"));
document.querySelector("main").addEventListener("click", e => { if (e.target.closest("[data-back]")) tab(lastTab) });
$("set").addEventListener("click", e => {
  G.cad = G.cad || {};
  const n = e.target.closest("[data-cn]"); if (n) { const k = {...cad(n.dataset.cn)}; k.n = Math.min(10, Math.max(1, k.n + +n.dataset.dn)); if (k.per === "off") k.per = "day"; G.cad[n.dataset.cn] = k; save(); render(); return }
  const p = e.target.closest("[data-cp]"); if (p) { G.cad[p.dataset.cp] = {...cad(p.dataset.cp), per: p.dataset.p}; save(); render() } });
$("daily").addEventListener("click", e => {
  const d = e.target.closest("[data-d]"); if (d) { G.cur = d.dataset.d; save(); open(+d.dataset.u, +d.dataset.l) } });

// ---------- feedback, saved offline and sent by email ----------
const stamp = () => { const d = new Date(); return today()+" "+String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0") };
const addFb = (text, where) => { text = text.trim(); if (!text) return false; G.fb.push({t:text, w:where, d:stamp(), sent:false}); save(); drawFb(); return true };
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

window.SURV = {open:(u,l) => open(u,l), get P() { return P }, get G() { return G }, tab};
document.addEventListener("keydown", e => { if (e.key === "Escape" && P && e.target.tagName !== "TEXTAREA") close() });
drawFb(); tab("daily"); save();
if ("serviceWorker" in navigator && location.protocol === "https:" && !location.hostname.endsWith("claude.ai") && !location.hostname.endsWith("claudeusercontent.com")) {
  // When a new version installs, reload once so it shows right away. Progress is in localStorage, so nothing is lost.
  const hadSW = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadSW && !reloaded && !P) { reloaded = true; location.reload() } });
  navigator.serviceWorker.register("sw.js", {updateViaCache: "none"}).then(reg => {
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}) });
  }).catch(() => {});
}
}
