var cacheName = 'omnilingo-pwa-v1';
var appShellFiles = [
    './index.html',
    './css/index.css',
    './css/all.css',
    './languages.js',
    './kubo-rpc-client.js',
    './config.js',
    './util.js',
    './question.js',
    './graph.js',
    './activity.js',
    './task.js',
    './tasks/pronunciation.js',
    './tasks/blank.js',
    './tasks/scramble.js',
    './tasks/choice.js',
    './tasks/search.js',
    './callbacks.js',
    './omnilingo.js',
    './js/recorder.js',
    './stt/stt_wasm.js',
    './main.js',
    './assets/logo.png'
];

self.addEventListener('install', function (e) {
    console.log('[Service Worker] Install');
    e.waitUntil(
        caches.open(cacheName).then(function (cache) {
            console.log('[Service Worker] Caching all: app shell and content');
            return cache.addAll(appShellFiles);
        })
    );
});

self.addEventListener('fetch', function (e) {
    e.respondWith(
        caches.match(e.request).then(function (r) {
            console.log('[Service Worker] Fetching resource: ' + e.request.url);
            return r || fetch(e.request).then(function (response) {
                return caches.open(cacheName).then(function (cache) {
                    console.log('[Service Worker] Caching new resource: ' + e.request.url);
                    cache.put(e.request, response.clone());
                    return response;
                });
            });
        })
    );
});
