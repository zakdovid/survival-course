// Course engine: works for any course file in courses/ (see courses/README.md).
// Nothing in here is specific to one subject.
{
const APP_V = "learn-v29"; // keep in step with version.json and CACHE in sw.js (bump.sh does all three)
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
const ICON = {check: lu("check",32,3,"#fff"), star: lu("star",30,2.4,"#fff"), map: lu("map",30,2.4,"#fff"), lock: lu("lock",28,2.4),
 flame: lu("flame",22,2.2,"#ff8a3d"), ext: lu("external-link",16,2.4)};
const DEFAULT_HERO = c => `<svg viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="640" height="220" fill="${c.color||"#1f3d2b"}"/><circle cx="520" cy="60" r="120" fill="#fff" opacity=".08"/><circle cx="90" cy="230" r="150" fill="#fff" opacity=".06"/></svg>`;

// sources: shown as tappable links at the top of a lesson and again at the end
const srcLinks = L => (L.s||[]).map(([n,u]) => `<a class="srcl" href="${u}" target="_blank" rel="noopener">${ICON.ext}<span>${n}</span></a>`).join("");
const srcBox = (L) => L.s && L.s.length ? `<details class="srcbox"><summary aria-label="Sources">${ICON.ext} ${L.s.length}</summary>${srcLinks(L)}</details>` : "";

const cicon = c => lu(c.icon || "star", 22, 2);
// ---------- "Do it" tasks come back after 2, 7 and 30 days ----------
const GAPS = [2, 7, 30];
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d) };
function schedule(cid, id, pass) { G.rev = G.rev || {}; const k = cid + "|" + id, r = G.rev[k] || {stage: 0};
  if (pass) r.stage++; if (pass && r.stage > GAPS.length) { delete G.rev[k]; save(); return 0 }
  const gap = pass ? GAPS[r.stage - 1] : 2; r.due = addDays(gap); G.rev[k] = r; save(); return gap }
const reviewsDue = () => Object.entries(G.rev || {}).filter(([k, r]) => r.due <= today()).map(([k]) => { const [cid, id] = k.split("|"), c = COURSES.find(x => x.id === cid); if (!c) return null; const [u, l] = id.split("-").map(Number); return c.modules[u] && c.modules[u].L[l] ? {c, u, l, L: c.modules[u].L[l]} : null }).filter(Boolean);
const num = (u,l) => (u+1)+"."+(l+1);
const short = c => c.short || c.title;
// ---------- course stats ----------
const total = c => (c.counts || c.modules.map(m => m.L.length)).reduce((a,b) => a+b, 0);
const lid = (u,l) => u+"-"+l;
function nextLesson(c) { const d = cs(c.id).done;
  for (let u = 0; u < c.modules.length; u++) for (let l = 0; l < c.modules[u].L.length; l++) if (!d.includes(lid(u,l))) return [u,l];
  return null }

