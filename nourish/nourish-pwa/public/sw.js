// Nourish PWA – Service Worker
// Strategy: Cache-first for assets, Network-first for API calls

const CACHE_NAME = "nourish-v1";
const STATIC_CACHE = "nourish-static-v1";
const DYNAMIC_CACHE = "nourish-dynamic-v1";

// Assets to pre-cache on install
const PRECACHE_URLS = [
  "/",
  "/index.html",
  "/manifest.json",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  // Google Fonts (cache after first load)
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;1,9..144,400&family=Manrope:wght@300;400;500;600&display=swap"
];

// ── Install: pre-cache static assets ─────────────────────────────────────────
self.addEventListener("install", event => {
  console.log("[SW] Installing…");
  event.waitUntil(
    caches.open(STATIC_CACHE).then(cache => {
      console.log("[SW] Pre-caching static assets");
      // Use addAll but don't fail on font CDN errors
      return Promise.allSettled(
        PRECACHE_URLS.map(url =>
          cache.add(url).catch(err => console.warn(`[SW] Failed to cache: ${url}`, err))
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// ── Activate: clean up old caches ────────────────────────────────────────────
self.addEventListener("activate", event => {
  console.log("[SW] Activating…");
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== STATIC_CACHE && key !== DYNAMIC_CACHE)
          .map(key => {
            console.log(`[SW] Deleting old cache: ${key}`);
            return caches.delete(key);
          })
      )
    ).then(() => self.clients.claim())
  );
});

// ── Fetch: smart caching strategies ──────────────────────────────────────────
self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET and Anthropic API calls (always go to network)
  if (request.method !== "GET") return;
  if (url.hostname === "api.anthropic.com") return;

  // Google Fonts: cache-first
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(cacheFirst(request, DYNAMIC_CACHE));
    return;
  }

  // App shell (HTML/JS/CSS): stale-while-revalidate
  if (url.origin === self.location.origin) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  // Everything else: network-first with cache fallback
  event.respondWith(networkFirst(request));
});

// ── Caching Strategies ────────────────────────────────────────────────────────

async function cacheFirst(request, cacheName = DYNAMIC_CACHE) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response("Offline – resource unavailable", { status: 503 });
  }
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    return cached || new Response("Offline", { status: 503 });
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(STATIC_CACHE);
  const cached = await cache.match(request);

  const fetchPromise = fetch(request)
    .then(response => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => null);

  return cached || fetchPromise || new Response("Offline", { status: 503 });
}

// ── Background Sync (for future offline actions) ──────────────────────────────
self.addEventListener("sync", event => {
  if (event.tag === "sync-meal-plan") {
    console.log("[SW] Background sync: meal plan");
    // Future: sync plan to server
  }
});

// ── Push Notifications (meal reminders) ──────────────────────────────────────
self.addEventListener("push", event => {
  const data = event.data?.json() || {
    title: "Nourish",
    body: "Don't forget to plan your meals for this week! 🍽",
    icon: "/icons/icon-192.png"
  };

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: data.icon || "/icons/icon-192.png",
      badge: "/icons/icon-72.png",
      vibrate: [100, 50, 100],
      data: { url: "/" },
      actions: [
        { action: "open", title: "Open Planner" },
        { action: "dismiss", title: "Dismiss" }
      ]
    })
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  if (event.action === "open" || !event.action) {
    event.waitUntil(
      clients.matchAll({ type: "window" }).then(clientList => {
        if (clientList.length > 0) return clientList[0].focus();
        return clients.openWindow("/");
      })
    );
  }
});
