(function () {
  window.__SJ_SHELL = true;
  var S = window.SJ;
  if (!S || !S.mobile) return;
  var state = S.state;
  var esc = S.esc;
  var mi = window.ic;
  var M = S.mobile;

  var NEW_TABS = { home: 1, contacts: 1, community: 1, discover: 1 };
  if (!NEW_TABS[state.mobileTab]) state.mobileTab = "home";
  if (!state.discoverTab) state.discoverTab = "music";
  if (typeof state.meOpen !== "boolean") state.meOpen = false;

  function avatarOf(u) {
    u = u || state.user || {};
    var color = u.color || "#8b5cf6";
    var inner = S.avatarInner ? S.avatarInner(u) : String(u.name || u.nickname || u.username || "U").slice(0, 1);
    return '<span class="sj-avatar" style="background:' + esc(color) + '">' +
      (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : inner) + "</span>";
  }

  function topbarHtml() {
    return '<header class="sj-topbar">' +
      '<button class="sj-top-avatar" data-action="shell-open-me" aria-label="我的">' + avatarOf(state.user) + "</button>" +
      '<div class="sj-search"><span class="sj-search-ico">' + mi("search") + '</span>' +
      '<input id="sjGlobalSearch" type="text" placeholder="搜索音乐 / 游戏 / 用户 / 帖子 / 小程序" autocomplete="off"></div>' +
      '<button class="sj-top-btn" data-action="shell-settings" aria-label="设置">' + mi("settings") + "</button>" +
      "</header>";
  }

  function tabbarHtml() {
    var cur = state.mobileTab;
    var items = [
      { id: "home", icon: "home", label: "首页" },
      { id: "contacts", icon: "chat_bubble", label: "联系人" },
      { id: "community", icon: "people", label: "社区" },
      { id: "discover", icon: "explore", label: "发现" }
    ];
    var h = '<nav class="sj-tabbar">';
    items.forEach(function (it) {
      h += '<button class="sj-tab' + (it.id === cur ? " active" : "") + '" data-action="tab-switch" data-id="' + it.id + '">' +
        '<span class="sj-tab-ico">' + mi(it.icon) + '</span><span class="sj-tab-label">' + it.label + "</span></button>";
    });
    h += "</nav>";
    return h;
  }

  function homeFeedHtml() {
    var u = state.user || {};
    var name = u.nickname || u.username || "你好";
    var h = '<div class="sj-hero"><div class="sj-hero-txt"><b>Hi，' + esc(name) + "</b><span>今天想听点什么？</span></div>" +
      '<div class="sj-hero-date">' + new Date().getMonth() + 1 + "月" + new Date().getDate() + "日</div></div>";

    h += '<div class="sj-quick">';
    h += '<button class="sj-quick-item" data-action="shell-go-discover" data-tab="music"><span class="sj-quick-ico" style="background:linear-gradient(135deg,#7c5cf0,#5b8def)">' + mi("music_note") + '</span><em>音乐</em></button>';
    h += '<button class="sj-quick-item" data-action="shell-go-discover" data-tab="game"><span class="sj-quick-ico" style="background:linear-gradient(135deg,#22a06b,#10b981)">' + mi("sports_esports") + '</span><em>游戏</em></button>';
    h += '<button class="sj-quick-item" data-action="shell-go-discover" data-tab="mini"><span class="sj-quick-ico" style="background:linear-gradient(135deg,#f59e0b,#ef4444)">' + mi("grid_view") + '</span><em>小程序</em></button>';
    h += '<button class="sj-quick-item" data-action="shell-open-me"><span class="sj-quick-ico" style="background:linear-gradient(135deg,#0ea5e9,#6366f1)">' + mi("person") + '</span><em>我的</em></button>';
    h += "</div>";

    var rec = (state.discover || []).slice(0, 6);
    h += '<div class="sj-block"><div class="sj-block-head"><b>热门社区</b><span data-action="tab-switch" data-id="community" style="color:#8b5cf6;font-size:12px">查看全部</span></div>';
    if (!rec.length) {
      h += '<div class="sj-empty">暂无推荐社区</div>';
    } else {
      h += '<div class="sj-guild-grid">';
      rec.forEach(function (g) {
        h += '<button class="sj-guild-card" data-action="open-guild" data-id="' + g.id + '">' +
          '<span class="sj-guild-avatar" style="background:' + esc(g.color || "#8b5cf6") + '">' + esc((g.name || "社").slice(0, 1)) + '</span>' +
          '<span class="sj-guild-name">' + esc(g.name || "") + '</span>' +
          '<span class="sj-guild-sub">' + esc(g.sub || "") + "</span></button>";
      });
      h += "</div>";
    }
    h += "</div>";

    h += '<div class="sj-block"><div class="sj-block-head"><b>为你推荐</b></div>' +
      '<div class="sj-tip-card"><span class="sj-tip-ico">' + mi("auto_awesome") + '</span>' +
      '<div><b>发现更多精彩</b><span>音乐、游戏、小程序，一键直达</span></div>' +
      '<button data-action="shell-go-discover" data-tab="music">去看看</button></div></div>';
    return h;
  }

  function discoverHtml() {
    var sub = state.discoverTab || "music";
    var tabs = [{ id: "music", label: "音乐" }, { id: "game", label: "游戏" }, { id: "mini", label: "小程序" }];
    var h = '<div class="sj-subnav">';
    tabs.forEach(function (t) {
      h += '<button class="sj-sub' + (t.id === sub ? " active" : "") + '" data-action="shell-discover" data-tab="' + t.id + '">' + t.label + "</button>";
    });
    h += "</div>";
    h += '<div class="sj-discover-body social-body">';
    if (sub === "music") {
      if (window.SJMusic && SJMusic.embedHtml) {
        if (!window.__SJ_MUSIC_READY) {
          window.__SJ_MUSIC_READY = true;
          try { SJMusic.ensureCatalog(); } catch (e) {}
        }
        h += SJMusic.embedHtml();
      } else {
        h += '<div class="sj-empty">音乐模块加载中…</div>';
      }
    } else if (sub === "game") {
      if (!state.gameBoard || !state.gameBoard.length) {
        try { state.gameBoard = M.initBoard(); state.gameScore = 0; } catch (e) {}
      }
      h += M.gamePage ? M.gamePage() : '<div class="sj-empty">游戏加载中</div>';
    } else {
      h += miniAppsHtml();
    }
    h += "</div>";
    return h;
  }

  function miniAppsHtml() {
    var apps = [
      { name: "深聚钱包", icon: "account_balance_wallet", color: "#f59e0b" },
      { name: "积分商城", icon: "redeem", color: "#ef4444" },
      { name: "天气", icon: "partly_cloudy_day", color: "#0ea5e9" },
      { name: "日历", icon: "calendar_month", color: "#22a06b" },
      { name: "计算器", icon: "calculate", color: "#6366f1" },
      { name: "扫一扫", icon: "qr_code_scanner", color: "#8b5cf6" }
    ];
    var h = '<div class="sj-mini-grid">';
    apps.forEach(function (a) {
      h += '<button class="sj-mini-item" data-action="shell-toast" data-msg="' + esc(a.name) + " 即将上线" + '">' +
        '<span class="sj-mini-ico" style="background:' + a.color + '">' + mi(a.icon) + '</span><em>' + a.name + "</em></button>";
    });
    h += "</div>";
    h += '<div class="sj-mini-tip">' + mi("info") + ' 更多小程序正在开发中</div>';
    return h;
  }

  function bodyHtml() {
    var tab = state.mobileTab;
    if (tab === "home") return '<div class="sj-body social-body">' + homeFeedHtml() + "</div>";
    if (tab === "contacts") return '<div class="sj-body social-body">' + (M.messagesTabHtml ? M.messagesTabHtml() : "") + "</div>";
    if (tab === "community") return '<div class="sj-body social-body">' + (M.communityTabHtml ? M.communityTabHtml() : "") + "</div>";
    return discoverHtml();
  }

  function meRow(icon, label, color, action, extra) {
    return '<button class="sj-me-row" data-action="' + (action || "") + '"' + (extra ? " " + extra : "") + ">" +
      '<span class="sj-me-row-ico" style="background:' + (color || "#8b5cf6") + '">' + mi(icon) + "</span>" +
      '<span class="sj-me-row-label">' + label + "</span>" +
      '<span class="sj-me-row-arrow">' + mi("chevron_right") + "</span></button>";
  }

  function meOverlayHtml() {
    var u = state.user || {};
    var name = u.name || u.nickname || u.username || "深聚用户";
    var h = '<div class="sj-me-overlay">';
    h += '<header class="sj-me-top">' +
      '<button class="sj-me-back" data-action="shell-close-me">' + mi("arrow_back") + "</button>" +
      '<h1>我的</h1>' +
      '<button class="sj-top-btn" data-action="shell-settings">' + mi("settings") + "</button>" +
      "</header>";
    h += '<div class="sj-me-scroll social-body">';
    h += '<div class="sj-me-profile">' +
      '<div class="sj-me-avatar-big">' + avatarOf(u) + "</div>" +
      '<div class="sj-me-info"><b>' + esc(name) + '</b><span>@' + esc(u.username || "user") +
      (u.isGuest ? ' · 游客' : "") + '</span>' +
      '<span class="sj-me-vip">VIP</span></div>' +
      '<button class="sj-me-qr" data-action="shell-toast" data-msg="二维码名片开发中">' + mi("qr_code") + "</button>" +
      "</div>";
    h += '<div class="sj-me-quick">' +
      '<button data-action="shell-toast" data-msg="福利中心开发中"><span>' + mi("card_giftcard") + '</span><em>福利</em></button>' +
      '<button data-action="shell-go-discover" data-tab="mini"><span>' + mi("apps") + '</span><em>我的小程序</em></button>' +
      "</div>";

    h += '<div class="sj-me-card"><div class="sj-me-card-title">' + mi("library_music") + ' 音乐资产</div><div class="sj-me-grid4">';
    ["收藏", "最近", "本地", "云盘"].forEach(function (t, i) {
      var page = ["liked", "recent", "library", "library"][i];
      h += '<button data-action="shell-me-music" data-page="' + page + '"><span>' + mi(["favorite", "schedule", "folder", "cloud"][i]) + '</span><em>' + t + "</em></button>";
    });
    h += "</div></div>";

    h += '<div class="sj-me-card"><div class="sj-me-card-title">' + mi("sports_esports") + ' 游戏资产</div><div class="sj-me-grid3">';
    h += '<button data-action="shell-go-discover" data-tab="game"><span>' + mi("play_circle") + '</span><em>我的游戏</em></button>';
    h += '<button data-action="shell-toast" data-msg="游戏礼包开发中"><span>' + mi("redeem") + '</span><em>礼包</em></button>';
    h += '<button data-action="shell-toast" data-msg="战绩中心开发中"><span>' + mi("leaderboard") + '</span><em>战绩</em></button>';
    h += "</div></div>";

    h += '<div class="sj-me-card"><div class="sj-me-card-title">' + mi("forum") + ' 社区资产</div><div class="sj-me-grid3">';
    h += '<button data-action="shell-toast" data-msg="我的帖子开发中"><span>' + mi("article") + '</span><em>我的帖子</em></button>';
    h += '<button data-action="shell-toast" data-msg="我的关注开发中"><span>' + mi("favorite") + '</span><em>我的关注</em></button>';
    h += '<button data-action="shell-toast" data-msg="我的收藏开发中"><span>' + mi("bookmark") + '</span><em>我的收藏</em></button>';
    h += "</div></div>";

    h += '<div class="sj-me-card sj-me-security">' +
      '<div class="sj-me-security-ico">' + mi("verified_user") + '</div>' +
      '<div><b>安全中心</b><span>账号保护 · 登录设备 · 隐私设置</span></div>' +
      '<button data-action="shell-settings">' + mi("chevron_right") + "</button></div>";

    h += '<div class="sj-me-card"><div class="sj-me-card-title">账号</div>';
    h += meRow("logout", "退出登录", "#ef4444", "logout");
    h += "</div>";

    h += '<div class="sj-me-foot">设置 · 客服 · 关于</div>';
    h += "</div></div>";
    return h;
  }

  function socialHtml() {
    var html = '<div class="shell-wrap"><div class="phone-shell"><div class="sj-app">';
    html += topbarHtml();
    html += bodyHtml();
    html += tabbarHtml();
    if (S.toastHtml) html += S.toastHtml();
    if (state.meOpen) html += meOverlayHtml();
    html += "</div></div></div>";
    return html;
  }

  M.socialHtml = socialHtml;
  M.tabbarHtml = tabbarHtml;

  function shellGoDiscover(tab) {
    state.mobileTab = "discover";
    state.discoverTab = tab || "music";
    S.render();
  }

  document.addEventListener("click", function (e) {
    var el = e.target;
    if (!el || !el.closest) return;
    var btn = el.closest("[data-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-action");
    var id = btn.getAttribute("data-id");
    var tab = btn.getAttribute("data-tab");
    if (action === "shell-open-me") { state.meOpen = true; S.render(); }
    else if (action === "shell-close-me") { state.meOpen = false; S.render(); }
    else if (action === "shell-settings") { state.sysOpen = true; S.render(); }
    else if (action === "shell-discover") { state.discoverTab = tab || "music"; S.render(); }
    else if (action === "shell-go-discover") { shellGoDiscover(tab); }
    else if (action === "shell-me-music") {
      state.mobileTab = "discover"; state.discoverTab = "music"; state.meOpen = false;
      try { var mm = window.__M; if (mm && mm()) mm().page = tab || "liked"; } catch (err) {}
      S.render();
    }
    else if (action === "shell-toast") { try { S.toast(btn.getAttribute("data-msg") || ""); } catch (err) {} }
    else if (action === "shell-focus-search") {
      var inp = document.getElementById("sjGlobalSearch");
      if (inp) { inp.focus(); }
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      var inp = document.getElementById("sjGlobalSearch");
      if (inp && document.activeElement === inp) {
        var q = inp.value.trim();
        if (!q) return;
        state.mobileTab = "discover"; state.discoverTab = "music";
        try { if (window.SJMusic && SJMusic.search) SJMusic.search(q); else S.render(); } catch (err) { S.render(); }
      }
    }
  });

  if (!document.getElementById("sj-shell-style")) {
    var st = document.createElement("style");
    st.id = "sj-shell-style";
    st.textContent =
".sj-app{position:relative;display:flex;flex-direction:column;height:100%;width:100%;overflow:hidden;background:#f6f5fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;}" +
".sj-topbar{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:10px 14px;background:#fff;border-bottom:1px solid #eee;z-index:5;}" +
".sj-top-avatar{width:38px;height:38px;border-radius:50%;padding:0;border:none;background:transparent;cursor:pointer;flex:0 0 auto;}" +
".sj-top-avatar .sj-avatar{display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;color:#fff;font-weight:700;font-size:16px;overflow:hidden;}" +
".sj-top-avatar .sj-avatar img{width:100%;height:100%;object-fit:cover;}" +
".sj-search{flex:1;display:flex;align-items:center;gap:6px;background:#f1f0f7;border-radius:20px;padding:7px 14px;}" +
".sj-search .sj-search-ico{color:#999;font-size:18px;}" +
".sj-search input{flex:1;border:none;background:transparent;outline:none;font-size:13px;color:#333;}" +
".sj-top-btn{width:36px;height:36px;border-radius:50%;border:none;background:#f1f0f7;color:#555;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:0 0 auto;}" +
".sj-body{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;}" +
".sj-tabbar{flex:0 0 auto;display:flex;background:#fff;border-top:1px solid #eee;padding:4px 0 calc(4px + env(safe-area-inset-bottom));z-index:5;}" +
".sj-tab{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;border:none;background:transparent;color:#999;font-size:10px;cursor:pointer;padding:4px 0;}" +
".sj-tab.active{color:#8b5cf6;}" +
".sj-tab-ico{font-size:22px;}" +
".sj-hero{padding:18px 16px 10px;background:linear-gradient(135deg,#8b5cf6,#5b8def);color:#fff;display:flex;justify-content:space-between;align-items:center;}" +
".sj-hero-txt b{display:block;font-size:18px;}.sj-hero-txt span{font-size:12px;opacity:.85;}" +
".sj-hero-date{font-size:12px;opacity:.9;background:rgba(255,255,255,.2);padding:4px 10px;border-radius:12px;}" +
".sj-quick{display:flex;background:#fff;margin:0 12px;border-radius:14px;padding:14px 6px;box-shadow:0 2px 10px rgba(0,0,0,.04);margin-top:-14px;position:relative;z-index:2;}" +
".sj-quick-item{flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;border:none;background:transparent;cursor:pointer;}" +
".sj-quick-ico{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:22px;}" +
".sj-quick-item em{font-style:normal;font-size:11px;color:#555;}" +
".sj-block{margin:12px;}" +
".sj-block-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;}" +
".sj-block-head b{font-size:15px;color:#333;}" +
".sj-guild-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}" +
".sj-guild-card{background:#fff;border-radius:12px;padding:12px 6px;border:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;box-shadow:0 1px 6px rgba(0,0,0,.04);}" +
".sj-guild-avatar{width:38px;height:38px;border-radius:50%;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;}" +
".sj-guild-name{font-size:12px;color:#333;font-weight:600;}" +
".sj-guild-sub{font-size:10px;color:#999;}" +
".sj-empty{padding:30px;text-align:center;color:#999;font-size:13px;}" +
".sj-tip-card{display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#fef3c7,#fde68a);border-radius:12px;padding:14px;}" +
".sj-tip-ico{font-size:28px;color:#f59e0b;}" +
".sj-tip-card b{display:block;font-size:14px;color:#92400e;}.sj-tip-card span{font-size:11px;color:#b45309;}" +
".sj-tip-card button{margin-left:auto;background:#f59e0b;color:#fff;border:none;border-radius:14px;padding:6px 14px;font-size:12px;cursor:pointer;}" +
".sj-subnav{display:flex;background:#fff;border-bottom:1px solid #f0f0f0;flex:0 0 auto;}" +
".sj-sub{flex:1;padding:12px 0;border:none;background:transparent;color:#666;font-size:14px;cursor:pointer;position:relative;}" +
".sj-sub.active{color:#8b5cf6;font-weight:600;}" +
".sj-sub.active:after{content:'';position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:24px;height:3px;background:#8b5cf6;border-radius:2px;}" +
".sj-discover-body{flex:1;overflow-y:auto;background:#fff;}" +
".sj-music-embed{min-height:100%;}" +
".sj-music-embed .kam-bar{position:sticky;bottom:0;z-index:3;}" +
".sj-mini-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:18px 16px;}" +
".sj-mini-item{display:flex;flex-direction:column;align-items:center;gap:6px;border:none;background:transparent;cursor:pointer;}" +
".sj-mini-ico{width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:24px;}" +
".sj-mini-item em{font-style:normal;font-size:11px;color:#555;}" +
".sj-mini-tip{text-align:center;color:#999;font-size:12px;padding:20px;}" +
".sj-me-overlay{position:absolute;inset:0;background:#f6f5fb;z-index:50;display:flex;flex-direction:column;}" +
".sj-me-top{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:12px 14px;background:#fff;border-bottom:1px solid #eee;}" +
".sj-me-top h1{flex:1;text-align:center;font-size:16px;margin:0;color:#333;}" +
".sj-me-back{width:36px;height:36px;border-radius:50%;border:none;background:#f1f0f7;color:#555;cursor:pointer;display:flex;align-items:center;justify-content:center;}" +
".sj-me-scroll{flex:1;overflow-y:auto;}" +
".sj-me-profile{display:flex;align-items:center;gap:14px;padding:20px 16px;background:linear-gradient(135deg,#8b5cf6,#5b8def);color:#fff;}" +
".sj-me-avatar-big .sj-avatar{display:flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:50%;font-weight:700;font-size:24px;overflow:hidden;border:2px solid rgba(255,255,255,.6);}" +
".sj-me-avatar-big .sj-avatar img{width:100%;height:100%;object-fit:cover;}" +
".sj-me-info{flex:1;}.sj-me-info b{display:block;font-size:18px;}.sj-me-info span{font-size:12px;opacity:.9;}" +
".sj-me-vip{display:inline-block;margin-top:4px;background:linear-gradient(90deg,#f59e0b,#ef4444);color:#fff;font-size:10px;padding:2px 8px;border-radius:8px;}" +
".sj-me-qr{width:36px;height:36px;border-radius:50%;border:none;background:rgba(255,255,255,.2);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;}" +
".sj-me-quick{display:flex;background:#fff;margin:0 12px;border-radius:14px;padding:14px;gap:10px;margin-top:-10px;position:relative;z-index:2;box-shadow:0 2px 10px rgba(0,0,0,.04);}" +
".sj-me-quick button{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;border:none;background:transparent;cursor:pointer;color:#555;font-size:11px;}" +
".sj-me-quick span{font-size:22px;color:#8b5cf6;}" +
".sj-me-card{background:#fff;border-radius:12px;margin:12px;padding:14px;}" +
".sj-me-card-title{font-size:13px;font-weight:600;color:#333;margin-bottom:10px;display:flex;align-items:center;gap:5px;}" +
".sj-me-card-title .mi,.sj-me-card-title span{font-size:16px;color:#8b5cf6;}" +
".sj-me-grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;}" +
".sj-me-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}" +
".sj-me-grid4 button,.sj-me-grid3 button{display:flex;flex-direction:column;align-items:center;gap:5px;border:none;background:#f8f7fc;border-radius:10px;padding:12px 4px;cursor:pointer;color:#555;font-size:11px;}" +
".sj-me-grid4 span,.sj-me-grid3 span{font-size:20px;color:#8b5cf6;}" +
".sj-me-security{display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#eef2ff,#e0e7ff);}" +
".sj-me-security-ico{width:40px;height:40px;border-radius:10px;background:#6366f1;color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;}" +
".sj-me-security b{display:block;font-size:14px;color:#3730a3;}.sj-me-security span{font-size:11px;color:#6366f1;}" +
".sj-me-security button{margin-left:auto;border:none;background:transparent;color:#6366f1;cursor:pointer;font-size:20px;}" +
".sj-me-row{width:100%;display:flex;align-items:center;gap:10px;padding:10px 0;border:none;background:transparent;cursor:pointer;border-bottom:1px solid #f5f5f5;}" +
".sj-me-row:last-child{border-bottom:none;}" +
".sj-me-row-ico{width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:16px;}" +
".sj-me-row-label{flex:1;text-align:left;font-size:14px;color:#333;}" +
".sj-me-row-arrow{color:#ccc;font-size:18px;}" +
".sj-me-foot{text-align:center;color:#bbb;font-size:11px;padding:20px 0 30px;}" +
".phone-shell .social{display:none !important;}";
    document.head.appendChild(st);
  }
})();