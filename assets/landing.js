// 动态读取 updates/version.json，渲染版本 / 大小 / 更新说明 / 下载地址。
(function () {
  var FALLBACK_APK =
    'https://329zxz2016.github.io/lifearchive/updates/LifeArchive-1.0.0.apk?v=18';
  var FALLBACK_MIRROR_APK =
    'https://gh-proxy.com/https://github.com/329zxz2016/lifearchive/releases/download/v1.0.0/LifeArchive-1.0.0.apk?v=18';
  var FALLBACK_OFFICIAL_APK =
    'https://github.com/329zxz2016/lifearchive/releases/download/v1.0.0/LifeArchive-1.0.0.apk';

  function byId(id) {
    return document.getElementById(id);
  }

  function formatSize(bytes) {
    var n = Number(bytes);
    if (!isFinite(n) || n <= 0) return '—';
    var mb = n / (1024 * 1024);
    return mb >= 100 ? mb.toFixed(0) + ' MB' : mb.toFixed(1) + ' MB';
  }

  function formatDate(iso) {
    var d = new Date(String(iso || ''));
    if (isNaN(d.getTime())) return '—';
    function pad(n) {
      return n < 10 ? '0' + n : String(n);
    }
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function renderNotes(text) {
    var box = byId('notes-box');
    var content = byId('notes-content');
    if (!box || !content) return;
    var parts = String(text || '')
      .split(/[；;\n]+/)
      .map(function (s) {
        return s.trim();
      })
      .filter(Boolean);
    if (!parts.length) return;
    content.replaceChildren();
    if (parts.length === 1) {
      var p = document.createElement('p');
      p.textContent = parts[0];
      content.appendChild(p);
    } else {
      var ul = document.createElement('ul');
      parts.forEach(function (part) {
        var li = document.createElement('li');
        li.textContent = part;
        ul.appendChild(li);
      });
      content.appendChild(ul);
    }
    box.hidden = false;
  }

  function render(manifest) {
    var m = manifest || {};
    var versionName = m.versionName ? String(m.versionName) : '';
    var versionLabel = versionName ? 'v' + versionName : '最新版';
    var versionEl = byId('version-name');
    if (versionEl) versionEl.textContent = versionLabel;

    var metaVersion = byId('meta-version');
    if (metaVersion) metaVersion.textContent = versionName || '—';
    var metaSize = byId('meta-size');
    if (metaSize) metaSize.textContent = formatSize(m.sizeBytes);
    var metaDate = byId('meta-date');
    if (metaDate) metaDate.textContent = formatDate(m.releasedAt);
    var footerVersion = byId('footer-version');
    if (footerVersion) footerVersion.textContent = versionLabel;

    renderNotes(m.notes);

    var apkUrl = FALLBACK_APK;
    if (typeof m.apkUrl === 'string' && m.apkUrl.trim()) {
      try {
        apkUrl = new URL(m.apkUrl.trim(), window.location.href).toString();
      } catch (e) {
        apkUrl = FALLBACK_APK;
      }
    }
    var mirrorUrl = FALLBACK_MIRROR_APK;
    if (typeof m.mirrorApkUrl === 'string' && m.mirrorApkUrl.trim()) {
      try {
        mirrorUrl = new URL(m.mirrorApkUrl.trim(), window.location.href).toString();
      } catch (e) {
        mirrorUrl = FALLBACK_MIRROR_APK;
      }
    }
    var officialUrl = FALLBACK_OFFICIAL_APK;
    if (typeof m.officialApkUrl === 'string' && m.officialApkUrl.trim()) {
      try {
        officialUrl = new URL(m.officialApkUrl.trim(), window.location.href).toString();
      } catch (e) {
        officialUrl = FALLBACK_OFFICIAL_APK;
      }
    }
    var download = byId('download-btn');
    if (download) download.href = apkUrl;
    var latestBtn = byId('latest-btn');
    if (latestBtn) latestBtn.href = mirrorUrl;
    var officialBtn = byId('official-btn');
    if (officialBtn) officialBtn.href = officialUrl;

    var shaNote = byId('sha-note');
    if (shaNote && m.sha256) {
      shaNote.textContent =
        '安装包 SHA-256：' + String(m.sha256).toUpperCase();
      shaNote.title = 'App 内更新会自动校验该值';
    }

    var status = byId('manifest-status');
    if (status) status.hidden = true;
  }

  function fail(error) {
    console.warn('[lifearchive] 读取 version.json 失败，降级到默认直链', error);
    var versionEl = byId('version-name');
    if (versionEl) versionEl.textContent = 'v1.0.0';
    var status = byId('manifest-status');
    if (status) {
      status.textContent = '已就绪，可直接点击上方按钮下载 APK 或进入网页版。';
    }
    var download = byId('download-btn');
    if (download) download.href = FALLBACK_APK;
    var latestBtn = byId('latest-btn');
    if (latestBtn) latestBtn.href = FALLBACK_MIRROR_APK;
    var officialBtn = byId('official-btn');
    if (officialBtn) officialBtn.href = FALLBACK_OFFICIAL_APK;
  }

  fetch('updates/version.json?ts=' + Date.now(), { cache: 'no-store' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(render)
    .catch(fail);
})();
