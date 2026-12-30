// Drawings and small working models used by start pages (start.js explains how a course file asks for them).
// ART: flat pictures, by name. SCENE: things that move when tapped, by name. Each scene gets the page body and a kit:
// say(text), foot(class, text, button label, on), part(0 to 1), next(), good(el), missed().
window.PICS = {
oven:'<ellipse cx="80" cy="112" rx="58" ry="5" fill="#0001"/><rect x="28" y="12" width="104" height="98" rx="10" fill="#d9dee5"/><rect x="28" y="12" width="104" height="24" rx="10" fill="#aeb7c2"/><circle cx="46" cy="24" r="5" fill="#fff"/><circle cx="64" cy="24" r="5" fill="#fff"/><rect x="96" y="19" width="26" height="10" rx="3" fill="#26884a"/><rect x="40" y="50" width="80" height="48" rx="8" fill="#3a2a20"/><rect x="46" y="56" width="68" height="36" rx="5" fill="#ff9d2e"/><ellipse cx="66" cy="81" rx="15" ry="9" fill="#c9792b"/><ellipse cx="96" cy="81" rx="15" ry="9" fill="#c9792b"/><path d="M58 79l5-4m3 5 5-4m17 3 5-4m3 5 5-4" stroke="#f3c07c" stroke-width="2.500"/><rect x="46" y="42" width="68" height="5" rx="2" fill="#6d7784"/>',
flour:'<ellipse cx="80" cy="112" rx="50" ry="5" fill="#0001"/><path d="M48 26q32-10 64 0l6 78q-38 12-76 0z" fill="#f4e3c3"/><path d="M48 26q32-10 64 0l-3 12q-29-7-58 0z" fill="#dcc294"/><path d="M80 90V58m0 10-11-9m11 9 11-9M80 80l-12-9m12 9 12-9" stroke="#d08a2a" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="122" cy="107" rx="20" ry="6" fill="#fff" stroke="#eadfc9" stroke-width="2"/>',
pay:'<ellipse cx="80" cy="112" rx="50" ry="5" fill="#0001"/><path d="M50 110q0-32 30-32t30 32z" fill="#fff" stroke="#d5dae0" stroke-width="3"/><circle cx="80" cy="56" r="20" fill="#f1bd92"/><path d="M60 44q-10-26 20-28 30 2 20 28z" fill="#fff" stroke="#d5dae0" stroke-width="3"/><circle cx="73" cy="57" r="2.500" fill="#1c1c1f"/><circle cx="87" cy="57" r="2.500" fill="#1c1c1f"/><path d="M73 65q7 6 14 0" stroke="#1c1c1f" stroke-width="2.500" fill="none" stroke-linecap="round"/><rect x="98" y="76" width="46" height="27" rx="4" fill="#57b36c"/><circle cx="121" cy="89.500" r="8" fill="#c9f0d2"/>',
bill:'<ellipse cx="80" cy="112" rx="44" ry="5" fill="#0001"/><path d="M46 10h68v98l-11-7-11 7-12-7-12 7-11-7-11 7z" fill="#fff" stroke="#d5dae0" stroke-width="3"/><path d="M84 22 66 50h13l-5 22 20-30H81z" fill="#ffb02e"/><path d="M60 82h40M60 91h26" stroke="#aeb7c2" stroke-width="5" stroke-linecap="round"/>',
van:'<ellipse cx="80" cy="104" rx="66" ry="5" fill="#0001"/><path d="M14 36q0-8 8-8h78v62H14z" fill="#4d9bff"/><path d="M100 42h22q6 0 9 6l13 20v22h-44z" fill="#2f7fe6"/><path d="M107 50h13l11 18h-24z" fill="#dff0ff"/><circle cx="44" cy="92" r="13" fill="#2b2f38"/><circle cx="44" cy="92" r="5" fill="#d9dee5"/><circle cx="118" cy="92" r="13" fill="#2b2f38"/><circle cx="118" cy="92" r="5" fill="#d9dee5"/><ellipse cx="56" cy="58" rx="22" ry="12" fill="#f0b15e"/><path d="m44 56 7-5m4 7 7-5" stroke="#c9792b" stroke-width="3"/>',
milk:'<ellipse cx="80" cy="112" rx="34" ry="5" fill="#0001"/><path d="M54 40 66 18h28l12 22v68H54z" fill="#fff" stroke="#c5d6ea" stroke-width="3"/><path d="M54 40 66 18h28l12 22z" fill="#4d9bff"/><path d="M54 74q13-10 26 0t26 0v34H54z" fill="#4d9bff"/>',
roof:'<ellipse cx="80" cy="112" rx="62" ry="5" fill="#0001"/><rect x="34" y="56" width="92" height="54" fill="#ffe6c2"/><path d="M80 10 14 60h132z" fill="#d94f35"/><path d="M42 48h76M56 36h48M70 24h20" stroke="#f08d75" stroke-width="4"/><rect x="68" y="76" width="24" height="34" rx="3" fill="#2f7fe6"/><rect x="42" y="68" width="18" height="16" fill="#dff0ff"/><rect x="100" y="68" width="18" height="16" fill="#dff0ff"/>',
rent:'<ellipse cx="80" cy="112" rx="52" ry="5" fill="#0001"/><rect x="34" y="20" width="92" height="88" rx="9" fill="#fff" stroke="#d5dae0" stroke-width="3"/><path d="M34 42V29q0-9 9-9h74q9 0 9 9v13z" fill="#ff6b4a"/><path d="M56 12v16m48-16v16" stroke="#1c1c1f" stroke-width="5" stroke-linecap="round"/><circle cx="66" cy="72" r="11" fill="none" stroke="#ffb02e" stroke-width="7"/><path d="M77 72h30v11M95 72v9" stroke="#ffb02e" stroke-width="7" fill="none"/>',
kettle:'<path d="M46 44h58l8 60H38z" fill="#d94f35"/><path d="M104 54q28 0 16 34" stroke="#2b2f38" stroke-width="9" fill="none"/><path d="M46 52 28 44l4 18 12 10z" fill="#b83a24"/><rect x="60" y="32" width="30" height="12" rx="6" fill="#2b2f38"/>',
heat:'<rect x="34" y="28" width="92" height="74" rx="10" fill="#d9dee5"/><path d="M50 42v46m15-46v46m15-46v46m15-46v46m15-46v46" stroke="#ff6b4a" stroke-width="8" stroke-linecap="round"/><path d="M44 102v10m72-10v10" stroke="#2b2f38" stroke-width="7"/>',
mail:'<ellipse cx="80" cy="108" rx="52" ry="5" fill="#0001"/><rect x="34" y="34" width="92" height="66" rx="8" fill="#4b93dd"/><path d="m38 40 42 32 42-32" stroke="#fff" stroke-width="7" fill="none" stroke-linejoin="round"/>',
tooth:'<ellipse cx="80" cy="112" rx="34" ry="5" fill="#0001"/><path d="M53 24c14-8 17 2 27 2s13-10 27-2c19 12 6 36 2 45-3 9-4 38-12 38s-6-24-17-24-9 24-17 24-9-29-12-38c-4-9-17-33 2-45z" fill="#63c1b5"/>',
bus:'<ellipse cx="80" cy="104" rx="62" ry="5" fill="#0001"/><rect x="22" y="32" width="116" height="60" rx="10" fill="#ffc23d"/><path d="M32 43h27v20H32zM66 43h27v20H66zM100 43h27v20h-27z" fill="#fff"/><circle cx="50" cy="94" r="11" fill="#2b2f38"/><circle cx="110" cy="94" r="11" fill="#2b2f38"/>',
forsale:'<ellipse cx="80" cy="113" rx="42" ry="4" fill="#0001"/><path d="M36 10v102M36 20h86" stroke="#8b95a1" stroke-width="7" stroke-linecap="round"/><rect x="50" y="32" width="74" height="52" rx="5" fill="#d9432a"/><path d="M62 47h50M62 58h34M62 70h42" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
signed:'<ellipse cx="80" cy="114" rx="42" ry="4" fill="#0001"/><rect x="42" y="8" width="76" height="102" rx="6" fill="#fff" stroke="#d5dae0" stroke-width="3"/><path d="M54 26h52M54 40h52M54 54h34" stroke="#c4cad2" stroke-width="5" stroke-linecap="round"/><path d="M54 90c8-18 13-18 12-4 6-14 12-12 11 0 7-8 14-6 28-4" stroke="#2f7fe6" stroke-width="5" fill="none" stroke-linecap="round"/>',
coffee:'<ellipse cx="80" cy="110" rx="48" ry="5" fill="#0001"/><path d="M42 44h66v36q0 24-24 24H66q-24 0-24-24z" fill="#2f7fe6"/><path d="M108 54h9q13 0 13 13t-13 13h-9" stroke="#2f7fe6" stroke-width="8" fill="none"/><path d="M62 32q-7-8 0-16M80 32q-7-8 0-16M98 32q-7-8 0-16" stroke="#aeb7c2" stroke-width="5" fill="none" stroke-linecap="round"/>',
agent:'<ellipse cx="80" cy="113" rx="46" ry="5" fill="#0001"/><path d="M42 112c0-34 14-48 38-48s38 14 38 48z" fill="#d9432a"/><path d="m70 65 10 14 10-14-10-3z" fill="#fff"/><circle cx="80" cy="42" r="24" fill="#f4c9a0"/><path d="M55 42C52 6 108 6 105 42 97 28 71 25 55 42z" fill="#2b2b33"/><circle cx="72" cy="46" r="2.500" fill="#1c1c1f"/><circle cx="88" cy="46" r="2.500" fill="#1c1c1f"/><path d="M73 54q7 6 14 0" stroke="#1c1c1f" stroke-width="2.500" fill="none"/>',
sideL:'<rect x="8" y="16" width="144" height="88" rx="12" fill="#ffefc4"/><path d="M34 74h46" stroke="#ff7a3d" stroke-width="9"/><circle cx="34" cy="58" r="16" fill="#2f7fd1"/><circle cx="80" cy="58" r="16" fill="#d9432a"/><circle cx="126" cy="58" r="16" fill="#c9ced6"/>',
sideR:'<rect x="8" y="16" width="144" height="88" rx="12" fill="#ffefc4"/><path d="M80 74h46" stroke="#ff7a3d" stroke-width="9"/><circle cx="34" cy="58" r="16" fill="#c9ced6"/><circle cx="80" cy="58" r="16" fill="#d9432a"/><circle cx="126" cy="58" r="16" fill="#15857c"/>',
sideB:'<rect x="8" y="16" width="144" height="88" rx="12" fill="#ffefc4"/><path d="M34 74h92" stroke="#ff7a3d" stroke-width="9"/><circle cx="34" cy="58" r="16" fill="#2f7fd1"/><circle cx="80" cy="58" r="16" fill="#d9432a"/><circle cx="126" cy="58" r="16" fill="#15857c"/>',
dry:'<circle cx="68" cy="48" r="28" fill="#2f7fe6"/><path d="M90 32h40v32H90z" fill="#2563c0"/><path d="m58 72 12 38h18L80 72z" fill="#2563c0"/><circle cx="68" cy="48" r="11" fill="#bfe0ff"/>'
};
// Bigger pictures for idea pages (`pic:{art:"name", alt}`), 340 by 186. People and an agent in the middle.
window.SKETCH = (() => {
const man = (x, c, h, t) => `<g transform="translate(${x} 92)"><path d="M-26 62c0-26 10-38 26-38s26 12 26 38z" fill="${c}"/><path d="M8 25c11 4 18 15 18 37H12z" fill="#0002"/><circle cy="6" r="17" fill="#f4c9a0"/><path d="M-18 6C-20-20 20-20 18 6 12-4-6-6-18 6z" fill="${h}"/></g><text x="${x}" y="172">${t}</text>`;
const bub = (x, w, t, c = "#fff") => `<rect x="${x-w/2}" y="24" width="${w}" height="26" rx="13" fill="${c}"/><text x="${x}" y="42">${t}</text>`;
const arr = (a, b, c = "#1c1c1f") => `<path d="M${a} 104H${b}" stroke="${c}" stroke-width="5"/><path d="M${b} 95L${b + (b > a ? 13 : -13)} 104L${b} 113z" fill="${c}"/>`;
const wall = x => `<path d="M${x} 60v84" stroke="#c62f1f" stroke-width="7"/>`, rope = (a, b) => `<path d="M${a} 138H${b}" stroke="#ff7a3d" stroke-width="9"/>`;
const set = (ropes, x) => `<rect width="340" height="186" rx="18" fill="#ffefc4"/><path d="M0 152h340v16a18 18 0 0 1-18 18H18a18 18 0 0 1-18-18z" fill="#ffd9a0"/>${ropes}${man(52,"#2f7fd1","#3a3a44","You, buying")}${man(170,"#d9432a","#2b2b33","Rob, the agent")}${man(288,"#15857c","#c9762c","Maya, selling")}${x}`;
const one = rope(190, 268), two = rope(72, 268);
return {
  "agent-seller": set(one, `<text x="229" y="56">Rob works for Maya</text>`),
  "agent-tells": set(one, bub(54,86,"$500,000") + arr(84,130) + arr(204,248) + bub(276,108,"She knows now","#ffd166")),
  "agent-secret": set(one, bub(272,120,"$20,000 less") + arr(256,214) + wall(110) + bub(106,72,"Private","#ffc9bf")),
  "agent-honest": set(one, bub(150,150,"The basement floods") + arr(136,96,"#1f7a41")),
  "dual": set(two, `<text x="170" y="56">Rob works for both of you</text>`),
  "dual-secret": set(two, bub(54,92,"Your limit") + bub(286,92,"Her limit") + arr(84,130) + arr(256,214) + bub(170,96,"Stays here","#ffc9bf"))
} })();
window.SCENE = (() => {
const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
// a part of a drawing that works like a button, with a finger or a keyboard
const press = (g, f) => { g.onclick = f; g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f() } } };
const lab = (b, t, x) => { $(".lab", b).innerHTML = (t ? `<b>${t}</b>` : "") + x };

