// "Ask Claude" button in a lesson. Opens a new Claude chat with the question, the lesson and the
// current screen already typed in. It only builds a link: no key, no server, nothing sent until you press send in Claude.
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
function prompt(q) {
  const P = window.SURV.P, s = P.steps[P.i], L = P.L || {}, about = gist(L);
  const open = !P.checked && (s.k === "q" || s.k === "s" || (s.k === "v" && s.v.k === "guess"));
  return [q.trim() || "I have a question about this lesson.", "",
    `I'm in my ${P.c.title} course${L.t ? `, lesson ${P.u+1}.${P.l+1} "${plain(L.t)}"` : ""}.`,
    about && `It covers: ${about}`,
    s.k !== "w" && `On my screen now:\n${screen()}`,
    "", "Keep it short and in plain words, and use the lesson's own example where you can.",
    open && "I haven't answered this one yet, so give me a hint, not the answer."].filter(x => x !== false && x !== undefined).join("\n");
}
const link = () => { $("askgo").href = "https://claude.ai/new?q=" + encodeURIComponent(prompt($("asktxt").value));
  document.querySelectorAll("#askq button").forEach(b => b.setAttribute("aria-pressed", b.textContent === $("asktxt").value)) };

$("askb").innerHTML = lu("circle-help", 28, 2.2);
$("askq").innerHTML = QUICK.map(q => `<button aria-pressed="false">${q}</button>`).join("");
$("askb").addEventListener("click", () => { const P = window.SURV.P; if (!P) return;
  $("askt").textContent = P.L && P.L.t ? "Ask about " + plain(P.L.t) : "Ask Claude"; $("asktxt").value = ""; $("askcopy").textContent = "Copy instead"; link(); $("askd").showModal() });
$("askq").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { $("asktxt").value = b.textContent; link() } });
$("asktxt").addEventListener("input", link);
$("askx").addEventListener("click", () => $("askd").close());
$("askd").addEventListener("click", e => { if (e.target === $("askd")) $("askd").close() });
// Escape closes only this sheet; app.js would close the whole lesson.
$("askd").addEventListener("keydown", e => { if (e.key === "Escape") e.stopPropagation() });
$("askgo").addEventListener("click", () => setTimeout(() => $("askd").close(), 300));
$("askcopy").addEventListener("click", async () => { try { await navigator.clipboard.writeText(prompt($("asktxt").value)); $("askcopy").textContent = "Copied. Paste it into Claude." } catch(e) { $("askcopy").textContent = "Couldn't copy on this device" } });
}
