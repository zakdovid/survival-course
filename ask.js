// "Ask Claude" button in a lesson, an open article or the news feed: a back-and-forth chat on top of it. Claude gets
// what is open and the current screen with each question. Answers come from the claude.ai page the app runs on (window.claude).
// Where that isn't available, the chat offers a link that opens Claude with the question filled in. No key is stored here.
{
const $ = i => document.getElementById(i);
const QUICK = ["Explain it simpler", "Give me another example", "Why does this matter?"];
const NEWSQ = ["What does it say?", "Why does it matter?", "How solid is it?"];
const cut = (t, n) => t.length > n ? t.slice(0, n).trimEnd() + "…" : t;
const plain = t => new DOMParser().parseFromString(String(t), "text/html").body.textContent;

// What the lesson covers, in a line or two, from whichever kind of lesson it is.
function gist(L) {
  const x = L.v ? L.v.flatMap(v => v.k === "steps" ? v.x.map(b => b[1]) : v.k === "terms" ? v.x.map(t => t[0]) : v.k === "big" ? [v.big] : [])
    : L.c ? L.c.map(c => c.h) : L.sc ? [L.sc.intro] : L.do ? L.do.x : [];
  return cut(x.map(plain).join("; "), 400);
}
// The text showing right now. Hidden steps, unflipped cards and closed notes are left out.
function screen() {
  const b = $("lbody"), more = b.querySelector(".extras");
  let t = b.innerText; if (more && more.innerText) t = t.replace(more.innerText, "");
  return cut((t + "\n" + $("fb").innerText).replace(/\s*\n\s*/g, "\n").trim(), 600);
}
// The part of the open article that is on screen.
function reading() {
  const box = $("rbody").getBoundingClientRect();
  return cut([...$("rbody").querySelectorAll("p,h3,tr")].filter(p => { const r = p.getBoundingClientRect(); return r.height && r.bottom > box.top + 20 && r.top < box.bottom - 80 }).map(p => p.innerText).join("\n"), 900);
}
const waiting = P => { const s = P.steps[P.i]; return !P.checked && (s.k === "q" || s.k === "s" || (s.k === "v" && s.v.k === "guess")) };
// What Claude is told along with each question. The person only sees their own words.
function lessonContext(P) {
  const s = P.steps[P.i], L = P.L || {}, about = gist(L);
  return [`I'm in my ${P.c.title} course${L.t ? `, lesson ${P.u+1}.${P.l+1} "${plain(L.t)}"` : ""}.`,
    about && `It covers: ${about}`,
    s.k !== "w" && `On my screen now:\n${screen()}`,
    waiting(P) && "I haven't answered this one yet, so give me a hint, not the answer."].filter(Boolean).join("\n");
}
// An article that opens on its own site: Claude gets the headline, the link and the short notes kept in feed.js.
const itemContext = N => [`I'm asking about a news article: "${N.t}" (${N.by}, ${N.d}). ${N.url}`, `Notes on it, not its full text: ${N.about || N.what + " " + N.why}`].join("\n");
const articleContext = R => [`I'm reading an article: "${plain(R.t)}" ${R.url}`, `Its summary: ${cut(plain(R.x[0][1]), 1800)}`, `On my screen now:\n${reading()}`].join("\n");
let item = null; // article in the feed that the chat was opened for
// Whatever is on top: an open article, one in the feed, or a lesson. `key` keeps one conversation for each.
function here() {
  const {P, R} = window.SURV;
  if (R) return {key: "read|" + R.url, title: "Ask about this article", quick: NEWSQ, context: articleContext(R)};
  if (item) return {key: "news|" + item.id, title: item.t, quick: NEWSQ, context: itemContext(item)};
  if (P) return {key: P.c.id + "|" + P.u + "-" + P.l, title: P.L && P.L.t ? "Ask about " + plain(P.L.t) : "Ask Claude", quick: QUICK, context: lessonContext(P)};
  return null;
}
const STYLE = "Keep it short and in plain words, and use the example on the screen where you can.";
const RULES = `You are a friendly tutor answering questions about a lesson or article on a phone. ${STYLE} Usually 2 to 5 sentences. Plain text only: no Markdown, headings or tables. You only see the part included here, so if the answer isn't in it, say that and answer from what you know. If something looks wrong or you aren't sure, say so.`;

// One conversation per lesson or article, kept while the app is open. {role, show, content}
const chats = {};
let chat = [], busy = null, sampler;
const ready = window.claude && window.claude.use ? window.claude.use("sample").catch(() => null) : Promise.resolve(null);
ready.then(s => sampler = s);

const link = (q, about) => "https://claude.ai/new?q=" + encodeURIComponent([q, "", about, "", STYLE].join("\n"));
const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e };
const end = () => { $("askm").scrollTop = $("askm").scrollHeight };
function drawChat() {
  $("askm").replaceChildren(...chat.map(m => el("div", "msg " + m.role, m.show)));
  $("askq").hidden = chat.length > 0; end();
}
function setBusy(b) { busy = b; $("asksend").innerHTML = b ? '<i class="stop"></i>' : lu("arrow-up", 24, 2.6); $("asksend").setAttribute("aria-label", b ? "Stop" : "Send") }
async function send(q) {
  q = q.trim(); const at = here(); if (!q || busy || !at) return;
  const mine = chat, turn = {role: "user", show: q, content: at.context + "\n\nMy question: " + q}, url = link(q, at.context);
  mine.push(turn); drawChat(); $("asktxt").value = "";
  const out = el("div", "msg assistant wait", "Thinking…"); $("askm").append(out); end();
  const stop = new AbortController(); setBusy(stop);
  const fail = (text, back) => { mine.splice(mine.indexOf(turn), 1); out.className = "msg note"; out.textContent = text + " ";
    if (back) { const a = el("a", "", "Ask in the Claude app"); a.href = url; a.target = "_blank"; a.rel = "noopener"; out.append(a) } if (!$("asktxt").value) $("asktxt").value = q };
  try {
    const s = sampler || await ready;
    if (stop.signal.aborted) return fail("Stopped.");
    if (!s) return fail("Chat isn't available here.", true);
    const msgs = mine.map((m, i) => ({role: m.role, content: i ? m.content : RULES + "\n\n" + m.content}));
    const r = await s(msgs, {signal: stop.signal, cache: false, onText: ({text}) => { out.classList.remove("wait"); out.textContent = text; end() }});
    const text = r.text.replace(/\*\*/g, "").trim();
    out.className = "msg assistant"; out.textContent = text; mine.push({role: "assistant", show: text, content: text});
  } catch (e) {
    const part = e && e.text;
    if (stop.signal.aborted && part) { out.className = "msg assistant"; out.textContent = part; mine.push({role: "assistant", show: part, content: part}) }
    else if (stop.signal.aborted) fail("Stopped.");
    else if (e && e.code === "not_granted") fail("Claude wasn't allowed to answer here.", true);
    else if (e && e.code === "rate_limited") fail("You've hit your Claude limit for now. Try again later.");
    else fail("That didn't go through. Try again.", true);
  } finally { setBusy(null); end() }
}