// ---------- home ----------
let selDay = today();
// what you did on a day: exact lessons from now on; for earlier days, which course (or just how many)
function dayList(k) {
  const exact = (G.ld || {})[k] || [];
  let rows = exact.map(x => { const c = COURSES.find(y => y.id === x.c); if (!c) return ""; const [u,l] = x.l.split("-").map(Number), L = c.modules[u] && c.modules[u].L[l];
    return `<div class="dl" style="--cc:${c.color}"><i class="ci sm" style="background:var(--cc)">${cicon(c)}</i><b>${L ? L.t : c.title}</b></div>` });
  if (!exact.length) { COURSES.forEach(c => { const n = (cs(c.id).hist || []).filter(d => d === k).length; for (let i = 0; i < n; i++) rows.push(`<div class="dl" style="--cc:${c.color}"><i class="ci sm" style="background:var(--cc)">${cicon(c)}</i><b>${c.title}</b></div>`) });
    const extra = (G.log[k] || 0) - rows.length; if (extra > 0) rows.push(`<div class="dl"><i class="ci sm" style="background:var(--lock)">${ICON.check}</i><b>${extra} lesson${extra>1?"s":""}</b></div>`) }
  return `<div class="daylist">${rows.join("") || `<p class="note" style="text-align:center">–</p>`}</div>`;
}
function renderStreak() {
  const m = monday(new Date()); const names = ["M","T","W","T","F","S","S"];
  const week = names.map((n,i) => { const d = new Date(m); d.setDate(m.getDate()+i); const k = ymd(d), on = G.log[k] > 0, t = k === today();
    return `<button class="wd ${on?"on":""} ${t?"today":""} ${k===selDay?"sel":""}" data-day="${k}" aria-label="${k}${on?", "+G.log[k]+" lessons":""}"><span>${n}</span><i>${on?ICON.flame:""}</i></button>` }).join("");
  $("streakv").innerHTML = `<div class="stats"><div class="st"><b>${ICON.flame}${dayStreak()}</b><span>days</span></div><div class="st"><b>${weekStreak()}</b><span>weeks</span></div><div class="st"><b>${bestStreak()}</b><span>best</span></div></div>
  <div class="panel"><div class="week" style="margin:0">${week}</div>${dayList(selDay)}</div>`;
}
function renderXP() {
  const lv = level(), into = G.xp % PER_LEVEL;
  $("xpv").innerHTML = `<div class="panel" style="margin-top:18px"><p class="goal"><b>Level ${lv}</b></p><div class="pbig" style="margin:0"><div class="bar"><i style="width:${into}%"></i></div><b>${into}/${PER_LEVEL}</b></div></div>`;
}
function renderDaily() {
  const due = COURSES.filter(c => dueLeft(c) > 0), later = COURSES.filter(c => hasLessons(c) && !dueLeft(c));
  const tc = todayCount(), left = due.reduce((a,c) => a + (cad(c.id).per === "day" ? dueLeft(c) : 1), 0), tot = tc + left;
  const card = (c, n) => { const nx = nextLesson(c), L = c.modules[nx[0]].L[nx[1]];
    return `<button class="tl" data-d="${c.id}" data-u="${nx[0]}" data-l="${nx[1]}" style="--cc:${c.color}" aria-label="${esc(c.title)}: ${esc(L.t)}"><i>${cicon(c)}</i><small>${num(nx[0],nx[1])} ${esc(short(c))}</small><b>${L.t}</b>${n>1?`<span class="n">${n}</span>`:""}</button>` };
  $("daily").innerHTML = `
  <div class="pbig" aria-label="${tc} of ${tot} lessons done today"><div class="bar"><i style="width:${tot?tc/tot*100:100}%"></i></div><b>${tc}/${tot}</b></div>
  <div class="todaylist">${reviewsDue().map(r => `<button class="tl" data-d="${r.c.id}" data-u="${r.u}" data-l="${r.l}" style="--cc:${r.c.color}" aria-label="Redo: ${esc(r.L.t)}"><i>${lu("repeat",24,2.2)}</i><small>${num(r.u,r.l)} ${esc(short(r.c))}</small><b>${r.L.t}</b></button>`).join("")}${due.map(c => card(c, dueLeft(c))).join("") || `<div class="win" style="padding-top:20px" aria-label="All caught up"><svg viewBox="0 0 120 120" style="width:96px;height:96px"><circle cx="60" cy="60" r="56" fill="var(--moss)"/><path d="M38 62l15 15 30-32" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`}</div>
  ${later.length ? `<details class="later"><summary aria-label="${later.length} courses not due yet">+${later.length}</summary><div class="todaylist">${later.map(c => card(c, 0)).join("")}</div></details>` : ""}`;
}
function renderSet() {
  const pause = lu("pause",22,2.2);
  const play = lu("play",22,2.2);
  $("set").innerHTML = `<div class="panel" style="margin-top:18px">
  ${COURSES.map(c => { const k = cad(c.id), off = k.per === "off";
    return `<div class="cad" style="--cc:${c.color}"><h3><i class="ci sm">${cicon(c)}</i>${c.title}</h3><button class="x pz" style="color:var(--ink)" data-cp="${c.id}" data-p="${off?"day":"off"}" aria-label="${off?"Resume":"Pause"} ${esc(c.title)}">${off?play:pause}</button>
    <div class="ctl ${off?"off":""}"><div class="step"><button data-cn="${c.id}" data-dn="-1" aria-label="Fewer">−</button><b>${k.n}</b><button data-cn="${c.id}" data-dn="1" aria-label="More">+</button></div>
    <div class="seg">${["day","week","month"].map(p => `<button data-cp="${c.id}" data-p="${p}" aria-pressed="${k.per===p}" aria-label="per ${p}">/${p}</button>`).join("")}</div></div></div>` }).join("")}</div>
  `;
}
function renderHome() {
  $("home").innerHTML = `<div class="courses" style="margin-top:18px">${COURSES.map(c => { const n = cs(c.id).done.length, t = total(c), soon = !hasLessons(c) && !n;
    return `<button class="ccard" data-c="${c.id}" style="--cc:${c.color}${soon?";opacity:.75":""}" aria-label="${esc(c.title)}, ${soon?"coming soon":n+" of "+t+" lessons"}"><h3><i class="ci">${cicon(c)}</i>${c.title}</h3><div class="row"><div class="bar"><i style="width:${t?n/t*100:0}%"></i></div><b>${soon?"soon":n+"/"+t}</b></div></button>` }).join("")}</div>`;
}

