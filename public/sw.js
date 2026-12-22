// Lets the installed app open without a connection.
// Pages: network first, so visitors always get the latest version when online.
// Build files: cache first, because their names change whenever they change.
const CACHE = "portfolio-v1";
const HOME = "/";
const isBuildFile = (path) => path.startsWith("/_next/static/");

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const response = await fetch(HOME, { cache: "reload" });
      if (!response.ok) throw new Error("Could not load the home page");
      const html = await response.clone().text();
      const files = new Set(html.match(/\/_next\/static\/[^"'\\\s<>)]+/g));
      await Promise.all([cache.put(HOME, response), ...[...files].map((file) => cache.add(file).catch(() => {}))]);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name !== CACHE) await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  );
});

async function save(request, response) {
  if (response.ok && !response.redirected) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response);
  }
}

async function openPage(event) {
  try {
    const response = await fetch(event.request);
    event.waitUntil(save(event.request, response.clone()));
    return response;
  } catch {
    return (
      (await caches.match(event.request, { ignoreSearch: true })) ?? (await caches.match(HOME)) ?? Response.error()
    );
  }
}

async function openBuildFile(event) {
  const cached = await caches.match(event.request);
  if (cached) return cached;
  const response = await fetch(event.request);
  event.waitUntil(save(event.request, response.clone()));
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  // Everything else, including the chat, goes straight to the network.
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate") event.respondWith(openPage(event));
  else if (isBuildFile(url.pathname)) event.respondWith(openBuildFile(event));
});
