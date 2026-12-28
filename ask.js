// "Ask Claude" button in a lesson: a back-and-forth chat on top of the lesson. Claude gets the lesson and
// the current screen with each question. Answers come from the claude.ai page the app runs on (window.claude).
// Where that isn't available, the chat offers a link that opens Claude with the question filled in. No key is stored here.
{
const $ = i => document.getElementById(i);
const QUICK = ["Explain it simpler", "Give me another example", "Why does this matter?"];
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
const waiting = P => { const s = P.steps[P.i]; return !P.checked && (s.k === "q" || s.k === "s" || (s.k === "v" && s.v.k === "guess")) };
// What Claude is told along with each question. The person only sees their own words.
function context(P) {
  const s = P.steps[P.i], L = P.L || {}, about = gist(L);
  return [`I'm in my ${P.c.title} course${L.t ? `, lesson ${P.u+1}.${P.l+1} "${plain(L.t)}"` : ""}.`,
    about && `It covers: ${about}`,
    s.k !== "w" && `On my screen now:\n${screen()}`,
    waiting(P) && "I haven't answered this one yet, so give me a hint, not the answer."].filter(Boolean).join("\n");
}
const STYLE = "Keep it short and in plain words, and use the lesson's own example where you can.";
const RULES = `You are a friendly tutor answering questions inside a lesson on a phone. ${STYLE} Usually 2 to 5 sentences. Plain text only: no Markdown, headings or tables. If the lesson looks wrong or you aren't sure, say so.`;

// One conversation per lesson, kept while the app is open. {role, show, content}
const chats = {};
let chat = [], busy = null, sampler;
const ready = window.claude && window.claude.use ? window.claude.use("sample").catch(() => null) : Promise.resolve(null);
ready.then(s => sampler = s);

const link = q => "https://claude.ai/new?q=" + encodeURIComponent([q, "", context(window.SURV.P), "", STYLE].join("\n"));
const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e };
const end = () => { $("askm").scrollTop = $("askm").scrollHeight };
function drawChat() {
  $("askm").replaceChildren(...chat.map(m => el("div", "msg " + m.role, m.show)));
  $("askq").hidden = chat.length > 0; end();
}
function setBusy(b) { busy = b; $("asksend").innerHTML = b ? '<i class="stop"></i>' : lu("arrow-up", 24, 2.6); $("asksend").setAttribute("aria-label", b ? "Stop" : "Send") }
async function send(q) {
  q = q.trim(); const P = window.SURV.P; if (!q || busy || !P) return;
  const mine = chat, turn = {role: "user", show: q, content: context(P) + "\n\nMy question: " + q}, url = link(q);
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

$("askb").innerHTML = lu("circle-help", 28, 2.2); setBusy(null);
$("askq").innerHTML = QUICK.map(q => `<button>${q}</button>`).join("");
$("askb").addEventListener("click", () => { const P = window.SURV.P; if (!P) return;
  if (busy) busy.abort();
  $("askt").textContent = P.L && P.L.t ? "Ask about " + plain(P.L.t) : "Ask Claude";
  const k = P.c.id + "|" + P.u + "-" + P.l; chat = chats[k] = chats[k] || []; $("askd").showModal(); drawChat() });
$("askq").addEventListener("click", e => { const b = e.target.closest("button"); if (b) send(b.textContent) });
$("askf").addEventListener("submit", e => { e.preventDefault(); busy ? busy.abort() : send($("asktxt").value) });
$("asktxt").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!busy) send($("asktxt").value) } });
$("askx").addEventListener("click", () => $("askd").close());
$("askd").addEventListener("close", () => { if (busy) busy.abort() });
$("askd").addEventListener("click", e => { if (e.target === $("askd")) $("askd").close() });
// Escape closes only this sheet; app.js would close the whole lesson.
$("askd").addEventListener("keydown", e => { if (e.key === "Escape") e.stopPropagation() });
// Keep the sheet above the phone's keyboard.
const vv = window.visualViewport;
if (vv) { const fit = () => { $("askd").style.bottom = Math.max(0, innerHeight - vv.height - vv.offsetTop) + "px"; $("askd").style.height = Math.round(vv.height * .86) + "px"; end() };
  vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); fit() }
}
