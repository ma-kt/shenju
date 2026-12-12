(function () {
  const S = window.SJ;
  if (!S) return;
  const root = S.root;
  S.attachViews({ mobile: S.mobile || null, desktop: S.desktop || null });
  root.addEventListener("click", S.onClick);
  root.addEventListener("input", S.onInput);
  root.addEventListener("keydown", S.onKeydown);
  root.addEventListener("change", S.onChange);
  if (window.MiniUI) window.MiniUI.init({ state: S.state, toast: S.toast });
  if (S.mode === "mobile" && S.mobile && S.mobile.bindMiniGesture) S.mobile.bindMiniGesture();
    S.start();
  checkChangelog();
  startAutoUpdate();
})();

function startAutoUpdate() {
  var KEY = "sj_app_hash";
  var last = "";
  var first = true;
  var skip = 0;
  var started = false;
  function maybeReload(hash) {
    if (!hash) return;
    if (first) {
      first = false;
      last = hash;
      try { localStorage.setItem(KEY, last); } catch (e) {}
      return;
    }
    if (hash === last) return;
    try { localStorage.setItem(KEY, hash); } catch (e) {}
    if (!window.SJ || !SJ.state || !SJ.state.user || SJ.state.booting) {
      last = hash;
      return;
    }
    var el = document.activeElement;
    var typing = el && (el.tagName === "TEXTAREA" || el.tagName === "INPUT" || el.isContentEditable);
    if (typing && skip < 3) {
      skip++;
      return;
    }
    skip = 0;
    if (window.SJ && SJ.toast) SJ.toast("发现新版本，正在更新…");
    last = hash;
    location.reload();
  }
  function apply(d) {
    if (!d || !d.assetHash) return;
    maybeReload(d.assetHash);
  }
  function ping() {
    if (document.hidden) return;
    fetch("/api/app/version", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(apply)
      .catch(function () {});
  }
  function connectSSE() {
    if (typeof EventSource === "undefined") return false;
    var es = new EventSource("/api/app/updates");
    function onMsg(e) {
      try { maybeReload(JSON.parse(e.data).assetHash); } catch (err) {}
    }
    es.addEventListener("ready", onMsg);
    es.addEventListener("update", onMsg);
    es.onerror = function () {};
    return true;
  }
  function start() {
    if (started) return;
    started = true;
    connectSSE();
    setInterval(ping, 30000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) ping();
    });
    ping();
  }
  start();
}

function checkChangelog() {
  if (window.APP_MUSIC_ONLY) return;
  var KEY = "sj_changelog_v1";
  var last = "";
  try { last = localStorage.getItem(KEY) || ""; } catch (e) {}
  fetch("/api/app/version", { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (!data || !data.assetHash) return;
      if (data.assetHash !== last) showChangelogSheet(data);
    })
    .catch(function () {});
}

function showChangelogSheet(data) {
  var S = window.SJ;
  var KEY = "sj_changelog_v1";
  var items = (data.changelog || []).map(function (t) {
    return '<div class="ch-log-item">- ' + S.esc(t) + "</div>";
  }).join("");
  if (!items) items = '<div class="ch-log-item">- 体验优化与问题修复</div>';
  var ver = S.esc(data.version || "");
  var sheet = document.createElement("div");
  sheet.className = "ch-sheet";
  sheet.innerHTML =
    '<div class="ch-sheet-mask"></div>' +
    '<div class="ch-sheet-box">' +
    "<h2>深聚 · 版本介绍</h2>" +
    '<div class="ch-sheet-ver">v' + ver + "</div>" +
    '<div class="ch-sheet-tip">本次更新内容</div>' +
    '<div class="ch-log-list">' + items + "</div>" +
    '<button class="ch-sheet-btn" type="button">开始体验</button>' +
    "</div>";
  document.body.appendChild(sheet);
  sheet.querySelector(".ch-sheet-btn").addEventListener("click", function () {
    try { localStorage.setItem(KEY, data.assetHash); } catch (e) {}
    sheet.remove();
  });
}