// ---------- path for the current course ----------
function render() {
  const c = course(), st = cs(c.id);
  $("xp").textContent = G.xp; $("streak").textContent = dayStreak();
  const inC = ["path","vids","cnews"].includes(tabNow);
  const PAGE = {daily:["Daily lessons","calendar-check"], home:["Courses","layout-grid"], news:["News","newspaper"], fb:["Feedback","message-circle"], set:["Settings","settings"], streak:["Streak","flame"], xpv:["Level","zap"]}[tabNow];
  const back = (inC || ["set","streak","xpv"].includes(tabNow)) ? `<button class="hback" data-back aria-label="${inC?"All courses":"Back"}">${lu("chevron-left",26,2.6)}</button>` : "";
  $("title").innerHTML = back + (inC ? `<i class="ci sm" style="background:#ffffff26">${cicon(c)}</i>${esc(c.title)}` : PAGE ? `<i class="ci sm" style="background:#ffffff26">${lu(PAGE[1],18,2)}</i>${PAGE[0]}` : "");
  document.title = inC ? c.title : "Learn";
  renderDaily(); renderHome(); renderSet(); renderStreak(); renderXP(); renderNews();
  const inCourse = ["path","vids","cnews"].includes(tabNow);
  document.querySelector("header").style.background = inCourse ? c.color : "";
  document.querySelector('meta[name="theme-color"]').content = inCourse ? c.color : "#1f3d2b";
  const n = st.done.length, T = total(c), next = nextLesson(c);
  $("hero").innerHTML = (c.hero || DEFAULT_HERO(c)) + `<p id="sum">${n}/${T}</p>`;
  $("pbar").style.width = (T?n/T*100:0)+"%";
  const off = [60,-60,0];
  $("units").innerHTML = c.modules.map((u,ui) => {
    const ready = u.L.length > 0, more = (c.counts ? c.counts[ui] : u.L.length) - u.L.length;
    const nodes = ready ? u.L.map((l,li) => { const id = lid(ui,li), d = st.done.includes(id), now = next && next[0]===ui && next[1]===li;
      const cls = d ? "done" : (now || l.open) ? "now" : "", x = off[li%3]*(li%2?1:-1)/1.5;
      return `<div style="transform:translateX(${x}px);display:grid;justify-items:center;gap:10px"><button class="node ${cls}" data-u="${ui}" data-l="${li}" ${d||now||l.open?"":"disabled"} aria-label="Lesson ${num(ui,li)}: ${esc(l.t)}${d?", done":now?", start":", locked"}">${d?ICON.check:(now||l.open)?(l.sc?ICON.map:ICON.star):ICON.lock}</button><div class="lab">${num(ui,li)}</div></div>` }).join("")
      : `<div class="ghost"></div>`.repeat(Math.min(3, c.counts ? c.counts[ui] : 1));
    return `<div class="unit ${ready?"":"off"}" style="${ready?"background:"+(c.color||"var(--moss)"):""}"><h2>${ui+1} · ${u.t}</h2></div><div class="path">${nodes}${ready&&more>0?`<div class="ghost"></div>`.repeat(Math.min(2,more)):""}</div>` }).join("");
  const V = c.videos || [];
  $("vq").innerHTML = V.length ? V.map(v => { const on = st.vids.includes(v.id); return `<div class="item"><h3>${v.t}</h3><small>${v.s}</small><a class="go" href="${v.u}" target="_blank" rel="noopener" aria-label="Watch ${esc(v.t)}">▶</a><button class="tick ${on?"on":""}" data-v="${v.id}" aria-label="${on?"Watched":"Mark watched"}: ${esc(v.t)}" aria-pressed="${on}">${on?ICON.check:""}</button></div>` }).join("")
    : '';
}

