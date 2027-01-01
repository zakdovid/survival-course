// Offline support. The app's own files are fetched fresh whenever the phone is online
// (so new courses and fixes show up on the next open) and served from the saved copy when offline.
const CACHE = "learn-v70";
// Photos never change, so they are kept across versions. Each one is saved the first time it is seen.
const PHOTOS = "photos-v1";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./app.js", "./ask.js", "./icons.js", "./body.js", "./covers.js", "./goals.js", "./lesson-icons.js", "./rewards.js", "./can.js", "./scenes.js", "./start.js", "./words.js", "./feed.js", "./version.json",
  "./courses/ai-email-lessons.js", "./courses/ai-prompting.js", "./courses/ui.js", "./courses/system-design.js", "./courses/dev-tools.js", "./courses/finance.js", "./courses/real-estate.js", "./courses/physics.js", "./courses/handyman.js", "./courses/survival.js", "./courses/plants.js", "./courses/animals.js",
  "./prices/index.html", "./courses/builds.js", "./courses/medical.js", "./courses/gym-kit.js", "./courses/gym-push.js", "./courses/gym-pull.js", "./courses/gym-legs.js", "./courses/gym-core.js", "./courses/gym-more.js", "./courses/gym.js", "./courses/nutrition.js",
  "./courses/football.js", "./courses/cooking.js", "./courses/stock-market.js", "./courses/geography.js", "./courses/history.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== PHOTOS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const fonts = url.hostname.endsWith("fonts.googleapis.com") || url.hostname.endsWith("fonts.gstatic.com");
  if (url.origin !== location.origin && !fonts) return;
  if (url.pathname.includes("/photos/")) { e.respondWith(caches.open(PHOTOS).then(async c => await c.match(e.request) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r }))); return }
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    if (fonts && hit) return hit; // fonts never change
    // Network first, checking with the server instead of the browser's short-term cache; saved copy if offline or slow.
    const net = fetch(e.request, {cache: "no-cache"}).then(r => { if (r.ok || r.type === "opaque") c.put(e.request, r.clone()); return r; });
    if (!hit) return net;
    const slow = new Promise(res => setTimeout(() => res(hit), 4000));
    return Promise.race([net.catch(() => hit), slow]);
  }));
});
