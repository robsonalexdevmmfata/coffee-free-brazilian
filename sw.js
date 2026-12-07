/* sw.js — Service worker do Coffee Free Brazilian (LOTE C, item 9).
   Cache versionado do shell do app. ATUALIZAÇÃO: a cada deploy, suba CACHE_VERSION
   (ex.: "v2") — o novo SW instala com skipWaiting + clients.claim, assume o controle
   imediatamente e apaga os caches antigos (cfb-*). O app nunca trava numa versão velha.
   O precache usa allSettled: um ícone ainda não enviado ao repo (ex.: favicon-192.png
   antes do upload via GitHub web) não quebra o cache do restante do shell. */
const CACHE_VERSION = "v1";
const CACHE_NAME = "cfb-" + CACHE_VERSION;
const SHELL = [
  "/", "/index.html", "/styles.css", "/app.js", "/dashboards.js", "/qr.js", "/tour.js",
  "/favicon.svg", "/logo.svg", "/manifest.json", "/favicon-192.png", "/favicon-512.png"
];
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(SHELL.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf("cfb-") === 0 && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; /* só o nosso domínio; fontes e CDN passam direto */
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      }).catch(() => {
        if (e.request.mode === "navigate") return caches.match("/index.html");
        return Response.error();
      });
    })
  );
});
