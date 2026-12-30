// Rewards: the sounds, buzz and movement when an answer is right or a lesson is finished, and the surprise cards.
// app.js decides when each one happens. Nothing here knows about courses.
window.RW = (() => {
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const move = (el, k, o) => el.animate(k, {easing:"cubic-bezier(.3,1.4,.5,1)", fill:"both", ...o, duration: calm ? 1 : o.duration, delay: calm ? 0 : o.delay || 0});

  // ---------- sound: made in the browser, so there are no files to load ----------
  const R = {calm, move, on: () => true};
  let ac, quiet, rest;
  // An iPhone mutes this kind of sound when the ringer is off. A silent clip started by the same tap makes the page
  // count as media, which plays anyway. Both stop a few seconds later, so nothing keeps running.
  function hush() { const n = 8000, b = new DataView(new ArrayBuffer(44 + n)), w = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
    w(0, "RIFF"); b.setUint32(4, 36 + n, true); w(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); w(36, "data"); b.setUint32(40, n, true);
    for (let i = 0; i < n; i++) b.setUint8(44 + i, 128);
    const a = new Audio(URL.createObjectURL(new Blob([b], {type:"audio/wav"}))); a.loop = true; return a }
  // Call this inside the tap itself: a phone won't start sound any later than that.
  R.wake = () => { if (!R.on()) return;
    try { if (navigator.audioSession) navigator.audioSession.type = "playback" } catch(e) {}
    try { quiet = quiet || hush(); if (quiet.paused) quiet.play().catch(() => {}) } catch(e) {}
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== "running") ac.resume().catch(() => {}) } catch(e) {}
    clearTimeout(rest); rest = setTimeout(() => { try { quiet.pause(); ac.suspend().catch(() => {}) } catch(e) {} }, 6000) };
  function note(f, at = 0, len = .7, vol = .3) { if (!R.on() || !ac) return; const t = ac.currentTime + .01 + at;
    for (const [m, v] of [[1,1],[2,.28],[3.01,.09]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * m;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len / m ** .5);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .05) } }
  const UP = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
  R.chime = n => { R.wake(); const f = UP[Math.min(n, UP.length) - 1]; note(f); note(f * 1.5, .07, .6, .1) };          // nth right answer in a row
  R.tune = () => [[392,0],[523.25,.16],[659.25,.32],[783.99,.48]].forEach(([f, a]) => note(f, a, .5, .2));              // the marker is moving
  R.land = () => [523.25,659.25,1046.5].forEach((f, i) => note(f, i * .03, 1.4, .18));                                  // it arrived
  R.open = () => { R.wake(); [783.99,987.77,1174.66,1567.98].forEach((f, i) => note(f, i * .07, .8, .13)) };             // a card turns over

  // ---------- buzz ----------
  // Android has navigator.vibrate. An iPhone only ticks when a finger lands on a real switch or its label, so an
  // invisible label is laid over a button whenever tapping it would be right. The label passes the tap on.
  const phone = matchMedia("(pointer:coarse)").matches;
  R.sw = phone && "switch" in HTMLInputElement.prototype;
  R.vib = () => { if (!R.sw && phone && navigator.vibrate) navigator.vibrate(15) };
  const label = () => { const l = document.createElement("label"); l.className = "hz"; l.htmlFor = "hz"; l.setAttribute("aria-hidden", "true"); return l };
  R.arm = btn => { if (!R.sw || !btn || btn.parentNode.classList.contains("hzw")) return; const w = document.createElement("div"); w.className = "hzw"; btn.replaceWith(w); w.append(btn, label()) };
  R.disarm = root => root.querySelectorAll("label.hz").forEach(l => l.remove());
  if (R.sw) { const s = document.createElement("input"); s.type = "checkbox"; s.setAttribute("switch", ""); s.id = "hz"; s.tabIndex = -1; s.setAttribute("aria-hidden", "true"); document.body.append(s);
    document.addEventListener("click", e => { if (e.target.classList && e.target.classList.contains("hz") && e.target.tagName === "LABEL") e.target.parentNode.querySelector("button").click() }) }

  // ---------- movement ----------
  R.bounce = el => move(el, [{transform:"scale(1)"},{transform:"scale(.95)"},{transform:"scale(1.05)"},{transform:"scale(1)"}], {duration:420});
  // a small "+2 XP" that pops out of `from` and flies into `to`
  R.fly = (box, from, to, text, done) => { const s = box.getBoundingClientRect(), a = from.getBoundingClientRect(), z = to.getBoundingClientRect(), el = document.createElement("div"); el.className = "fly"; el.textContent = text; box.append(el);
    const W = el.offsetWidth, H = el.offsetHeight, x = a.left - s.left + a.width / 2 - W / 2, y = Math.max(60, a.top - s.top - H / 2), X = z.left - s.left + z.width / 2 - W / 2, Y = z.top - s.top + z.height / 2 - H / 2;
    move(el, [{transform:`translate(${x}px,${y}px) scale(.4)`, opacity:0},{transform:`translate(${x}px,${y-26}px) scale(1.2)`, opacity:1, offset:.25},{transform:`translate(${x}px,${y-28}px) scale(1.1)`, opacity:1, offset:.5},{transform:`translate(${X}px,${Y}px) scale(.5)`, opacity:.9}], {duration:900, easing:"ease-in-out"}).finished.then(() => { el.remove(); done() }, () => el.remove()) };

  // ---------- surprise cards ----------
  // id is permanent (found cards are saved by it). n: the species name exactly as in its photo lesson, which decides when the card can be won. p: a photo in photos/ with its photographer and license. Every fact is checked against `s`.
  R.CARDS = [
   {id:"ethiopian-wolf", n:"Ethiopian wolf", p:[50013188,"Forest Botial-Jarvis","CC BY"], x:"The rarest wild dog species on Earth, with fewer than 500 left. It licks nectar from flowers, up to 30 in one trip.", s:["University of Oxford","https://www.ox.ac.uk/news/2024-11-22-ethiopian-wolves-reported-feed-nectar-first-time"]},
   {id:"red-tailed-hawk", n:"Red-tailed hawk", p:[11900732,"Anne Parsons","CC0"], x:"When a hawk or eagle screams in a movie, it’s almost always this bird’s voice.", s:["Cornell Lab, All About Birds","https://www.allaboutbirds.org/guide/Red-tailed_Hawk/overview"]},
   {id:"poison-ivy", n:"Poison ivy", p:[53112006,"Tyler Bishop","CC BY"], x:"The oil that causes the rash can stay active on a tool for up to 5 years.", s:["CDC","https://www.cdc.gov/niosh/outdoor-workers/about/poisonous-plants.html"]},
   {id:"grizzly", n:"Grizzly bear", p:[24160860,"neotrigonia","CC0"], x:"In its winter den it doesn’t eat, drink or pee for months. Its heart slows to 8 to 10 beats a minute.", s:["National Park Service","https://www.nps.gov/katm/blogs/Hibernation-in-Bears.htm"]},
   {id:"coopers-hawk", n:"Cooper’s hawk", p:[33466799,"Anne Parsons","CC0"], x:"It chases birds through thick trees at full speed. In a study of over 300 skeletons, 23% had healed breaks in the chest bones.", s:["Cornell Lab, All About Birds","https://www.allaboutbirds.org/guide/Coopers_Hawk/overview"]},
   {id:"copperhead", n:"Copperhead", p:[3550561,"Annika Lindqvist","CC BY"], x:"Babies are born with a yellow tail tip. They use it like a worm on a hook to bring food closer.", s:["Smithsonian’s National Zoo","https://nationalzoo.si.edu/animals/northern-copperhead"]},
   {id:"water-hemlock", n:"Water hemlock", p:[43678569,"Kenneth Burdick","CC BY"], x:"The most violently toxic plant in North America. It can kill in as little as 15 minutes.", s:["USDA","https://www.ars.usda.gov/Research/docs.htm?docid=9996"]},
   {id:"sloth-bear", n:"Sloth bear", p:[47417713,"Subhadra Devi","CC BY"], x:"It’s missing its top front teeth. The gap lets it suck up termites like a vacuum.", s:["Smithsonian’s National Zoo","https://nationalzoo.si.edu/animals/sloth-bear"]},
   {id:"milksnake", n:"Milksnake", p:[10903089,"CatherineK","CC BY-SA"], x:"It’s named after an old, false story that it sneaks into barns and drinks milk from cows.", s:["State of Massachusetts","https://www.mass.gov/info-details/learn-about-milksnakes"]},
   {id:"spectacled-bear", n:"Spectacled bear", p:[49070123,"sandy-espinozaf","CC BY"], x:"South America’s only bear. It builds platforms in trees to eat and sleep on, and no two faces have the same markings.", s:["Smithsonian’s National Zoo","https://www.nationalzoo.si.edu/animals/andean-bear"]},
   {id:"queen-annes-lace", n:"Queen Anne’s lace", p:[45017127,"Luke","CC BY-SA"], x:"This roadside weed is the wild plant that the carrots you eat were bred from.", s:["University of Wisconsin","https://hort.extension.wisc.edu/articles/queen-annes-lace-daucus-carota/"]}
  ];
  return R;
})();