// ---------- lesson player ----------
let P = null;
function open(u,l) { const c = course(), L = c.modules[u].L[l];
  P = {c, u, l, L, steps: L.do ? [{k:"d"}, {k:"w"}] : L.v ? [...L.v.map(v => ({k:"v", v})), ...L.Q.map(q => ({k:"q", q})), {k:"w"}] : L.sc ? [{k:"s", n:L.sc.start, first:1}, {k:"w"}] : [...L.c.map((x,i) => ({k:"c", c:x, first:i===0})), ...L.Q.map(q => ({k:"q", q})), {k:"w"}], i:0, sel:null, checked:false, miss:0, pick:[]};
  $("lnum").textContent = num(u,l) + " " + short(c); const le = $("lesson"); le.classList.toggle("vivid", !!L.v); le.style.setProperty("--cc", c.color); le.classList.add("open"); draw() }
function close() { $("lesson").classList.remove("open"); $("lfbbox").hidden = true; P = null; render() }
function draw() {
  const s = P.steps[P.i], f = $("lfoot"), b = $("lbody"), pics = P.c.pics || {}; f.className = "lfoot"; $("fb").innerHTML = "";
  $("lbar").style.width = (P.i/(P.steps.length-1)*100)+"%";
  const nb = $("next"); nb.disabled = false;
  if (s.k === "d") {
    const D = P.L.do;
    b.innerHTML = `<p class="kick">${lu("hand",16,2.4)} Do it</p>${pics[P.L.t]?`<figure class="pic">${pics[P.L.t]}</figure>`:""}<h2>${P.L.t}</h2><ol class="dosteps">${D.x.map(x => `<li>${x}</li>`).join("")}</ol>${D.safe?`<p class="safe">${lu("triangle-alert",18,2.4)} ${D.safe}</p>`:""}
      <div class="opts"><button class="opt" data-i="0">${lu("check",18,3)} ${D.ok}</button><button class="opt" data-i="1">${lu("rotate-ccw",18,2.6)} Not yet</button></div><div class="extras">${srcBox(P.L)}</div>`;
    nb.textContent = "Log it"; nb.disabled = true; P.sel = null; P.checked = false;
  } else if (s.k === "v") { drawV(s, b, nb);
  } else if (s.k === "c") {
    b.innerHTML = `${pics[s.c.h]?`<figure class="pic">${pics[s.c.h]}</figure>`:""}<h2>${s.c.h}</h2>${s.c.b.map(p => `<p>${p}</p>`).join("")}<div class="extras">${s.c.q&&s.c.q.length?`<details class="askd"><summary aria-label="Follow-up questions">${lu("circle-help",18,2.4)} ${s.c.q.length}</summary>${s.c.q.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</details>`:""}${srcBox(P.L)}</div>`;
    nb.textContent = "Continue";
  } else if (s.k === "s") {
    const n = P.L.sc.N[s.n];
    b.innerHTML = `${s.first?`<p class="intro">${P.L.sc.intro}</p>`:""}<div class="scene ${n.end?"end":""}">${n.x}</div>${n.end?"":`<div class="opts">${n.c.map((c,i) => `<button class="opt" data-i="${i}">${c.t}</button>`).join("")}</div>`}<div class="extras">${srcBox(P.L)}</div>`;
    if (n.end) nb.textContent = "Continue"; else { nb.textContent = "Choose"; nb.disabled = true; P.sel = null; P.checked = false }
  } else if (s.k === "q" && s.q.k === "order") {
    P.pick = []; P.checked = false; P.bank = s.q.o.map((x,i) => i).sort(() => Math.random()-.5);
    if (P.bank.every((x,i) => x===i)) P.bank.reverse();
    b.innerHTML = `<h2>${s.q.q}</h2><div class="ord" id="ans"></div><div class="opts" id="bank"></div>`;
    drawOrder(); nb.textContent = "Check"; nb.disabled = true;
  } else if (s.k === "q") {
    b.innerHTML = `<h2>${s.q.q}</h2><div class="opts">${s.q.o.map((o,i) => `<button class="opt" data-i="${i}">${o}</button>`).join("")}</div>`;
    nb.textContent = "Check"; nb.disabled = true; P.sel = null; P.checked = false;
  } else {
    const replay = cs(P.c.id).done.includes(lid(P.u,P.l)), gain = replay ? 5 : 10 + Math.max(0, 5 - P.miss*2); P.gain = gain;
    const first = todayCount() === 0, hitGoal = dueLeft(P.c) === 1 && COURSES.filter(c => dueLeft(c) > 0).length === 1, newLv = Math.floor((G.xp+gain)/PER_LEVEL) + 1 > level();
    const ds = first ? dayStreak() + 1 : dayStreak();
    const perks = [first ? `${ICON.flame}<b>${ds}-day streak</b>` : "", hitGoal ? "<b>All caught up</b>" : "", newLv ? `<b>Level ${level()+1}!</b>` : ""].filter(Boolean);
    b.innerHTML = `<div class="win"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="var(--moss)"/><path d="M60 22l10 21 23 3-17 16 4 23-20-11-20 11 4-23-17-16 23-3z" fill="#ffd166"/></svg><div class="big">+${gain} XP</div>${perks.length?`<div class="perks">${perks.map(p => `<span>${p}</span>`).join("")}</div>`:""}</div><div class="extras" style="justify-content:center">${srcBox(P.L)}</div>`;
    nb.textContent = "Finish";
  }
  b.scrollTop = 0;
}
// ---------- visual screens (lesson.v) ----------
// big: one idea in big type · guess: pick, then the answer shows · lev: leverage slider
// sides: two cards to flip · steps: tap to reveal one beat at a time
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
  else if (v.k === "guess") { b.innerHTML = `<div class="vs">${tag(v)}<div class="vq">${v.q}</div>${v.h?`<p class="vhint">${v.h}</p>`:""}<div class="opts ${v.o.some(o => o.length > 12) ? "vcol" : "vrow"}">${v.o.map((o,i) => `<button class="opt" data-g="${i}">${o}</button>`).join("")}</div><p class="vx vans" hidden>${v.x}</p>${more}</div>`; nb.disabled = true; P.checked = false }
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
  if (P && P.steps[P.i].k === "v") { const v = P.steps[P.i].v;
    const g = e.target.closest("[data-g]"); if (g && !P.checked) { P.checked = true; const os = document.querySelectorAll("[data-g]"); os.forEach(x => x.disabled = true);
      os[v.a].classList.add("ok"); if (+g.dataset.g !== v.a) g.classList.add("no"); document.querySelector(".vans").hidden = false; $("next").disabled = false }
    const f = e.target.closest(".flip"); if (f) { f.classList.toggle("on"); f.dataset.seen = 1; if (document.querySelectorAll(".flip[data-seen]").length === 2) $("next").disabled = false }
    return }
  if (P && !P.checked && P.steps[P.i].q?.k === "order") { const c = e.target.closest("[data-b],[data-p]"); if (!c) return; if (c.dataset.b != null) P.pick.push(+c.dataset.b); else P.pick.splice(+c.dataset.p,1); drawOrder(); return }
  const o = e.target.closest(".opt"); if (!o || !P || P.checked) return;
  document.querySelectorAll(".opt").forEach(x => x.classList.remove("sel")); o.classList.add("sel"); P.sel = +o.dataset.i; $("next").disabled = false });
