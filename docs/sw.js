// Al-Wisal web app: works offline after the first visit.
const CORE = "alwisal-core-w27";
const FILES = ["./", "index.html", "data.js", "app-icon.png", "globe-icon.png", "cover.jpg",
  "lib/three.min.js", "lib/topojson.min.js", "lib/world.js", "q/index.js", "q/band.jpg", "q/edge.jpg", "q/p001.webp", "flags/in.svg", "flags/sa.svg",
  "fonts/aref-ruqaa-arabic-400-normal.woff2", "fonts/aref-ruqaa-arabic-700-normal.woff2",
  "fonts/aref-ruqaa-latin-400-normal.woff2", "fonts/aref-ruqaa-latin-700-normal.woff2",
  "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2",
  "tex/day.jpg", "tex/night.jpg", "tex/normal.jpg", "tex/spec.jpg", "tex/clouds.jpg", "tex/sky.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CORE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CORE && k !== "alwisal-pages").map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (u.pathname.endsWith("update.json")) return;                       // always fresh Dar list
  if (u.origin === location.origin && (u.pathname.endsWith("/") || u.pathname.endsWith("index.html"))) {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CORE).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && !u.pathname.includes("/quran/") && (u.origin === location.origin || u.hostname === "raw.githubusercontent.com")) { const c = r.clone(); caches.open("alwisal-pages").then(k => k.put(e.request, c)); }
    return r;
  })));
});
