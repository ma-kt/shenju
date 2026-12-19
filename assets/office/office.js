(function () {
  var API = "/api/office/docs";
  var state = { list: [], currentId: null, saveTimer: null, editorReady: false };

  function $(id) { return document.getElementById(id); }
  function fmtTime(ts) {
    var d = new Date(ts), p = function (n) { return n < 10 ? "0" + n : "" + n; };
    return (d.getMonth() + 1) + "/" + d.getDate() + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }
  function fmtSize(b) {
    b = b || 0;
    if (b < 1024) return b + " B";
    if (b < 1048576) return (b / 1024).toFixed(1) + " KB";
    return (b / 1048576).toFixed(2) + " MB";
  }
  function setStatus(text, cls) {
    var el = $("office-status");
    if (!el) return;
    el.textContent = text || "";
    el.className = "office-status" + (cls ? " " + cls : "");
  }
  function currentName() {
    var doc = state.list.find(function (d) { return d.id === state.currentId; });
    return (doc && doc.name ? doc.name : "新建Deeply Office Word文档");
  }

  function renderList() {
    var box = $("office-list");
    if (!box) return;
    box.innerHTML = "";
    if (state.list.length === 0) {
      box.innerHTML = '<div style="padding:22px 10px;text-align:center;color:#9ca3af;font-size:12px;">还没有文档，点击上方「新建」</div>';
      return;
    }
    state.list.forEach(function (doc) {
      var item = document.createElement("div");
      item.className = "office-item" + (doc.id === state.currentId ? " active" : "");
      var nm = document.createElement("div"); nm.className = "name"; nm.textContent = doc.name || "新建Deeply Office Word文档"; nm.title = doc.name || "新建Deeply Office Word文档";
      var mt = document.createElement("div"); mt.className = "meta"; mt.textContent = fmtTime(doc.updatedAt) + " · " + fmtSize(doc.size);
      var del = document.createElement("button"); del.className = "del"; del.title = "删除文档"; del.textContent = "×";
      item.appendChild(nm); item.appendChild(mt); item.appendChild(del);
      item.addEventListener("click", function (e) { if (e.target.classList.contains("del")) return; selectDoc(doc.id); });
      del.addEventListener("click", function (e) { e.stopPropagation(); deleteDoc(doc.id); });
      box.appendChild(item);
    });
  }
  function loadList() {
    fetch(API, { credentials: "include" }).then(function (r) {
      if (r.status === 401) { location.href = "/desktop"; return null; }
      return r.json();
    }).then(function (data) {
      if (!data) return;
      state.list = data.docs || [];
      renderList();
      if (!state.currentId && state.list.length > 0) selectDoc(state.list[0].id);
    }).catch(function () { setStatus("列表加载失败", ""); });
  }
  function selectDoc(id) {
    state.currentId = id;
    renderList();
    var doc = state.list.find(function (d) { return d.id === id; });
    if (doc && $("office-title")) $("office-title").value = doc.name || "";
    var emp = $("office-empty"); if (emp) emp.classList.add("hidden");
    if (state.editorReady) loadDocIntoEditor(id);
  }
  function loadDocIntoEditor(id) {
    if (!window.OE) return;
    setStatus("加载中…", "");
    fetch(API + "/" + id + "/html", { credentials: "include" }).then(function (r) {
      if (r.status === 401) { location.href = "/desktop"; return null; }
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.text();
    }).then(function (html) {
      if (html == null) return;
      window.OE.setHtml(html);
      setStatus("已加载", "saved");
    }).catch(function (e) { setStatus("加载失败：" + e.message, ""); });
  }
  function scheduleSave() {
    if (!state.currentId) return;
    setStatus("保存中…", "saving");
    if (state.saveTimer) clearTimeout(state.saveTimer);
    state.saveTimer = setTimeout(function () { doSave(); }, 500);
  }
  function doSave() {
    if (!state.currentId || !window.OE) return;
    var html = window.OE.getHtml();
    var blob = new Blob([html], { type: "text/html;charset=utf-8" });
    fetch(API + "/" + state.currentId, { method: "PUT", credentials: "include", body: blob }).then(function (r) {
      if (r.status === 401) { location.href = "/desktop"; return; }
      if (!r.ok) throw new Error("HTTP " + r.status);
      setStatus("已保存 " + new Date().toLocaleTimeString(), "saved");
      var doc = state.list.find(function (d) { return d.id === state.currentId; });
      if (doc) { doc.size = blob.size; doc.updatedAt = Date.now(); renderList(); }
    }).catch(function (e) { setStatus("保存失败：" + e.message, ""); });
  }
  function newDoc() {
    fetch(API, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: "{}" }).then(function (r) {
      if (r.status === 401) { location.href = "/desktop"; return null; }
      return r.json();
    }).then(function (doc) {
      if (!doc) return;
      state.list.unshift({ id: doc.id, name: doc.name, updatedAt: doc.updatedAt, size: doc.size });
      renderList();
      selectDoc(doc.id);
      if (window.OE) { window.OE.setHtml(""); window.OE.focus(); }
      var t = $("office-title"); if (t) { t.focus(); t.select(); }
    }).catch(function () { setStatus("新建失败", ""); });
  }
  function deleteDoc(id) {
    var doc = state.list.find(function (d) { return d.id === id; });
    if (!confirm("确定删除文档「" + (doc ? doc.name : "") + "」？此操作不可恢复。")) return;
    fetch(API + "/" + id, { method: "DELETE", credentials: "include" }).then(function () {
      state.list = state.list.filter(function (d) { return d.id !== id; });
      if (state.currentId === id) {
        state.currentId = null;
        if ($("office-title")) $("office-title").value = "";
        var emp = $("office-empty"); if (emp) emp.classList.remove("hidden");
        if (window.OE) window.OE.setHtml("");
      }
      renderList();
      if (!state.currentId && state.list.length > 0) selectDoc(state.list[0].id);
      setStatus("已删除", "saved");
    }).catch(function () { setStatus("删除失败", ""); });
  }
  function renameDoc(id, name) {
    fetch(API + "/" + id, { method: "PATCH", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name }) }).then(function (r) { return r.json(); }).then(function () {
      var doc = state.list.find(function (d) { return d.id === id; });
      if (doc) { doc.name = name; doc.updatedAt = Date.now(); renderList(); }
    }).catch(function () {});
  }

  var OFFICE_FORMATS = [
    { fmt: "docx", label: "Word 文档 .docx", desc: "默认格式，可用 Word / WPS 打开，属性已写入文件" },
    { fmt: "pdf",  label: "PDF .pdf", desc: "在打印对话框中选择「另存为 PDF」" },
    { fmt: "html", label: "网页 .html", desc: "保留段落、表格与基本格式" },
    { fmt: "md",   label: "Markdown .md", desc: "" },
    { fmt: "txt",  label: "纯文本 .txt", desc: "" }
  ];
  function officeEscHtml(str) { return String(str).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function ensureOfficeUI() {
    if (document.getElementById("office-export-style")) return;
    var st = document.createElement("style"); st.id = "office-export-style";
    st.textContent = ".office-menu{position:absolute;z-index:9999;background:#fff;border:1px solid #e5e7eb;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.12);padding:6px;min-width:280px}.office-menu .item{display:flex;flex-direction:column;padding:8px 10px;border-radius:6px;cursor:pointer;font-size:13px;color:#1f2937}.office-menu .item:hover{background:#f3f4f6}.office-menu .item .t{font-weight:600}.office-menu .item .d{font-size:11px;color:#9ca3af;margin-top:2px}.office-menu .sep{height:1px;background:#f0f0f0;margin:6px 4px}.office-props-mask{position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:99998;display:flex;align-items:center;justify-content:center}.office-props-box{background:#fff;border-radius:10px;padding:22px 26px;min-width:380px;max-width:90vw;box-shadow:0 12px 40px rgba(0,0,0,.2)}.office-props-box h3{margin:0 0 12px;font-size:16px}.office-props-box table{width:100%;border-collapse:collapse;font-size:13px}.office-props-box td{padding:7px 0;border-bottom:1px solid #f0f0f0}.office-props-box td:first-child{color:#6b7280;width:120px}.office-props-box .tip{margin-top:12px;font-size:12px;color:#6b7280;line-height:1.7}.office-props-box button{margin-top:16px;padding:7px 18px;border:0;background:#4f46e5;color:#fff;border-radius:6px;cursor:pointer;font-size:13px}";
    document.head.appendChild(st);
  }
  function closeOfficeMenu() { var m = document.getElementById("office-export-menu"); if (m) m.remove(); }
  function triggerDownload(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a"); a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
  }
  function exportAs(fmt) {
    if (!state.currentId) { setStatus("请先选择一个文档", ""); return; }
    closeOfficeMenu();
    if (fmt === "docx") {
      setStatus("正在下载…", "saving");
      fetch(API + "/" + state.currentId, { credentials: "include" }).then(function (r) {
        if (r.status === 401) { location.href = "/desktop"; return null; }
        if (!r.ok) throw new Error("HTTP " + r.status); return r.blob();
      }).then(function (b) { if (b) { triggerDownload(b, currentName() + ".docx"); setStatus("已下载 Word 文档", "saved"); } })
        .catch(function (e) { setStatus("下载失败：" + e.message, ""); });
      return;
    }
    if (fmt === "pdf") {
      setStatus("正在生成 PDF…", "saving");
      fetch(API + "/" + state.currentId + "/convert?format=html", { credentials: "include" }).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status); return r.text();
      }).then(function (html) {
        var w = window.open("", "_blank");
        if (!w) { setStatus("请允许浏览器弹窗后重试", ""); return; }
        w.document.open(); w.document.write(html); w.document.close();
        w.onload = function () { try { w.focus(); w.print(); } catch (e) {} };
        setStatus("已在新窗口打开，请在打印对话框选择「另存为 PDF」", "saved");
      }).catch(function (e) { setStatus("生成失败：" + e.message, ""); });
      return;
    }
    setStatus("正在转换…", "saving");
    fetch(API + "/" + state.currentId + "/convert?format=" + fmt, { credentials: "include" }).then(function (r) {
      if (r.status === 401) { location.href = "/desktop"; return null; }
      if (!r.ok) throw new Error("HTTP " + r.status); return r.blob();
    }).then(function (b) {
      if (!b) return;
      triggerDownload(b, currentName() + "." + fmt);
      setStatus("已转换并下载 ." + fmt, "saved");
    }).catch(function (e) { setStatus("转换失败：" + e.message, ""); });
  }
  function toggleExportMenu(anchor) {
    ensureOfficeUI();
    if (document.getElementById("office-export-menu")) { closeOfficeMenu(); return; }
    var menu = document.createElement("div"); menu.id = "office-export-menu"; menu.className = "office-menu";
    OFFICE_FORMATS.forEach(function (f, i) {
      if (i === 1 || i === 3) { var sep = document.createElement("div"); sep.className = "sep"; menu.appendChild(sep); }
      var it = document.createElement("div"); it.className = "item";
      it.innerHTML = '<span class="t">' + officeEscHtml(f.label) + '</span>' + (f.desc ? '<span class="d">' + officeEscHtml(f.desc) + '</span>' : '');
      it.addEventListener("click", function () { exportAs(f.fmt); });
      menu.appendChild(it);
    });
    document.body.appendChild(menu);
    var rect = anchor.getBoundingClientRect();
    menu.style.top = (rect.bottom + window.scrollY + 4) + "px";
    menu.style.left = (rect.right + window.scrollX - menu.offsetWidth) + "px";
    setTimeout(function () {
      document.addEventListener("click", function onClick(e) {
        if (!menu.contains(e.target) && e.target !== anchor) { closeOfficeMenu(); document.removeEventListener("click", onClick); }
      });
    }, 0);
  }
  function showProps() {
    ensureOfficeUI();
    var doc = state.list.find(function (d) { return d.id === state.currentId; });
    var name = doc ? doc.name : "新建Deeply Office Word文档";
    var mask = document.createElement("div"); mask.className = "office-props-mask";
    mask.innerHTML = '<div class="office-props-box">' +
      '<h3>文档属性（已自动写入文件）</h3>' +
      '<table>' +
      '<tr><td>标题</td><td>' + officeEscHtml(name) + '</td></tr>' +
      '<tr><td>创建者</td><td>访客</td></tr>' +
      '<tr><td>最后保存者</td><td>访客</td></tr>' +
      '<tr><td>程序 / 平台</td><td>深聚办公</td></tr>' +
      '<tr><td>修改时间</td><td>' + officeEscHtml(new Date().toLocaleString()) + '</td></tr>' +
      '</table>' +
      '<div class="tip">以上属性已写入 .docx 文件内部（docProps/core.xml 与 app.xml）。<br>下载文档后，在 Windows 资源管理器中 <b>右键文件 → 属性 → 详细信息</b>，即可看到「作者：访客」「程序名称：深聚办公」等信息，无需手动填写。</div>' +
      '<button type="button" id="office-props-close">知道了</button>' +
      '</div>';
    document.body.appendChild(mask);
    mask.addEventListener("click", function (e) { if (e.target === mask) mask.remove(); });
    document.getElementById("office-props-close").addEventListener("click", function () { mask.remove(); });
  }

  function initEditor() {
    var host = $("office-editor-host");
    if (!host || !window.OE) return;
    window.OE.init({
      host: host,
      onchange: function () { scheduleSave(); }
    });
    state.editorReady = true;
    var loader = $("office-loader"); if (loader) loader.classList.add("hidden");
  }

  document.addEventListener("DOMContentLoaded", function () {
    initEditor();
    var nb = $("office-new"); if (nb) nb.addEventListener("click", newDoc);
    var title = $("office-title"), renameTimer;
    if (title) title.addEventListener("input", function () {
      if (!state.currentId) return;
      if (renameTimer) clearTimeout(renameTimer);
      var val = title.value;
      renameTimer = setTimeout(function () { renameDoc(state.currentId, val); }, 600);
    });
    var dl = $("office-download");
    if (dl) {
      dl.addEventListener("click", function (e) { e.stopPropagation(); toggleExportMenu(dl); });
      var pb = document.createElement("button"); pb.className = "office-btn"; pb.type = "button"; pb.textContent = "属性"; pb.title = "查看文档属性";
      pb.addEventListener("click", function () { showProps(); });
      dl.parentNode.insertBefore(pb, dl);
    }
    loadList();
  });
})();
