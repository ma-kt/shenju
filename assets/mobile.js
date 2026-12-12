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
  const { esc, avatarInner, currentGuild, guildOf, nowChannel, convOf, guildUnread, relTime, guildHeadHtml, channelsHtml, meBarHtml, emptyStateHtml, voiceStageHtml, searchResultsHtml, messagesHtml, composerHtml, postViewHtml, toastHtml, profileHtml, createGuildHtml, createChannelHtml, adminRoleLabel, ZODIACS, zodiacOf, state, convSettingOf, convBgStyle, chatSettingsHtml, isSpecialCare, friendSettingsHtml, convQuickMenuHtml } = S;
  const MODE = S.mode;
  const root = S.root;

  function socialHtml() {
    const tab = state.mobileTab || "social";
    if (tab !== "social") {
      let ph = '<div class="shell-wrap"><div class="phone-shell"><div class="social mt-shell">';
      ph += '<div class="mt-scroll">' + tabPageHtml(tab) + "</div>";
      ph += tabbarHtml();
      ph += toastHtml();
      ph += "</div></div></div>";
      return ph;
    }
    let html = '<div class="shell-wrap"><div class="phone-shell"><div class="social">';
    html += '<div class="social-hero">';
    html += '<div class="hero-top"><span class="hero-spacer"></span><h1>深聚</h1><button class="hero-btn" data-action="focus-social-search">' + window.ic('search') + '</button></div>';
    html += '<div class="search-pill"><span class="sp-icon">' + window.ic('search') + '</span><input id="socialSearch" placeholder="搜索好友、消息" value="' + esc(state.socialQuery) + '" autocomplete="off"></div>';
    html += '<div class="seg">';
    html += '<button class="seg-btn' + (state.socialTab === "messages" ? " active" : "") + '" data-action="social-tab" data-tab="messages">消息</button>';
    html += '<button class="seg-btn' + (state.socialTab === "community" ? " active" : "") + '" data-action="social-tab" data-tab="community">社区</button>';
    html += "</div></div>";
    html += '<div class="social-body">';
    html += state.socialTab === "messages" ? messagesTabHtml() : communityTabHtml();
    html += "</div>";
    html += tabbarHtml();
    html += toastHtml();
    html += profileHtml(currentGuild());
    html += "</div></div></div>";
    return html;
  }

  const MUSIC = [
    { name: "夜色微光", artist: "深聚电台", dur: 214, color: "#7c5cf0", emoji: "🌙" },
    { name: "城市脉搏", artist: "深聚电台", dur: 188, color: "#3b82f6", emoji: "🌆" },
    { name: "雨后清晨", artist: "深聚电台", dur: 246, color: "#22a06b", emoji: "🌿" },
    { name: "夏日回响", artist: "深聚电台", dur: 172, color: "#f59e0b", emoji: "☀️" },
    { name: "深海之下", artist: "深聚电台", dur: 231, color: "#0ea5e9", emoji: "🐋" }
  ];
  const GAME_N = 4;
  let musicTimer = null;

  function mmss(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return (m < 10 ? "0" + m : String(m)) + ":" + (r < 10 ? "0" + r : String(r));
  }

  function tabHead(title, sub) {
    return '<div class="mt-head"><h2>' + esc(title) + '</h2><span>' + esc(sub) + "</span></div>";
  }

  function musicPage() {
    const cur = MUSIC[state.musicIndex] || MUSIC[0];
    const pct = cur.dur ? Math.min(100, (state.musicProgress / cur.dur) * 100) : 0;

    let html = '<div class="mt-page">';
    html += tabHead("音乐", "深聚电台 · 随时开听");
    html += '<div class="mt-player" style="--pc:' + cur.color + '">';
    html += '<div class="mt-cover">' + esc(cur.emoji) + "</div>";
    html += '<div class="mt-song"><b>' + esc(cur.name) + "</b><span>" + esc(cur.artist) + "</span></div>";
    html += '<div class="mt-wave">';
    for (let i = 0; i < 24; i++) {
      const h = 5 + Math.round(Math.abs(Math.sin((i + state.musicIndex) * 1.6)) * 20);
      html += '<i style="height:' + h + 'px"></i>';
    }
    html += "</div>";
    html += '<div class="mt-bar"><div class="mt-bar-fill" style="width:' + pct.toFixed(1) + '%"></div></div>';
    html += '<div class="mt-time"><span class="mt-now">' + mmss(state.musicProgress) + "</span><span>" + mmss(cur.dur) + "</span></div>";
    html += '<div class="mt-ctrl">';
    html += '<button class="mt-side" data-action="music-prev">' + window.ic('skip-back') + '</button>';
    html += '<button class="mt-play" data-action="music-toggle">' + (state.musicPlaying ? window.ic('pause') : window.ic('play')) + "</button>";
    html += '<button class="mt-side" data-action="music-next">' + window.ic('skip-forward') + '</button>';
    html += "</div></div>";

    html += '<div class="mt-list"><div class="mt-list-title">播放列表</div>';
    MUSIC.forEach(function (m, i) {
      html += '<button class="mt-row' + (i === state.musicIndex ? " active" : "") + '" data-action="music-pick" data-id="' + i + '">';
      html += '<div class="mt-row-ico" style="background:' + m.color + '">' + esc(m.emoji) + "</div>";
      html += '<div class="mt-row-main"><b>' + esc(m.name) + "</b><span>" + esc(m.artist) + "</span></div>";
      html += '<div class="mt-row-side">' + mmss(m.dur) + "</div>";
      html += "</button>";
    });
    html += "</div></div>";
    return html;
  }

  function initBoard() {
    const b = [];
    for (let i = 0; i < GAME_N * GAME_N; i++) b.push(0);
    return spawnTile(spawnTile(b));
  }

  function spawnTile(board) {
    const empty = [];
    for (let i = 0; i < board.length; i++) if (!board[i]) empty.push(i);
    if (!empty.length) return board;
    board[empty[Math.floor(Math.random() * empty.length)]] = Math.random() < 0.9 ? 2 : 4;
    return board;
  }

  function slideLine(line) {
    const nums = line.filter(function (v) { return v > 0; });
    const out = [];
    let gained = 0;
    for (let i = 0; i < nums.length; i++) {
      if (i + 1 < nums.length && nums[i] === nums[i + 1]) {
        const merged = nums[i] * 2;
        out.push(merged);
        gained += merged;
        i++;
      } else {
        out.push(nums[i]);
      }
    }
    while (out.length < GAME_N) out.push(0);
    return { line: out, gained: gained };
  }

  function moveGame(dir) {
    const board = state.gameBoard && state.gameBoard.length ? state.gameBoard.slice() : initBoard();
    let moved = false;
    let gained = 0;

    for (let i = 0; i < GAME_N; i++) {
      const cells = [];
      for (let j = 0; j < GAME_N; j++) {
        if (dir === "left") cells.push(board[i * GAME_N + j]);
        else if (dir === "right") cells.push(board[i * GAME_N + (GAME_N - 1 - j)]);
        else if (dir === "up") cells.push(board[j * GAME_N + i]);
        else cells.push(board[(GAME_N - 1 - j) * GAME_N + i]);
      }
      const res = slideLine(cells);
      gained += res.gained;
      for (let j = 0; j < GAME_N; j++) {
        let target;
        if (dir === "left") target = i * GAME_N + j;
        else if (dir === "right") target = i * GAME_N + (GAME_N - 1 - j);
        else if (dir === "up") target = j * GAME_N + i;
        else target = (GAME_N - 1 - j) * GAME_N + i;
        if (board[target] !== res.line[j]) moved = true;
        board[target] = res.line[j];
      }
    }

    if (moved) {
      state.gameBoard = spawnTile(board);
      state.gameScore += gained;
      if (state.gameScore > state.gameBest) state.gameBest = state.gameScore;
      state.gameRunning = true;
    } else {
      state.gameBoard = board;
    }
    return moved;
  }

  function gamePage() {
    if (!state.gameBoard || !state.gameBoard.length) state.gameBoard = initBoard();
    const board = state.gameBoard;

    let html = '<div class="mt-page">';
    html += tabHead("游戏", "2048 · 合成更大数字");
    html += '<div class="mt-score-row">';
    html += '<div class="mt-score"><span>当前</span><b>' + state.gameScore + "</b></div>";
    html += '<div class="mt-score"><span>最高</span><b>' + state.gameBest + "</b></div>";
    html += '<button class="mt-new" data-action="game-new">重开</button>';
    html += "</div>";
    html += '<div class="mt-board">';
    board.forEach(function (v) {
      const cls = v ? " mt-cell v" + (v > 2048 ? "2048" : v) : " mt-cell";
      html += '<div class="' + cls + '">' + (v ? v : "") + "</div>";
    });
    html += "</div>";
    html += '<div class="mt-pad">';
    html += '<button class="mt-pad-btn up" data-action="game-move" data-dir="up">' + window.ic('chevron-up') + '</button>';
    html += '<button class="mt-pad-btn left" data-action="game-move" data-dir="left">' + window.ic('chevron-left') + '</button>';
    html += '<button class="mt-pad-btn down" data-action="game-move" data-dir="down">' + window.ic('chevron-down') + '</button>';
    html += '<button class="mt-pad-btn right" data-action="game-move" data-dir="right">' + window.ic('chevron-right') + '</button>';
    html += "</div>";
    html += '<div class="mt-tip">滑动方块合并相同数字，冲击更高分</div>';
    html += "</div>";
    return html;
  }

  const PET_ITEMS = [
    { id: "fish", name: "小鱼干", icon: "🐟", price: 12, desc: "饱食 +22", color: "#f59e0b" },
    { id: "cake", name: "奶油蛋糕", icon: "🍰", price: 20, desc: "心情 +18 · 经验 +6", color: "#ec4899" },
    { id: "soap", name: "香香皂", icon: "🧼", price: 10, desc: "清洁 +26", color: "#0ea5e9" },
    { id: "ball", name: "弹力球", icon: "🎾", price: 16, desc: "心情 +12 · 经验 +8", color: "#22a06b" },
    { id: "drink", name: "能量饮", icon: "🥤", price: 14, desc: "体力 +24", color: "#7c5cf0" },
    { id: "scarf", name: "星星围巾", icon: "🧣", price: 60, desc: "装扮 · 永久佩戴", color: "#f43f5e" },
    { id: "medicine", name: "感冒药", icon: "💊", price: 30, desc: "治病 · 健康 +55", color: "#ef4444" },
    { id: "vitamin", name: "维生素", icon: "🍊", price: 18, desc: "健康 +30", color: "#fb923c" },
    { id: "herb", name: "板蓝根", icon: "🌿", price: 45, desc: "强力调理 · 健康 +80 · 心情 +15", color: "#10b981" }
  ];

  const PET_ACTS = [
    { id: "feed", label: "喂食", icon: "🍖", tip: "饱食 +18" },
    { id: "bath", label: "洗澡", icon: "🛁", tip: "清洁 +25" },
    { id: "play", label: "陪玩", icon: "🎾", tip: "心情 +14" },
    { id: "sleep", label: "睡觉", icon: "💤", tip: "体力恢复" },
    { id: "work", label: "打工", icon: "💼", tip: "金币 +12" },
    { id: "study", label: "学习", icon: "📚", tip: "经验 +18" },
    { id: "travel", label: "出行", icon: "✈️", tip: "带回奖励" }
  ];

  const PET_SCENES = [
    { id: "room", name: "小屋", icon: window.ic('home') },
    { id: "garden", name: "花园", icon: "🌳" },
    { id: "park", name: "公园", icon: "🎡" },
    { id: "night", name: "夜景", icon: "🌙" }
  ];

  const PET_TRAVEL = [
    { name: "深海湾", icon: "🌊" },
    { name: "云顶山", icon: "⛰️" },
    { name: "星光镇", icon: "🌟" },
    { name: "枫林道", icon: "🍁" },
    { name: "糖果城", icon: "🍭" }
  ];

  const PET_QUESTS = [
    { id: "feed", label: "喂聚仔吃饭", icon: "🍖", need: 3, coin: 12 },
    { id: "play", label: "陪聚仔玩耍", icon: "🎾", need: 2, coin: 10 },
    { id: "work", label: "让聚仔打工", icon: "💼", need: 2, coin: 14 }
  ];

  const PET_ACHIEVEMENTS = [
    { id: "a_feed5", label: "初次投喂", desc: "累计喂食 5 次", icon: "🍖", check: function () { return state.petFeed >= 5; } },
    { id: "a_bond3", label: "亲密伙伴", desc: "亲密度达到 Lv.3", icon: "💞", check: function () { return state.petBond >= 200; } },
    { id: "a_adult", label: "成年聚仔", desc: "聚仔成长到成年期", icon: "👑", check: function () { return state.petExp >= 500; } },
    { id: "a_scarf", label: "时尚穿搭", desc: "为聚仔戴上围巾", icon: "🧣", check: function () { return state.petOutfit === "scarf"; } },
    { id: "a_rich", label: "小富翁", desc: "持有金币超过 300", icon: "💰", check: function () { return state.petCoin >= 300; } },
    { id: "a_quest", label: "任务达人", desc: "完成一次每日任务", icon: "📋", check: function () { return !!(state.petQuest && state.petQuest.claim); } }
  ];

  const PET_SAY = {
    idle: ["今天也要一起加油鸭～", "要不要陪我玩一会儿？", "深聚社区真热闹呀", "我在等你回来呢"],
    hungry: ["肚子咕咕叫了…", "好想吃小鱼干呀", "喂我一点东西好不好"],
    dirty: ["身上有点脏脏的", "想去洗个泡泡澡"],
    tired: ["好困呀…眼皮好重", "体力快用完了"],
    happy: ["和你在一起最开心！", "嘿嘿，心情超好～"],
    sick: ["头好晕…生病了", "咳咳…想吃点药", "浑身没力气…好想休息"],
    sleep: ["晚安…做个好梦", "呼…呼…"]
  };

  function clamp100(v) {
    return Math.max(0, Math.min(100, Math.round(v)));
  }

  function petStageOf(exp) {
    if (exp < 50) return { key: "egg", name: "蛋仔期", from: 0, to: 50 };
    if (exp < 200) return { key: "baby", name: "幼年期", from: 50, to: 200 };
    if (exp < 500) return { key: "teen", name: "少年期", from: 200, to: 500 };
    return { key: "adult", name: "成年期", from: 500, to: 1000 };
  }

  function petWorkTier() {
    const n = state.petStudyCount || 0;
    if (n >= 8) return { name: "专家打工", coin: 38, bonusExp: 6 };
    if (n >= 3) return { name: "白领打工", coin: 22, bonusExp: 3 };
    return { name: "普通打工", coin: 12, bonusExp: 0 };
  }
  function petWorkNextUnlock() {
    const n = state.petStudyCount || 0;
    if (n < 3) return "白领打工(还需" + (3 - n) + "节课)";
    if (n < 8) return "专家打工(还需" + (8 - n) + "节课)";
    return "";
  }
  function petDecay() {
    const now = Date.now();
    if (!state.petTs) {
      state.petTs = now;
      return;
    }
    const mins = Math.min(240, (now - state.petTs) / 60000);
    if (mins < 0.5) return;
    state.petTs = now;
    const sleeping = !!state.petSleeping;
    state.petHunger = clamp100(state.petHunger - 4 * mins);
    state.petClean = clamp100(state.petClean - 3 * mins);
    state.petMoodVal = clamp100(state.petMoodVal - 1 * mins);
    state.petEnergy = clamp100(state.petEnergy + (sleeping ? 8 : -2) * mins);
    const starving = state.petHunger < 20;
    const dirty = state.petClean < 20;
    if (starving || dirty) {
      state.petHealth = clamp100(state.petHealth - (starving && dirty ? 5 : 3) * mins);
    } else if (state.petHunger > 50 && state.petClean > 50 && !state.petSick) {
      state.petHealth = clamp100(state.petHealth + (sleeping ? 2 : 1) * mins);
    }
    if (state.petHealth < 35 && !state.petSick) {
      state.petSick = true;
      S.petLogAdd("聚仔生病了，快带它去买药吧");
    }
    if (state.petSick && state.petHealth > 70) {
      state.petSick = false;
      S.petLogAdd("聚仔的病好了，又活蹦乱跳啦");
    }
  }

  function petSayLine() {
    if (state.petSleeping) return pickSay("sleep");
    if (state.petSick) return pickSay("sick");
    if (state.petHunger < 30) return pickSay("hungry");
    if (state.petClean < 30) return pickSay("dirty");
    if (state.petEnergy < 30) return pickSay("tired");
    if (state.petMoodVal > 75) return pickSay("happy");
    const z = zodiacOf(state.petZodiac);
    if (z && Math.random() < 0.35) return z.say;
    return pickSay("idle");
  }

  function pickSay(kind) {
    const arr = PET_SAY[kind] || PET_SAY.idle;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function petMoodKey() {
    if (state.petSleeping) return "sleep";
    if (state.petSick) return "sick";
    if (state.petHunger < 30) return "hungry";
    if (state.petEnergy < 30) return "tired";
    if (state.petMoodVal < 35) return "sad";
    return "happy";
  }

  function petStatBar(label, icon, val, color) {
    let html = '<div class="pet-stat">';
    html += '<div class="pet-stat-top"><span>' + icon + " " + esc(label) + "</span><b>" + val + "</b></div>";
    html += '<div class="pet-stat-track"><div class="pet-stat-fill" style="width:' + val + '%;background:' + color + '"></div></div>';
    html += "</div>";
    return html;
  }

  function petFigureHtml() {
    const outfit = state.petOutfit;
    const stageKey = petStageOf(state.petExp).key;
    const z = zodiacOf(state.petZodiac);
    const zid = z ? z.id : "";
    let html = '<div class="pet-figure stage-' + stageKey + " anim-" + esc(state.petAnim || "idle") + (state.petSleeping ? " sleeping" : "") + (state.petSick ? " sick" : "") + (zid ? " zodiac-" + zid : "") + '"' + (z ? ' style="--zc:' + esc(z.color) + '"' : "") + ">";
    html += '<div class="pet-figure-shadow"></div>';
    html += '<div class="pet-body">';
    html += '<div class="pet-belly"></div>';
    if (zid) {
      html += '<div class="pet-ear left"></div><div class="pet-ear right"></div>';
      html += '<div class="pet-horn"></div>';
      html += '<div class="pet-tail"></div>';
    }
    html += '<div class="pet-wing left"></div>';
    html += '<div class="pet-wing right"></div>';
    html += '<div class="pet-face">';
    html += '<div class="pet-eye left"><i></i></div>';
    html += '<div class="pet-eye right"><i></i></div>';
    html += '<div class="pet-blush left"></div>';
    html += '<div class="pet-blush right"></div>';
    if (zid) html += '<div class="pet-snout"></div>';
    else html += '<div class="pet-beak"></div>';
    html += "</div>";
    html += '<div class="pet-foot left"></div>';
    html += '<div class="pet-foot right"></div>';
    if (outfit) html += '<div class="pet-scarf"></div>';
    html += "</div>";
    html += '<div class="pet-fx">';
    html += "<i></i><i></i><i></i>";
    html += "</div>";
    html += '<div class="pet-zzz"><span>Z</span><span>z</span><span>z</span></div>';
    if (stageKey === "egg") html += '<div class="pet-shell"></div>';
    if (stageKey === "adult") html += '<div class="pet-crown">👑</div>';
    html += "</div>";
    return html;
  }

  function petZodiacSheetHtml() {
    if (!state.petZodiacOpen) return "";
    let html = '<div class="pet-sheet pet-zodiac-sheet">';
    html += '<div class="pet-sheet-head"><b>选择你的聚仔生肖</b><button class="pet-sheet-close" data-action="pet-zodiac">' + window.ic('x') + '</button></div>';
    html += '<div class="pet-zodiac-tip">十二生肖任选其一，选定后可随时更换，已养成的经验与金币不会丢失。</div>';
    html += '<div class="pet-zodiac-grid">';
    ZODIACS.forEach(function (z) {
      const on = state.petZodiac === z.id;
      html += '<button class="pet-zodiac-card' + (on ? " on" : "") + '" data-action="pet-zodiac-pick" data-id="' + z.id + '" style="--zc:' + esc(z.color) + '">';
      html += '<span class="pet-zodiac-ico">' + z.icon + "</span>";
      html += '<b>' + esc(z.name) + "</b>";
      html += '<i>' + esc(z.trait) + "</i>";
      if (on) html += '<span class="pet-zodiac-check">' + window.ic('check') + '</span>';
      html += "</button>";
    });
    html += "</div></div>";
    return html;
  }

  function petShopHtml() {
    if (!state.petShopOpen) return "";
    let html = '<div class="pet-sheet">';
    html += '<div class="pet-sheet-head"><b>聚仔小卖部</b><button class="pet-sheet-close" data-action="pet-shop">' + window.ic('x') + '</button></div>';
    html += '<div class="pet-sheet-coins">' + window.ic('coins') + ' ' + state.petCoin + "</div>";
    html += '<div class="pet-shop-grid">';
    PET_ITEMS.forEach(function (it) {
      const own = (state.petInv && state.petInv[it.id]) || 0;
      html += '<div class="pet-shop-item">';
      html += '<div class="pet-shop-ico" style="background:' + it.color + '">' + esc(it.icon) + "</div>";
      html += '<div class="pet-shop-main"><b>' + esc(it.name) + "</b><span>" + esc(it.desc) + "</span></div>";
      html += '<div class="pet-shop-side">';
      if (own > 0) html += '<span class="pet-own">持有 ' + own + "</span>";
      html += '<button class="pet-buy" data-action="pet-buy" data-id="' + it.id + '">' + it.price + " " + window.ic('coins') + "</button>";
      html += "</div></div>";
    });
    html += "</div>";
    const bagIds = Object.keys(state.petInv || {}).filter(function (k) { return state.petInv[k] > 0; });
    html += '<div class="pet-sheet-title">我的背包</div>';
    if (!bagIds.length) {
      html += '<div class="pet-bag-empty">背包是空的，先去买点东西吧</div>';
    } else {
      html += '<div class="pet-bag">';
      bagIds.forEach(function (k) {
        const it = PET_ITEMS.filter(function (x) { return x.id === k; })[0];
        if (!it) return;
        html += '<button class="pet-bag-item" data-action="pet-use" data-id="' + it.id + '">';
        html += '<span class="pet-bag-ico" style="background:' + it.color + '">' + esc(it.icon) + "</span>";
        html += '<span class="pet-bag-name">' + esc(it.name) + " ×" + state.petInv[k] + "</span>";
        html += '<span class="pet-bag-use">使用</span>';
        html += "</button>";
      });
      html += "</div>";
    }
    html += "</div>";
    return html;
  }

  function petFlashAnim(kind, ms) {
    state.petAnim = kind;
    state.petActLock = true;
    S.render();
    setTimeout(function () {
      state.petActLock = false;
      state.petAnim = "idle";
      if (state.mobileTab === "avatar") S.render();
    }, ms || 1400);
  }

  function petGain(exp, coin) {
    const before = petStageOf(state.petExp).key;
    state.petExp += exp || 0;
    state.petCoin += coin || 0;
    const after = petStageOf(state.petExp);
    if (after.key !== before) {
      state.petStageUp = after.key;
      S.petLogAdd("聚仔成长到" + after.name);
      S.toast("聚仔成长啦！进入" + after.name + " 🎉");
      setTimeout(function () {
        state.petStageUp = "";
        if (state.mobileTab === "avatar") S.render();
      }, 2600);
    }
    S.petSave();
  }

  function petAct(kind) {
    if (state.petActLock) return;
    if (kind === "sleep") {
      state.petSleeping = !state.petSleeping;
      if (state.petSleeping) { state.petAnim = "idle"; S.petLogAdd("聚仔睡觉了，体力开始恢复"); S.toast("聚仔开始睡觉，体力会慢慢恢复"); }
      else { state.petEnergy = clamp100(state.petEnergy + 10); S.petLogAdd("聚仔被唤醒，精神满满"); S.toast("聚仔醒啦，精神满满"); }
      S.petSave(); S.render(); return;
    }
    if (kind === "feed") {
      if (state.petHunger >= 100) { S.toast("聚仔已经吃饱了，别再喂啦"); return; }
      state.petHunger = clamp100(state.petHunger + 18); state.petMoodVal = clamp100(state.petMoodVal + 4); state.petFeed += 1;
      petQuestMark("feed"); petBondAdd(2); petGain(6, 0); S.petLogAdd("喂聚仔吃饭 +18 饱食"); petFlashAnim("eat", 1500);
      S.toast("聚仔吃得很香 +18 饱食 · +6 经验"); return;
    }
    if (kind === "bath") {
      state.petClean = clamp100(state.petClean + 25); state.petMoodVal = clamp100(state.petMoodVal + 5); petGain(5, 0); petBondAdd(1);
      S.petLogAdd("给聚仔洗了个泡泡澡 +25 清洁"); petFlashAnim("bath", 1600); S.toast("洗得香喷喷的 +25 清洁"); return;
    }
    if (kind === "play") {
      if (state.petSick) { S.toast("聚仔生病了，想先休息一下"); return; }
      if (state.petEnergy < 12) { S.toast("聚仔太累了，先让它睡一会儿吧"); return; }
      state.petMoodVal = clamp100(state.petMoodVal + 14); state.petEnergy = clamp100(state.petEnergy - 10); state.petHunger = clamp100(state.petHunger - 6);
      petGain(10, 0); petQuestMark("play"); petBondAdd(2); S.petLogAdd("陪聚仔玩耍 +14 心情"); petFlashAnim("play", 1600);
      S.toast("一起玩耍真开心 +14 心情 · +10 经验"); return;
    }
    if (kind === "work") {
      if (state.petSick) { S.toast("聚仔生病了，先治病再打工吧"); return; }
      if (state.petEnergy < 15) { S.toast("体力不足，打工前先休息一下"); return; }
      const tier = petWorkTier();
      state.petEnergy = clamp100(state.petEnergy - 14); state.petHunger = clamp100(state.petHunger - 8);
      petGain(4 + tier.bonusExp, tier.coin); petQuestMark("work"); petBondAdd(1);
      S.petLogAdd("聚仔" + tier.name + "赚到 " + tier.coin + " 金币"); petFlashAnim("work", 1800);
      S.toast("聚仔" + tier.name + "赚到 " + tier.coin + " 金币"); return;
    }
    if (kind === "study") {
      if (state.petSick) { S.toast("聚仔生病了，没力气学习"); return; }
      if (state.petEnergy < 12) { S.toast("没有力气学习了，先睡一觉吧"); return; }
      state.petEnergy = clamp100(state.petEnergy - 10); state.petStudyCount = (state.petStudyCount || 0) + 1;
      petGain(18, 0); petBondAdd(1); const next = petWorkNextUnlock();
      S.petLogAdd("聚仔认真学习 +18 经验"); petFlashAnim("study", 1800);
      S.toast("认真学习中 +18 经验" + (next ? " · " + next : "")); return;
    }
    if (kind === "travel") {
      if (state.petSick) { S.toast("聚仔生病了，不宜出行"); return; }
      const cd = 5 * 60 * 1000; const now = Date.now();
      if (now - (state.petTravelTs || 0) < cd) { const left = Math.ceil((cd - (now - (state.petTravelTs || 0))) / 60000); S.toast("聚仔刚回来，" + left + " 分钟后再出行吧"); return; }
      if (state.petEnergy < 25) { S.toast("聚仔太累了，休息够了再出门"); return; }
      state.petTravelTs = now; state.petEnergy = clamp100(state.petEnergy - 22); state.petHunger = clamp100(state.petHunger - 10); state.petClean = clamp100(state.petClean - 6);
      const dest = PET_TRAVEL[Math.floor(Math.random() * PET_TRAVEL.length)]; const coin = 10 + Math.floor(Math.random() * 32); const exp = 5 + Math.floor(Math.random() * 12);
      petGain(exp, coin); petBondAdd(3); S.petLogAdd("聚仔去了" + dest.name + "，带回 " + coin + " 金币"); petFlashAnim("travel", 2000);
      S.toast(dest.icon + " 聚仔去了" + dest.name + " · +" + coin + " 金币 · +" + exp + " 经验"); return;
    }
  }

  function petBuy(id) {
    const it = PET_ITEMS.filter(function (x) { return x.id === id; })[0];
    if (!it) return;
    if (state.petCoin < it.price) {
      S.toast("金币不足，让聚仔去打工赚点吧");
      return;
    }
    state.petCoin -= it.price;
    if (it.id === "scarf") {
      state.petOutfit = "scarf";
      S.petLogAdd("为聚仔戴上星星围巾");
      S.toast("聚仔戴上了星星围巾");
    } else {
      state.petInv[it.id] = (state.petInv[it.id] || 0) + 1;
      S.petLogAdd("购买" + it.name + " ×1");
      S.toast("已购买 " + it.name + "，可在背包中使用");
    }
    S.petSave();
    S.render();
  }

  function petUseItem(id) {
    const it = PET_ITEMS.filter(function (x) { return x.id === id; })[0];
    if (!it || !state.petInv[id]) return;
    state.petInv[id] -= 1;
    if (id === "fish") {
      state.petHunger = clamp100(state.petHunger + 22);
      state.petMoodVal = clamp100(state.petMoodVal + 3);
      S.toast("聚仔吃掉了小鱼干 +22 饱食");
    } else if (id === "cake") {
      state.petMoodVal = clamp100(state.petMoodVal + 18);
      petGain(6, 0);
      S.toast("聚仔开心地吃完了蛋糕");
    } else if (id === "soap") {
      state.petClean = clamp100(state.petClean + 26);
      S.toast("用香香皂洗了个澡 +26 清洁");
    } else if (id === "ball") {
      state.petMoodVal = clamp100(state.petMoodVal + 12);
      state.petEnergy = clamp100(state.petEnergy - 6);
      petGain(8, 0);
      S.toast("玩弹力球玩得很起劲");
    } else if (id === "drink") {
      state.petEnergy = clamp100(state.petEnergy + 24);
      S.toast("喝完能量饮，体力回来了");
    } else if (id === "medicine") {
      state.petSick = false; state.petHealth = clamp100(state.petHealth + 55);
      S.toast("吃了感冒药，聚仔的病好多了 +55 健康");
    } else if (id === "vitamin") {
      state.petHealth = clamp100(state.petHealth + 30);
      S.toast("维生素让聚仔更健康了 +30 健康");
    } else if (id === "herb") {
      state.petSick = false; state.petHealth = clamp100(state.petHealth + 80); state.petMoodVal = clamp100(state.petMoodVal + 15);
      S.toast("喝了板蓝根，聚仔精神多了 +80 健康 · +15 心情");
    }
    S.petLogAdd("使用道具 " + it.name);
    S.petSave();
    petFlashAnim(id === "soap" ? "bath" : "eat", 1500);
    S.render();
  }

  function petTick() {
    if (state.mobileTab !== "avatar" || !state.user) return;
    petDecay();
    const val = state.petMoodVal;
    const hungry = state.petHunger < 30;
    const dirty = state.petClean < 30;
    if (state.petSay && Math.random() < 0.5) state.petSay = "";
    if (!state.petSay) state.petSay = petSayLine();
    if (hungry || dirty || state.petEnergy < 30) {
      S.render();
    }
  }
  function petPage() {
    petDecay();
    const stage = petStageOf(state.petExp);
    const lv = Math.floor(state.petExp / 100) + 1;
    const stagePct = stage.to === stage.from ? 100 : Math.round(((state.petExp - stage.from) / (stage.to - stage.from)) * 100);
    const mood = petMoodKey();
    const say = state.petSay || petSayLine();
    const sc = state.petScene || "room";
    const z = zodiacOf(state.petZodiac);

    let html = '<div class="mt-page pet-page">';
    html += '<div class="pet-top">';
    html += '<div class="pet-id"><b>' + esc(state.petName || "聚仔") + (z ? "·" + esc(z.name) : "") + '</b><span>' + esc(stage.name) + " · Lv." + lv + "</span></div>";
    html += '<div class="pet-top-side"><button class="pet-rename-entry" data-action="pet-rename">' + window.ic('pen') + ' 改名</button>';
    html += '<button class="pet-zodiac-entry" data-action="pet-zodiac">' + (z ? z.icon + " " + esc(z.name) : "🎲 选生肖") + "</button>";
    html += '<div class="pet-coins"><span>' + window.ic('coins') + '</span><b>' + state.petCoin + "</b></div></div>";
    html += "</div>";

    html += '<div class="pet-bond-row"><span>💞 亲密度</span><b>Lv.' + petBondLevel() + "</b></div>";
    html += '<div class="pet-bond-track"><div class="pet-bond-fill" style="width:' + Math.min(100, state.petBond % 100) + '%"></div></div>';

    html += '<div class="pet-scene-tabs">';
    PET_SCENES.forEach(function (s) {
      html += '<button class="pet-scene-tab' + (sc === s.id ? " on" : "") + '" data-action="pet-scene" data-id="' + s.id + '">';
      html += '<span>' + s.icon + "</span>" + esc(s.name) + "</button>";
    });
    html += "</div>";

    html += '<div class="pet-scene scene-' + esc(sc) + " mood-" + mood + '">';
    html += petSceneDeco();
    html += '<div class="pet-bubble">' + esc(say) + "</div>";
    html += '<div class="pet-touch-wrap" data-action="pet-touch">';
    html += petFigureHtml();
    html += "</div>";
    if (state.petSick) html += '<div class="pet-sick-badge">🤒 生病了·去买药</div>';
    html += '<div class="pet-mood-chip">' + esc(petMoodLabel(mood)) + "</div>";
    if (state.petStageUp) {
      const upName = petStageOf(state.petExp).name;
      html += '<div class="pet-stageup"><span>🎉 成长升级</span><b>' + esc(upName) + "</b></div>";
    }
    html += "</div>";

    html += '<div class="pet-stats">';
    html += petStatBar("饱食度", "🍖", state.petHunger, "linear-gradient(90deg,#fbbf24,#f59e0b)");
    html += petStatBar("清洁度", "🫧", state.petClean, "linear-gradient(90deg,#7dd3fc,#0ea5e9)");
    html += petStatBar("心情", "💖", state.petMoodVal, "linear-gradient(90deg,#f9a8d4,#ec4899)");
    html += petStatBar("体力", "⚡", state.petEnergy, "linear-gradient(90deg,#a78bfa,#7c5cf0)");
    html += petStatBar("健康", "❤️", state.petHealth, "linear-gradient(90deg,#fca5a5,#ef4444)");
    html += "</div>";

    html += '<div class="pet-dock">';
    PET_ACTS.forEach(function (a) {
      const active = a.id === "sleep" && state.petSleeping;
      html += '<button class="pet-act' + (active ? " active" : "") + '" data-action="pet-act" data-id="' + a.id + '">';
      html += '<span class="pet-act-ico">' + a.icon + "</span>";
      html += '<span class="pet-act-label">' + esc(active ? "唤醒" : a.label) + "</span>";
      html += '<span class="pet-act-tip">' + esc(a.tip) + "</span>";
      html += "</button>";
    });
    html += "</div>";

    const tier = petWorkTier();
    const nextUnlock = petWorkNextUnlock();
    const travelLeft = Math.max(0, Math.ceil((5 * 60 * 1000 - (Date.now() - (state.petTravelTs || 0))) / 60000));
    html += '<div class="pet-info-card">' +
      '<div class="pet-info-row"><span>💼 当前工种</span><b>' + esc(tier.name) + '</b></div>' +
      '<div class="pet-info-row"><span>📚 已学课程</span><b>' + (state.petStudyCount || 0) + ' 节</b></div>' +
      (nextUnlock ? '<div class="pet-info-row tip"><span>🎓 下一工种</span><b>' + esc(nextUnlock) + '</b></div>' : "") +
      '<div class="pet-info-row"><span>✈️ 出行冷却</span><b>' + (travelLeft > 0 ? travelLeft + ' 分钟' : '可出行') + '</b></div>' +
      '</div>';

    html += '<button class="pet-shop-entry" data-action="pet-shop"><span>' + window.ic('shopping-cart') + '</span>聚仔小卖部 · 背包与购买</button>';

    html += petQuestHtml();

    html += petAchHtml();

    html += '<div class="mt-card pet-grow">';
    html += '<div class="mt-card-title">成长进度</div>';
    html += '<div class="pet-grow-row"><span>' + esc(stage.name) + "</span><b>经验 " + state.petExp + "</b></div>";
    html += '<div class="pet-grow-track"><div class="pet-grow-fill" style="width:' + Math.min(100, stagePct) + '%"></div></div>';
    html += '<div class="pet-grow-stages">';
    [["蛋仔期", 50], ["幼年期", 200], ["少年期", 500], ["成年期", 0]].forEach(function (s) {
      const on = state.petExp >= s[1] || (s[1] === 0 && state.petExp >= 500);
      html += '<div class="pet-stage-chip' + (on ? " on" : "") + '">' + esc(s[0]) + "</div>";
    });
    html += "</div></div>";

    html += petLogHtml();

    html += petShopHtml();
    html += petZodiacSheetHtml();
    html += petRenameHtml();
    html += "</div>";
    return html;
  }

  function petMoodLabel(mood) {
    const map = { happy: "心情愉快", hungry: "肚子饿了", tired: "有点疲惫", sad: "需要陪伴", sleep: "正在睡觉", sick: "身体不适" };
    return map[mood] || "心情愉快";
  }

  function petBondLevel() {
    return Math.floor(state.petBond / 100) + 1;
  }

  function petBondAdd(n) {
    state.petBond = Math.min(2000, state.petBond + (n || 1));
    S.petSave();
  }

  function petQuestOf() {
    const today = new Date().toISOString().slice(0, 10);
    if (!state.petQuest || state.petQuest.date !== today) {
      state.petQuest = { date: today, feed: 0, play: 0, work: 0, claim: false };
    }
    return state.petQuest;
  }

  function petQuestMark(kind) {
    const q = petQuestOf();
    if (kind in q) q[kind] = Math.min(9, q[kind] + 1);
  }

  function petQuestDone() {
    const q = petQuestOf();
    return PET_QUESTS.every(function (t) { return q[t.id] >= t.need; });
  }

  function petClaimQuest() {
    const q = petQuestOf();
    if (q.claim) {
      S.toast("今天的任务奖励已经领过啦");
      return;
    }
    if (!petQuestDone()) {
      S.toast("任务还没全部完成哦");
      return;
    }
    q.claim = true;
    let total = 0;
    PET_QUESTS.forEach(function (t) { total += t.coin; });
    petGain(30, total);
    petBondAdd(10);
    S.toast("每日任务完成！+" + total + " 金币 · +30 经验");
    S.render();
  }

  function petSwitchScene(id) {
    const hit = PET_SCENES.filter(function (s) { return s.id === id; })[0];
    if (!hit) return;
    if (state.petScene === id) return;
    state.petScene = id;
    state.petSay = "";
    S.toast("带聚仔来到" + hit.name);
    S.render();
  }

  function petTouch() {
    const now = Date.now();
    if (now - (state.petTouchTs || 0) < 2500) {
      S.toast("聚仔正在享受摸摸～");
      return;
    }
    state.petTouchTs = now;
    petBondAdd(1);
    state.petMoodVal = clamp100(state.petMoodVal + 2);
    state.petSay = pickSay(state.petMoodVal > 70 ? "happy" : "idle");
    petFlashAnim("touch", 1200);
    S.render();
  }

  function petZodiacToggle() {
    state.petZodiacOpen = !state.petZodiacOpen;
    S.render();
  }

  function petZodiacPick(id) {
    const z = zodiacOf(id);
    if (!z) return;
    const first = !state.petZodiac;
    state.petZodiac = id;
    state.petZodiacOpen = false;
    state.petSay = z.say;
    if (first) {
      petBondAdd(10);
      petGain(10, 20);
      S.petLogAdd("选择生肖「" + z.name + "」");
      S.toast("已选择生肖「" + z.name + "」· 聚仔来到你身边 +20 金币");
    } else {
      S.petLogAdd("聚仔更换生肖为「" + z.name + "」");
      S.toast("聚仔变成了生肖「" + z.name + "」");
    }
    S.petSave();
    S.render();
  }

  function petAchList() {
    return PET_ACHIEVEMENTS.map(function (a) {
      let ok = false;
      try { ok = !!a.check(); } catch (e) { ok = false; }
      return { id: a.id, label: a.label, desc: a.desc, icon: a.icon, done: ok };
    });
  }

  function petRenameToggle() {
    state.petRenameOpen = !state.petRenameOpen;
    state.petRenameText = state.petName || "聚仔";
    S.render();
  }

  function petRenameSubmit() {
    const name = String(state.petRenameText || "").trim().slice(0, 8);
    if (!name) {
      S.toast("名字不能为空哦");
      return;
    }
    state.petName = name;
    state.petRenameOpen = false;
    S.petLogAdd("聚仔改名为「" + name + "」");
    S.petSave();
    S.toast("聚仔改名为「" + name + "」");
    S.render();
  }

  function petRenameInput(val) {
    state.petRenameText = String(val || "").slice(0, 8);
  }

  function petAchHtml() {
    const list = petAchList();
    const doneN = list.filter(function (a) { return a.done; }).length;
    let html = '<div class="mt-card pet-ach">';
    html += '<div class="mt-card-title">成长成就 <b class="pet-ach-count">' + doneN + "/" + list.length + "</b></div>";
    html += '<div class="pet-ach-grid">';
    list.forEach(function (a) {
      html += '<div class="pet-ach-item' + (a.done ? " done" : "") + '">';
      html += '<span class="pet-ach-ico">' + a.icon + "</span>";
      html += '<b>' + esc(a.label) + "</b>";
      html += '<i>' + esc(a.desc) + "</i>";
      if (a.done) html += '<span class="pet-ach-badge">' + window.ic('check') + '</span>';
      html += "</div>";
    });
    html += "</div></div>";
    return html;
  }

  function petLogHtml() {
    const logs = Array.isArray(state.petLog) ? state.petLog : [];
    let html = '<div class="mt-card pet-log">';
    html += '<div class="mt-card-title">成长日志</div>';
    if (!logs.length) {
      html += '<div class="pet-log-empty">还没有记录，去陪聚仔做点什么吧</div>';
    } else {
      html += '<div class="pet-log-list">';
      logs.slice(0, 10).forEach(function (l) {
        html += '<div class="pet-log-row"><span class="pet-log-dot"></span>';
        html += '<span class="pet-log-text">' + esc(l.text) + "</span>";
        html += '<span class="pet-log-time">' + esc(relTime(l.ts)) + "</span></div>";
      });
      html += "</div>";
    }
    html += "</div>";
    return html;
  }

  function petRenameHtml() {
    if (!state.petRenameOpen) return "";
    let html = '<div class="pet-sheet pet-rename-sheet">';
    html += '<div class="pet-sheet-head"><b>给聚仔改名</b><button class="pet-sheet-close" data-action="pet-rename">' + window.ic('x') + '</button></div>';
    html += '<div class="pet-rename-tip">最多 8 个字，随时可以再改</div>';
    html += '<input class="pet-rename-input" id="petRenameInput" maxlength="8" value="' + esc(state.petRenameText || state.petName || "聚仔") + '" placeholder="给聚仔起个名字">';
    html += '<button class="pet-rename-ok" data-action="pet-rename-save">确定改名</button>';
    html += "</div>";
    return html;
  }

  function petSceneDeco() {
    const sc = state.petScene || "room";
    let html = "";
    if (sc === "garden") {
      html += '<div class="pet-sun"></div>';
      html += '<div class="pet-tree"></div>';
      html += '<div class="pet-grass"></div>';
    } else if (sc === "park") {
      html += '<div class="pet-balloon"></div>';
      html += '<div class="pet-bench"></div>';
      html += '<div class="pet-cloud"></div>';
    } else if (sc === "night") {
      html += '<div class="pet-moon"></div>';
      html += '<div class="pet-stars"><i></i><i></i><i></i><i></i></div>';
      html += '<div class="pet-rug"></div>';
    } else {
      html += '<div class="pet-window"></div>';
      html += '<div class="pet-lamp"></div>';
      html += '<div class="pet-plant"></div>';
      html += '<div class="pet-rug"></div>';
    }
    return html;
  }

  function petQuestHtml() {
    const q = petQuestOf();
    const done = petQuestDone();
    let html = '<div class="mt-card pet-quest">';
    html += '<div class="mt-card-title">每日任务</div>';
    PET_QUESTS.forEach(function (t) {
      const cur = Math.min(t.need, q[t.id] || 0);
      const pct = Math.round((cur / t.need) * 100);
      html += '<div class="pet-quest-row">';
      html += '<span class="pet-quest-ico">' + t.icon + "</span>";
      html += '<div class="pet-quest-main"><div class="pet-quest-top"><b>' + esc(t.label) + "</b><span>" + cur + "/" + t.need + "</span></div>";
      html += '<div class="pet-quest-track"><div class="pet-quest-fill" style="width:' + pct + '%"></div></div></div>';
      html += '<span class="pet-quest-coin">+' + t.coin + "</span>";
      html += "</div>";
    });
    html += '<button class="pet-quest-claim' + (done && !q.claim ? " ready" : "") + '" data-action="pet-quest">';
    html += q.claim ? "今日奖励已领取" : done ? "领取任务奖励" : "完成任务后领取";
    html += "</button>";
    html += "</div>";
    return html;
  }

  function petCard() {
    petDecay();
    const stage = petStageOf(state.petExp);
    const lv = Math.floor(state.petExp / 100) + 1;
    const expPct = state.petExp % 100;
    const z = zodiacOf(state.petZodiac);
    let html = '<div class="mt-pet-card">';
    html += '<div class="mt-pet-stage mood-' + esc(petMoodKey()) + '">';
    html += '<div class="mt-pet">' + (z ? z.icon : "🐧") + "</div>";
    html += '<div class="mt-pet-shadow"></div>';
    html += "</div>";
    html += '<div class="mt-pet-name">' + esc(state.petName || "聚仔") + (z ? "·" + esc(z.name) : "") + " Lv." + lv + "</div>";
    html += '<div class="mt-pet-mood">' + esc(stage.name) + " · " + esc(petMoodLabel(petMoodKey())) + "</div>";
    html += '<div class="mt-exp"><div class="mt-exp-fill" style="width:' + expPct + '%"></div></div>';
    html += '<div class="mt-exp-text">经验 ' + state.petExp + " / " + (lv * 100) + "</div>";
    if (!z) {
      html += '<button class="mt-pet-zodiac" data-action="pet-zodiac">🎲 为聚仔选择生肖</button>';
    }
    html += '<div class="mt-pet-actions">';
    html += '<button class="mt-pet-btn" data-action="pet-act" data-id="feed"><span>🍰</span>喂食</button>';
    html += '<button class="mt-pet-btn" data-action="pet-act" data-id="play"><span>🎈</span>陪玩</button>';
    html += '<button class="mt-pet-btn" data-action="pet-act" data-id="sleep"><span>💤</span>' + (state.petSleeping ? "唤醒" : "休息") + "</button>";
    html += "</div></div>";
    return html;
  }
  function mePage() {
    const u = state.user || {};
    const name = u.nickname || u.username || "深聚用户";
    const sigs = u.signatures && u.signatures.length ? u.signatures : [u.signature || "这个人很懒，什么都没留下"];

    let html = '<div class="mt-page">';
    html += '<div class="mt-me-head">';
    html += '<div class="mt-me-avatar" style="background:' + esc(u.color || "#8b5cf6") + '">' + avatarInner(u) + "</div>";
    html += '<div class="mt-me-info"><b>' + esc(name) + "</b><span>@" + esc(u.username || "user") + "</span></div>";
    html += "</div>";
    html += '<div class="mt-me-stats">';
    html += '<div class="mt-me-stat"><b>' + (state.guilds ? state.guilds.length : 0) + "</b><span>社区</span></div>";
    html += '<div class="mt-me-stat"><b>' + (state.convs ? state.convs.length : 0) + "</b><span>会话</span></div>";
    html += '<div class="mt-me-stat"><b>' + (state.adminOf ? state.adminOf.length : 0) + "</b><span>管理</span></div>";
    html += '<div class="mt-me-stat"><b>' + ((state.user && state.user.points) || 0) + "</b><span>积分</span></div>";
    html += "</div>";
    html += '<button class="mt-wallet-entry" data-action="open-wallet"><span class="mt-w-ico">' + window.ic('coins') + '</span><span class="mt-w-text"><b>积分钱包</b><em>收银台 · 转账 · 支付密码</em></span><span class="mt-w-arrow">' + window.ic('chevron-right') + '</span></button>';
    html += '<button class="mt-wallet-entry" data-action="dev-open"><span class="mt-w-ico">' + window.ic('wrench') + '</span><span class="mt-w-text"><b>开发者平台</b><em>创建并发布深聚小程序</em></span><span class="mt-w-arrow">' + window.ic('chevron-right') + '</span></button>';
    html += petCard();
    html += '<div class="mt-card"><div class="mt-card-title">个性签名</div>';
    sigs.slice(0, 4).forEach(function (s) {
      html += '<div class="mt-sig">' + esc(s) + "</div>";
    });
    html += "</div>";
    html += '<div class="mt-card"><div class="mt-card-title">账号信息</div>';
    html += '<div class="mt-line"><span>用户名</span><b>' + esc(u.username || "-") + "</b></div>";
    html += '<div class="mt-line"><span>昵称</span><b>' + esc(u.nickname || "-") + "</b></div>";
    html += '<div class="mt-line"><span>性别</span><b>' + esc(u.gender === "female" ? "女" : "男") + "</b></div>";
    html += '<div class="mt-line"><span>地区</span><b>' + esc(u.region || "未设置") + "</b></div>";
    html += '<div class="mt-line"><span>家乡</span><b>' + esc(u.hometown || "未设置") + "</b></div>";
    html += "</div>";
    html += '<button class="mt-logout" data-action="logout">退出登录</button>';
    html += "</div>";
    return html;
  }

  function tabPageHtml(tab) {
    if (tab === "music") return musicPage();
    if (tab === "game") return gamePage();
    if (tab === "avatar") return petPage();
    if (tab === "me") return mePage();
    return "";
  }

  function paintMusic() {
    const cur = MUSIC[state.musicIndex] || MUSIC[0];
    const pct = cur.dur ? Math.min(100, (state.musicProgress / cur.dur) * 100) : 0;
    const fill = root.querySelector(".mt-bar-fill");
    if (fill) fill.style.width = pct.toFixed(1) + "%";
    const now = root.querySelector(".mt-now");
    if (now) now.textContent = mmss(state.musicProgress);
    const play = root.querySelector(".mt-play");
    if (play) play.innerHTML = state.musicPlaying ? window.ic('pause') : window.ic('play');
    const waves = root.querySelectorAll(".mt-wave i");
    for (let i = 0; i < waves.length; i++) {
      const h = state.musicPlaying ? 5 + Math.round(Math.abs(Math.sin((i + state.musicProgress) * 0.9)) * 20) : 5;
      waves[i].style.height = h + "px";
    }
  }

  function startMusicTimer() {
    if (musicTimer) return;
    musicTimer = setInterval(function () {
      if (!state.musicPlaying) return;
      const cur = MUSIC[state.musicIndex] || MUSIC[0];
      state.musicProgress += 1;
      if (state.musicProgress >= cur.dur) {
        state.musicIndex = (state.musicIndex + 1) % MUSIC.length;
        state.musicProgress = 0;
        if (state.mobileTab === "music") {
          S.render();
          return;
        }
      }
      if (state.mobileTab === "music") paintMusic();
    }, 1000);
  }

  function musicToggle() {
    state.musicPlaying = !state.musicPlaying;
    startMusicTimer();
    paintMusic();
  }

  function musicNext(step) {
    state.musicIndex = (state.musicIndex + step + MUSIC.length) % MUSIC.length;
    state.musicProgress = 0;
    S.render();
  }

function tabbarHtml() {
    const cur = state.mobileTab || "social";
    const items = [
      { id: "social", icon: window.ic('message-circle'), label: "社交" },
      { id: "music", icon: window.ic('music'), label: "音乐" },
      { id: "mini", icon: window.ic('grid'), label: "小程序" },
      { id: "game", icon: window.ic('gamepad'), label: "游戏" },
      { id: "avatar", icon: "🐧", label: "聚仔" },
      { id: "me", icon: window.ic('user'), label: "我的" }
    ];
    let html = '<nav class="tabbar">';
    items.forEach(function (it) {
      html += '<button class="tab-item' + (it.id === cur ? " active" : "") + '" data-action="tab-switch" data-id="' + it.id + '">';
      html += '<span class="tab-icon">' + it.icon + '</span><span class="tab-label">' + it.label + "</span></button>";
    });
    html += "</nav>";
    return html;
  }

  function messagesTabHtml() {
    const q = state.socialQuery.trim().toLowerCase();
    const list = state.convs.filter(function (c) {
      if (convSettingOf(c.id).hidden) return false;
      if (!q) return true;
      return c.name.toLowerCase().indexOf(q) >= 0 || String(c.preview || "").toLowerCase().indexOf(q) >= 0;
    });
    list.sort(function (a, b) {
      const ap = convSettingOf(a.id).pinned ? 1 : 0;
      const bp = convSettingOf(b.id).pinned ? 1 : 0;
      if (ap !== bp) return bp - ap;
      return b.ts - a.ts;
    });
    let html = '<div class="social-section">';
    html += '<div class="section-title"><span class="section-ico" style="background:#5b8def">' + window.ic('message-circle') + '</span><b>消息</b></div>';
    if (!list.length) {
      html += '<div class="social-empty">' + (q ? "没有找到与「" + esc(state.socialQuery) + "」相关的消息" : "还没有会话，去社区里聊两句吧") + "</div>";
    } else {
      list.forEach(function (c) {
        const cs2 = convSettingOf(c.id);
        const pinned = !!cs2.pinned, muted = !!cs2.muted, cared = isSpecialCare(c.peerId);
        html += '<button class="conv-row' + (pinned ? ' pinned' : '') + '" data-action="open-conv" data-id="' + c.id + '">';
        html += '<div class="conv-avatar" style="background:' + c.color + '">' + (c.avatar ? '<img class="avatar-img" src="' + esc(c.avatar) + '" alt="">' : esc(c.emoji)) + "</div>";
        html += '<div class="conv-main"><b>' + (pinned ? '<i class="pin-ico">📌</i>' : '') + (cared ? '<i class="care-ico">⭐</i>' : '') + esc(c.name) + "</b><span>" + esc(c.preview) + "</span></div>";
        html += '<div class="conv-side"><span class="conv-time">' + esc(relTime(c.ts)) + "</span>";
        if (c.unread > 0) html += '<span class="conv-badge' + (muted ? ' muted' : '') + '">' + (c.unread > 99 ? "99+" : c.unread) + "</span>";
        html += "</div></button>";
      });
    }
    html += "</div>";
    return html;
  }

  function communityTabHtml() {
    const q = state.socialQuery.trim().toLowerCase();
    const mine = state.guilds.filter(function (g) {
      if (!q) return true;
      return g.name.toLowerCase().indexOf(q) >= 0 || String(g.sub || "").toLowerCase().indexOf(q) >= 0;
    });
    const rec = state.discover.filter(function (r) {
      if (!q) return true;
      return r.name.toLowerCase().indexOf(q) >= 0;
    });

    let html = '<div class="social-section">';
    html += '<div class="section-title"><span class="section-ico" style="background:#3b82f6">' + window.ic('user') + '</span><b>我的社区</b></div>';
    if (!mine.length) {
      html += '<div class="social-empty">' + (q ? "没有找到与「" + esc(state.socialQuery) + "」相关的社区" : "还没有加入任何社区，先从下面挑一个吧") + "</div>";
    } else {
      mine.forEach(function (g) {
        const unread = guildUnread(g);
        html += '<button class="comm-row" data-action="open-guild" data-id="' + g.id + '">';
        html += '<div class="comm-avatar" style="background:' + g.color + '">' + esc(g.icon) + "</div>";
        html += '<div class="comm-main"><b>' + esc(g.name) + "</b><span>" + esc(g.sub || "") + "</span></div>";
        html += '<div class="comm-side">';
        if (unread > 0) html += '<span class="comm-badge">' + (unread > 99 ? "99+" : unread) + "</span>";
        html += '<span class="chev">' + window.ic('chevron-right') + '</span></div>';
        html += "</button>";
      });
    }
    html += "</div>";

    html += adminEntryHtml();
    html += sysAdminEntryHtml();

    html += '<div class="social-section">';
    html += '<div class="rec-title">可能感兴趣的社区</div>';
    if (!rec.length) {
      html += '<div class="social-empty">暂无推荐社区，你已加入了全部社区</div>';
    } else {
      html += '<div class="rec-grid">';
      rec.forEach(function (r) {
        html += '<div class="rec-card">';
        html += '<div class="rec-top">';
        html += '<div class="rec-avatar" style="background:' + r.color + '">' + esc(r.icon) + "</div>";
        html += '<div class="rec-main"><b>' + esc(r.name) + "</b><span>成员 " + esc(r.memberCount) + "</span></div>";
        html += "</div>";
        html += '<button class="rec-join" data-action="join-community" data-id="' + r.id + '">加入</button>';
        html += "</div>";
      });
      html += "</div>";
    }
    html += "</div>";
    return html;
  }

  function channelMobileHtml() {
    const g = currentGuild();
    const dm = state.dmId ? convOf(state.dmId) : null;
    const ch = dm ? null : nowChannel();
    let html = '<div class="shell-wrap"><div class="phone-shell"><div class="app mobile">';
    html += mobileHeadHtml(g, ch, dm);
    html += '<div class="main"><div class="msg-scroll"' + (state.dmId ? convBgStyle(state.dmId) : '') + '><div class="msg-scroll-inner">';
    if (dm) html += messagesHtml(g, null, true);
    else if (ch && ch.type === "post") {
      html += postViewHtml(g, ch);
    } else if (ch) {
      if (ch.type === "voice") html += voiceStageHtml(g, ch);
      html += messagesHtml(g, ch, false);
    } else {
      html += emptyStateHtml("还没有社区", "先新建一个社区开始聊天");
    }
    html += "</div></div>";
    if (dm || (ch && ch.type === "text")) html += composerHtml(g, ch, dm);
    html += "</div>";
    html += drawerHtml(g);
    html += sheetHtml(g);
    html += mobileSearchHtml(g);
    html += toastHtml();
    html += profileHtml(g);
    html += chatSettingsHtml();
    html += friendSettingsHtml();
    html += convQuickMenuHtml();
    html += createGuildHtml();
    html += createChannelHtml();
    html += "</div></div></div>";
    return html;
  }

  function mobileHeadHtml(g, ch, dm) {
    let html = '<div class="m-head">';
    html += '<button class="m-btn" data-action="back-social">' + window.ic('arrow-left') + '</button>';
    if (dm) {
      html += '<div class="m-title"><b>' + esc(dm.name) + "</b><span>单聊</span></div>";
      html += '<button class="m-btn" data-action="profile-dm">' + window.ic('user') + '</button>';
      html += '<button class="m-btn" data-action="open-chat-settings" title="聊天设置">' + window.ic('menu') + '</button>';
    } else if (ch) {
      html += '<div class="m-title" data-action="open-sheet"><b>' + esc(ch.name) + "</b><span>" + esc(g ? g.name : "") + "</span></div>";
      if (ch.type === "post") html += '<button class="m-btn" data-action="post-compose">' + window.ic('pen') + '</button>';
      else html += '<button class="m-btn" data-action="open-search">' + window.ic('search') + '</button>';
      html += '<button class="m-btn" data-action="open-drawer">' + window.ic('menu') + '</button>';
    } else {
      html += '<div class="m-title"><b>暂无社区</b><span>' + esc(g ? g.name : "") + "</span></div>";
    }
    html += "</div>";
    return html;
  }

  function drawerHtml(g) {
    if (!state.drawerOpen) return "";
    let html = '<div class="drawer-mask" data-action="close-drawer"></div>';
    html += '<div class="drawer-panel" data-stop="1">';
    html += guildHeadHtml(g);
    html += '<div class="channel-scroll">' + channelsHtml(g) + "</div>";
    html += meBarHtml();
    html += "</div>";
    return html;
  }

  function sheetHtml(g) {
    if (!state.sheetOpen) return "";
    let html = '<div class="sheet-mask" data-action="close-sheet"></div>';
    html += '<div class="sheet" data-stop="1"><div class="sheet-handle"></div>';
    html += '<div class="sheet-title">切换社区</div>';
    state.guilds.forEach(function (x) {
      const unread = guildUnread(x);
      html += '<button class="sheet-item' + (x.id === (g ? g.id : "") && !state.dmId ? " active" : "") + '" data-action="switch-guild" data-id="' + x.id + '">';
      html += '<i style="background:' + x.color + '">' + esc(x.icon) + "</i><b>" + esc(x.name) + "</b>";
      html += '<span class="sheet-meta">' + x.memberCount + " 人" + (unread ? " · " + unread + " 未读" : "") + "</span></button>";
    });
    if (!state.guilds.length) html += '<div class="social-empty">还没有加入社区</div>';
    html += '<div class="sheet-sep"></div>';
    html += '<button class="sheet-item" data-action="create-channel"><i style="background:#e4e9f0">＋</i><b>新建社区</b></button>';
    html += '<button class="sheet-item" data-action="create-guild"><i style="background:#e4e9f0">＋</i><b>创建新社区</b></button>';
    html += '<button class="sheet-item" data-action="back-social"><i style="background:#e4e9f0">' + window.ic('home') + '</i><b>返回社交页</b></button>';
    html += "</div>";
    return html;
  }

  function mobileSearchHtml(g) {
    if (!state.mobileSearchOpen) return "";
    let html = '<div class="m-search-panel" data-stop="1">';
    html += '<div class="m-search-bar"><input id="searchInput" placeholder="搜索本社区消息" value="' + esc(state.searchQuery) + '" autocomplete="off">';
    html += '<button class="act-btn" data-action="close-search">' + window.ic('x') + '</button></div>';
    html += '<div class="m-search-body">';
    html += searchResultsHtml(g, true) || '<div class="search-empty">输入关键词搜索本社区消息</div>';
    html += "</div></div>";
    return html;
  }

  function bindMiniGesture() {
    let startY = 0;
    let startX = 0;
    let tracking = false;

    root.addEventListener(
      "touchstart",
      function (e) {
        if (MODE !== "mobile") return;
        if (!state.user || state.screen !== "social") return;
        if (MiniUI.isOpen()) return;
        if (e.touches.length !== 1) return;
        const t = e.touches[0];
        startY = t.clientY;
        startX = t.clientX;
        tracking = true;
      },
      { passive: true }
    );

    root.addEventListener(
      "touchmove",
      function (e) {
        if (!tracking) return;
        const t = e.touches[0];
        if (Math.abs(t.clientX - startX) > 60) {
          tracking = false;
          return;
        }
        if (startY - t.clientY > 90) {
          tracking = false;
          MiniUI.openCenter();
        }
      },
      { passive: true }
    );

    root.addEventListener(
      "touchend",
      function () {
        tracking = false;
      },
      { passive: true }
    );

    root.addEventListener("wheel", function (e) {
      if (MODE !== "mobile") return;
      if (!state.user || state.screen !== "social") return;
      if (MiniUI.isOpen()) return;
      const body = document.querySelector(".social-body");
      if (!body) return;
      if (e.deltaY < -80 && body.scrollTop <= 0) MiniUI.openCenter();
    }, { passive: true });
  }

  function adminEntryHtml() {
    if (!state.adminOf || !state.adminOf.length) return "";
    let html = '<div class="social-section">';
    html += '<div class="rec-title">社区管理后台</div>';
    state.adminOf.forEach(function (a) {
      const g = guildOf(a.id);
      html += '<button class="conv-row" data-action="open-admin" data-id="' + a.id + '">';
      html += '<div class="conv-avatar" style="background:' + (g ? g.color : "#3b82f6") + '">' + esc(g ? g.icon : "管") + "</div>";
      html += '<div class="conv-main"><b>' + esc(g ? g.name : "社区") + '</b><span>管理成员 · 分组 · 内容审核</span></div>';
      html += '<div class="conv-side"><span class="adm-tag ' + a.role + '">' + adminRoleLabel(a.role) + '</span><span class="chev">' + window.ic('chevron-right') + '</span></div>';
      html += "</button>";
    });
    html += "</div>";
    return html;
  }

  function sysAdminEntryHtml() {
    if (!state.user || state.user.isRoot !== true) return "";
    let html = '<div class="social-section">';
    html += '<div class="rec-title">系统管理</div>';
    html += '<button class="conv-row" data-action="open-sys">';
    html += '<div class="conv-avatar" style="background:#8b5cf6">' + window.ic('settings') + '</div>';
    html += '<div class="conv-main"><b>系统管理后台</b><span>全局用户 · 社区 · 系统日志</span></div>';
    html += '<div class="conv-side"><span class="adm-tag owner">最高管理员</span><span class="chev">' + window.ic('chevron-right') + '</span></div>';
    html += "</button>";
    html += "</div>";
    return html;
  }

  S.mobile = {
    musicPage: musicPage,
    gamePage: gamePage,
    mePage: mePage,
    petCard: petCard,
    petPage: petPage,
    petAct: petAct,
    petBuy: petBuy,
    petUseItem: petUseItem,
    petTick: petTick,
    tabPageHtml: tabPageHtml,
    initBoard: initBoard,
    moveGame: moveGame,
    musicToggle: musicToggle,
    musicNext: musicNext,
    musicPick: function (i) { state.musicIndex = i; state.musicProgress = 0; S.render(); },
    startMusicTimer: startMusicTimer,
    paintMusic: paintMusic,
    socialHtml: socialHtml,
    tabbarHtml: tabbarHtml,
    messagesTabHtml: messagesTabHtml,
    communityTabHtml: communityTabHtml,
    channelMobileHtml: channelMobileHtml,
    mobileHeadHtml: mobileHeadHtml,
    drawerHtml: drawerHtml,
    sheetHtml: sheetHtml,
    mobileSearchHtml: mobileSearchHtml,
    bindMiniGesture: bindMiniGesture,
    adminEntryHtml: adminEntryHtml,
    petSwitchScene: petSwitchScene,
    petTouch: petTouch,
    petClaimQuest: petClaimQuest,
    petZodiacToggle: petZodiacToggle,
    petZodiacPick: petZodiacPick,
    petRenameToggle: petRenameToggle,
    petRenameSubmit: petRenameSubmit,
    petRenameInput: petRenameInput,
    petAchList: petAchList
  };
})();