(function () {
  "use strict";
  var params = new URLSearchParams(location.search);
  var filePath = decodeURIComponent(params.get("file") || "");
  var fileName = filePath ? filePath.split(/[\\/]/).pop() : "document.docx";
  var baseName = fileName.replace(/\.docx$/i, "");
  var statusEl = document.getElementById("office-local-status");
  var titleEl = document.getElementById("office-local-title");
  var saveBtn = document.getElementById("office-local-save");
  var host = document.getElementById("office-editor-host");
  if (titleEl) titleEl.value = fileName;
  document.title = baseName + " - 深聚办公";

  var dirty = false;
  var saving = false;
  var saveTimer = null;
  var loaded = false;

  function setStatus(text, cls) {
    if (!statusEl) return;
    statusEl.textContent = text || "";
    statusEl.className = "office-status" + (cls ? " " + cls : "");
  }

  function doSave() {
    if (!window.OE || !filePath || saving) return Promise.resolve();
    var html;
    try { html = OE.getHtml(); } catch (e) { setStatus("读取内容失败", ""); return Promise.resolve(); }
    saving = true;
    setStatus("保存中…", "saving");
    return fetch("/api/office/local/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ file: filePath, html: html, name: baseName })
    }).then(function (r) { return r.json(); }).then(function (d) {
      saving = false;
      if (d && d.ok) { dirty = false; setStatus("已保存", "saved"); }
      else { setStatus("保存失败", ""); }
    }).catch(function () { saving = false; setStatus("保存失败", ""); });
  }

  function scheduleSave() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { doSave(); }, 1500);
  }

  function markDirty() {
    if (!loaded) return;
    dirty = true;
    if (!saving) setStatus("未保存", "");
    scheduleSave();
  }

  if (!window.OE) { setStatus("编辑器未就绪", ""); return; }
  OE.init({ host: host, onchange: markDirty });
  if (!filePath) { setStatus("未指定文件", ""); return; }
  setStatus("加载中…", "");
  fetch("/api/office/local/html?file=" + encodeURIComponent(filePath), { cache: "no-store" })
    .then(function (r) {
      if (!r.ok) { return r.text().then(function (t) { throw new Error(t || ("HTTP " + r.status)); }); }
      return r.text();
    })
    .then(function (html) {
      OE.setHtml(html);
      loaded = true;
      dirty = false;
      setStatus("已加载", "saved");
    })
    .catch(function (e) {
      setStatus("加载失败：" + (e && e.message ? e.message : e), "");
    });

  if (saveBtn) saveBtn.addEventListener("click", function () { doSave(); });
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === "s" || e.key === "S")) { e.preventDefault(); doSave(); }
  });
  window.addEventListener("beforeunload", function (e) {
    if (dirty) { e.preventDefault(); e.returnValue = ""; }
  });
})();
