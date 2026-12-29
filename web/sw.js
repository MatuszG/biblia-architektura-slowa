// Minimal offline-first shell Service Worker for Biblia — Architektura Słowa
const SHELL_CACHE = "biblia-shell-v16";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./data/bible_graph.json",
  "./data/comparison.json",
  "./data/editions.json",
  "./data/canon_test.json",
  "./data/translation_compare.json",
  "./data/extra_analytics.json",
  "./data/robustness.json",
  "./data/book_guides.json",
  "./data/orig_lexicon.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith("biblia-shell-") && k !== SHELL_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for shell HTML/JS/CSS & core JSONs so updates land cleanly; cache fallback offline
  if (SHELL_ASSETS.some((a) => url.pathname.endsWith(a.replace(/^\.\//, ""))) || url.pathname.endsWith("/")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((m) => m || caches.match(req, { ignoreSearch: true }))
        )
    );
  }
});
