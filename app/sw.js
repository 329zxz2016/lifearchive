/* 由 vite.config.js 在构建时生成，请勿手改。 */
const CACHE_PREFIX = 'lifearchive-';
const CACHE_VERSION = 'ddb9fa9b57';
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;
const PRECACHE = [
  "assets/AbnormalWatch-Cd2NRIsh.js",
  "assets/AbnormalWatch-yF5HOwG8.css",
  "assets/AiArchive-9BiRsYpn.css",
  "assets/AiArchive-CX7GLSRl.js",
  "assets/AiChat-7xIMkzYK.js",
  "assets/AiChat-nS34I5Xv.css",
  "assets/AiExport-Cepv_aFH.css",
  "assets/AiExport-NLk7Q3-b.js",
  "assets/AiSubNav-BXuOBvcM.css",
  "assets/AiSubNav-CDwwwcO0.js",
  "assets/Attachments-CzOP8NDS.js",
  "assets/Attachments-DNmDGpDu.css",
  "assets/CategoryDetail-BCHlfiao.js",
  "assets/CategoryDetail-TK-8iUUQ.css",
  "assets/CopyTextPanel-WzK6ZdmJ.css",
  "assets/CopyTextPanel-Zg7JBiOb.js",
  "assets/ExamMonitor-E--hjU--.css",
  "assets/ExamMonitor-ZRsPxKVq.js",
  "assets/ExamReportDetail-CZdN8z9W.css",
  "assets/ExamReportDetail-Dnl060A1.js",
  "assets/Feedback-Behsb5xn.js",
  "assets/Feedback-Cla8Lz0I.css",
  "assets/FileConvert-C-1ZsX9F.css",
  "assets/FileConvert-Cnu7ogYc.js",
  "assets/Goals-C6bjeSb0.js",
  "assets/Goals-Ce45OahP.css",
  "assets/Members-C9VduXke.js",
  "assets/Members-DKez2y5B.css",
  "assets/PageBack-BhH4ZeAg.js",
  "assets/PageBack-DjRtBRn9.css",
  "assets/Reminders-BAXixzWq.css",
  "assets/Reminders-D5dAm2iW.js",
  "assets/Search-BB8L7gRw.js",
  "assets/Search-Cwythq85.css",
  "assets/Trends-DcR1vwzB.css",
  "assets/Trends-Di1QDilG.js",
  "assets/_commonjs-dynamic-modules-TDtrdbi3.js",
  "assets/classify-BYDHt-bD.js",
  "assets/forest-DP0d0BCL.jpg",
  "assets/index-BZZu9jrQ.js",
  "assets/index-YL4RduLX.css",
  "assets/mammoth.browser-DeW0U4Sa.js",
  "assets/multimodal-C0jO8saV.js",
  "assets/multimodal-LKUSwsgb.css",
  "assets/pdf-CbPY1GO8.js",
  "assets/pdf.worker.min-CiNja6b-.js",
  "assets/pdf.worker.min-DKQKFyKK.js",
  "assets/scopePresets-ldi5I0RP.js",
  "assets/starry-BE_7tyCj.jpg",
  "assets/twilight-DMfQju49.jpg",
  "assets/web-rn00PjWt.js",
  "assets/zen-DNrqkUC0.jpg",
  "favicon.svg",
  "feedback-thanks.html",
  "feedback.html",
  "icons/apple-touch-icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "./",
  "manifest.webmanifest",
  "themes/forest.jpg",
  "themes/starry.jpg",
  "themes/twilight.jpg",
  "themes/zen.jpg"
];
const SCOPE_HREF = new URL('./', self.registration.scope).href;
const APP_SHELL_PATH = new URL('./', SCOPE_HREF).pathname;
const INDEX_PATH = new URL('index.html', SCOPE_HREF).pathname;
const API_PATH = new URL('api/', SCOPE_HREF).pathname;
const UPDATES_PATH = new URL('updates/', SCOPE_HREF).pathname;

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.allSettled(
        PRECACHE.map((path) => cache.add(new URL(path, SCOPE_HREF).href))
      );
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter(
            (key) => key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE_NAME
          )
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

async function handleNavigation(request) {
  const target = new URL(request.url);
  const isAppShell =
    target.pathname === APP_SHELL_PATH || target.pathname === INDEX_PATH;

  try {
    const response = await fetch(request);
    if (response && response.ok && isAppShell) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(SCOPE_HREF, response.clone());
    }
    return response;
  } catch (error) {
    const exact = await caches.match(request);
    if (exact) return exact;

    // 非 App Shell 导航绝不回退到首页，避免反馈页被 App 首页顶替。
    if (!isAppShell) throw error;

    const fallback = await caches.match(SCOPE_HREF);
    if (fallback) return fallback;

    throw error;
  }
}

async function handleAsset(request) {
  const cached = await caches.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response && response.ok) {
    const cache = await caches.open(CACHE_NAME);
    cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const target = new URL(request.url);
  if (target.protocol !== 'http:' && target.protocol !== 'https:') return;
  if (target.origin !== self.location.origin) return;
  if (target.pathname.indexOf(API_PATH) !== -1) return;
  // updates/ 只走网络：version.json 不能被 SW 缓存，APK 也不进预缓存。
  if (target.pathname.startsWith(UPDATES_PATH)) return;

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(request));
    return;
  }

  event.respondWith(handleAsset(request));
});
