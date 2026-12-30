// Start pages: how a brand new idea is met, before anything is scored. In a course file they are pages of `p` with `nw`:
// word · hear · isit · signs · pick · scene. courses/README.md lists what each one needs. Pictures and moving scenes are in scenes.js.
window.START = (() => {
const $ = i => document.getElementById(i), att = t => String(t).replace(/<[^>]*>/g, "").replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const R = {}; let S = null; // the page that is open

// ---------- the phone's own voice; quiet when lesson sounds are off ----------
R.hush = () => { try { speechSynthesis.cancel() } catch(e) {} };
R.say = t => { R.hush(); if (!RW.on() || !t) return; try { RW.wake(); const u = new SpeechSynthesisUtterance(String(t).replace(/<[^>]*>/g, "").replace(/capex/gi, "cap ex")); u.lang = "en-US"; u.rate = .95; speechSynthesis.speak(u) } catch(e) {} };
const spk = t => `<button class="spk" data-say="${att(t)}" aria-label="Hear it">${lu("volume-2",20,2.2)}</button>`;

// ---------- pictures: a name from PICS, or a photo as [id, tip, photographer, license] ----------
const pic = p => Array.isArray(p) ? `<img class="im ph" src="photos/${p[0]}.jpg" alt="" onerror="this.style.visibility='hidden'">` : `<svg class="im" viewBox="0 0 160 120" aria-hidden="true">${PICS[p]}</svg>`;
const creds = (k, list) => { const P = list.filter(Array.isArray); return P.length ? `<p class="cred">${P.length > 1 ? "Photos" : "Photo"}: ${P.map(k.credit).join("; ")}, cropped</p>` : "" };
const tag = t => t ? `<span class="newt">${t}</span>` : "";

// ---------- pages where you choose, then check ----------
function choose(b, k, o) { const pg = S.p; // data-k is the place in the course file, so the shown order can change
  k.foot("", "", "Check", false); S.tap = e => { const x = e.target.closest("[data-k]"); if (!x || S.done) return; S.sel = +x.dataset.k; b.querySelectorAll("[data-k]").forEach(y => y.classList.toggle("sel", y === x)); R.say(x.dataset.v); k.foot("", "", "Check") };
  S.go = () => { S.done = 1; const ok = S.sel === pg.a; b.querySelectorAll("[data-k]").forEach(y => { y.disabled = true; y.classList.remove("sel"); if (+y.dataset.k === pg.a) y.classList.add("ok"); else if (+y.dataset.k === S.sel) y.classList.add("no") });
    if (ok) k.good(b.querySelector(`[data-k="${pg.a}"]`)); else k.missed(); k.foot(ok ? "ok" : "no", pg.f[S.sel]); S.go = null } }
const cards = (pg, k, wide) => `<div class="cs ${wide ? "wide" : ""}">${k.mix(pg.o.map((x, i) => x.n || " " + i)).map(i => { const x = pg.o[i]; return `<button class="pcd" data-k="${i}" data-v="${att(x.n ? x.n + ". " + (x.s || "") : "")}" ${x.n ? "" : `aria-label="${att(x.alt)}"`}>${pic(x.p)}${x.n ? `<b>${x.n}</b>` : ""}${x.s ? `<small>${x.s}</small>` : ""}</button>` }).join("")}</div>`;
const K = {
  word(b, k, p) { b.innerHTML = `${tag(p.tag || "New word")}${spk(p.w + ". " + p.x)}<h2>${p.q}</h2><p class="cl">${p.x}</p>${cards(p, k)}${creds(k, p.o.map(x => x.p))}`; choose(b, k) },
  pick(b, k, p) { b.innerHTML = `<h2>${p.q} ${spk(p.q)}</h2>${cards(p, k, 1)}${creds(k, p.o.map(x => x.p))}`; choose(b, k) },
  hear(b, k, p) { b.innerHTML = `<h2>Hear it used ${spk(p.say)}</h2><div class="sayb">${pic(p.p)}<p>${p.line.replace(/\[\[(.+?)\]\]/, (_, w) => `<button class="wd" data-say="${att(p.w)}">${w}</button>`)}</p></div><p class="cl">${p.q}</p><div class="opts">${k.mix(p.o).map(i => `<button class="opt" data-k="${i}" data-v="${att(p.o[i])}">${p.o[i]}</button>`).join("")}</div>`; choose(b, k) },
  isit(b, k, p) { let n = 0; const g = [];
    const show = () => { const x = p.o[n]; S.done = 0; k.part(n / p.o.length); k.foot("", "", null);
      b.innerHTML = `<h2>${p.q}</h2><div class="one">${pic(x.p)}<b>${x.n}</b><small>${x.s}</small></div><div class="opts two">${[p.yes, p.no].map((t, i) => `<button class="opt" data-k="${i}">${t}</button>`).join("")}</div><div class="dots" aria-hidden="true">${p.o.map((_, i) => `<i class="${i < g.length ? g[i] ? "g" : "b" : ""}"></i>`).join("")}</div>`; if (n) R.say(x.n) };
    S.tap = e => { const x = e.target.closest("[data-k]"); if (!x || S.done) return; S.done = 1; const it = p.o[n], a = it.ok ? 0 : 1, ok = +x.dataset.k === a; g.push(ok);
      b.querySelectorAll("[data-k]").forEach((y, i) => { y.disabled = true; if (i === a) y.classList.add("ok"); else if (y === x) y.classList.add("no") }); b.querySelectorAll(".dots i")[n].className = ok ? "g" : "b";
      if (ok) k.good(x); else k.missed(); n++; if (n === p.o.length) { const d = b.querySelector(".dots"); d.insertAdjacentHTML("afterend", `<div class="rule">${p.rule}</div>`); d.nextSibling.scrollIntoView({block:"end"}) }
      k.foot(ok ? "ok" : "no", ok ? "" : it.ok ? p.y : p.n); S.go = n < p.o.length ? () => { S.go = null; show() } : null }; show() },
  signs(b, k, p) { const seen = new Set(), all = p.dots.length;
    b.innerHTML = `<h2>${p.q}</h2><div class="sg">${pic(p.p)}${p.dots.map((d, i) => `<button class="dt" data-k="${i}" style="left:${d[0]}%;top:${d[1]}%" aria-label="Sign ${i+1}"></button>`).join("")}</div><div class="lab"><b>Tap ${all === 2 ? "both" : "all " + all} dots</b>Each one is a sign to look for.</div>${creds(k, [p.p])}`; k.foot("", "", "0 of " + all, false);
    S.tap = e => { const x = e.target.closest("[data-k]"); if (!x) return; const d = p.dots[+x.dataset.k]; x.classList.add("on"); seen.add(x.dataset.k); b.querySelector(".lab").innerHTML = `<b>${d[2]}</b>${d[3]}`; R.say(d[2] + ". " + d[3]); k.part(seen.size / all); k.foot("", "", seen.size < all ? seen.size + " of " + all : "Continue", seen.size === all) } },
  scene(b, k, p) { SCENE[p.id](b, {...k, say: R.say, spk, next: null, then: f => S.go = f, good: el => k.good(el)}) }
};
R.open = (p, b, k) => { S = {p, k, sel:null, done:0, go:null, tap:null}; b.classList.add("start"); b.scrollTop = 0; K[p.nw](b, k, p) };
R.tap = e => { const s = e.target.closest("[data-say]"); if (s) { R.say(s.dataset.say); return } if (S && S.tap) S.tap(e) };
R.next = () => { if (S.go) S.go(); else { S.k.next() } };
// the Check button would be right: lets an iPhone buzz
R.ready = () => !!S && !S.done && S.go && S.sel != null && S.sel === S.p.a;

// ---------- what a scored question can show above it: tag, sit (the situation), two pictures, or a photo ----------
R.top = q => !q.tag ? "" : `${tag(q.tag)}${q.sit ? `<h2>${q.sit}</h2>` : ""}${q.two ? `<div class="twop">${q.two.map(([p, n, s]) => `<div>${pic(p)}<b>${n}</b><small>${s}</small></div>`).join("")}</div>` : ""}${q.photo ? `<div class="sg">${pic(q.photo)}${q.ring ? `<i class="rg" style="left:${q.ring[0]}%;top:${q.ring[1]}%"></i><em>${q.ring[2]}</em>` : ""}</div><p class="cred">Photo: ${q.photo[2]}, ${q.photo[3]}, cropped</p>` : ""}`;
R.shown = q => { if (q.ring) document.querySelector("#lbody .sg").classList.add("s") };
return R })();