// ---------- the toilet ----------
const toilet = (o = {}) => `<svg class="to" viewBox="0 0 344 338" role="img" aria-label="${o.open?'A toilet with the front of the tank removed':'A toilet'}">
<defs><clipPath id="tk"><path d="M62 30h220v140q0 12-12 12H74q-12 0-12-12z"/></clipPath></defs>
<path d="M112 250q4 44 26 58l-8 22h84l-8-22q22-14 26-58z" fill="#e3e9ef"/><path d="M78 226q0 66 94 66t94-66z" fill="#f4f7fa"/>
<ellipse cx="172" cy="226" rx="102" ry="23" fill="#fff" stroke="#c9d2db" stroke-width="3"/><ellipse cx="172" cy="228" rx="78" ry="15" fill="#d5dee6"/><ellipse class="bw mv" cx="172" cy="231" rx="52" ry="8" fill="#5bb5ea"/>
<path class="fall mv" d="M156 190h32v36h-32z" fill="#5bb5ea" opacity="0"/>
<path d="M152 192h40v16h-40z" fill="#dfe6ec"/>
<path d="M50 20h244v158q0 18-18 18H68q-18 0-18-18z" fill="#fff" stroke="#c9d2db" stroke-width="3"/>
${o.open?`<path d="M62 30h220v140q0 12-12 12H74q-12 0-12-12z" fill="#dff0fb"/>
<g clip-path="url(#tk)"><g class="wt mv"><path d="M62 72q14-6 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0v150H62z" fill="#7cc6f2"/></g></g>
<path class="gap mv" d="M150 182h44v14h-44z" fill="#5bb5ea" opacity="0"/>
<path d="M88 182V84" stroke="#8b95a1" stroke-width="9"/>
<g class="pt" data-p="tube" tabindex="0" role="button" aria-label="Overflow tube"><rect class="gl" x="226" y="58" width="22" height="124" rx="4" fill="#f4f7fa" stroke="#6d7784" stroke-width="3.500"/><ellipse cx="237" cy="60" rx="10" ry="4" fill="#5d6875"/><rect class="hit" x="212" y="48" width="52" height="132"/></g>
<g class="pt" data-p="chain" tabindex="0" role="button" aria-label="Chain"><path class="gl ch mv" d="M172 48v112" stroke="#4d5763" stroke-width="5" stroke-dasharray="7 4"/><rect class="hit" x="148" y="54" width="48" height="84"/></g>
<g class="pt" data-p="flapper" tabindex="0" role="button" aria-label="Flapper"><g class="fl mv" style="transform-origin:204px 182px"><path class="gl" d="M138 182q0-32 34-32t34 32z" fill="#d94f35" stroke="#8f2a20" stroke-width="4"/></g><rect class="hit" x="130" y="142" width="84" height="46"/></g>
<g class="pt" data-p="float" tabindex="0" role="button" aria-label="Float"><g class="ft mv"><rect class="gl" x="70" y="58" width="36" height="38" rx="11" fill="#ffb02e" stroke="#b86f00" stroke-width="4"/></g><rect class="hit" x="62" y="50" width="54" height="60"/></g>`:'<path d="M66 160q106 16 212 0" stroke="#eef2f5" stroke-width="5" fill="none"/>'}
<rect x="42" y="8" width="260" height="16" rx="7" fill="#fff" stroke="#c9d2db" stroke-width="3"/>
<g class="hd" tabindex="0" role="button" aria-label="Handle"><g class="hn mv" style="transform-origin:58px 48px">${o.open?'<path d="M58 48h114" stroke="#8b95a1" stroke-width="7" stroke-linecap="round"/>':''}<rect x="${o.open?14:54}" y="40" width="${o.open?46:50}" height="16" rx="8" fill="#aab4bf" stroke="#6d7784" stroke-width="2.500" class="${o.pulse?'pul':''}"/></g><rect class="hit" x="${o.open?0:44}" y="24" width="72" height="50"/></g>
${o.tags?'<text x="304" y="112">Tank</text><text x="284" y="250">Bowl</text>':''}</svg>`;
const PART = {flapper:["The flapper","A rubber plug over the hole in the bottom. Lift it and the water falls into the bowl."], chain:["The chain","Joins the handle to the flapper, so pressing one lifts the other."],
 float:["The float","Rides on the water. When it’s high enough, the filling stops."], tube:["The overflow tube","If the water gets too high, it goes down here and not onto your floor."]};
