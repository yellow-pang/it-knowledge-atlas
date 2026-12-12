const cacheName = "atlas-reader-v3";
const reader = "/reader.html";
const files = [reader, "/reader.js", "/reader.svg", "/manifest.webmanifest"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(Promise.all([self.clients.claim(), caches.delete("atlas-reader-v1"), caches.delete("atlas-reader-v2")]));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  // 앱 페이지와 인증 응답은 저장하지 않는다. 직접 방문한 문서의 통신 실패 때만 읽기 전용 화면으로 안내한다.
  const asset = files.includes(url.pathname);
  const page = request.mode === "navigate" && !url.pathname.startsWith("/api/");
  if (!asset && !page) return;
  event.respondWith(fetch(request).catch(async () => {
    if (!asset) return Response.redirect(new URL(reader, self.location.origin));
    const cache = await caches.open(cacheName);
    return await cache.match(url.pathname) || Response.error();
  }));
});
