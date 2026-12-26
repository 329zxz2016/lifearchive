/* 由 vite.config.js 在构建时生成，请勿手改。 */
const CACHE_PREFIX = 'lifearchive-';
const CACHE_VERSION = '028b02843b';
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;
const PRECACHE = [
  "assets/AbnormalWatch-BwbY1tot.js",
  "assets/AbnormalWatch-yF5HOwG8.css",
  "assets/AiAnalyze-D66CTTia.js",
  "assets/AiAnalyze-DwgiZNPe.css",
  "assets/AiArchive-9BiRsYpn.css",
  "assets/AiArchive-BJ-p3exV.js",
  "assets/AiExport-4j56e-8W.js",
  "assets/AiExport-B4rCFZPh.css",
  "assets/AiReplies-CH-zXwh3.js",
  "assets/AiReplies-DlUlNul4.css",
  "assets/AiSubNav-3E5zmO5z.css",
  "assets/AiSubNav-BaJ4GjUZ.js",
  "assets/Attachments-DNmDGpDu.css",
  "assets/Attachments-Dm6zfxKE.js",
  "assets/CategoryDetail-Dte2eGSK.js",
  "assets/CategoryDetail-TK-8iUUQ.css",
  "assets/Consult-By3ZXTo0.js",
  "assets/Consult-smA5Xxxh.css",
  "assets/CopyTextPanel-CRhgHuf1.js",
  "assets/CopyTextPanel-WzK6ZdmJ.css",
  "assets/ExamMonitor-CDWm2RCQ.js",
  "assets/ExamMonitor-E--hjU--.css",
  "assets/ExamReportDetail-UW6ytUaP.css",
  "assets/ExamReportDetail-abosFEBN.js",
  "assets/Feedback-Cla8Lz0I.css",
  "assets/Feedback-CsI6DAVO.js",
  "assets/FileConvert-BCIDbNFK.css",
  "assets/FileConvert-DyTYJ62W.js",
  "assets/Goals-Ce45OahP.css",
  "assets/Goals-CySgVCbM.js",
  "assets/Members-B8rZQNuF.css",
  "assets/Members-Crm-SfXj.js",
  "assets/PageBack-BfSnxeUo.js",
  "assets/PageBack-DjRtBRn9.css",
  "assets/Reminders-DGgGn9hO.js",
  "assets/Reminders-DTkbbppt.css",
  "assets/Search-Cwythq85.css",
  "assets/Search-DJkcYHGt.js",
  "assets/TrendChart-DOy7b71C.css",
  "assets/TrendChart-DbRl58JG.js",
  "assets/Trends-Byf_NAbL.js",
  "assets/Trends-DeF1yisi.css",
  "assets/Writeback-B4BFkW9d.js",
  "assets/Writeback-CyDDNZMk.css",
  "assets/_commonjs-dynamic-modules-TDtrdbi3.js",
  "assets/classify-BX8uHDPT.js",
  "assets/consultPreview-BMDEpgyW.js",
  "assets/forest-DP0d0BCL.jpg",
  "assets/index-Cao-l7l6.css",
  "assets/index-CqTtFb8r.js",
  "assets/mammoth.browser-DuoVr604.js",
  "assets/multimodal-6NpBFApZ.js",
  "assets/multimodal-oCLLvmTj.css",
  "assets/pdf-BibowW9k.js",
  "assets/pdf.worker.min-CiNja6b-.js",
  "assets/pdf.worker.min-DKQKFyKK.js",
  "assets/scopePresets-CxhTe-pb.js",
  "assets/starry-BE_7tyCj.jpg",
  "assets/twilight-DMfQju49.jpg",
  "assets/web-BMc-QnUs.js",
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
