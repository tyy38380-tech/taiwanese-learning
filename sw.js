'use strict';

const prefix = 'gau-kong-taigi-animals-';
const cacheName = prefix + 'v3';
const audio = ['dog', 'cat', 'chicken', 'duck', 'pig', 'cow', 'goat', 'horse', 'rabbit', 'tiger'];
const assets = ['./index.html', './lessons.js', './pictures.js', './lesson-animals.js', './lesson-fruit.js', './lesson-vegetables.js', './lesson-living.js', './app.js', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  ...['fruit1', 'fruit2', 'fruit3', 'veg1', 'veg2', 'veg3', 'living1', 'living2', 'animal', 'extra'].map(sheet => './cards-' + sheet + '.jpg'),
  ...audio.map(id => './audio/' + id + '.mp3')];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(
    assets.map(path => new Request(path, {cache: 'reload'}))
  )).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== cacheName).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (request.mode === 'navigate') return (await cache.match('./index.html')) || fetch(request);
    const cached = await cache.match(request);
    if (!cached) return fetch(request);
    const range = request.headers.get('range');
    if (!range) return cached;
    const bytes = await cached.arrayBuffer();
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    const size = bytes.byteLength;
    if (!match || !(match[1] || match[2])) return fetch(request);
    const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
    const end = match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
    if (start > end || start >= size) return new Response(null, {status: 416, headers: {'Content-Range': 'bytes */' + size}});
    return new Response(bytes.slice(start, end + 1), {status: 206, headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
      'Content-Length': end - start + 1,
      'Accept-Ranges': 'bytes'
    }});
  })());
});
