/* 위브 상품몰 — 바탕화면 앱으로 설치되게 하는 최소한의 일꾼 (2026-12-24)
   저장(캐시)은 하지 않고 늘 새 화면을 받습니다 — 값 · 상품이 바뀌어도 바로 보이게. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* 그대로 인터넷에서 받음 */ });