const move = (b, q, t) => $$(q, b).forEach(e => e.style.transform = t), fade = (b, q, v) => $$(q, b).forEach(e => e.style.opacity = v), bowl = (b, r) => $(".bw", b).setAttribute("rx", r);
const FLUSH = [
 ["1. You press the handle","It pulls the chain tight.", b => { move(b, ".hn", "rotate(-4deg)"); move(b, ".ch", "translateY(-8px)") }],
 ["2. The chain lifts the flapper","Now the hole in the bottom is open.", b => { move(b, ".hn", "rotate(-12deg)"); move(b, ".ch", "translateY(-24px)"); move(b, ".fl", "rotate(48deg)") }],
 ["3. The water drops into the bowl","That’s the flush.", b => { fade(b, ".gap", 1); fade(b, ".fall", 1); move(b, ".wt", "translateY(96px)"); move(b, ".ft", "translateY(80px)"); bowl(b, 70) }],
 ["4. The flapper falls shut","The tank fills up again.", b => { move(b, ".hn", ""); move(b, ".ch", ""); move(b, ".fl", ""); fade(b, ".gap", 0); fade(b, ".fall", 0); bowl(b, 52); setTimeout(() => { move(b, ".wt", "translateY(40px)"); move(b, ".ft", "translateY(34px)") }, 300) }],
 ["5. The float rises to the top","That tells the water to stop. Ready for next time.", b => { move(b, ".wt", ""); move(b, ".ft", "") }]];
