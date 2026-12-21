/* desktop-shell.js —— 电脑版 QQ 风格三栏外壳（覆盖 S.desktop.desktopHtml） */
(function () {
  function boot() {
    const SJ = window.SJ;
    if (!SJ || !SJ.desktop || !SJ.state) { setTimeout(boot, 30); return; }
    if (window.__DSK_BOOTED) return;
    window.__DSK_BOOTED = true;

    const state = SJ.state;
    const esc = SJ.esc;
    const sh = (window.__DSK = window.__DSK || { tab: "messages", query: "", plusOpen: false, addFriendOpen: false, addFriendNo: "", addFriendError: "", addFriendBusy: false, addFriendResult: null, cloudSec: "", vipSec: "", svipSec: "", vipInfo: null, vipBusy: false, cloudBuyGb: 50, cloudFiles: null, cloudBusy: false, cloudUploading: false, cloudUploadName: "", cloudUploadPercent: 0, cloudError: "", settingsOpen: false, settingsTab: "arch", cloudBuyUnit: "GB", cashier: null, communityGuildId: null, communityChannelId: null, communityPosts: {}, communityBusy: false, communityError: "", communityCompose: false, communityDraft: { title: "", content: "" } });
    try { document.documentElement.classList.add("mode-desktop"); document.body.classList.add("mode-desktop"); } catch (e) {}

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
      more: '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/></svg>',
      cloud: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      vip: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 7l4 5 5-7 5 7 4-5-2 12H5L3 7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="5" y1="21" x2="19" y2="21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      svip: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 3h12l4 6-10 12L2 9l4-6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="2" y1="9" x2="22" y2="9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="12" y1="3" x2="9" y2="9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><line x1="12" y1="3" x2="15" y2="9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
      plus: '<svg viewBox="0 0 24 24" width="22" height="22"><line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
      settings: '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      upload: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="17 8 12 3 7 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="3" x2="12" y2="15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      download: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="7 10 12 15 17 10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      trash: '<svg viewBox="0 0 24 24" width="20" height="20"><polyline points="3 6 5 6 21 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 11v6M14 11v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      file: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="14 2 14 8 20 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      image: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/><polyline points="21 15 16 10 5 21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      video: '<svg viewBox="0 0 24 24" width="22" height="22"><polygon points="23 7 16 12 23 17 23 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><rect x="1" y="5" width="15" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
      doc: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="14 2 14 8 20 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="8" y1="13" x2="16" y2="13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><line x1="8" y1="17" x2="13" y2="17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
      archive: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="2" y="4" width="20" height="5" rx="1" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 9v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><line x1="10" y1="13" x2="14" y2="13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      crown: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 7l4 4 5-7 5 7 4-4-2 12H5L3 7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="5" y1="21" x2="19" y2="21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      diamond: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 3h12l4 6-10 12L2 9l4-6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><line x1="2" y1="9" x2="22" y2="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 3L9 9l3 12 3-12-3-6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
      card: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="2" y="5" width="20" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="2" y1="10" x2="22" y2="10" stroke="currentColor" stroke-width="1.8"/></svg>',
      sparkles: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
      help: '<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17" r="0.6" fill="currentColor"/></svg>',
      chart: '<svg viewBox="0 0 24 24" width="22" height="22"><line x1="12" y1="20" x2="12" y2="10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="6" y1="20" x2="6" y2="4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="18" y1="20" x2="18" y2="14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      speed: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 14l4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M3.5 18a9 9 0 1 1 17 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      eye: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
      share: '<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="18" cy="5" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="19" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5" stroke="currentColor" stroke-width="1.6"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5" stroke="currentColor" stroke-width="1.6"/></svg>',
      sync: '<svg viewBox="0 0 24 24" width="22" height="22"><polyline points="23 4 23 10 17 10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="1 20 1 14 7 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.5 9a9 9 0 0 1 14.8-3.4L23 10M1 14l4.7 4.4A9 9 0 0 0 20.5 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      shield: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
      harddrive: '<svg viewBox="0 0 24 24" width="22" height="22"><line x1="22" y1="12" x2="2" y2="12" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 4h13l3 8H2.5l3-8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 12v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
      check: '<svg viewBox="0 0 24 24" width="20" height="20"><polyline points="20 6 9 17 4 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      bolt: '<svg viewBox="0 0 24 24" width="22" height="22"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
      close: '<svg viewBox="0 0 24 24" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
      sun: '<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      community: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      heart: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      chat: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
      send: '<svg viewBox="0 0 24 24" width="18" height="18"><line x1="22" y1="2" x2="11" y2="13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><polygon points="22 2 15 22 11 13 2 9 22 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
      edit: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      wallet: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M20 12V8H6a2 2 0 0 1 0-4h12v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
      coin: '<svg viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v10M9.5 9.5c0-1 1.1-1.6 2.5-1.6s2.5.6 2.5 1.6-1.1 1.4-2.5 1.6-2.5.6-2.5 1.6 1.1 1.6 2.5 1.6 2.5-.6 2.5-1.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
      dev: '<svg viewBox="0 0 24 24" width="22" height="22"><polyline points="16 18 22 12 16 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="8 6 2 12 8 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    };

    const RAIL = [
      { id: "messages", label: "消息", svg: I.msg },
      { id: "contacts", label: "联系人", svg: I.contacts },
      { id: "community", label: "社区", svg: I.community },
      { id: "cloud", label: "云盘", svg: I.cloud },
      { id: "vip", label: "VIP中心", svg: I.vip },
      { id: "svip", label: "SVIP中心", svg: I.svip },
      { id: "games", label: "游戏", svg: I.game },
      { id: "mini", label: "小程序", svg: I.grid }
    ];

    function tabLabel(id) {
      const m = { messages: "消息", contacts: "联系人", community: "社区", cloud: "深聚云盘", vip: "VIP中心", svip: "SVIP中心", games: "游戏", mini: "小程序中心" };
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
      return '<div class="dsk-empty"><div class="dsk-empty-ico">' + I.msg + '</div><p>' + esc(tip) + "</p></div>";
    }

    function cloudHtml() {
      const secs = [
        { id: "", label: "功能总览", ico: I.cloud },
        { id: "space", label: "账号与空间", ico: I.harddrive },
        { id: "speed", label: "上传下载速度", ico: I.bolt },
        { id: "files", label: "文件管理", ico: I.folder },
        { id: "preview", label: "预览与在线操作", ico: I.eye },
        { id: "share", label: "分享与协作", ico: I.share },
        { id: "sync", label: "同步与备份", ico: I.sync }
      ];
      return secs.map(function (s) {
        return '<button class="dsk-cloud-nav' + (sh.cloudSec === s.id ? " active" : "") + '" data-action="dsk-cloud-sec" data-id="' + esc(s.id) + '"><span class="dsk-cloud-nav-ico">' + s.ico + '</span>' + esc(s.label) + '</button>';
      }).join("");
    }

    function cloudMainHtml() {
      let h = '<div class="dsk-cloud" id="dskCloudMain">';
      h += '<div class="dsk-cloud-hero"><div class="dsk-cloud-hero-ico">' + I.cloud + '</div>';
      h += '<h1>深聚云盘</h1><p>安全 · 高速 · 多端同步，你的随身数字空间</p></div>';
      h += cloudFileManagerHtml();
      h += '<div class="dsk-cloud-sections">';
      h += cloudBuyCardHtml();
      h += cloudSection("space", "一、账号与空间", [
        ["普通用户、VIP 用户、SVIP 用户的永久云空间相同。"],
        ["云空间支持购买永久空间："],
        ["普通用户：9 折", true],
        ["VIP 用户：VIP 期内 85 折", true],
        ["SVIP 用户：VIP 期内 8 折", true]
      ]);
      h += cloudSection("speed", "二、上传与下载速度", [
        ["普通用户：文件上传/下载速度 50MB/s。每日前 30 分钟自动加速至 150MB/s，30 分钟后恢复为 50MB/s。"],
        ["VIP 用户：文件上传/下载速度 100MB/s。每日前 30 分钟自动加速至 200MB/s，30 分钟后恢复为 100MB/s。"],
        ["SVIP 用户：文件上传/下载速度 200MB/s。每日前 30 分钟自动加速至 400MB/s，30 分钟后恢复为 200MB/s。"]
      ]);
      h += cloudSection("files", "三、文件管理", [
        ["支持文件上传、下载、删除、重命名、移动、复制。"],
        ["支持文件夹创建与多级目录管理。"],
        ["支持批量上传、批量下载。"],
        ["支持断点续传与大文件分片上传。"],
        ["支持按文件名搜索，按时间、大小、类型排序。"],
        ["支持列表视图与网格视图切换。"],
        ["支持回收站，删除文件可恢复。"],
        ["支持收藏/星标常用文件。"]
      ]);
      h += cloudSection("preview", "四、预览与在线操作", [
        ["支持图片、视频、音频在线预览。"],
        ["支持 Office 文档在线查看。"],
        ["支持在线压缩/解压。"]
      ]);
      h += cloudSection("share", "五、分享与协作", [
        ["支持生成分享链接。"],
        ["支持设置提取码与分享有效期。"],
        ["支持分享权限控制（仅查看/可下载）。"]
      ]);
      h += cloudSection("sync", "六、同步与备份", [
        ["支持多端同步。"],
        ["支持相册自动备份。"],
        ["支持通讯录/文件自动备份。"]
      ]);
      h += '</div></div>';
      return h;
    }

    function cloudSection(id, title, rows) {
      let h = '<section class="dsk-cloud-sec" id="dsk-cloud-' + esc(id) + '">';
      h += '<h2>' + esc(title) + '</h2><ul>';
      rows.forEach(function (r) {
        const text = r[0];
        const indented = r[1] === true;
        h += '<li' + (indented ? ' class="indented"' : '') + '>' + esc(text) + '</li>';
      });
      h += '</ul></section>';
      return h;
    }

    const VIP_PRIVS = [
      { icon: I.cloud, cat: "云盘空间", items: ["永久免费空间与所有用户相同（10GB）", "可享积分购买永久空间折扣", "VIP 期内 85 折 / SVIP 期内 8 折"] },
      { icon: I.bolt, cat: "传输加速", items: ["VIP：100MB/s，每日前 30 分钟加速至 200MB/s", "SVIP：200MB/s，每日前 30 分钟加速至 400MB/s", "大文件分片上传与断点续传"] },
      { icon: I.music, cat: "音乐特权", items: ["VIP：无损音质畅听", "SVIP：母带级音质 + 专属音效", "全站去广告"] },
      { icon: I.msg, cat: "消息特权", items: ["消息记录云端漫游", "专属表情包与气泡", "大文件传输上限提升"] },
      { icon: I.crown, cat: "身份特权", items: ["专属铭牌与昵称颜色", "VIP/SVIP 专属进场特效", "专属徽章与头像框"] },
      { icon: I.shield, cat: "专属服务", items: ["优先客服通道", "新功能优先体验", "活动专属奖励"] }
    ];
    function vipInfo() {
      const u = state.user || {};
      if (sh.vipInfo) return sh.vipInfo;
      const lvl = u.vipLevel || 0;
      return { vipLevel: lvl, vipLabel: lvl >= 2 ? "SVIP" : lvl >= 1 ? "VIP" : "普通用户", balance: u.points || 0, baseSpaceGb: 10, cloudSpace: u.cloudSpace || 0, totalSpaceGb: 10 + (u.cloudSpace || 0), pricePerGb: 100, discount: lvl >= 2 ? 0.8 : lvl >= 1 ? 0.85 : 0.9, plans: {}, vipExpiry: u.vipExpiry || 0, vipPermanent: u.vipPermanent === true };
    }
    function loadVipInfo() {
      SJ.api("GET", "/api/vip").then(function (d) {
        sh.vipInfo = d;
        if (state.user) { state.user.vipLevel = d.vipLevel; state.user.points = d.balance; state.user.cloudSpace = d.cloudSpace; state.user.vipExpiry = d.vipExpiry; state.user.vipPermanent = d.vipPermanent; }
        SJ.render();
      }).catch(function () {});
    }
    function fmtExpiry(ts) {
      if (!ts) return "";
      const d = new Date(ts);
      const p = function (n) { return n < 10 ? "0" + n : "" + n; };
      return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
    }
    function vipStatusBadge(level) {
      if (level >= 2) return '<span class="dsk-vip-badge svip">SVIP</span>';
      if (level >= 1) return '<span class="dsk-vip-badge vip">VIP</span>';
      return '<span class="dsk-vip-badge none">普通用户</span>';
    }
    function vipNavHtml() {
      const secs = [{ id: "", label: "开通与特权", ico: I.crown }, { id: "priv", label: "全部特权", ico: I.sparkles }, { id: "space", label: "云盘权益", ico: I.cloud }, { id: "faq", label: "常见问题", ico: I.help }];
      return secs.map(function (s) { return '<button class="dsk-cloud-nav' + (sh.vipSec === s.id ? " active" : "") + '" data-action="dsk-vip-sec" data-id="' + s.id + '"><span class="dsk-cloud-nav-ico">' + s.ico + '</span>' + s.label + '</button>'; }).join("");
    }
    function svipNavHtml() {
      const secs = [{ id: "", label: "升级 SVIP", ico: I.diamond }, { id: "priv", label: "全部特权", ico: I.sparkles }, { id: "space", label: "云盘权益", ico: I.cloud }, { id: "compare", label: "等级对比", ico: I.chart }];
      return secs.map(function (s) { return '<button class="dsk-cloud-nav' + (sh.svipSec === s.id ? " active" : "") + '" data-action="dsk-svip-sec" data-id="' + s.id + '"><span class="dsk-cloud-nav-ico">' + s.ico + '</span>' + s.label + '</button>'; }).join("");
    }
    function privilegeListHtml() {
      return VIP_PRIVS.map(function (g) {
        let h = '<div class="dsk-priv-group"><div class="dsk-priv-cat">' + (g.icon || '') + g.cat + '</div><ul>';
        g.items.forEach(function (it) { h += '<li>' + it + '</li>'; });
        return h + '</ul></div>';
      }).join("");
    }
    function planCardHtml(key, plan, info) {
      const curLvl = info.vipLevel || 0;
      const owned = (plan.level <= curLvl);
      const balance = info.balance || 0;
      const afford = balance >= plan.price;
      let tag = "";
      if (owned) tag = '<span class="dsk-plan-tag owned">已拥有</span>';
      else if (plan.perm) tag = '<span class="dsk-plan-tag perm">永久</span>';
      const disabled = owned || !afford || sh.vipBusy;
      return '<div class="dsk-plan-card' + (plan.level >= 2 ? " svip" : " vip") + '">' +
        '<div class="dsk-plan-head"><b>' + plan.label + '</b>' + tag + '</div>' +
        '<div class="dsk-plan-price"><b>' + plan.price + '</b><span>积分</span></div>' +
        (plan.days ? '<div class="dsk-plan-sub">有效期 ' + plan.days + ' 天</div>' : '<div class="dsk-plan-sub">永久有效</div>') +
        '<button class="dsk-plan-btn" data-action="dsk-vip-buy" data-id="' + key + '"' + (disabled ? ' disabled' : '') + '>' + (owned ? '已开通' : afford ? (sh.vipBusy ? '处理中…' : '立即开通') : '积分不足') + '</button>' +
        '</div>';
    }
    function vipMainHtml() {
      const info = vipInfo();
      const plans = info.plans || {};
      let h = '<div class="dsk-vip" id="dskVipMain">';
      h += '<div class="dsk-vip-hero vip"><div class="dsk-vip-hero-ico">' + I.crown + '</div>';
      h += '<h1>VIP 中心</h1><p>解锁会员特权，享受更高速的云盘与更丰富的体验</p>';
      h += '<div class="dsk-vip-status">当前：' + vipStatusBadge(info.vipLevel) + '<span class="dsk-vip-bal">积分余额：<b>' + (info.balance || 0) + '</b></span>';
      if (info.vipLevel >= 1) {
        if (info.vipPermanent) h += '<span class="dsk-vip-exp">永久有效</span>';
        else if (info.vipExpiry) h += '<span class="dsk-vip-exp">到期：' + fmtExpiry(info.vipExpiry) + '</span>';
      }
      h += '</div></div>';
      h += '<div class="dsk-vip-body">';
      h += '<section class="dsk-vip-sec" id="dsk-vip-"><h2>开通 VIP</h2><div class="dsk-plans">';
      ["vip_month", "vip_year", "vip_perm"].forEach(function (k) { if (plans[k]) h += planCardHtml(k, plans[k], info); });
      h += '</div><p class="dsk-vip-tip">VIP 期内购买永久云空间享 85 折；升级 SVIP 请前往 SVIP 中心。</p></section>';
      h += '<section class="dsk-vip-sec" id="dsk-vip-priv"><h2>全部特权</h2><div class="dsk-priv-grid">' + privilegeListHtml() + '</div></section>';
      h += '<section class="dsk-vip-sec" id="dsk-vip-space"><h2>云盘权益</h2><ul class="dsk-bul">';
      h += '<li>永久免费空间 10GB，与所有用户相同。</li><li>VIP 期内购买永久云空间享 <b>85 折</b>。</li>';
      h += '<li>上传/下载速度 100MB/s，每日前 30 分钟自动加速至 200MB/s。</li><li>已购永久空间：<b>' + (info.cloudSpace || 0) + ' GB</b>，总空间：<b>' + (info.totalSpaceGb || 10) + ' GB</b>。</li>';
      h += '</ul></section>';
      h += '<section class="dsk-vip-sec" id="dsk-vip-faq"><h2>常见问题</h2><ul class="dsk-bul">';
      h += '<li>Q：积分如何获得？A：完成新手引导赠送、系统活动、管理员充值。</li><li>Q：VIP 到期后已购空间会收回吗？A：已购买的永久云空间不会收回，仅 VIP 权益到期。</li>';
      h += '<li>Q：可以升级 SVIP 吗？A：在 SVIP 中心开通，剩余时间可叠加。</li></ul></section>';
      h += '</div></div>';
      return h;
    }
    function svipMainHtml() {
      const info = vipInfo();
      const plans = info.plans || {};
      let h = '<div class="dsk-vip svip-page" id="dskSvipMain">';
      h += '<div class="dsk-vip-hero svip"><div class="dsk-vip-hero-ico">' + I.diamond + '</div>';
      h += '<h1>SVIP 中心</h1><p>尊享顶级特权，极速云盘与全平台顶级体验</p>';
      h += '<div class="dsk-vip-status">当前：' + vipStatusBadge(info.vipLevel) + '<span class="dsk-vip-bal">积分余额：<b>' + (info.balance || 0) + '</b></span>';
      if (info.vipLevel >= 1) {
        if (info.vipPermanent) h += '<span class="dsk-vip-exp">永久有效</span>';
        else if (info.vipExpiry) h += '<span class="dsk-vip-exp">到期：' + fmtExpiry(info.vipExpiry) + '</span>';
      }
      h += '</div></div>';
      h += '<div class="dsk-vip-body">';
      h += '<section class="dsk-vip-sec" id="dsk-svip-"><h2>升级 SVIP</h2><div class="dsk-plans">';
      ["svip_month", "svip_year", "svip_perm"].forEach(function (k) { if (plans[k]) h += planCardHtml(k, plans[k], info); });
      h += '</div><p class="dsk-vip-tip">SVIP 期内购买永久云空间享 8 折，上传/下载速度高达 400MB/s（每日前 30 分钟）。</p></section>';
      h += '<section class="dsk-vip-sec" id="dsk-svip-priv"><h2>全部特权</h2><div class="dsk-priv-grid">' + privilegeListHtml() + '</div></section>';
      h += '<section class="dsk-vip-sec" id="dsk-svip-space"><h2>云盘权益</h2><ul class="dsk-bul">';
      h += '<li>永久免费空间 10GB，与所有用户相同。</li><li>SVIP 期内购买永久云空间享 <b>8 折</b>。</li>';
      h += '<li>上传/下载速度 200MB/s，每日前 30 分钟自动加速至 400MB/s。</li><li>已购永久空间：<b>' + (info.cloudSpace || 0) + ' GB</b>，总空间：<b>' + (info.totalSpaceGb || 10) + ' GB</b>。</li>';
      h += '</ul></section>';
      h += '<section class="dsk-vip-sec" id="dsk-svip-compare"><h2>等级对比</h2>';
      h += '<div class="dsk-compare"><table><thead><tr><th>特权</th><th>普通用户</th><th>VIP</th><th>SVIP</th></tr></thead><tbody>';
      const rows = [["云盘免费空间","10GB","10GB","10GB"],["购永久空间折扣","9 折","85 折","8 折"],["传输速度","50MB/s","100MB/s","200MB/s"],["每日加速（30分钟）","150MB/s","200MB/s","400MB/s"],["音乐音质","标准","无损","母带级"],["消息漫游","—","✓","✓"],["专属标识","—","VIP 铭牌","SVIP 铭牌"]];
      rows.forEach(function (r) { h += '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; });
      h += '</tbody></table></div></section>';
      h += '</div></div>';
      return h;
    }
    function buyVip(key) {
      openCashier("vip", { planId: key });
    }
    function fmtSize(bytes) {
      bytes = Number(bytes) || 0;
      if (bytes < 1024) return bytes + " B";
      var u = ["KB", "MB", "GB", "TB"], i = 0, n = bytes / 1024;
      while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
      return n.toFixed((n >= 100 || i === 0) ? 0 : 1) + " " + u[i];
    }
    function cloudExtIcon(name) {
      var n = String(name || "").toLowerCase(), m = n.match(/\.([a-z0-9]+)$/), ext = m ? m[1] : "";
      if (/^(png|jpe?g|gif|webp|bmp|svg|ico)$/.test(ext)) return "image";
      if (/^(mp4|webm|mov|avi|mkv|flv)$/.test(ext)) return "video";
      if (/^(mp3|wav|flac|aac|ogg|m4a)$/.test(ext)) return "music";
      if (/^(zip|rar|7z|tar|gz)$/.test(ext)) return "archive";
      if (/^(txt|md|pdf|doc|docx|xls|xlsx|ppt|pptx|csv|rtf)$/.test(ext)) return "doc";
      return "file";
    }
    function loadCloudFiles() {
      sh.cloudBusy = true;
      SJ.api("GET", "/api/cloud/files").then(function (d) {
        sh.cloudBusy = false;
        sh.cloudFiles = d.files || [];
        sh.cloudQuota = { used: d.usedBytes || 0, total: d.totalBytes || 0 };
        sh.cloudError = "";
        if (sh.tab === "cloud") SJ.render();
      }).catch(function (e) {
        sh.cloudBusy = false; sh.cloudFiles = [];
        sh.cloudError = (e && e.message) || "加载失败";
        if (sh.tab === "cloud") SJ.render();
      });
    }
    function cloudFileManagerHtml() {
      var q = sh.cloudQuota || { used: 0, total: 0 };
      var total = q.total || 0, used = q.used || 0;
      var pct = total > 0 ? Math.min(100, Math.round(used * 100 / total)) : 0;
      var h = '<section class="dsk-cfm">';
      h += '<div class="dsk-cfm-top"><div class="dsk-cfm-quota"><span class="dsk-cfm-qico">' + I.harddrive + '</span>';
      h += '<div class="dsk-cfm-qinfo"><div><b>' + fmtSize(used) + '</b> / ' + fmtSize(total) + ' <em>' + pct + '%</em></div>';
      h += '<div class="dsk-cfm-bar2"><i style="width:' + pct + '%"></i></div></div></div>';
      h += '<div class="dsk-cfm-actions">';
      h += '<label class="dsk-cfm-btn primary' + (sh.cloudUploading ? ' disabled' : '') + '">' + I.upload + '<span>' + (sh.cloudUploading ? '上传中…' : '上传文件') + '</span>';
      h += '<input type="file" id="dskCloudFileInput" style="display:none" multiple></label>';
      h += '<button class="dsk-cfm-btn" data-action="dsk-cloud-refresh">' + I.sync + '<span>刷新</span></button>';
      h += '</div></div>';
      if (sh.cloudUploading) {
        h += '<div class="dsk-cfm-uprow"><span class="dsk-cfm-upname">' + esc(sh.cloudUploadName) + '</span>';
        h += '<div class="dsk-cfm-bar2 sm"><i style="width:' + (sh.cloudUploadPercent || 0) + '%"></i></div>';
        h += '<span class="dsk-cfm-uppct">' + (sh.cloudUploadPercent || 0) + '%</span></div>';
      }
      if (sh.cloudError) h += '<div class="dsk-cfm-err">' + esc(sh.cloudError) + '</div>';
      if (sh.cloudFiles === null && !sh.cloudError) {
        h += '<div class="dsk-cfm-empty">' + I.cloud + '<p>' + (sh.cloudBusy ? '加载中…' : '点击「上传文件」开始使用深聚云盘') + '</p></div>';
      } else if ((sh.cloudFiles || []).length === 0) {
        h += '<div class="dsk-cfm-empty">' + I.cloud + '<p>暂无文件，点击「上传文件」上传</p></div>';
      } else {
        h += '<div class="dsk-cfm-list"><div class="dsk-cfm-head"><span>文件名</span><span class="c">大小</span><span class="c">上传时间</span><span class="c">操作</span></div>';
        sh.cloudFiles.forEach(function (f) {
          var ico = I[cloudExtIcon(f.name)] || I.file;
          h += '<div class="dsk-cfm-row"><span class="dsk-cfm-name">' + ico + esc(f.name) + '</span>';
          h += '<span class="dsk-cfm-size c">' + fmtSize(f.size) + '</span>';
          h += '<span class="dsk-cfm-time c">' + esc(String(f.uploadedAt || "").replace("T", " ").slice(0, 16)) + '</span>';
          h += '<span class="dsk-cfm-ops c">';
          h += '<button class="dsk-cfm-op" data-action="dsk-cloud-download" data-id="' + esc(f.id) + '" title="下载">' + I.download + '</button>';
          h += '<button class="dsk-cfm-op danger" data-action="dsk-cloud-delete" data-id="' + esc(f.id) + '" title="删除">' + I.trash + '</button>';
          h += '</span></div>';
        });
        h += '</div>';
      }
      h += '</section>';
      return h;
    }
    function cloudUploadFile(file) {
      if (sh.cloudUploading) return;
      sh.cloudUploading = true; sh.cloudUploadName = file.name; sh.cloudUploadPercent = 0; sh.cloudError = "";
      SJ.render();
      var url = "/api/cloud/upload?name=" + encodeURIComponent(file.name) + "&type=" + encodeURIComponent(file.type || "application/octet-stream");
      var xhr = new XMLHttpRequest();
      xhr.open("POST", url, true);
      xhr.withCredentials = true;
      xhr.upload.onprogress = function (ev) {
        if (ev.lengthComputable) { sh.cloudUploadPercent = Math.round(ev.loaded * 100 / ev.total); SJ.render(); }
      };
      xhr.onload = function () {
        sh.cloudUploading = false; sh.cloudUploadPercent = 0;
        if (xhr.status >= 200 && xhr.status < 300) { SJ.toast("上传成功"); loadCloudFiles(); loadVipInfo(); processCloudQueue(); }
        else {
          var msg = "上传失败";
          try { msg = JSON.parse(xhr.responseText).message || msg; } catch (e) {}
          sh.cloudError = msg; SJ.toast(msg); SJ.render(); processCloudQueue();
        }
      };
      xhr.onerror = function () { sh.cloudUploading = false; sh.cloudError = "网络错误"; SJ.toast("网络错误"); SJ.render(); processCloudQueue(); };
      xhr.send(file);
    }
    function cloudDownloadFile(id) {
      var f = (sh.cloudFiles || []).find(function (x) { return x.id === id; });
      var name = f ? f.name : "download";
      SJ.toast("开始下载…");
      fetch("/api/cloud/download?id=" + encodeURIComponent(id), { credentials: "same-origin" })
        .then(function (r) { if (!r.ok) throw new Error("下载失败"); return r.blob(); })
        .then(function (blob) {
          var a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = name;
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        })
        .catch(function (e) { SJ.toast(e.message || "下载失败"); });
    }
    function cloudDeleteFile(id) {
      var f = (sh.cloudFiles || []).find(function (x) { return x.id === id; });
      if (!confirm("确定删除「" + (f ? f.name : "该文件") + "」？删除后不可恢复。")) return;
      SJ.api("POST", "/api/cloud/delete", { id: id }).then(function () {
        SJ.toast("已删除"); loadCloudFiles();
      }).catch(function (e) { SJ.toast(e && e.message ? e.message : "删除失败"); });
    }
    function escH(t) {
      return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
    function cloudAmountVal() { return Number(sh.cloudBuyGb) || 0; }
    function cloudUnitVal() {
      const u = String(sh.cloudBuyUnit || "GB").toUpperCase();
      return (u === "MB" || u === "TB") ? u : "GB";
    }
    function cloudUnitMult() {
      const u = cloudUnitVal();
      return u === "MB" ? (1 / 1024) : u === "TB" ? 1024 : 1;
    }
    function cloudPricePerGb() { const info = vipInfo(); return info.pricePerGb || 100; }
    function cloudDiscount() { const info = vipInfo(); return info.discount || 1; }
    function cloudLocalPrice() {
      const gb = cloudAmountVal() * cloudUnitMult();
      const raw = gb * cloudPricePerGb() * cloudDiscount();
      return Math.max(0.01, Math.round(raw * 100) / 100);
    }
    function cloudLocalOriginal() {
      const gb = cloudAmountVal() * cloudUnitMult();
      return Math.round(gb * cloudPricePerGb() * 100) / 100;
    }
    function updateCloudBuyPrice() {
      const el = document.getElementById("dskCloudBuyPrice");
      const dsc = document.getElementById("dskCloudBuyDesc");
      const price = cloudLocalPrice();
      const orig = cloudLocalOriginal();
      const disc = cloudDiscount();
      if (el) el.textContent = disc < 1 ? (price.toFixed(2) + " 积分（原价 " + orig.toFixed(2) + "）") : (price.toFixed(2) + " 积分");
      if (dsc) dsc.textContent = "实付 " + price.toFixed(2) + " 积分，永久获得 " + (cloudAmountVal() || 0) + " " + cloudUnitVal() + " 云空间";
      if (sh.cashier && sh.cashier.bizType === "cloud") cashierPreview();
    }
    function cloudBuyCardHtml() {
      const pricePerGb = cloudPricePerGb();
      const disc = cloudDiscount();
      const price = cloudLocalPrice();
      const orig = cloudLocalOriginal();
      const presets = [
        { amount: 500, unit: "MB" }, { amount: 1, unit: "GB" }, { amount: 10, unit: "GB" },
        { amount: 100, unit: "GB" }, { amount: 500, unit: "GB" }, { amount: 1, unit: "TB" }, { amount: 5, unit: "TB" }
      ];
      let h = '<div class="dsk-buycard"><div class="dsk-buycard-h">';
      h += '<span class="dsk-buycard-ico">' + I.card + '</span>';
      h += '<div><div class="dsk-buycard-t">购买永久云空间</div>';
      h += '<div class="dsk-buycard-d">单价 ' + pricePerGb.toFixed(2) + ' 积分 / GB' + (disc < 1 ? ' · 当前 ' + (disc * 10).toFixed(1) + ' 折' : '') + '</div></div></div>';
      h += '<div class="dsk-cloud-presets">';
      presets.forEach(function (p) {
        const active = (Math.abs((Number(sh.cloudBuyGb) || 0) - p.amount) < 1e-9 && cloudUnitVal() === p.unit) ? ' is-active' : '';
        h += '<button class="dsk-cloud-preset' + active + '" data-action="dsk-cloud-pick" data-id="' + p.amount + '" data-unit="' + p.unit + '">' + p.amount + ' ' + p.unit + '</button>';
      });
      h += '</div>';
      h += '<div class="dsk-cloud-amount">';
      h += '<input id="dskCloudBuyAmount" class="dsk-input" type="number" min="0.01" step="0.01" placeholder="自定义容量" value="' + (sh.cloudBuyGb || '') + '">';
      h += '<select id="dskCloudBuyUnit" class="dsk-select">';
      ["MB", "GB", "TB"].forEach(function (u) { h += '<option value="' + u + '"' + (cloudUnitVal() === u ? ' selected' : '') + '>' + u + '</option>'; });
      h += '</select>';
      h += '</div>';
      h += '<div class="dsk-gb-price" id="dskCloudBuyPrice">' + (disc < 1 ? (price.toFixed(2) + ' 积分（原价 ' + orig.toFixed(2) + '）') : (price.toFixed(2) + ' 积分')) + '</div>';
      h += '<div class="dsk-cloud-buy-desc" id="dskCloudBuyDesc">实付 ' + price.toFixed(2) + ' 积分，永久获得 ' + (cloudAmountVal() || 0) + ' ' + cloudUnitVal() + ' 云空间</div>';
      h += '<button class="dsk-cloud-buy" data-action="dsk-cloud-buy">' + I.card + ' 立即购买</button>';
      h += '</div>';
      return h;
    }
    function openCashier(bizType, detail) {
      sh.cashier = { bizType: bizType, detail: detail || {}, loading: true, busy: false, error: "", preview: null };
      SJ.render();
      cashierPreview();
    }
    function cashierPreview() {
      const c = sh.cashier;
      if (!c) return;
      c.loading = true; SJ.render();
      const body = { bizType: c.bizType };
      if (c.bizType === "cloud") { body.amount = cloudAmountVal(); body.unit = cloudUnitVal(); }
      else if (c.bizType === "vip") { body.planId = c.detail.planId; }
      SJ.api("POST", "/api/cashier/preview", body).then(function (r) {
        c.loading = false; c.preview = r; c.error = "";
        if (!c.detail.method) {
          const methods = r.methods || [];
          const def = methods.find(function (m) { return m.isDefault; }) || methods[0];
          if (def) c.detail.method = def.id;
        }
        SJ.render();
      }).catch(function (e) {
        c.loading = false; c.error = (e && e.message) || "加载失败"; SJ.render();
      });
    }
    function cashierModalHtml() {
      const c = sh.cashier;
      if (!c) return "";
      let h = '<div class="dsk-modal-mask dsk-cashier" data-action="cashier-close">';
      h += '<div class="dsk-modal-card">';
      h += '<div class="dsk-modal-hd"><div class="dsk-modal-title">收银台</div><button class="dsk-modal-x" data-action="cashier-close">' + I.close + '</button></div>';
      h += '<div class="dsk-modal-bd">';
      if (c.loading) h += '<div class="dsk-empty">' + I.sync + ' 正在生成订单…</div>';
      else if (c.error) h += '<div class="dsk-empty">' + escH(c.error) + '</div>';
      else if (c.preview) {
        const p = c.preview;
        h += '<div class="cashier-title">' + escH(p.label || "订单支付") + '</div>';
        h += '<div class="cashier-price">';
        if (p.discount < 1) h += '<span class="cashier-orig">' + Number(p.originalPrice || 0).toFixed(2) + '</span>';
        h += '<span class="cashier-now">' + Number(p.price || 0).toFixed(2) + ' 积分</span></div>';
        if (p.discount < 1) h += '<div class="cashier-hint">已享 ' + (p.discount * 10).toFixed(1) + ' 折优惠</div>';
        h += '<div class="cashier-balance">当前余额 <b>' + Number(p.balance || 0).toFixed(2) + '</b> 积分' + (p.enough ? '' : '（不足）') + '</div>';
        h += '<div class="cashier-section-title">选择支付方式</div>';
        h += '<div class="cashier-methods">';
        (p.methods || []).forEach(function (m) {
          const sel = (m.id === c.detail.method) ? ' is-selected' : '';
          const dis = m.enabled ? '' : ' is-disabled';
          h += '<button class="cashier-method' + sel + dis + '" data-action="cashier-method" data-id="' + m.id + '" data-enabled="' + (m.enabled ? 1 : 0) + '">';
          h += '<span class="cashier-method-name">' + escH(m.name) + '</span>';
          if (m.isDefault && m.enabled) h += '<span class="cashier-method-tag">默认</span>';
          if (!m.enabled) h += '<span class="cashier-method-off">即将开放</span>';
          h += '</button>';
        });
        h += '</div>';
        const __paySet = !!p.paySet;
        if (!__paySet) h += '<div class="cashier-warn">未设置支付密码，无法使用积分支付。请先到「钱包」设置 6 位支付密码。</div>';
        if (c.detail.method === "points" && __paySet) h += '<div class="cashier-paypwd"><span class="cashier-paypwd-label">支付密码</span><input id="cashierPayPwd" type="password" inputmode="numeric" maxlength="6" placeholder="每次付款必需 · 6 位数字" autocomplete="off" /></div>';
        h += '<div class="cashier-tip">支付方式可在「钱包 → 支付方式」中管理与切换</div>';
      }
      h += '</div>';
      const canPay = !c.loading && !!c.preview && !c.busy;
      h += '<div class="dsk-modal-ft">';
      h += '<button class="dsk-btn-line" data-action="cashier-close">取消</button>';
      h += '<button class="dsk-btn dsk-btn-primary" data-action="cashier-confirm" ' + (canPay ? '' : 'disabled') + '>' + (c.busy ? '处理中…' : '确认支付') + '</button>';
      h += '</div>';
      h += '</div></div>';
      return h;
    }
    function cashierConfirm() {
      const c = sh.cashier;
      if (!c || c.busy || !c.preview) return;
      const method = c.detail.method || "points";
      if (method !== "points") { SJ.toast("该支付方式即将开放，敬请期待"); return; }
      if (!c.preview.paySet) { SJ.toast("请先在钱包设置支付密码"); return; }
      const pwdEl = document.getElementById("cashierPayPwd");
      const payPassword = pwdEl ? String(pwdEl.value || "") : "";
      if (!/^\d{6}$/.test(payPassword)) { SJ.toast("请输入 6 位支付密码"); if (pwdEl) pwdEl.focus(); return; }
      c.busy = true; SJ.render();
      let url, body;
      if (c.bizType === "cloud") { url = "/api/cloud/buy"; body = { amount: cloudAmountVal(), unit: cloudUnitVal() }; }
      else if (c.bizType === "vip") { url = "/api/vip/buy"; body = { plan: c.detail.planId }; }
      else { c.busy = false; return; }
      body.payPassword = payPassword;
      SJ.api("POST", url, body).then(function () {
        c.busy = false; sh.cashier = null; SJ.toast("支付成功"); SJ.render();
        loadVipInfo(); loadCloudFiles();
      }).catch(function (e) {
        c.busy = false; c.error = (e && e.message) || "支付失败"; SJ.render();
      });
    }
    function buyCloudSpace() {
      const amt = cloudAmountVal();
      if (!amt || amt < 0.01) { SJ.toast("请输入有效的容量"); return; }
      openCashier("cloud", { method: "points" });
    }
    function allPostChannels() {
      const out = [];
      const guilds = state.guilds || [];
      guilds.forEach(function (g) {
        (g.categories || []).forEach(function (cat) {
          (cat.channels || []).forEach(function (ch) { if (ch.type === "post") out.push({ guild: g, channel: ch }); });
        });
      });
      return out;
    }
    function findChannel(chId) {
      if (!chId) return null;
      return allPostChannels().find(function (x) { return x.channel.id === chId; }) || null;
    }
    function ensureCommunity() {
      const channels = allPostChannels();
      if (!channels.length) { SJ.render(); return; }
      if (!sh.communityChannelId || !findChannel(sh.communityChannelId)) sh.communityChannelId = channels[0].channel.id;
      if (!sh.communityPosts[sh.communityChannelId]) loadCommunityPosts(sh.communityChannelId);
      else SJ.render();
    }
    function loadCommunityPosts(chId) {
      if (!chId) return;
      sh.communityBusy = true; SJ.render();
      SJ.api("GET", "/api/posts?channelId=" + encodeURIComponent(chId), {}).then(function (r) {
        sh.communityBusy = false;
        sh.communityPosts[chId] = (r && r.posts) ? r.posts : [];
        sh.communityError = "";
        SJ.render();
      }).catch(function (e) {
        sh.communityBusy = false; sh.communityPosts[chId] = []; sh.communityError = (e && e.message) || "加载失败"; SJ.render();
      });
    }
    function communityHtml() {
      const channels = allPostChannels();
      let h = '<div class="dsk-cloud-side">';
      h += '<div class="dsk-cloud-title"><span class="dsk-cloud-title-ico">' + I.community + '</span>社区</div>';
      if (sh.communityChannelId) h += '<button class="dsk-cloud-compose" data-action="dsk-community-compose">' + I.edit + ' 发帖</button>';
      if (!channels.length) { h += '<div class="dsk-empty">暂无可发帖分组<br><span style="opacity:.7">请先在聊天中加入社区</span></div>'; return h + '</div>'; }
      let lastGuild = null;
      channels.forEach(function (item) {
        if (item.guild.id !== lastGuild) { h += '<div class="dsk-com-guild">' + escH(item.guild.name) + '</div>'; lastGuild = item.guild.id; }
        const active = sh.communityChannelId === item.channel.id ? ' is-active' : '';
        h += '<button class="dsk-com-channel' + active + '" data-action="dsk-community-channel" data-id="' + item.channel.id + '">' + I.chat + ' ' + escH(item.channel.name) + '</button>';
      });
      h += '</div>';
      return h;
    }
    function communityMainHtml() {
      const chId = sh.communityChannelId;
      const found = findChannel(chId);
      const list = chId ? (sh.communityPosts[chId] || []) : [];
      let h = '<div class="dsk-cloud-main">';
      h += '<div class="dsk-cloud-hd"><div class="dsk-cloud-hd-l"><div class="dsk-cloud-hd-title">' + (found ? escH(found.channel.name) : '社区') + '</div>';
      h += '<div class="dsk-cloud-hd-sub">' + (found ? escH(found.guild.name) : '选择左侧发帖分组浏览帖子') + '</div></div>';
      h += '<div class="dsk-cloud-hd-r"><button class="dsk-cloud-act" data-action="dsk-community-refresh">' + I.sync + ' 刷新</button>';
      if (found) h += '<button class="dsk-cloud-act dsk-cloud-act-primary" data-action="dsk-community-compose">' + I.edit + ' 发帖</button>';
      h += '</div></div>';
      if (sh.communityError && !list.length) h += '<div class="dsk-empty">' + escH(sh.communityError) + '</div>';
      else if (!found) h += '<div class="dsk-empty">' + I.community + ' 请选择左侧发帖分组</div>';
      else if (sh.communityBusy) h += '<div class="dsk-empty">' + I.sync + ' 加载中…</div>';
      else if (!list.length) h += '<div class="dsk-empty">' + I.chat + ' 还没有帖子，快来抢沙发</div>';
      else {
        h += '<div class="dsk-post-list">';
        list.forEach(function (p) { h += communityPostCardHtml(p); });
        h += '</div>';
      }
      h += '</div>';
      return h;
    }
    function communityPostCardHtml(p) {
      const liked = p.liked ? ' is-liked' : '';
      let h = '<div class="dsk-post-card">';
      h += '<div class="dsk-post-hd"><span class="dsk-post-author" style="color:' + escH((p.author && p.author.color) || "#7f8fa6") + '">' + escH((p.author && p.author.name) || "未知用户") + '</span>';
      h += '<span class="dsk-post-time">' + (p.createdAt ? new Date(p.createdAt).toLocaleString() : '') + '</span></div>';
      h += '<div class="dsk-post-title">' + escH(p.title) + '</div>';
      h += '<div class="dsk-post-content">' + escH(p.content) + '</div>';
      h += '<div class="dsk-post-ft"><button class="dsk-post-like' + liked + '" data-action="dsk-community-like" data-id="' + p.id + '">' + I.heart + ' ' + (p.likes || 0) + '</button>';
      h += '<span class="dsk-post-cmt">' + I.chat + ' ' + ((p.comments && p.comments.length) || 0) + '</span>';
      if (p.isEssence) h += '<span class="dsk-post-tag">精华</span>';
      if (p.isPinned) h += '<span class="dsk-post-tag">置顶</span>';
      h += '</div></div>';
      return h;
    }
    function communityComposeHtml() {
      if (!sh.communityCompose) return "";
      const found = findChannel(sh.communityChannelId);
      let h = '<div class="dsk-modal-mask" data-action="dsk-community-compose-close"><div class="dsk-modal-card">';
      h += '<div class="dsk-modal-hd"><div class="dsk-modal-title">发布帖子' + (found ? ' · ' + escH(found.channel.name) : '') + '</div><button class="dsk-modal-x" data-action="dsk-community-compose-close">' + I.close + '</button></div>';
      h += '<div class="dsk-modal-bd">';
      if (sh.communityError) h += '<div class="dsk-error-line">' + escH(sh.communityError) + '</div>';
      h += '<input id="dskComposeTitle" class="dsk-input" placeholder="标题（1-60 字）" maxlength="60" value="' + escH((sh.communityDraft && sh.communityDraft.title) || "") + '">';
      h += '<textarea id="dskComposeContent" class="dsk-textarea" placeholder="正文内容（1-5000 字）" maxlength="5000">' + escH((sh.communityDraft && sh.communityDraft.content) || "") + '</textarea>';
      h += '</div>';
      h += '<div class="dsk-modal-ft"><button class="dsk-btn-line" data-action="dsk-community-compose-close">取消</button>';
      h += '<button class="dsk-btn dsk-btn-primary" data-action="dsk-community-submit" ' + (sh.communityBusy ? 'disabled' : '') + '>' + (sh.communityBusy ? '发布中…' : '发布') + '</button></div>';
      h += '</div></div>';
      return h;
    }
    function likePost(id) {
      SJ.api("POST", "/api/posts/" + encodeURIComponent(id) + "/like", {}).then(function () {
        if (sh.communityChannelId) loadCommunityPosts(sh.communityChannelId);
      }).catch(function (e) { SJ.toast(e && e.message ? e.message : "操作失败"); });
    }
    function submitCommunityPost() {
      const chId = sh.communityChannelId;
      if (!chId) { sh.communityError = "请先选择发帖分组"; SJ.render(); return; }
      const titleEl = document.getElementById("dskComposeTitle");
      const contentEl = document.getElementById("dskComposeContent");
      const title = (titleEl ? titleEl.value : "").trim();
      const content = (contentEl ? contentEl.value : "").trim();
      if (!title) { sh.communityError = "请输入标题"; SJ.render(); return; }
      if (!content) { sh.communityError = "请输入正文"; SJ.render(); return; }
      sh.communityBusy = true; SJ.render();
      SJ.api("POST", "/api/posts", { channelId: chId, title: title, content: content }).then(function () {
        sh.communityBusy = false; sh.communityCompose = false; sh.communityDraft = { title: "", content: "" }; sh.communityError = "";
        SJ.toast("发布成功");
        loadCommunityPosts(chId);
      }).catch(function (e) { sh.communityBusy = false; sh.communityError = (e && e.message) || "发布失败"; SJ.render(); });
    }
    function injectExtraCSS() {
      if (document.getElementById("dsk-extra-style")) return;
      const css = [
        ".dsk-cloud-amount{display:flex;gap:8px;margin:12px 0}",
        ".dsk-cloud-amount .dsk-input{flex:1}",
        ".dsk-select{padding:8px 10px;border-radius:8px;border:1px solid var(--border,#e3e8ef);background:var(--bg,#fff);color:var(--text,#1f2937);font-size:13px;min-width:72px}",
        ".dsk-cloud-presets{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}",
        ".dsk-cloud-preset{padding:6px 10px;border-radius:8px;border:1px solid var(--border,#e3e8ef);background:transparent;color:var(--text,#1f2937);font-size:12px;cursor:pointer}",
        ".dsk-cloud-preset.is-active{border-color:#6366f1;background:#eef2ff;color:#4f46e5}",
        ".dsk-cloud-buy-desc{font-size:12px;color:#64748b;margin:2px 0 10px}",
        ".dsk-cashier .dsk-modal-card{max-width:420px}",
        ".cashier-title{font-size:15px;font-weight:600;margin-bottom:10px}",
        ".cashier-price{display:flex;align-items:baseline;gap:10px;margin:8px 0}",
        ".cashier-orig{font-size:14px;color:#94a3b8;text-decoration:line-through}",
        ".cashier-now{font-size:26px;font-weight:700;color:#ef4444}",
        ".cashier-hint{font-size:12px;color:#f59e0b;margin-bottom:6px}",
        ".cashier-balance{font-size:13px;color:#475569;margin-bottom:14px}",
        ".cashier-balance b{color:#0f172a}",
        ".cashier-section-title{font-size:13px;font-weight:600;color:#334155;margin:8px 0 6px}",
        ".cashier-methods{display:flex;flex-direction:column;gap:6px}",
        ".cashier-method{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:10px;border:1px solid var(--border,#e3e8ef);background:var(--bg,#fff);cursor:pointer;font-size:13px}",
        ".cashier-method.is-selected{border-color:#6366f1;background:#eef2ff}",
        ".cashier-method.is-disabled{opacity:.55;cursor:not-allowed}",
        ".cashier-method-name{font-weight:500}",
        ".cashier-method-tag{font-size:11px;background:#6366f1;color:#fff;border-radius:6px;padding:2px 6px}",
        ".cashier-method-off{font-size:11px;color:#94a3b8}",
        ".cashier-tip{font-size:11px;color:#94a3b8;margin-top:10px}",
        ".cashier-warn{margin-top:10px;padding:8px 10px;border-radius:8px;background:#fef3c7;color:#b45309;font-size:12px;line-height:1.5}",
        ".cashier-paypwd{margin-top:10px;display:flex;align-items:center;gap:8px}",
        ".cashier-paypwd-label{font-size:13px;color:#334155;white-space:nowrap}",
        ".cashier-paypwd input{flex:1;min-width:0;padding:9px 10px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;outline:none;letter-spacing:4px;background:#fff;color:#0f172a}",
        ".cashier-paypwd input:focus{border-color:#6366f1}",
        ".dsk-com-guild{font-size:11px;color:#94a3b8;padding:10px 12px 4px;text-transform:uppercase;letter-spacing:.5px}",
        ".dsk-com-channel{display:flex;align-items:center;gap:6px;width:100%;text-align:left;padding:8px 12px;border:none;background:transparent;color:#475569;font-size:13px;border-radius:8px;cursor:pointer}",
        ".dsk-com-channel:hover{background:rgba(99,102,241,.08)}",
        ".dsk-com-channel.is-active{background:#eef2ff;color:#4f46e5;font-weight:600}",
        ".dsk-cloud-compose{width:calc(100% - 16px);margin:8px 8px;padding:8px;border:none;border-radius:8px;background:#6366f1;color:#fff;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}",
        ".dsk-post-list{display:flex;flex-direction:column;gap:10px;padding:4px 0}",
        ".dsk-post-card{border:1px solid var(--border,#e3e8ef);border-radius:12px;padding:14px;background:var(--bg,#fff)}",
        ".dsk-post-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}",
        ".dsk-post-author{font-size:13px;font-weight:600}",
        ".dsk-post-time{font-size:11px;color:#94a3b8}",
        ".dsk-post-title{font-size:15px;font-weight:600;color:#0f172a;margin:4px 0}",
        ".dsk-post-content{font-size:13px;color:#334155;line-height:1.6;white-space:pre-wrap;word-break:break-word;margin:4px 0 8px}",
        ".dsk-post-ft{display:flex;align-items:center;gap:14px}",
        ".dsk-post-like{display:inline-flex;align-items:center;gap:4px;border:none;background:transparent;color:#64748b;font-size:12px;cursor:pointer;padding:4px 6px;border-radius:6px}",
        ".dsk-post-like.is-liked{color:#ef4444}",
        ".dsk-post-cmt{display:inline-flex;align-items:center;gap:4px;color:#64748b;font-size:12px}",
        ".dsk-post-tag{font-size:11px;background:#fef3c7;color:#b45309;padding:2px 6px;border-radius:6px}",
        ".dsk-textarea{width:100%;min-height:160px;padding:10px;border:1px solid var(--border,#e3e8ef);border-radius:10px;font-size:13px;resize:vertical;box-sizing:border-box}",
        ".dsk-error-line{background:#fef2f2;color:#b91c1c;padding:8px 10px;border-radius:8px;font-size:12px;margin-bottom:8px}",
".dsk-buycard{background:linear-gradient(135deg,#243b55,#1a2a3d);border:1px solid #34506e;border-radius:14px;padding:16px;margin:12px 0}",
".dsk-buycard-h{display:flex;align-items:center;gap:12px;margin-bottom:10px}",
".dsk-buycard-ico{width:38px;height:38px;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,.1);border-radius:10px;color:#ffd54f}",
".dsk-buycard-ico svg{width:20px;height:20px}",
".dsk-buycard-t{font-size:15px;font-weight:700;color:#fff}",
".dsk-buycard-d{font-size:12px;color:#9fb6cc;margin-top:2px}",
".dsk-input{width:100%;box-sizing:border-box;background:#1f2937;border:1px solid #374151;border-radius:8px;padding:9px 12px;color:#e6e6e6;font-size:13px;outline:none;font-family:inherit}",
".dsk-input:focus{border-color:#5b8def}",
".dsk-select{background:#1f2937;border-color:#374151;color:#e6e6e6}",
".dsk-cloud-buy{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:8px;padding:11px 16px;border:none;border-radius:10px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit}",
".dsk-cloud-buy:active{transform:translateY(1px)}",
".dsk-modal-card{background:#2b2b2b;border:1px solid #444;border-radius:14px;max-width:92vw;width:440px;box-shadow:0 18px 50px rgba(0,0,0,.6);overflow:hidden}",
".dsk-modal-hd{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #3a3a3a}",
".dsk-modal-title{font-size:15px;font-weight:600;color:#fff}",
".dsk-modal-x{width:28px;height:28px;border:none;background:transparent;color:#9a9a9a;cursor:pointer;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;padding:0}",
".dsk-modal-x:hover{background:#3a3a3a;color:#fff}",
".dsk-modal-x svg{width:16px;height:16px}",
".dsk-modal-bd{padding:16px;max-height:60vh;overflow:auto}",
".dsk-modal-ft{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid #333}",
".dsk-btn{padding:8px 16px;border-radius:8px;border:1px solid #4a4a4a;background:#3a3a3a;color:#e6e6e6;font-size:13px;cursor:pointer;font-family:inherit}",
".dsk-btn:hover{background:#4a4a4a}",
".dsk-btn:disabled{opacity:.5;cursor:not-allowed}",
".dsk-btn-primary{background:#6366f1;border-color:#6366f1;color:#fff}",
".dsk-btn-primary:hover{background:#4f46e5}",
".dsk-btn-line{background:transparent;border-color:#4a4a4a;color:#bdbdbd}",
".dsk-textarea{background:#1f2937;border-color:#374151;color:#e6e6e6;font-family:inherit;outline:none}",
".dsk-textarea:focus{border-color:#5b8def}",
".dsk-cashier .cashier-title{color:#fff}",
".dsk-cashier .cashier-now{color:#f87171}",
".dsk-cashier .cashier-balance,.dsk-cashier .cashier-section-title{color:#cbd5e1}",
".dsk-cashier .cashier-method{background:#2a2a2a;border-color:#3a3a3a;color:#e6e6e6}",
".dsk-cashier .cashier-method.is-selected{background:#312e57;border-color:#6366f1}",
".dsk-cashier .cashier-warn{background:#422006;color:#fcd34d}",
".dsk-cashier .cashier-paypwd-label{color:#cbd5e1}",
".dsk-cashier .cashier-paypwd input{background:#1f2937;border-color:#374151;color:#f1f5f9}",
".dsk-post-card{background:#2a2a2a;border-color:#3a3a3a}",
".dsk-post-title{color:#f1f5f9}",
".dsk-post-content{color:#cbd5e1}",
".dsk-post-author{color:#e2e8f0}",
".dsk-com-channel{color:#cbd5e1}",
".dsk-com-channel:hover{background:rgba(99,102,241,.15)}",
".dsk-com-channel.is-active{background:#312e57;color:#c7d2fe}",
".dsk-cloud-side{background:transparent}",
".dsk-cloud-main{background:transparent;color:#e6e6e6}",
".dsk-cloud-hd-title{color:#fff}",
".dsk-cloud-hd-sub{color:#94a3b8}"
      ].join("");
      const style = document.createElement("style");
      style.id = "dsk-extra-style";
      style.textContent = css;
      (document.head || document.documentElement).appendChild(style);
    }
    function addFriendModalHtml() {
      if (!sh.addFriendOpen) return "";
      let h = '<div class="dsk-modal-mask" data-action="dsk-add-friend-close">';
      h += '<div class="dsk-modal" onclick="event.stopPropagation()">';
      h += '<div class="dsk-modal-head"><b>深聚号加好友</b><button class="dsk-modal-close" data-action="dsk-add-friend-close" title="关闭">' + I.close + '</button></div>';
      h += '<div class="dsk-modal-body">';
      h += '<div class="dsk-af-search"><input id="dskAddFriendNo" placeholder="输入深聚号 / 用户ID" value="' + esc(sh.addFriendNo) + '" autocomplete="off">';
      h += '<button class="dsk-af-go" data-action="dsk-add-friend-submit"' + (sh.addFriendBusy ? ' disabled' : '') + '>' + (sh.addFriendBusy ? '搜索中…' : '搜索') + '</button></div>';
      if (sh.addFriendError) h += '<div class="dsk-af-err">' + esc(sh.addFriendError) + '</div>';
      const r = sh.addFriendResult;
      if (r && r.user) {
        const u = r.user;
        h += '<div class="dsk-af-card">';
        h += avBox(u, 52);
        h += '<div class="dsk-af-info"><b>' + esc(u.name || u.username || "深聚用户") + '</b>';
        h += '<span>深聚号：' + esc(u.shenjuNo || u.username || u.id) + '</span>';
        if (u.region) h += '<span>' + esc(u.region) + '</span>';
        h += '</div>';
        h += '<div class="dsk-af-acts">';
        if (r.friendLevel > 0) {
          h += '<button class="dsk-af-btn done" disabled>已是好友</button>';
        } else {
          h += '<button class="dsk-af-btn primary" data-action="dsk-add-friend-add" data-id="' + esc(u.id) + '">加好友</button>';
        }
        h += '<button class="dsk-af-btn" data-action="dsk-add-friend-msg" data-id="' + esc(u.id) + '">发消息</button>';
        h += '</div></div>';
      } else if (r && r.notFound) {
        h += '<div class="dsk-af-empty">未找到该用户，请检查深聚号是否正确</div>';
      }
      h += '</div></div></div>';
      return h;
    }

    function openSettings() {
      try {
        if (window.chrome && window.chrome.webview && typeof window.chrome.webview.postMessage === "function") {
          window.chrome.webview.postMessage("open-settings");
          return;
        }
      } catch (e) {}
      sh.settingsOpen = true;
      sh.settingsTab = sh.settingsTab || "arch";
      SJ.render();
    }

    function settingsModalHtml() {
      if (!sh.settingsOpen) return "";
      const app = window.shenjuApp || {};
      const ver = app.version || "0.0.2";
      const isHost = !!(window.chrome && window.chrome.webview);
      let h = '<div class="dsk-modal-mask" data-action="dsk-settings-close">';
      h += '<div class="dsk-modal dsk-settings" onclick="event.stopPropagation()">';
      h += '<div class="dsk-modal-head"><b>设置</b><button class="dsk-modal-close" data-action="dsk-settings-close" title="关闭">' + I.close + '</button></div>';
      h += '<div class="dsk-settings-body">';
      h += '<div class="dsk-settings-side">';
      h += '<button class="dsk-settings-tab' + (sh.settingsTab === "arch" ? " active" : "") + '" data-action="dsk-settings-tab" data-id="arch">架构</button>';
      h += '<button class="dsk-settings-tab' + (sh.settingsTab === "about" ? " active" : "") + '" data-action="dsk-settings-tab" data-id="about">关于</button>';
      h += '<button class="dsk-settings-tab' + (sh.settingsTab === "music" ? " active" : "") + '" data-action="dsk-settings-tab" data-id="music">音乐</button>';
      h += '</div>';
      h += '<div class="dsk-settings-main">';
      if (sh.settingsTab === "about") {
        h += '<div class="dsk-about-logo">SJ</div>';
        h += '<h3>深聚</h3>';
        h += '<div class="dsk-about-ver">版本 ' + esc(ver) + '</div>';
        h += '<div class="dsk-about-desc">深聚电脑版 —— 基于 D1 架构内嵌原应用，完整保留原版配色与三栏布局，并在其基础上扩展云盘、VIP/SVIP 中心、积分钱包等入口。</div>';
        h += '<div class="dsk-about-meta"><span>主壳</span><b>D1.Desktop (Avalonia 11)</b></div>';
        h += '<div class="dsk-about-meta"><span>渲染</span><b>WebView2 (Chromium)</b></div>';
        h += '<div class="dsk-about-meta"><span>环境</span><b>' + (isHost ? "D1 内嵌" : "浏览器") + '</b></div>';
        if (!isHost) h += '<div class="dsk-about-hint">当前为浏览器环境，完整设置（含检查更新）请在 D1 客户端内打开。</div>';
      } else if (sh.settingsTab === "music") {
        h += '<div class="dsk-music-settings">';
        if (window.SJMusic && typeof SJMusic.settingsHtml === "function") {
          try { h += SJMusic.settingsHtml(); } catch (err) { h += '<div class="dsk-empty">音乐设置加载失败</div>'; }
        } else {
          h += '<div class="dsk-empty">音乐模块未加载</div>';
        }
        h += '</div>';
      } else {
        h += '<h4>D1 五层架构</h4>';
        const layers = [
          { name: "领域层 · D1.Core", desc: "实体、值对象、领域规则与仓储接口，纯业务内核，不依赖任何框架。" },
          { name: "基础设施层 · D1.Infrastructure", desc: "数据库、文件存储、日志、HTTP 等实现，承载领域层定义的接口。" },
          { name: "应用核心层 · D1.AppCore", desc: "用例编排、服务接口与跨层协调，连接领域逻辑与桌面壳。" },
          { name: "热更新层 · D1.Updater", desc: "版本检测、差异下载与静默热更，保证客户端可在线迭代。" },
          { name: "桌面壳层 · D1.Desktop", desc: "Avalonia 主窗口 + WebView2，内嵌原应用并提供原生设置窗口。" }
        ];
        layers.forEach(function (l) {
          h += '<div class="dsk-arch-item"><div class="dsk-arch-name">' + esc(l.name) + '</div><div class="dsk-arch-desc">' + esc(l.desc) + '</div></div>';
        });
        h += '<div class="dsk-arch-flow">领域层 → 基础设施层 → 应用核心层 → 桌面壳层（热更新层横切）</div>';
      }
      h += '</div></div></div></div>';
      return h;
    }

    function focusAddFriendNo() {
      setTimeout(function () {
        const el = document.getElementById("dskAddFriendNo");
        if (el) { el.focus(); try { el.select(); } catch (e) {} }
      }, 0);
    }

    function submitAddFriendSearch() {
      const no = (sh.addFriendNo || "").trim();
      if (!no) { sh.addFriendError = "请输入深聚号"; sh.addFriendResult = null; SJ.render(); focusAddFriendNo(); return; }
      sh.addFriendBusy = true; sh.addFriendError = ""; sh.addFriendResult = null; SJ.render();
      SJ.api("GET", "/api/users/" + encodeURIComponent(no)).then(function (data) {
        sh.addFriendBusy = false;
        if (data && data.user) sh.addFriendResult = { user: data.user, friendLevel: data.friendLevel || 0, hasDm: data.hasDm === true };
        else sh.addFriendResult = { notFound: true };
        SJ.render(); focusAddFriendNo();
      }).catch(function (e) {
        sh.addFriendBusy = false;
        sh.addFriendResult = { notFound: true };
        sh.addFriendError = e && e.message ? e.message : "用户不存在";
        SJ.render(); focusAddFriendNo();
      });
    }

    function dispatchAction(action, id) {
      const b = document.createElement("button");
      b.setAttribute("data-action", action);
      if (id) b.setAttribute("data-id", id);
      b.style.display = "none";
      (document.getElementById("root") || document.body).appendChild(b);
      b.click();
      b.remove();
    }
    function middleContent() {
      switch (sh.tab) {
        case "messages": return convListHtml();
        case "contacts": return contactsHtml();
        case "cloud": return cloudHtml();
        case "community": return communityHtml();
        case "vip": return vipNavHtml();
        case "svip": return svipNavHtml();
        case "games": return placeholderHtml("游戏中心开发中");
        case "mini": return placeholderHtml("小程序中心开发中");
        default: return convListHtml();
      }
    }

    function chatPane() {
      if (sh.tab === "cloud") return cloudMainHtml();
      if (sh.tab === "community") return communityMainHtml();
      if (sh.tab === "vip") return vipMainHtml();
      if (sh.tab === "svip") return svipMainHtml();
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
      if (isDm) h += '<button class="dsk-icon-btn" data-action="open-chat-settings" title="聊天设置">' + I.settings + '</button>';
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
      h += '<button class="dsk-rail-btn" data-action="open-wallet" title="积分钱包">' + I.wallet + "</button>";
      h += '<button class="dsk-rail-btn" data-action="dev-open" title="开发者平台">' + I.dev + "</button>";
      h += '<button class="dsk-rail-btn" data-action="open-settings" title="设置">' + I.settings + "</button>";
      h += '<button class="dsk-rail-btn" data-action="logout" title="退出登录">' + I.logout + "</button>";
      h += "</div>";
      h += "</div>";

      h += '<div class="dsk-mid">';
      h += '<div class="dsk-mid-head"><b>' + tabLabel(sh.tab) + '</b>';
      h += '<div class="dsk-mid-head-right"><span class="dsk-weather">' + I.sun + ' 深聚</span>';
      h += '<div class="dsk-plus-wrap">';
      h += '<button class="dsk-plus-btn' + (sh.plusOpen ? " open" : "") + '" data-action="dsk-plus-toggle" title="添加">' + I.plus + '</button>';
      if (sh.plusOpen) {
        h += '<div class="dsk-plus-menu">';
        h += '<button class="dsk-plus-item" data-action="dsk-add-friend-open"><span class="dsk-plus-item-ico">👤</span>深聚号加好友</button>';
        h += '</div>';
      }
      h += '</div></div></div>';
      if (sh.tab !== "cloud" && sh.tab !== "vip" && sh.tab !== "svip" && sh.tab !== "community") h += '<div class="dsk-search">' + I.search + '<input id="dskSearch" placeholder="搜索" value="' + esc(sh.query) + '" autocomplete="off"></div>';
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
      h += addFriendModalHtml();
      h += settingsModalHtml();
      h += cashierModalHtml();
      h += communityComposeHtml();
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
        if (id === "community") ensureCommunity();
        else if (id === "cloud") loadCloudFiles();
      } else if (act === "dsk-music") {
        state.musicOpen = true;
        SJ.render();
        if (window.SJMusic && SJMusic.ensureCatalog) SJMusic.ensureCatalog();
      } else if (act === "dsk-office") {
        window.open("/office", "_blank");
      } else if (act === "dsk-plus-toggle") {
        sh.plusOpen = !sh.plusOpen;
        SJ.render();
      } else if (act === "dsk-add-friend-open") {
        sh.plusOpen = false;
        sh.addFriendOpen = true;
        sh.addFriendNo = "";
        sh.addFriendError = "";
        sh.addFriendResult = null;
        SJ.render();
        focusAddFriendNo();
      } else if (act === "dsk-add-friend-close") {
        sh.addFriendOpen = false;
        SJ.render();
      } else if (act === "dsk-add-friend-submit") {
        submitAddFriendSearch();
      } else if (act === "dsk-add-friend-add") {
        if (!id) return;
        SJ.api("POST", "/api/friends", { userId: id, level: 3 }).then(function (data) {
          if (sh.addFriendResult && sh.addFriendResult.user && sh.addFriendResult.user.id === id) {
            sh.addFriendResult.friendLevel = (data && data.friendLevel) || 3;
          }
          SJ.toast("已加为好友，可无限发消息");
          SJ.render();
        }).catch(function (e) { SJ.toast(e && e.message ? e.message : "操作失败"); });
      } else if (act === "dsk-add-friend-msg") {
        sh.addFriendOpen = false;
        sh.plusOpen = false;
        SJ.render();
        dispatchAction("start-dm", id);
      } else if (act === "dsk-cloud-sec") {
        sh.cloudSec = id;
        SJ.render();
        setTimeout(function () {
          const tgt = id ? document.getElementById("dsk-cloud-" + id) : document.getElementById("dskCloudMain");
          if (tgt && tgt.scrollIntoView) tgt.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 0);
      } else if (act === "dsk-vip-sec") {
        sh.vipSec = id; SJ.render();
        setTimeout(function () { const tgt = id ? document.getElementById("dsk-vip-" + id) : document.getElementById("dskVipMain"); if (tgt && tgt.scrollIntoView) tgt.scrollIntoView({ behavior: "smooth", block: "start" }); }, 0);
      } else if (act === "dsk-svip-sec") {
        sh.svipSec = id; SJ.render();
        setTimeout(function () { const tgt = id ? document.getElementById("dsk-svip-" + id) : document.getElementById("dskSvipMain"); if (tgt && tgt.scrollIntoView) tgt.scrollIntoView({ behavior: "smooth", block: "start" }); }, 0);
      } else if (act === "dsk-vip-buy") {
        buyVip(id);
      } else if (act === "dsk-cloud-pick") {
        sh.cloudBuyGb = Number(id) || 0;
        const unitAttr = btn.getAttribute("data-unit");
        if (unitAttr) sh.cloudBuyUnit = unitAttr;
        SJ.render(); setTimeout(updateCloudBuyPrice, 0);
      } else if (act === "dsk-cloud-buy") {
        buyCloudSpace();
      } else if (act === "dsk-cloud-refresh") {
        loadCloudFiles();
      } else if (act === "dsk-cloud-download") {
        cloudDownloadFile(id);
      } else if (act === "dsk-cloud-delete") {
        cloudDeleteFile(id);
      } else if (act === "cashier-close") {
        if (btn.classList.contains("dsk-modal-mask") && e.target !== btn) return;
        sh.cashier = null; SJ.render();
      } else if (act === "cashier-method") {
        if (sh.cashier && sh.cashier.preview) { sh.cashier.detail.method = id; SJ.render(); }
      } else if (act === "cashier-confirm") {
        cashierConfirm();
      } else if (act === "dsk-community-channel") {
        sh.communityChannelId = id; sh.communityError = ""; ensureCommunity(); SJ.render();
      } else if (act === "dsk-community-refresh") {
        if (sh.communityChannelId) loadCommunityPosts(sh.communityChannelId);
      } else if (act === "dsk-community-compose") {
        sh.communityCompose = true; sh.communityError = ""; SJ.render();
      } else if (act === "dsk-community-compose-close") {
        if (btn.classList.contains("dsk-modal-mask") && e.target !== btn) return;
        sh.communityCompose = false; SJ.render();
      } else if (act === "dsk-community-submit") {
        submitCommunityPost();
      } else if (act === "dsk-community-like") {
        likePost(id);
      } else if (act === "open-settings") {
        openSettings();
      } else if (act === "dsk-settings-close") {
        sh.settingsOpen = false; SJ.render();
      } else if (act === "dsk-settings-tab") {
        sh.settingsTab = id; SJ.render();
      }
      if (sh.plusOpen && !e.target.closest(".dsk-plus-wrap")) {
        sh.plusOpen = false;
        SJ.render();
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

    rootEl.addEventListener("input", function (e) {
      const t = e.target;
      if (t && t.id === "dskAddFriendNo") {
        sh.addFriendNo = t.value;
      }
    });

    rootEl.addEventListener("input", function (e) {
      const t = e.target;
      if (t && t.id === "dskCloudBuyAmount") {
        sh.cloudBuyGb = Number(t.value) || 0;
        updateCloudBuyPrice();
      } else if (t && t.id === "dskComposeTitle") {
        if (!sh.communityDraft) sh.communityDraft = { title: "", content: "" };
        sh.communityDraft.title = t.value;
      } else if (t && t.id === "dskComposeContent") {
        if (!sh.communityDraft) sh.communityDraft = { title: "", content: "" };
        sh.communityDraft.content = t.value;
      }
    });
    rootEl.addEventListener("keydown", function (e) {
      const t = e.target;
      if (t && t.id === "dskAddFriendNo" && e.key === "Enter") {
        e.preventDefault();
        submitAddFriendSearch();
      } else if (t && t.id === "dskAddFriendNo" && e.key === "Escape") {
        sh.addFriendOpen = false;
        SJ.render();
      }
    });

    rootEl.addEventListener("change", function (e) {
      const t = e.target;
      if (t && t.id === "dskCloudFileInput") {
        const files = Array.prototype.slice.call(t.files || []);
        if (!files.length) return;
        if (!sh.cloudUploadQueue) sh.cloudUploadQueue = [];
        files.forEach(function (f) { sh.cloudUploadQueue.push(f); });
        t.value = "";
        processCloudQueue();
      } else if (t && t.id === "dskCloudBuyUnit") {
        sh.cloudBuyUnit = t.value;
        updateCloudBuyPrice();
      }
    });
    function processCloudQueue() {
      if (sh.cloudUploading) return;
      if (!sh.cloudUploadQueue || !sh.cloudUploadQueue.length) return;
      const f = sh.cloudUploadQueue.shift();
      if (f) cloudUploadFile(f);
    }

    injectCSS();
    injectExtraCSS();
    loadVipInfo();
    loadCloudFiles();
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
.dsk-mid-head-right { display:flex; align-items:center; gap:10px; }
.dsk-plus-wrap { position:relative; }
.dsk-plus-btn { width:30px; height:30px; border-radius:8px; border:none; background:transparent; color:#cfcfcf; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:.15s; }
.dsk-plus-btn:hover { background:#3d3d3d; color:#fff; }
.dsk-plus-btn.open { background:#3d6f9f; color:#fff; }
.dsk-plus-menu { position:absolute; top:34px; right:0; min-width:168px; background:#2e2e2e; border:1px solid #444; border-radius:8px; box-shadow:0 8px 24px rgba(0,0,0,.45); padding:6px; z-index:50; }
.dsk-plus-item { width:100%; display:flex; align-items:center; gap:8px; padding:9px 10px; background:transparent; border:none; border-radius:6px; color:#e0e0e0; cursor:pointer; font-size:13px; text-align:left; }
.dsk-plus-item:hover { background:#3d6f9f; color:#fff; }
.dsk-plus-item-ico { font-size:15px; }
.dsk-modal-mask { position:fixed; inset:0; background:rgba(0,0,0,.5); display:flex; align-items:center; justify-content:center; z-index:1000; }
.dsk-modal { width:380px; max-width:92vw; background:#2b2b2b; border:1px solid #444; border-radius:12px; box-shadow:0 16px 48px rgba(0,0,0,.55); overflow:hidden; }
.dsk-modal-head { display:flex; align-items:center; justify-content:space-between; padding:14px 16px; border-bottom:1px solid #3a3a3a; }
.dsk-modal-head b { font-size:15px; color:#fff; }
.dsk-modal-close { width:26px; height:26px; border-radius:6px; border:none; background:transparent; color:#9a9a9a; cursor:pointer; font-size:14px; }
.dsk-modal-close:hover { background:#444; color:#fff; }
.dsk-modal-body { padding:16px; }
.dsk-af-search { display:flex; gap:8px; }
.dsk-af-search input { flex:1; background:#3a3a3a; border:1px solid #4a4a4a; border-radius:8px; padding:9px 12px; color:#e6e6e6; font-size:13px; outline:none; }
.dsk-af-search input:focus { border-color:#5b8def; }
.dsk-af-go { background:#5b8def; color:#fff; border:none; border-radius:8px; padding:0 16px; font-size:13px; cursor:pointer; }
.dsk-af-go:hover { background:#4a7fd6; }
.dsk-af-go:disabled { background:#555; color:#999; cursor:not-allowed; }
.dsk-af-err { color:#e57373; font-size:12px; margin-top:8px; }
.dsk-af-empty { text-align:center; color:#8c8c8c; font-size:13px; padding:28px 0; }
.dsk-af-card { display:flex; align-items:center; gap:12px; margin-top:14px; padding:12px; background:#333; border-radius:10px; }
.dsk-af-info { flex:1; min-width:0; display:flex; flex-direction:column; gap:2px; }
.dsk-af-info b { font-size:14px; color:#fff; }
.dsk-af-info span { font-size:11.5px; color:#9a9a9a; }
.dsk-af-acts { display:flex; flex-direction:column; gap:6px; }
.dsk-af-btn { background:#3d3d3d; color:#e0e0e0; border:none; border-radius:6px; padding:7px 12px; font-size:12px; cursor:pointer; white-space:nowrap; }
.dsk-af-btn:hover { background:#4a4a4a; color:#fff; }
.dsk-af-btn.primary { background:#5b8def; color:#fff; }
.dsk-af-btn.primary:hover { background:#4a7fd6; }
.dsk-af-btn.done { background:#3a5a3a; color:#9ad19a; cursor:default; }
.dsk-cloud { flex:1; overflow-y:auto; background:#2b2b2b; }
.dsk-cloud::-webkit-scrollbar { width:8px; }
.dsk-cloud::-webkit-scrollbar-thumb { background:#555; border-radius:4px; }
.dsk-cloud-hero { padding:36px 32px 24px; text-align:center; background:linear-gradient(135deg,#3a5a8a,#2b4a6f); }
.dsk-cloud-hero-ico { font-size:52px; }
.dsk-cloud-hero h1 { margin:8px 0 4px; font-size:26px; color:#fff; }
.dsk-cloud-hero p { margin:0; color:#bcd0ea; font-size:13px; }
.dsk-cloud-sections { max-width:820px; margin:0 auto; padding:20px 24px 48px; display:flex; flex-direction:column; gap:16px; }
.dsk-cloud-sec { background:#333; border:1px solid #404040; border-radius:12px; padding:18px 22px; }
.dsk-cloud-sec h2 { margin:0 0 10px; font-size:16px; color:#fff; border-left:3px solid #5b8def; padding-left:10px; }
.dsk-cloud-sec ul { margin:0; padding-left:20px; color:#cfcfcf; font-size:13px; line-height:2; }
.dsk-cloud-sec ul li.indented { list-style:none; margin-left:-8px; color:#bcd0ea; }
.dsk-cloud-nav { width:100%; display:flex; align-items:center; gap:10px; padding:10px 14px; background:transparent; border:none; cursor:pointer; text-align:left; color:#bfbfbf; font-size:13px; border-radius:6px; margin:2px 0; }
.dsk-cloud-nav:hover { background:#363636; color:#fff; }
.dsk-cloud-nav.active { background:#3d6f9f; color:#fff; }
.dsk-cloud-nav-ico { width:20px; text-align:center; font-size:14px; }
/* ===== VIP / SVIP 中心 ===== */
.dsk-vip { flex:1; overflow-y:auto; background:#2b2b2b; }
.dsk-vip::-webkit-scrollbar { width:8px; }
.dsk-vip::-webkit-scrollbar-thumb { background:#555; border-radius:4px; }
.dsk-vip-hero { padding:36px 32px 22px; text-align:center; }
.dsk-vip-hero.vip { background:linear-gradient(135deg,#7c3aed,#4f46e5); }
.dsk-vip-hero.svip { background:linear-gradient(135deg,#b8860b,#f59e0b); }
.dsk-vip-hero-ico { font-size:52px; }
.dsk-vip-hero h1 { margin:8px 0 4px; font-size:26px; color:#fff; }
.dsk-vip-hero p { margin:0; color:rgba(255,255,255,.85); font-size:13px; }
.dsk-vip-status { display:flex; align-items:center; justify-content:center; gap:18px; margin-top:14px; flex-wrap:wrap; }
.dsk-vip-bal { color:#fff; font-size:13px; }
.dsk-vip-bal b { color:#ffe082; font-size:16px; }
.dsk-vip-exp { color:#fff; font-size:12px; background:rgba(0,0,0,.25); padding:3px 10px; border-radius:10px; }
.dsk-vip-badge { display:inline-block; padding:2px 12px; border-radius:10px; font-size:12px; font-weight:700; }
.dsk-vip-badge.vip { background:#7c3aed; color:#fff; }
.dsk-vip-badge.svip { background:linear-gradient(135deg,#b8860b,#f59e0b); color:#fff; }
.dsk-vip-badge.none { background:#444; color:#aaa; }
.dsk-vip-body { max-width:860px; margin:0 auto; padding:20px 24px 48px; display:flex; flex-direction:column; gap:16px; }
.dsk-vip-sec { background:#333; border:1px solid #404040; border-radius:12px; padding:18px 22px; }
.dsk-vip-sec h2 { margin:0 0 12px; font-size:16px; color:#fff; border-left:3px solid #7c3aed; padding-left:10px; }
.svip-page .dsk-vip-sec h2 { border-left-color:#f59e0b; }
.dsk-plans { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; }
@media (max-width:720px){ .dsk-plans { grid-template-columns:1fr; } }
.dsk-plan-card { background:#2a2a2a; border:1px solid #444; border-radius:10px; padding:16px; text-align:center; position:relative; }
.dsk-plan-card.vip { border-color:#6d4aff; }
.dsk-plan-card.svip { border-color:#f59e0b; background:linear-gradient(180deg,#3a2f1a,#2a2a2a); }
.dsk-plan-head { display:flex; align-items:center; justify-content:center; gap:6px; }
.dsk-plan-head b { font-size:15px; color:#fff; }
.dsk-plan-tag { font-size:10px; padding:1px 7px; border-radius:8px; background:#444; color:#ccc; }
.dsk-plan-tag.owned { background:#2e7d32; color:#c8e6c9; }
.dsk-plan-tag.perm { background:#b8860b; color:#fff; }
.dsk-plan-price { margin:10px 0 2px; }
.dsk-plan-price b { font-size:26px; color:#ffe082; }
.dsk-plan-price span { font-size:12px; color:#aaa; margin-left:3px; }
.dsk-plan-sub { font-size:11px; color:#8c8c8c; margin-bottom:10px; }
.dsk-plan-btn { width:100%; background:#5b8def; color:#fff; border:none; border-radius:6px; padding:8px; font-size:13px; cursor:pointer; font-family:inherit; }
.dsk-plan-card.svip .dsk-plan-btn { background:#f59e0b; }
.dsk-plan-btn:disabled { background:#555; color:#999; cursor:not-allowed; }
.dsk-plan-btn:not(:disabled):hover { filter:brightness(1.1); }
.dsk-vip-tip { font-size:11.5px; color:#8c8c8c; margin:10px 0 0; }
.dsk-priv-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:12px; }
@media (max-width:720px){ .dsk-priv-grid { grid-template-columns:1fr; } }
.dsk-priv-group { background:#2a2a2a; border:1px solid #3a3a3a; border-radius:10px; padding:12px 14px; }
.dsk-priv-cat { font-size:13px; font-weight:700; color:#ffe082; margin-bottom:6px; }
.dsk-priv-group ul { margin:0; padding-left:18px; color:#cfcfcf; font-size:12.5px; line-height:1.9; }
.dsk-bul { margin:0; padding-left:20px; color:#cfcfcf; font-size:13px; line-height:2; }
.dsk-bul b { color:#ffe082; }
.dsk-compare { overflow-x:auto; }
.dsk-compare table { width:100%; border-collapse:collapse; font-size:13px; }
.dsk-compare th, .dsk-compare td { border:1px solid #3a3a3a; padding:8px 10px; text-align:center; color:#cfcfcf; }
.dsk-compare th { background:#3d3d3d; color:#fff; }
.dsk-compare td:first-child { text-align:left; color:#fff; font-weight:600; }
.dsk-cloud-buy { background:linear-gradient(135deg,#33506b,#2a3f55); border:1px solid #4a6a8a; border-radius:12px; padding:16px 18px; margin-bottom:4px; }
.dsk-cloud-buy-head { display:flex; align-items:center; gap:12px; margin-bottom:12px; }
.dsk-cloud-buy-ico { font-size:26px; }
.dsk-cloud-buy-head b { display:block; font-size:15px; color:#fff; }
.dsk-cloud-buy-head span { font-size:11.5px; color:#bcd0ea; }
.dsk-cloud-buy-row { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px; }
.dsk-gb-pick { background:rgba(255,255,255,.08); border:1px solid #4a6a8a; border-radius:8px; padding:8px 10px; cursor:pointer; color:#e6e6e6; min-width:78px; font-family:inherit; }
.dsk-gb-pick b { display:block; font-size:14px; color:#fff; }
.dsk-gb-pick span { font-size:11px; color:#bcd0ea; }
.dsk-gb-pick:hover { background:rgba(255,255,255,.14); }
.dsk-gb-pick.active { background:#5b8def; border-color:#7aa8ff; }
.dsk-cloud-buy-confirm { display:flex; align-items:center; gap:14px; flex-wrap:wrap; }
.dsk-gb-input { color:#cfcfcf; font-size:12.5px; display:flex; align-items:center; gap:6px; }
.dsk-gb-input input { width:78px; background:#3a3a3a; border:1px solid #4a4a4a; border-radius:6px; padding:6px 8px; color:#e6e6e6; font-size:13px; outline:none; }
.dsk-gb-input input:focus { border-color:#5b8def; }
.dsk-gb-price { color:#cfcfcf; font-size:13px; }
.dsk-gb-price b { color:#ffe082; font-size:17px; }
.dsk-gb-bal { color:#8c8c8c; font-size:11px; }
.dsk-gb-buy { background:#5b8def; color:#fff; border:none; border-radius:6px; padding:8px 20px; font-size:13px; cursor:pointer; font-family:inherit; margin-left:auto; }
.dsk-gb-buy:hover { filter:brightness(1.1); }
.dsk-gb-buy.disabled, .dsk-gb-buy:disabled { background:#555; color:#999; cursor:not-allowed; }
.mode-desktop .wallet-page { min-height:100vh; background:#2b2b2b; color:#e6e6e6; padding-bottom:48px; }
.mode-desktop .w-top { background:linear-gradient(135deg,#5b8def,#7c3aed); color:#fff; }
.mode-desktop .w-top button { color:#fff !important; }
.mode-desktop .w-card { background:linear-gradient(135deg,#5b8def,#7c3aed); color:#fff; box-shadow:0 10px 24px rgba(91,141,239,.25); }
.mode-desktop .w-card-sub { color:rgba(255,255,255,.85); }
.mode-desktop .w-btn { background:#3a3a3a; border:1px solid #4a4a4a; color:#9ec3ff; box-shadow:none; }
.mode-desktop .w-btn:hover { background:#4a4a4a; color:#fff; }
.mode-desktop .w-tx-list { background:#333; box-shadow:none; border:1px solid #404040; }
.mode-desktop .w-tx { border-bottom:1px solid #3a3a3a; }
.mode-desktop .w-tx:last-child { border-bottom:none; }
.mode-desktop .w-tx-l b { color:#fff; }
.mode-desktop .w-tx-l span { color:#aaa; }
.mode-desktop .w-tx-l em { color:#777; }
.mode-desktop .w-tx-r.in { color:#4caf50; }
.mode-desktop .w-tx-r.out { color:#ef5350; }
.mode-desktop .w-balance-mini { color:#cfcfcf; }
.mode-desktop .w-field label { color:#bbb; }
.mode-desktop .w-field input { background:#3a3a3a; border:1px solid #4a4a4a; color:#e6e6e6; }
.mode-desktop .w-field input:focus { border-color:#5b8def; }
.mode-desktop .w-mask { background:rgba(0,0,0,.6); }
.mode-desktop .w-modal { background:#2b2b2b; border:1px solid #444; color:#e6e6e6; }
.mode-desktop .w-modal-head { border-bottom:1px solid #3a3a3a; color:#fff; }
.mode-desktop .w-close { color:#aaa; }
.mode-desktop .w-close:hover { color:#fff; }
.dsk-settings { width:640px; max-width:92vw; }
.dsk-settings-body { display:flex; min-height:380px; }
.dsk-settings-side { width:120px; flex:0 0 120px; border-right:1px solid #3a3a3a; padding:12px 8px; display:flex; flex-direction:column; gap:6px; }
.dsk-settings-tab { text-align:left; padding:9px 12px; border-radius:6px; border:none; background:transparent; color:#bfbfbf; cursor:pointer; font-size:13px; }
.dsk-settings-tab:hover { background:#3a3a3a; color:#fff; }
.dsk-settings-tab.active { background:#3d6f9f; color:#fff; }
.dsk-settings-main { flex:1; padding:20px 24px; overflow:auto; }
.dsk-settings-main h4 { margin:0 0 14px; font-size:15px; color:#fff; }
.dsk-about-logo { width:56px; height:56px; border-radius:14px; background:linear-gradient(135deg,#5b8def,#4a7fd6); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:22px; margin-bottom:12px; }
.dsk-settings-main h3 { margin:0 0 4px; font-size:18px; color:#fff; }
.dsk-about-ver { color:#8c8c8c; font-size:13px; margin-bottom:14px; }
.dsk-about-desc { color:#bfbfbf; font-size:13px; line-height:1.7; margin-bottom:16px; }
.dsk-about-meta { display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid #333; font-size:13px; }
.dsk-about-meta span { color:#8c8c8c; }
.dsk-about-meta b { color:#e6e6e6; font-weight:500; }
.dsk-about-hint { margin-top:16px; color:#8c8c8c; font-size:12px; }
.dsk-arch-item { background:#333; border:1px solid #3f3f3f; border-radius:8px; padding:12px 14px; margin-bottom:10px; }
.dsk-arch-name { color:#fff; font-size:13px; font-weight:600; margin-bottom:4px; }
.dsk-arch-desc { color:#a6a6a6; font-size:12px; line-height:1.6; }
.dsk-arch-flow { margin-top:14px; color:#5b8def; font-size:12px; text-align:center; }
.dsk-cloud-hero-ico { display:flex; align-items:center; justify-content:center; }
.dsk-cloud-hero-ico svg { width:52px; height:52px; }
.dsk-vip-hero { display:flex; flex-direction:column; align-items:center; }
.dsk-vip-hero-ico { display:flex; align-items:center; justify-content:center; }
.dsk-vip-hero-ico svg { width:52px; height:52px; }
.dsk-cloud-buy-ico { display:inline-flex; align-items:center; color:#ffe082; }
.dsk-cloud-buy-ico svg { width:24px; height:24px; }
.dsk-cloud-nav-ico { display:inline-flex; align-items:center; justify-content:center; }
.dsk-cloud-nav-ico svg { width:18px; height:18px; }
.dsk-priv-cat { display:flex; align-items:center; gap:6px; }
.dsk-priv-cat svg { width:18px; height:18px; flex-shrink:0; }
.dsk-empty-ico { display:flex; align-items:center; justify-content:center; }
.dsk-empty-ico svg { width:40px; height:40px; }
.dsk-icon-btn { display:inline-flex; align-items:center; justify-content:center; }
.dsk-icon-btn svg { width:18px; height:18px; }
.dsk-weather { display:inline-flex; align-items:center; gap:4px; }
.dsk-weather svg { width:14px; height:14px; color:#f5b942; }
.dsk-modal-close { display:inline-flex; align-items:center; justify-content:center; }
.dsk-modal-close svg { width:16px; height:16px; }
.dsk-cfm { background:#1e2a38; border:1px solid #2f4258; border-radius:12px; padding:16px 18px; margin-bottom:14px; }
.dsk-cfm-top { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:12px; }
.dsk-cfm-quota { display:flex; align-items:center; gap:10px; flex:1; min-width:220px; }
.dsk-cfm-qico { color:#5b8def; display:flex; }
.dsk-cfm-qico svg { width:22px; height:22px; }
.dsk-cfm-qinfo { flex:1; }
.dsk-cfm-qinfo > div { font-size:12px; color:#cfd8e3; margin-bottom:4px; }
.dsk-cfm-qinfo b { color:#fff; }
.dsk-cfm-qinfo em { color:#5b8def; font-style:normal; margin-left:6px; }
.dsk-cfm-bar2 { height:6px; background:#2a3a4d; border-radius:4px; overflow:hidden; }
.dsk-cfm-bar2.sm { width:140px; }
.dsk-cfm-bar2 i { display:block; height:100%; background:linear-gradient(90deg,#5b8def,#4ad6c8); }
.dsk-cfm-actions { display:flex; gap:8px; }
.dsk-cfm-btn { display:inline-flex; align-items:center; gap:6px; padding:8px 14px; border-radius:8px; border:1px solid #3f5570; background:#2a3a4d; color:#e6e6e6; cursor:pointer; font-size:13px; }
.dsk-cfm-btn:hover { background:#34506e; }
.dsk-cfm-btn svg { width:16px; height:16px; }
.dsk-cfm-btn.primary { background:#3d6f9f; border-color:#5b8def; color:#fff; }
.dsk-cfm-btn.primary:hover { background:#4a7fbf; }
.dsk-cfm-btn.disabled { opacity:.5; cursor:not-allowed; }
.dsk-cfm-uprow { display:flex; align-items:center; gap:10px; padding:8px 0; font-size:12px; color:#cfd8e3; }
.dsk-cfm-upname { max-width:220px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dsk-cfm-uppct { color:#5b8def; min-width:36px; text-align:right; }
.dsk-cfm-err { background:#3a1f24; border:1px solid #6b2f3a; color:#ff9aa8; border-radius:6px; padding:8px 12px; font-size:12px; margin-bottom:10px; }
.dsk-cfm-empty { text-align:center; padding:40px 20px; color:#7a8aa0; }
.dsk-cfm-empty svg { width:48px; height:48px; margin-bottom:10px; opacity:.55; }
.dsk-cfm-empty p { margin:0; font-size:13px; }
.dsk-cfm-list { border:1px solid #2f4258; border-radius:8px; overflow:hidden; }
.dsk-cfm-head, .dsk-cfm-row { display:grid; grid-template-columns:1fr 100px 150px 90px; align-items:center; padding:10px 14px; gap:10px; }
.dsk-cfm-head { background:#243447; color:#9fb3cc; font-size:12px; font-weight:600; }
.dsk-cfm-head .c, .dsk-cfm-row .c { text-align:center; }
.dsk-cfm-row { border-top:1px solid #2a3a4d; color:#d6deea; font-size:13px; }
.dsk-cfm-row:hover { background:#27384d; }
.dsk-cfm-name { display:flex; align-items:center; gap:8px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dsk-cfm-name svg { width:18px; height:18px; flex-shrink:0; color:#7fb3ff; }
.dsk-cfm-size { color:#9fb3cc; }
.dsk-cfm-time { color:#7a8aa0; font-size:12px; }
.dsk-cfm-ops { display:flex; gap:6px; justify-content:center; }
.dsk-cfm-op { display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:6px; border:none; background:transparent; color:#9fb3cc; cursor:pointer; }
.dsk-cfm-op:hover { background:#34506e; color:#fff; }
.dsk-cfm-op.danger:hover { background:#6b2f3a; color:#ff9aa8; }
.dsk-cfm-op svg { width:16px; height:16px; }
`;
    const style = document.createElement("style");
    style.id = "dsk-shell-style";
    style.textContent = css;
    document.head.appendChild(style);
  }
  boot();
})();
