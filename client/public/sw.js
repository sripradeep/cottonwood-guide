/* Grapevine Stays guest guide: offline support.
 * Same-origin requests: network first, fall back to the cached copy when offline.
 * Photos and fonts from other sites: cache first (they never change), capped in size.
 */
const VERSION = "v1";
const CACHE = "grapevine-guide-" + VERSION;
const SHELL = "__app_shell__";
const MAX_EXTERNAL = 160;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("grapevine-guide-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const isExternalAsset = url =>
  /\.(jpe?g|png|webp|gif|svg|avif)(\?|$)/i.test(url.pathname) ||
  url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";

async function trimExternal(cache) {
  const keys = await cache.keys();
  const external = keys.filter(r => new URL(r.url).origin !== self.location.origin);
  for (let i = 0; i < external.length - MAX_EXTERNAL; i++) await cache.delete(external[i]);
}

async function storeShell(cache, response) {
  const type = response.headers.get("content-type") || "";
  if (response.ok && type.includes("text/html")) await cache.put(SHELL, response.clone());
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) {
      await cache.put(request, response.clone());
      if (request.mode === "navigate") await storeShell(cache, response);
    }
    return response;
  } catch (err) {
    const hit = await cache.match(request);
    if (hit) return hit;
    if (request.mode === "navigate") {
      // Any page of the guide can be drawn by the same app shell.
      const shell = await cache.match(SHELL);
      if (shell) return shell;
    }
    throw err;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok || response.type === "opaque") {
    await cache.put(request, response.clone());
    trimExternal(cache);
  }
  return response;
}

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin) event.respondWith(networkFirst(request));
  else if (isExternalAsset(url)) event.respondWith(cacheFirst(request));
});

// The page sends the files it already loaded, so the guide works offline after the first visit.
self.addEventListener("message", event => {
  const data = event.data || {};
  if (data.type !== "cache-urls" || !Array.isArray(data.urls)) return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    for (const raw of data.urls) {
      try {
        const url = new URL(raw, self.location.href);
        const same = url.origin === self.location.origin;
        if (!same && !isExternalAsset(url)) continue;
        if (await cache.match(url.href)) continue;
        const response = await fetch(url.href, same ? {} : { mode: "no-cors" });
        if (response.ok || response.type === "opaque") {
          await cache.put(url.href, response.clone());
          if (same && (response.headers.get("content-type") || "").includes("text/html")) await storeShell(cache, response);
        }
      } catch (e) { /* skip files that fail */ }
    }
    await trimExternal(cache);
  })());
});
