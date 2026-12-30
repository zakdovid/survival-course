// Words you can tap. A word in a course's `terms` gets a faint squiggle wherever the course uses it after defining it,
// and a tap shows its meaning in a bubble. app.js says where the learner is; courses/README.md says how to add a word.
window.WORDS = (() => {
const $ = i => document.getElementById(i), low = t => String(t).replace(/<[^>]*>/g, "").replace(/’/g, "'").toLowerCase().trim();
const att = t => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const memo = {};
// Courses that underline words on their own. Elsewhere only a hand-written [[word]] can be tapped.
const ON = ["real-estate"];

// ---------- a course's list: {word: {key, x: meaning, at: [unit, lesson, page] or null}} ----------
// The place is the page that introduces the word (`nw:"word"` or `pt`), or the lesson named in `at`.
function list(c) { if (memo[c.id]) return memo[c.id]; const T = {}, F = {};
  for (const [k, v] of Object.entries(c.terms || {})) { const o = typeof v === "string" ? {x:v} : v, key = low(k); T[key] = {key, x:o.x, at:null, also:(o.also || []).map(low), t:o.at} }
  if (ON.includes(c.id)) c.modules.forEach((m, u) => m.L.forEach((L, l) => {
    for (const w of Object.values(T)) if (!w.at && w.t === L.t) w.at = [u, l, Infinity];
    (L.p || []).forEach((p, i) => { for (const n of [p.nw === "word" && p.w, ...(p.st ? p.st.x.map(b => b.pt && b.pt[0]) : [])]) { const w = n && T[low(n)]; if (w && !w.at && !w.t) w.at = [u, l, i] } }) }));
  // every spelling that counts as the word, longest first, so "seller's agent" wins over "agent"
  for (const w of Object.values(T)) for (const f of [w.key, ...w.also]) for (const s of [f, f + "s", f.replace(/y$/, "ies"), /(s|x|ch|sh)$/.test(f) ? f + "es" : f]) F[s] = F[s] || w.key;
  const re = Object.keys(F).sort((a, b) => b.length - a.length).map(s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "['’]").replace(/ /g, "\\s+"));
  return memo[c.id] = {T, F, re: re.length ? new RegExp("(?:" + re.join("|") + ")(?![\\w-])", "gi") : null} }

// ---------- the squiggle ----------
const mark = (key, text) => `<u class="term-h" role="button" tabindex="0" data-term="${att(key)}">${text}</u>`; // not a span: many boxes style their spans
// Underlines the first use of each word in `box` that `ok` lets through. Never inside something else you can tap.
function under(box, c, ok) { const {T, F, re} = list(c); if (!re) return;
  const had = new Set([...box.querySelectorAll("[data-term]")].map(x => x.dataset.term)), w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), N = []; while (w.nextNode()) N.push(w.currentNode);
  for (const n of N) { if (n.parentNode.closest("button,a,summary,textarea,svg,[data-term],.pt b,.newt,.cred,.srcbox,.labv")) continue;
    let from = 0, out = null; const t = n.data;
    for (const m of t.matchAll(re)) { const k = F[low(m[0]).replace(/\s+/g, " ")]; if (!k || /[\w-]/.test(t[m.index - 1] || " ") || had.has(k) || !ok(T[k])) continue; had.add(k);
      out = out || document.createDocumentFragment(); out.append(t.slice(from, m.index)); const s = document.createElement("template"); s.innerHTML = mark(k, ""); s.content.firstChild.textContent = m[0]; out.append(s.content); from = m.index + m[0].length }
    if (out) { out.append(t.slice(from)); n.replaceWith(out) } } }
const after = (a, b) => { for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i]; return false };
// Would the meaning give away the answer to a question that hasn't been answered yet?
const tells = (w, q) => { if (!q || !q.o || q.a == null || typeof q.o[q.a] !== "string") return false; const an = low(q.o[q.a]), A = an.match(/[\w$%]{3,}/g) || [an], x = low(w.x + " " + w.key); return A.filter(y => x.includes(y)).length * 2 >= A.length };

