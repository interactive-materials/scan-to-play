const CACHE_NAME = "scan-to-play-cache-v2";
const URLS_TO_CACHE = [
  "./",
  "./index.html",
  "./barcode.js",
  "./menu.html",
  "./tree.html",
  "./card.html",
  "./herd.html",
  "./hair.html",
  "./test.html",
  "./time.html",
  "./style.css",
  "./lib/p5.js",
  "./lib/p5.sound.js",
  "./assets/Nunito-Bold.ttf",
  "./assets/Amarante-Regular.ttf",
  "./assets/crumb.mp3",
  "./assets/crumb.wav",
  "./assets/flip.mp3",
  "./assets/glitch.wav",
  "./assets/glitch2.wav",
  "./assets/icon-192.png",
  "./assets/in.wav",
  "./assets/out.wav",
  "./assets/snap.wav",
  "./assets/saw.mp3",
  "./assets/sparkle.wav",
  "./assets/whoosh.mp3",
  "./assets/alarm.wav",
  "./assets/clop.wav",
  "./assets/tvon.wav",
  "./assets/tvoff.wav",
  "./assets/zebras/zebra10.png",
  "./assets/zebras/zebra11.png",
  "./assets/zebras/zebra12.png",
  "./assets/zebras/zebra13.png",
  "./assets/zebras/zebra14.png",
  "./assets/zebras/zebra15.png",
  "./assets/zebras/zebra16.png",
  "./assets/zebras/zebra17.png",
  "./manifest.json",
  "./offline.html"
];

// Install: cache app shell
// Install: cache app shell
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    // Use the correct cache name defined at the top of the file
    const cache = await caches.open(CACHE_NAME);
    console.log("Caching files...");

    // Use cache.addAll for a more robust and atomic caching
    await cache.addAll(URLS_TO_CACHE);

    console.log("All files cached successfully!");
    await self.skipWaiting();
  })());
});

// Activate: cleanup old caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
});

// Fetch: serve from cache, fallback to network, fallback to offline.html
self.addEventListener("fetch", event => {
  if (event.request.mode === "navigate") {
    // Handle page navigation (HTML documents)
    event.respondWith(
      fetch(event.request).catch(() => {
        // If offline, serve the cached page or offline.html
        return caches.match(event.request)
          .then(resp => resp || caches.match("/offline.html"));
      })
    );
    return;
  }

  // For non-navigation requests (CSS, JS, sounds, fonts…)
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});