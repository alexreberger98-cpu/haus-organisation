/* Service Worker für den Offline-Betrieb der Haus-Organisation.
   Idee: Die App-Dateien werden beim ersten Besuch im Cache des Browsers abgelegt.
   Danach startet die App sofort aus dem Cache (auch ohne Internet) und holt im
   Hintergrund eine neuere Version, falls es eine gibt.
   Die eigenen Daten (localStorage) sind davon unberührt.

   Wichtig: Wenn du die App änderst, erhöhe die Zahl bei CACHE (z. B. haus-v2). */
const CACHE = "haus-v1";
const DATEIEN = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];

// Installieren: alle Dateien in den Cache legen
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

// Aktivieren: alte Caches aufräumen
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Abrufen: erst aus dem Cache, parallel im Hintergrund aktualisieren
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const netz = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const kopie = res.clone();
            caches.open(CACHE).then((c) => c.put(req, kopie));
          }
          return res;
        })
        .catch(() => cached || (req.mode === "navigate" ? caches.match("index.html") : undefined));
      event.waitUntil(netz.catch(() => {}));
      return cached || netz;
    })
  );
});
