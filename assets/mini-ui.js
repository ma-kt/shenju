window.ic = window.ic || function (n) {
  var a = {
    "x": ["M18 6 6 18", "M6 6l12 12"],
    "check": ["M20 6 9 17l-5-5"],
    "check-circle": ["M22 11.08V12a10 10 0 1 1-5.93-9.14", "m9 11 3 3L22 4"],
    "search": ["m21 21-4.3-4.3", "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"],
    "message-circle": ["M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z", "M8 10h8", "M8 14h5"],
    "users": ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8z", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
    "chevron-down": ["m6 9 6 6 6-6"],
    "chevron-up": ["m18 15-6-6-6 6"],
    "chevron-left": ["m15 18-6-6 6-6"],
    "chevron-right": ["m9 18 6-6-6-6"],
    "corner-up-left": ["M9 14l-4-4 4-4", "M5 10h11a4 4 0 0 1 4 4v6"],
    "volume-2": ["M11 5 6 9H2v6h4l5 4V5z", "M15.54 8.46a5 5 0 0 1 0 7.07", "M19.07 4.93a10 10 0 0 1 0 14.14"],
    "file-text": ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M16 13H8", "M16 17H8", "M10 9H8"],
    "log-out": ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "m16 17 5-5-5-5", "M21 12H9"],
    "megaphone": ["m3 11 18-5v12L3 14v-3z", "M11.6 16.8a3 3 0 1 1-5.8-1.6"],
    "pen": ["M12 20h9", "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"],
    "trash": ["M3 6h18", "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", "m10 11 6 6", "m16 11-6 6"],
    "coins": ["M8 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12z", "M18.09 10.37A6 6 0 1 1 10.34 18", "M7 6h1v4", "m16.71 13.88.7.71-2.82 2.82"],
    "gift": ["M20 12v10H4V12", "M2 7h20v5H2z", "M12 22V7", "M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z", "M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"],
    "clipboard-list": ["M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", "M9 2h6v4H9z", "M8 12h2", "M8 16h2", "M14 12h2", "M14 16h2"],
    "settings": ["M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
    "building": ["M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", "M10 6h4", "M10 10h4", "M10 14h4", "M10 18h4"],
    "eye": ["M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
    "video": ["m22 8-6 4 6 4V8Z", "M14 6H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2z"],
    "package": ["m7.5 4.27 9 5.15", "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z", "m3.3 7 8.7 5 8.7-5", "M12 22V12"],
    "puzzle": ["M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"],
    "rocket": ["M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z", "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z", "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0", "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"],
    "key": ["m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4", "m21 2-9.6 9.6", "M17.6 16.6 18 14l-5 5H8v2l3 3 2-2 2.6 2.6a2 2 0 0 0 2.8 0l2.2-2.2a2 2 0 0 0 0-2.8z"],
    "bar-chart": ["M3 3v18h18", "M7 16v-5", "M12 16V8", "M17 16v-3"],
    "music": ["M9 18V5l12-2v13", "M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0z", "M21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"],
    "grid": ["M3 3h7v7H3z", "M14 3h7v7h-7z", "M14 14h7v7h-7z", "M3 14h7v7H3z"],
    "gamepad": ["M6 12h4", "M8 10v4", "M15 13h.01", "M18 11h.01", "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"],
    "user": ["M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"],
    "bell": ["M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9", "M10.3 21a1.94 1.94 0 0 0 3.4 0"],
    "home": ["m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "M9 22V12h6v10"],
    "menu": ["M4 6h16", "M4 12h16", "M4 18h16"],
    "arrow-left": ["m12 19-7-7 7-7", "M19 12H5"],
    "shopping-cart": ["M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z", "M3 6h18", "M16 10a4 4 0 0 1-8 0"],
    "wrench": ["M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"],
    "sparkle": ["M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"],
    "book-open": ["M12 7v14", "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"],
    "pause": ["M8 5v14", "M16 5v14"],
    "play": ["M6 4l14 8-14 8z"],
    "skip-back": ["M19 20 9 12l10-8v16z", "M5 19V5"],
    "skip-forward": ["M5 4l10 8-10 8V4z", "M19 5v14"]
  };
  var p = a[n];
  if (!p) return n;
  var d = '';
  for (var i = 0; i < p.length; i++) d += '<path d="' + p[i] + '"/>';
  return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
};

(function () {
  "use strict";

  var TOAST = function () {};
  var APP_STATE = null;
  var LAYER = null;

  var RENDER = function () { paint(); };

  var SCHOOL_NAME = "广东省汕头市潮阳区贵屿中学 2026-2027学年度 八年级（1）（2）班 道德与法治 网";

  var MINI_APPS = [
    {
      id: "guiyu",
      name: "贵屿中学 道德与法治 网",
      sub: "2026-2027学年度 · 八年级（1）（2）班",
      icon: window.ic('book-open'),
      color: "linear-gradient(150deg,#3b82f6,#1d4ed8)",
      ready: true,
      full: SCHOOL_NAME,
      keywords: [
        "广东省汕头市潮阳区贵屿中学",
        "汕头市潮阳区贵屿中学",
        "潮阳区贵屿中学",
        "贵屿中学",
        "2026-2027学年度",
        "八年级（1）（2）班",
        "八年级（1）班",
        "八年级（2）班",
        "八年级1班",
        "八年级2班",
        "道德与法治",
        "道德与法治网",
        "guiyu"
      ]
    },
    { id: "soon1", name: "敬请期待", sub: "更多小程序陆续上线", icon: window.ic('sparkle'), color: "linear-gradient(150deg,#94a3b8,#64748b)", ready: false },
    { id: "soon2", name: "敬请期待", sub: "更多小程序陆续上线", icon: window.ic('sparkle'), color: "linear-gradient(150deg,#94a3b8,#64748b)", ready: false }
  ];

  var ROLE_NAME = { student: "普通学生", groupleaderc: "收发作业组长", groupleaderd: "听背诵组长", groupleaderb: "预留组长", representative: "课代表" };
  var ROLE_BADGE = { student: "学生", groupleaderc: "C类", groupleaderd: "D类", groupleaderb: "B类", representative: "A类" };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function api(method, url, body) {
    var opt = { method: method, credentials: "same-origin", headers: {} };
    if (body !== undefined) {
      opt.headers["Content-Type"] = "application/json";
      opt.body = JSON.stringify(body);
    }
    return fetch(url, opt).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) throw new Error((data && data.error) || "请求失败（" + res.status + "）");
        return data;
      });
    });
  }

  function M() {
    return APP_STATE.mini;
  }

  function init(opts) {
    TOAST = (opts && opts.toast) || TOAST;
    APP_STATE = opts && opts.state;
    var m = APP_STATE.mini || {};
    var base = {
      open: false,
      appId: null,
      search: "",
      loading: false,
      error: "",
      info: "",
      authRole: "student",
      authMode: "login",
      form: { classId: "82", studentNo: "", name: "", password: "", password2: "", roleCode: "D" },
      session: null,
      screen: "auth",
      home: null,
      notify: null,
      staff: null,
      staffData: null,
      classes: [],
      unregistered: null,
      cSel: "",
      cList: null,
      cUnsub: {},
      dTable: null,
      dSel: {},
      dEdit: null,
      aReviews: null,
      aLeaders: null,
      aLogs: null,
      aAssign: { title: "", content: "", deadline: "" },
      aAnn: { type: "通知", title: "", content: "" },
      faceVector: null,
      recoverMode: false,
      recoverStep: 1,
      recoverFound: null,
      recoverPass: "",
      recoverPass2: ""
    };
    Object.keys(base).forEach(function (k) {
      if (m[k] === undefined) m[k] = base[k];
    });
    APP_STATE.mini = m;
    ensureLayer();
    bindLayer();
    paint();
  }

  function ensureLayer() {
    if (LAYER && LAYER.parentNode) return LAYER;
    LAYER = document.createElement("div");
    LAYER.className = "mi-layer";
    document.body.appendChild(LAYER);
    return LAYER;
  }

  function paint() {
    if (!APP_STATE || !APP_STATE.mini) return;
    var layer = ensureLayer();
    var m = M();
    if (!m.open) {
      layer.innerHTML = "";
      layer.classList.remove("on");
      return;
    }
    layer.classList.add("on");
    var inner = m.appId ? shellHtml() : centerHtml();
    layer.innerHTML = '<div class="mi-overlay">' + inner + "</div>";
    if (!m.appId) applySearchFilter(m.search);
  }

  function bindLayer() {
    var layer = ensureLayer();
    if (layer.getAttribute("data-bound")) return;
    layer.setAttribute("data-bound", "1");
    layer.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest("[data-mia]") : null;
      if (!el) {
        var mask = e.target.closest ? e.target.closest(".mi-overlay") : null;
        if (mask && !e.target.closest(".mi-center") && !e.target.closest(".mi-app")) {
          closeCenter();
        }
        return;
      }
      action(el.getAttribute("data-mia"), el);
    });
    layer.addEventListener("input", function (e) {
      var el = e.target.closest ? e.target.closest("[data-mf]") : null;
      if (!el) return;
      onField(el.getAttribute("data-mf"), el.value);
    });
    layer.addEventListener("change", function (e) {
      var el = e.target.closest ? e.target.closest("[data-mf]") : null;
      if (!el) return;
      onField(el.getAttribute("data-mf"), el.value);
    });
  }

  function fail(msg) {
    M().error = msg;
    RENDER();
  }

  function done(msg) {
    M().error = "";
    M().info = msg;
    RENDER();
  }

  /* ---------- 小程序中心 ---------- */

  function openCenter() {
    M().open = true;
    M().appId = null;
    M().search = "";
    RENDER();
  }

  function closeCenter() {
    M().open = false;
    M().appId = null;
    RENDER();
  }

  function openApp(id) {
    var app = MINI_APPS.filter(function (x) { return x.id === id; })[0];
    if (!app || !app.ready) {
      TOAST("该小程序暂未上线");
      return;
    }
    M().appId = id;
    M().screen = "auth";
    M().recoverMode = false;
    M().recoverStep = 1;
    M().recoverFound = null;
    M().error = "";
    M().info = "";
    RENDER();
    api("GET", "/api/mini/session").then(function (d) {
      if (d && d.account) {
        M().session = d.account;
        M().screen = d.account.role === "student" ? "home" : "staff";
        RENDER();
        if (d.account.role === "student") loadHome();
        else loadStaff();
      }
    }).catch(function () {});
  }

  function leaveApp() {
    M().appId = null;
    M().screen = "auth";
    RENDER();
  }

  function searchText(a) {
    var parts = [a.name, a.sub, a.full || ""];
    (a.keywords || []).forEach(function (k) { parts.push(k); });
    return norm(parts.join(" "));
  }

  function norm(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .replace(/[\s\u3000]+/g, "")
      .replace(/\u2014|\u2013/g, "-");
  }

  function applySearchFilter(q) {
    var layer = LAYER;
    if (!layer) return;
    var key = norm(q);
    var cards = layer.querySelectorAll(".mi-card");
    var shown = 0;
    Array.prototype.forEach.call(cards, function (c) {
      var hit = !key || norm(c.getAttribute("data-search") || "").indexOf(key) >= 0;
      c.hidden = !hit;
      if (hit) shown++;
    });
    var empty = layer.querySelector(".mi-empty");
    if (empty) empty.hidden = shown > 0;
    var clr = layer.querySelector(".mi-search-clear");
    if (clr) clr.hidden = !key;
  }

  function centerHtml() {
    var m = M();
    var html = '<div class="mi-center">';
    html += '<div class="mi-center-head"><h1>小程序</h1><button class="mi-close" data-mia="close-center">' + window.ic('x') + '</button></div>';
    html += '<div class="mi-search">';
    html += '<span class="mi-search-ico">' + window.ic('search') + '</span>';
    html += '<input class="mi-search-input" type="search" data-mf="miniSearch" autocomplete="off" placeholder="搜索小程序、学校、班级" value="' + esc(m.search) + '">';
    html += '<button class="mi-search-clear" data-mia="clear-search"' + (m.search ? "" : " hidden") + ">' + window.ic('x') + '</button>";
    html += "</div>";
    html += '<div class="mi-grid">';
    MINI_APPS.forEach(function (a) {
      html += '<button class="mi-card' + (a.ready ? "" : " disabled") + '" data-mia="open-app" data-id="' + a.id + '" data-search="' + esc(searchText(a)) + '">';
      html += '<span class="mi-card-icon" style="background:' + a.color + '">' + a.icon + "</span>";
      html += '<b>' + esc(a.name) + "</b><span>" + esc(a.sub) + "</span></button>";
    });
    html += "</div>";
    html += '<div class="mi-empty" hidden>未找到相关小程序</div>';
    html += '<div class="mi-center-tip">手机版在首页向上滑动即可打开小程序中心</div>';
    html += "</div>";
    return html;
  }

  /* ---------- 小程序外壳 ---------- */

  function shellHtml() {
    var m = M();
    var app = MINI_APPS.filter(function (x) { return x.id === m.appId; })[0] || MINI_APPS[0];
    var html = '<div class="mi-app">';
    html += '<div class="mi-nav"><button class="mi-back" data-mia="leave-app">' + window.ic('arrow-left') + '</button>';
    html += '<div class="mi-nav-title"><b>' + esc(app.name) + "</b><span>" + esc(app.sub) + "</span></div>";
    if (m.session) {
      html += '<span class="mi-badge">' + esc(ROLE_BADGE[m.session.role] || "") + "</span>";
    } else {
      html += '<span class="mi-nav-spacer"></span>';
    }
    html += "</div>";
    html += '<div class="mi-body">';
    if (m.loading) {
      html += '<div class="mi-loading">加载中…</div>';
    } else if (m.screen === "auth" || !m.session) {
      html += m.recoverMode ? recoverHtml() : authHtml();
    } else if (m.screen === "notify") {
      html += notifyHtml();
    } else if (m.screen === "me") {
      html += meHtml();
    } else if (m.screen === "staff") {
      html += staffHtml();
    } else {
      html += homeHtml();
    }
    html += "</div>";
    if (m.session && (m.screen === "home" || m.screen === "notify" || m.screen === "me")) {
      html += studentTabHtml();
    }
    if (m.error) html += '<div class="mi-alert err">' + esc(m.error) + "</div>";
    else if (m.info) html += '<div class="mi-alert ok">' + esc(m.info) + "</div>";
    html += "</div>";
    return html;
  }

  function studentTabHtml() {
    var m = M();
    var tabs = [
      { id: "home", label: "首页", icon: window.ic('home') },
      { id: "notify", label: "通知", icon: window.ic('bell') },
      { id: "me", label: "我的", icon: window.ic('user') }
    ];
    var html = '<nav class="mi-tabbar">';
    tabs.forEach(function (t) {
      html += '<button class="mi-tab' + (m.screen === t.id ? " active" : "") + '" data-mia="student-tab" data-id="' + t.id + '">';
      html += '<span>' + t.icon + "</span><b>" + t.label + "</b></button>";
    });
    html += "</nav>";
    return html;
  }

  /* ---------- 登录 / 注册 ---------- */

  function authHtml() {
    var m = M();
    var f = m.form;
    var isStudent = m.authRole === "student";
    var html = '<div class="mi-auth">';
    html += '<div class="mi-auth-title">' + esc(SCHOOL_NAME) + "</div>";
    html += '<div class="mi-role-row">';
    ["student", "A", "B", "C", "D"].forEach(function (r) {
      var active = (isStudent && r === "student") || (!isStudent && f.roleCode === r);
      html += '<button class="mi-role' + (active ? " active" : "") + '" data-mia="auth-role" data-id="' + r + '">' + (r === "student" ? "学生" : r + "类") + "</button>";
    });
    html += "</div>";

    if (isStudent) {
      html += '<div class="mi-seg">';
      html += '<button class="mi-seg-btn' + (m.authMode === "login" ? " active" : "") + '" data-mia="auth-mode" data-id="login">登录</button>';
      html += '<button class="mi-seg-btn' + (m.authMode === "register" ? " active" : "") + '" data-mia="auth-mode" data-id="register">注册</button>';
      html += "</div>";
    }

    html += '<div class="mi-form">';
    if (isStudent && m.authMode === "register") {
      html += '<label class="mi-field"><span>班级</span><select data-mf="classId">';
      var classes = m.classes.length ? m.classes : [{ id: "82", label: "八年级（2）班", reserved: false }, { id: "81", label: "八年级（1）班", reserved: true }];
      classes.forEach(function (c) {
        html += '<option value="' + c.id + '"' + (f.classId === c.id ? " selected" : "") + ">" + esc(c.label) + (c.reserved ? "（预留）" : "") + "</option>";
      });
      html += "</select></label>";
    }
    html += '<label class="mi-field"><span>学号</span><input data-mf="studentNo" value="' + esc(f.studentNo) + '" placeholder="请输入学号" autocomplete="off"></label>';
    if (isStudent && m.authMode === "register") {
      html += '<label class="mi-field"><span>姓名</span><input data-mf="name" value="' + esc(f.name) + '" placeholder="请输入姓名（须与名单一致）" autocomplete="off"></label>';
    }
    html += '<label class="mi-field"><span>密码</span><input data-mf="password" type="password" value="' + esc(f.password) + '" placeholder="至少 6 位" autocomplete="off"></label>';
    if (isStudent && m.authMode === "register") {
      html += '<label class="mi-field"><span>确认</span><input data-mf="password2" type="password" value="' + esc(f.password2) + '" placeholder="再次输入密码" autocomplete="off"></label>';
    }
    html += "</div>";

    if (!isStudent) {
      html += '<div class="mi-face-tip">' + (m.faceVector ? window.ic('check-circle') + " 人脸已采集，可直接登录" : "登录需采集人脸特征用于身份核验") + "</div>";
      html += '<div class="mi-btn-row"><button class="mi-btn ghost" data-mia="face-capture">' + (m.faceVector ? "重新采集人脸" : "采集人脸") + "</button></div>";
      if (f.roleCode === "B") {
        html += '<div class="mi-note">B 类后台为预留模块，当前尚无组长名单，暂不可登录。</div>';
      }
    }

    html += '<button class="mi-btn primary" data-mia="auth-submit">' + (isStudent ? (m.authMode === "register" ? "注册" : "登录") : "验证并登录") + "</button>";
    html += '<div class="mi-hint">名单由课代表统一导入，若学号姓名不符请联系课代表</div>';
    html += '<button class="mi-btn ghost" data-mia="recover-open">找回账号 / 密码</button>';
    html += "</div>";
    return html;
  }

  /* ---------- 找回账号 / 密码 ---------- */

  function recoverHtml() {
    var m = M();
    var isStudent = m.authRole === "student";
    var html = '<div class="mi-recover">';
    html += '<div class="mi-auth-title">' + (isStudent ? "学生账号找回" : "后台人员账号找回（需人脸核验）") + "</div>";

    if (m.recoverStep === 1) {
      html += '<div class="mi-form">';
      html += '<label class="mi-field"><span>姓名</span><input data-mf="recoverName" value="' + esc(m.form.name) + '" placeholder="请输入姓名"></label>';
      html += '<label class="mi-field"><span>学号</span><input data-mf="recoverNo" value="' + esc(m.form.studentNo) + '" placeholder="' + (isStudent ? "请输入学号（或仅填后两位）" : "请输入完整学号") + '"></label>';
      if (isStudent) {
        html += '<label class="mi-field"><span>学号尾</span><input data-mf="recoverTail" value="' + esc(m.form.tail || "") + '" placeholder="学号后两位，可留空"></label>';
      }
      html += "</div>";
      html += '<button class="mi-btn primary" data-mia="recover-search">' + (isStudent ? "查找账号" : "人脸核验并查找") + "</button>";
      html += '<div class="mi-hint">学生可通过「姓名 + 学号后两位」找回；后台人员需人脸核验</div>';
    } else if (m.recoverStep === 2) {
      var list = m.recoverFound || [];
      html += '<div class="mi-section"><div class="mi-section-head"><b>匹配到的账号</b><span>' + list.length + " 个</span></div>";
      if (!list.length) html += '<div class="mi-empty">未找到匹配账号</div>';
      list.forEach(function (x) {
        html += '<button class="mi-row" data-mia="recover-pick" data-id="' + esc(x.studentNo) + '">';
        html += '<div class="mi-row-main"><b>' + esc(x.name) + "</b><span>学号 " + esc(x.studentNo) + "</span></div>";
        html += '<span class="mi-mini-btn">选择</span></button>';
      });
      html += "</div>";
      html += '<button class="mi-btn ghost" data-mia="recover-back">重新查找</button>';
    } else {
      html += '<div class="mi-note">正在重置：' + esc(m.form.name) + " · " + esc(m.form.studentNo) + "</div>";
      html += '<div class="mi-form">';
      html += '<label class="mi-field"><span>新密码</span><input data-mf="recoverPass" type="password" value="' + esc(m.recoverPass) + '" placeholder="至少 6 位"></label>';
      html += '<label class="mi-field"><span>确认</span><input data-mf="recoverPass2" type="password" value="' + esc(m.recoverPass2) + '" placeholder="再次输入"></label>';
      html += "</div>";
      html += '<button class="mi-btn primary" data-mia="recover-reset">确认重置密码</button>';
    }

    html += '<button class="mi-btn ghost" data-mia="recover-close">返回登录</button>';
    html += "</div>";
    return html;
  }

  function recoverOpen() {
    var m = M();
    m.recoverMode = true;
    m.recoverStep = 1;
    m.recoverFound = null;
    m.recoverPass = "";
    m.recoverPass2 = "";
    m.error = "";
    m.info = "";
    RENDER();
  }

  function recoverClose() {
    var m = M();
    m.recoverMode = false;
    m.recoverStep = 1;
    m.recoverFound = null;
    m.error = "";
    m.info = "";
    RENDER();
  }

  function recoverSearch() {
    var m = M();
    var f = m.form;
    var isStudent = m.authRole === "student";
    if (!f.name.trim()) return fail("请输入姓名");
    if (!isStudent && !f.studentNo.trim()) return fail("请输入完整学号");
    if (isStudent && !f.studentNo.trim() && !(f.tail || "").trim()) return fail("请填写学号或学号后两位");

    if (isStudent) {
      var payload = { name: f.name.trim(), tail: (f.tail || "").trim() };
      if (f.studentNo.trim() && !payload.tail) payload.tail = f.studentNo.trim().slice(-2);
      api("POST", "/api/mini/recover/account", payload)
        .then(function (d) {
          m.recoverFound = d.list || [];
          m.recoverStep = 2;
          m.error = "";
          RENDER();
        })
        .catch(function (e) { fail(e.message); });
      return;
    }

    needFace(function (vec) {
      api("POST", "/api/mini/staff-recover/account", { name: f.name.trim(), studentNo: f.studentNo.trim(), faceVector: vec })
        .then(function (d) {
          m.recoverFound = [{ studentNo: d.studentNo, name: d.name }];
          m.recoverStep = 2;
          m.error = "";
          m.info = "人脸核验通过（" + (d.roleBadge || "") + " " + (d.roleLabel || "") + "）";
          RENDER();
        })
        .catch(function (e) { fail(e.message); });
    });
  }

  function recoverPick(no) {
    var m = M();
    var hit = (m.recoverFound || []).filter(function (x) { return x.studentNo === no; })[0];
    if (!hit) return;
    m.form.studentNo = hit.studentNo;
    m.form.name = hit.name;
    m.recoverStep = 3;
    m.error = "";
    RENDER();
  }

  function recoverReset() {
    var m = M();
    var f = m.form;
    var isStudent = m.authRole === "student";
    if (m.recoverPass.length < 6) return fail("密码不少于 6 位");
    if (m.recoverPass !== m.recoverPass2) return fail("两次输入的密码不一致");
    var url = isStudent ? "/api/mini/recover/password" : "/api/mini/staff-recover/password";
    var body = { studentNo: f.studentNo, name: f.name, password: m.recoverPass };
    if (!isStudent) {
      needFace(function (vec) {
        body.faceVector = vec;
        api("POST", url, body).then(function () {
          m.recoverMode = false;
          m.recoverStep = 1;
          m.recoverFound = null;
          m.recoverPass = "";
          m.recoverPass2 = "";
          m.form.password = "";
          m.authMode = "login";
          done("密码已重置，请使用新密码登录");
        }).catch(function (e) { fail(e.message); });
      });
      return;
    }
    api("POST", url, body).then(function () {
      m.recoverMode = false;
      m.recoverStep = 1;
      m.recoverFound = null;
      m.recoverPass = "";
      m.recoverPass2 = "";
      m.form.password = "";
      m.authMode = "login";
      done("密码已重置，请使用新密码登录");
    }).catch(function (e) { fail(e.message); });
  }

  function loadClasses() {
    return api("GET", "/api/mini/roster?kind=classes").then(function (d) {
      M().classes = d.list || [];
      RENDER();
    }).catch(function () {});
  }

  function doAuthSubmit() {
    var m = M();
    var f = m.form;
    if (!f.studentNo.trim()) return fail("请输入学号");
    if (!f.password) return fail("请输入密码");
    m.error = "";
    m.loading = true;
    RENDER();

    if (m.authRole === "student") {
      if (m.authMode === "register") {
        if (!f.name.trim()) { m.loading = false; return fail("请输入姓名"); }
        if (f.password.length < 6) { m.loading = false; return fail("密码不少于 6 位"); }
        if (f.password !== f.password2) { m.loading = false; return fail("两次输入的密码不一致"); }
        api("POST", "/api/mini/register", { studentNo: f.studentNo.trim(), name: f.name.trim(), password: f.password, classId: f.classId })
          .then(function () {
            m.loading = false;
            m.authMode = "login";
            m.form.password = "";
            m.form.password2 = "";
            done("注册成功，请使用学号登录");
          })
          .catch(function (e) { m.loading = false; fail(e.message); });
        return;
      }
      api("POST", "/api/mini/login", { studentNo: f.studentNo.trim(), password: f.password })
        .then(function (d) {
          m.loading = false;
          m.session = d.account;
          m.screen = "home";
          m.error = "";
          m.info = "";
          RENDER();
          loadHome();
        })
        .catch(function (e) { m.loading = false; fail(e.message); });
      return;
    }

    if (!m.faceVector) {
      m.loading = false;
      RENDER();
      captureFace(function (vec) {
        M().faceVector = vec;
        M().info = "人脸采集完成，请点击验证并登录";
        RENDER();
      });
      return;
    }
    api("POST", "/api/mini/staff-login", { roleCode: f.roleCode, studentNo: f.studentNo.trim(), password: f.password, faceVector: m.faceVector })
      .then(function (d) {
        m.loading = false;
        if (d.needFaceVerify) {
          m.faceVector = null;
          fail("该账号已录入人脸，请重新采集后验证");
          return;
        }
        m.session = d.account;
        m.screen = "staff";
        m.error = "";
        m.info = d.enrolled ? "人脸已录入，登录成功" : "";
        RENDER();
        loadStaff();
      })
      .catch(function (e) {
        m.loading = false;
        m.faceVector = null;
        fail(e.message);
      });
  }

  function doLogout() {
    api("POST", "/api/mini/logout").catch(function () {}).then(function () {
      var m = M();
      m.session = null;
      m.screen = "auth";
      m.home = null;
      m.staff = null;
      m.staffData = null;
      m.faceVector = null;
      m.recoverMode = false;
      m.recoverStep = 1;
      m.recoverFound = null;
      m.error = "";
      m.info = "";
      RENDER();
    });
  }

  /* ---------- 人脸采集 ---------- */

  function captureFace(cb) {
    var wrap = document.createElement("div");
    wrap.className = "mi-face-mask";
    wrap.innerHTML =
      '<div class="mi-face-panel">' +
      '<div class="mi-face-title">人脸采集</div>' +
      '<div class="mi-face-video-wrap"><video class="mi-face-video" autoplay playsinline muted></video><canvas class="mi-face-canvas"></canvas></div>' +
      '<div class="mi-face-tip">请正对镜头，保持光线均匀，点击「采集」完成特征提取</div>' +
      '<div class="mi-face-actions"><button class="mi-btn ghost" data-face="cancel">取消</button><button class="mi-btn primary" data-face="shoot">采集</button></div>' +
      "</div>";
    document.body.appendChild(wrap);

    var video = wrap.querySelector(".mi-face-video");
    var canvas = wrap.querySelector(".mi-face-canvas");
    var stream = null;

    function cleanup() {
      if (stream) {
        stream.getTracks().forEach(function (t) { t.stop(); });
        stream = null;
      }
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240, facingMode: "user" }, audio: false })
        .then(function (s) {
          stream = s;
          video.srcObject = s;
        })
        .catch(function () {
          wrap.querySelector(".mi-face-tip").textContent = "无法访问摄像头，将使用本机特征模拟采集";
        });
    } else {
      wrap.querySelector(".mi-face-tip").textContent = "当前环境不支持摄像头，将使用本机特征模拟采集";
    }

    wrap.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest("[data-face]") : null;
      if (!el) return;
      var act = el.getAttribute("data-face");
      if (act === "cancel") {
        cleanup();
        return;
      }
      var vec = extractVector(video, canvas);
      cleanup();
      cb(vec);
    });
  }

  function extractVector(video, canvas) {
    var N = 16;
    canvas.width = N;
    canvas.height = N;
    var ctx = canvas.getContext("2d");
    var hasFrame = video && video.readyState >= 2 && video.videoWidth;
    if (hasFrame) {
      ctx.drawImage(video, 0, 0, N, N);
    } else {
      for (var i = 0; i < N; i++) {
        for (var j = 0; j < N; j++) {
          ctx.fillStyle = "rgb(" + ((i * 13 + j * 7) % 200 + 30) + "," + ((i * 5 + j * 11) % 200 + 30) + "," + ((i * 3 + j * 17) % 200 + 30) + ")";
          ctx.fillRect(j, i, 1, 1);
        }
      }
    }
    var data = ctx.getImageData(0, 0, N, N).data;
    var vec = [];
    for (var k = 0; k < data.length; k += 4) {
      var g = (data[k] * 0.299 + data[k + 1] * 0.587 + data[k + 2] * 0.114) / 255;
      vec.push(Math.max(0, Math.min(1, g)));
    }
    return vec;
  }

  /* ---------- 学生端 ---------- */

  function loadHome() {
    var m = M();
    m.loading = true;
    RENDER();
    api("GET", "/api/mini/student/home").then(function (d) {
      m.loading = false;
      m.home = d;
      m.session = d.account || m.session;
      RENDER();
    }).catch(function (e) { m.loading = false; fail(e.message); });
  }

  function loadNotify() {
    var m = M();
    m.loading = true;
    RENDER();
    api("GET", "/api/mini/notifications").then(function (d) {
      m.loading = false;
      m.notify = d;
      RENDER();
    }).catch(function (e) { m.loading = false; fail(e.message); });
  }

  function homeHtml() {
    var m = M();
    var h = m.home;
    if (!h) return '<div class="mi-loading">加载中…</div>';
    var acc = h.account || m.session;
    var html = '<div class="mi-home">';
    html += '<div class="mi-profile">';
    html += '<div class="mi-avatar">' + esc(String(acc.name || "").slice(0, 1)) + "</div>";
    html += '<div class="mi-profile-main"><b>' + esc(acc.name) + "</b><span>学号 " + esc(acc.studentNo) + " · " + esc(acc.classLabel) + "</span>";
    html += '<span class="mi-tag">' + esc(acc.groupLabel) + "</span></div>";
    html += '<span class="mi-badge">' + esc(acc.roleBadge) + "</span>";
    html += "</div>";

    html += '<div class="mi-section"><div class="mi-section-head"><b>作业</b><span>' + (h.assignments || []).length + " 项</span></div>";
    if (!(h.assignments || []).length) {
      html += '<div class="mi-empty">暂无作业</div>';
    } else {
      h.assignments.forEach(function (a) {
        var st = a.myStatus === "unsubmitted" ? "未交" : a.myStatus === "submitted" ? "已交" : "未登记";
        var cls = a.myStatus === "unsubmitted" ? "bad" : a.myStatus === "submitted" ? "good" : "";
        html += '<div class="mi-row"><div class="mi-row-main"><b>' + esc(a.title) + "</b><span>截止 " + esc(a.deadline || "—") + " · " + esc(a.publishedByName || "课代表") + "</span></div>";
        html += '<span class="mi-status ' + cls + '">' + st + "</span></div>";
      });
    }
    html += "</div>";

    html += '<div class="mi-section"><div class="mi-section-head"><b>背诵进度</b><span>' + (h.tasks || []).length + " 个任务</span></div>";
    var progMap = {};
    (h.progresses || []).forEach(function (p) { progMap[p.taskId] = p; });
    (h.tasks || []).forEach(function (t) {
      var p = progMap[t.id];
      var st = !p ? "未开始" : p.status === "completed" ? "已完成" : p.status === "resubmitted" ? "已补背" : p.status === "inprogress" ? "进行中" : "未开始";
      var cls = p && p.status === "completed" ? "good" : p && p.status === "resubmitted" ? "good" : "";
      html += '<div class="mi-row"><div class="mi-row-main"><b>' + esc(t.title) + "</b><span>截止 " + esc(t.deadline) + "</span></div>";
      html += '<span class="mi-status ' + cls + '">' + st + "</span></div>";
    });
    html += "</div>";

    html += '<div class="mi-section"><div class="mi-section-head"><b>公告</b><span>' + (h.announcements || []).length + " 条</span></div>";
    if (!(h.announcements || []).length) html += '<div class="mi-empty">暂无公告</div>';
    else {
      (h.announcements || []).forEach(function (a) {
        html += '<div class="mi-ann"><div class="mi-ann-head"><span class="mi-ann-type">' + esc(a.type) + "</span><b>" + esc(a.title) + "</b></div>";
        html += '<p>' + esc(a.content) + "</p>";
        html += '<div class="mi-ann-foot">' + esc(a.publishedByName || "") + " · " + esc(fmtTime(a.createdAt)) + "</div></div>";
      });
    }
    html += "</div></div>";
    return html;
  }

  function notifyHtml() {
    var m = M();
    var n = m.notify;
    if (!n) return '<div class="mi-loading">加载中…</div>';
    var html = '<div class="mi-notify">';
    html += '<div class="mi-section-head"><b>通知中心</b><button class="mi-mini-btn" data-mia="notify-read-all">全部已读</button></div>';
    if (!(n.list || []).length) html += '<div class="mi-empty">暂无通知</div>';
    else {
      n.list.forEach(function (x) {
        html += '<div class="mi-notify-row' + (x.isRead ? "" : " unread") + '">';
        html += '<div class="mi-notify-main"><b>' + esc(x.title) + "</b><p>" + esc(x.content) + "</p>";
        html += '<span>' + esc(x.type) + " · " + esc(fmtTime(x.createdAt)) + "</span></div>";
        if (!x.isHandled) html += '<button class="mi-mini-btn" data-mia="notify-handle" data-id="' + x.id + '">处理</button>';
        html += "</div>";
      });
    }
    html += "</div>";
    return html;
  }

  function meHtml() {
    var m = M();
    var acc = m.session || {};
    var html = '<div class="mi-me">';
    html += '<div class="mi-profile big"><div class="mi-avatar">' + esc(String(acc.name || "").slice(0, 1)) + "</div>";
    html += '<div class="mi-profile-main"><b>' + esc(acc.name) + "</b><span>学号 " + esc(acc.studentNo) + " · " + esc(acc.classLabel) + "</span>";
    html += '<span class="mi-tag">' + esc(acc.groupLabel) + " · " + esc(acc.homeworkGroupLabel || "") + "</span></div></div>";
    html += '<div class="mi-cell"><span>身份</span><b>' + esc(ROLE_NAME[acc.role] || "") + "</b></div>";
    html += '<div class="mi-cell"><span>人脸录入</span><b>' + (acc.faceEnrolled ? "已录入" : "未录入") + "</b></div>";
    html += '<button class="mi-btn danger" data-mia="mini-logout">退出登录</button>';
    html += "</div>";
    return html;
  }

  /* ---------- 后台 ---------- */

  function loadStaff() {
    var m = M();
    m.loading = true;
    RENDER();
    api("GET", "/api/mini/staff/bootstrap").then(function (d) {
      m.loading = false;
      m.staff = d.overview;
      m.staffData = d;
      m.session = d.overview.account;
      if (d.overview.reserved) m.screen = "staff";
      RENDER();
      if (d.overview.account.role === "groupleaderc") loadCList();
      if (d.overview.account.role === "groupleaderd" || d.overview.account.role === "representative") loadDTable();
      if (d.overview.account.role === "representative") loadAReviews();
    }).catch(function (e) { m.loading = false; fail(e.message); });
  }

  function loadCList() {
    var m = M();
    var sd = m.staffData;
    if (!sd || !sd.assignments.length) {
      m.cList = { members: [], groupLabel: "", assignmentId: "" };
      RENDER();
      return;
    }
    var aid = m.cSel || sd.assignments[0].id;
    m.cSel = aid;
    api("GET", "/api/mini/staff/c/list?assignmentId=" + encodeURIComponent(aid)).then(function (d) {
      m.cList = d;
      m.cUnsub = {};
      (d.members || []).forEach(function (x) {
        if (x.status === "unsubmitted" && x.reviewStatus === "approved") m.cUnsub[x.id] = true;
      });
      RENDER();
    }).catch(function (e) { fail(e.message); });
  }

  function loadDTable() {
    var m = M();
    api("GET", "/api/mini/staff/d/table").then(function (d) {
      m.dTable = d;
      RENDER();
    }).catch(function (e) { fail(e.message); });
  }

  function loadAReviews() {
    var m = M();
    api("GET", "/api/mini/staff/a/reviews").then(function (d) {
      m.aReviews = d;
      RENDER();
    }).catch(function (e) { fail(e.message); });
  }

  function loadALeaders() {
    api("GET", "/api/mini/staff/a/leaders").then(function (d) {
      M().aLeaders = d;
      RENDER();
    }).catch(function (e) { fail(e.message); });
  }

  function loadALogs() {
    api("GET", "/api/mini/staff/a/logs").then(function (d) {
      M().aLogs = d;
      RENDER();
    }).catch(function (e) { fail(e.message); });
  }

  function staffHtml() {
    var m = M();
    var sd = m.staffData;
    var acc = m.session || {};
    if (!sd) return '<div class="mi-loading">加载中…</div>';
    var role = acc.role;
    var html = '<div class="mi-staff">';
    html += '<div class="mi-staff-head"><div class="mi-avatar small">' + esc(String(acc.name || "").slice(0, 1)) + "</div>";
    html += '<div class="mi-profile-main"><b>' + esc(acc.name) + "</b><span>" + esc(ROLE_NAME[role] || "") + " · " + esc(acc.groupLabel || "") + "</span></div>";
    html += '<span class="mi-badge">' + esc(ROLE_BADGE[role] || "") + "</span></div>";

    html += '<div class="mi-stats">';
    html += '<div class="mi-stat"><b>' + (sd.overview.pendingReview || 0) + "</b><span>待审核</span></div>";
    html += '<div class="mi-stat"><b>' + (sd.overview.myGroupMembers || 0) + "</b><span>本组成员</span></div>";
    html += '<div class="mi-stat"><b>' + (sd.overview.assignments || 0) + "</b><span>作业</span></div>";
    html += "</div>";

    if (role === "groupleaderb") {
      html += '<div class="mi-note big">B 类后台为预留模块，名单尚未导入，暂不开放业务功能。</div>';
      html += '<button class="mi-btn danger" data-mia="mini-logout">退出登录</button>';
      html += "</div>";
      return html;
    }

    if (role === "groupleaderc") html += cPanelHtml();
    else if (role === "groupleaderd") html += dPanelHtml(false);
    else html += aPanelHtml();

    html += '<button class="mi-btn danger" data-mia="mini-logout">退出登录</button>';
    html += "</div>";
    return html;
  }

  function cPanelHtml() {
    var m = M();
    var sd = m.staffData;
    var html = '<div class="mi-section"><div class="mi-section-head"><b>收发作业</b><span>' + esc((m.cList && m.cList.groupLabel) || "") + "</span></div>";
    if (!sd.assignments.length) {
      html += '<div class="mi-empty">课代表尚未发布作业</div></div>';
      return html;
    }
    html += '<label class="mi-field"><span>作业</span><select data-mf="cSel">';
    sd.assignments.forEach(function (a) {
      html += '<option value="' + a.id + '"' + (m.cSel === a.id ? " selected" : "") + ">" + esc(a.title) + "</option>";
    });
    html += "</select></label>";
    var list = m.cList;
    if (list && list.members && list.members.length) {
      html += '<div class="mi-check-list">';
      list.members.forEach(function (x) {
        var checked = !!m.cUnsub[x.id];
        html += '<button class="mi-check' + (checked ? " on" : "") + '" data-mia="c-toggle" data-id="' + x.id + '">';
        html += '<span class="mi-check-box">' + (checked ? window.ic('check') : "") + "</span><b>" + esc(x.name) + "</b><em>" + esc(x.studentNo) + "</em>";
        html += "</button>";
      });
      html += "</div>";
      html += '<div class="mi-hint">勾选表示「未交」，其余为「已交」</div>';
      html += '<div class="mi-btn-row"><button class="mi-btn ghost" data-mia="c-withdraw">撤回上次提交</button>';
      html += '<button class="mi-btn primary" data-mia="c-submit">人脸验证并提交</button></div>';
    } else {
      html += '<div class="mi-empty">本组暂无已注册成员</div>';
    }
    html += "</div>";
    return html;
  }

  function dPanelHtml(isRep) {
    var m = M();
    var t = m.dTable;
    var html = '<div class="mi-section"><div class="mi-section-head"><b>背诵进度表</b><span>' + esc((t && t.groupLabel) || "") + "</span></div>";
    if (!t) {
      html += '<div class="mi-empty">加载中…</div></div>';
      return html;
    }
    if (!t.rows.length) {
      html += '<div class="mi-empty">本组暂无已注册成员</div></div>';
      return html;
    }
    var tasks = t.tasks || [];
    html += '<div class="mi-table-wrap"><table class="mi-table"><thead><tr><th>组员</th>';
    tasks.forEach(function (x) { html += "<th>" + esc(shortTask(x.title)) + "</th>"; });
    html += "</tr></thead><tbody>";
    t.rows.forEach(function (r) {
      html += "<tr><td><b>" + esc(r.name) + "</b><em>" + esc(r.studentNo) + "</em></td>";
      tasks.forEach(function (task) {
        var cell = (r.cells || []).filter(function (c) { return c.taskId === task.id; })[0] || { status: "notstarted" };
        var mark = cell.status === "completed" ? window.ic('check') : cell.status === "resubmitted" ? "补" : cell.status === "inprogress" ? "…" : "—";
        var cls = cell.status === "completed" || cell.status === "resubmitted" ? "good" : cell.status === "inprogress" ? "warn" : "";
        html += '<td><button class="mi-cell-btn ' + cls + '" data-mia="d-cell" data-id="' + r.id + '" data-task="' + task.id + '">' + mark + "</button></td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";

    if (m.dEdit) {
      var ed = m.dEdit;
      html += '<div class="mi-editor"><div class="mi-editor-head"><b>' + esc(ed.name) + " · " + esc(shortTask(ed.taskTitle)) + "</b>";
      html += '<button class="mi-mini-btn" data-mia="d-edit-cancel">关闭</button></div>';
      html += '<label class="mi-field"><span>状态</span><select data-mf="dStatus">';
      [["completed", "已完成"], ["resubmitted", "已补背"], ["inprogress", "进行中"], ["notstarted", "未开始"]].forEach(function (o) {
        html += '<option value="' + o[0] + '"' + (ed.status === o[0] ? " selected" : "") + ">" + o[1] + "</option>";
      });
      html += "</select></label>";
      html += '<label class="mi-field"><span>完成日期</span><input data-mf="dDate" type="date" value="' + esc(ed.completedAt || "") + '"></label>';
      html += '<label class="mi-field"><span>备注</span><input data-mf="dNote" value="' + esc(ed.note || "") + '" placeholder="可选"></label>';
      html += '<button class="mi-btn primary" data-mia="d-edit-save">存入草稿箱</button></div>';
    }

    var drafts = t.drafts || [];
    html += '<div class="mi-drafts"><div class="mi-sub-title">草稿箱（' + drafts.length + "）</div>";
    if (!drafts.length) html += '<div class="mi-empty">暂无草稿</div>';
    else {
      drafts.forEach(function (p) {
        var on = !!m.dSel[p.id];
        html += '<button class="mi-check' + (on ? " on" : "") + '" data-mia="d-draft-toggle" data-id="' + p.id + '">';
        html += '<span class="mi-check-box">' + (on ? window.ic('check') : "") + "</span><b>" + esc(p.studentName) + "</b>";
        html += "<em>" + esc(shortTask(p.taskTitle)) + " · " + esc(p.completedAt || "—") + "</em></button>";
      });
      html += '<div class="mi-btn-row"><button class="mi-btn ghost" data-mia="d-draft-delete">删除所选草稿</button>';
      html += '<button class="mi-btn primary" data-mia="d-submit">人脸验证并提交</button></div>';
    }
    html += "</div></div>";
    return html;
  }

  function aPanelHtml() {
    var m = M();
    var html = "";
    html += '<div class="mi-section"><div class="mi-section-head"><b>待审核</b>';
    html += '<button class="mi-mini-btn" data-mia="a-refresh">刷新</button></div>';
    var r = m.aReviews;
    if (!r) html += '<div class="mi-empty">加载中…</div>';
    else {
      var subs = r.submissions || [];
      var progs = r.progresses || [];
      if (!subs.length && !progs.length) html += '<div class="mi-empty">暂无待审核记录</div>';
      subs.forEach(function (x) {
        html += '<div class="mi-review"><div class="mi-row-main"><b>' + esc(x.studentName) + " · " + esc(x.assignmentTitle) + "</b>";
        html += "<span>" + esc(x.groupLabel) + " · 提交人 " + esc(x.submittedByName) + "</span></div>";
        html += '<span class="mi-status">' + esc(x.status === "unsubmitted" ? "未交" : "已交") + "</span>";
        html += '<div class="mi-review-actions"><button class="mi-mini-btn ok" data-mia="a-audit" data-id="' + x.id + '" data-kind="submission" data-pass="1">通过</button>';
        html += '<button class="mi-mini-btn bad" data-mia="a-audit" data-id="' + x.id + '" data-kind="submission" data-pass="0">驳回</button></div></div>';
      });
      progs.forEach(function (x) {
        html += '<div class="mi-review"><div class="mi-row-main"><b>' + esc(x.studentName) + " · " + esc(x.taskTitle) + "</b>";
        html += "<span>" + esc(x.groupLabel) + " · 提交人 " + esc(x.submittedByName) + "</span></div>";
        html += '<span class="mi-status">' + esc(x.status === "completed" ? "已完成" : "已补背") + "</span>";
        html += '<div class="mi-review-actions"><button class="mi-mini-btn ok" data-mia="a-audit" data-id="' + x.id + '" data-kind="progress" data-pass="1">通过</button>';
        html += '<button class="mi-mini-btn bad" data-mia="a-audit" data-id="' + x.id + '" data-kind="progress" data-pass="0">驳回</button></div></div>';
      });
    }
    html += "</div>";

    html += '<div class="mi-section"><div class="mi-section-head"><b>发布作业</b></div>';
    html += '<label class="mi-field"><span>标题</span><input data-mf="aAssignTitle" value="' + esc(m.aAssign.title) + '" placeholder="如：第一单元 练习册"></label>';
    html += '<label class="mi-field"><span>截止</span><input data-mf="aAssignDeadline" type="date" value="' + esc(m.aAssign.deadline) + '"></label>';
    html += '<label class="mi-field"><span>说明</span><input data-mf="aAssignContent" value="' + esc(m.aAssign.content) + '" placeholder="可选"></label>';
    html += '<button class="mi-btn primary" data-mia="a-assign">发布作业</button></div>';

    html += '<div class="mi-section"><div class="mi-section-head"><b>发布公告</b></div>';
    html += '<label class="mi-field"><span>类型</span><select data-mf="aAnnType">';
    ["通知", "作业", "背诵", "考核"].forEach(function (t) {
      html += '<option value="' + t + '"' + (m.aAnn.type === t ? " selected" : "") + ">" + t + "</option>";
    });
    html += "</select></label>";
    html += '<label class="mi-field"><span>标题</span><input data-mf="aAnnTitle" value="' + esc(m.aAnn.title) + '"></label>';
    html += '<label class="mi-field"><span>内容</span><input data-mf="aAnnContent" value="' + esc(m.aAnn.content) + '"></label>';
    html += '<button class="mi-btn primary" data-mia="a-announce">发布公告</button></div>';

    html += '<div class="mi-section"><div class="mi-section-head"><b>组长管理</b>';
    html += '<button class="mi-mini-btn" data-mia="a-load-leaders">加载</button></div>';
    var L = m.aLeaders;
    if (L) {
      if (!(L.list || []).length) html += '<div class="mi-empty">暂无组长</div>';
      else {
        L.list.forEach(function (x) {
          html += '<div class="mi-row"><div class="mi-row-main"><b>' + esc(x.name) + "</b><span>" + esc(x.roleLabel) + " · " + esc(x.groupLabel) + " · 违规 " + x.violationCount + " 次</span></div>";
          html += x.frozen ? '<span class="mi-status bad">冻结中</span>' : "";
          html += '<div class="mi-review-actions"><button class="mi-mini-btn bad" data-mia="a-penalty" data-id="' + x.id + '">处罚</button>';
          if (x.frozen) html += '<button class="mi-mini-btn ok" data-mia="a-unfreeze" data-id="' + x.id + '">解冻</button>';
          html += "</div></div>";
        });
      }
    }
    html += "</div>";

    html += '<div class="mi-section"><div class="mi-section-head"><b>操作日志</b>';
    html += '<button class="mi-mini-btn" data-mia="a-load-logs">加载</button></div>';
    var LG = m.aLogs;
    if (LG) {
      if (!(LG.list || []).length) html += '<div class="mi-empty">暂无日志</div>';
      else {
        LG.list.forEach(function (x) {
          html += '<div class="mi-log"><b>' + esc(x.operatorName || "系统") + "</b><span>" + esc(x.module || "") + " · " + esc(x.action || "") + " · " + esc(x.target || "") + "</span><em>" + esc(fmtTime(x.createdAt)) + "</em></div>";
        });
      }
    }
    html += "</div>";
    return html;
  }

  /* ---------- 工具 ---------- */

  function shortTask(t) {
    var s = String(t || "");
    var i = s.indexOf("·");
    return i >= 0 ? s.slice(i + 1).trim() : s;
  }

  function fmtTime(ts) {
    if (!ts) return "";
    var d = new Date(ts);
    return (d.getMonth() + 1) + "月" + d.getDate() + "日 " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  function needFace(cb) {
    var m = M();
    captureFace(function (vec) {
      m.faceVector = vec;
      cb(vec);
    });
  }

  /* ---------- 动作分发 ---------- */

  function action(act, el) {
    var m = M();
    var id = el.getAttribute("data-id");
    var kind = el.getAttribute("data-kind");
    var pass = el.getAttribute("data-pass");

    switch (act) {
      case "open-center": openCenter(); return true;
      case "clear-search":
        m.search = "";
        RENDER();
        if (LAYER) {
          var si = LAYER.querySelector(".mi-search-input");
          if (si) { si.value = ""; si.focus(); }
        }
        return true;
      case "close-center": closeCenter(); return true;
      case "open-app": openApp(id); return true;
      case "leave-app": leaveApp(); return true;

      case "auth-role":
        m.authRole = id === "student" ? "student" : id;
        if (id !== "student") m.form.roleCode = id;
        m.authMode = "login";
        m.faceVector = null;
        m.error = "";
        m.info = "";
        if (id === "student") loadClasses();
        RENDER();
        return true;

      case "auth-mode":
        m.authMode = id;
        m.error = "";
        m.info = "";
        if (id === "register") loadClasses();
        RENDER();
        return true;

      case "face-capture":
        m.error = "";
        captureFace(function (vec) {
          M().faceVector = vec;
          M().info = "人脸采集完成";
          RENDER();
        });
        return true;

      case "auth-submit": doAuthSubmit(); return true;

      case "recover-open": recoverOpen(); return true;
      case "recover-close": recoverClose(); return true;
      case "recover-search": recoverSearch(); return true;
      case "recover-pick": recoverPick(id); return true;
      case "recover-back":
        m.recoverStep = 1;
        m.recoverFound = null;
        m.error = "";
        RENDER();
        return true;
      case "recover-reset": recoverReset(); return true;

      case "student-tab":
        m.screen = id;
        m.error = "";
        m.info = "";
        RENDER();
        if (id === "home") loadHome();
        if (id === "notify") loadNotify();
        return true;

      case "notify-read-all":
        api("POST", "/api/mini/notifications/read", {}).then(function () { loadNotify(); }).catch(function (e) { fail(e.message); });
        return true;

      case "notify-handle":
        api("POST", "/api/mini/notifications/handle", { id: id }).then(function () { loadNotify(); }).catch(function (e) { fail(e.message); });
        return true;

      case "mini-logout": doLogout(); return true;

      case "c-toggle":
        m.cUnsub[id] = !m.cUnsub[id];
        RENDER();
        return true;

      case "c-submit": {
        var unsub = Object.keys(m.cUnsub).filter(function (k) { return m.cUnsub[k]; });
        needFace(function (vec) {
          M().loading = true;
          RENDER();
          api("POST", "/api/mini/staff/c/submit-unsubmitted", { assignmentId: M().cSel, unsubmitted: unsub, faceVector: vec })
            .then(function (d) {
              M().loading = false;
              M().faceVector = null;
              done("已提交，未交 " + d.count + " 人");
              loadCList();
            })
            .catch(function (e) { M().loading = false; M().faceVector = null; fail(e.message); });
        });
        return true;
      }

      case "c-withdraw":
        api("POST", "/api/mini/staff/c/withdraw-unsubmitted", { assignmentId: m.cSel })
          .then(function (d) { done("已撤回 " + d.count + " 条提交"); loadCList(); })
          .catch(function (e) { fail(e.message); });
        return true;

      case "d-cell": {
        var taskId = el.getAttribute("data-task");
        var row = (m.dTable.rows || []).filter(function (r) { return r.id === id; })[0];
        if (!row) return true;
        var cell = (row.cells || []).filter(function (c) { return c.taskId === taskId; })[0] || { status: "notstarted" };
        var task = (m.dTable.tasks || []).filter(function (t) { return t.id === taskId; })[0] || {};
        m.dEdit = {
          studentId: row.id, name: row.name, taskId: taskId, taskTitle: task.title || "",
          status: cell.status === "notstarted" ? "completed" : cell.status,
          completedAt: cell.completedAt || "",
          note: cell.note || ""
        };
        RENDER();
        return true;
      }

      case "d-edit-cancel":
        m.dEdit = null;
        RENDER();
        return true;

      case "d-edit-save": {
        var ed = m.dEdit;
        if (!ed) return true;
        api("POST", "/api/mini/staff/d/draft", {
          studentId: ed.studentId, taskId: ed.taskId, status: ed.status,
          completedAt: ed.completedAt, note: ed.note
        }).then(function () {
          M().dEdit = null;
          done("已存入草稿箱");
          loadDTable();
        }).catch(function (e) { fail(e.message); });
        return true;
      }

      case "d-draft-toggle":
        m.dSel[id] = !m.dSel[id];
        RENDER();
        return true;

      case "d-draft-delete": {
        var ids = Object.keys(m.dSel).filter(function (k) { return m.dSel[k]; });
        if (!ids.length) { fail("请先选择草稿"); return true; }
        api("POST", "/api/mini/staff/d/draft-delete", { ids: ids })
          .then(function () { M().dSel = {}; done("草稿已删除"); loadDTable(); })
          .catch(function (e) { fail(e.message); });
        return true;
      }

      case "d-submit": {
        var selIds = Object.keys(m.dSel).filter(function (k) { return m.dSel[k]; });
        if (!selIds.length) { fail("请先选择要提交的草稿"); return true; }
        needFace(function (vec) {
          M().loading = true;
          RENDER();
          api("POST", "/api/mini/staff/d/submit", { ids: selIds, confirmed: true, faceVector: vec })
            .then(function (d) {
              M().loading = false;
              M().faceVector = null;
              M().dSel = {};
              done("已提交 " + (d.count || selIds.length) + " 条背诵记录");
              loadDTable();
            })
            .catch(function (e) { M().loading = false; M().faceVector = null; fail(e.message); });
        });
        return true;
      }

      case "a-refresh": loadAReviews(); return true;

      case "a-audit":
        api("POST", "/api/mini/staff/a/audit", { kind: kind, id: id, pass: pass === "1" })
          .then(function () { done(pass === "1" ? "已通过" : "已驳回"); loadAReviews(); })
          .catch(function (e) { fail(e.message); });
        return true;

      case "a-assign": {
        var f1 = m.aAssign;
        if (!f1.title.trim()) { fail("请填写作业标题"); return true; }
        api("POST", "/api/mini/staff/a/assignment", { title: f1.title.trim(), content: f1.content, deadline: f1.deadline })
          .then(function () {
            M().aAssign = { title: "", content: "", deadline: "" };
            done("作业已发布");
            loadStaff();
          })
          .catch(function (e) { fail(e.message); });
        return true;
      }

      case "a-announce": {
        var f2 = m.aAnn;
        if (!f2.title.trim()) { fail("请填写公告标题"); return true; }
        api("POST", "/api/mini/staff/a/announcement", { type: f2.type, title: f2.title.trim(), content: f2.content })
          .then(function () {
            M().aAnn = { type: "通知", title: "", content: "" };
            done("公告已发布");
          })
          .catch(function (e) { fail(e.message); });
        return true;
      }

      case "a-load-leaders": loadALeaders(); return true;
      case "a-load-logs": loadALogs(); return true;

      case "a-penalty":
        api("POST", "/api/mini/staff/a/leader-penalty", { leaderId: id, penaltyLevel: "warning" })
          .then(function () { done("已记录处罚"); loadALeaders(); })
          .catch(function (e) { fail(e.message); });
        return true;

      case "a-unfreeze":
        api("POST", "/api/mini/staff/a/unfreeze", { id: id })
          .then(function () { done("已解冻"); loadALeaders(); })
          .catch(function (e) { fail(e.message); });
        return true;
    }
    return false;
  }

  function onField(name, value) {
    var m = M();
    if (name === "miniSearch") { m.search = value; applySearchFilter(value); return; }
    if (name === "classId") m.form.classId = value;
    else if (name === "studentNo") m.form.studentNo = value;
    else if (name === "name") m.form.name = value;
    else if (name === "password") m.form.password = value;
    else if (name === "password2") m.form.password2 = value;
    else if (name === "recoverName") m.form.name = value;
    else if (name === "recoverNo") m.form.studentNo = value;
    else if (name === "recoverTail") m.form.tail = value;
    else if (name === "recoverPass") m.recoverPass = value;
    else if (name === "recoverPass2") m.recoverPass2 = value;
    else if (name === "cSel") { m.cSel = value; loadCList(); return; }
    else if (name === "dStatus") { if (m.dEdit) m.dEdit.status = value; }
    else if (name === "dDate") { if (m.dEdit) m.dEdit.completedAt = value; }
    else if (name === "dNote") { if (m.dEdit) m.dEdit.note = value; }
    else if (name === "aAssignTitle") m.aAssign.title = value;
    else if (name === "aAssignDeadline") m.aAssign.deadline = value;
    else if (name === "aAssignContent") m.aAssign.content = value;
    else if (name === "aAnnType") { m.aAnn.type = value; return; }
    else if (name === "aAnnTitle") m.aAnn.title = value;
    else if (name === "aAnnContent") m.aAnn.content = value;
  }

  function onScrollUp() {
    if (M().open) return;
    openCenter();
  }

  window.MiniUI = {
    init: init,
    openCenter: openCenter,
    closeCenter: closeCenter,
    centerHtml: centerHtml,
    appHtml: shellHtml,
    isOpen: function () { return !!(APP_STATE && APP_STATE.mini && APP_STATE.mini.open); },
    isInApp: function () { return !!(APP_STATE && APP_STATE.mini && APP_STATE.mini.open && APP_STATE.mini.appId); },
    action: action,
    onField: onField,
    onScrollUp: onScrollUp,
    SCHOOL_NAME: SCHOOL_NAME
  };
})();