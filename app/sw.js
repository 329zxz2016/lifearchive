/* 由 vite.config.js 在构建时生成，请勿手改。 */
const CACHE_PREFIX = 'lifearchive-';
const CACHE_VERSION = 'b9246900c3';
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;
const PRECACHE = [
  "assets/AbnormalWatch-Ci0Euzck.js",
  "assets/AbnormalWatch-yF5HOwG8.css",
  "assets/AiArchive-9BiRsYpn.css",
  "assets/AiArchive-CdzIfqFl.js",
  "assets/AiChat-D6Zhxmzv.js",
  "assets/AiChat-nS34I5Xv.css",
  "assets/AiExport-Cepv_aFH.css",
  "assets/AiExport-mDydfsIB.js",
  "assets/AiSubNav-BXuOBvcM.css",
  "assets/AiSubNav-CHO9xHXx.js",
  "assets/Attachments-BOBNWv07.js",
  "assets/Attachments-DNmDGpDu.css",
  "assets/CategoryDetail-CVdfaAiU.js",
  "assets/CategoryDetail-TK-8iUUQ.css",
  "assets/CopyTextPanel-DBWK8MEv.js",
  "assets/CopyTextPanel-WzK6ZdmJ.css",
  "assets/ExamMonitor-E--hjU--.css",
  "assets/ExamMonitor-o__AJqT9.js",
  "assets/ExamReportDetail-C75gjnUY.js",
  "assets/ExamReportDetail-CZdN8z9W.css",
  "assets/Feedback-C2PMN4t5.js",
  "assets/Feedback-CwrANdzz.css",
  "assets/FileConvert-B0FAtZt1.js",
  "assets/FileConvert-C-1ZsX9F.css",
  "assets/Goals-00J9WxPO.js",
  "assets/Goals-Ce45OahP.css",
  "assets/Members-C0UHkDGO.js",
  "assets/Members-Cn_JqYMb.css",
  "assets/PageBack-CRkEmtfO.js",
  "assets/PageBack-DjRtBRn9.css",
  "assets/Reminders-CCtFMQRX.css",
  "assets/Reminders-bs6WGtoS.js",
  "assets/Search-Cwythq85.css",
  "assets/Search-DrEPtY4t.js",
  "assets/Trends-DcR1vwzB.css",
  "assets/Trends-kgw0qUEq.js",
  "assets/_commonjs-dynamic-modules-TDtrdbi3.js",
  "assets/classify-DMGKZ3S-.js",
  "assets/forest-DP0d0BCL.jpg",
  "assets/index--Z-P14Gj.js",
  "assets/index-CszH-ZrR.css",
  "assets/mammoth.browser-D2xiP4aF.js",
  "assets/multimodal-DosXQoZb.js",
  "assets/multimodal-LKUSwsgb.css",
  "assets/pdf-BifC7TW6.js",
  "assets/pdf.worker.min-CiNja6b-.js",
  "assets/pdf.worker.min-DKQKFyKK.js",
  "assets/scopePresets-BXvSj3kj.js",
  "assets/starry-BE_7tyCj.jpg",
  "assets/twilight-DMfQju49.jpg",
  "assets/web-URyuFzDj.js",
  "assets/zen-DNrqkUC0.jpg",
  "favicon.png",
  "favicon.svg",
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
