// Change this version whenever you update the service worker.
const VERSION = "campuseats-v2";

const SHELL = [
  "/",
  "/index.html",
  "/offline.html",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/icons/pwa-192x192.png",
  "/icons/pwa-512x512.png",
  "/icons/maskable-512x512.png",
  "/icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(VERSION);
      await cache.addAll(SHELL);

      // Save the hashed JavaScript and CSS assets from the production build.
      const response = await fetch("/index.html", { cache: "no-store" });
      const html = await response.text();
      const assets = [
        ...new Set(
          [...html.matchAll(/\/assets\/[^"']+/g)].map((match) => match[0]),
        ),
      ];
      await cache.addAll(assets);
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key !== VERSION).map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Do not intercept writes, Firebase/Google requests, or Firebase sign-in.
  if (request.method !== "GET") return;
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/__/")) return;

  // Try the network first for pages. If offline, serve the cached app shell
  // so React Router can render routes such as /orders. Use offline.html only
  // if both the network and cached app shell are unavailable.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(async () => {
        const shell = await caches.match("/index.html", {
          ignoreVary: true,
        });

        if (shell) return shell;

        const offlinePage = await caches.match("/offline.html", {
          ignoreVary: true,
        });

        if (offlinePage) return offlinePage;

        return new Response("CampusEats is offline.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      }),
    );
    return;
  }

  // Cache-first for same-origin files such as JavaScript, CSS, and icons.
  event.respondWith(
    caches.match(request, { ignoreVary: true }).then((cached) => {
      if (cached) return cached;

      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(VERSION).then((cache) => cache.put(request, copy));
        }

        return response;
      });
    }),
  );
});
