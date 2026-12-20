"use strict";
// Offline application shell for the Web edition (P11-C2, ADR-0076).
// Caches ONLY the fixed list below (the program files of this page). It never caches any other request: backend/API calls, tokens,
// imported reports and anything cross-origin go straight to the network (or fail) exactly as without a service worker.
const VERSION = "0.9.0";                                   // must equal luxeniel.kernel.version.__version__ (tested)
const CACHE = "luxeniel-web-" + VERSION;
const SHELL = ["./", "index.html", "connect.html", "web.css", "tokens.css", "pwa.js", "web.js", "about.js", "capabilities.js", "viewer.js", "connect.js", "manifest.webmanifest",
  "brand/header-64h.png", "brand/header-96h.png", "brand/mark-40h.png", "brand/mark-56h.png",
  "icons/favicon.ico", "icons/icon-32.png", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/pwa-maskable-192.png", "icons/pwa-maskable-512.png"];
const urls = () => SHELL.map(p => new URL(p, self.registration.scope).href);
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(urls().map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("luxeniel-web-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin || u.search) return;                 // cross-origin or query strings: not ours
  const key = u.href === new URL("./", self.registration.scope).href ? new URL("index.html", self.registration.scope).href : u.href;
  if (!urls().includes(key)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || fetch(r)).catch(() =>
    r.mode === "navigate" ? caches.open(CACHE).then(c => c.match(new URL("index.html", self.registration.scope).href)) : Response.error()));
});