$("next").addEventListener("click", () => {
  const s = P.steps[P.i], f = $("lfoot");
  if (s.k === "v" && s.v.k === "steps" && P.rev < s.v.x.length) { document.querySelectorAll(".beat")[P.rev++].hidden = false; if (P.rev === s.v.x.length) $("next").textContent = "Continue"; return }
  if (s.k === "d" && !P.checked) { P.checked = true; const pass = P.sel === 0; document.querySelectorAll(".opt").forEach(x => x.disabled = true);
    document.querySelectorAll(".opt")[P.sel].classList.add(pass ? "ok" : "meh"); f.classList.add(pass ? "ok" : "meh");
    const once = P.L.do.once && pass, days = once ? 0 : schedule(P.c.id, lid(P.u,P.l), pass);
    $("fb").innerHTML = (pass ? "Logged." : "No problem.") + `<span>${days ? "It comes back in " + days + " days." : once ? "Done for good." : "That was the last repeat. It's yours."}</span>`;
    $("next").textContent = "Continue"; return }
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
    G.xp += P.gain; G.log[today()] = todayCount() + 1; (st.hist = st.hist || []).push(today()); ((G.ld = G.ld || {})[today()] = G.ld[today()] || []).push({c: P.c.id, l: id}); save(); close(); return }
  P.i++; draw();
});
$("close").addEventListener("click", close);
$("units").addEventListener("click", e => { const n = e.target.closest(".node"); if (n && !n.disabled) open(+n.dataset.u, +n.dataset.l) });
$("vq").addEventListener("click", e => { const t = e.target.closest(".tick"); if (!t) return; const st = cs(G.cur), id = t.dataset.v;
  st.vids = st.vids.includes(id) ? st.vids.filter(x => x !== id) : [...st.vids, id]; save(); render() });