// ---------- the bubble ----------
let B = null; // {c, el: the word it points at, path: words opened inside it, num}
const shut = back => { if (!B) return; const el = B.el; B = null; $("defb").remove(); el.classList.remove("on"); if (back && el.isConnected) el.focus({preventScroll:true}) };
function show() { const {T} = list(B.c), key = B.path[B.path.length - 1], w = T[key]; let d = $("defb");
  if (!d) { d = document.createElement("div"); d.id = "defb"; d.setAttribute("role", "dialog"); document.body.append(d) }
  d.setAttribute("aria-label", "Meaning of " + key);
  d.innerHTML = `<div class="dh">${B.path.length > 1 ? `<button data-dback aria-label="Back to ${att(B.path[B.path.length - 2])}">${lu("chevron-left",20,2.6)}</button>` : ""}<b>${key[0].toUpperCase() + key.slice(1)}</b></div><p>${w.x}</p>${w.at ? `<small>From lesson ${B.num(w.at[0], w.at[1])}</small>` : ""}<i></i>`;
  under(d.querySelector("p"), B.c, y => y.key !== key && y.at); place() }
function place() { const d = $("defb"), R = [...B.el.getClientRects()].filter(x => x.width), W = Math.min(340, innerWidth - 24); d.style.width = W + "px";
  if (!R.length) return; const h = d.offsetHeight, first = R[0], last = R[R.length - 1]; // a word can run over two lines
  const up = last.bottom + h + 20 > innerHeight && first.top - h - 14 > 0, r = up ? first : last, mid = r.left + r.width / 2, left = Math.max(12, Math.min(innerWidth - 12 - W, mid - W / 2));
  d.classList.toggle("up", up); d.style.left = left + "px"; d.style.top = (up ? r.top - h - 12 : r.bottom + 12) + "px"; d.style.setProperty("--ax", Math.max(18, Math.min(W - 18, mid - left)) + "px") }
// Runs before the lesson's own taps, so looking up a word never picks an answer.
function wire(course, num) {
  const tap = e => { const t = e.target.closest && e.target.closest("[data-term]"), bk = e.target.closest && e.target.closest("[data-dback]");
    if (bk && B) { B.path.pop(); show() }
    else if (t) { const c = course(), inB = B && $("defb").contains(t); if (!list(c).T[t.dataset.term]) return;
      if (inB) { B.path.push(t.dataset.term); show() }
      else { const same = B && B.el === t; shut(); if (!same) { B = {c, el:t, path:[t.dataset.term], num}; t.classList.add("on"); show() } } }
    else { if (B && !$("defb").contains(e.target)) shut(); return }
    e.preventDefault(); e.stopPropagation() };
  document.addEventListener("click", tap, true);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && B) { e.stopImmediatePropagation(); shut(1) } else if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest("[data-term]")) tap(e) }, true);
  document.addEventListener("scroll", () => { if (!B) return; const r = B.el.getBoundingClientRect(); if (!B.el.isConnected || r.bottom < 60 || r.top > innerHeight) shut(); else place() }, {capture:true, passive:true}); addEventListener("resize", () => shut()) }

// ---------- the Words page of a course ----------
const all = c => Object.values(list(c).T).filter(w => w.at).sort((a, b) => a.key < b.key ? -1 : 1);
function page(box, c, num) { box.innerHTML = all(c).map(w => `<div class="wdr"><h3>${w.key[0].toUpperCase() + w.key.slice(1)}<em>${num(w.at[0], w.at[1])}</em></h3><p data-w="${att(w.key)}">${w.x}</p></div>`).join("");
  box.querySelectorAll("p").forEach(p => under(p, c, y => y.key !== p.dataset.w && y.at)) }
return {mark: t => mark(low(t), t), under, after, tells, wire, all, page, shut} })();
