(function () {
  var API = "/api/office/docs";
  var state = { list: [], currentId: null, editorReady: false, pendingId: null, saveTimer: null };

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
    el.textContent = text || "";
    el.className = "office-status" + (cls ? " " + cls : "");
  }
  function renderList() {
    var box = $("office-list");
    box.innerHTML = "";
    if (state.list.length === 0) {
      box.innerHTML = '<div style="padding:22px 10px;text-align:center;color:#9ca3af;font-size:12px;">还没有文档，点击上方新建</div>';
      return;
    }
    state.list.forEach(function (doc) {
      var item = document.createElement("div");
      item.className = "office-item" + (doc.id === state.currentId ? " active" : "");
      var nm = document.createElement("div"); nm.className = "name"; nm.textContent = doc.name || "未命名文档"; nm.title = doc.name || "未命名文档";
      var mt = document.createElement("div"); mt.className = "meta"; mt.textContent = fmtTime(doc.updatedAt) + " · " + fmtSize(doc.size);
      var del = document.createElement("button"); del.className = "del"; del.title = "删除"; del.textContent = "×";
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
    if (doc) $("office-title").value = doc.name || "";
    $("office-empty").classList.add("hidden");
    if (state.editorReady) loadDocIntoEditor(id);
    else state.pendingId = id;
  }
  function loadDocIntoEditor(id) {
    setStatus("加载中…", "");
    fetch(API + "/" + id, { credentials: "include" }).then(function (r) {
      if (r.status === 401) { location.href = "/desktop"; return null; }
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.arrayBuffer();
    }).then(function (buf) {
      if (!buf) return;
      var arr = Array.from(new Uint8Array(buf));
      window.__officePost({ type: "update", content: { data: arr } });
      setStatus("已加载 " + fmtSize(buf.byteLength), "saved");
    }).catch(function (e) { setStatus("加载失败：" + e.message, ""); });
  }
  function scheduleSave(content) {
    if (!state.currentId) return;
    setStatus("保存中…", "saving");
    if (state.saveTimer) clearTimeout(state.saveTimer);
    state.saveTimer = setTimeout(function () { doSave(content); }, 400);
  }
  function doSave(content) {
    if (!state.currentId) return;
    var arr;
    if (Array.isArray(content)) arr = content;
    else if (content && Array.isArray(content.data)) arr = content.data;
    else if (content && content.byteLength) arr = Array.from(new Uint8Array(content));
    else return;
    var blob = new Blob([new Uint8Array(arr)], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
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
      var t = $("office-title"); t.focus(); t.select();
    }).catch(function () { setStatus("新建失败", ""); });
  }
  function deleteDoc(id) {
    var doc = state.list.find(function (d) { return d.id === id; });
    if (!confirm("确定删除文档「" + (doc ? doc.name : "") + "」？此操作不可恢复。")) return;
    fetch(API + "/" + id, { method: "DELETE", credentials: "include" }).then(function () {
      state.list = state.list.filter(function (d) { return d.id !== id; });
      if (state.currentId === id) { state.currentId = null; $("office-title").value = ""; $("office-empty").classList.remove("hidden"); }
      renderList();
      if (!state.currentId && state.list.length > 0) selectDoc(state.list[0].id);
    }).catch(function () { setStatus("删除失败", ""); });
  }
  function renameDoc(id, name) {
    fetch(API + "/" + id, { method: "PATCH", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name }) }).then(function (r) { return r.json(); }).then(function () {
      var doc = state.list.find(function (d) { return d.id === id; });
      if (doc) { doc.name = name; doc.updatedAt = Date.now(); renderList(); }
    }).catch(function () {});
  }

  // ===== 编辑器 ↔ 宿主 消息桥 =====
  window.__officeOnMsg = function (m) {
    if (!m || !m.type) return;
    if (m.type === "ready") {
      state.editorReady = true;
      $("office-loader").classList.add("hidden");
      if (state.pendingId) { var pid = state.pendingId; state.pendingId = null; loadDocIntoEditor(pid); }
      else if (state.currentId) loadDocIntoEditor(state.currentId);
    } else if (m.type === "update" && m.content) {
      scheduleSave(m.content);
    }
  };
  // 极端时序：main.js 在 office.js 之前已发 ready
  if (window.__officeMsgs && window.__officeMsgs.some(function (x) { return x && x.type === "ready"; })) {
    state.editorReady = true;
    setTimeout(function () { if ($("office-loader")) $("office-loader").classList.add("hidden"); }, 0);
  }

  document.addEventListener("DOMContentLoaded", function () {
    $("office-new").addEventListener("click", newDoc);
    var title = $("office-title"), renameTimer;
    title.addEventListener("input", function () {
      if (!state.currentId) return;
      if (renameTimer) clearTimeout(renameTimer);
      var val = title.value;
      renameTimer = setTimeout(function () { renameDoc(state.currentId, val); }, 600);
    });
    $("office-download").addEventListener("click", function () {
      if (!state.currentId) { alert("请先选择一个文档"); return; }
      var doc = state.list.find(function (d) { return d.id === state.currentId; });
      var name = (doc && doc.name ? doc.name : "文档") + ".docx";
      fetch(API + "/" + state.currentId, { credentials: "include" }).then(function (r) { return r.blob(); }).then(function (blob) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url; a.download = name; document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1000);
      });
    });
    loadList();
    setTimeout(function () { if ($("office-loader")) $("office-loader").classList.add("hidden"); }, 15000);
  });
})();