const S = {};
S["toilet-flush"] = (b, k) => { let busy = 0; b.innerHTML = `<h2>Here’s a toilet. Flush it.</h2>${toilet({pulse:1, tags:1})}<div class="lab"><b>Press the silver handle</b>Watch the bowl.</div>`; k.foot("", "", null);
  press($(".hd", b), () => { if (busy) return; busy = 1; $$(".pul", b).forEach(x => x.classList.remove("pul")); move(b, ".hn", "rotate(18deg)"); fade(b, ".fall", 1); bowl(b, 70);
    setTimeout(() => { if (!b.isConnected || !$(".hn", b)) return; busy = 0; move(b, ".hn", ""); fade(b, ".fall", 0); bowl(b, 52); lab(b, "Whoosh", "Water rushed from the tank into the bowl. But how did a handle do that?");
      k.say("Water rushed from the tank into the bowl. But how did a handle do that?"); k.foot("", "", "Look inside the tank") }, 1100) }) };
S["toilet-parts"] = (b, k) => { const seen = new Set(); b.innerHTML = `<h2>Inside the tank</h2>${toilet({open:1, tags:1})}<div class="lab"><b>Tap the four parts</b>Red, orange, the chain and the white tube.</div>`; k.foot("", "", "0 of 4", false);
  $$(".pt", b).forEach(g => press(g, () => { const p = PART[g.dataset.p]; $$(".pt", b).forEach(x => x.classList.toggle("on", x === g)); lab(b, ...p); k.say(p.join(". ")); seen.add(g.dataset.p); k.part(seen.size / 4);
    k.foot("", "", seen.size < 4 ? seen.size + " of 4" : "Now watch it flush", seen.size === 4) })) };