setBusy(null);
for (const b of document.querySelectorAll(".askb")) { b.innerHTML = lu("circle-help", 28, 2.2); b.addEventListener("click", openChat) }
document.addEventListener("click", e => { const b = e.target.closest("[data-ask]"); if (b) { item = window.SURV.FEED.find(x => x.id === b.dataset.ask); openChat() } });
function openChat() {
  const at = here(); if (!at) return;
  if (busy) busy.abort();
  $("askt").textContent = at.title; $("askq").innerHTML = at.quick.map(q => `<button>${q}</button>`).join("");
  chat = chats[at.key] = chats[at.key] || []; $("askd").showModal(); drawChat();
}
$("askq").addEventListener("click", e => { const b = e.target.closest("button"); if (b) send(b.textContent) });
$("askf").addEventListener("submit", e => { e.preventDefault(); busy ? busy.abort() : send($("asktxt").value) });
$("asktxt").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!busy) send($("asktxt").value) } });
$("askx").addEventListener("click", () => $("askd").close());
$("askd").addEventListener("close", () => { item = null; if (busy) busy.abort() });
$("askd").addEventListener("click", e => { if (e.target === $("askd")) $("askd").close() });
// Escape closes only this sheet; app.js would close the whole lesson.
$("askd").addEventListener("keydown", e => { if (e.key === "Escape") e.stopPropagation() });
// Keep the sheet above the phone's keyboard.
const vv = window.visualViewport;
if (vv) { const fit = () => { $("askd").style.bottom = Math.max(0, innerHeight - vv.height - vv.offsetTop) + "px"; $("askd").style.height = Math.round(vv.height * .86) + "px"; end() };
  vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); fit() }
}