$("home").addEventListener("click", e => {
  const c = e.target.closest("[data-c]"); if (c) { G.cur = c.dataset.c; save(); tab("path") } });

// ---------- news feed ----------
// The daily tech briefing comes from feed-tech.js (made from the morning email), gym studies from feed.js.
const TECH = window.FEED_TECH || [];
const TOPICS = {tech:{short:"Tech", icon:"cpu", color:"#3a4a9f"}};
const topic = id => TOPICS[id] || COURSES.find(c => c.id === id);
const FEED = [...TECH.flatMap(d => d.stories), ...(window.FEED || [])].filter(s => topic(s.c)).sort((a,b) => a.d < b.d ? 1 : a.d > b.d ? -1 : 0);
const seen = id => !!(G.news && G.news[id]);
let newsC = "", S = null, sBack = null;
// Which course a briefing subject belongs to, so a course can show its own news. Add a line to give another course a feed.
const TAG_COURSE = {AI:"ai-prompting"};
const forCourse = (s, id) => s.c === id || TAG_COURSE[s.tag] === id;
const feedNow = () => tabNow === "cnews" ? FEED.filter(s => forCourse(s, G.cur)) : FEED.filter(s => !newsC || s.c === newsC);
const fdate = d => { const x = new Date(d+"T12:00"), o = {month:"short", day:"numeric"}; if (x.getFullYear() !== new Date().getFullYear()) o.year = "numeric"; return x.toLocaleDateString("en-US", o) };
const fday = d => { const y = new Date(); y.setDate(y.getDate()-1); return d === today() ? "Today" : d === ymd(y) ? "Yesterday" : fdate(d) };
const ext = (u, t) => `<a class="srcl" href="${esc(u)}" target="_blank" rel="noopener">${ICON.ext}<span>${t}</span></a>`;
function fcard(s) { const c = topic(s.c);
  return `<button class="fcard ${seen(s.id)?"seen":""}" data-s="${s.id}" style="--cc:${c.color}"><i class="ci sm">${cicon(c)}</i><small>${s.tag ? esc(s.tag) : esc(short(c))}</small>${seen(s.id)?"":`<i class="new" role="img" aria-label="New"></i>`}<span class="fbig">${s.big}</span><b class="fh">${s.h}</b></button>` }
const fquick = q => q.length ? `<details class="fquick"><summary>${lu("zap",20,2.2)} ${q.length} quick headline${q.length>1?"s":""}</summary>${q.map(([t,h,x,u]) => `<details><summary><span><span class="qt">${esc(t)}</span>${h}</span></summary><p>${x}</p>${ext(u,"Source")}</details>`).join("")}</details>` : "";
const feedDays = (list, quick) => { const days = [...new Set([...list.map(s => s.d), ...TECH.filter(d => quick(d).length).map(d => d.d)])].sort().reverse();
  return days.map(d => { const t = TECH.find(x => x.d === d); return `<h2 class="fday">${fday(d)}</h2><div class="feed">${list.filter(s => s.d === d).map(fcard).join("")}${t ? fquick(quick(t)) : ""}</div>` }).join("") };