S["toilet-slow"] = (b, k) => { b.innerHTML = `<h2>Watch one flush, slowly</h2>${toilet({open:1, tags:1})}<div class="lab"></div>`;
  const go = n => { const f = FLUSH[n]; lab(b, f[0], f[1]); k.say(f[0].slice(3) + ". " + f[1]); setTimeout(() => { if ($(".hn", b)) f[2](b) }, n ? 0 : 350); k.part(n / 5); k.foot("", "", n < 4 ? "Next" : "Continue"); k.then(n < 4 ? () => go(n + 1) : null) }; go(0) };
S["toilet-lift"] = (b, k) => { let d; b.innerHTML = `<h2>Which part do you lift to flush? ${k.spk("Which part do you lift to flush?")}</h2>${toilet({open:1})}<div class="lab">Tap it in the picture.</div>`; k.foot("", "", null);
  $$(".pt", b).forEach(g => press(g, () => { if (d) return; const p = g.dataset.p; $$(".pt", b).forEach(x => x.classList.toggle("on", x === g));
    if (p === "flapper") { d = 1; lab(b, "The flapper", "Lift it and the water falls into the bowl."); move(b, ".fl", "rotate(48deg)"); k.good(); k.foot("ok", "Yes.") }
    else { k.missed(); lab(b, "That’s " + PART[p][0].toLowerCase(), PART[p][1] + " Try another.") } })) };

