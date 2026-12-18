/* desktop-shell.js —— 电脑版 QQ 风格三栏外壳（覆盖 S.desktop.desktopHtml） */
(function () {
  function boot() {
    const SJ = window.SJ;
    if (!SJ || !SJ.desktop || !SJ.state) { setTimeout(boot, 30); return; }
    if (window.__DSK_BOOTED) return;
    window.__DSK_BOOTED = true;

    const state = SJ.state;
    const esc = SJ.esc;
    const sh = (window.__DSK = window.__DSK || { tab: "messages", query: "" });

    const I = {
      msg: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      contacts: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      star: '<svg viewBox="0 0 24 24" width="22" height="22"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      game: '<svg viewBox="0 0 24 24" width="22" height="22"><line x1="6" y1="11" x2="10" y2="11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="8" y1="9" x2="8" y2="13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="15" y1="12" x2="15.01" y2="12" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><line x1="18" y1="10" x2="18.01" y2="10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="2" y="6" width="20" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
      folder: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      music: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 18V5l12-2v13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="16" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
      office: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="14 2 14 8 20 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="8" y1="13" x2="16" y2="13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="8" y1="17" x2="13" y2="17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      grid: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
      logout: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="16 17 21 12 16 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="21" y1="12" x2="9" y2="12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      search: '<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
      more: '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/></svg>'
    };

    const RAIL = [
      { id: "messages", label: "消息", svg: I.msg },
      { id: "contacts", label: "联系人", svg: I.contacts },
      { id: "favorites", label: "收藏", svg: I.star },
      { id: "games", label: "游戏", svg: I.game },
      { id: "files", label: "文件", svg: I.folder },
      { id: "mini", label: "小程序", svg: I.grid }
    ];

    function tabLabel(id) {
      const m = { messages: "消息", contacts: "联系人", favorites: "收藏", games: "游戏", files: "文件", mini: "小程序中心" };
      return m[id] || "深聚";
    }

    function avBox(obj, size) {
      const bg = (obj && obj.color) || "#7f8fa6";
      const inner = (obj && obj.avatar)
        ? '<img src="' + esc(obj.avatar) + '" alt="">'
        : esc(String((obj && (obj.name || obj.emoji)) || "?").slice(0, 1));
      return '<div class="dsk-av" style="background:' + bg + ';width:' + size + 'px;height:' + size + 'px;line-height:' + size + 'px;font-size:' + Math.round(size * 0.45) + 'px">' + inner + "</div>";
    }

    function convListHtml() {
      const q = sh.query.trim().toLowerCase();
      const list = (state.convs || []).filter(function (c) {
        if (SJ.convSettingOf && SJ.convSettingOf(c.id).hidden) return false;
        if (!q) return true;
        return String(c.name || "").toLowerCase().indexOf(q) >= 0 || String(c.preview || "").toLowerCase().indexOf(q) >= 0;
      });
      list.sort(function (a, b) {
        const ap = SJ.convSettingOf && SJ.convSettingOf(a.id).pinned ? 1 : 0;
        const bp = SJ.convSettingOf && SJ.convSettingOf(b.id).pinned ? 1 : 0;
        if (ap !== bp) return bp - ap;
        return (b.ts || 0) - (a.ts || 0);
      });
      if (!list.length) {
        return '<div class="dsk-empty">' + (q ? "没有找到相关会话" : "还没有会话，去社区里聊两句吧") + "</div>";
      }
      return list.map(function (c) {
        const cs = SJ.convSettingOf ? SJ.convSettingOf(c.id) : {};
        const active = (state.dmId && c.type === "dm" && c.id === state.dmId) || (!state.dmId && c.channelId && c.channelId === state.channelId);
        let h = '<button class="dsk-conv' + (active ? " active" : "") + (cs.pinned ? " pinned" : "") + '" data-action="open-conv" data-id="' + esc(c.id) + '">';
        h += avBox(c, 40);
        h += '<div class="dsk-conv-body">';
        h += '<div class="dsk-conv-top"><b>' + (cs.pinned ? '<i class="pin">📌</i>' : "") + esc(c.name || "会话") + "</b>";
        h += '<span class="dsk-conv-time">' + (SJ.relTime ? esc(SJ.relTime(c.ts)) : "") + "</span></div>";
        h += '<div class="dsk-conv-prev">' + esc(c.preview || "") + "</div>";
        h += "</div>";
        if (c.unread > 0) h += '<span class="dsk-badge' + (cs.muted ? " muted" : "") + '">' + (c.unread > 99 ? "99+" : c.unread) + "</span>";
        h += "</button>";
        return h;
      }).join("");
    }

    function contactsHtml() {
      const q = sh.query.trim().toLowerCase();
      const seen = {};
      const peers = [];
      (state.convs || []).forEach(function (c) {
        if (c.type !== "dm" || !c.peerId || seen[c.peerId]) return;
        seen[c.peerId] = 1;
        peers.push({ id: c.peerId, name: c.name, color: c.color, avatar: c.avatar, region: "深聚用户" });
      });
      const list = peers.filter(function (u) { return !q || String(u.name || "").toLowerCase().indexOf(q) >= 0; });
      if (!list.length) {
        return '<div class="dsk-empty">' + (q ? "没有匹配的联系人" : "暂无联系人，在消息里开始一段对话吧") + "</div>";
      }
      return list.map(function (u) {
        let h = '<button class="dsk-conv" data-action="start-dm" data-id="' + esc(u.id) + '">';
        h += avBox(u, 40);
        h += '<div class="dsk-conv-body"><div class="dsk-conv-top"><b>' + esc(u.name || "用户") + '</b></div>';
        h += '<div class="dsk-conv-prev">' + esc(u.region || "") + '</div></div>';
        h += "</button>";
        return h;
      }).join("");
    }

    function placeholderHtml(tip) {
      return '<div class="dsk-empty"><div class="dsk-empty-ico">🚧</div><p>' + esc(tip) + "</p></div>";
    }

    function middleContent() {
      switch (sh.tab) {
        case "messages": return convListHtml();
        case "contacts": return contactsHtml();
        case "favorites": return placeholderHtml("收藏功能开发中");
        case "games": return placeholderHtml("游戏中心开发中");
        case "files": return placeholderHtml("文件中心开发中");
        case "mini": return placeholderHtml("小程序中心开发中");
        default: return convListHtml();
      }
    }

    function chatPane() {
      const dm = state.dmId ? SJ.convOf(state.dmId) : null;
      const g = SJ.guildOf ? SJ.guildOf(state.guildId) : null;
      const ch = dm ? null : (SJ.nowChannel ? SJ.nowChannel() : null);
      const isDm = !!dm;

      if (!dm && !ch) {
        return '<div class="dsk-main-empty"><div class="dsk-empty-logo">💬</div><p>选择左侧一个会话，开始聊天</p></div>';
      }
      let title = "", color = "#7f8fa6", avatar = "", headId = "";
      if (dm) { title = dm.name || "聊天"; color = dm.color || color; avatar = dm.avatar || ""; headId = dm.peerId || ""; }
      else { title = (g ? g.name + " · " : "") + (ch ? ch.name : ""); color = (g && g.color) || color; headId = (g && g.creatorId) || ""; }

      let h = '<div class="dsk-chat">';
      h += '<div class="dsk-chat-head">';
      h += '<div class="dsk-chat-title">' + avBox({ color: color, avatar: avatar, name: title }, 34);
      h += '<div class="dsk-chat-ti"><b>' + esc(title) + "</b>" + (isDm ? '<span class="dsk-status"><i class="dot"></i>在线</span>' : '<span class="dsk-status">社区频道</span>') + "</div></div>";
      h += '<div class="dsk-chat-acts">';
      h += '<button class="dsk-icon-btn" data-action="profile" data-id="' + esc(headId) + '" title="查看资料">👤</button>';
      if (isDm) h += '<button class="dsk-icon-btn" data-action="open-chat-settings" title="聊天设置">⚙</button>';
      h += '<button class="dsk-icon-btn" title="更多">' + I.more + "</button>";
      h += "</div></div>";

      h += '<div class="msg-scroll dsk-msg-scroll"' + (isDm && SJ.convBgStyle ? SJ.convBgStyle(state.dmId) : "") + '><div class="msg-scroll-inner">';
      if (isDm) h += SJ.messagesHtml(g, null, true);
      else if (ch) h += SJ.messagesHtml(g, ch, false);
      h += "</div></div>";

      if (isDm || (ch && ch.type === "text")) h += SJ.composerHtml(g, ch, dm);
      h += "</div>";
      return h;
    }

    function shellHtml() {
      const u = state.user;
      let h = '<div class="dsk-root">';
      h += '<div class="dsk-rail">';
      h += '<div class="dsk-rail-top">';
      h += '<button class="dsk-avatar-btn" data-action="profile" data-id="' + esc((u && u.id) || "") + '" title="我的资料">' + avBox(u, 38) + "</button>";
      RAIL.forEach(function (it) {
        h += '<button class="dsk-rail-btn' + (sh.tab === it.id ? " active" : "") + '" data-action="dsk-rail" data-id="' + it.id + '" title="' + it.label + '">' + it.svg + "</button>";
      });
      h += "</div>";
      h += '<div class="dsk-rail-bottom">';
      h += '<button class="dsk-rail-btn" data-action="dsk-music" title="深聚音乐">' + I.music + "</button>";
      h += '<button class="dsk-rail-btn" data-action="dsk-office" title="深聚办公">' + I.office + "</button>";
      h += '<button class="dsk-rail-btn" data-action="open-wallet" title="积分钱包">' + I.star + "</button>";
      h += '<button class="dsk-rail-btn" data-action="logout" title="退出登录">' + I.logout + "</button>";
      h += "</div>";
      h += "</div>";

      h += '<div class="dsk-mid">';
      h += '<div class="dsk-mid-head"><b>' + tabLabel(sh.tab) + '</b><span class="dsk-weather">☀ 深聚</span></div>';
      h += '<div class="dsk-search">' + I.search + '<input id="dskSearch" placeholder="搜索" value="' + esc(sh.query) + '" autocomplete="off"></div>';
      h += '<div class="dsk-list">' + middleContent() + "</div>";
      h += "</div>";

      h += '<div class="dsk-main">' + chatPane() + "</div>";

      try {
        h += SJ.toastHtml ? SJ.toastHtml() : "";
        const g = SJ.currentGuild ? SJ.currentGuild() : null;
        h += SJ.profileHtml ? SJ.profileHtml(g) : "";
        h += SJ.friendSettingsHtml ? SJ.friendSettingsHtml() : "";
        h += SJ.convQuickMenuHtml ? SJ.convQuickMenuHtml() : "";
        h += SJ.chatSettingsHtml ? SJ.chatSettingsHtml() : "";
        h += SJ.createGuildHtml ? SJ.createGuildHtml() : "";
        h += SJ.createChannelHtml ? SJ.createChannelHtml() : "";
      } catch (e) { }
      h += "</div>";
      return h;
    }

    SJ.desktop.desktopHtml = shellHtml;

    const _render = SJ.render;
    SJ.render = function () {
      _render.apply(this, arguments);
      markMine();
      keepSearchFocus();
    };
    function markMine() {
      const root = document.getElementById("root");
      if (!root) return;
      const rows = root.querySelectorAll(".dsk-root .msg");
      for (let i = 0; i < rows.length; i++) {
        if (rows[i].querySelector(".msg-name.me")) rows[i].classList.add("mine");
        else rows[i].classList.remove("mine");
      }
    }
    function keepSearchFocus() {
      const el = document.getElementById("dskSearch");
      if (!el) return;
      if (document.activeElement && document.activeElement.id === "dskSearch") {
        const v = el.value;
        const pos = el.selectionStart;
        el.value = v;
        if (pos != null) try { el.setSelectionRange(pos, pos); } catch (e) {}
      }
    }

    const rootEl = document.getElementById("root") || document.body;
    rootEl.addEventListener("click", function (e) {
      const btn = e.target.closest && e.target.closest("[data-action]");
      if (!btn) return;
      const act = btn.getAttribute("data-action");
      const id = btn.getAttribute("data-id") || "";
      if (act === "dsk-rail") {
        sh.tab = id;
        sh.query = "";
        SJ.render();
      } else if (act === "dsk-music") {
        state.musicOpen = true;
        SJ.render();
        if (window.SJMusic && SJMusic.ensureCatalog) SJMusic.ensureCatalog();
      } else if (act === "dsk-office") {
        window.open("/office", "_blank");
      }
    });

    rootEl.addEventListener("input", function (e) {
      const t = e.target;
      if (t && t.id === "dskSearch") {
        sh.query = t.value;
        SJ.render();
        const el = document.getElementById("dskSearch");
        if (el) { el.focus(); try { const pos = sh.query.length; el.setSelectionRange(pos, pos); } catch (err) {} }
      }
    });

    injectCSS();
  }

  function injectCSS() {
    if (document.getElementById("dsk-shell-style")) return;
    const css = `
.mode-desktop, .mode-desktop body { height:100%; margin:0; background:#2b2b2b; font-family:"Microsoft YaHei","Segoe UI",system-ui,sans-serif; color:#e6e6e6; }
.mode-desktop #root { height:100vh; width:100%; overflow:hidden; }
.dsk-root { display:flex; height:100vh; width:100%; background:#2b2b2b; }
.dsk-rail { width:60px; flex:0 0 60px; background:#1e1e1e; display:flex; flex-direction:column; align-items:center; padding:12px 0 10px; gap:6px; }
.dsk-rail-top { display:flex; flex-direction:column; align-items:center; gap:6px; flex:1; }
.dsk-rail-bottom { display:flex; flex-direction:column; align-items:center; gap:6px; margin-top:auto; }
.dsk-avatar-btn { background:none; border:none; cursor:pointer; padding:0; border-radius:50%; }
.dsk-avatar-btn .dsk-av { border-radius:50%; }
.dsk-rail-btn { width:38px; height:38px; border-radius:10px; border:none; background:transparent; color:#a6a6a6; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:.15s; }
.dsk-rail-btn:hover { background:#333; color:#fff; }
.dsk-rail-btn.active { background:#3d6f9f; color:#fff; }
.dsk-av { border-radius:8px; display:inline-flex; align-items:center; justify-content:center; color:#fff; font-weight:600; overflow:hidden; text-align:center; }
.dsk-av img { width:100%; height:100%; object-fit:cover; display:block; }
.dsk-mid { width:280px; flex:0 0 280px; background:#2a2a2a; display:flex; flex-direction:column; border-right:1px solid #1c1c1c; }
.dsk-mid-head { height:44px; display:flex; align-items:center; justify-content:space-between; padding:0 14px; color:#cfcfcf; font-size:13px; }
.dsk-mid-head b { font-size:14px; }
.dsk-weather { font-size:12px; color:#8c8c8c; }
.dsk-search { display:flex; align-items:center; gap:6px; margin:0 10px 8px; padding:6px 10px; background:#3a3a3a; border-radius:6px; color:#9a9a9a; }
.dsk-search input { flex:1; background:transparent; border:none; outline:none; color:#e6e6e6; font-size:13px; }
.dsk-search input::placeholder { color:#7a7a7a; }
.dsk-list { flex:1; overflow-y:auto; padding-bottom:8px; }
.dsk-list::-webkit-scrollbar { width:6px; }
.dsk-list::-webkit-scrollbar-thumb { background:#444; border-radius:3px; }
.dsk-conv { width:100%; display:flex; align-items:center; gap:10px; padding:9px 12px; background:transparent; border:none; cursor:pointer; text-align:left; color:#cfcfcf; position:relative; }
.dsk-conv:hover { background:#363636; }
.dsk-conv.active { background:#3d6f9f; }
.dsk-conv.active .dsk-conv-top b, .dsk-conv.active .dsk-conv-prev, .dsk-conv.active .dsk-conv-time { color:#fff; }
.dsk-conv-body { flex:1; min-width:0; }
.dsk-conv-top { display:flex; align-items:center; justify-content:space-between; gap:6px; }
.dsk-conv-top b { font-size:13.5px; font-weight:600; color:#e6e6e6; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.dsk-conv-top .pin { margin-right:3px; }
.dsk-conv-time { font-size:10.5px; color:#8c8c8c; flex-shrink:0; }
.dsk-conv-prev { font-size:11.5px; color:#9a9a9a; margin-top:3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.dsk-badge { position:absolute; top:8px; right:12px; min-width:16px; height:16px; padding:0 4px; background:#e54d4d; color:#fff; font-size:10px; border-radius:8px; display:flex; align-items:center; justify-content:center; }
.dsk-badge.muted { background:#7a7a7a; }
.dsk-empty { padding:40px 20px; text-align:center; color:#8c8c8c; font-size:13px; line-height:1.8; }
.dsk-empty-ico { font-size:34px; margin-bottom:8px; }
.dsk-main { flex:1; min-width:0; display:flex; background:#3a3a3a; }
.dsk-main-empty { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; color:#8c8c8c; gap:10px; }
.dsk-empty-logo { font-size:56px; opacity:.7; }
.dsk-chat { flex:1; display:flex; flex-direction:column; min-width:0; }
.dsk-chat-head { height:52px; flex-shrink:0; background:#333; border-bottom:1px solid #262626; display:flex; align-items:center; justify-content:space-between; padding:0 16px; }
.dsk-chat-title { display:flex; align-items:center; gap:10px; }
.dsk-chat-title .dsk-av { border-radius:50%; }
.dsk-chat-ti { display:flex; flex-direction:column; line-height:1.3; }
.dsk-chat-ti b { font-size:15px; color:#fff; font-weight:600; }
.dsk-status { font-size:11px; color:#8c8c8c; display:flex; align-items:center; gap:4px; }
.dsk-status .dot { width:7px; height:7px; border-radius:50%; background:#3bb56b; display:inline-block; }
.dsk-chat-acts { display:flex; gap:6px; }
.dsk-icon-btn { width:32px; height:32px; border-radius:6px; border:none; background:transparent; color:#bdbdbd; cursor:pointer; font-size:15px; display:flex; align-items:center; justify-content:center; }
.dsk-icon-btn:hover { background:#444; color:#fff; }
.dsk-msg-scroll { flex:1; overflow-y:auto; padding:18px 16px 10px; }
.dsk-msg-scroll .msg-scroll-inner { max-width:900px; margin:0 auto; display:flex; flex-direction:column; gap:6px; }
.dsk-msg-scroll::-webkit-scrollbar { width:7px; }
.dsk-msg-scroll::-webkit-scrollbar-thumb { background:#555; border-radius:3px; }
.day-divider { text-align:center; margin:14px 0 6px; }
.day-divider span { background:#4a4a4a; color:#cfcfcf; font-size:11px; padding:2px 10px; border-radius:10px; }
.dsk-root .msg { display:flex; gap:8px; align-items:flex-start; padding:4px 0; max-width:78%; }
.dsk-root .msg .msg-avatar { width:34px; height:34px; border-radius:6px; flex-shrink:0; display:flex; align-items:center; justify-content:center; color:#fff; font-weight:600; overflow:hidden; font-size:14px; }
.dsk-root .msg .msg-avatar img { width:100%; height:100%; object-fit:cover; }
.dsk-root .msg .msg-body { min-width:0; }
.dsk-root .msg .msg-head { display:flex; align-items:baseline; gap:8px; margin-bottom:3px; }
.dsk-root .msg .msg-name { font-size:12px; color:#bdbdbd; cursor:pointer; }
.dsk-root .msg .msg-time { font-size:10.5px; color:#7a7a7a; }
.dsk-root .msg .msg-text { background:#f2f2f2; color:#222; padding:8px 12px; border-radius:4px 10px 10px 10px; font-size:13.5px; line-height:1.55; word-break:break-word; display:inline-block; max-width:100%; box-sizing:border-box; }
.dsk-root .msg .msg-actions { display:flex; gap:2px; margin-top:3px; opacity:0; transition:.15s; }
.dsk-root .msg:hover .msg-actions { opacity:1; }
.dsk-root .msg .act-btn { background:transparent; border:none; color:#9a9a9a; cursor:pointer; padding:2px 4px; font-size:13px; border-radius:4px; }
.dsk-root .msg .act-btn:hover { background:#4a4a4a; color:#fff; }
.dsk-root .msg.mine { flex-direction:row-reverse; align-self:flex-end; }
.dsk-root .msg.mine .msg-body { text-align:right; }
.dsk-root .msg.mine .msg-text { background:linear-gradient(135deg,#5b8def,#4a7fd6); color:#fff; border-radius:10px 4px 10px 10px; }
.dsk-root .msg.mine .msg-actions { justify-content:flex-end; }
.dsk-root .msg .msg-reply { background:rgba(0,0,0,.25); color:#ccc; font-size:11px; padding:4px 8px; border-radius:5px; margin-bottom:4px; text-align:left; display:inline-block; max-width:100%; }
.dsk-root .msg .msg-reply b { color:#9ec3ff; margin-right:5px; }
.dsk-root .composer { background:#333; border-top:1px solid #262626; padding:8px 16px 10px; flex-shrink:0; }
.dsk-root .composer-inner { max-width:900px; margin:0 auto; }
.dsk-root .composer-row { display:flex; align-items:flex-end; gap:8px; background:#3d3d3d; border-radius:8px; padding:8px 10px; }
.dsk-root .composer-tools { display:flex; gap:4px; }
.dsk-root .composer-tools .tool-btn { background:transparent; border:none; color:#bdbdbd; cursor:pointer; font-size:17px; padding:4px; border-radius:5px; }
.dsk-root .composer-tools .tool-btn:hover { background:#4a4a4a; color:#fff; }
.dsk-root .composer-input { flex:1; background:transparent; border:none; outline:none; color:#e6e6e6; font-size:14px; line-height:1.5; resize:none; max-height:132px; font-family:inherit; }
.dsk-root .composer-input::placeholder { color:#7a7a7a; }
.dsk-root .send-btn { background:#5b8def; color:#fff; border:none; border-radius:6px; padding:7px 18px; font-size:13.5px; cursor:pointer; font-family:inherit; }
.dsk-root .send-btn:disabled { background:#555; color:#999; cursor:not-allowed; }
.dsk-root .send-btn:not(:disabled):hover { background:#4a7fd6; }
.dsk-root .composer-hint { display:flex; justify-content:space-between; margin-top:6px; font-size:11px; color:#7a7a7a; max-width:900px; margin-left:auto; margin-right:auto; }
.dsk-root .composer-reply { background:#3d3d3d; color:#cfcfcf; font-size:12px; padding:6px 10px; border-radius:6px; margin-bottom:6px; display:flex; align-items:center; gap:8px; }
.dsk-root .composer-reply b { color:#9ec3ff; }
.dsk-root .emoji-pop, .dsk-root .mention-pop { background:#3d3d3d; border:1px solid #4a4a4a; border-radius:8px; padding:8px; display:grid; grid-template-columns:repeat(10,1fr); gap:4px; max-width:900px; margin:6px auto 0; }
.dsk-root .emoji-pop button, .dsk-root .mention-pop button { background:transparent; border:none; cursor:pointer; font-size:18px; border-radius:4px; padding:4px; color:#e6e6e6; }
.dsk-root .emoji-pop button:hover { background:#4a4a4a; }
.dsk-root .empty-state { text-align:center; color:#8c8c8c; padding:40px; }
.mode-desktop .auth-wrap, .mode-desktop .ch-sheet { --bg-card:#ffffff; --bg-card-2:#f5f6f8; --bg-input:#f2f3f5; --line:#dfe2e6; --line-soft:#e6e8ec; --txt:#1f2329; --txt-1:#1f2329; --txt-2:#5f6672; --txt-3:#8a919e; --bg-hover:#f2f3f7; --accent:#12b7f5; color:#1f2329; }
.mode-desktop .auth-wrap input { color:#1f2329; }
.mode-desktop .auth-wrap input::placeholder { color:#8a919e; }
`;
    const style = document.createElement("style");
    style.id = "dsk-shell-style";
    style.textContent = css;
    document.head.appendChild(style);
  }
  boot();
})();
