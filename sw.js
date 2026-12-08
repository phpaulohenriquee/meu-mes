const cacheName = 'meu-mes-v1'
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(['./','./index.html','./manifest.webmanifest','./icon.png','./small.png'])
  ))
})
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return
  event.respondWith(fetch(event.request).catch(async () => {
    const cache = await caches.open(cacheName)
    return cache.match(event.request, {ignoreSearch:true})
  }))
})