// ---------- a breaker, a wire and two hungry machines ----------
const room = () => `<svg class="room" viewBox="0 0 344 258" role="img" aria-label="A room with a breaker box, a wire in the wall, a lamp and an outlet">
<rect class="wl" width="344" height="258" fill="#ffefc2"/><rect class="fr" y="214" width="344" height="44" fill="#e8b877"/>
<path d="M276 0v26" stroke="#4d5763" stroke-width="4"/><path class="glow" d="M250 56h52l34 158H216z" fill="#fff" opacity=".65"/><path d="M276 24q-32 4-34 34h68q-2-30-34-34z" fill="#d94f35"/><circle class="bulb" cx="276" cy="60" r="10" fill="#ffd84a"/>
<path d="M138 98V12h138" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round"/><path d="M138 98V12h138" fill="none" stroke="#7d8894" stroke-width="5" stroke-linejoin="round"/><path class="w1" d="M76 96h62v62h14" fill="none" stroke="#fff" stroke-width="20" stroke-linejoin="round"/><path class="wr" d="M76 96h62v62h14" fill="none" stroke="#7d8894" stroke-width="10" stroke-linejoin="round"/>
<text class="lt wtx" x="154" y="118" fill="#1c1c1f">Wire: cool</text>
<rect x="150" y="142" width="62" height="34" rx="7" fill="#fff" stroke="#c9d2db" stroke-width="3"/><path d="M164 152v9m8-9v9m18-9v9m8-9v9" stroke="#4d5763" stroke-width="3"/>
<path class="c1" d="M168 166q-4 30-56 32" fill="none" stroke="#4d5763" stroke-width="4"/><path class="c2" d="M194 166q6 22 12 30" fill="none" stroke="#4d5763" stroke-width="4"/>
<g transform="translate(40 160) scale(.55)">${PICS.kettle}</g><g transform="translate(178 162) scale(.58)">${PICS.heat}</g>
<rect class="dark" width="344" height="258" fill="#0b1020" opacity="0" style="pointer-events:none"/><g class="bk" tabindex="0" role="button" aria-label="Breaker switch"><rect x="18" y="42" width="62" height="106" rx="8" fill="#8b95a1"/><rect x="26" y="50" width="46" height="90" rx="5" fill="#c9d2db"/><rect class="ring" x="32" y="66" width="34" height="58" rx="7" fill="#fff" stroke="#4d5763" stroke-width="3"/><rect class="sw1" x="37" y="71" width="24" height="24" rx="5" fill="#26884a"/><text class="ot" x="49" y="62" text-anchor="middle" fill="#1c1c1f" style="font-size:12px">ON</text></g>
<text class="bl" x="49" y="34" text-anchor="middle" fill="#1c1c1f">Breaker</text></svg>`;
const wire = (b, o) => { const q = x => $(x, b), C = {cool:"#7d8894", warm:"#ff9d2e", hot:"#f0321e"}; q(".wr").setAttribute("stroke", C[o.w]); q(".w1").setAttribute("stroke", o.w === "hot" ? "#ffc2bb" : "#fff"); q(".wtx").textContent = "Wire: " + (o.w === "hot" ? "too hot!" : o.w);
  q(".dark").setAttribute("opacity", o.off ? .62 : 0); q(".glow").setAttribute("opacity", o.off ? 0 : .65); q(".bulb").setAttribute("fill", o.off ? "#8b95a1" : "#ffd84a"); q(".sw1").setAttribute("y", o.off ? 95 : 71); q(".sw1").setAttribute("fill", o.off ? "#d1301f" : "#26884a"); q(".bl").setAttribute("fill", o.off ? "#fff" : "#1c1c1f"); q(".ot").textContent = o.off ? "OFF" : "ON" };
