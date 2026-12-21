(function () {
  "use strict";
  const S = window.SJ;
  if (!S) return;
  const { state, toast, esc, root } = S;

  /* ===================== 状态 ===================== */
  function defaults() {
    return {
      page: "recommend",
      query: "",
      searchType: "song",
      results: [],
      searchLoading: false,
      searchError: "",
      queue: [],
      queueIndex: -1,
      current: null,
      pending: null,
      playing: false,
      progress: 0,
      duration: 0,
      buffered: 0,
      volume: 0.8,
      muted: false,
      mode: "order",
      quality: "320k",
      speed: 1,
      library: [],
      history: [],
      recommend: [],
      activePlaylist: null,
      playlists: [],
      liked: [],
      recent: [],
      lyrics: [],
      lyricIndex: -1,
      lyricsOpen: false,
      fullscreen: false,
      lyricOffset: 0,
      menuOpen: false,
      loading: { library: false, recommend: false, history: false, works: false },
      works: [],
      shareTarget: null,
      workSave: null,
      shareOpen: false,
      shareFriends: [],
      shareSending: false,
      mvAvailable: false, mvUrl: "", mvLoading: false, mvPlaying: false, mvError: "", mvCtrlVisible: true,
      settings: { theme: "light", lyricFont: 26 },
      karaoke: { active: false, vocalOn: false, score: 0, lineScore: 0, total: 0, count: 0, lineTotal: 0, lineCount: 0, finalScore: 0, micReady: false, shareOpen: false, friends: [], sending: false }
    };
  }
  function M() {
    if (!state.music) state.music = defaults();
    const m = state.music;
    ["queue", "library", "history", "recommend", "results", "playlists", "liked", "recent", "lyrics", "works"].forEach(function (k) {
      if (!Array.isArray(m[k])) m[k] = [];
    });
    if (!m.loading || typeof m.loading !== "object") m.loading = { library: false, recommend: false, history: false, works: false };
    if (!("authorized" in m)) m.authorized = false;
    if (!m.settings) m.settings = defaults().settings;
    if (!m.karaoke) m.karaoke = { active: false, vocalOn: false, score: 0, lineScore: 0, total: 0, count: 0, lineTotal: 0, lineCount: 0, finalScore: 0, micReady: false, shareOpen: false, friends: [], sending: false };
    if (typeof m.mvAvailable !== "boolean") { m.mvAvailable = false; m.mvUrl = ""; m.mvLoading = false; m.mvPlaying = false; m.mvError = ""; }
    return m;
  }

  /* ===================== 样式注入（KAM 视觉） ===================== */
  function injectKamStyles() {
    if (document.getElementById("kam-styles")) return;
    const css = `
.kam-app{position:fixed;inset:0;display:flex;flex-direction:column;background:#F5F6F8;color:#13213B;font-family:"Microsoft YaHei","PingFang SC",-apple-system,Segoe UI,Roboto,sans-serif;overflow:hidden;}
.kam-app *{box-sizing:border-box;}
.kam-app .mi{font-family:'Material Symbols Outlined';font-weight:normal;font-style:normal;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:'liga';-webkit-font-smoothing:antialiased;font-size:22px;vertical-align:middle;user-select:none;}
.kam-body{flex:1;display:flex;min-height:0;}
.kam-side{width:216px;flex:0 0 216px;background:#FFFFFF;border-right:1px solid #EEF1F6;display:flex;flex-direction:column;padding:18px 12px 12px;}
.kam-logo{display:flex;align-items:center;gap:8px;padding:6px 10px 18px;font-size:22px;font-weight:800;color:#0462EE;letter-spacing:1px;}
.kam-logo .mi{font-size:26px;}
.kam-nav{display:flex;flex-direction:column;gap:2px;}
.kam-nav-item{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:10px;cursor:pointer;color:#5A6478;font-size:14px;transition:background .15s,color .15s;}
.kam-nav-item:hover{background:#F0F4FB;color:#0462EE;}
.kam-nav-item.active{background:#E8F0FE;color:#0462EE;font-weight:600;}
.kam-nav-item .mi{font-size:21px;}
.kam-nav-sep{height:1px;background:#EEF1F6;margin:10px 6px;}
.kam-nav-title{font-size:12px;color:#9AA5BE;padding:6px 12px 4px;}
.kam-main{flex:1;display:flex;flex-direction:column;min-width:0;}
.kam-topbar{height:60px;flex:0 0 60px;display:flex;align-items:center;gap:14px;padding:0 24px;background:#F5F6F8;}
.kam-search{position:relative;width:300px;}
.kam-search .mi{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:20px;color:#9AA5BE;}
.kam-search input{width:100%;height:38px;border:1px solid #E3E8F0;border-radius:19px;background:#fff;padding:0 16px 0 40px;font-size:13px;color:#13213B;outline:none;transition:border .15s,box-shadow .15s;}
.kam-search input:focus{border-color:#0462EE;box-shadow:0 0 0 3px rgba(4,98,238,.12);}
.kam-top-right{margin-left:auto;display:flex;align-items:center;gap:10px;}
.kam-iconbtn{width:36px;height:36px;border-radius:50%;border:none;background:transparent;color:#5A6478;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:background .15s,color .15s;}
.kam-iconbtn:hover{background:#E8EEF7;color:#0462EE;}
.kam-avatar{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#0462EE,#3B82F6);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;cursor:pointer;}
.kam-content{flex:1;overflow-y:auto;padding:8px 28px 110px;}
.kam-content::-webkit-scrollbar{width:8px;}
.kam-content::-webkit-scrollbar-thumb{background:#D5DCE8;border-radius:4px;}
.kam-h1{font-size:28px;font-weight:800;margin:6px 0 2px;color:#13213B;}
.kam-h2{font-size:20px;font-weight:700;margin:18px 0 10px;color:#13213B;}
.kam-cap{font-size:13px;color:#6F7A93;margin-bottom:16px;}
.kam-banner{height:180px;border-radius:16px;position:relative;overflow:hidden;margin-bottom:22px;background:linear-gradient(120deg,#0B3D91 0%,#0462EE 45%,#3B82F6 100%);color:#fff;display:flex;flex-direction:column;justify-content:flex-end;padding:24px;box-shadow:0 8px 24px rgba(4,98,238,.28);}
.kam-banner .bt{font-size:30px;font-weight:800;letter-spacing:2px;text-shadow:0 2px 8px rgba(0,0,0,.25);}
.kam-banner .bs{font-size:13px;opacity:.9;margin-top:4px;}
.kam-banner .mi{position:absolute;right:22px;top:50%;transform:translateY(-50%);font-size:120px;opacity:.16;}
.kam-seg{display:inline-flex;background:#EAEFF6;border-radius:10px;padding:3px;margin:6px 0 14px;}
.kam-seg button{border:none;background:transparent;padding:7px 18px;border-radius:8px;font-size:13px;color:#5A6478;cursor:pointer;font-weight:500;}
.kam-seg button.on{background:#fff;color:#0462EE;font-weight:700;box-shadow:0 2px 6px rgba(0,0,0,.06);}
.kam-list{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 10px rgba(20,40,80,.04);}
.kam-list-head{display:grid;grid-template-columns:48px 1fr 200px 90px;align-items:center;padding:10px 16px;font-size:12px;color:#9AA5BE;border-bottom:1px solid #F0F2F6;background:#FBFCFE;}
.kam-srow{display:grid;grid-template-columns:48px 1fr 200px 90px;align-items:center;padding:8px 16px;cursor:pointer;transition:background .12s;position:relative;}
.kam-srow:hover{background:#F5F8FD;}
.kam-srow.playing{background:#EAF1FE;}
.kam-srow.playing .s-title{color:#0462EE;font-weight:600;}
.kam-srow .s-idx{font-size:13px;color:#9AA5BE;text-align:center;}
.kam-srow.playing .s-idx{color:#0462EE;}
.kam-srow .s-main{display:flex;align-items:center;gap:12px;min-width:0;}
.kam-cov{width:45px;height:45px;border-radius:6px;flex:0 0 45px;background:#EEF1F6;overflow:hidden;position:relative;}
.kam-cov img{width:100%;height:100%;object-fit:cover;display:block;}
.kam-cov .ph{width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#B8C0D0;}
.kam-cov .play-overlay{position:absolute;inset:0;background:rgba(10,30,60,.45);color:#fff;display:none;align-items:center;justify-content:center;}
.kam-srow:hover .play-overlay{display:flex;}
.kam-srow.playing .play-overlay{display:flex;background:rgba(4,98,238,.55);}
.kam-cov .play-overlay .mi{font-size:22px;}
.kam-stext{min-width:0;}
.kam-stext .s-title{font-size:14px;color:#13213B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.kam-stext .s-artist{font-size:12px;color:#8B93A7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;}
.kam-badges{display:inline-flex;gap:4px;margin-left:6px;vertical-align:middle;}
.kam-badge{font-size:10px;padding:1px 5px;border-radius:4px;font-weight:600;line-height:1.5;}
.kam-badge.vip{background:linear-gradient(90deg,#FFB020,#FF7A00);color:#fff;}
.kam-badge.q320{background:#E8F0FE;color:#0462EE;}
.kam-badge.flac{background:#E7F8EF;color:#0FA958;}
.kam-badge.src{background:#F0F2F6;color:#6F7A93;}
.kam-srow .s-album{font-size:13px;color:#6F7A93;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.kam-srow .s-dur{font-size:12px;color:#9AA5BE;text-align:right;}
.kam-empty{padding:60px 20px;text-align:center;color:#9AA5BE;font-size:14px;}
.kam-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px;}
.kam-card{background:#fff;border-radius:14px;overflow:hidden;cursor:pointer;box-shadow:0 2px 10px rgba(20,40,80,.05);transition:transform .15s,box-shadow .15s;}
.kam-card:hover{transform:translateY(-3px);box-shadow:0 8px 22px rgba(20,40,80,.10);}
.kam-card .cc-cover{width:100%;aspect-ratio:1;background:#EEF1F6;overflow:hidden;}
.kam-card .cc-cover img{width:100%;height:100%;object-fit:cover;}
.kam-card .cc-body{padding:10px 12px;}
.kam-card .cc-title{font-size:13px;font-weight:600;color:#13213B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.kam-card .cc-sub{font-size:11px;color:#8B93A7;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.kam-bar{position:absolute;left:20px;right:20px;bottom:16px;height:72px;background:#fff;border-radius:18px;box-shadow:0 8px 30px rgba(20,40,80,.12);display:grid;grid-template-columns:300px 1fr 300px;align-items:center;padding:0 18px;gap:14px;z-index:30;}
.kam-bar .b-left{display:flex;align-items:center;gap:12px;min-width:0;}
.kam-bar .b-cov{width:48px;height:48px;border-radius:10px;flex:0 0 48px;overflow:hidden;background:#EEF1F6;cursor:pointer;}
.kam-bar .b-cov img{width:100%;height:100%;object-fit:cover;}
.kam-bar .b-info{min-width:0;}
.kam-bar .b-title{font-size:13px;font-weight:700;color:#13213B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.kam-bar .b-artist{font-size:11px;color:#8B93A7;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.kam-bar .b-center{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;}
.kam-bar .b-ctrl{display:flex;align-items:center;gap:14px;}
.kam-bar .b-ctrl button{border:none;background:transparent;cursor:pointer;color:#5A6478;padding:0;display:inline-flex;align-items:center;justify-content:center;}
.kam-bar .b-ctrl button:hover{color:#0462EE;}
.kam-bar .b-ctrl .play-btn{width:40px;height:40px;border-radius:50%;background:#0462EE;color:#fff;}
.kam-bar .b-ctrl .play-btn:hover{background:#0354CC;color:#fff;}
.kam-bar .b-ctrl .play-btn .mi{font-size:26px;}
.kam-bar .b-ctrl .mi{font-size:22px;}
.kam-progress{position:relative;width:100%;max-width:440px;height:16px;display:flex;align-items:center;cursor:pointer;}
.kam-progress .track{position:absolute;left:0;right:0;height:4px;border-radius:2px;background:#E9EEF7;overflow:hidden;}
.kam-progress .buf{position:absolute;left:0;top:0;bottom:0;background:#D4E0F5;}
.kam-progress .fill{position:absolute;left:0;top:0;bottom:0;background:#0462EE;}
.kam-progress .knob{position:absolute;width:12px;height:12px;border-radius:50%;background:#0462EE;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.2);transform:translateX(-50%);}
.kam-bar .b-times{display:flex;justify-content:space-between;width:100%;max-width:440px;font-size:10px;color:#9AA5BE;}
.kam-bar .b-right{display:flex;align-items:center;justify-content:flex-end;gap:4px;}
.kam-bar .b-right button{border:none;background:transparent;cursor:pointer;color:#5A6478;width:32px;height:32px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;}
.kam-bar .b-right button:hover{background:#F0F4FB;color:#0462EE;}
.kam-bar .b-right .mi{font-size:21px;}
.kam-bar .b-right .q-label{font-size:11px;font-weight:700;color:#0462EE;padding:2px 8px;border-radius:6px;background:#E8F0FE;cursor:pointer;}
.kam-vol{position:relative;width:90px;height:16px;display:flex;align-items:center;cursor:pointer;}
.kam-vol .track{position:absolute;left:0;right:0;height:4px;border-radius:2px;background:#E9EEF7;}
.kam-vol .fill{position:absolute;left:0;top:0;bottom:0;background:#0462EE;border-radius:2px;}
.kam-fs{position:fixed;inset:0;z-index:100;overflow:hidden;color:#fff;}
.kam-fs .fs-bg{position:absolute;inset:-40px;background-size:cover;background-position:center;filter:blur(50px) saturate(1.5);transform:scale(1.12);opacity:.5;}
.kam-fs .fs-mask{position:absolute;inset:0;background:radial-gradient(1200px 700px at 30% 25%, rgba(10,16,32,.5), rgba(4,7,18,.93) 72%);}
.kam-fs .fs-topbar{position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;padding:18px 24px;}
.kam-fs .fs-tl{display:flex;align-items:center;gap:10px;}
.kam-fs .fs-round-btn{width:38px;height:38px;border-radius:50%;border:none;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);}
.kam-fs .fs-round-btn:hover{background:rgba(255,255,255,.28);}
.kam-fs .fs-round-btn .mi{font-size:22px;}
.kam-fs .fs-tag{padding:5px 14px;border-radius:16px;background:rgba(255,255,255,.14);font-size:12px;font-weight:600;letter-spacing:1px;backdrop-filter:blur(8px);}
.kam-fs .fs-stage{position:relative;z-index:2;display:grid;grid-template-columns:400px 1fr;align-items:center;gap:40px;height:calc(100% - 200px);padding:0 80px;}
.kam-fs .fs-left{display:flex;flex-direction:column;align-items:center;gap:14px;}
.kam-fs .fs-cover-wrap{position:relative;}
.kam-fs .fs-cover{width:290px;height:290px;border-radius:18px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.55);background:rgba(255,255,255,.06);}
.kam-fs .fs-cover img{width:100%;height:100%;object-fit:cover;}
.kam-fs .fs-cover .mi{font-size:90px;color:rgba(255,255,255,.4);display:flex;width:100%;height:100%;align-items:center;justify-content:center;}
.kam-fs .fs-cover-ic{position:absolute;left:10px;top:10px;width:32px;height:32px;border-radius:50%;border:none;background:rgba(0,0,0,.38);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;}
.kam-fs .fs-cover-ic .mi{font-size:18px;}
.kam-fs .fs-meta{text-align:center;width:100%;}
.kam-fs .fs-title{font-size:24px;font-weight:800;color:#fff;letter-spacing:1px;}
.kam-fs .fs-artist{font-size:14px;color:rgba(255,255,255,.6);margin-top:6px;}
.kam-fs .fs-prog{display:flex;align-items:center;gap:12px;width:100%;max-width:320px;}
.kam-fs .fs-prog .t{font-size:11px;color:rgba(255,255,255,.6);width:40px;text-align:center;}
.kam-fs .fs-prog .bar{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.2);position:relative;cursor:pointer;}
.kam-fs .fs-prog .fill{position:absolute;left:0;top:0;bottom:0;background:#fff;border-radius:2px;}
.kam-fs .fs-ctrl{display:flex;align-items:center;gap:16px;margin-top:2px;}
.kam-fs .fs-ctrl button{border:none;background:transparent;color:rgba(255,255,255,.85);cursor:pointer;padding:0;width:36px;height:36px;display:inline-flex;align-items:center;justify-content:center;}
.kam-fs .fs-ctrl button:hover{color:#fff;}
.kam-fs .fs-ctrl button.on{color:#FF4D6D;}
.kam-fs .fs-ctrl .mi{font-size:26px;}
.kam-fs .fs-ctrl .play-btn{width:52px;height:52px;border-radius:50%;background:#fff;color:#1a1a1a;box-shadow:0 6px 16px rgba(0,0,0,.45);}
.kam-fs .fs-ctrl .play-btn:hover{transform:scale(1.05);}
.kam-fs .fs-ctrl .play-btn .mi{font-size:30px;color:#1a1a1a;}
.kam-fs .fs-lyric-viewport{height:440px;overflow:hidden;position:relative;}
.kam-fs .fs-lyric-inner{width:100%;text-align:center;will-change:transform;transition:transform .37s cubic-bezier(.22,.61,.36,1);}
.kam-fs .fs-line{position:relative;font-size:26px;line-height:1.4;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:11px 0;margin-bottom:22px;transform-origin:center center;will-change:transform,opacity;transition:opacity .3s ease,transform .3s ease;}
.kam-fs .fs-line .fs-word{position:relative;display:inline-block;color:rgba(255,255,255,.52);white-space:pre;}
.kam-fs .fs-line.active .fs-word{color:rgba(255,255,255,.34);}
.kam-fs .fs-line .fs-word::after{content:attr(data-ch);position:absolute;left:0;top:0;color:#fff;white-space:pre;overflow:hidden;width:var(--fill,0%);pointer-events:none;}
.kam-fs .fs-line .fs-translation{font-size:.56em;font-weight:500;color:rgba(255,255,255,.5);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:.3px;}
.kam-fs .fs-line.active .fs-translation{color:rgba(255,255,255,.82);}
.kam-fs .fs-wave{position:absolute;left:0;right:0;bottom:0;height:120px;z-index:2;overflow:hidden;pointer-events:none;}
.kam-fs .wave-bars{display:flex;align-items:flex-end;justify-content:space-between;width:100%;height:100%;gap:2px;padding:0;}
.kam-fs .wave-bars span{flex:1 1 0;min-width:2px;background:linear-gradient(180deg,rgba(255,255,255,.75),rgba(255,255,255,.12));border-radius:2px 2px 0 0;transition:height .07s linear;}
.kam-fs .fs-menu{position:absolute;top:62px;right:24px;z-index:20;width:210px;background:rgba(28,34,48,.96);border:1px solid rgba(255,255,255,.1);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.5);padding:6px;backdrop-filter:blur(14px);}
.kam-fs .fs-menu::before{content:"";position:absolute;top:-6px;right:16px;width:12px;height:12px;background:rgba(28,34,48,.96);transform:rotate(45deg);border-left:1px solid rgba(255,255,255,.1);border-top:1px solid rgba(255,255,255,.1);}
.kam-fs .fs-menu-item{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;color:rgba(255,255,255,.85);font-size:13px;cursor:pointer;}
.kam-fs .fs-menu-item:hover{background:rgba(255,255,255,.1);color:#fff;}
.kam-fs .fs-menu-item .mi{font-size:18px;opacity:.85;}
.kam-fs .fs-menu-sub{display:flex;align-items:center;gap:10px;padding:8px 12px 4px;font-size:11px;color:rgba(255,255,255,.45);letter-spacing:1px;}
.kam-fs .fs-menu-sub .mi{font-size:16px;}
.kam-fs .fs-menu-sep{height:1px;background:rgba(255,255,255,.08);margin:5px 8px;}
@media (max-width:900px){.kam-fs .fs-stage{grid-template-columns:1fr;padding:0 20px;height:auto;}.kam-fs .fs-cover{width:200px;height:200px;}.kam-fs .fs-lyric-viewport{height:260px;}}
.kam-pl-row{display:flex;align-items:center;gap:14px;padding:14px;background:#fff;border-radius:12px;margin-bottom:10px;cursor:pointer;box-shadow:0 2px 8px rgba(20,40,80,.04);}
.kam-pl-row:hover{background:#F5F8FD;}
.kam-pl-row .p-cover{width:56px;height:56px;border-radius:10px;background:linear-gradient(135deg,#0462EE,#3B82F6);color:#fff;display:flex;align-items:center;justify-content:center;}
.kam-pl-row .p-cover .mi{font-size:26px;}
.kam-pl-row .p-info{flex:1;min-width:0;}
.kam-pl-row .p-name{font-size:15px;font-weight:700;color:#13213B;}
.kam-pl-row .p-meta{font-size:12px;color:#8B93A7;margin-top:3px;}
.kam-set-row{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;background:#fff;border-radius:12px;margin-bottom:8px;}
.kam-set-row .lb{font-size:14px;color:#13213B;}
.kam-btn{border:none;background:#0462EE;color:#fff;padding:8px 18px;border-radius:10px;font-size:13px;cursor:pointer;font-weight:600;}
.kam-btn:hover{background:#0354CC;}
.kam-btn.ghost{background:#F0F4FB;color:#0462EE;}
.kam-btn.ghost:hover{background:#E3EBF9;}
.kam-btn.danger{background:#FFECEC;color:#E5484D;}
.kam-toast{position:fixed;left:50%;top:24px;transform:translateX(-50%);background:rgba(20,30,50,.92);color:#fff;padding:10px 20px;border-radius:10px;font-size:13px;z-index:200;box-shadow:0 6px 20px rgba(0,0,0,.3);}
@media (max-width:900px){.kam-side{display:none;}.kam-bar{grid-template-columns:1fr;left:8px;right:8px;}.kam-bar .b-right,.kam-bar .b-times{display:none;}.kam-list-head,.kam-srow{grid-template-columns:42px 1fr 70px;}.kam-srow .s-album,.kam-list-head .h-album{display:none;}}
`;
    const style = document.createElement("style");
    style.id = "kam-styles";
    style.textContent = css;
    document.head.appendChild(style);
  }

  /* ===================== 工具 ===================== */
  function mi(name, fill) {
    return '<span class="mi' + (fill ? " mi-fill" : "") + '">' + (name || "") + "</span>";
  }
  function mmss(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(sec / 60), ss = sec % 60;
    return m + ":" + (ss < 10 ? "0" : "") + ss;
  }
  function coverSrc(track) {
    if (!track || !track.cover) return "";
    const c = String(track.cover);
    if (/^https?:\/\//i.test(c)) return "/api/kam/cover?url=" + encodeURIComponent(c);
    return c;
  }
  function qualityBadge(q) {
    const k = String(q || "").toLowerCase();
    if (/flac|hi-res|lossless/.test(k)) return '<span class="kam-badge flac">无损</span>';
    if (/hq|320/.test(k)) return '<span class="kam-badge q320">320K</span>';
    return "";
  }
  function trackLabel(t) {
    return (t.title || "未知歌曲") + (t.artist ? " - " + t.artist : "");
  }

  /* ===================== 音频引擎 ===================== */
  let audio = null, video = null, audioCtx = null, analyser = null, sourceNode = null;
  let paintTimer = null, rafId = null;
  let resolving = false;
  let playRequestVersion = 0;
  let pendingTrack = null;
  let pendingReqV = 0;
  function ensureAudio() {
    if (audio) return audio;
    audio = new Audio();
    audio.preload = "auto";
    if (!audioCtx) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          audioCtx = new AC();
          analyser = audioCtx.createAnalyser();
          analyser.fftSize = 128;
          analyser.smoothingTimeConstant = 0.78;
          sourceNode = audioCtx.createMediaElementSource(audio);
          dryGain = audioCtx.createGain(); dryGain.gain.value = 1;
          sourceNode.connect(dryGain); dryGain.connect(analyser);
          try {
            refBp = audioCtx.createBiquadFilter(); refBp.type = "bandpass"; refBp.frequency.value = 1600; refBp.Q.value = 0.7;
            refAnalyser = audioCtx.createAnalyser(); refAnalyser.fftSize = 2048; refAnalyser.smoothingTimeConstant = 0.5;
            sourceNode.connect(refBp); refBp.connect(refAnalyser);
          } catch (e) {}
          analyser.connect(audioCtx.destination);
        }
      } catch (e) { audioCtx = null; }
    }
    audio.addEventListener("loadedmetadata", function () { const m = M(); m.duration = audio.duration || 0; if (resolving && pendingTrack && pendingReqV === playRequestVersion) commitPlayback(pendingReqV); else paint(); });
    audio.addEventListener("playing", function () { const m = M(); m.playing = true; if (resolving && pendingTrack && pendingReqV === playRequestVersion) commitPlayback(pendingReqV); paint(); });
    audio.addEventListener("pause", function () { const m = M(); if (!resolving && m.current) { m.playing = false; paint(); } });
    audio.addEventListener("timeupdate", function () { if (resolving) return; const m = M(); m.progress = audio.currentTime || 0; paint(); });
    audio.addEventListener("progress", function () {
      try { if (audio.buffered.length) { const m = M(); m.buffered = audio.buffered.end(audio.buffered.length - 1); } } catch (e) {}
    });
    audio.addEventListener("ended", function () { handleEnded(); });
    audio.addEventListener("error", function () {
      const m = M();
      if (resolving) return;
      m.playing = false;
      toast("当前音源暂不可用，已尝试切换");
      paint();
    });
    const m0 = M();
    audio.volume = m0.muted ? 0 : m0.volume;
    audio.playbackRate = m0.speed || 1;
    return audio;
  }
  function handleEnded() {
    const m = M();
    if (m.mode === "single") { const me = media(); me.currentTime = 0; me.play(); return; }
    next(true);
  }
  function media() {
    const m = M();
    return (m.mvPlaying && video) ? video : audio;
  }
  function ensureVideo() {
    if (video) return video;
    video = document.createElement("video");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.preload = "auto";
    const mm = M();
    video.volume = mm.muted ? 0 : (mm.volume || 0.8);
    video.addEventListener("loadedmetadata", function () {
      const m = M(); m.duration = video.duration || 0;
      if (resolving && pendingTrack && pendingReqV === playRequestVersion) commitPlayback(pendingReqV); else paint();
    });
    video.addEventListener("playing", function () {
      const m = M(); m.playing = true;
      if (resolving && pendingTrack && pendingReqV === playRequestVersion) commitPlayback(pendingReqV); else paint();
    });
    video.addEventListener("pause", function () {
      const m = M(); if (!resolving && m.mvPlaying) { m.playing = false; paint(); }
    });
    video.addEventListener("timeupdate", function () {
      if (resolving) return;
      const m = M(); if (m.mvPlaying) { m.progress = video.currentTime || 0; paint(); }
    });
    video.addEventListener("progress", function () {
      try { if (video.buffered.length) { const m = M(); m.buffered = video.buffered.end(video.buffered.length - 1); } } catch (e) {}
    });
    video.addEventListener("ended", function () { handleEnded(); });
    video.addEventListener("error", function () {
      const m = M(); if (m.mvPlaying) { m.mvPlaying = false; m.mvError = "MV 播放失败"; const a = ensureAudio(); if (a) a.play().catch(function () {}); paint(); render(); }
    });
    return video;
  }
  async function fetchMv(track) {
    const m = M();
    const hash = track && String(track.mvHash || track.hash || "").trim();
    m.mvAvailable = !!(track && (track.hasMv || track.mvHash));
    m.mvUrl = ""; m.mvLoading = false; m.mvError = ""; m.mvPlaying = false;
    if (!track || !track.title) { render(); return; }
    m.mvLoading = true; render();
    try {
      const qs = "hash=" + encodeURIComponent(hash) + "&title=" + encodeURIComponent(track.title || "") + "&artist=" + encodeURIComponent(track.artist || "") + "&album=" + encodeURIComponent(track.album || "") + "&duration=" + (Number(track.duration) || 0);
      const d = await kamFetch("/api/kam/mv?" + qs);
      if (M().current !== track && !(M().pending && sameTrack(M().pending, track))) return;
      m.mvLoading = false;
      if (d && d.url) { m.mvUrl = String(d.url); m.mvAvailable = true; m.mvError = ""; }
      else { m.mvAvailable = false; m.mvError = (d && d.error) || "未获取到 MV"; }
    } catch (e) {
      if (M().current !== track && !(M().pending && sameTrack(M().pending, track))) return;
      m.mvLoading = false; m.mvAvailable = false; m.mvError = "获取 MV 失败";
    }
    render();
  }
  function _startMvPlayback() {
    const m = M();
    if (!m.mvUrl) return;
    if (!m.fullscreen) { m.fullscreen = true; m.menuOpen = false; startRaf(); }
    const a = ensureAudio();
    const v = ensureVideo();
    const t = a.currentTime || 0;
    try { a.pause(); } catch (e) {}
    m.playing = false;
    v.src = m.mvUrl;
    try { v.currentTime = t; } catch (e) {}
    m.mvPlaying = true;
    v.play().then(function () { m.playing = true; paint(); }).catch(function () {
      m.playing = false; m.mvPlaying = false; m.mvError = "MV 播放失败";
      try { a.play(); } catch (e) {}
      paint();
    });
  }
  function toggleMv() {
    const m = M();
    if (m.mvLoading) { toast("正在获取 MV…"); return; }
    if (!m.mvUrl) {
      const t = m.current;
      if (!t || !t.title) { toast("暂无可用 MV"); return; }
      fetchMv(t);
      (async function () {
        for (let i = 0; i < 80; i++) {
          const mm = M();
          if (!sameTrack(mm.current, t) && !(mm.pending && sameTrack(mm.pending, t))) return;
          if (mm.mvUrl) break;
          if (!mm.mvLoading && mm.mvAvailable === false) break;
          await new Promise(function (r) { setTimeout(r, 150); });
        }
        const mm = M();
        if (!sameTrack(mm.current, t) && !(mm.pending && sameTrack(mm.pending, t))) return;
        if (mm.mvUrl) _startMvPlayback();
        else toast(mm.mvError || "未获取到 MV");
      })();
      return;
    }
    const a = ensureAudio();
    const v = ensureVideo();
    if (m.mvPlaying) {
      const t = v.currentTime || 0;
      try { v.pause(); } catch (e) {}
      m.mvPlaying = false;
      try { a.currentTime = t; } catch (e) {}
      resumeAudioCtx();
      a.play().then(function () { m.playing = true; paint(); }).catch(function () {});
    } else {
      _startMvPlayback();
    }
    render(); paint(); pokeMvCtrl();
  }
  function sameTrack(a, b) {
    if (!a || !b) return false;
    return (a.id && a.id === b.id) || ((a.hash || a.songKey) && (a.hash === b.hash || a.songKey === b.songKey)) || (a.title && a.title === b.title);
  }
  function playTrackMv(track, list, index) {
    if (!track) return;
    const m = M();
    if (!sameTrack(m.current, track)) { playTrack(track, list, index); }
    else if (!m.mvUrl && !m.mvLoading) { fetchMv(track); }
    (async function () {
      for (let i = 0; i < 80; i++) {
        const mm = M();
        if (!sameTrack(mm.current, track) && !(mm.pending && sameTrack(mm.pending, track))) return;
        if (mm.mvUrl) break;
        if (!mm.mvLoading && mm.mvAvailable === false) break;
        await new Promise(function (r) { setTimeout(r, 150); });
      }
      const mm = M();
      if (!sameTrack(mm.current, track) && !(mm.pending && sameTrack(mm.pending, track))) return;
      if (!mm.fullscreen) { mm.fullscreen = true; mm.menuOpen = false; startRaf(); }
      if (mm.mvUrl) { if (!mm.mvPlaying) toggleMv(); else { render(); pokeMvCtrl(); } }
      else { toast("未获取到该歌曲的 MV"); render(); }
    })();
  }
  function mountVideo() {
    const m = M();
    const v = video;
    if (!v) return;
    if (v.parentNode) v.parentNode.removeChild(v);
    if (m.fullscreen && m.mvPlaying) {
      const host = document.querySelector(".fs-mv");
      if (host) { host.innerHTML = ""; host.appendChild(v); v.style.display = "block"; }
      else { v.style.display = "none"; document.body.appendChild(v); }
    } else {
      v.style.display = "none";
      document.body.appendChild(v);
    }
  }
  let mvCtrlTimer = null;
  function applyMvCtrl() {
    const m = M();
    const fs = document.querySelector(".kam-fs");
    if (!fs) return;
    if (m.fullscreen && m.mvPlaying && m.mvCtrlVisible) fs.classList.add("mv-ctrl-on");
    else fs.classList.remove("mv-ctrl-on");
  }
  function pokeMvCtrl() {
    const m = M();
    if (!m.fullscreen || !m.mvPlaying) { if (mvCtrlTimer) { clearTimeout(mvCtrlTimer); mvCtrlTimer = null; } return; }
    m.mvCtrlVisible = true;
    applyMvCtrl();
    if (mvCtrlTimer) clearTimeout(mvCtrlTimer);
    mvCtrlTimer = setTimeout(function () { const mm = M(); mm.mvCtrlVisible = false; applyMvCtrl(); }, 2600);
  }

  function injectMobileStyles() {
    if (document.getElementById("kam-mobile-style")) return;
    var st = document.createElement("style"); st.id = "kam-mobile-style";
    st.textContent = ""
      + "body.mode-mobile{background:#F6F4EF;}"
      + "body.mode-mobile .kam-app{background:linear-gradient(180deg,#FBF9F4 0%,#F3EEE2 100%);color:#1B1B2F;}"
      + "body.mode-mobile .kam-side{display:none!important;}"
      + "body.mode-mobile .kam-body{display:block;height:100%;}"
      + "body.mode-mobile .kam-main{height:100%;}"
      + "body.mode-mobile .kam-topbar{height:auto;padding:calc(14px + env(safe-area-inset-top)) 16px 4px;background:transparent;gap:10px;flex-wrap:wrap;}"
      + "body.mode-mobile .kam-search{width:auto;flex:1;min-width:0;}"
      + "body.mode-mobile .kam-search .mi{left:14px;font-size:20px;color:#9A96A8;}"
      + "body.mode-mobile .kam-search input{height:44px;border-radius:22px;background:rgba(255,255,255,.78);border:1px solid rgba(0,0,0,.05);box-shadow:0 2px 12px rgba(60,50,20,.05);font-size:14px;padding:0 16px 0 42px;color:#1B1B2F;}"
      + "body.mode-mobile .kam-search input::placeholder{color:#A8A4B6;}"
      + "body.mode-mobile .kam-search input:focus{border-color:#4A6CF7;box-shadow:0 0 0 3px rgba(74,108,247,.15);background:rgba(255,255,255,.95);}"
      + "body.mode-mobile .kam-top-right{gap:6px;}"
      + "body.mode-mobile .kam-top-right .kam-iconbtn{display:none;}"
      + "body.mode-mobile .kam-avatar{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#4A6CF7,#8A6CF7);color:#fff;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;}"
      + "body.mode-mobile .kam-content{padding:4px 14px calc(150px + env(safe-area-inset-bottom));}"
      + "body.mode-mobile .kam-content::-webkit-scrollbar{width:0;}"
      + "body.mode-mobile .kam-h1{font-size:26px;font-weight:800;margin:8px 2px 2px;letter-spacing:.5px;color:#1B1B2F;}"
      + "body.mode-mobile .kam-h2{font-size:17px;font-weight:700;margin:16px 2px 10px;color:#1B1B2F;}"
      + "body.mode-mobile .kam-cap{font-size:12px;color:#8E8AA0;margin:0 2px 12px;}"
      + "body.mode-mobile .kam-banner{height:148px;border-radius:18px;padding:18px;margin-bottom:14px;box-shadow:0 10px 26px rgba(74,108,247,.22);}"
      + "body.mode-mobile .kam-banner .bt{font-size:25px;}"
      + "body.mode-mobile .kam-banner .bs{font-size:12px;}"
      + "body.mode-mobile .kam-list{background:transparent;box-shadow:none;}"
      + "body.mode-mobile .kam-list-head{display:none;}"
      + "body.mode-mobile .kam-srow{grid-template-columns:1fr 52px;gap:0;padding:10px 12px;margin-bottom:8px;background:rgba(255,255,255,.72);border-radius:14px;box-shadow:0 2px 12px rgba(60,50,20,.05);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.5);transition:transform .12s,background .12s;}"
      + "body.mode-mobile .kam-srow:active{transform:scale(.985);background:rgba(255,255,255,.9);}"
      + "body.mode-mobile .kam-srow.playing{background:rgba(74,108,247,.10);}"
      + "body.mode-mobile .kam-srow.playing .s-title{color:#4A6CF7;}"
      + "body.mode-mobile .kam-srow .s-idx{display:none;}"
      + "body.mode-mobile .kam-srow .s-album{display:none;}"
      + "body.mode-mobile .kam-srow .s-main{gap:11px;}"
      + "body.mode-mobile .kam-cov{width:52px;height:52px;flex:0 0 52px;border-radius:12px;}"
      + "body.mode-mobile .kam-stext .s-title{font-size:15px;color:#1B1B2F;}"
      + "body.mode-mobile .kam-stext .s-artist{font-size:12px;margin-top:3px;color:#8E8AA0;}"
      + "body.mode-mobile .kam-srow .s-dur{font-size:12px;color:#9A96A8;align-self:center;text-align:right;}"
      + "body.mode-mobile .kam-cards{grid-template-columns:repeat(2,1fr);gap:12px;}"
      + "body.mode-mobile .kam-card{border-radius:16px;background:rgba(255,255,255,.72);box-shadow:0 2px 12px rgba(60,50,20,.05);}"
      + "body.mode-mobile .kam-card .cc-body{padding:10px;}"
      + "body.mode-mobile .kam-card .cc-title{font-size:13px;}"
      + "body.mode-mobile .kam-seg{background:rgba(255,255,255,.72);}"
      + "body.mode-mobile .kam-seg button.on{color:#4A6CF7;}"
      + "body.mode-mobile .kam-empty{padding:40px 20px;color:#9A96A8;}"
      + "body.mode-mobile .kam-bar{position:fixed;left:10px;right:10px;bottom:calc(62px + env(safe-area-inset-bottom));height:60px;border-radius:16px;background:rgba(255,255,255,.88);backdrop-filter:blur(20px) saturate(1.5);-webkit-backdrop-filter:blur(20px) saturate(1.5);box-shadow:0 8px 28px rgba(40,30,10,.14);grid-template-columns:auto 1fr;padding:0 12px;gap:10px;z-index:35;border:1px solid rgba(255,255,255,.6);}"
      + "body.mode-mobile .kam-bar .b-left{min-width:0;}"
      + "body.mode-mobile .kam-bar .b-cov{width:42px;height:42px;border-radius:10px;flex:0 0 42px;}"
      + "body.mode-mobile .kam-bar .b-title{font-size:13px;color:#1B1B2F;}"
      + "body.mode-mobile .kam-bar .b-artist{font-size:11px;color:#8E8AA0;}"
      + "body.mode-mobile .kam-bar .b-center{flex-direction:row;align-items:center;justify-content:flex-end;gap:2px;}"
      + "body.mode-mobile .kam-bar .b-ctrl{gap:6px;}"
      + "body.mode-mobile .kam-bar .b-ctrl button{color:#1B1B2F;}"
      + "body.mode-mobile .kam-bar .b-ctrl .mi{font-size:24px;}"
      + "body.mode-mobile .kam-bar .b-ctrl .play-btn{width:40px;height:40px;background:linear-gradient(135deg,#4A6CF7,#6A5CF7);color:#fff;box-shadow:0 4px 12px rgba(74,108,247,.35);}"
      + "body.mode-mobile .kam-bar .b-ctrl button[data-action='music-cyclemode'],body.mode-mobile .kam-bar .b-ctrl button[data-action='music-fullscreen']{display:none;}"
      + "body.mode-mobile .kam-bar .b-times{display:none!important;}"
      + "body.mode-mobile .kam-bar .b-right{display:none!important;}"
      + "body.mode-mobile .kam-bar .kam-progress{display:none;}"
      + "body.mode-mobile .kam-mtab{position:fixed;left:0;right:0;bottom:0;height:calc(58px + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom);background:rgba(255,255,255,.92);backdrop-filter:blur(20px) saturate(1.6);-webkit-backdrop-filter:blur(20px) saturate(1.6);border-top:1px solid rgba(0,0,0,.06);display:flex;z-index:40;}"
      + "body.mode-mobile .kam-mtab-item{flex:1;border:none;background:transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#9A96A8;font-size:10px;cursor:pointer;padding:7px 0 4px;-webkit-tap-highlight-color:transparent;transition:color .15s;}"
      + "body.mode-mobile .kam-mtab-item .mi{font-size:24px;transition:.2s;}"
      + "body.mode-mobile .kam-mtab-item em{font-style:normal;font-weight:500;}"
      + "body.mode-mobile .kam-mtab-item.on{color:#4A6CF7;}"
      + "body.mode-mobile .kam-mtab-item.on .mi{font-variation-settings:'FILL' 1,'wght' 500;transform:translateY(-1px);}"
      ;
    document.head.appendChild(st);
  }
  function mobileTabBarHtml(activePage) {
    var h = '<div class="kam-mtab">';
    h += '<button class="kam-mtab-item' + (activePage === "recommend" ? " on" : "") + '" data-action="music-nav" data-page="recommend"><span class="mi">home</span><em>发现</em></button>';
    h += '<div class="kam-mtab-disc"><button data-action="music-fullscreen" title="播放器"><span class="mi">music_note</span></button></div>';
    h += '<button class="kam-mtab-item' + (activePage === "mine" ? " on" : "") + '" data-action="music-nav" data-page="mine"><span class="mi">person</span><em>我的</em></button>';
    h += '</div>';
    return h;
  }

  function injectKugouMobileStyles() {
    if (document.getElementById("kam-kgm-style") || window.APP_MODE !== "mobile") return;
    const st = document.createElement("style"); st.id = "kam-kgm-style";
    st.textContent =
"body.mode-mobile{background:linear-gradient(180deg,#F7F5FC 0%,#EFEBF7 100%);min-height:100vh;}"
+"body.mode-mobile .kam-app{background:transparent;}"
+"body.mode-mobile .kam-body{display:block;}"
+"body.mode-mobile .kam-side{display:none!important;}"
+"body.mode-mobile .kam-main{width:100%;max-width:100%;padding:0;}"
+"body.mode-mobile .kam-topbar{display:none;}"
+"body.mode-mobile .kam-content{padding:0 0 calc(150px + env(safe-area-inset-bottom));background:transparent;}"
+"body.mode-mobile .kam-content::-webkit-scrollbar{width:0;}"
+"body.mode-mobile .kam-bar{bottom:calc(58px + env(safe-area-inset-bottom));}"
+"body.mode-mobile .kam-mtab{height:calc(56px + env(safe-area-inset-bottom));background:rgba(255,255,255,.94);}"
+"body.mode-mobile .kam-mtab-item{gap:2px;font-size:10px;color:#A8A3B8;}"
+"body.mode-mobile .kam-mtab-item .mi{font-size:23px;}"
+"body.mode-mobile .kam-mtab-item.on{color:#FF4D6D;}"
+"body.mode-mobile .kam-mtab-disc{position:relative;flex:0 0 56px;margin-top:-22px;}"
+"body.mode-mobile .kam-mtab-disc button{width:52px;height:52px;border-radius:50%;border:none;background:radial-gradient(circle at 35% 30%,#FF7A9A,#E63950 60%,#B01E3A);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(230,57,80,.45);position:relative;}"
+"body.mode-mobile .kam-mtab-disc button::after{content:'';position:absolute;inset:9px;border-radius:50%;background:#1a1a1a;}"
+"body.mode-mobile .kam-mtab-disc button .mi{position:relative;z-index:2;font-size:20px;}"
+".kg-page{padding:0 14px;}"
+".kg-top{display:flex;align-items:center;gap:10px;padding:12px 2px 8px;}"
+".kg-tabs{display:flex;align-items:flex-end;gap:14px;}"
+".kg-tabs span{font-size:20px;font-weight:800;color:#B7B1C7;position:relative;padding-bottom:4px;}"
+".kg-tabs span.on{color:#1B1B2F;font-size:24px;}"
+".kg-tabs span.on::after{content:'';position:absolute;left:50%;bottom:0;width:16px;height:3px;border-radius:2px;background:#FF4D6D;transform:translateX(-50%);}"
+".kg-search{flex:1;display:flex;align-items:center;gap:6px;height:36px;background:rgba(255,255,255,.8);border-radius:18px;padding:0 14px;box-shadow:0 2px 8px rgba(60,40,90,.06);}"
+".kg-search .mi{font-size:18px;color:#A8A3B8;}"
+".kg-search em{font-style:normal;font-size:12px;color:#A8A3B8;}"
+".kg-search input{flex:1;background:transparent;border:none;outline:none;font-size:13px;color:#1B1B2F;}"
+".kg-avatar{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#FF7A9A,#E63950);color:#fff;border:none;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;cursor:pointer;}"
+".kg-radio{display:flex;align-items:center;gap:12px;height:84px;border-radius:18px;padding:0 14px;margin:10px 0 16px;background:linear-gradient(120deg,#2B2350 0%,#5B3A8C 55%,#9B5DE5 100%);box-shadow:0 10px 24px rgba(91,58,140,.32);overflow:hidden;position:relative;}"
+".kg-radio-cover{width:64px;height:64px;border-radius:14px;background:linear-gradient(135deg,#FFD166,#FF7A9A);position:relative;flex:0 0 64px;overflow:hidden;}"
+".kg-radio-cover::after{content:'';position:absolute;right:-10px;bottom:-14px;width:46px;height:46px;border-radius:50%;background:rgba(0,0,0,.28);}"
+".kg-radio-cover .kg-r-av{position:absolute;left:8px;top:8px;width:24px;height:24px;border-radius:50%;background:#fff center/cover;}"
+".kg-radio-cover .kg-r-num{position:absolute;left:6px;bottom:5px;font-size:10px;font-weight:700;color:#fff;z-index:2;}"
+".kg-radio-info{flex:1;min-width:0;color:#fff;}"
+".kg-radio-info .kg-r-sub{font-size:11px;opacity:.8;letter-spacing:1px;}"
+".kg-radio-info .kg-r-name{font-size:18px;font-weight:800;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"
+".kg-radio-play{width:40px;height:40px;border-radius:50%;border:none;background:#fff;color:#E63950;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.2);}"
+".kg-radio-play .mi{font-size:22px;}"
+".kg-sec{margin:18px 0 10px;}"
+".kg-sec-title{display:flex;align-items:center;justify-content:space-between;font-size:16px;font-weight:800;color:#1B1B2F;}"
+".kg-sec-title>span{font-size:12px;font-weight:500;color:#A8A3B8;margin-left:4px;}"
+".kg-sec-title .kg-more{color:#A8A3B8;display:flex;align-items:center;}"
+".kg-sec-title .kg-more .mi{font-size:18px;}"
+".kg-ch-scroll{display:flex;gap:12px;overflow-x:auto;padding:4px 2px 8px;scrollbar-width:none;}"
+".kg-ch-scroll::-webkit-scrollbar{display:none;}"
+".kg-ch-card{flex:0 0 108px;cursor:pointer;}"
+".kg-ch-cover{width:108px;height:108px;border-radius:16px;overflow:hidden;background:#ddd;position:relative;box-shadow:0 4px 12px rgba(0,0,0,.1);}"
+".kg-ch-cover img{width:100%;height:100%;object-fit:cover;}"
+".kg-ch-cover .kg-ch-cnt{position:absolute;right:6px;top:6px;font-size:10px;color:#fff;background:rgba(0,0,0,.4);border-radius:8px;padding:1px 6px;}"
+".kg-ch-name{font-size:12px;color:#3A3550;margin-top:6px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}"
+".kg-together{display:flex;align-items:center;justify-content:space-between;height:56px;border-radius:16px;padding:0 16px;margin:6px 0 4px;background:linear-gradient(120deg,#3BB273,#1E9E6A);color:#fff;font-size:17px;font-weight:800;box-shadow:0 6px 16px rgba(30,158,106,.28);}"
+".kg-together .kg-t-x{width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;font-size:14px;}"
+".kg-new{border-radius:18px;padding:14px;margin:14px 0 10px;background:linear-gradient(135deg,#1A1A2E,#2D2B55);color:#fff;}"
+".kg-new-title{display:flex;align-items:center;gap:6px;font-size:15px;font-weight:800;margin-bottom:12px;}"
+".kg-new-title .mi{color:#FFD166;font-size:20px;}"
+".kg-new-scroll{display:flex;gap:12px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none;}"
+".kg-new-scroll::-webkit-scrollbar{display:none;}"
+".kg-new-card{flex:0 0 130px;cursor:pointer;}"
+".kg-new-cover{width:130px;height:130px;border-radius:14px;overflow:hidden;background:#333;}"
+".kg-new-cover img{width:100%;height:100%;object-fit:cover;filter:blur(1px);}"
+".kg-new-name{font-size:12px;margin-top:6px;color:rgba(255,255,255,.85);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"
+".kg-mine-top{display:flex;align-items:center;justify-content:space-between;padding:18px 4px 10px;}"
+".kg-mine-user{display:flex;align-items:center;gap:10px;}"
+".kg-av{width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#FF7A9A,#7C5CFF);color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800;}"
+".kg-mine-user .kg-name{font-size:17px;font-weight:800;color:#1B1B2F;}"
+".kg-vip{display:inline-block;margin-left:8px;font-size:10px;font-weight:600;color:#B8860B;background:linear-gradient(90deg,#FFF3D6,#FFE6A8);padding:2px 8px;border-radius:8px;vertical-align:middle;}"
+".kg-mine-icons{display:flex;gap:14px;color:#6B6680;}"
+".kg-mine-icons .mi{font-size:24px;}"
+".kg-cards2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0;}"
+".kg-card2{display:flex;align-items:center;gap:9px;height:58px;border-radius:14px;background:linear-gradient(120deg,#fff,#F3EEFB);padding:0 12px;box-shadow:0 2px 8px rgba(60,40,90,.05);}"
+".kg-card2.vip{background:linear-gradient(120deg,#2B2350,#6B4FA0);color:#fff;}"
+".kg-card2 .mi{font-size:22px;}"
+".kg-card2.vip .mi{color:#FFD166;}"
+".kg-card2 b{font-size:13px;font-weight:700;display:block;}"
+".kg-card2 em{font-style:normal;font-size:10px;opacity:.7;display:block;margin-top:2px;}"
+".kg-subtabs{display:flex;gap:22px;margin:16px 4px 10px;}"
+".kg-subtabs span{font-size:15px;font-weight:700;color:#A8A3B8;position:relative;padding-bottom:5px;}"
+".kg-subtabs span.on{color:#1B1B2F;}"
+".kg-subtabs span.on::after{content:'';position:absolute;left:50%;bottom:0;width:14px;height:3px;border-radius:2px;background:#FF4D6D;transform:translateX(-50%);}"
+".kg-grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0 14px;}"
+".kg-grid4>div{display:flex;flex-direction:column;align-items:center;gap:3px;padding:12px 0;border-radius:14px;background:rgba(255,255,255,.7);cursor:pointer;}"
+".kg-grid4 .mi{font-size:24px;color:#FF4D6D;}"
+".kg-grid4 b{font-size:12px;color:#3A3550;}"
+".kg-grid4 em{font-style:normal;font-size:11px;color:#A8A3B8;}"
+".kg-entries{background:rgba(255,255,255,.7);border-radius:14px;margin:8px 0;overflow:hidden;}"
+".kg-entries>div{display:flex;align-items:center;gap:10px;padding:13px 14px;font-size:14px;color:#3A3550;cursor:pointer;}"
+".kg-entries>div .mi:first-child{color:#7C5CFF;font-size:20px;}"
+".kg-entries>div .mi:last-child{color:#C8C3D5;margin-left:auto;font-size:18px;}"
+".kg-pl-sec{display:flex;align-items:center;justify-content:space-between;margin:16px 0 8px;}"
+".kg-pl-sec .t{font-size:15px;font-weight:800;color:#1B1B2F;}"
+".kg-pl-sec .kg-actions{display:flex;gap:12px;color:#A8A3B8;}"
+".kg-pl-sec .kg-actions .mi{font-size:22px;}"
+".kg-pl-list{display:flex;flex-direction:column;gap:10px;}"
+".kg-pl-row{display:flex;align-items:center;gap:10px;padding:8px;border-radius:14px;background:rgba(255,255,255,.7);cursor:pointer;}"
+".kg-pl-cover{width:54px;height:54px;border-radius:12px;background:linear-gradient(135deg,#7C5CFF,#FF7A9A);display:flex;align-items:center;justify-content:center;color:#fff;flex:0 0 54px;}"
+".kg-pl-cover .mi{font-size:24px;}"
+".kg-pl-info{flex:1;min-width:0;}"
+".kg-pl-info b{font-size:14px;color:#1B1B2F;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"
+".kg-pl-info em{font-style:normal;font-size:11px;color:#A8A3B8;}"
+".kg-import{display:flex;align-items:center;justify-content:space-between;padding:14px;border-radius:14px;background:rgba(255,255,255,.7);margin-top:12px;font-size:14px;color:#3A3550;}"
+".kg-import .mi{color:#C8C3D5;font-size:18px;}"
+".kgfs{position:fixed;inset:0;z-index:100;overflow:hidden;color:#fff;background:#2A0A12;}"
+".kgfs-bg{position:absolute;inset:-30px;background-size:cover;background-position:center;filter:blur(46px) saturate(1.4);transform:scale(1.12);opacity:.55;}"
+".kgfs-mask{position:absolute;inset:0;background:radial-gradient(1100px 800px at 50% 20%,rgba(160,30,50,.55),rgba(40,6,16,.96) 75%);}"
+".kgfs-top{position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;padding:14px 18px;}"
+".kgfs-top button{background:transparent;border:none;color:#fff;cursor:pointer;padding:4px;}"
+".kgfs-top .mi{font-size:24px;}"
+".kgfs-title{font-size:17px;font-weight:800;text-align:center;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 10px;}"
+".kgfs-topr{display:flex;gap:14px;}"
+".kgfs-artist{position:relative;z-index:3;text-align:center;font-size:12px;color:rgba(255,255,255,.75);}"
+".kgfs-follow{margin-left:8px;font-size:10px;font-weight:600;color:#fff;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35);border-radius:10px;padding:2px 10px;}"
+".kgfs-qbar{position:relative;z-index:3;display:flex;align-items:center;justify-content:center;gap:7px;margin:12px 14px;flex-wrap:wrap;}"
+".kgfs-q{font-size:11px;color:rgba(255,255,255,.85);background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:5px 12px;}"
+".kgfs-q.on{background:rgba(255,209,102,.18);border-color:rgba(255,209,102,.6);color:#FFD166;}"
+".kgfs-lyric{position:absolute;left:0;right:0;top:150px;bottom:200px;z-index:2;overflow:hidden;}"
+".kgfs-lyric .fs-lyric-viewport{height:100%;}"
+".kgfs-lyric .fs-lyric-inner{width:100%;text-align:center;padding:0 24px;box-sizing:border-box;will-change:transform;transition:transform .37s cubic-bezier(.22,.61,.36,1);}"
+".kgfs-lyric .fs-line{font-size:24px;line-height:1.45;font-weight:700;color:#fff;padding:9px 0;margin-bottom:18px;white-space:pre-wrap;word-break:break-word;will-change:transform,opacity;transition:opacity .3s ease,transform .3s ease;}"
+".kgfs-lyric .fs-word{color:rgba(255,255,255,.42);display:inline;}"
+".kgfs-lyric .fs-word::after{display:none;}"
+".kgfs-lyric .fs-line.active{color:#fff;}"
+".kgfs-lyric .fs-line.active .fs-word{color:#fff;}"
+".kgfs-lyric .fs-translation{font-size:13px;font-weight:500;color:rgba(255,255,255,.55);margin-top:2px;letter-spacing:.3px;}"
+".kgfs-lyric .fs-line.active .fs-translation{color:rgba(255,255,255,.9);}"
+".kgfs-tools{position:absolute;left:0;right:0;bottom:146px;z-index:3;display:flex;align-items:center;justify-content:space-around;padding:0 10px;}"
+".kgfs-tools button{background:transparent;border:none;color:rgba(255,255,255,.9);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px;}"
+".kgfs-tools .mi{font-size:24px;}"
+".kgfs-tools em{font-style:normal;font-size:9px;color:rgba(255,255,255,.6);}"
+".kgfs-tools button.on .mi{color:#FF4D6D;}"
+".kgfs-prog{position:absolute;left:0;right:0;bottom:92px;z-index:3;display:flex;align-items:center;gap:10px;padding:0 18px;}"
+".kgfs-prog>span{font-size:10px;color:rgba(255,255,255,.7);min-width:30px;text-align:center;}"
+".kgfs-prog .bar{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.25);position:relative;cursor:pointer;}"
+".kgfs-prog .fill{position:absolute;left:0;top:0;bottom:0;background:#fff;border-radius:2px;}"
+".kgfs-prog .fill::after{content:'';position:absolute;right:-5px;top:50%;width:10px;height:10px;border-radius:50%;background:#fff;transform:translateY(-50%);box-shadow:0 1px 4px rgba(0,0,0,.4);}"
+".kgfs-speed{font-size:10px;color:rgba(255,255,255,.7);min-width:30px;text-align:center;cursor:pointer;}"
+".kgfs-ctrl{position:absolute;left:0;right:0;bottom:calc(20px + env(safe-area-inset-bottom));z-index:3;display:flex;align-items:center;justify-content:space-around;padding:0 20px;}"
+".kgfs-ctrl button{background:transparent;border:none;color:#fff;cursor:pointer;width:44px;height:44px;display:flex;align-items:center;justify-content:center;}"
+".kgfs-ctrl .mi{font-size:26px;}"
+".kgfs-ctrl .kgfs-play{width:58px;height:58px;border-radius:50%;background:#fff;color:#1a1a1a;box-shadow:0 6px 16px rgba(0,0,0,.4);}"
+".kgfs-ctrl .kgfs-play .mi{font-size:32px;color:#1a1a1a;}";
    document.head.appendChild(st);
  }
  function mobileCoverImg(track) {
    const c = coverSrc(track);
    return c ? ('<img src="' + c + '" alt="">') : "";
  }
  function mobilePageDiscover() {
    const m = M();
    const pool = (m.recommend && m.recommend.length) ? m.recommend : (m.library || []);
    m._discover = pool.slice(0, 30);
    let ch = "";
    const n = Math.min(10, pool.length);
    for (let i = 0; i < n; i++) {
      const t = pool[i];
      ch += '<div class="kg-ch-card" data-action="music-play" data-list="recommend" data-index="' + i + '">' +
        '<div class="kg-ch-cover">' + mobileCoverImg(t) + '<span class="kg-ch-cnt">' + (1000 + i) + '</span></div>' +
        '<div class="kg-ch-name">' + esc(t.title || "推荐频道") + '</div></div>';
    }
    if (!ch) ch = '<div class="kg-ch-card"><div class="kg-ch-cover" style="background:linear-gradient(135deg,#7C5CFF,#FF7A9A)"></div><div class="kg-ch-name">加载中…</div></div>';
    let nw = "";
    for (let i = 0; i < Math.min(8, pool.length); i++) {
      const t = pool[(i + 2) % Math.max(1, pool.length)];
      if (!t) continue;
      nw += '<div class="kg-new-card" data-action="music-play" data-list="recommend" data-index="' + i + '">' +
        '<div class="kg-new-cover">' + mobileCoverImg(t) + '</div>' +
        '<div class="kg-new-name">' + esc(t.title || "") + '</div></div>';
    }
    return '<div class="kg-page">' +
      '<div class="kg-top">' +
        '<div class="kg-tabs"><span class="on">发现</span><span>订阅</span></div>' +
        '<div class="kg-search" data-action="music-nav" data-page="search"><span class="mi">search</span><em>单曲/频道</em></div>' +
        '<button class="kg-avatar" data-action="music-nav" data-page="mine">我</button>' +
      '</div>' +
      '<div class="kg-radio">' +
        '<div class="kg-radio-cover"><span class="kg-r-av"></span><span class="kg-r-num">A 7.3万</span></div>' +
        '<div class="kg-radio-info"><div class="kg-r-sub">订阅频道Radio</div><div class="kg-r-name">流行风向标</div></div>' +
        '<button class="kg-radio-play" data-action="music-toggle"><span class="mi">play_arrow</span></button>' +
      '</div>' +
      '<div class="kg-sec"><div class="kg-sec-title">推荐频道<span>· 主题音乐安利</span><span class="kg-more"><span class="mi">chevron_right</span></span></div></div>' +
      '<div class="kg-ch-scroll">' + ch + '</div>' +
      '<div class="kg-together">一起听歌吗？<span class="kg-t-x">×</span></div>' +
      '<div class="kg-sec"><div class="kg-sec-title">宝藏推荐<span>· 根据你的口味推荐</span></div></div>' +
      '<div class="kg-ch-scroll">' + ch + '</div>' +
      '<div class="kg-new"><div class="kg-new-title"><span class="mi">bolt</span>概念新歌速递</div><div class="kg-new-scroll">' + (nw || ch) + '</div></div>' +
      '</div>';
  }
  function mobilePageMine() {
    const m = M();
    let plHtml = "";
    (m.playlists || []).slice(0, 5).forEach(function (pl, idx) {
      const n = (pl.tracks || []).length;
      plHtml += '<div class="kg-pl-row" data-action="music-nav" data-page="playlist" data-index="' + idx + '">' +
        '<div class="kg-pl-cover"><span class="mi">playlist_play</span></div>' +
        '<div class="kg-pl-info"><b>' + esc(pl.name || "未命名歌单") + '</b><em>' + n + ' 首歌曲</em></div>' +
        '<span class="mi" style="color:#C8C3D5">chevron_right</span></div>';
    });
    if (!plHtml) plHtml = '<div class="kg-pl-row"><div class="kg-pl-cover"><span class="mi">add</span></div><div class="kg-pl-info"><b>新建歌单</b><em>创建你的第一个歌单</em></div></div>';
    return '<div class="kg-page">' +
      '<div class="kg-mine-top">' +
        '<div class="kg-mine-user"><div class="kg-av">我</div><div><div class="kg-name">深聚用户<span class="kg-vip">邀请好友送VIP ›</span></div></div></div>' +
        '<div class="kg-mine-icons"><span class="mi">group</span><span class="mi">mail</span></div>' +
      '</div>' +
      '<div class="kg-cards2">' +
        '<div class="kg-card2 vip"><span class="mi">diamond</span><div><b>会员中心</b><em>会员有效期至2024</em></div></div>' +
        '<div class="kg-card2"><span class="mi">redeem</span><div><b>福利与活动</b><em>我的概念币：200</em></div></div>' +
      '</div>' +
      '<div class="kg-subtabs"><span class="on">音乐</span><span>故事</span><span>频道</span></div>' +
      '<div class="kg-grid4">' +
        '<div data-action="music-nav" data-page="liked"><span class="mi">favorite</span><b>收藏</b><em>' + m.liked.length + '</em></div>' +
        '<div data-action="music-nav" data-page="recent"><span class="mi">schedule</span><b>最近</b><em>' + m.recent.length + '</em></div>' +
        '<div><span class="mi">folder</span><b>本地</b><em>0</em></div>' +
        '<div><span class="mi">cloud</span><b>云盘</b><em>·</em></div>' +
      '</div>' +
      '<div class="kg-entries">' +
        '<div><span class="mi">headphones</span><span>听歌时光机</span><span class="mi">chevron_right</span></div>' +
        '<div><span class="mi">bar_chart</span><span>我的听歌排行</span><span class="mi">chevron_right</span></div>' +
      '</div>' +
      '<div class="kg-pl-sec"><span class="t">我创建的歌单</span><span class="kg-actions"><span class="mi">add</span><span class="mi">tune</span></span></div>' +
      '<div class="kg-pl-list">' + plHtml + '</div>' +
      '<div class="kg-import"><span>导入其他APP的歌单</span><span class="mi">chevron_right</span></div>' +
      '</div>';
  }
  function mobileFullscreenHtml() {
    const m = M();
    const t = m.current || {};
    const cov = coverSrc(t) || "";
    const dur = m.duration || 0;
    const pct = dur ? (m.progress / dur) * 100 : 0;
    const liked = m.liked.some(function (x) { return (x.id || x.title) === (t.id || t.title); });
    let lines = "";
    const li = m.lyricIndex < 0 ? 0 : m.lyricIndex;
    (m.lyrics || []).forEach(function (ln, i) {
      let inner = "";
      const ws = ln && ln.words;
      if (ws && ws.length) {
        for (let k = 0; k < ws.length; k++) {
          const w = ws[k];
          const ch = w.text ? w.text : "\u00A0";
          inner += '<span class="fs-word" data-t="' + (w.t || 0) + '" data-d="' + (w.d || 0) + '" data-ch="' + esc(ch) + '">' + esc(ch) + "</span>";
        }
      } else { inner = esc((ln && ln.text) || ""); }
      const tr = (ln && ln.translation) ? ('<div class="fs-translation">' + esc(ln.translation) + "</div>") : "";
      lines += '<div class="fs-line' + (i === li ? " active" : "") + '" data-li="' + i + '" style="font-size:' + (m.settings.lyricFont || 24) + 'px">' + inner + tr + "</div>";
    });
    if (!lines) lines = '<div class="fs-line active">暂无歌词</div>';
    const fs = m.settings.lyricFont || 24;
    const lineH = Math.round(fs * 1.45) + 36;
    const initTranslate = 220 - (li * lineH + lineH / 2);
    const mvBtn = (t && t.hasMv) ? '<span class="kgfs-q" data-action="music-toggle-mv">视频</span>' : '<span class="kgfs-q">视频</span>';
    return '<div class="kgfs">' +
      '<div class="kgfs-bg" style="' + (cov ? 'background-image:url(' + cov + ')' : '') + '"></div>' +
      '<div class="kgfs-mask"></div>' +
      '<div class="kgfs-top">' +
        '<button data-action="music-fullscreen"><span class="mi">expand_more</span></button>' +
        '<div class="kgfs-title">' + esc(t.title || "未在播放") + '</div>' +
        '<div class="kgfs-topr"><button data-action="music-cast"><span class="mi">cast</span></button><button data-action="music-share"><span class="mi">ios_share</span></button></div>' +
      '</div>' +
      '<div class="kgfs-artist">' + esc(t.artist || "") + '<button class="kgfs-follow">关注</button></div>' +
      '<div class="kgfs-qbar">' +
        '<span class="kgfs-q">标准 ▾</span>' + mvBtn +
        '<span class="kgfs-q on">3D丽音</span><span class="kgfs-q">封面 ▾</span><span class="kgfs-q">竖屏MV</span>' +
      '</div>' +
      '<div class="kgfs-lyric"><div class="fs-lyric-viewport"><div class="fs-lyric-inner" id="kam-fs-lyrics" style="transform:translateY(' + initTranslate + 'px)">' + lines + '</div></div></div>' +
      '<div class="kgfs-tools">' +
        '<button><span class="mi">lyrics</span><em>词</em></button>' +
        '<button data-action="music-karaoke"><span class="mi">mic</span><em>K</em></button>' +
        '<button data-action="music-like" class="' + (liked ? "on" : "") + '"><span class="mi">' + (liked ? "favorite" : "favorite_border") + '</span></button>' +
        '<button data-action="music-comment"><span class="mi">comment</span><em>5w</em></button>' +
        '<button data-action="music-menu-download"><span class="mi">download</span></button>' +
        '<button data-action="music-menu"><span class="mi">more_horiz</span></button>' +
      '</div>' +
      '<div class="kgfs-prog"><span>' + mmss(m.progress) + '</span><div class="bar" data-role="fs-prog"><div class="fill" data-role="fs-fill" style="width:' + pct + '%"></div></div><span>' + mmss(m.duration) + '</span><span class="kgfs-speed">倍速</span></div>' +
      '<div class="kgfs-ctrl">' +
        '<button data-action="music-cyclemode" title="' + modeLabel() + '"><span class="mi">' + modeIcon() + '</span></button>' +
        '<button data-action="music-prev"><span class="mi">skip_previous</span></button>' +
        '<button class="kgfs-play" data-action="music-toggle"><span class="mi">' + (m.playing ? "pause" : "play_arrow") + '</span></button>' +
        '<button data-action="music-next"><span class="mi">skip_next</span></button>' +
        '<button data-action="music-menu"><span class="mi">queue_music</span></button>' +
      '</div>' +
      '</div>';
  }

  function injectMvStyles() {
    if (document.getElementById("kam-mv-style")) return;
    const st = document.createElement("style"); st.id = "kam-mv-style";
    st.textContent = ".kam-badge.mv{background:#0d8ff0;color:#fff;}" +
      ".mv-btn{min-width:34px;padding:0 8px;border-radius:8px;border:1px solid rgba(13,143,240,.35);background:rgba(13,143,240,.08);color:#0d8ff0;font-size:12px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:.15s;}" +
      ".mv-btn:hover{background:rgba(13,143,240,.16);}" +
      ".mv-btn.on{background:#0d8ff0;color:#fff;border-color:#0d8ff0;}" +
      ".fs-cover video{width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;pointer-events:auto;}" +
      ".fs-cover{background:#000;overflow:hidden;}" +
      ".kam-fs .fs-mv-stage{grid-template-columns:1fr !important;padding:0 !important;height:calc(100% - 130px) !important;align-items:stretch !important;}" +
      ".kam-fs .fs-mv{position:absolute;inset:0;background:#000;overflow:hidden;}" +
      ".kam-fs .fs-mv video{width:100%;height:100%;object-fit:contain;display:block;}" +
      ".kam-fs .fs-mv-overlay{position:absolute;left:0;right:0;bottom:0;padding:16px 36px 26px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.72));display:flex;flex-direction:column;gap:10px;z-index:3;}" +
      ".kam-fs .fs-mv-overlay .fs-mv-meta .t{font-size:18px;font-weight:800;color:#fff;}" +
      ".kam-fs .fs-mv-overlay .fs-mv-meta .ar{font-size:12px;color:rgba(255,255,255,.65);margin-top:3px;}" +
      ".kam-fs .fs-mv-overlay .fs-prog{max-width:none;}" +
      ".kam-fs .fs-mv-overlay .fs-prog .bar{background:rgba(255,255,255,.22);}" +
      ".kam-fs .fs-mv-overlay .fs-ctrl{margin-top:0;}" +
      ".row-mv{border:none;background:transparent;color:#0d8ff0;cursor:pointer;padding:4px 6px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;margin-right:4px;vertical-align:middle;}" +
      ".row-mv:hover{background:rgba(13,143,240,.1);}" +
      ".row-mv .mi{font-size:18px;}" +
      ".kam-fs.is-mv .fs-bg,.kam-fs.is-mv .fs-mask{display:none;}" +
      ".kam-fs.is-mv .fs-topbar{position:absolute;top:0;left:0;right:0;z-index:5;background:linear-gradient(180deg,rgba(0,0,0,.6),rgba(0,0,0,0));padding:14px 24px 28px;transition:opacity .28s;}" +
      ".kam-fs.is-mv .fs-mv-stage{position:absolute;inset:0;grid-template-columns:1fr !important;padding:0 !important;height:100% !important;align-items:stretch !important;}" +
      ".kam-fs.is-mv .fs-mv{position:absolute;inset:0;background:#000;overflow:hidden;z-index:1;}" +
      ".kam-fs.is-mv .fs-mv video{width:100%;height:100%;object-fit:contain;display:block;}" +
      ".kam-fs.is-mv .fs-mv-hit{position:absolute;inset:0;z-index:2;cursor:pointer;background:transparent;}" +
      ".kam-fs.is-mv .fs-mv-overlay{position:absolute;left:0;right:0;bottom:0;z-index:5;transition:opacity .28s;}" +
      ".kam-fs.is-mv:not(.mv-ctrl-on) .fs-topbar{opacity:0;pointer-events:none;}" +
      ".kam-fs.is-mv:not(.mv-ctrl-on) .fs-mv-overlay{opacity:0;pointer-events:none;}" +
      ".kam-fs.is-mv:not(.mv-ctrl-on) .fs-mv-hit{cursor:none;}";
    document.head.appendChild(st);
  }
  function resumeAudioCtx() { if (audioCtx && audioCtx.state === "suspended") { try { audioCtx.resume(); } catch (e) {} } }

  /* ===================== 数据加载 ===================== */
  async function kamFetch(url) {
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.json();
  }
  async function loadLibrary(force) {
    const m = M();
    if (m.library.length && !force) return;
    m.loading.library = true; render();
    try {
      const d = await kamFetch("/api/kam/library");
      m.library = Array.isArray(d.tracks) ? d.tracks : [];
    } catch (e) { m.library = []; }
    m.loading.library = false; render();
  }
  async function loadRecommend(force) {
    const m = M();
    if (m.recommend.length && !force) return;
    m.loading.recommend = true; render();
    try {
      const d = await kamFetch("/api/kam/recommend");
      m.recommend = Array.isArray(d.tracks) ? d.tracks : [];
    } catch (e) { m.recommend = []; }
    m.loading.recommend = false; render();
  }
  async function loadHistory() {
    const m = M();
    m.loading.history = true; render();
    try {
      const d = await kamFetch("/api/kam/history");
      m.history = Array.isArray(d.tracks) ? d.tracks : [];
    } catch (e) { m.history = []; }
    m.loading.history = false; render();
  }
  async function doSearch() {
    const m = M();
    const kw = (m.query || "").trim();
    if (!kw) { m.results = []; render(); return; }
    m.page = "search";
    m.searchLoading = true; m.searchError = ""; render();
    try {
      const d = await kamFetch("/api/kam/search?q=" + encodeURIComponent(kw) + "&type=" + encodeURIComponent(m.searchType) + "&limit=50");
      m.results = Array.isArray(d.tracks) ? d.tracks : [];
    } catch (e) { m.searchError = e.message || "搜索失败"; m.results = []; }
    m.searchLoading = false; render();
  }
  async function getLyrics(track) {
    if (!track) return;
    const reqV = playRequestVersion;
    try {
      const params = new URLSearchParams();
      if (track.id) params.set("id", track.id);
      if (track.hash) params.set("hash", track.hash);
      if (track.audioId) params.set("audio_id", track.audioId);
      if (track.title) params.set("title", track.title);
      if (track.artist) params.set("artist", track.artist);
      const d = await kamFetch("/api/kam/lyrics?" + params.toString());
      const m = M();
      if (reqV !== playRequestVersion || m.current !== track) return;
      m.lyrics = Array.isArray(d.lyrics) ? d.lyrics : [];
      m.lyricIndex = -1;
      if (m.fullscreen) render();
    } catch (e) {
      const m = M();
      if (reqV === playRequestVersion && m.current === track) { m.lyrics = []; if (m.fullscreen) render(); }
    }
  }

  /* ===================== 播放控制 ===================== */
  function commitPlayback(reqV) {
    if (reqV !== playRequestVersion) return;
    const track = pendingTrack;
    if (!track) return;
    const m = M();
    m.current = track;
    m.playing = audio ? !audio.paused : true;
    m.pending = null; pendingTrack = null;
    m.progress = 0; m.duration = (audio && audio.duration) || 0; m.buffered = 0;
    m.lyrics = []; m.lyricIndex = -1;
    if (m.karaoke && m.karaoke.active) { m.karaoke.score = 0; m.karaoke.total = 0; m.karaoke.count = 0; m.karaoke.lineTotal = 0; m.karaoke.lineCount = 0; m.karaoke.lineScore = 0; m.karaoke.finalScore = 0; }
    resolving = false;
    if (track.kind !== "work") getLyrics(track);
    pushRecent(track);
    render(); paint();
  }
  function playTrack(track, list, index) {
    if (!track) return;
    const m = M();
    const reqV = ++playRequestVersion;
    if (Array.isArray(list)) { m.queue = list.slice(); m.queueIndex = (typeof index === "number") ? index : 0; }
    else { m.queue = [track]; m.queueIndex = 0; }
    pendingTrack = track; pendingReqV = reqV;
    m.pending = track;
    resolving = true;
    if (m.current) m.playing = false;
    if (video) { try { video.pause(); } catch (e) {} }
    fetchMv(track);
    const a = ensureAudio();
    try { a.pause(); } catch (e) {}
    render();
    const onReady = function (srcUrl) {
      if (reqV !== playRequestVersion) return;
      try { a.currentTime = 0; } catch (e) {}
      a.src = srcUrl;
      resumeAudioCtx();
      a.play().then(function () {
        if (reqV !== playRequestVersion) return;
        if (pendingTrack) commitPlayback(reqV);
      }).catch(function () {
        if (reqV !== playRequestVersion) return;
        if (pendingTrack) commitPlayback(reqV);
        const mm = M(); mm.playing = false; toast("点击播放按钮开始"); paint(); render();
      });
    };
    if (track.playUrl) { onReady(track.playUrl); return; }
    const params = new URLSearchParams();
    if (track.id) params.set("id", track.id);
    if (track.hash) params.set("hash", track.hash);
    if (track.audioId) params.set("audio_id", track.audioId);
    if (track.title) params.set("title", track.title);
    if (track.artist) params.set("artist", track.artist);
    fetch("/api/kam/url?" + params.toString(), { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (info) {
        if (reqV !== playRequestVersion) return;
        const url = (info && info.url) ? String(info.url) : "";
        if (!url) throw new Error("无可用播放地址");
        if (info.quality) m.quality = info.quality;
        const finalUrl = /^https?:\/\//i.test(url)
          ? ("/api/music/proxy?url=" + encodeURIComponent(url) + "&name=" + encodeURIComponent(track.title || "song"))
          : url;
        onReady(finalUrl);
      })
      .catch(function (e) {
        if (reqV !== playRequestVersion) return;
        resolving = false; m.playing = false; m.pending = null; pendingTrack = null;
        toast("解析失败：" + (e.message || "")); paint(); render();
      });
  }
  function pushRecent(track) {
    const m = M();
    const id = track.id || track.title;
    m.recent = m.recent.filter(function (t) { return (t.id || t.title) !== id; });
    m.recent.unshift(track);
    if (m.recent.length > 100) m.recent = m.recent.slice(0, 100);
  }
  function togglePlay() {
    const m = M();
    const a = media();
    if (!m.current) { if (m.queue.length) playTrack(m.queue[0], m.queue, 0); return; }
    if (a.paused) { resumeAudioCtx(); a.play().then(function () { m.playing = true; paint(); }).catch(function () {}); }
    else { a.pause(); m.playing = false; paint(); }
  }
  function next(auto) {
    const m = M();
    if (!m.queue.length) return;
    let idx;
    if (m.mode === "random") { idx = Math.floor(Math.random() * m.queue.length); if (m.queue.length > 1 && idx === m.queueIndex) idx = (idx + 1) % m.queue.length; }
    else { idx = m.queueIndex + 1; if (idx >= m.queue.length) { if (auto && m.mode !== "loop") { m.playing = false; if (audio) audio.pause(); paint(); render(); return; } idx = 0; } }
    playTrack(m.queue[idx], m.queue, idx);
  }
  function prev() {
    const m = M();
    if (!m.queue.length) return;
    let idx = m.queueIndex - 1;
    if (idx < 0) idx = m.queue.length - 1;
    playTrack(m.queue[idx], m.queue, idx);
  }
  function seekTo(t) { const a = media(); const m = M(); try { a.currentTime = t; m.progress = t; } catch (e) {} paint(); }
  function setVolume(v) { const m = M(); m.volume = Math.max(0, Math.min(1, v)); m.muted = m.volume === 0; const a = ensureAudio(); if (a) a.volume = m.muted ? 0 : m.volume; if (video) video.volume = m.muted ? 0 : m.volume; paint(); }
  function toggleMute() { const m = M(); m.muted = !m.muted; const a = ensureAudio(); if (a) a.volume = m.muted ? 0 : m.volume; if (video) video.volume = m.muted ? 0 : m.volume; paint(); }
  function cycleMode() { const m = M(); const order = ["order", "loop", "single", "random"]; m.mode = order[(order.indexOf(m.mode) + 1) % order.length]; paint(); }
  function modeLabel() { const m = M(); return ({ order: "顺序", loop: "列表循环", single: "单曲循环", random: "随机" })[m.mode] || "顺序"; }
  function modeIcon() { const m = M(); return ({ order: "repeat", loop: "repeat", single: "repeat_one", random: "shuffle" })[m.mode] || "repeat"; }
  function toggleFullscreen() { const m = M(); m.fullscreen = !m.fullscreen; m.menuOpen = false; if (m.fullscreen) startRaf(); else stopRaf(); render(); }

  /* ===================== 渲染 ===================== */
  function todayStr() {
    const d = new Date();
    const w = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"][d.getDay()];
    return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日 " + w;
  }
  function isPending(t) { const m = M(); if (!m.pending || !t) return false; const p = m.pending; return p === t || ((p.id || p.hash) && ((p.id && p.id === t.id) || (p.hash && p.hash === t.hash))); }
  function isCurrent(t) {
    const m = M(); if (!m.current || !t) return false;
    return (m.current.id && m.current.id === t.id) || ((m.current.hash || m.current.songKey) && (m.current.hash === t.hash || m.current.songKey === t.songKey));
  }
  function songRowHtml(t, i, listName) {
    const cur = isCurrent(t);
    const m = M();
    const cov = coverSrc(t);
    const covInner = cov ? ('<img src="' + cov + '" alt="">') : ('<div class="ph">' + mi("music_note") + "</div>");
    const pend = isPending(t);
    const badges = (t.vip ? '<span class="kam-badge vip">VIP</span>' : "") + ((t.hasMv || t.mvHash) ? '<span class="kam-badge mv">MV</span>' : "") + (t.quality ? qualityBadge(t.quality) : "") + (pend ? '<span class="kam-badge src">加载中</span>' : "");
    const mvAct = (t.hasMv || t.mvHash) ? ('<button class="row-mv" data-action="music-play-mv" data-list="' + esc(listName) + '" data-index="' + i + '" title="播放 MV">' + mi("videocam") + '</button>') : '';
    const idxCol = pend
      ? ('<span class="s-idx kam-spin">' + mi("progress_activity") + "</span>")
      : (cur && m.playing
        ? ('<span class="s-idx">' + mi("graphic_eq") + "</span>")
        : ('<span class="s-idx">' + (i + 1) + "</span>"));
    const overlayIcon = pend ? mi("hourglass_top") : (cur && m.playing ? mi("pause") : mi("play_arrow"));
    return '<div class="kam-srow' + (cur ? " playing" : "") + '" data-action="music-play" data-list="' + esc(listName) + '" data-index="' + i + '">' +
      idxCol +
      '<div class="s-main"><div class="kam-cov">' + covInner + '<div class="play-overlay">' + overlayIcon + "</div></div>" +
      '<div class="kam-stext"><div class="s-title">' + esc(t.title || "未知歌曲") + badges + '</div><div class="s-artist">' + esc(t.artist || "未知歌手") + "</div></div></div>" +
      '<div class="s-album">' + esc(t.album || "-") + "</div>" +
      '<div class="s-dur">' + mvAct + mmss(t.duration) + "</div></div>";
  }
  function songListHtml(tracks, listName, emptyText) {
    if (!tracks || !tracks.length) return '<div class="kam-empty">' + esc(emptyText || "暂无歌曲") + "</div>";
    let rows = "";
    for (let i = 0; i < tracks.length; i++) rows += songRowHtml(tracks[i], i, listName);
    return '<div class="kam-list"><div class="kam-list-head"><span class="h-idx">#</span><span>标题</span><span class="h-album">专辑</span><span style="text-align:right">时长</span></div>' + rows + "</div>";
  }
  function workDateStr(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function workRowHtml(w, i) {
    const m = M();
    const cur = m.current && m.current.kind === "work" && m.current.id === w.id;
    const cov = coverSrc(w);
    const covInner = cov ? ('<img src="' + cov + '" alt="">') : ('<div class="ph">' + mi("mic") + "</div>");
    const overlayIcon = cur && m.playing ? mi("pause") : mi("play_arrow");
    const shortBadge = w.shortCode ? '<span class="kam-badge src">' + esc(w.shortCode) + "</span>" : '<span class="kam-badge src">作品</span>';
    return '<div class="kam-srow' + (cur ? " playing" : "") + '" data-action="music-work-play" data-index="' + i + '">' +
      '<span class="s-idx">' + (cur && m.playing ? mi("graphic_eq") : (i + 1)) + "</span>" +
      '<div class="s-main"><div class="kam-cov">' + covInner + '<div class="play-overlay">' + overlayIcon + "</div></div>" +
      '<div class="kam-stext"><div class="s-title">' + esc(w.song || "未知歌曲") + shortBadge + '</div><div class="s-artist">' + esc(w.artist || "") + ' · ' + (w.score || 0) + '分' + (workDateStr(w.createdAt) ? ' · ' + workDateStr(w.createdAt) : "") + "</div></div></div>" +
      '<div class="s-album">' + mmss(w.duration) + "</div>" +
      '<div class="s-dur"><button class="row-act" data-action="music-work-share" data-index="' + i + '" title="转发/短链">' + mi("share") + '</button></div></div>';
  }
  async function loadWorks(force) {
    const m = M();
    if (m.works.length && !force) return;
    m.loading.works = true; render();
    try { const d = await kamFetch("/api/karaoke/works"); m.works = Array.isArray(d.works) ? d.works : []; }
    catch (e) { m.works = []; }
    m.loading.works = false; render();
  }
  function pageWorks() {
    const m = M();
    let h = '<div class="kam-h1">我的作品</div><div class="kam-cap">你演唱并保存的 K 歌作品 · 生成专属深聚短链，转发给深聚好友</div>';
    if (m.loading.works) h += '<div class="kam-empty">加载中…</div>';
    else if (!m.works.length) h += '<div class="kam-empty">还没有作品，唱一首歌后点「保存作品」吧</div>';
    else {
      let rows = "";
      for (let i = 0; i < m.works.length; i++) rows += workRowHtml(m.works[i], i);
      h += '<div class="kam-list"><div class="kam-list-head"><span class="h-idx">#</span><span>作品</span><span class="h-album">时长</span><span style="text-align:right">转发</span></div>' + rows + "</div>";
    }
    return h;
  }

  function navHtml() {
    const m = M();
    const items = [
      { key: "recommend", label: "每日推荐", icon: "auto_awesome" },
      { key: "discover", label: "探索发现", icon: "explore" },
      { key: "search", label: "搜索", icon: "search" },
      { key: "library", label: "本地音乐", icon: "library_music" },
      { key: "history", label: "播放历史", icon: "history" }
    ];
    let h = '<div class="kam-side">';
    h += '<div class="kam-logo">' + mi("music_note") + "酷狗</div>";
    h += '<div class="kam-nav">';
    items.forEach(function (it) {
      h += '<div class="kam-nav-item' + (m.page === it.key ? " active" : "") + '" data-action="music-nav" data-page="' + it.key + '">' + mi(it.icon) + esc(it.label) + "</div>";
    });
    h += '<div class="kam-nav-sep"></div>';
    h += '<div class="kam-nav-title">我的音乐</div>';
    h += '<div class="kam-nav-item' + (m.page === "liked" ? " active" : "") + '" data-action="music-nav" data-page="liked">' + mi("favorite") + "我喜欢</div>";
    h += '<div class="kam-nav-item' + (m.page === "playlists" ? " active" : "") + '" data-action="music-nav" data-page="playlists">' + mi("playlist_play") + "我的歌单</div>";
    h += '<div class="kam-nav-item' + (m.page === "recent" ? " active" : "") + '" data-action="music-nav" data-page="recent">' + mi("schedule") + "最近播放</div>";
    h += '<div class="kam-nav-item' + (m.page === "works" ? " active" : "") + '" data-action="music-nav" data-page="works">' + mi("mic") + "我的作品</div>";
    h += '<div class="kam-nav-sep"></div>';
    h += '<div class="kam-nav-item' + (m.page === "settings" ? " active" : "") + '" data-action="music-nav" data-page="settings">' + mi("settings") + "设置</div>";
    h += "</div></div>";
    return h;
  }
  function topbarHtml() {
    const m = M();
    return '<div class="kam-topbar">' +
      '<button class="kam-iconbtn kam-back-btn" data-action="music-close" title="返回">' + mi("chevron_left") + '</button>' +
      '<div class="kam-search">' + mi("search") + '<input class="kam-search-input" type="text" placeholder="搜索歌曲、歌手、专辑" value="' + esc(m.query) + '"></div>' +
      '<div class="kam-top-right">' +
      '<button class="kam-iconbtn" data-action="music-nav" data-page="search" title="搜索">' + mi("search") + "</button>" +
      '<button class="kam-iconbtn" data-action="music-nav" data-page="settings" title="设置">' + mi("settings") + "</button>" +
      '<div class="kam-avatar" title="我的">我</div>' +
      "</div></div>";
  }

  function pageRecommend() {
    const m = M();
    let h = '<div class="kam-h1">每日推荐</div><div class="kam-cap">' + todayStr() + " · 根据你的收听偏好推荐</div>";
    h += '<div class="kam-banner">' + mi("auto_awesome") + '<div class="bt">每日推荐</div><div class="bs">为你精挑细选 ' + (m.recommend.length || 30) + ' 首好歌</div></div>';
    h += '<div class="kam-h2">推荐歌曲</div>';
    if (m.loading.recommend) h += '<div class="kam-empty">加载中…</div>';
    else h += songListHtml(m.recommend, "recommend", "暂无推荐，先去搜索听听歌吧");
    return h;
  }
  function pageDiscover() {
    const m = M();
    const pool = (m.recommend && m.recommend.length) ? m.recommend : m.library;
    let cards = "";
    for (let i = 0; i < Math.min(12, pool.length); i++) {
      const t = pool[i]; const cov = coverSrc(t);
      cards += '<div class="kam-card" data-action="music-play" data-list="discover" data-index="' + i + '">' +
        '<div class="cc-cover">' + (cov ? ('<img src="' + cov + '" alt="">') : "") + '</div>' +
        '<div class="cc-body"><div class="cc-title">' + esc(t.title || "") + '</div><div class="cc-sub">' + esc(t.artist || "") + "</div></div></div>";
    }
    // store discover list
    m._discover = pool.slice(0, 12);
    let h = '<div class="kam-h1">探索发现</div><div class="kam-cap">发现更多好音乐</div>';
    h += '<div class="kam-h2">热门推荐</div>';
    h += '<div class="kam-cards">' + (cards || '<div class="kam-empty">暂无内容</div>') + "</div>";
    return h;
  }
  function pageLibrary() {
    const m = M();
    let h = '<div class="kam-h1">本地音乐</div><div class="kam-cap">共 ' + m.library.length + ' 首 · 来自本机酷狗客户端</div>';
    if (m.loading.library) h += '<div class="kam-empty">加载中…</div>';
    else h += songListHtml(m.library, "library", "本地音乐库为空");
    return h;
  }
  function pageHistory() {
    const m = M();
    let h = '<div class="kam-h1">播放历史</div><div class="kam-cap">最近听过的歌曲</div>';
    if (m.loading.history) h += '<div class="kam-empty">加载中…</div>';
    else h += songListHtml(m.history, "history", "暂无播放记录");
    return h;
  }
  function pageSearch() {
    const m = M();
    let h = '<div class="kam-h1">搜索</div>';
    if (m.query) h += '<div class="kam-cap">关键词：' + esc(m.query) + " · 找到 " + m.results.length + " 首</div>";
    else h += '<div class="kam-cap">在上方搜索框输入歌曲、歌手或专辑名</div>';
    h += '<div class="kam-seg">';
    [["song", "单曲"], ["singer", "歌手"], ["album", "专辑"]].forEach(function (s) {
      h += '<button class="' + (m.searchType === s[0] ? "on" : "") + '" data-action="music-searchtype" data-type="' + s[0] + '">' + s[1] + "</button>";
    });
    h += "</div>";
    if (m.searchLoading) h += '<div class="kam-empty">搜索中…</div>';
    else if (m.searchError) h += '<div class="kam-empty">搜索失败：' + esc(m.searchError) + "</div>";
    else h += songListHtml(m.results, "results", m.query ? "没有找到相关歌曲" : "输入关键词开始搜索");
    return h;
  }
  function pageLiked() {
    const m = M();
    let h = '<div class="kam-h1">我喜欢</div><div class="kam-cap">共 ' + m.liked.length + ' 首</div>';
    h += songListHtml(m.liked, "liked", "还没有喜欢的歌曲，点击歌曲旁的爱心收藏");
    return h;
  }
  function pageRecent() {
    const m = M();
    let h = '<div class="kam-h1">最近播放</div><div class="kam-cap">共 ' + m.recent.length + ' 首</div>';
    h += songListHtml(m.recent, "recent", "暂无最近播放记录");
    return h;
  }
  function pagePlaylists() {
    const m = M();
    let h = '<div class="kam-h1">我的歌单</div><div class="kam-cap">' + m.playlists.length + ' 个歌单</div>';
    h += '<div style="margin-bottom:14px"><button class="kam-btn" data-action="music-newplaylist">' + mi("add") + " 新建歌单</button></div>";
    if (!m.playlists.length) h += '<div class="kam-empty">还没有歌单，点击上方新建</div>';
    m.playlists.forEach(function (pl, idx) {
      const n = (pl.tracks || []).length;
      h += '<div class="kam-pl-row" data-action="music-openplaylist" data-index="' + idx + '">' +
        '<div class="p-cover">' + mi("playlist_play") + '</div>' +
        '<div class="p-info"><div class="p-name">' + esc(pl.name || "未命名歌单") + '</div><div class="p-meta">' + n + ' 首歌曲</div></div>' +
        '<button class="kam-iconbtn" data-action="music-delplaylist" data-index="' + idx + '" title="删除">' + mi("delete") + "</button>" +
        "</div>";
    });
    return h;
  }
  function pagePlaylistDetail() {
    const m = M(); const pl = m.activePlaylist;
    if (!pl) return pagePlaylists();
    let h = '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><button class="kam-iconbtn" data-action="music-nav" data-page="playlists">' + mi("chevron_left") + "</button><div>";
    h += '<div class="kam-h1" style="margin:0">' + esc(pl.name) + '</div>';
    h += '<div class="kam-cap">' + (pl.tracks || []).length + ' 首歌曲</div></div></div>';
    h += songListHtml(pl.tracks || [], "active", "歌单为空，去搜索页添加歌曲");
    return h;
  }
  function pageSettings() {
    const m = M();
    let h = '<div class="kam-h1">设置</div><div class="kam-cap">个性化你的音乐体验</div>';
    h += '<div class="kam-set-row"><span class="lb">主题外观</span><span class="kam-badge q320">浅色</span></div>';
    h += '<div class="kam-set-row"><span class="lb">歌词字号</span><span><button class="kam-btn ghost" data-action="music-setting" data-k="lyricFont" data-v="-2">A-</button> ' + m.settings.lyricFont + 'px <button class="kam-btn ghost" data-action="music-setting" data-k="lyricFont" data-v="2">A+</button></span></div>';
    h += '<div class="kam-set-row"><span class="lb">播放音质</span><span class="kam-badge q320">' + esc(m.quality || "320k") + '</span></div>';
    h += '<div class="kam-set-row"><span class="lb">播放模式</span><span class="kam-btn ghost" data-action="music-cyclemode">' + modeLabel() + "</span></div>";
    h += '<div class="kam-set-row"><span class="lb">清除本地缓存</span><button class="kam-btn danger" data-action="music-cleardata">清除</button></div>';
    h += '<div class="kam-set-row"><span class="lb">关于</span><span style="font-size:12px;color:#8B93A7">深聚音乐 · 复刻 KugouAvaloniaPlayer</span></div>';
    return h;
  }
  function contentHtml() {
    const m = M();
    if (window.APP_MODE === "mobile") {
      let body = "";
      if (m.page === "recommend" || m.page === "discover") body = mobilePageDiscover();
      else if (m.page === "mine") body = mobilePageMine();
      else if (m.page === "search") body = '<div class="kg-page" style="padding-top:10px">' +
        '<div class="kg-search" style="margin-bottom:10px"><span class="mi">search</span><input class="kam-search-input" type="text" placeholder="搜索歌曲、歌手、专辑" value="' + esc(m.query) + '" style="flex:1;background:transparent;border:none;outline:none;font-size:13px;color:#1B1B2F;"></div>' +
        pageSearch() + '</div>';
      else {
        const map = { liked: pageLiked, recent: pageRecent, playlists: pagePlaylists, playlist: pagePlaylistDetail, settings: pageSettings, library: pageLibrary, history: pageHistory };
        const fn = map[m.page] || pageLiked;
        body = '<div class="kg-page" style="padding-top:10px"><button class="kam-iconbtn" data-action="music-nav" data-page="mine" style="margin-bottom:6px"><span class="mi">chevron_left</span></button>' + fn() + '</div>';
      }
      return '<div class="kam-content" id="kam-content">' + body + "</div>";
    }
    const map = { recommend: pageRecommend, discover: pageDiscover, library: pageLibrary, history: pageHistory, search: pageSearch, liked: pageLiked, recent: pageRecent, works: pageWorks, playlists: pagePlaylists, playlist: pagePlaylistDetail, settings: pageSettings };
    const fn = map[m.page] || pageRecommend;
    return '<div class="kam-content" id="kam-content">' + fn() + "</div>";
  }

  function bottomBarHtml() {
    const m = M();
    const t = m.current;
    const left = t
      ? ('<div class="b-cov" data-action="music-fullscreen">' + (coverSrc(t) ? ('<img src="' + coverSrc(t) + '" alt="">') : mi("music_note")) + '</div>' +
         '<div class="b-info"><div class="b-title">' + esc(t.title || "未播放") + '</div><div class="b-artist">' + esc(t.artist || "") + '</div></div>')
      : ('<div class="b-cov">' + mi("music_note") + '</div><div class="b-info"><div class="b-title">未在播放</div><div class="b-artist">选择一首歌开始</div></div>');
    const liked = t && m.liked.some(function (x) { return (x.id || x.title) === (t.id || t.title); });
    return '<div class="kam-bar">' +
      '<div class="b-left">' + left + "</div>" +
      '<div class="b-center">' +
        '<div class="b-ctrl">' +
          '<button data-action="music-cyclemode" title="' + modeLabel() + '">' + mi(modeIcon()) + "</button>" +
          '<button data-action="music-prev" title="上一首">' + mi("skip_previous") + "</button>" +
          '<button class="play-btn" data-action="music-toggle" title="播放/暂停">' + mi(m.playing ? "pause" : "play_arrow") + "</button>" +
          '<button data-action="music-next" title="下一首">' + mi("skip_next") + "</button>" +
          '<button data-action="music-fullscreen" title="全屏歌词">' + mi("lyrics") + "</button>" +
        "</div>" +
        '<div class="kam-progress" data-role="progress"><div class="track"><div class="buf" data-role="buf"></div><div class="fill" data-role="fill"></div></div><div class="knob" data-role="knob"></div></div>' +
        '<div class="b-times"><span data-role="cur">' + mmss(m.progress) + '</span><span data-role="tot">' + mmss(m.duration) + "</span></div>" +
      "</div>" +
      '<div class="b-right">' +
        (t && m.mvAvailable ? ('<button class="mv-btn' + (m.mvPlaying ? ' on' : '') + '" data-action="music-toggle-mv" title="' + (m.mvPlaying ? '返回音频' : '观看 MV') + '">MV</button>') : '') +
        '<button data-action="music-like" title="喜欢">' + mi(liked ? "favorite" : "favorite_border") + "</button>" +
        '<button data-action="music-toggle" class="q-label" title="音质">' + esc(m.quality || "320k") + "</button>" +
        '<button data-action="music-mute" title="静音">' + mi(m.muted ? "volume_off" : "volume_up") + "</button>" +
        '<div class="kam-vol" data-role="volume"><div class="track"><div class="fill" data-role="volfill"></div></div></div>' +
        '<button data-action="music-karaoke" title="K歌/去人声" class="' + (m.karaoke && m.karaoke.active ? "on" : "") + '">' + mi(m.karaoke && m.karaoke.active ? "graphic_eq" : "mic") + '</button>' +
        '<button data-action="music-fullscreen" title="全屏">' + mi("fullscreen") + "</button>" +
      "</div>" +
      "</div>";
  }
  function fullscreenHtml() {
    const m = M();
    if (window.APP_MODE === "mobile") return mobileFullscreenHtml();
    const t = m.current || {};
    const cov = coverSrc(t) || "";
    const dur = m.duration || 0;
    const pct = dur ? (m.progress / dur) * 100 : 0;
    const liked = m.liked.some(function (x) { return (x.id || x.title) === (t.id || t.title); });
    let lines = "";
    const li = m.lyricIndex < 0 ? 0 : m.lyricIndex;
    (m.lyrics || []).forEach(function (ln, i) {
      let inner = "";
      const ws = ln && ln.words;
      if (ws && ws.length) {
        for (let k = 0; k < ws.length; k++) {
          const w = ws[k];
          const ch = w.text ? w.text : "\u00A0";
          inner += '<span class="fs-word" data-t="' + (w.t || 0) + '" data-d="' + (w.d || 0) + '" data-ch="' + esc(ch) + '">' + esc(ch) + "</span>";
        }
      } else {
        inner = esc((ln && ln.text) || "");
      }
      const tr = (ln && ln.translation) ? ('<div class="fs-translation">' + esc(ln.translation) + "</div>") : "";
      lines += '<div class="fs-line' + (i === li ? " active" : "") + '" data-li="' + i + '" style="font-size:' + (m.settings.lyricFont || 26) + 'px">' + inner + tr + "</div>";
    });
    if (!lines) lines = '<div class="fs-line active">暂无歌词</div>';
    const fs = m.settings.lyricFont || 26;
    const lineH = Math.round(fs * 1.4) + 44, vpHeight = 440;
    const initTranslate = vpHeight * 0.34 - (li * lineH + lineH / 2);
    let bars = "";
    for (let i = 0; i < 64; i++) bars += '<span data-role="wave-bar" style="height:8%"></span>';
    let menuHtml = "";
    if (m.menuOpen) {
      menuHtml = '<div class="fs-menu" data-role="fs-menu">' +
        '<div class="fs-menu-item" data-action="music-menu-add">' + mi("playlist_add") + '添加到歌单</div>' +
        '<div class="fs-menu-item" data-action="music-menu-download">' + mi("download") + '下载到本地</div>' +
        '<div class="fs-menu-item" data-action="music-menu-share">' + mi("share") + '分享歌曲</div>' +
        '<div class="fs-menu-item" data-action="music-karaoke">' + mi((m.karaoke && m.karaoke.active) ? "stop" : "mic") + ((m.karaoke && m.karaoke.active) ? '关闭K歌' : 'K歌·去人声·实时计分') + '</div>' +
        '<div class="fs-menu-item" data-action="music-kshare">' + mi("ios_share") + '分享K歌成绩给好友</div>' +
        '<div class="fs-menu-sep"></div>' +
        '<div class="fs-menu-sub">' + mi("text_fields") + '歌词</div>' +
        '<div class="fs-menu-item" data-action="music-menu-offset" data-d="-0.5">' + mi("fast_rewind") + '歌词提前 0.5 秒</div>' +
        '<div class="fs-menu-item" data-action="music-menu-offset" data-d="0.5">' + mi("fast_forward") + '歌词延后 0.5 秒</div>' +
        '<div class="fs-menu-item" data-action="music-menu-offset" data-d="0">' + mi("restart_alt") + '重置歌词偏移</div>' +
        '<div class="fs-menu-sep"></div>' +
        '<div class="fs-menu-sub">' + mi("speed") + '播放速度（' + (m.speed || 1).toFixed(2) + 'x）</div>' +
        '<div class="fs-menu-item" data-action="music-menu-speed" data-d="-0.25">' + mi("remove") + '减速 0.25x</div>' +
        '<div class="fs-menu-item" data-action="music-menu-speed" data-d="0.25">' + mi("add") + '加速 0.25x</div>' +
        '<div class="fs-menu-item" data-action="music-menu-speed" data-d="reset">' + mi("restart_alt") + '恢复 1.0x</div>' +
        '</div>';
    }
    const mvOn = !!(m.mvPlaying && m.mvUrl);
    let stageHtml = "";
    if (mvOn) {
      stageHtml = '<div class="fs-stage fs-mv-stage">' +
        '<div class="fs-mv"></div>' +
        '<div class="fs-mv-hit" data-action="music-toggle" title="播放/暂停"></div>' +
        '<div class="fs-mv-overlay">' +
          '<div class="fs-mv-meta"><div class="t">' + esc(t.title || "未在播放") + '</div><div class="ar">' + esc(t.artist || "") + '</div></div>' +
          '<div class="fs-prog"><span class="t">' + mmss(m.progress) + '</span><div class="bar" data-role="fs-prog"><div class="fill" data-role="fs-fill" style="width:' + pct + '%"></div></div><span class="t">' + mmss(m.duration) + '</span></div>' +
          '<div class="fs-ctrl">' +
            '<button data-action="music-prev" title="上一首">' + mi("skip_previous") + '</button>' +
            '<button class="play-btn" data-action="music-toggle" title="播放/暂停">' + mi(m.playing ? "pause" : "play_arrow") + '</button>' +
            '<button data-action="music-next" title="下一首">' + mi("skip_next") + '</button>' +
            '<button class="mv-btn on" data-action="music-toggle-mv" title="返回音频">MV</button>' +
            '<button data-action="music-mute" title="静音">' + mi(m.muted ? "volume_off" : "volume_up") + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    } else {
      stageHtml = '<div class="fs-stage">' +
        '<div class="fs-left">' +
          '<div class="fs-cover-wrap">' +
            '<div class="fs-cover">' + (cov ? ('<img src="' + cov + '" alt="">') : mi("music_note")) + '</div>' +
            '<button class="fs-cover-ic" title="封面">' + mi("photo") + '</button>' +
          '</div>' +
          '<div class="fs-meta"><div class="fs-title">' + esc(t.title || "未在播放") + '</div><div class="fs-artist">' + esc(t.artist || "") + '</div></div>' +
          '<div class="fs-prog"><span class="t">' + mmss(m.progress) + '</span><div class="bar" data-role="fs-prog"><div class="fill" data-role="fs-fill" style="width:' + pct + '%"></div></div><span class="t">' + mmss(m.duration) + '</span></div>' +
          '<div class="fs-ctrl">' +
            '<button data-action="music-like" class="' + (liked ? "on" : "") + '" title="喜欢">' + mi(liked ? "favorite" : "favorite_border") + '</button>' +
            '<button data-action="music-prev" title="上一首">' + mi("skip_previous") + '</button>' +
            '<button class="play-btn" data-action="music-toggle" title="播放/暂停">' + mi(m.playing ? "pause" : "play_arrow") + '</button>' +
            '<button data-action="music-next" title="下一首">' + mi("skip_next") + '</button>' +
            (m.mvAvailable ? ('<button class="mv-btn' + (m.mvPlaying ? ' on' : '') + '" data-action="music-toggle-mv" title="' + (m.mvPlaying ? '返回音频' : '观看 MV') + '">MV</button>') : '') +
            '<button data-action="music-mute" title="静音">' + mi(m.muted ? "volume_off" : "volume_up") + '</button>' +
          '</div>' +
          (m.karaoke && m.karaoke.active ? '<div class="fs-kar"><div class="k-row"><span>实时</span><b data-role="kar-score">' + (m.karaoke.score || 0) + '</b></div><div class="k-row"><span>本句</span><b data-role="kar-line">' + (m.karaoke.lineScore || 0) + '</b></div><div class="k-tag" data-role="kar-tag">' + karaokeScoreText(m.karaoke.score) + '</div></div>' : '') +
        '</div>' +
        '<div class="fs-lyric-viewport"><div class="fs-lyric-inner" id="kam-fs-lyrics" style="transform:translateY(' + initTranslate + 'px)">' + lines + '</div></div>' +
      '</div>';
    }
    return '<div class="kam-fs' + (mvOn ? (' is-mv' + (m.mvCtrlVisible ? ' mv-ctrl-on' : '')) : '') + '">' +
      '<div class="fs-bg" style="' + (cov ? 'background-image:url(' + cov + ')' : '') + '"></div>' +
      '<div class="fs-mask"></div>' +
      '<div class="fs-topbar">' +
        '<div class="fs-tl">' +
          '<button class="fs-round-btn" data-action="music-fullscreen" title="收起">' + mi("expand_more") + '</button>' +
          '<span class="fs-tag">' + esc(m.quality || "高清") + '</span>' +
          (mvOn ? '<span class="fs-tag">MV</span>' : '') +
        '</div>' +
        (m.karaoke && m.karaoke.active ? '<span class="fs-kbadge"><i class="mi">mic</i><b data-role="kar-score">' + (m.karaoke.score || 0) + '</b></span>' : '') +
        '<button class="fs-round-btn' + (m.karaoke && m.karaoke.active ? ' on' : '') + '" data-action="music-karaoke" title="K歌/去人声">' + mi(m.karaoke && m.karaoke.active ? "graphic_eq" : "mic") + '</button>' +
        '<button class="fs-round-btn" data-action="music-menu" title="更多">' + mi("more_horiz") + '</button>' +
      '</div>' +
      stageHtml +
      (mvOn ? '' : ('<div class="fs-wave"><div class="wave-bars">' + bars + '</div></div>')) +
      menuHtml +
      "</div>";
  }
  function musicHtml() {
    injectKaraokeStyles();
    const m = M();
    let h = '<div class="kam-app">';
    if (window.APP_MODE === "mobile" && !window.APP_MUSIC_ONLY) h += '<button class="music-close-fab" data-action="music-close" title="返回">&#8249;</button>';
    h += '<div class="kam-body">' + (window.APP_MODE === "mobile" ? "" : navHtml()) + '<div class="kam-main">' + (window.APP_MODE === "mobile" ? "" : topbarHtml()) + contentHtml() + "</div></div>";
    h += bottomBarHtml();
    if (window.APP_MODE === "mobile") h += mobileTabBarHtml(m.page);
    if (m.fullscreen) h += fullscreenHtml();
    if (m.toastMsg) h += '<div class="kam-toast">' + esc(m.toastMsg) + "</div>";
    if (m.karaoke && m.karaoke.shareOpen) h += shareFriendHtml();
    if (m.shareOpen) h += shareShortHtml();
    if (m.workSave) h += saveWorkHtml();
    if (m.auth && m.auth.open) h += authHtml();
    h += "</div>";
    return h;
  }

  /* ===================== 渲染入口（兼容 core.js 重赋值） ===================== */
  function render() {
    let done = false;
    if (S && S.render) { try { S.render(); done = true; } catch (e) {} }
    if (!done && root) root.innerHTML = musicHtml();
    mountVideo();
    applyMvCtrl();
  }

  /* ===================== 高频局部更新（不触发整页重绘） ===================== */
  function paint() {
    const m = M();
    const a = media();
    if (a && !resolving) { m.progress = a.currentTime || 0; m.duration = a.duration || 0; }
    const dur = m.duration || 0;
    const pct = dur ? (m.progress / dur) * 100 : 0;
    const fill = document.querySelector('.kam-progress [data-role="fill"]');
    if (fill) fill.style.width = pct + "%";
    const buf = document.querySelector('.kam-progress [data-role="buf"]');
    if (buf && dur) buf.style.width = ((m.buffered / dur) * 100) + "%";
    const knob = document.querySelector('.kam-progress [data-role="knob"]');
    if (knob) knob.style.left = pct + "%";
    const cur = document.querySelector('[data-role="cur"]'); if (cur) cur.textContent = mmss(m.progress);
    const tot = document.querySelector('[data-role="tot"]'); if (tot) tot.textContent = mmss(m.duration);
    const volfill = document.querySelector('.kam-vol [data-role="volfill"]');
    if (volfill) volfill.style.width = (m.muted ? 0 : m.volume * 100) + "%";
    // 全屏进度
    const fsFill = document.querySelector('[data-role="fs-fill"]');
    if (fsFill) fsFill.style.width = pct + "%";
    // 歌词高亮（考虑偏移，仅切换 DOM 与位移，不触发整页重绘）
    updateLyricDom();
    // 频谱条（全屏时用真实音频驱动）
    if (m.fullscreen) updateWaveBars();
  }
  function updateLyricDom() {
    const m = M();
    const lines = m.lyrics;
    if (!lines || !lines.length) return;
    const cur = (m.progress || 0) + (m.lyricOffset || 0);
    let idx = -1;
    const L = lines.length;
    if (L > 0) {
      if (cur < (lines[0].t || 0)) idx = 0;
      else if (cur >= (lines[L - 1].t || 0)) idx = L - 1;
      else {
        let left = 0, right = L - 1; idx = 0;
        while (left <= right) {
          const mid = (left + right) >> 1;
          if ((lines[mid].t || 0) <= cur) { idx = mid; left = mid + 1; }
          else right = mid - 1;
        }
      }
    }
    const inner = document.getElementById("kam-fs-lyrics");
    if (!inner) return;
    const dom = inner.children;
    const lineCount = dom.length;
    const vp = inner.parentElement;
    const viewH = vp ? vp.clientHeight : 440;
    const anchor = viewH * 0.34;
    const heights = [];
    const centers = [];
    let cum = 0;
    for (let i = 0; i < lineCount; i++) {
      const ln = dom[i];
      const oh = ln.offsetHeight || 60;
      const mb = parseInt(window.getComputedStyle(ln).marginBottom, 10) || 0;
      const pitch = oh + mb;
      heights[i] = oh;
      centers[i] = cum + oh / 2;
      cum += pitch;
    }
    for (let i = 0; i < lineCount; i++) {
      const ln = dom[i];
      const dist = Math.abs(i - idx);
      let op;
      if (dist === 0) op = 1;
      else if (dist === 1) op = 0.88;
      else if (dist === 2) op = 0.72;
      else { op = 0.58 - (dist - 3) * 0.10; if (op < 0.16) op = 0.16; else if (op > 1) op = 1; }
      ln.style.opacity = op.toFixed(3);
      ln.style.transform = "scale(" + (dist === 0 ? 1 : 0.97) + ")";
      ln.classList.toggle("active", i === idx);
    }
    const activeCenter = idx >= 0 && idx < lineCount ? centers[idx] : 0;
    inner.style.transform = "translateY(" + (anchor - activeCenter).toFixed(1) + "px)";
    if (idx !== m.lyricIndex) {
      const kk = m.karaoke;
      if (kk && kk.lineCount > 0) { kk.lineScore = Math.round(kk.lineTotal / kk.lineCount); }
      if (kk) { kk.lineTotal = 0; kk.lineCount = 0; }
      m.lyricIndex = idx;
    }
    for (let i = 0; i < lineCount; i++) {
      const words = dom[i].querySelectorAll(".fs-word");
      for (let k = 0; k < words.length; k++) {
        const el = words[k];
        const t = parseFloat(el.getAttribute("data-t")) || 0;
        const d = parseFloat(el.getAttribute("data-d")) || 0;
        let p = d > 0 ? (cur - t) / d : (cur >= t ? 1 : 0);
        if (p < 0) p = 0; else if (p > 1) p = 1;
        el.style.setProperty("--fill", (p * 100).toFixed(1) + "%");
      }
    }
  }
  function updateWaveBars() {
    const bars = document.querySelectorAll('[data-role="wave-bar"]');
    if (!bars.length) return;
    const n = bars.length;
    let arr;
    if (analyser && audio && !audio.paused && audio.readyState >= 2) {
      arr = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(arr);
    }
    for (let i = 0; i < n; i++) {
      let v;
      if (arr && arr.length) { const si = Math.floor((i / n) * arr.length); v = arr[si]; } else { v = 12 + Math.random() * 8; }
      bars[i].style.height = Math.max(6, Math.min(100, (v / 255) * 100 + 6)) + "%";
    }
  }
  function rafTick() {
    const m = M();
    if (!m.fullscreen) { rafId = null; return; }
    if (audio && !resolving) { m.progress = audio.currentTime || 0; m.duration = audio.duration || 0; }
    paint();
    rafId = requestAnimationFrame(rafTick);
  }
  function startRaf() { if (!rafId) rafId = requestAnimationFrame(rafTick); }
  function stopRaf() { if (rafId) { cancelAnimationFrame(rafId); rafId = null; } }
  function startPaintLoop() {
    if (paintTimer) return;
    paintTimer = setInterval(paint, 500);
  }

  /* ===================== 本地持久化 ===================== */
  /* ===================== 自研去人声 + K歌实时计分 + 分享好友 ===================== */
  let dryGain = null, refBp = null, refAnalyser = null;
  let vocalGraph = null, wetGain = null;
  let micStream = null, micSource = null, micBp = null, micAnalyser = null;
  let karRaf = null, karBuf = null, refBuf = null;
  let recDest = null, recorder = null, recChunks = [], recBlob = null;

  function autoCorrelate(buf, sampleRate) {
    const SIZE = buf.length; let rms = 0;
    for (let i = 0; i < SIZE; i++) { const v = buf[i]; rms += v * v; }
    rms = Math.sqrt(rms / SIZE);
    if (rms < 0.008) return -1;
    let r1 = 0, r2 = SIZE - 1, thres = 0.2;
    for (let i = 0; i < SIZE / 2; i++) { if (Math.abs(buf[i]) < thres) { r1 = i; break; } }
    for (let i = 1; i < SIZE / 2; i++) { if (Math.abs(buf[SIZE - i]) < thres) { r2 = SIZE - i; break; } }
    const b2 = buf.slice(r1, r2); const n = b2.length;
    if (n < 32) return -1;
    const c = new Float32Array(n);
    for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) c[i] += b2[j] * b2[j + i];
    let d = 0; while (d < n - 1 && c[d] > c[d + 1]) d++;
    let maxval = -1, maxpos = -1;
    for (let i = d; i < n; i++) { if (c[i] > maxval) { maxval = c[i]; maxpos = i; } }
    if (maxpos <= 0) return -1;
    let T0 = maxpos;
    const x1 = c[T0 - 1] || 0, x2 = c[T0], x3 = c[T0 + 1] || 0;
    const a = (x1 + x3 - 2 * x2) / 2, b = (x3 - x1) / 2;
    T0 = T0 - (a ? b / (2 * a) : 0);
    return sampleRate / T0;
  }
  function ensureVocalGraph() {
    if (vocalGraph || !audioCtx || !sourceNode) return vocalGraph;
    const ctx = audioCtx;
    const sp = ctx.createChannelSplitter(2);
    sourceNode.connect(sp);
    const mk = (v) => { const g = ctx.createGain(); g.gain.value = v; return g; };
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 280; lp.Q.value = 0.7;
    const hpL = ctx.createBiquadFilter(); hpL.type = "highpass"; hpL.frequency.value = 110;
    const hpR = ctx.createBiquadFilter(); hpR.type = "highpass"; hpR.frequency.value = 110;
    const sideLM = ctx.createChannelMerger(1);
    const gL1 = mk(1), gR1 = mk(-1); sp.connect(gL1, 0); sp.connect(gR1, 1); gL1.connect(sideLM, 0, 0); gR1.connect(sideLM, 0, 0); sideLM.connect(hpL);
    const sideRM = ctx.createChannelMerger(1);
    const gL2 = mk(-1), gR2 = mk(1); sp.connect(gL2, 0); sp.connect(gR2, 1); gL2.connect(sideRM, 0, 0); gR2.connect(sideRM, 0, 0); sideRM.connect(hpR);
    const midM = ctx.createChannelMerger(1);
    const gLm = mk(0.5), gRm = mk(0.5); sp.connect(gLm, 0); sp.connect(gRm, 1); gLm.connect(midM, 0, 0); gRm.connect(midM, 0, 0); midM.connect(lp);
    const outM = ctx.createChannelMerger(2);
    hpL.connect(outM, 0, 0); lp.connect(outM, 0, 0);
    hpR.connect(outM, 0, 1); lp.connect(outM, 0, 1);
    wetGain = ctx.createGain(); wetGain.gain.value = 0;
    outM.connect(wetGain); wetGain.connect(analyser);
    vocalGraph = { splitter: sp, wetGain: wetGain };
    return vocalGraph;
  }
  function setVocalRemoval(on) {
    if (!audioCtx || !sourceNode) return false;
    ensureVocalGraph();
    const m = M(); const now = audioCtx.currentTime;
    if (on) {
      dryGain.gain.cancelScheduledValues(now); dryGain.gain.setTargetAtTime(0, now, 0.06);
      wetGain.gain.cancelScheduledValues(now); wetGain.gain.setTargetAtTime(1, now, 0.06);
      m.karaoke.vocalOn = true;
    } else {
      dryGain.gain.cancelScheduledValues(now); dryGain.gain.setTargetAtTime(1, now, 0.06);
      wetGain.gain.cancelScheduledValues(now); wetGain.gain.setTargetAtTime(0, now, 0.06);
      m.karaoke.vocalOn = false;
    }
    return true;
  }
  function karaokeScoreText(sc) { sc = sc || 0; if (sc >= 90) return "SSS 大神"; if (sc >= 80) return "S 唱将"; if (sc >= 70) return "A 好听"; if (sc >= 60) return "B 不错"; if (sc > 0) return "C 加油"; return "开唱吧"; }
  async function startKaraoke() {
    const m = M();
    if (!m.current) { toast("请先选一首歌播放"); return; }
    try { resumeAudioCtx(); } catch (e) {}
    if (!audioCtx || !sourceNode) { toast("音频尚未就绪"); return; }
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      micSource = audioCtx.createMediaStreamSource(micStream);
      micBp = audioCtx.createBiquadFilter(); micBp.type = "bandpass"; micBp.frequency.value = 1500; micBp.Q.value = 0.9;
      micAnalyser = audioCtx.createAnalyser(); micAnalyser.fftSize = 2048; micAnalyser.smoothingTimeConstant = 0.4;
      micSource.connect(micBp); micBp.connect(micAnalyser);
      m.karaoke.micReady = true;
    } catch (e) { toast("无法访问麦克风：" + ((e && e.message) || e)); m.karaoke.active = false; render(); return; }
    setVocalRemoval(true);
    try {
      recDest = audioCtx.createMediaStreamDestination();
      if (wetGain) wetGain.connect(recDest);
      const micOutGain = audioCtx.createGain(); micOutGain.gain.value = 1.0;
      if (micBp) { micBp.connect(micOutGain); micOutGain.connect(recDest); }
      recChunks = []; recBlob = null;
      let mt = "audio/webm";
      try { if (window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) mt = "audio/webm;codecs=opus"; } catch (e) {}
      recorder = new MediaRecorder(recDest.stream, { mimeType: mt });
      recorder.ondataavailable = function (e) { if (e && e.data && e.data.size) recChunks.push(e.data); };
      recorder.onstop = function () {
        const blob = new Blob(recChunks, { type: "audio/webm" });
        recBlob = blob;
        if (blob && blob.size > 2000) openSaveWork(blob);
      };
      recorder.start(1000);
    } catch (e) { toast("录音初始化失败：" + ((e && e.message) || e)); }
    m.karaoke.active = true; m.karaoke.score = 0; m.karaoke.total = 0; m.karaoke.count = 0;
    m.karaoke.lineTotal = 0; m.karaoke.lineCount = 0; m.karaoke.lineScore = 0; m.karaoke.finalScore = 0;
    startKarLoop();
    toast("K歌已开启：正在去人声并实时计分");
    render();
  }
  function stopKaraoke() {
    const m = M();
    stopKarLoop();
    setVocalRemoval(false);
    if (recorder && recorder.state !== "inactive") { try { recorder.stop(); } catch (e) {} }
    else if (recBlob && recBlob.size > 2000) { openSaveWork(recBlob); }
    if (micStream) { try { micStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} }
    try { if (recDest) recDest.disconnect(); } catch (e) {}
    micStream = null; micSource = null; micBp = null; micAnalyser = null; recDest = null; recorder = null;
    m.karaoke.active = false; m.karaoke.micReady = false;
    if (m.karaoke.count > 0) m.karaoke.finalScore = Math.round(m.karaoke.total / m.karaoke.count);
    render();
  }
  function toggleKaraoke() { const m = M(); if (m.karaoke.active) stopKaraoke(); else startKaraoke(); }
  function startKarLoop() {
    if (karRaf) return;
    karBuf = new Float32Array(2048); refBuf = new Float32Array(2048);
    let last = 0;
    const tick = function (ts) {
      karRaf = requestAnimationFrame(tick);
      if (ts - last < 33) return; last = ts;
      if (!micAnalyser || !refAnalyser) return;
      try { micAnalyser.getFloatTimeDomainData(karBuf); refAnalyser.getFloatTimeDomainData(refBuf); } catch (e) { return; }
      const mf = autoCorrelate(karBuf, audioCtx.sampleRate);
      const rf = autoCorrelate(refBuf, audioCtx.sampleRate);
      const m = M(); const k = m.karaoke;
      if (mf > 70 && mf < 1300 && rf > 70 && rf < 1300) {
        const delta = Math.abs(12 * Math.log2(mf / rf));
        let fs = 100 - delta * 11; if (fs < 0) fs = 0; else if (fs > 100) fs = 100;
        k.total += fs; k.count += 1; k.score = Math.round(k.total / k.count);
        k.lineTotal += fs; k.lineCount += 1;
      }
      paint();
    };
    karRaf = requestAnimationFrame(tick);
  }
  function stopKarLoop() { if (karRaf) { cancelAnimationFrame(karRaf); karRaf = null; } }
  function openShare(target) {
    const m = M();
    m.shareTarget = target || {};
    m.shareFriends = [];
    m.shareSending = false;
    m.shareOpen = true;
    render();
    loadShareFriends();
  }
  function openSaveWork(blob) {
    const m = M(); const t = m.current || {};
    m.workSave = { blob: blob, score: (m.karaoke && (m.karaoke.finalScore || m.karaoke.score)) || 0, track: { title: t.title, artist: t.artist, cover: t.cover, hash: t.hash, id: t.id } };
    render();
  }
  function cancelSaveWork() { const m = M(); m.workSave = null; render(); }
  async function confirmSaveWork() {
    const m = M(); const s = m.workSave; if (!s || !s.blob) return;
    const t = s.track || {};
    const params = new URLSearchParams();
    params.set("kind", "karaoke"); params.set("song", t.title || ""); params.set("artist", t.artist || "");
    params.set("score", String(s.score || 0)); if (t.cover) params.set("cover", t.cover);
    if (t.hash) params.set("songHash", t.hash); if (t.id) params.set("songId", t.id);
    params.set("duration", String((audio && !isNaN(audio.duration) ? audio.duration : 0)));
    try {
      const r = await fetch("/api/recording/upload?" + params.toString(), { method: "POST", credentials: "include", body: s.blob });
      const j = await r.json();
      if (!j || !j.ok) throw new Error(j && j.error ? j.error : "保存失败");
      toast("作品已保存，深聚短链已生成");
      m.workSave = null; m.works = []; loadWorks(true);
      openShare({ type: "work", title: t.title, artist: t.artist, score: s.score, cover: t.cover, deeplyUri: j.deeplyUri, httpLink: j.shortLink, workId: j.id });
    } catch (e) { toast("保存失败：" + ((e && e.message) || e)); }
  }
  function saveWorkHtml() {
    const m = M(); const s = m.workSave || {}; const t = s.track || {};
    const cov = coverSrc(t);
    return '<div class="kfr-mask" data-action="music-work-cancel">' +
      '<div class="kfr-box" onclick="event.stopPropagation()">' +
        '<div class="kfr-head"><b>保存 K 歌作品</b><button class="fs-round-btn" data-action="music-work-cancel">' + mi("close") + '</button></div>' +
        '<div class="kfr-song">' + (cov ? '<img src="' + cov + '" alt="">' : mi("mic")) +
          '<div style="min-width:0"><div class="kfr-t">' + esc(t.title || "未知歌曲") + '</div><div class="kfr-s">' + esc(t.artist || "") + " · 得分 " + (s.score || 0) + "</div></div></div>" +
        '<div class="kfr-title">保存后生成专属深聚短链 Deeply://deeply-music-…，可转发给深聚好友</div>' +
        '<div class="kfr-foot"><button data-action="music-work-cancel">放弃</button><button class="primary" data-action="music-work-confirm">保存并生成短链</button></div>' +
      "</div></div>";
  }
  async function handleDeepLink() {
    try {
      const u = new URL(location.href);
      let sl = u.searchParams.get("sl") || u.searchParams.get("shortlink") || "";
      if (!sl && location.hash) { const hm = location.hash.match(/(deeply-[a-z]+-[a-zA-Z0-9]+)/i); if (hm) sl = hm[1]; }
      if (sl) {
        const r = await fetch("/api/shortlink/resolve?code=" + encodeURIComponent(sl), { credentials: "include" }).then(function (x) { return x.json(); }).catch(function () { return null; });
        if (r && r.work) { const w = r.work; playTrack({ id: w.id, kind: "work", title: w.song, artist: w.artist, cover: w.cover, duration: w.duration, playUrl: w.playUrl, score: w.score }, [{ id: w.id, kind: "work", title: w.song, artist: w.artist, cover: w.cover, duration: w.duration, playUrl: w.playUrl, score: w.score }], 0); return; }
      }
      const workId = u.searchParams.get("work");
      if (workId) {
        const r = await fetch("/api/karaoke/works/" + encodeURIComponent(workId), { credentials: "include" }).then(function (x) { return x.json(); }).catch(function () { return null; });
        if (r && r.work) { const w = r.work; playTrack({ id: w.id, kind: "work", title: w.song, artist: w.artist, cover: w.cover, duration: w.duration, playUrl: w.playUrl, score: w.score }, [{ id: w.id, kind: "work", title: w.song, artist: w.artist, cover: w.cover, duration: w.duration, playUrl: w.playUrl, score: w.score }], 0); }
      }
    } catch (e) {}
  }
  function loadShareFriends() {
    const m = M();
    (async function () {
      try {
        const s = await fetch("/api/session", { credentials: "include" }).then(function (r) { return r.json(); });
        if (!s || !s.user) { m.shareFriends = [{ id: "", name: "（未登录深聚，可复制短链分享）" }]; render(); return; }
        const b = await fetch("/api/bootstrap", { credentials: "include" }).then(function (r) { return r.json(); });
        const seen = {}; const list = [];
        (b && b.convs || []).forEach(function (cv) {
          if (!cv || cv.type !== "dm") return;
          const peer = cv.peerId || (cv.users || []).filter(function (x) { return x !== s.user.id; })[0];
          if (!peer || seen[peer]) return; seen[peer] = 1;
          list.push({ id: peer, name: cv.name || peer });
        });
        if (!list.length) list.push({ id: "", name: "（暂无好友会话，可复制短链分享）" });
        m.shareFriends = list; render();
      } catch (e) { m.shareFriends = [{ id: "", name: "（读取失败，可复制短链分享）" }]; render(); }
    })();
  }
  function copyShortLink() {
    const m = M(); const s = m.shareTarget || {};
    const txt = s.deeplyUri || s.httpLink || s.text || "";
    if (!txt) { toast("暂无可复制的短链"); return; }
    try { navigator.clipboard.writeText(txt).then(function () { toast("已复制深聚短链"); }).catch(function () { toast(txt); }); } catch (e) { toast(txt); }
  }
  async function sendShortToFriend(uid, name) {
    const m = M();
    if (!uid) { toast("该选项无法直接发送，请复制短链"); return; }
    if (m.shareSending) return;
    m.shareSending = true; render();
    try {
      const dc = await fetch("/api/dm", { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId: uid }) }).then(function (r) { return r.json(); });
      const dmId = dc && (dc.id || (dc.conv && dc.conv.id));
      if (!dmId) throw new Error(dc && dc.error ? dc.error : "创建会话失败");
      const s = m.shareTarget || {};
      const head = s.text || ("我在深聚音乐" + (s.type === "work" ? "唱了" : "听") + "《" + (s.title || "未知") + "》" + (s.score ? " 拿了 " + s.score + " 分" : "") + "，来听听！");
      const tail = s.deeplyUri ? (" " + s.deeplyUri) : (s.httpLink ? (" " + s.httpLink) : "");
      const out = await fetch("/api/messages", { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ dmId: dmId, text: head + tail }) }).then(function (r) { return r.json(); });
      if (!out || !out.message) throw new Error(out && out.error ? out.error : "发送失败");
      toast("已转发给 " + (name || "好友"));
      m.shareOpen = false; render();
    } catch (e) { toast("转发失败：" + ((e && e.message) || e)); }
    finally { m.shareSending = false; render(); }
  }
  function shareShortHtml() {
    const m = M(); const s = m.shareTarget || {};
    let list = "";
    (m.shareFriends || []).forEach(function (f) {
      list += '<div class="kfr-item" data-action="music-short-send" data-uid="' + esc(f.id) + '" data-name="' + esc(f.name) + '">' +
        '<div class="kfr-av">' + esc(String(f.name || "?").slice(0, 1)) + '</div>' +
        '<div class="kfr-name">' + esc(f.name) + '</div>' + mi("chevron_right") + '</div>';
    });
    if (!list) list = '<div class="kfr-empty">正在读取好友列表…</div>';
    const cov = coverSrc(s);
    let boxes = "";
    if (s.deeplyUri) boxes += '<div class="sl-box"><div class="sl-label">深聚短链（仅深聚生态可打开）</div><div class="sl-code" data-role="sl-code">' + esc(s.deeplyUri) + '</div></div>';
    if (s.httpLink) boxes += '<div class="sl-box"><div class="sl-label">网页链接</div><div class="sl-code">' + esc(s.httpLink) + '</div></div>';
    return '<div class="kfr-mask" data-action="music-short-close">' +
      '<div class="kfr-box" onclick="event.stopPropagation()">' +
        '<div class="kfr-head"><b>转发给深聚好友</b><button class="fs-round-btn" data-action="music-short-close">' + mi("close") + '</button></div>' +
        '<div class="kfr-song">' + (cov ? '<img src="' + cov + '" alt="">' : mi("music_note")) +
          '<div style="min-width:0"><div class="kfr-t">' + esc(s.title || "未知歌曲") + '</div><div class="kfr-s">' + esc(s.artist || "") + (s.score ? (" · " + s.score + "分") : "") + '</div></div></div>' +
        boxes +
        '<div class="kfr-title">发送给深聚好友</div>' +
        '<div class="kfr-list">' + list + '</div>' +
        '<div class="kfr-foot"><button data-action="music-short-copy">' + mi("content_copy") + "复制短链</button></div>" +
      "</div></div>";
  }
  function shareFriendHtml() {
    const m = M(); const k = m.karaoke; const t = m.current || {};
    const score = k.finalScore || k.score || 0;
    let list = "";
    (k.friends || []).forEach(function (f) {
      list += '<div class="kfr-item" data-action="music-kshare-send" data-uid="' + esc(f.id) + '" data-name="' + esc(f.name) + '">' +
        '<div class="kfr-av">' + esc(String(f.name || "?").slice(0, 1)) + '</div>' +
        '<div class="kfr-name">' + esc(f.name) + '</div>' + mi("chevron_right") + '</div>';
    });
    if (!list) list = '<div class="kfr-empty">正在读取好友列表…</div>';
    return '<div class="kfr-mask" data-action="music-kshare-close">' +
      '<div class="kfr-box" onclick="event.stopPropagation()">' +
        '<div class="kfr-head"><b>分享K歌成绩</b><button class="fs-round-btn" data-action="music-kshare-close">' + mi("close") + '</button></div>' +
        '<div class="kfr-song">' + (coverSrc(t) ? '<img src="' + coverSrc(t) + '" alt="">' : mi("music_note")) +
          '<div><div class="kfr-t">' + esc(t.title || "未知歌曲") + '</div><div class="kfr-s">' + esc(t.artist || "") + ' · ' + karaokeScoreText(score) + ' ' + score + ' 分</div></div></div>' +
        '<div class="kfr-title">发送给深聚好友</div>' +
        '<div class="kfr-list" data-role="kfr-list">' + list + '</div>' +
        '<div class="kfr-foot"><button data-action="music-kshare-copy">' + mi("content_copy") + '复制成绩文案</button></div>' +
      '</div></div>';
  }
  function openFriendPicker() {
    const m = M();
    if (m.karaoke.count < 1) { toast("还没有可分享的成绩，先唱几句吧"); return; }
    if (m.karaoke.active) stopKaraoke();
    m.karaoke.finalScore = m.karaoke.count > 0 ? Math.round(m.karaoke.total / m.karaoke.count) : 0;
    m.karaoke.shareOpen = true; m.karaoke.friends = []; m.karaoke.sending = false;
    render();
    (async function () {
      try {
        const s = await fetch("/api/session", { credentials: "include" }).then(function (r) { return r.json(); });
        if (!s || !s.user) { m.karaoke.friends = [{ id: "", name: "（未登录深聚，可复制文案分享）" }]; render(); return; }
        const b = await fetch("/api/bootstrap", { credentials: "include" }).then(function (r) { return r.json(); });
        const seen = {}; const list = [];
        (b && b.convs || []).forEach(function (c) {
          if (!c || c.type !== "dm") return;
          const peer = c.peerId || (c.users || []).filter(function (x) { return x !== s.user.id; })[0];
          if (!peer || seen[peer]) return; seen[peer] = 1;
          list.push({ id: peer, name: c.name || peer });
        });
        if (!list.length) list.push({ id: "", name: "（暂无好友会话，可复制文案分享）" });
        m.karaoke.friends = list; render();
      } catch (e) { m.karaoke.friends = [{ id: "", name: "（读取失败，可复制文案分享）" }]; render(); }
    })();
  }
  function copyShareText() {
    const m = M(); const t = m.current || {}; const score = m.karaoke.finalScore || m.karaoke.score || 0;
    const txt = "我在深聚音乐K歌《" + (t.title || "未知") + "》" + (t.artist ? "-" + t.artist : "") + " 拿了 " + score + " 分（" + karaokeScoreText(score) + "），来一起唱！";
    try { navigator.clipboard.writeText(txt).then(function () { toast("已复制K歌成绩文案"); }).catch(function () { toast("复制失败，请手动复制"); }); }
    catch (e) { toast("复制失败，请手动复制"); }
  }
  async function sendKaraokeToFriend(uid, name) {
    const m = M();
    if (!uid) { toast("该选项无法直接发送，请复制文案"); return; }
    if (m.karaoke.sending) return;
    m.karaoke.sending = true; render();
    try {
      const dc = await fetch("/api/dm", { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId: uid }) }).then(function (r) { return r.json(); });
      const dmId = dc && (dc.id || (dc.conv && dc.conv.id));
      if (!dmId) throw new Error(dc && dc.error ? dc.error : "创建会话失败");
      const t = m.current || {}; const score = m.karaoke.finalScore || m.karaoke.score || 0;
      const text = "我在深聚音乐K歌《" + (t.title || "未知") + "》" + (t.artist ? "-" + t.artist : "") + " 拿了 " + score + " 分（" + karaokeScoreText(score) + "），来一起唱！";
      const out = await fetch("/api/messages", { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ dmId: dmId, text: text }) }).then(function (r) { return r.json(); });
      if (!out || !out.message) throw new Error(out && out.error ? out.error : "发送失败");
      toast("已分享给 " + (name || "好友"));
      m.karaoke.shareOpen = false; render();
    } catch (e) {
      toast("分享失败：" + ((e && e.message) || e));
    } finally {
      m.karaoke.sending = false; render();
    }
  }
  function injectKaraokeStyles() {
    if (document.getElementById("kam-kar-styles")) return;
    const css = ".fs-round-btn.on{background:#0462EE !important;color:#fff !important;}.fs-kbadge{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border-radius:18px;background:rgba(4,98,238,.92);color:#fff;font-size:13px;font-weight:700;box-shadow:0 4px 14px rgba(4,98,238,.45);}.fs-kbadge .mi{font-size:18px;}.fs-kbadge b{font-size:18px;min-width:24px;text-align:center;}.fs-kar{margin-top:14px;background:rgba(255,255,255,.12);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.22);border-radius:14px;padding:12px 14px;}.fs-kar .k-row{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:rgba(255,255,255,.78);}.fs-kar .k-row b{font-size:22px;color:#fff;font-weight:800;}.fs-kar .k-tag{margin-top:6px;text-align:center;font-size:13px;font-weight:700;color:#FFD66B;}.b-right button.on{color:#0462EE;}.kfr-mask{position:fixed;inset:0;background:rgba(8,14,28,.55);backdrop-filter:blur(4px);z-index:9999;display:flex;align-items:center;justify-content:center;}.kfr-box{width:380px;max-width:92vw;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.4);}.kfr-head{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid #EEF1F6;}.kfr-head b{font-size:16px;color:#13213B;}.kfr-song{display:flex;align-items:center;gap:12px;padding:14px 18px;background:linear-gradient(120deg,#0B3D91,#0462EE);color:#fff;}.kfr-song img{width:44px;height:44px;border-radius:10px;object-fit:cover;}.kfr-song .mi{font-size:34px;}.kfr-t{font-size:15px;font-weight:700;}.kfr-s{font-size:12px;opacity:.9;margin-top:2px;}.kfr-title{padding:12px 18px 6px;font-size:13px;color:#6F7A93;}.kfr-list{max-height:280px;overflow-y:auto;padding:0 10px 10px;}.kfr-item{display:flex;align-items:center;gap:10px;padding:10px 8px;border-radius:10px;cursor:pointer;}.kfr-item:hover{background:#F0F4FB;}.kfr-item .mi{color:#9AA5BE;font-size:20px;}.kfr-av{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#0462EE,#3B82F6);color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;}.kfr-name{flex:1;font-size:14px;color:#13213B;}.kfr-empty{padding:30px;text-align:center;color:#9AA5BE;font-size:13px;}.kfr-foot{display:flex;gap:10px;padding:12px 18px;border-top:1px solid #EEF1F6;}.kfr-foot button{flex:1;height:38px;border-radius:10px;border:none;background:#0462EE;color:#fff;font-size:13px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;}.kfr-foot button:hover{background:#0353cc;}.row-act{width:32px;height:32px;border-radius:50%;border:none;background:transparent;color:#6F7A93;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;}.row-act:hover{background:#EEF1F6;color:#0462EE;}.s-dur .row-act .mi{font-size:20px;}.sl-box{margin:4px 18px;padding:10px 12px;background:#F5F7FB;border-radius:10px;}.sl-label{font-size:11px;color:#8B93A7;margin-bottom:4px;}.sl-code{font-size:12px;color:#13213B;word-break:break-all;font-family:Consolas,monospace;background:#fff;padding:6px 8px;border-radius:6px;border:1px solid #EEF1F6;}.kfr-foot .primary{background:#0462EE;color:#fff;}.kfr-foot .primary:hover{background:#0353cc;}.kam-spin{display:inline-flex;animation:kam-spin 1s linear infinite;}@keyframes kam-spin{to{transform:rotate(360deg);}}.s-idx.kam-spin .mi{color:#0462EE;}";
    const st = document.createElement("style"); st.id = "kam-kar-styles"; st.textContent = css; document.head.appendChild(st);
  }


  const STORE_KEY = "sj_kam_music";
  function persist() {
    const m = M();
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        liked: m.liked, recent: m.recent, playlists: m.playlists,
        settings: m.settings, volume: m.volume, muted: m.muted, mode: m.mode, quality: m.quality, lyricOffset: m.lyricOffset, speed: m.speed
      }));
    } catch (e) {}
  }
  function restore() {
    const m = M();
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (Array.isArray(d.liked)) m.liked = d.liked;
      if (Array.isArray(d.recent)) m.recent = d.recent;
      if (Array.isArray(d.playlists)) m.playlists = d.playlists;
      if (d.settings) m.settings = d.settings;
      if (typeof d.volume === "number") m.volume = d.volume;
      if (typeof d.muted === "boolean") m.muted = d.muted;
      if (d.mode) m.mode = d.mode;
      if (d.quality) m.quality = d.quality;
      if (typeof d.lyricOffset === "number") m.lyricOffset = d.lyricOffset;
      if (typeof d.speed === "number") { m.speed = d.speed; if (audio) audio.playbackRate = d.speed; }
    } catch (e) {}
  }

  /* ===================== 事件分发 ===================== */
  function getList(name) {
    const m = M();
    if (name === "active") return (m.activePlaylist && m.activePlaylist.tracks) || [];
    if (name === "discover") return m._discover || [];
    return Array.isArray(m[name]) ? m[name] : [];
  }
  function toggleLikeCurrent() {
    const m = M(); const t = m.current; if (!t) return;
    const id = t.id || t.title;
    const has = m.liked.some(function (x) { return (x.id || x.title) === id; });
    if (has) m.liked = m.liked.filter(function (x) { return (x.id || x.title) !== id; });
    else m.liked.unshift(t);
    persist(); render();
  }
  function handleAction(action, el, e) {
    const m = M();
    const ds = el ? el.dataset : {};
    if (e) e.stopPropagation();
    switch (action) {
      case "music-nav": {
        const p = ds.page || "recommend";
        m.page = p;
        if (p === "library") loadLibrary();
        else if (p === "history") loadHistory();
        else if (p === "recommend") loadRecommend();
        else if (p === "works") loadWorks();
        render();
        break;
      }
      case "music-play": {
        const list = getList(ds.list); const idx = parseInt(ds.index, 10) || 0;
        if (list[idx]) playTrack(list[idx], list, idx);
        break;
      }
      case "music-play-mv": {
        const list = getList(ds.list); const idx = parseInt(ds.index, 10) || 0;
        if (list[idx]) playTrackMv(list[idx], list, idx);
        break;
      }
      case "music-close": { if (S && S.state) { S.state.musicOpen = false; if (S.render) S.render(); } return; }
    case "music-toggle": togglePlay(); render(); break;
      case "music-next": next(); break;
      case "music-prev": prev(); break;
      case "music-cyclemode": cycleMode(); persist(); render(); break;
      case "music-mute": toggleMute(); persist(); render(); break;
      case "music-like": toggleLikeCurrent(); break;
      case "music-fullscreen": toggleFullscreen(); break;
      case "music-karaoke": toggleKaraoke(); break;
      case "music-toggle-mv": toggleMv(); break;
      case "music-kshare": openFriendPicker(); break;
      case "music-kshare-close": { const mm = M(); mm.karaoke.shareOpen = false; render(); break; }
      case "music-kshare-copy": copyShareText(); break;
      case "music-kshare-send": sendKaraokeToFriend(ds.uid, ds.name); break;
      case "music-cast": toast("暂不支持投屏"); break;
      case "music-share": toast("分享功能开发中"); break;
      case "music-comment": toast("评论功能开发中"); break;
      case "music-searchtype": {
        m.searchType = ds.type || "song";
        if (m.query) doSearch(); else render();
        break;
      }
      case "music-setting": {
        const k = ds.k, v = parseInt(ds.v, 10) || 0;
        if (k === "lyricFont") m.settings.lyricFont = Math.max(12, Math.min(36, (m.settings.lyricFont || 18) + v));
        persist(); render();
        break;
      }
      case "music-cleardata": {
        m.liked = []; m.recent = []; m.playlists = []; m.activePlaylist = null;
        try { localStorage.removeItem(STORE_KEY); } catch (e) {}
        render();
        break;
      }
      case "music-newplaylist": {
        const name = (window.prompt && window.prompt("新歌单名称：", "我的歌单")) || "";
        if (name.trim()) { m.playlists.push({ name: name.trim(), tracks: [], createdAt: Date.now() }); persist(); render(); }
        break;
      }
      case "music-delplaylist": {
        const idx = parseInt(ds.index, 10);
        if (idx >= 0) { m.playlists.splice(idx, 1); persist(); render(); }
        break;
      }
      case "music-openplaylist": {
        const idx = parseInt(ds.index, 10);
        if (m.playlists[idx]) { m.activePlaylist = m.playlists[idx]; m.page = "playlist"; render(); }
        break;
      }
      case "music-menu": { m.menuOpen = !m.menuOpen; render(); break; }
      case "music-menu-add": {
        m.menuOpen = false;
        const t = m.current; if (!t) { render(); break; }
        const names = m.playlists.map(function (p, i) { return (i + 1) + ". " + p.name; });
        const pick = (window.prompt && window.prompt("添加到歌单（输入序号）：\n" + (names.length ? names.join("\n") : "（暂无歌单，先去歌单页新建）"), "")) || "";
        const idx = parseInt(pick, 10) - 1;
        if (m.playlists[idx]) { const pl = m.playlists[idx]; const id = t.id || t.title; if (!pl.tracks.some(function (x) { return (x.id || x.title) === id; })) pl.tracks.unshift(t); persist(); toast("已添加到「" + pl.name + "」"); }
        render(); break;
      }
      case "music-menu-download": {
        m.menuOpen = false; render();
        const t = m.current;
        if (!t) break;
        const params = new URLSearchParams(); if (t.id) params.set("id", t.id); if (t.hash) params.set("hash", t.hash); if (t.audioId) params.set("audio_id", t.audioId); if (t.title) params.set("title", t.title); if (t.artist) params.set("artist", t.artist);
        fetch("/api/kam/url?" + params.toString(), { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (info) {
          if (info && info.url) { const a = document.createElement("a"); a.href = info.url; a.download = (t.title || "song") + ".mp3"; document.body.appendChild(a); a.click(); a.remove(); toast("开始下载"); }
          else toast("暂无可下载音源");
        }).catch(function () { toast("下载失败"); });
        break;
      }
      case "music-menu-share": {
        m.menuOpen = false; render();
        const t = m.current; const txt = (t ? ("「" + (t.title || "") + (t.artist ? " - " + t.artist : "") + "」") : "") + " 来自深聚音乐";
        try { navigator.clipboard.writeText(txt).then(function () { toast("已复制分享文案"); }).catch(function () { toast(txt); }); } catch (e) { toast(txt); }
        break;
      }
      case "music-menu-offset": {
        const d = ds.d === "0" ? 0 : parseFloat(ds.d); m.lyricOffset = Math.max(-10, Math.min(10, (m.lyricOffset || 0) + (d || 0)));
        persist(); toast(d === 0 ? "歌词偏移已重置" : "歌词偏移 " + (m.lyricOffset > 0 ? "+" : "") + m.lyricOffset.toFixed(1) + "s"); render(); break;
      }
      case "music-work-confirm": confirmSaveWork(); break;
      case "music-work-cancel": cancelSaveWork(); break;
      case "music-work-play": {
        const idx = parseInt(ds.index, 10) || 0; const w = m.works[idx]; if (!w) break;
        const toT = function (x) { return { id: x.id, kind: "work", title: x.song, artist: x.artist, cover: x.cover, duration: x.duration, playUrl: x.playUrl, score: x.score, shortCode: x.shortCode }; };
        playTrack(toT(w), m.works.map(toT), idx);
        break;
      }
      case "music-work-share": {
        const idx = parseInt(ds.index, 10) || 0; const w = m.works[idx]; if (!w) break;
        openShare({ type: "work", title: w.song, artist: w.artist, score: w.score, cover: w.cover, deeplyUri: w.deeplyUri, httpLink: w.shortLink, workId: w.id });
        break;
      }
      case "music-short-close": { m.shareOpen = false; m.shareTarget = null; render(); break; }
      case "music-short-copy": copyShortLink(); break;
      case "music-short-send": sendShortToFriend(ds.uid, ds.name); break;
      case "music-menu-speed": {
        const v = ds.d === "reset" ? 1 : (m.speed || 1) + parseFloat(ds.d); m.speed = Math.max(0.5, Math.min(2, v));
        if (audio) audio.playbackRate = m.speed; persist(); toast("播放速度 " + m.speed.toFixed(2) + "x"); render(); break;
      }
      case "music-auth-submit": { submitAuth(); break; }
    }
  }

  /* ===================== 指针 / 键盘绑定 ===================== */
  function bindPointer() {
    let dragging = null;
    function fracFromEvent(bar, ev) {
      const r = bar.getBoundingClientRect();
      const x = (ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left;
      return Math.max(0, Math.min(1, x / r.width));
    }
    function onDown(ev) {
      const bar = ev.target.closest && ev.target.closest('[data-role]');
      if (!bar) return;
      const role = bar.getAttribute("data-role");
      if (role === "progress" || role === "volume" || role === "fs-prog") {
        dragging = role; ev.preventDefault(); onMove(ev);
      }
    }
    function onMove(ev) {
      if (!dragging) return;
      const m = M();
      if (dragging === "progress") {
        const bar = document.querySelector('.kam-progress[data-role="progress"]') || ev.target.closest('.kam-progress');
        if (bar && m.duration) seekTo(fracFromEvent(bar, ev) * m.duration);
      } else if (dragging === "fs-prog") {
        const bar = document.querySelector('[data-role="fs-prog"]');
        if (bar && m.duration) seekTo(fracFromEvent(bar, ev) * m.duration);
      } else if (dragging === "volume") {
        const bar = document.querySelector('.kam-vol[data-role="volume"]') || ev.target.closest('.kam-vol');
        if (bar) setVolume(fracFromEvent(bar, ev));
      }
    }
    function onUp() { if (dragging === "volume") { persist(); } dragging = null; }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("touchstart", onDown, { passive: false });
    document.addEventListener("touchmove", onMove, { passive: false });
    document.addEventListener("touchend", onUp);
  }
  function bindKeys() {
    document.addEventListener("keydown", function (e) {
      const m = M();
      if (m.auth && m.auth.open) {
        if (e.key === "Enter" && (e.target.id === "kamAuthPass" || e.target.id === "kamAuthUser")) { submitAuth(); e.preventDefault(); }
        return;
      }
      if (e.key === "Escape" && m.fullscreen) { toggleFullscreen(); e.preventDefault(); return; }
      if (e.key === " " && !/input|textarea/i.test((e.target.tagName || ""))) { togglePlay(); render(); e.preventDefault(); return; }
      if (e.key === "ArrowRight" && (e.ctrlKey || e.metaKey)) { next(); e.preventDefault(); return; }
      if (e.key === "ArrowLeft" && (e.ctrlKey || e.metaKey)) { prev(); e.preventDefault(); return; }
      const inp = e.target.classList && e.target.classList.contains("kam-search-input");
      if (inp && e.key === "Enter") { m.query = e.target.value; doSearch(); e.preventDefault(); }
    });
  }

  /* ===================== 菜单外部点击关闭 ===================== */
  function bindMenuClose() {
    document.addEventListener("click", function (e) {
      const m = M(); if (!m.menuOpen) return;
      const t = e.target; if (!t || !t.closest) return;
      if (t.closest('[data-role="fs-menu"]') || t.closest('[data-action="music-menu"]')) return;
      m.menuOpen = false; render();
    });
  }

﻿  /* ===================== 音乐授权（重建） ===================== */
  let _authStarting = false;

  function authUser() {
    return state.user || (window.SJ && SJ.state && SJ.state.user) || null;
  }

  function injectAuthStyles() {
    if (document.getElementById("kam-auth-styles")) return;
    const css = ".kam-auth-tip{font-size:12px;color:#6F7A93;line-height:1.7;padding:12px 18px 2px;}.kam-auth-user{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#F5F7FB;border-radius:10px;margin:6px 18px 2px;}.kam-auth-user .ka-av{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#0462EE,#3B82F6);color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;flex:0 0 36px;}.kam-auth-user .ka-meta{min-width:0;flex:1;}.kam-auth-user .ka-n{font-size:14px;font-weight:700;color:#13213B;}.kam-auth-user .ka-s{font-size:11px;color:#8B93A7;margin-top:2px;}.kam-auth-row{padding:8px 18px;}.kam-auth-row label{display:block;font-size:12px;color:#5A6478;margin-bottom:6px;font-weight:600;}.kam-auth-row input{width:100%;height:42px;border:1px solid #E3E8F0;border-radius:10px;padding:0 12px;font-size:14px;color:#13213B;outline:none;box-sizing:border-box;background:#fff;}.kam-auth-row input:focus{border-color:#0462EE;box-shadow:0 0 0 3px rgba(4,98,238,.12);}.kam-auth-err{padding:0 18px;min-height:16px;font-size:12px;color:#E5484D;}.kam-auth-foot{display:flex;gap:10px;padding:12px 18px 16px;}.kam-auth-foot button{flex:1;height:44px;border-radius:10px;border:none;background:#0462EE;color:#fff;font-size:14px;font-weight:700;cursor:pointer;}.kam-auth-foot button:hover{background:#0353cc;}.kam-auth-foot button:disabled{opacity:.6;cursor:not-allowed;}";
    const st = document.createElement("style"); st.id = "kam-auth-styles"; st.textContent = css; document.head.appendChild(st);
  }

  async function checkAuthorized() {
    const m = M();
    if (m.authorized) return true;
    try {
      const b = await fetch("/api/bootstrap", { credentials: "include", cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; });
      if (b && b.user) {
        state.user = b.user;
        if (b.prefs && b.prefs.music && b.prefs.music.authorized) { m.authorized = { at: Date.now() }; m.auth = null; return true; }
      }
    } catch (e) {}
    m.auth = { open: true, error: "", saving: false };
    render();
    return false;
  }

  function startMusicAfterAuth() {
    if (_authStarting) return;
    _authStarting = true;
    loadRecommend();
    loadLibrary();
    handleDeepLink();
  }

  function authHtml() {
    const m = M(); const a = m.auth || {}; const u = authUser();
    const nick = u ? (u.nickname || u.name || u.username || "深聚用户") : "";
    const initial = nick ? String(nick).slice(0, 1).toUpperCase() : "U";
    const shenjuNo = u ? (u.username || u.shenjuNo || "") : "";
    const h = [];
    h.push('<div class="kfr-mask"><div class="kfr-box">');
    h.push('<div class="kfr-head"><b>音乐服务授权</b></div>');
    h.push('<div class="kam-auth-tip">深聚音乐由酷狗正版音源提供支持。为保障音源服务合规使用，首次进入需验证您的深聚账号，验证通过后长期有效，无需重复授权。</div>');
    if (u) {
      h.push('<div class="kam-auth-user"><div class="ka-av">' + esc(initial) + '</div><div class="ka-meta"><div class="ka-n">' + esc(nick) + '</div><div class="ka-s">深聚号：' + esc(shenjuNo) + '</div></div></div>');
      h.push('<div class="kam-auth-row"><label>登录密码</label><input id="kamAuthPass" type="password" autocomplete="current-password" placeholder="请输入深聚登录密码以完成授权" /></div>');
    } else {
      h.push('<div class="kam-auth-row"><label>深聚号</label><input id="kamAuthUser" type="text" autocomplete="username" placeholder="请输入深聚号" /></div>');
      h.push('<div class="kam-auth-row"><label>登录密码</label><input id="kamAuthPass" type="password" autocomplete="current-password" placeholder="登录后将自动完成音乐授权" /></div>');
    }
    h.push('<div class="kam-auth-err">' + (a.error ? esc(a.error) : "") + '</div>');
    h.push('<div class="kam-auth-foot"><button data-action="music-auth-submit" ' + (a.saving ? "disabled" : "") + '>' + (a.saving ? "授权中…" : "一键授权") + '</button></div>');
    h.push('</div></div>');
    return h.join("");
  }

  async function submitAuth() {
    const m = M();
    if (!m.auth) m.auth = { open: true, error: "", saving: false };
    const a = m.auth;
    const passEl = document.getElementById("kamAuthPass");
    const password = passEl ? String(passEl.value || "") : "";
    const user = authUser();
    let username = "";
    if (!user) { const ue = document.getElementById("kamAuthUser"); username = ue ? String(ue.value || "").trim() : ""; }
    if (!user && !username) { a.error = "请输入深聚号"; render(); return; }
    if (!password) { a.error = "请输入登录密码"; render(); return; }
    a.saving = true; a.error = ""; render();
    try {
      if (!user) {
        const lr = await fetch("/api/login", { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: username, password: password }) }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, data: j }; }); });
        if (!lr.ok) throw new Error((lr.data && lr.data.error) || "登录失败，请检查深聚号与密码");
        state.user = lr.data.user || null;
      }
      const r = await fetch("/api/music/auth", { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: password }) }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, data: j }; }); });
      if (!r.ok) throw new Error((r.data && r.data.error) || "授权失败");
      m.authorized = { at: Date.now(), by: (authUser() || {}).id || "" };
      m.auth = null;
      render();
      toast("授权成功，欢迎使用深聚音乐");
      startMusicAfterAuth();
    } catch (e) {
      a.saving = false;
      a.error = (e && e.message) ? e.message : "授权失败，请重试";
      render();
    }
  }

  /* ===================== 启动 ===================== */
  async function ensureCatalog() {
    restore();
    const ok = await checkAuthorized();
    if (!ok) return;
    startMusicAfterAuth();
  }

  function embedHtml() {
    return '<div class="sj-music-embed">' + contentHtml() + bottomBarHtml() + '</div>';
  }
  function go(page) { const m = M(); m.page = page || "recommend"; render(); }
  function search(q) { const m = M(); m.query = q || ""; m.page = "search"; try { doSearch(); } catch (e) {} render(); }

  window.SJMusic = {
    musicHtml: musicHtml,
    settingsHtml: pageSettings,
    embedHtml: embedHtml,
    go: go,
    search: search,
    handleAction: handleAction,
    paint: paint,
    ensureCatalog: ensureCatalog,
    startPaintLoop: startPaintLoop,
    playTrack: playTrack,
    togglePlay: togglePlay,
    next: next,
    prev: prev,
    seekTo: seekTo,
    setVolume: setVolume,
    cycleMode: cycleMode,
    toggleFullscreen: toggleFullscreen
  };

  injectKamStyles(); injectMvStyles(); injectMobileStyles(); injectKugouMobileStyles(); injectAuthStyles();
  startPaintLoop();
  bindPointer();
  bindKeys();
  bindMenuClose();
  document.addEventListener("mousemove", pokeMvCtrl);
  document.addEventListener("touchstart", pokeMvCtrl, { passive: true });
  if (window.APP_MUSIC_ONLY) {
    ensureCatalog();
    render();
  } else if (window.__SJ_SHELL && window.SJ && SJ.render) {
    SJ.render();
  }
  window.__M = M;
})();
