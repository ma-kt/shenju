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
  const S = window.SJ;
  const { esc, currentGuild, nowChannel, guildUnread, guildHeadHtml, channelsHtml, meBarHtml, emptyStateHtml, voiceStageHtml, searchResultsHtml, messagesHtml, composerHtml, postViewHtml, toastHtml, profileHtml, createGuildHtml, createChannelHtml, avatarInner, state, friendSettingsHtml, convQuickMenuHtml } = S;
  const root = S.root;

  function railIcon(n) {
    const p = {
      mini: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
      home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
      shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
      wallet: '<path d="M3 7a2 2 0 012-2h12a2 2 0 012 2H5a2 2 0 00-2 2v7a2 2 0 002 2h13a2 2 0 002-2v-6"/><circle cx="16" cy="13" r="1.3"/>',
      music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
      dev: '<path d="M8 6l-5 6 5 6M16 6l5 6-5 6M13 4l-2 16"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      logout: '<path d="M14 4h5v16h-5"/><path d="M10 12H3M3 12l4-4M3 12l4 4"/>'
    };
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (p[n] || '') + '</svg>';
  }

  function desktopHtml() {
    const g = currentGuild();
    const ch = nowChannel();
    const u = state.user || { name: "我", color: "#8b5cf6" };
    let html = '<div class="app desktop">';
    html += '<div class="rail">';
    html += '<div class="rail-avatar" data-action="profile" data-id="' + (state.user ? state.user.id : "") + '" title="我的资料">'
         + '<div class="ra-img" style="background:' + u.color + '">' + avatarInner(u) + '</div>'
         + '<span class="ra-dot"></span></div>';
    html += '<div class="rail-nav">';
    html += '<button class="rail-btn" data-action="tab-switch" data-id="mini" title="小程序中心">' + railIcon("mini") + '</button>';
    html += '<button class="rail-btn" data-action="back-social" title="社交页">' + railIcon("home") + '</button>';
    if (state.adminOf && state.adminOf.length) {
      html += '<button class="rail-btn" data-action="open-admin" data-id="' + state.adminOf[0].id + '" title="社区管理后台">' + railIcon("shield") + '</button>';
    }
    if (state.user && state.user.isRoot === true) {
      html += '<button class="rail-btn" data-action="open-sys" title="系统管理后台">' + railIcon("settings") + '</button>';
    }
    html += '<button class="rail-btn' + (state.musicOpen ? " active" : "") + '" data-action="open-music" title="深聚音乐">' + railIcon("music") + '</button>';
    html += '<button class="rail-btn" data-action="open-wallet" title="积分钱包">' + railIcon("wallet") + '</button>';
    html += '<button class="rail-btn" data-action="dev-open" title="开发者平台">' + railIcon("dev") + '</button>';
    html += '<button class="rail-btn" data-action="create-guild" title="创建社区">' + railIcon("plus") + '</button>';
    html += "</div>";
    html += '<div class="rail-bottom">';
    html += '<button class="rail-btn" data-action="logout" title="退出登录">' + railIcon("logout") + '</button>';
    html += "</div>";
    html += "</div>";
    html += '<div class="sidebar">';
    html += '<div class="side-top">';
    html += '<div class="side-search">' + window.ic('search') + '<input id="searchInput" placeholder="搜索" value="' + esc(state.searchQuery) + '" autocomplete="off"></div>';
    html += '<div class="side-guilds">';
    state.guilds.forEach(function (x) {
      const unread = guildUnread(x);
      html += '<button class="side-guild' + (x.id === g.id ? " active" : "") + '" data-action="switch-guild" data-id="' + x.id + '" style="background:' + x.color + '" title="' + esc(x.name) + '">' + esc(x.icon);
      if (unread > 0) html += '<span class="dot">' + (unread > 99 ? "99+" : unread) + "</span>";
      html += "</button>";
    });
    html += '<button class="side-guild side-guild-add" data-action="create-guild" title="创建/加入社区">＋</button>';
    html += "</div>";
    html += "</div>";
    html += guildHeadHtml(g);
    html += '<div class="channel-scroll">' + channelsHtml(g) + "</div>";
    html += meBarHtml();
    html += "</div>";
    html += mainHtml(g, ch);
    if (state.membersOpen && g) html += membersHtml(g);
    html += toastHtml();
    html += profileHtml(g);
    html += friendSettingsHtml();
    html += convQuickMenuHtml();
    html += createGuildHtml();
    html += createChannelHtml();
    html += "</div>";
    return html;
  }
  function headHtml(g, ch) {
    const isVoice = ch && ch.type === "voice";
    const isPost = ch && ch.type === "post";
    const icon = isVoice ? window.ic('volume-2') : isPost ? window.ic('file-text') : "#";
    let html = '<div class="main-head">';
    html += '<div class="head-icon">' + icon + "</div>";
    html += '<div class="head-title"><h1>' + esc(ch ? ch.name : "暂无社区") + "</h1><p>" + esc(ch ? ch.topic || "" : "") + "</p></div>";
    html += '<div class="head-actions">';
    if (isPost) {
      html += '<button class="btn primary head-post-btn" data-action="post-compose">发帖</button>';
    }
    html += '<button class="icon-btn' + (state.membersOpen ? " on" : "") + '" data-action="toggle-members" title="成员列表">' + window.ic('users') + '</button>';
    html += '<button class="icon-btn" data-action="create-channel" title="新建社区">＋</button>';
    html += "</div></div>";
    if (state.searchOpen) html += searchResultsHtml(g);
    return html;
  }

  function mainHtml(g, ch) {
    let html = '<div class="main">';
    html += headHtml(g, ch);
    html += '<div class="msg-scroll"><div class="msg-scroll-inner">';
    if (ch && ch.type === "post") {
      html += postViewHtml(g, ch);
    } else {
      if (ch) {
        if (ch.type === "voice") html += voiceStageHtml(g, ch);
        html += messagesHtml(g, ch, false);
      } else {
        html += emptyStateHtml("还没有社区", "创建一个社区开始聊天");
      }
    }
    html += "</div></div>";
    if (ch && ch.type === "text") html += composerHtml(g, ch, null);
    html += "</div>";
    return html;
  }

  function membersHtml(g) {
    if (!g) return "";
    const online = g.members.filter(function (m) { return m.online; });
    const offline = g.members.filter(function (m) { return !m.online; });
    let html = '<div class="members">';
    html += '<div class="members-head"><span>成员 · ' + g.members.length + '</span><button class="icon-btn" data-action="toggle-members" title="收起">' + window.ic('x') + '</button></div>';
    html += '<div class="members-scroll">';
    if (online.length) {
      html += '<div class="member-group">在线 — ' + online.length + "</div>";
      online.forEach(function (m) { html += memberRow(m); });
    }
    if (offline.length) {
      html += '<div class="member-group">离线 — ' + offline.length + "</div>";
      offline.forEach(function (m) { html += memberRow(m); });
    }
    html += "</div></div>";
    return html;
  }

  function memberRow(m) {
    let html = '<button class="member" data-action="profile" data-id="' + m.id + '">';
    html += '<div class="member-avatar" style="background:' + m.color + '">' + avatarInner(m);
    html += '<span class="dot" style="background:' + (m.online ? "#3ba55d" : "#5b616c") + '"></span></div>';
    html += '<div class="member-info"><b>' + esc(m.name) + "</b><span>" + esc(m.status) + "</span></div>";
    if (m.role === "owner") html += '<span class="member-role">社区主</span>';
    html += "</button>";
    return html;
  }

  S.desktop = {
    desktopHtml: desktopHtml,
    headHtml: headHtml,
    mainHtml: mainHtml,
    membersHtml: membersHtml,
    memberRow: memberRow
  };
})();