// the current course's own news, opened from inside the course
function renderCourseNews() {
  const list = FEED.filter(s => forCourse(s, G.cur));
  $("s-cnews").hidden = !list.length; $("cdot").hidden = list.every(s => seen(s.id));
  $("cnews").innerHTML = `<div>${feedDays(list, d => d.quick.filter(q => TAG_COURSE[q[0]] === G.cur))}</div>`;
}
function renderNews() {
  renderCourseNews();
  const cats = [...new Set(FEED.map(s => s.c))], list = feedNow();
  $("ndot").hidden = FEED.every(s => seen(s.id));
  $("news").innerHTML = `<div class="fchips">${[["","All",""], ...cats.map(id => [id, short(topic(id)), cicon(topic(id))])].map(([id,t,ic]) => `<button data-nc="${id}" aria-pressed="${newsC===id}">${ic}${esc(t)}</button>`).join("")}</div>
  <div>${feedDays(list, d => newsC && newsC !== "tech" ? [] : d.quick)}</div>`;
}
// A gym story: chart, what happened, what to do, how it works, how far to trust it.
const TRUST = ["", "Early", "Decent", "Strong"];
function gymStory(s) { const top = Math.max(...s.bars.map(b => b[1])), hi = s.bars.findIndex(b => b[1] === top);
  return `<div class="nbars">${s.bars.map(([l,v,t],i) => `<div class="${i===hi?"hi":""}"><span>${l}<b>${t}</b></span><i style="width:${Math.max(1.5, v/top*100)}%"></i></div>`).join("")}${s.unit?`<small>${s.unit}</small>`:""}</div>
    <p class="swhat">${s.what}</p>
    <p class="syou">${lu("hand",22,2.2)}<span>${s.you}</span></p>
    <details><summary>${lu("circle-help",20,2.2)} How it works</summary><p>${s.how}</p></details>
    <details><summary><span class="tdots" aria-hidden="true">${[1,2,3].map(i => `<i class="${i<=s.trust?"on":""}"></i>`).join("")}</span> ${TRUST[s.trust]} evidence</summary><p>${s.why}</p></details>
    <div class="extras">${srcBox(s)}</div>` }
// A tech story keeps the morning email's order: background, what changed, how to read it, why it matters, terms, source.
function techStory(s) {
  const para = x => (x.p||[]).map(p => `<p>${p}</p>`).join("");
  const sec = x => {
    if (x.steps) return `<h3 class="ssec">${x.t}</h3>${para(x)}${x.steps.map(([t,b],i) => `<details><summary><span class="sterm"><i>${i+1}</i>${esc(t)}</span></summary><p>${b}</p></details>`).join("")}`;
    if (x.stats) return `<h3 class="ssec">${x.t}</h3><div class="sstats">${x.stats.map(([b,t]) => `<div><b>${esc(b)}</b><span>${t}</span></div>`).join("")}</div><details><summary>The details</summary>${para(x)}${x.list?`<ul>${x.list.map(l => `<li>${l}</li>`).join("")}</ul>`:""}</details>`;
    if (/^why it matters/i.test(x.t)) return `<h3 class="ssec">${x.t}</h3><div class="syou">${lu("hand",22,2.2)}<div>${para(x)}</div></div>`;
    return `<details><summary>${x.t}</summary>${para(x)}${x.list?`<ul>${x.list.map(l => `<li>${l}</li>`).join("")}</ul>`:""}</details>` };
  return `<p class="sone">${s.one}</p>${s.sections.map(sec).join("")}
    <h3 class="ssec">Source</h3>${s.s.map(([n,u,note]) => ext(u, esc(n)) + (note?`<small class="snote">${esc(note)}</small>`:"")).join("")}
    ${s.terms.length?`<h3 class="ssec">Terms you met</h3><div class="chipsr">${s.terms.map(t => `<span>${esc(t)}</span>`).join("")}</div>`:""}` }
