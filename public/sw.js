// Minimal service worker — placeholder. Replace with Workbox or similar
// when implementing offline caching and background sync.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