S.breaker = (b, k) => { let on = [0,0], step = 0; b.innerHTML = `<h2 class="pq" style="margin-top:0">A breaker guards the wire in your wall</h2>${room()}<div class="todo"></div><div class="app"><button>Kettle<small>Off</small></button><button>Heater<small>Off</small></button></div><div class="lab"></div>`; k.foot("", "", null);
  const bt = $$(".app button", b), T = $(".todo", b), ring = $(".ring", b), tell = (t, sp = 1) => { $(".lab", b).textContent = t; if (sp) k.say(t) }, sync = () => bt.forEach((x, i) => { x.classList.toggle("on", !!on[i]); $("small", x).textContent = on[i] ? "On" : "Off" });
  const todo = (t, h) => { T.textContent = t; T.style.visibility = t ? "" : "hidden"; bt.forEach((x, i) => { x.disabled = h !== i; x.classList.toggle("hot", h === i) }); ring.setAttribute("stroke", h === "b" ? "#ffb02e" : "#4d5763"); ring.setAttribute("stroke-width", h === "b" ? 7 : 3) };
  todo("1. Turn on the kettle", 0); tell("This breaker sends power to the lamp and the outlet.", 0);
  bt[0].onclick = () => { if (step) return; step = 1; on[0] = 1; sync(); wire(b, {w:"warm"}); tell("The wire is carrying power, so it warms up a little. That’s fine."); todo("2. Now turn on the heater too", 1); k.part(.25) };
  bt[1].onclick = () => { if (step === 1) { step = 2; on[1] = 1; sync(); wire(b, {w:"hot"}); todo(""); tell("Two hungry machines on one wire. It’s getting too hot!", 0);
      setTimeout(() => { if (!$(".wr", b)) return; wire(b, {w:"cool", off:1}); tell("Click! The breaker switched everything off before the wire could burn."); todo("3. Turn the heater off", 1); k.part(.5) }, 1500) }
    else if (step === 2 && on[1]) { step = 3; on[1] = 0; sync(); tell("Now only the kettle will use the wire."); todo("4. Tap the breaker to switch it back on", "b") } };
  press($(".bk", b), () => { if (step !== 3) return; step = 4; wire(b, {w:"warm"}); todo(""); tell("The lights are back. One machine at a time is something this wire can handle."); k.part(.8); k.good(); k.foot("", "") }) };
return S })();