const nextStory = () => { const L = feedNow(); return L[L.indexOf(S) + 1] };
function openStory(s) {
  if (!S) sBack = s.id;
  S = s; G.news = G.news || {}; G.news[s.id] = 1; save();
  const c = topic(s.c);
  $("story").style.setProperty("--cc", c.color); $("story").classList.add("open");
  $("shead").innerHTML = `<i class="ci sm">${cicon(c)}</i>${esc(short(c))} · ${fdate(s.d)}`;
  $("sbody").innerHTML = `<div class="sbig">${s.big}</div><h2>${s.h}</h2>${s.sections ? techStory(s) : gymStory(s)}`;
  $("sbody").scrollTop = 0; $("snext").textContent = nextStory() ? "Next" : "Done"; $("sclose").focus({preventScroll:true});
}
function closeStory() { $("story").classList.remove("open"); S = null; renderNews(); const b = document.querySelector(`section:not([hidden]) [data-s="${sBack}"]`); if (b) b.focus({preventScroll:true}) }
$("news").addEventListener("click", e => { const n = e.target.closest("[data-nc]"); if (n) { newsC = n.dataset.nc; renderNews() } });
for (const v of ["news","cnews"]) $(v).addEventListener("click", e => { const s = e.target.closest("[data-s]"); if (s) openStory(FEED.find(x => x.id === s.dataset.s)) });
$("sclose").addEventListener("click", closeStory);
$("snext").addEventListener("click", () => { const n = nextStory(); if (n) openStory(n); else closeStory() });

// ---------- tabs ----------
let tabNow = "daily";
const tab = w => { tabNow = w; const inC = ["path","vids","cnews"].includes(w);
  for (const k of ["daily","home","news","fb"]) $("t-"+k).setAttribute("aria-selected", k === w || (k === "home" && inC));
  for (const k of ["daily","home","news","cnews","path","vids","fb","set","streak","xpv"]) $("v-"+k).hidden = w !== k;
  $("chead").hidden = !inC; $("s-path").setAttribute("aria-pressed", w === "path"); $("s-vids").setAttribute("aria-pressed", w === "vids"); $("s-cnews").setAttribute("aria-pressed", w === "cnews");
  if (w === "fb") drawFb(); render(); window.scrollTo(0,0) };
for (const k of ["daily","home","news","fb"]) $("t-"+k).addEventListener("click", () => tab(k));
$("s-path").addEventListener("click", () => tab("path"));
$("s-vids").addEventListener("click", () => tab("vids"));
$("s-cnews").addEventListener("click", () => tab("cnews"));
$("gear").addEventListener("click", () => sheet("set"));
let lastTab = "daily";
const sheet = w => { if (!["set","streak","xpv"].includes(tabNow)) lastTab = tabNow; tab(w) };
$("b-streak").addEventListener("click", () => { selDay = today(); sheet("streak") });
$("streakv").addEventListener("click", e => { const d = e.target.closest("[data-day]"); if (d) { selDay = d.dataset.day; renderStreak() } });
$("b-xp").addEventListener("click", () => sheet("xpv"));
document.addEventListener("click", e => { if (e.target.closest("[data-back]")) tab(["path","vids","cnews"].includes(tabNow) ? "home" : lastTab) });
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
document.addEventListener("keydown", e => { if (e.key === "Escape" && S) { closeStory(); return } if (e.key === "Escape" && P && e.target.tagName !== "TEXTAREA") close() });
drawFb(); tab("daily"); save();
if ("serviceWorker" in navigator && location.protocol === "https:" && !location.hostname.endsWith("claude.ai") && !location.hostname.endsWith("claudeusercontent.com")) {
  // When a new version installs, reload once so it shows right away. Progress is in localStorage, so nothing is lost.
  const hadSW = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadSW && !reloaded && !P && !S) { reloaded = true; location.reload() } });
  navigator.serviceWorker.register("sw.js", {updateViaCache: "none"}).then(reg => {
    // iPhone keeps the app open in the background, so check for a new version each time it comes back.
    const check = async () => { reg.update().catch(() => {});
      try { const r = await fetch("version.json", {cache: "no-store"}); const v = (await r.json()).v;
        const busy = P || S || [...document.querySelectorAll("textarea")].some(t => t.value.trim());
        const n = +(sessionStorage.getItem("reloads") || 0), last = +(sessionStorage.getItem("reloadAt") || 0), recent = Date.now() - last < 60000;
        if (v && v !== APP_V && !busy && !reloaded && !(recent && n >= 2)) { reloaded = true; sessionStorage.setItem("reloads", recent ? n + 1 : 1); sessionStorage.setItem("reloadAt", Date.now()); location.reload() } } catch(e) {} };
    check();
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check() });
    window.addEventListener("pageshow", e => { if (e.persisted) check() });
    window.addEventListener("focus", check);
  }).catch(() => {});
}
}
