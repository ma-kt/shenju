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
  var alias = {
    "arrow_back": "arrow-left", "chevron_right": "chevron-right", "chevron_left": "chevron-left",
    "chevron_down": "chevron-down", "chevron_up": "chevron-up", "people": "users", "person": "user",
    "music_note": "music", "grid_view": "grid", "apps": "grid", "chat_bubble": "message-circle",
    "forum": "message-circle", "sports_esports": "gamepad", "auto_awesome": "sparkle",
    "card_giftcard": "gift", "redeem": "gift", "article": "file-text", "leaderboard": "bar-chart"
  };
  var key = alias[n] || n;
  var p = a[key];
  if (!p) {
    var s = String(n == null ? "" : n).replace(/[<>&"]/g, function (c) {
      return { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c];
    });
    return '<span class="material-symbols-outlined mi">' + s + '</span>';
  }
  var d = '';
  for (var i = 0; i < p.length; i++) d += '<path d="' + p[i] + '"/>';
  return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
};

(function () {
  const MODE = window.APP_MODE === "desktop" ? "desktop" : "mobile";
  const root = document.getElementById("root");
  let views = { mobile: null, desktop: null };

  const EMOJIS = ["😀", "😃", "😄", "😁", "😆", "😅", "🤣", "😂", "🙂", "🙃", "😉", "😊", "😇", "🥰", "😍", "🤩", "😘", "😋", "😛", "😜", "🤪", "🤗", "🤭", "🤫", "🤔", "🤨", "😐", "😑", "😶", "🙄", "😏", "😣", "😖", "😫", "😴", "😌", "😔", "😪", "🤤", "😢", "😭", "😤", "😠", "😡", "🤬", "🤯", "😳", "🥵", "🥶", "😱", "😨", "😰", "😥", "🤢", "🤮", "👍", "👎", "👌", "✌️", "🤞", "🤘", "👏", "🙌", "👐", "🤲", "🙏", "💪", "🤝", "👋", "👀", "❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "💔", "🎉", "🎊", "🎈", "🎁", "🏆", "🥇", "🔥", "💯", "⭐", "🌟", "✨", "☀️", "🌙", "⚡", "🌈", "☕", "🍺", "🍜", "🍕", "🍔", "🍦", "🎂"];
  const REACT_EMOJIS = ["👍", "❤️", "😂", "🎉", "👀", "🔥"];

  const ZODIACS = [
    { id: "rat", name: "鼠", icon: "🐭", color: "#8b8f9a", trait: "机灵鬼", say: "我最会攒金币啦！" },
    { id: "ox", name: "牛", icon: "🐮", color: "#6b7b8c", trait: "踏实肯干", say: "慢慢来，一定做得完。" },
    { id: "tiger", name: "虎", icon: "🐯", color: "#f59e0b", trait: "小猛兽", say: "看我威风的样子！" },
    { id: "rabbit", name: "兔", icon: "🐰", color: "#f9a8d4", trait: "软萌跳跳", say: "蹦蹦跳跳最开心～" },
    { id: "dragon", name: "龙", icon: "🐲", color: "#22a06b", trait: "小神龙", say: "我可是要腾云驾雾的！" },
    { id: "snake", name: "蛇", icon: "🐍", color: "#65a30d", trait: "冷静派", say: "嘘…我在思考人生。" },
    { id: "horse", name: "马", icon: "🐴", color: "#b45309", trait: "小骏马", say: "跑起来风都在耳边！" },
    { id: "goat", name: "羊", icon: "🐑", color: "#e5e7eb", trait: "温柔崽", say: "咩～抱抱我好吗？" },
    { id: "monkey", name: "猴", icon: "🐵", color: "#c2410c", trait: "调皮猴", say: "我想到一个好玩的主意！" },
    { id: "rooster", name: "鸡", icon: "🐔", color: "#eab308", trait: "早起的鸟", say: "天亮啦，起床起床！" },
    { id: "dog", name: "狗", icon: "🐶", color: "#a16207", trait: "忠诚汪", say: "我会一直陪着你！" },
    { id: "pig", name: "猪", icon: "🐷", color: "#f472b6", trait: "吃货崽", say: "有什么好吃的吗？" }
  ];

  function zodiacOf(id) {
    return ZODIACS.filter(function (z) { return z.id === id; })[0] || null;
  }

  const I18N = {
    "zh-Hans": {
      slogan: "社区 · 语音 · 私聊，一处搞定",
      login: "登录",
      register: "注册",
      registerEnter: "注册并进入",
      busy: "处理中…",
      shenjuNo: "深聚号",
      shenjuNoPh: "注册时系统分配的 8 位号码",
      nickname: "昵称",
      nicknamePh: "其他人看到的名字",
      gender: "性别",
      male: "男",
      female: "女",
      region: "地区",
      hometown: "故乡",
      avatarTip: "点击头像选择图片",
      avatarClear: "清除头像",
      avatarTitle: "点击更换头像",
      signature: "个性签名",
      signaturePh: "写点什么介绍自己（最多 100 字）",
      signatureAdd: "+ 添加一条签名",
      signatureDel: "删除",
      credentials: "登录凭证",
      password: "密码",
      passwordPh: "6-32 位",
      confirmPassword: "确认密码",
      confirmPasswordPh: "再输入一次",
      hintLogin: "首次使用请先注册，数据保存在本机服务端",
      hintRegister: "注册成功后系统会自动分配深聚号，用于登录",
      hintSignature: "个性签名最多 10 条，每条最多 100 字",
      country: "国家 / 地区",
      province: "省份",
      provinceOrState: "省 / 州",
      city: "城市",
      district: "区县",
      pickCountry: "请先选择国家",
      pickProvince: "请先选择省份",
      pickCity: "请先选择城市",
      china: "中国",
      regSuccess: "注册成功，你的深聚号是 ",
      err: {}
    }
  };

  function T(key) {
    const base = I18N["zh-Hans"];
    return base && base[key] != null ? base[key] : key;
  }

  function errText(msg) {
    if (!msg) return "";
    const base = I18N["zh-Hans"];
    if (base && base.err && base.err[msg]) return base.err[msg];
    return msg;
  }

  const PET_STORE_KEY = "shenju_pet_v1";
  const PET_SAVE_FIELDS = [
    "petName", "petExp", "petCoin", "petHunger", "petClean", "petMoodVal", "petEnergy",
    "petFeed", "petInv", "petOutfit", "petSleeping", "petTs", "petScene", "petZodiac",
    "petBond", "petQuest", "petLog",
    "petHealth", "petSick", "petStudyCount", "petTravelTs"
  ];

  function petSave() {
    try {
      const data = {};
      PET_SAVE_FIELDS.forEach(function (k) { data[k] = state[k]; });
      localStorage.setItem(PET_STORE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function petLoad() {
    try {
      const raw = localStorage.getItem(PET_STORE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object") return;
      PET_SAVE_FIELDS.forEach(function (k) {
        if (data[k] !== undefined && data[k] !== null) state[k] = data[k];
      });
    } catch (e) {}
  }

  function petLogAdd(text) {
    if (!text) return;
    if (!Array.isArray(state.petLog)) state.petLog = [];
    state.petLog.unshift({ ts: Date.now(), text: String(text).slice(0, 80) });
    if (state.petLog.length > 30) state.petLog.length = 30;
    petSave();
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function avatarInner(obj) {
    const avatar = obj && obj.avatar;
    if (avatar) return '<img class="avatar-img" src="' + esc(avatar) + '" alt="">';
    return esc(String((obj && obj.name) || "?").slice(0, 1));
  }

  const state = {
    mode: MODE,
    booting: true,
    user: null,
    onboarding: null,
    onboardLibrary: [],
    onboardLevels: {},
    onboardQuery: "",
    onboardGift: 0,
    onboardCountdown: 0,
    onboardBusy: false,
    onboardError: "",
    guilds: [],
    discover: [],
    convs: [],
    convSettings: {},
    chatSettingsOpen: false,
    specialCare: [],
    friendSettings: {},
    blacklist: [],
    friendGroups: [],
    friendSettingsOpen: false,
    convQuickMenu: null,
    intimateOutgoing: [],
    intimateIncoming: [],
    voice: [],
    authTab: "login",
    authError: "",
    authBusy: false,
    screen: MODE === "mobile" ? "social" : "channel",
    socialTab: "community",
    socialQuery: "",
    mobileTab: "social",
    musicOpen: false,
    musicPlaying: false,
    musicIndex: 0,
    musicProgress: 0,
    gameScore: 0,
    gameBest: 0,
    gameRunning: false,
    petMood: "happy",
    petFeed: 0,
    petExp: 0,
    petHunger: 82,
    petClean: 78,
    petMoodVal: 76,
    petEnergy: 70,
    petHealth: 100,
    petSick: false,
    petStudyCount: 0,
    petTravelTs: 0,
    petCoin: 120,
    petInv: {},
    petShopOpen: false,
    petOutfit: "",
    petAnim: "idle",
    petSleeping: false,
    petTs: 0,
    petSay: "",
    petActLock: false,
    petScene: "room",
    petZodiac: "",
    petZodiacOpen: false,
    petBond: 0,
    petTouchTs: 0,
    petQuest: { date: "", feed: 0, play: 0, work: 0, claim: false },
    petName: "聚仔",
    petLog: [],
    petRenameOpen: false,
    petRenameText: "",
    guildId: null,
    channelId: null,
    dmId: null,
    messages: {},
    posts: {},
    postId: null,
    postCompose: false,
    postTitle: "",
    postContent: "",
    postComment: "",
    postError: "",
    postBusy: false,
    announceOpen: true,
    collapsed: {},
    membersOpen: true,
    drawerOpen: false,
    sheetOpen: false,
    emojiOpen: false,
    mentionOpen: false,
    profileId: null,
    profileCache: {},
    profileLoading: false,
    msgMenu: null,
    reactTarget: null,
    drafts: {},
    replyTo: null,
    editing: null,
    searchQuery: "",
    searchOpen: false,
    searchHits: [],
    searchLoading: false,
    searchTimer: null,
    mobileSearchOpen: false,
    toastText: "",
    toastVisible: false,
    flashId: null,
    createOpen: false,
    createError: "",
    createChannelOpen: false,
    createChannelType: "text",
    createChannelError: "",
    authUsername: "",
    authNickname: "",
    authAvatar: "",
    authGender: "male",
    authRegion: "",
    authHometown: "",
    authRegionSel: { country: "", prov: "", city: "", area: "" },
    authHometownSel: { country: "", prov: "", city: "", area: "" },
    authSignatures: [""],
    regStep: 1,
    regCode: "",
    regCodeSent: false,
    regCodeCountdown: 0,
    regPassword: "",
    regPassword2: "",
    regCodeInput: "",
    adminOf: [],
    adminOpen: false,
    adminGuildId: null,
    adminTab: "overview",
    adminLoading: false,
    adminError: "",
    adminDashboard: null,
    adminGroups: [],
    adminMembers: { list: [], total: 0, page: 1, size: 10, q: "", role: "" },
    adminDiscGroupId: null,
    adminMessages: { list: [], total: 0, page: 1, size: 20, q: "", date: "" },
    adminPostGroupId: null,
    adminPosts: { list: [], total: 0, page: 1, size: 10, q: "", status: "" },
    adminComments: null,
    adminLogs: { list: [], total: 0, page: 1, size: 15, q: "" },
    adminConfirm: null,
    adminForm: null,
    adminCharts: null,
    sysOpen: false,
    sysTab: "overview",
    sysLoading: false,
    sysError: "",
    sysDashboard: null,
    sysCharts: null,
    sysUsers: { list: [], total: 0, page: 1, size: 20, q: "", filter: "all" },
    sysGuilds: { list: [], total: 0, page: 1, size: 20, q: "" },
    sysLogs: { list: [], total: 0, page: 1, size: 20, q: "", type: "" },
    sysBehavior: { list: [], total: 0, page: 1, size: 30, q: "" },
    sysRecording: { list: [], total: 0, page: 1, size: 20, q: "" },
    sysMessages: { list: [], total: 0, page: 1, size: 20, q: "", date: "" },
    sysPosts: { list: [], total: 0, page: 1, size: 10, q: "", status: "" },
    sysSettings: null,
    sysUserDetail: null,
    sysGuildDetail: null,
    sysModal: null,
    walletOpen: false,
    dmPay: null,
    wallet: { balance: 0, paySet: false, transactions: [], loading: false, error: "" },
    walletModal: null,
    devOpen: false,
    devView: "workbench",
    devMeta: null,
    devProfile: null,
    devCapApply: null,
    sysDev: null,
    devApps: [],
    devQuota: null,
    devCurrent: null,
    devWizard: null,
    devEdit: null,
    devSaving: false,
    devError: ""
  };

  let toastTimer = null;
  let pollTimer = null;
  let scrollBottom = true;

  /* ---------- API ---------- */

  function api(method, url, body) {
    const opt = { method: method, credentials: "same-origin", headers: {} };
    try { const tok = localStorage.getItem("sj_token"); if (tok) opt.headers["x-shenju-sid"] = tok; } catch (e) {}
    if (body !== undefined) {
      opt.headers["Content-Type"] = "application/json";
      opt.body = JSON.stringify(body);
    }
    return fetch(url, opt).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) throw new Error(data && data.error ? data.error : "请求失败（" + res.status + "）");
        return data;
      });
    });
  }

  /* ---------- 认证页 ---------- */

  let qqAuthStylesInjected = false;
  function injectQQAuthStyles() {
    if (qqAuthStylesInjected) return;
    qqAuthStylesInjected = true;
    var st = document.createElement("style");
    st.id = "qq-auth-styles";
    st.textContent = "\n.qq-auth{position:fixed;inset:0;display:flex;background:linear-gradient(135deg,#f5f3ff 0%,#eef2ff 100%);font-family:-apple-system,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;z-index:1000;overflow:hidden;}\n.qq-brand{position:relative;flex:0 0 42%;background:linear-gradient(160deg,#7c3aed 0%,#5b21b6 55%,#4c1d95 100%);color:#fff;overflow:hidden;display:flex;flex-direction:column;}\n.qq-brand-bg{position:absolute;inset:0;background:radial-gradient(circle at 20% 20%,rgba(255,255,255,.18),transparent 40%),radial-gradient(circle at 80% 70%,rgba(167,139,250,.5),transparent 50%),radial-gradient(circle at 50% 100%,rgba(255,255,255,.12),transparent 45%);}\n.qq-brand-inner{position:relative;z-index:1;padding:56px 48px;flex:1;display:flex;flex-direction:column;justify-content:space-between;}\n.qq-logo-mark{width:96px;height:96px;border-radius:24px;background:rgba(255,255,255,.15);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:800;box-shadow:0 8px 30px rgba(0,0,0,.2);}\n.qq-brand-name{margin-top:28px;font-size:44px;font-weight:800;letter-spacing:6px;}\n.qq-brand-slogan{margin-top:12px;font-size:17px;opacity:.88;line-height:1.7;}\n.qq-brand-feats{margin-top:40px;display:flex;flex-direction:column;gap:16px;}\n.qq-feat{display:flex;align-items:center;gap:12px;font-size:15px;opacity:.96;}\n.qq-mi{width:22px;height:22px;display:inline-block;vertical-align:middle;}\n.qq-brand .qq-mi{filter:brightness(0) invert(1);opacity:.92;}\n.qq-brand-foot{font-size:13px;opacity:.72;letter-spacing:.5px;}\n.qq-panel{flex:1;display:flex;align-items:center;justify-content:center;background:#fff;padding:40px;}\n.qq-panel-inner{width:360px;max-width:100%;}\n.qq-tabs{display:flex;gap:32px;margin-bottom:28px;border-bottom:1px solid #f0f0f0;}\n.qq-tab{background:none;border:none;padding:12px 0;font-size:17px;font-weight:600;color:#9ca3af;cursor:pointer;position:relative;transition:color .2s;}\n.qq-tab.active{color:#7c3aed;}\n.qq-tab.active::after{content:\"\";position:absolute;left:0;right:0;bottom:-1px;height:3px;border-radius:3px;background:linear-gradient(90deg,#7c3aed,#a78bfa);}\n.qq-avatar{width:84px;height:84px;border-radius:50%;margin:0 auto 22px;background:linear-gradient(135deg,#a78bfa,#7c3aed);color:#fff;display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:700;box-shadow:0 6px 20px rgba(124,58,237,.35);}\n.qq-fields{display:flex;flex-direction:column;gap:14px;}\n.qq-field{display:flex;align-items:center;gap:10px;border:1.5px solid #e5e7eb;border-radius:12px;padding:0 14px;transition:border-color .2s,box-shadow .2s;background:#fafafa;}\n.qq-field:focus-within{border-color:#a78bfa;background:#fff;box-shadow:0 0 0 4px rgba(167,139,250,.15);}\n.qq-field .qq-ico{display:flex;}\n.qq-field .qq-mi{width:20px;height:20px;opacity:.75;}\n.qq-field input{flex:1;border:none;outline:none;background:transparent;padding:14px 0;font-size:15px;color:#111;}\n.qq-error{color:#ef4444;font-size:13px;margin:10px 2px;min-height:18px;}\n.qq-submit{width:100%;margin-top:8px;padding:14px;border:none;border-radius:12px;background:linear-gradient(135deg,#8b5cf6,#7c3aed);color:#fff;font-size:16px;font-weight:600;cursor:pointer;transition:transform .1s,box-shadow .2s;box-shadow:0 6px 18px rgba(124,58,237,.35);}\n.qq-submit:hover{transform:translateY(-1px);box-shadow:0 8px 22px rgba(124,58,237,.45);}\n.qq-submit:active{transform:translateY(0);}\n.qq-submit:disabled{opacity:.6;cursor:not-allowed;}\n.qq-links{display:flex;justify-content:space-between;margin-top:16px;font-size:13px;}\n.qq-links a{color:#7c3aed;cursor:pointer;text-decoration:none;}\n.qq-links a:hover{text-decoration:underline;}\n.qq-third{margin-top:34px;text-align:center;}\n.qq-third span{display:block;font-size:12px;color:#9ca3af;margin-bottom:14px;position:relative;}\n.qq-third span::before,.qq-third span::after{content:\"\";position:absolute;top:50%;width:70px;height:1px;background:#eee;}\n.qq-third span::before{left:0;}.qq-third span::after{right:0;}\n.qq-third-icons{display:flex;justify-content:center;gap:14px;}\n.qq-third-btn{width:40px;height:40px;border-radius:50%;border:1.5px solid #e5e7eb;background:#fff;cursor:pointer;font-size:15px;font-weight:700;transition:all .2s;color:#6b7280;}\n.qq-third-btn:hover{border-color:#a78bfa;color:#7c3aed;transform:translateY(-2px);}\n.qq-register{max-height:72vh;overflow-y:auto;padding-right:6px;}\n.qq-register::-webkit-scrollbar{width:6px;}\n.qq-register::-webkit-scrollbar-thumb{background:#ddd;border-radius:3px;}\n.qq-auth .reg-wizard{padding:0;}\n.qq-auth .reg-steps{display:flex;justify-content:center;gap:10px;margin-bottom:18px;}\n.qq-auth .reg-step{width:30px;height:30px;border-radius:50%;background:#f3f4f6;color:#9ca3af;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;}\n.qq-auth .reg-step.active{background:#7c3aed;color:#fff;}\n.qq-auth .reg-step.done{background:#a78bfa;color:#fff;}\n.qq-auth .reg-step-title{text-align:center;font-size:18px;font-weight:700;color:#111;margin-bottom:18px;}\n.qq-auth .auth-fields{display:flex;flex-direction:column;gap:12px;}\n.qq-auth .auth-field{display:flex;flex-direction:column;gap:6px;}\n.qq-auth .auth-field > span{font-size:13px;color:#6b7280;font-weight:500;}\n.qq-auth .auth-field input[type=\"text\"],.qq-auth .auth-field input[type=\"password\"],.qq-auth .auth-field input:not([type]){border:1.5px solid #e5e7eb;border-radius:10px;padding:11px 13px;font-size:14px;outline:none;transition:border-color .2s;background:#fff;}\n.qq-auth .auth-field input:focus{border-color:#a78bfa;}\n.qq-auth .auth-error{color:#ef4444;font-size:13px;}\n.qq-auth .reg-nav{display:flex;gap:10px;justify-content:flex-end;margin-top:18px;}\n.qq-auth .ob-btn{padding:10px 22px;border-radius:10px;border:1.5px solid #e5e7eb;background:#fff;cursor:pointer;font-size:14px;}\n.qq-auth .ob-btn.primary{background:linear-gradient(135deg,#8b5cf6,#7c3aed);color:#fff;border:none;font-weight:600;}\n.qq-auth .auth-gender-row{display:flex;gap:14px;}\n.qq-auth .auth-gender{display:flex;align-items:center;gap:6px;cursor:pointer;}\n.qq-auth .reg-code-row{display:flex;gap:10px;}\n.qq-auth .reg-code-input{flex:1;}\n.qq-auth .reg-code-btn{padding:8px 14px;border-radius:8px;border:1.5px solid #a78bfa;background:#fff;color:#7c3aed;cursor:pointer;font-size:13px;white-space:nowrap;}\n.qq-auth .reg-code-btn:disabled{opacity:.5;cursor:not-allowed;}\n.qq-auth .reg-code-display{font-size:12px;color:#6b7280;background:#f5f3ff;padding:8px 12px;border-radius:8px;}\n@media (max-width:720px){.qq-brand{display:none;}.qq-panel{padding:24px;}}\n";
    (document.head || document.documentElement).appendChild(st);
  }
  function qqMi(name) {
    return '<img class="qq-mi" src="/assets/vendor/material-icons/' + name + '.svg" alt="">';
  }
  function qqAppVersion() {
    try { return (window.shenjuApp && window.shenjuApp.version) || "0.0.1"; } catch (e) { return "0.0.1"; }
  }
  function authHtml() {
    injectQQAuthStyles();
    const tab = state.authTab;
    let html = '<div class="qq-auth">';
    html += '<div class="qq-brand"><div class="qq-brand-bg"></div><div class="qq-brand-inner">';
    html += '<div>';
    html += '<div class="qq-logo-mark">深</div>';
    html += '<div class="qq-brand-name">深聚</div>';
    html += '<div class="qq-brand-slogan">' + esc(T("slogan")) + '</div>';
    html += '<div class="qq-brand-feats">';
    html += '<div class="qq-feat">' + qqMi("folder-docs") + '<span>云端协作 · 文件与文档</span></div>';
    html += '<div class="qq-feat">' + qqMi("robot") + '<span>AI 助手 · 智能对话</span></div>';
    html += '<div class="qq-feat">' + qqMi("audio") + '<span>本地音乐库 · 高清播放</span></div>';
    html += '</div>';
    html += '</div>';
    html += '<div class="qq-brand-foot">v' + esc(qqAppVersion()) + ' · 让每一次相聚更深</div>';
    html += '</div></div>';
    html += '<div class="qq-panel"><div class="qq-panel-inner">';
    html += '<div class="qq-tabs">';
    html += '<button class="qq-tab' + (tab === "login" ? " active" : "") + '" data-action="auth-tab" data-tab="login">' + esc(T("login")) + '</button>';
    html += '<button class="qq-tab' + (tab === "register" ? " active" : "") + '" data-action="auth-tab" data-tab="register">' + esc(T("register")) + '</button>';
    html += '</div>';
    if (tab === "register") {
      html += '<div class="qq-register">' + mobileRegisterHtml() + '</div>';
    } else {
      html += '<div class="qq-avatar">' + esc((state.authUsername || "?").slice(0, 1)) + '</div>';
      html += '<div class="qq-fields">';
      html += '<label class="qq-field"><span class="qq-ico">' + qqMi("key") + '</span><input id="authUser" autocomplete="username" placeholder="' + esc(T("shenjuNoPh")) + '" value="' + esc(state.authUsername || "") + '"></label>';
      html += '<label class="qq-field"><span class="qq-ico">' + qqMi("lock") + '</span><input id="authPass" type="password" autocomplete="current-password" placeholder="' + esc(T("passwordPh")) + '"></label>';
      html += '</div>';
      if (state.authError) html += '<div class="qq-error">' + esc(errText(state.authError)) + '</div>';
      else html += '<div class="qq-error"></div>';
      html += '<button class="qq-submit" data-action="auth-submit"' + (state.authBusy ? " disabled" : "") + '>' + (state.authBusy ? esc(T("busy")) : esc(T("login"))) + '</button>';
      html += '<div class="qq-links">';
      html += '<a data-action="auth-tab" data-tab="register">注册账号</a>';
      html += '<a data-action="auth-tab" data-tab="register">忘记密码</a>';
      html += '</div>';
      html += '<div class="qq-third"><span>其他登录方式</span><div class="qq-third-icons">';
      html += '<button class="qq-third-btn" title="微信登录">微</button>';
      html += '<button class="qq-third-btn" title="QQ 登录">Q</button>';
      html += '</div></div>';
    }
    html += '</div></div></div>';
    return html;
  }

  function avatarPickerHtml() {
    let html = '<div class="avatar-uploader">';
    html += '<label class="avatar-picker" title="' + esc(T("avatarTitle")) + '">';
    html += '<div class="avatar-circle' + (state.authAvatar ? " has-img" : "") + '" id="authAvatarPreview">';
    if (state.authAvatar) {
      html += '<img src="' + esc(state.authAvatar) + '" alt="头像">';
    } else {
      html += '<svg class="avatar-cam" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>';
      html += '<span class="avatar-initials">' + esc((state.authNickname || "?").slice(0, 1)) + "</span>";
    }
    html += "</div>";
    html += '<div class="avatar-overlay">' + esc(state.authAvatar ? "更换头像" : T("avatarTitle")) + "</div>";
    html += '<input type="file" id="authAvatarFile" accept="image/*" hidden>';
    html += "</label>";
    html += '<span class="avatar-uploader-tip">' + esc(T("avatarTip")) + "</span>";
    if (state.authAvatar) html += '<button class="avatar-remove" data-action="auth-avatar-clear">' + esc(T("avatarClear")) + "</button>";
    html += "</div>";
    return html;
  }

  /* ---------- 认证：注册 4 步向导 ---------- */
  let regCodeTimer = null;
  function stopRegCodeTimer() { if (regCodeTimer) { clearInterval(regCodeTimer); regCodeTimer = null; } }
  function resetRegWizard() {
    stopRegCodeTimer();
    state.regStep = 1;
    state.regCode = "";
    state.regCodeSent = false;
    state.regCodeCountdown = 0;
    state.regPassword = "";
    state.regPassword2 = "";
    state.regCodeInput = "";
  }
  function genRegCode() {
    let code = "";
    for (let i = 0; i < 6; i++) code += Math.floor(Math.random() * 10);
    return code;
  }
  function regStepTitle(s) {
    return ["", "完善头像与昵称", "设置地区与故乡", "写一句个性签名", "设置密码并验证"][s] || "";
  }
  function regStepBodyHtml() {
    const step = state.regStep;
    let html = '<div class="auth-fields">';
    if (step === 1) {
      html += avatarPickerHtml();
      html += '<label class="auth-field"><span>' + esc(T("nickname")) + '</span><input id="authNick" autocomplete="nickname" maxlength="20" placeholder="' + esc(T("nicknamePh")) + '" value="' + esc(state.authNickname || "") + '"></label>';
    } else if (step === 2) {
      html += '<div class="auth-field"><span>' + esc(T("gender")) + '</span><div class="auth-gender-row">';
      [["male", T("male")], ["female", T("female")]].forEach(function (g) {
        html += '<label class="auth-gender"><input type="radio" name="authGender" value="' + g[0] + '"' + (state.authGender === g[0] ? " checked" : "") + '><span>' + esc(g[1]) + "</span></label>";
      });
      html += "</div></div>";
      html += regionCascadeHtml("region", T("region"));
      html += regionCascadeHtml("hometown", T("hometown"));
      html += '<div class="auth-hint">地区和故乡可稍后在个人资料中完善</div>';
    } else if (step === 3) {
      const sigs = state.authSignatures.length ? state.authSignatures : [""];
      html += '<div class="auth-field"><span>' + esc(T("signature")) + ' · ' + sigs.length + '/10</span><div class="auth-sig-list">';
      sigs.forEach(function (s, i) {
        html += '<div class="auth-sig-row"><input class="auth-sig-input" data-sig="' + i + '" maxlength="100" placeholder="' + esc(T("signaturePh")) + '" value="' + esc(s) + '">';
        html += '<span class="auth-sig-count">' + s.length + '/100</span>';
        html += '<button class="auth-sig-del" data-action="auth-sig-remove" data-idx="' + i + '" title="' + esc(T("signatureDel")) + '">' + window.ic('x') + '</button></div>';
      });
      html += "</div>";
      if (sigs.length < 10) html += '<button class="auth-sig-add" data-action="auth-sig-add">' + esc(T("signatureAdd")) + "</button>";
      html += "</div>";
      html += '<div class="auth-hint">可留空，稍后在个人资料中完善</div>';
    } else {
      html += '<label class="auth-field"><span>' + esc(T("password")) + '</span><input id="authPass" type="password" autocomplete="new-password" placeholder="' + esc(T("passwordPh")) + '" value="' + esc(state.regPassword) + '"></label>';
      html += '<label class="auth-field"><span>' + esc(T("confirmPassword")) + '</span><input id="authPass2" type="password" autocomplete="new-password" placeholder="' + esc(T("confirmPasswordPh")) + '" value="' + esc(state.regPassword2) + '"></label>';
      html += '<div class="auth-field"><span>验证码</span><div class="reg-code-row">';
      html += '<input id="regCodeInput" class="reg-code-input" inputmode="numeric" pattern="[0-9]*" maxlength="6" placeholder="请输入6位验证码" value="' + esc(state.regCodeInput) + '">';
      const cd = state.regCodeCountdown;
      const btnLabel = cd > 0 ? (cd + "s 后重发") : (state.regCodeSent ? "重新获取" : "获取验证码");
      html += '<button type="button" class="reg-code-btn" data-action="reg-send-code"' + (cd > 0 ? " disabled" : "") + ">" + btnLabel + "</button>";
      html += '</div></div>';
      if (state.regCodeSent) {
        html += '<div class="reg-code-display">页面内发送的验证码：<b>' + esc(state.regCode) + '</b>（非短信，直接查看并输入）</div>';
      }
    }
    if (state.authError) html += '<div class="auth-error">' + esc(errText(state.authError)) + "</div>";
    html += '<div class="reg-nav">';
    if (step > 1) html += '<button class="ob-btn" data-action="reg-prev">上一步</button>';
    const isLast = step === 4;
    const action = isLast ? "reg-submit" : "reg-next";
    const label = isLast ? "完成注册" : "下一步";
    html += '<button class="ob-btn primary" data-action="' + action + '"' + (state.authBusy ? " disabled" : "") + ">" + (state.authBusy ? esc(T("busy")) : label) + "</button>";
    html += "</div>";
    html += "</div>";
    return html;
  }
  function mobileRegisterHtml() {
    const step = state.regStep;
    let html = '<div class="reg-wizard">';
    html += '<div class="reg-steps">';
    for (let i = 1; i <= 4; i++) {
      html += '<div class="reg-step' + (i === step ? " active" : (i < step ? " done" : "")) + '">' + (i < step ? window.ic('check') : i) + "</div>";
    }
    html += "</div>";
    html += '<div class="reg-step-title">' + esc(regStepTitle(step)) + "</div>";
    html += regStepBodyHtml();
    html += "</div>";
    return html;
  }
  function regNext() {
    if (state.authBusy) return;
    syncAuthFields();
    const step = state.regStep;
    if (step === 1 && !state.authNickname.trim()) { state.authError = "请输入昵称"; safeRender(); return; }
    state.authError = "";
    if (step < 4) { state.regStep = step + 1; safeRender(); }
  }
  function regPrev() {
    if (state.authBusy) return;
    syncAuthFields();
    state.authError = "";
    if (state.regStep > 1) { state.regStep--; safeRender(); }
  }
  function regSendCode() {
    if (state.regCodeCountdown > 0) return;
    syncAuthFields();
    state.regCode = genRegCode();
    state.regCodeSent = true;
    state.regCodeCountdown = 60;
    state.authError = "";
    safeRender();
    stopRegCodeTimer();
    regCodeTimer = setInterval(function () {
      state.regCodeCountdown--;
      const btn = document.querySelector('[data-action="reg-send-code"]');
      if (state.regCodeCountdown > 0) {
        if (btn) { btn.textContent = state.regCodeCountdown + "s 后重发"; btn.disabled = true; }
      } else {
        state.regCodeCountdown = 0;
        stopRegCodeTimer();
        if (btn) { btn.textContent = "重新获取"; btn.disabled = false; }
      }
    }, 1000);
  }
  function regFail(msg) {
    syncAuthFields();
    state.authError = msg;
    safeRender();
  }
  function regSubmit() {
    if (state.authBusy) return;
    syncAuthFields();
    const password = state.regPassword;
    const password2 = state.regPassword2;
    const codeInput = state.regCodeInput;
    if (!password) return regFail("请输入密码");
    if (password.length < 6 || password.length > 32) return regFail("密码需为 6-32 位");
    if (password !== password2) return regFail("两次输入的密码不一致");
    if (!state.regCodeSent) return regFail("请先获取验证码");
    if (!codeInput) return regFail("请输入验证码");
    if (codeInput !== state.regCode) { state.regCode = genRegCode(); state.regCodeInput = ""; return regFail("验证码不正确，已刷新，请重新输入"); }
    registerAccount();
  }
  function registerAccount() {
    syncAuthFields();
    const nickname = state.authNickname.trim();
    const password = state.regPassword;
    const password2 = state.regPassword2;
    const sigs = state.authSignatures
      .map(function (s) { return s.trim(); })
      .filter(function (s) { return s.length > 0; });
    if (!nickname) return authFail("请输入昵称");
    if (!password) return authFail("请输入密码");
    if (password.length < 6 || password.length > 32) return authFail("密码需为 6-32 位");
    if (sigs.length > 10) return authFail("个性签名最多 10 条");
    if (sigs.some(function (s) { return s.length > 100; })) return authFail("每条个性签名最多 100 字");
    if (state.authAvatar && state.authAvatar.length > 200000) return authFail("头像过大，请重新选择");
    if (password !== password2) return authFail("两次输入的密码不一致");
    state.authBusy = true;
    state.authError = "";
    safeRender();
    api("POST", "/api/register", {
      nickname: nickname,
      password: password,
      avatar: state.authAvatar,
      gender: state.authGender,
      region: state.authRegion.trim(),
      hometown: state.authHometown.trim(),
      signatures: sigs
    })
      .then(afterAuth)
      .catch(function (e) { authDone(e.message); });
  }
  const REGION_DATA = window.SJ_REGIONS || { cn: [], world: [] };
  const REGION_CITY_PLACEHOLDER = ["市辖区", "县", "省直辖县级行政区划", "自治区直辖县级行政区划"];

  function regionSel(prefix) {
    const key = prefix === "hometown" ? "authHometownSel" : "authRegionSel";
    if (!state[key]) state[key] = { country: "", prov: "", city: "", area: "" };
    return state[key];
  }

  function regionFind(list, idx, key) {
    for (let i = 0; i < list.length; i++) {
      if (list[i][idx] === key) return list[i];
    }
    return null;
  }

  function regionOptionsHtml(list, current, placeholder) {
    let html = '<option value="">' + esc(placeholder) + "</option>";
    list.forEach(function (it) {
      html += '<option value="' + esc(it[0]) + '"' + (it[0] === current ? " selected" : "") + ">" + esc(it[1]) + "</option>";
    });
    return html;
  }

  function regionSelectsHtml(prefix) {
    const sel = regionSel(prefix);
    const base = prefix === "hometown" ? "authHometown" : "authRegion";
    const isCN = sel.country === "CN";
    const prov = isCN ? regionFind(REGION_DATA.cn, 1, sel.prov) : null;
    const country = isCN ? null : regionFind(REGION_DATA.world, 0, sel.country);
    const countryList = [];
    REGION_DATA.world.forEach(function (w) { if (w[0] !== "CN") countryList.push([w[0], w[1]]); });
    countryList.unshift(["CN", T("china")]);
    let html = '<select id="' + base + 'Country" data-region="' + prefix + '" data-level="country">' + regionOptionsHtml(countryList, sel.country, T("country")) + "</select>";
    if (isCN) {
      const provList = REGION_DATA.cn.map(function (p) { return [p[1], p[1]]; });
      html += '<select id="' + base + 'Prov" data-region="' + prefix + '" data-level="prov">' + regionOptionsHtml(provList, sel.prov, T("province")) + "</select>";
      const cityList = prov ? (prov[2] || []).map(function (c) { return [c[1], c[1]]; }) : [];
      html += '<select id="' + base + 'City" data-region="' + prefix + '" data-level="city"' + (sel.prov ? "" : " disabled") + ">" + regionOptionsHtml(cityList, sel.city, sel.prov ? T("city") : T("pickProvince")) + "</select>";
      const city = prov ? regionFind(prov[2] || [], 1, sel.city) : null;
      const areaList = city ? (city[2] || []).map(function (a) { return [a[1], a[1]]; }) : [];
      html += '<select id="' + base + 'Area" data-region="' + prefix + '" data-level="area"' + (sel.city ? "" : " disabled") + ">" + regionOptionsHtml(areaList, sel.area, sel.city ? T("district") : T("pickCity")) + "</select>";
    } else {
      const regionList = country ? (country[2] || []).map(function (r) { return [r, r]; }) : [];
      html += '<select id="' + base + 'Prov" data-region="' + prefix + '" data-level="prov"' + (sel.country ? "" : " disabled") + ">" + regionOptionsHtml(regionList, sel.prov, sel.country ? T("provinceOrState") : T("pickCountry")) + "</select>";
      const cityMap = country ? (country[3] || {}) : {};
      const cityList = sel.prov && cityMap[sel.prov] ? cityMap[sel.prov].map(function (c) { return [c, c]; }) : [];
      html += '<select id="' + base + 'City" data-region="' + prefix + '" data-level="city"' + (sel.prov ? "" : " disabled") + ">" + regionOptionsHtml(cityList, sel.city, sel.prov ? T("city") : T("pickProvince")) + "</select>";
    }
    return html;
  }

  function regionCascadeHtml(prefix, label) {
    const base = prefix === "hometown" ? "authHometown" : "authRegion";
    return '<div class="auth-field"><span>' + esc(label) + '</span><div class="auth-cascade" id="' + base + 'Cascade">' + regionSelectsHtml(prefix) + "</div></div>";
  }

  function renderCascade(prefix, focusLevel) {
    const base = prefix === "hometown" ? "authHometown" : "authRegion";
    const box = document.getElementById(base + "Cascade");
    if (!box) return;
    box.innerHTML = regionSelectsHtml(prefix);
    if (!focusLevel) return;
    const target = box.querySelector('select[data-level="' + focusLevel + '"]');
    if (target && !target.disabled) target.focus();
  }

  function regionValue(prefix) {
    const sel = regionSel(prefix);
    if (!sel.country) return "";
    if (sel.country === "CN") {
      const parts = ["中国"];
      if (sel.prov) parts.push(sel.prov);
      if (sel.city && REGION_CITY_PLACEHOLDER.indexOf(sel.city) < 0) parts.push(sel.city);
      if (sel.area) parts.push(sel.area);
      return parts.join("-");
    }
    const country = regionFind(REGION_DATA.world, 0, sel.country);
    if (!country) return "";
    const parts = [country[1]];
    if (sel.prov) parts.push(sel.prov);
    if (sel.city) parts.push(sel.city);
    return parts.join("-");
  }

  function onRegionChange(el) {
    const prefix = el.getAttribute("data-region");
    const level = el.getAttribute("data-level");
    const sel = regionSel(prefix);
    if (level === "country") {
      sel.country = el.value;
      sel.prov = "";
      sel.city = "";
      sel.area = "";
    } else if (level === "prov") {
      sel.prov = el.value;
      sel.city = "";
      sel.area = "";
    } else if (level === "city") {
      sel.city = el.value;
      sel.area = "";
    } else if (level === "area") {
      sel.area = el.value;
    }
    if (prefix === "hometown") state.authHometown = regionValue(prefix);
    else state.authRegion = regionValue(prefix);
    const nextLevel = { country: "prov", prov: "city", city: "area" }[level] || null;
    renderCascade(prefix, nextLevel);
  }

  function fieldValue(id) {
    const el = document.getElementById(id);
    return el ? el.value : "";
  }

  function syncAuthFields() {
    if (state.authTab === "register") {
      if (document.getElementById("authNick")) state.authNickname = fieldValue("authNick");
      if (document.getElementById("authPass")) state.regPassword = fieldValue("authPass");
      if (document.getElementById("authPass2")) state.regPassword2 = fieldValue("authPass2");
      if (document.getElementById("regCodeInput")) state.regCodeInput = fieldValue("regCodeInput");
      const sigInputs = document.querySelectorAll(".auth-sig-input");
      if (sigInputs.length) {
        state.authSignatures = Array.prototype.map.call(sigInputs, function (el) { return el.value; });
      }
      return;
    }
    state.authUsername = fieldValue("authUser");
  }

  function doAuthSubmit() {
    if (state.authBusy) return;
    syncAuthFields();
    const username = state.authUsername.trim();
    const password = fieldValue("authPass");
    if (state.authTab === "register") {
      return registerAccount();
    }
    if (!username) return authFail("请输入深聚号");
    if (!password) return authFail("请输入密码");
    state.authBusy = true;
    state.authError = "";
    safeRender();
    api("POST", "/api/login", { username: username, password: password })
      .then(afterAuth)
      .catch(function (e) { authDone(e.message); });
  }

  function authFail(msg) {
    state.authError = msg;
    safeRender();
  }

  function authDone(msg) {
    state.authBusy = false;
    state.authError = msg || "";
    safeRender();
  }

  function clearAuthForm() {
    state.authBusy = false;
    state.authError = "";
    state.authUsername = "";
    state.authNickname = "";
    state.authAvatar = "";
    state.authGender = "male";
    state.authRegionSel = { country: "", prov: "", city: "", area: "" };
    state.authHometownSel = { country: "", prov: "", city: "", area: "" };
    state.authRegion = "";
    state.authHometown = "";
    state.authSignatures = [""];
    resetRegWizard();
  }

  function afterAuth(data) {
    if (data && data.token) { try { localStorage.setItem("sj_token", data.token); } catch (e) {} }
    const justRegistered = state.authTab === "register";
    const shenjuNo = data && data.user ? data.user.username : "";
    clearAuthForm();
    state.booting = true;
    safeRender();
    return loadWorkspace().then(function (r) {
      if (justRegistered && shenjuNo) toast(T("regSuccess") + shenjuNo);
      logAction(justRegistered ? "auth-register" : "auth-login", justRegistered ? ("注册成功 深聚号:" + shenjuNo) : "登录成功");
      return r;
    }).catch(function (e) {
      state.booting = false;
      state.authError = (e && e.message) ? e.message : "加载工作区失败，请刷新重试";
      safeRender();
    });
  }
  function doLogout() {
    try { localStorage.removeItem("sj_token"); } catch (e) {}
    logAction("auth-logout", "退出登录");
    flushAudit();
    stopAppRecorder();
    clearInterval(pollTimer);
    api("POST", "/api/logout", {}).catch(function () {}).then(function () {
      state.user = null;
      state.guilds = [];
      state.discover = [];
      state.convs = [];
      state.messages = {};
      state.guildId = null;
      state.channelId = null;
      state.dmId = null;
      state.screen = MODE === "mobile" ? "social" : "channel";
      state.authTab = "login";
      state.authError = "";
      state.profileId = null;
      state.drawerOpen = false;
      state.sheetOpen = false;
      state.createOpen = false;
      state.createChannelOpen = false;
      state.booting = false;
      render();
    });
  }

  /* ---------- 工作区加载 ---------- */

  function loadWorkspace() {
    return api("GET", "/api/bootstrap").then(function (data) {
      state.user = data.user;
      startAppRecorder();
      state.guilds = data.guilds || [];
      state.discover = data.discover || [];
      state.convs = data.convs || [];
      state.convSettings = (data.prefs && data.prefs.convSettings) || {};
      state.specialCare = (data.prefs && data.prefs.specialCare) || [];
      state.friendSettings = (data.prefs && data.prefs.friendSettings) || {};
      state.blacklist = (data.prefs && data.prefs.blacklist) || [];
      state.friendGroups = (data.prefs && data.prefs.friendGroups) || [];
      state.intimateOutgoing = (data.prefs && data.prefs.intimateOutgoing) || [];
      state.intimateIncoming = (data.prefs && data.prefs.intimateIncoming) || [];
      state.music = (data.prefs && data.prefs.music) || null;
      state.voice = data.voice || [];
      state.adminOf = data.adminOf || [];
      state.booting = false;
      const g = state.guilds[0];
      if (!state.guildId || !state.guilds.some(function (x) { return x.id === state.guildId; })) {
        state.guildId = g ? g.id : null;
        const ch = g ? firstTextChannel(g) : null;
        state.channelId = ch ? ch.id : null;
        state.dmId = null;
      }
      safeRender();
      if (data.user && data.user.onboarded === false) {
        startOnboarding();
        return null;
      }
      startPolling();
      if (MODE === "desktop") return openChannel(state.channelId, true);
      return null;
    }).catch(function (e) {
      state.booting = false;
      if (/未登录/.test((e && e.message) || "")) {
        if (MODE === "mobile" && !state.__guestTried) {
          state.__guestTried = true;
          var devId = "";
          try { devId = localStorage.getItem("sj_device") || ""; if (!devId) { devId = "dev_" + Math.random().toString(36).slice(2, 12); localStorage.setItem("sj_device", devId); } } catch (err) {}
          return api("POST", "/api/guest", { deviceId: devId }).then(function (d) {
            if (d && d.token) { try { localStorage.setItem("sj_token", d.token); } catch (err) {} }
            if (d && d.user) state.user = d.user;
            return loadWorkspace();
          }).catch(function () { state.user = null; safeRender(); return null; });
        }
        state.user = null;
        safeRender();
        return null;
      }
      state.authError = (e && e.message) ? e.message : "加载失败，请刷新重试";
      try { toast("加载失败：" + state.authError); } catch (te) {}
      safeRender();
      return null;
    });
  }
  function firstTextChannel(g) {
    if (!g) return null;
    for (let i = 0; i < g.categories.length; i++) {
      const chs = g.categories[i].channels;
      for (let k = 0; k < chs.length; k++) if (chs[k].type === "text") return chs[k];
    }
    return null;
  }

  function channelsOf(g) {
    const list = [];
    if (!g) return list;
    g.categories.forEach(function (c) { c.channels.forEach(function (ch) { list.push(ch); }); });
    return list;
  }

  function allGuilds() {
    return state.guilds;
  }

  function guildOf(id) {
    return state.guilds.find(function (g) { return g.id === id; }) || null;
  }

  function currentGuild() {
    return guildOf(state.guildId) || state.guilds[0] || null;
  }

  function guildOfChannel(id) {
    for (let i = 0; i < state.guilds.length; i++) {
      const g = state.guilds[i];
      for (let j = 0; j < g.categories.length; j++) {
        if (g.categories[j].channels.some(function (c) { return c.id === id; })) return g;
      }
    }
    return null;
  }

  function channelOf(id) {
    const g = guildOfChannel(id);
    if (!g) return null;
    for (let j = 0; j < g.categories.length; j++) {
      const found = g.categories[j].channels.find(function (c) { return c.id === id; });
      if (found) return found;
    }
    return null;
  }

  function nowChannel() {
    return channelOf(state.channelId);
  }

  function convOf(id) {
    return state.convs.find(function (c) { return c.id === id; }) || null;
  }

  function memberOf(g, userId) {
    if (state.user && userId === state.user.id) {
      return {
        id: state.user.id,
        name: state.user.name,
        shenjuNo: state.user.username,
        devEnabled: state.user.devEnabled === true,
        color: state.user.color,
        role: "member",
        online: true,
        status: "在线",
        avatar: state.user.avatar || "",
        gender: state.user.gender || "male",
        region: state.user.region || "",
        hometown: state.user.hometown || "",
        signatures: state.user.signatures || []
      };
    }
    const m = g && (g.members || []).find(function (x) { return x.id === userId; });
    if (m) return m;
    for (let i = 0; i < state.guilds.length; i++) {
      const other = (state.guilds[i].members || []).find(function (x) { return x.id === userId; });
      if (other) return other;
    }
    return { id: userId, name: "未知用户", color: "#7f8fa6", role: "member", online: false, status: "离线" };
  }

  function targetKey() {
    if (state.screen !== "channel") return null;
    if (state.dmId) return "dm:" + state.dmId;
    return state.channelId ? "ch:" + state.channelId : null;
  }

  function messagesOf(key) {
    if (!state.messages[key]) state.messages[key] = [];
    return state.messages[key];
  }

  function currentMessages() {
    const key = targetKey();
    return key ? messagesOf(key) : [];
  }

  function isVoiceJoined(chId) {
    const v = state.voice.find(function (x) { return x.channelId === chId; });
    return !!v && state.user && v.users.indexOf(state.user.id) >= 0;
  }

  function voiceUsers(chId) {
    const v = state.voice.find(function (x) { return x.channelId === chId; });
    return v ? v.users : [];
  }

  function guildUnread(g) {
    return state.convs.reduce(function (n, c) {
      if (c.guildId !== g.id) return n;
      return n + (c.unread || 0);
    }, 0);
  }

  function hhmm(ts) {
    const d = new Date(ts);
    return pad2(d.getHours()) + ":" + pad2(d.getMinutes());
  }

  function relTime(ts) {
    const now = Date.now();
    const diff = now - ts;
    if (diff < 60 * 1000) return "刚刚";
    if (diff < 60 * 60 * 1000) return Math.floor(diff / 60000) + " 分钟前";
    const d = new Date(ts);
    if (new Date(now).toDateString() === d.toDateString()) return hhmm(ts);
    const y = new Date(now - 86400000);
    if (y.toDateString() === d.toDateString()) return "昨天";
    return (d.getMonth() + 1) + "/" + d.getDate();
  }

  function dayKey(ts) {
    const d = new Date(ts);
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

  function dayLabel(ts) {
    const key = dayKey(ts);
    if (key === dayKey(Date.now())) return "今天";
    if (key === dayKey(Date.now() - 86400000)) return "昨天";
    const d = new Date(ts);
    return d.getFullYear() + " 年 " + (d.getMonth() + 1) + " 月 " + d.getDate() + " 日";
  }

  function richText(text) {
    let html = esc(text);
    const myName = state.user ? state.user.name : "";
    html = html.replace(/@([\u4e00-\u9fa5A-Za-z0-9_]{1,12})/g, function (full, name) {
      const isMe = name === myName || name === "我";
      return '<span class="mention' + (isMe ? " self" : "") + '" data-action="profile-by-name" data-name="' + esc(name) + '">@' + esc(name) + "</span>";
    });
    html = html.replace(/(https?:\/\/[^\s<]+)/g, function (u) {
      return '<a href="' + u + '" target="_blank" rel="noreferrer">' + u + "</a>";
    });
    return html;
  }

  /* ---------- 社交页 ---------- */





  /* ---------- 社区页 ---------- */




  function guildHeadHtml(g) {
    if (!g) return '<div class="sidebar-head"><div class="guild-title"><span>暂无社区</span></div></div>';
    let html = '<div class="sidebar-head">';
    html += '<div class="guild-title"><span>' + esc(g.name) + "</span>";
    if (state.user && g.ownerId !== state.user.id) {
      html += '<button class="guild-leave" data-action="leave-guild" data-id="' + g.id + '" title="退出社区">退出</button>';
    }
    html += "</div>";
    html += '<div class="guild-meta">' + g.memberCount + " 位成员 · " + g.categories.length + " 个分区</div>";
    html += '<button class="announce-toggle" data-action="toggle-announce"><span>' + window.ic('megaphone') + ' 社区公告</span><span>' + (state.announceOpen ? "收起" : "展开") + "</span></button>";
    html += "</div>";
    if (state.announceOpen && g.announcement) html += '<div class="announce">' + esc(g.announcement) + "</div>";
    return html;
  }

  function channelsHtml(g) {
    if (!g) return '<div class="empty"><p>暂无社区</p></div>';
    let html = "";
    g.categories.forEach(function (cat) {
      const collapsed = !!state.collapsed[cat.id];
      html += '<div class="cat' + (collapsed ? " collapsed" : "") + '">';
      html += '<button class="cat-head" data-action="toggle-cat" data-id="' + cat.id + '">';
      html += '<span class="caret">' + window.ic('chevron-down') + '</span><span>' + esc(cat.name) + "</span></button>";
      if (!collapsed) {
        cat.channels.forEach(function (ch) {
          const active = ch.id === state.channelId && !state.dmId;
          const live = ch.type === "voice" ? voiceUsers(ch.id).length : 0;
          const icon = ch.type === "voice" ? window.ic('volume-2') : ch.type === "post" ? window.ic('file-text') : "#";
          html += '<button class="ch-item' + (active ? " active" : "") + '" data-action="open-channel" data-id="' + ch.id + '">';
          html += '<span class="ch-icon">' + icon + "</span>";
          html += '<span class="ch-name">' + esc(ch.name) + "</span>";
          if (live) html += '<span class="ch-live">' + live + " 人</span>";
          html += "</button>";
        });
      }
      html += "</div>";
    });
    return html;
  }

  function meBarHtml() {
    const u = state.user || { name: "我", color: "#8b5cf6" };
    return '<div class="me-bar">' +
      '<div class="me-avatar" style="background:' + u.color + '">' + avatarInner(u) + "</div>" +
      '<div class="me-name"><b>' + esc(u.name) + "</b><span>" + (u.username ? "深聚号 " + esc(u.username) : "在线") + (typeof u.points === "number" ? " · " + u.points + " 积分" : "") + "</span></div>" +
      '<button class="icon-btn" data-action="logout" title="退出登录">' + window.ic('log-out') + '</button>' +
      "</div>";
  }






  function emptyStateHtml(title, desc) {
    return '<div class="empty"><div class="empty-icon">' + window.ic('message-circle') + '</div><h3>' + esc(title) + "</h3><p>" + esc(desc) + "</p></div>";
  }

  function voiceStageHtml(g, ch) {
    const ids = voiceUsers(ch.id);
    let html = '<div class="voice-stage">';
    html += '<div class="vs-head"><span class="vs-live"><i></i>语音进行中</span><span class="vs-title">' + esc(ch.topic || "语音社区") + "</span>";
    html += '<span class="vs-count">' + ids.length + " 人在线</span></div>";
    html += '<div class="voice-participants">';
    if (!ids.length) html += '<span class="vs-none">还没有人加入语音</span>';
    ids.forEach(function (id, i) {
      const m = memberOf(g, id);
      html += '<div class="voice-person' + (i === 0 ? " speaking" : "") + '">';
      html += '<div class="vp-avatar" style="background:' + m.color + '">' + avatarInner(m) + "</div>";
      html += "<span>" + esc(m.name) + "</span></div>";
    });
    html += "</div>";
    html += '<div class="voice-controls">';
    if (isVoiceJoined(ch.id)) {
      html += '<button class="btn danger" data-action="voice-leave" data-id="' + ch.id + '">离开语音</button>';
    } else {
      html += '<button class="btn primary" data-action="voice-join" data-id="' + ch.id + '">加入语音</button>';
    }
    html += "</div></div>";
    return html;
  }



  function searchResultsHtml(g, flat) {
    const q = state.searchQuery.trim();
    if (!q || !g) return "";
    const hits = state.searchHits || [];
    let html = '<div class="search-results' + (flat ? " flat" : "") + '">';
    if (state.searchLoading) {
      html += '<div class="search-empty">搜索中…</div>';
    } else if (!hits.length) {
      html += '<div class="search-empty">没有找到包含「' + esc(q) + "」的消息</div>";
    } else {
      hits.slice(0, 20).forEach(function (h) {
        html += '<button class="search-item" data-action="jump" data-ch="' + h.channelId + '" data-id="' + h.id + '">';
        html += '<div class="si-top">#' + esc(h.channelName) + " · " + esc(h.author) + " · " + hhmm(h.ts) + "</div>";
        html += '<div class="si-text">' + esc(h.text) + "</div></button>";
      });
    }
    html += "</div>";
    return html;
  }

  function runSearch() {
    const g = currentGuild();
    const q = state.searchQuery.trim();
    if (!g || !q) {
      state.searchHits = [];
      state.searchLoading = false;
      renderPreserve();
      return Promise.resolve();
    }
    state.searchLoading = true;
    return api("GET", "/api/search?guildId=" + encodeURIComponent(g.id) + "&q=" + encodeURIComponent(q))
      .then(function (data) {
        state.searchHits = data.hits || [];
        state.searchLoading = false;
        renderPreserve();
      })
      .catch(function (e) {
        state.searchHits = [];
        state.searchLoading = false;
        renderPreserve();
        toast(e.message);
      });
  }

  /* ---------- 消息 ---------- */

  function reactionsHtml(msg) {
    const keys = Object.keys(msg.reactions || {});
    if (!keys.length) return "";
    let html = '<div class="msg-reactions">';
    keys.forEach(function (emoji) {
      const users = msg.reactions[emoji] || [];
      const mine = state.user && users.indexOf(state.user.id) >= 0;
      const names = users.map(function (u) { return memberOf(currentGuild(), u).name; }).join("、");
      html += '<button class="reaction' + (mine ? " mine" : "") + '" data-action="react-toggle" data-id="' + msg.id + '" data-emoji="' + esc(emoji) + '" title="' + esc(names) + '">';
      html += "<span>" + esc(emoji) + "</span><span>" + users.length + "</span></button>";
    });
    html += "</div>";
    return html;
  }

  function pickerHtml(msg) {
    if (state.reactTarget !== msg.id) return "";
    let html = '<div class="reaction-picker">';
    REACT_EMOJIS.forEach(function (e) {
      html += '<button data-action="react-toggle" data-id="' + msg.id + '" data-emoji="' + esc(e) + '">' + e + "</button>";
    });
    html += '<button class="picker-close" data-action="react-close">' + window.ic('x') + '</button></div>';
    return html;
  }

  function messageHtml(msg, g, isDm) {
    const m = msg.author;
    const mine = state.user && msg.author.id === state.user.id;
    const menuOpen = MODE === "mobile" && state.msgMenu === msg.id;
    let roleTag = "";
    if (!isDm) {
      if (m.role === "owner") roleTag = '<span class="msg-role owner">社区主</span>';
    }
    let actions = '<div class="msg-actions">';
    actions += '<button class="act-btn" data-action="react-open" data-id="' + msg.id + '" title="表情回应">😀</button>';
    actions += '<button class="act-btn" data-action="reply" data-id="' + msg.id + '" title="回复">' + window.ic('corner-up-left') + '</button>';
    if (mine) {
      actions += '<button class="act-btn" data-action="edit" data-id="' + msg.id + '" title="编辑">' + window.ic('pen') + '</button>';
      actions += '<button class="act-btn danger" data-action="delete" data-id="' + msg.id + '" title="删除">' + window.ic('trash') + '</button>';
    }
    actions += "</div>";

    let html = '<div class="msg' + (menuOpen ? " menu-open" : "") + '" id="msg-' + msg.id + '"' + (MODE === "mobile" ? ' data-action="msg-menu" data-id="' + msg.id + '"' : "") + ">";
    html += '<div class="msg-avatar" style="background:' + m.color + '" data-action="profile" data-id="' + m.id + '">' + avatarInner(m) + "</div>";
    html += '<div class="msg-body">';
    if (msg.replyTo) html += '<div class="msg-reply"><b>' + esc(msg.replyTo.author) + '</b><span>' + esc(msg.replyTo.text) + "</span></div>";
    html += '<div class="msg-head"><span class="msg-name' + (mine ? " me" : "") + '" data-action="profile" data-id="' + m.id + '">' + esc(m.name) + "</span>";
    html += roleTag;
    html += '<span class="msg-time">' + hhmm(msg.ts) + "</span>";
    if (msg.edited) html += '<span class="msg-edited">(已编辑)</span>';
    html += "</div>";
    if (msg.type === "transfer") html += transferCardHtml(msg);
    else if (msg.type === "redpacket") html += redpacketCardHtml(msg);
    else html += '<div class="msg-text">' + richText(msg.text) + "</div>";
    html += reactionsHtml(msg);
    html += pickerHtml(msg);
    if (MODE === "mobile" && menuOpen) html += actions;
    html += "</div>";
    if (MODE !== "mobile") html += actions;
    html += "</div>";
    return html;
  }

  function transferCardHtml(msg) {
    const m = msg.meta || {};
    const mine = state.user && msg.author.id === state.user.id;
    return '<div class="msg-card transfer-card"><div class="mc-ico">' + window.ic('coins') + '</div><div class="mc-body"><b>积分转账</b><span class="mc-amount">' + (m.amount || 0) + ' 积分</span>' + (m.note ? '<em>' + esc(m.note) + '</em>' : '') + '<i>' + (mine ? '已支付给 ' + esc(m.peerName || "对方") : '来自 ' + esc(m.peerName || "对方")) + '</i></div></div>';
  }
  function redpacketCardHtml(msg) {
    const m = msg.meta || {};
    const mine = state.user && msg.author.id === state.user.id;
    let statusTxt = "";
    let canClaim = false;
    if (m.status === "claimed") statusTxt = mine ? "对方已领取" : "已领取";
    else if (m.status === "refunded") statusTxt = "已退回（超时未领取）";
    else { statusTxt = mine ? "等待对方领取" : "点击领取"; canClaim = !mine; }
    return '<div class="msg-card redpacket-card' + (canClaim ? " claimable" : "") + '"' + (canClaim ? ' data-action="redpacket-claim" data-id="' + msg.id + '"' : '') + '><div class="mc-ico">' + window.ic('gift') + '</div><div class="mc-body"><b>' + esc(m.note || "积分红包") + '</b><span class="mc-amount">' + (m.amount || 0) + ' 积分</span><i>' + statusTxt + '</i></div></div>';
  }
  function dmPayModalHtml() {
    const m = state.dmPay;
    if (!m) return "";
    const isTransfer = m.type === "transfer";
    let body = '<div class="w-field"><label>' + (isTransfer ? "转账积分" : "红包积分") + '</label><input id="dmpAmount" type="number" min="1" placeholder="整数，至少 1"></div>';
    body += '<div class="w-field"><label>备注（可选）</label><input id="dmpNote" maxlength="' + (isTransfer ? 80 : 40) + '" placeholder="' + (isTransfer ? "最多 80 字" : "恭喜发财，大吉大利") + '"></div>';
    body += '<div class="w-field"><label>可用余额 <b>' + ((state.user && state.user.points) || 0) + '</b> 积分</label><input id="dmpPay" type="password" inputmode="numeric" maxlength="6" placeholder="支付密码（6 位数字）"></div>';
    body += '<div class="w-actions"><button class="btn ghost" data-action="dmp-close">取消</button><button class="btn primary" data-action="dmp-submit">' + (isTransfer ? "确认转账" : "塞红包") + '</button></div>';
    return '<div class="w-mask" data-action="dmp-close"><div class="w-modal" data-stop="1"><div class="w-modal-head"><b>' + (isTransfer ? "转账给 " + esc(m.peerName || "") : "发红包给 " + esc(m.peerName || "")) + '</b><button class="w-close" data-action="dmp-close">' + window.ic('x') + '</button></div>' + body + "</div></div>";
  }

  function messagesHtml(g, ch, isDm) {
    const list = currentMessages();
    if (!list.length) {
      if (isDm) return emptyStateHtml("开始聊天吧", "这里还没有消息，发一条试试");
      return emptyStateHtml("这里是 #" + (ch ? ch.name : "") + " 的开始", (ch && ch.topic) || "还没有任何消息，发一条消息把话题带起来");
    }
    let html = "";
    let lastDay = "";
    list.forEach(function (msg) {
      const key = dayKey(msg.ts);
      if (key !== lastDay) {
        lastDay = key;
        html += '<div class="day-divider"><span>' + dayLabel(msg.ts) + "</span></div>";
      }
      html += messageHtml(msg, g, isDm);
    });
    return html;
  }

  const DM_LIMIT = 100;

  function countWords(text) {
    return String(text == null ? "" : text).replace(/[\s\p{P}\p{S}]/gu, "").length;
  }

  function composerHtml(g, ch, dm) {
    const key = targetKey();
    const draft = state.drafts[key] || "";
    const editing = state.editing && state.editing.key === key;
    const reply = state.replyTo && state.replyTo.key === key ? state.replyTo : null;
    const words = countWords(draft);
    const over = !!dm && words > DM_LIMIT;
    let html = '<div class="composer"><div class="composer-inner">';
    if (editing) {
      html += '<div class="composer-reply"><b>正在编辑消息</b><span>Enter 保存 · Esc 取消</span><button class="act-btn" data-action="cancel-edit">' + window.ic('x') + '</button></div>';
    } else if (reply) {
      html += '<div class="composer-reply"><b>' + esc(reply.authorName) + "</b><span>" + esc(reply.text) + '</span><button class="act-btn" data-action="cancel-reply">' + window.ic('x') + '</button></div>';
    }
    html += '<div class="composer-row"><div class="composer-tools">';
    html += '<button class="tool-btn" data-action="emoji-toggle" title="表情包（不限量使用）">😊</button>';
    if (!dm && g) html += '<button class="tool-btn" data-action="mention-open" title="@成员">@</button>';
    if (dm) {
      html += '<button class="tool-btn" data-action="dm-transfer-open" title="转账积分">' + window.ic('coins') + '</button>';
      html += '<button class="tool-btn" data-action="dm-redpacket-open" title="发积分红包">' + window.ic('gift') + '</button>';
    }
    html += "</div>";
    const ph = dm ? "发消息给 " + esc(dm.name) + "（100 字以内免费，不限条数）" : "在 #" + esc(ch ? ch.name : "") + " 中发言…";
    html += '<textarea id="composerInput" class="composer-input' + (over ? " over" : "") + '" rows="1" placeholder="' + ph + '" data-dm="' + (dm ? "1" : "0") + '">' + esc(draft) + "</textarea>";
    html += '<button class="send-btn" data-action="send"' + (!draft.trim() || over ? " disabled" : "") + ">" + (editing ? "保存" : "发送") + "</button>";
    html += "</div></div>";
    if (dm) {
      html += '<div class="composer-hint"><span>Enter 发送 · Shift+Enter 换行 · 每天对每位好友不限条数</span><span class="' + (over ? "over" : "") + '">' + words + "/" + DM_LIMIT + " 字（不含标点与表情）</span></div>";
    } else {
      html += '<div class="composer-hint"><span>Enter 发送 · Shift+Enter 换行</span><span>' + draft.length + " 字</span></div>";
    }
    html += "</div>";
    if (state.emojiOpen) {
      html += '<div class="emoji-pop">';
      EMOJIS.forEach(function (e) {
        html += '<button data-action="insert-emoji" data-emoji="' + esc(e) + '">' + e + "</button>";
      });
      html += "</div>";
    }
    if (state.mentionOpen && g) {
      html += '<div class="mention-pop">';
      g.members.slice(0, 8).forEach(function (m) {
        html += '<button class="mention-row" data-action="insert-mention" data-name="' + esc(m.name) + '">';
        html += '<span class="mp-avatar" style="background:' + m.color + '">' + avatarInner(m) + "</span>";
        html += "<b>" + esc(m.name) + "</b><i>" + esc(m.status) + "</i></button>";
      });
      html += "</div>";
    }
    return html;
  }

  /* ---------- 发帖组 ---------- */

  function postStatusLabel(status) {
    if (status === "reviewing") return "审核中";
    if (status === "deleted") return "已删除";
    return "已发布";
  }

  function postsOf(chId) {
    if (!state.posts[chId]) state.posts[chId] = [];
    return state.posts[chId];
  }

  function canPost(g, ch) {
    const perm = ch.postPermission || "all";
    if (perm === "admin") {
      if (!state.adminOf) return false;
      return state.adminOf.some(function (a) { return a.id === (g ? g.id : ""); });
    }
    return true;
  }

  function postViewHtml(g, ch) {
    if (state.postCompose) return postComposeHtml(g, ch);
    if (state.postId) {
      const p = postsOf(ch.id).find(function (x) { return x.id === state.postId; });
      if (p) return postDetailHtml(g, ch, p);
    }
    const list = postsOf(ch.id);
    let html = '<div class="post-wrap">';
    if (!list.length) {
      html += '<div class="empty"><div class="empty-icon">' + window.ic('file-text') + '</div><h3>还没有帖子</h3><p>发布第一篇帖子，开启社区讨论</p></div>';
      return html + "</div>";
    }
    const pinned = list.filter(function (p) { return p.isPinned; });
    const normal = list.filter(function (p) { return !p.isPinned; });
    pinned.concat(normal).forEach(function (p) {
      html += postCardHtml(g, p);
    });
    html += "</div>";
    return html;
  }

  function postCardHtml(g, p) {
    let html = '<div class="post-card' + (p.isPinned ? " pinned" : "") + '" data-action="post-open" data-id="' + p.id + '">';
    html += '<div class="post-card-top">';
    html += '<span class="post-card-avatar" style="background:' + p.author.color + '">' + avatarInner(p.author) + "</span>";
    html += '<span class="post-card-author">' + esc(p.author.name) + "</span>";
    html += '<span class="post-card-time">' + relTime(p.createdAt) + "</span>";
    if (p.isPinned) html += '<span class="post-badge pin">置顶</span>';
    if (p.isEssence) html += '<span class="post-badge essence">精华</span>';
    if (p.status === "reviewing") html += '<span class="post-badge review">' + postStatusLabel(p.status) + "</span>";
    html += "</div>";
    html += '<div class="post-card-title">' + esc(p.title) + "</div>";
    html += '<div class="post-card-text">' + esc(String(p.content).slice(0, 120)) + "</div>";
    html += '<div class="post-card-foot">';
    html += '<span>👍 ' + p.likes + "</span>";
    html += '<span>' + window.ic('message-circle') + ' ' + (p.comments ? p.comments.length : 0) + "</span>";
    html += "</div>";
    html += "</div>";
    return html;
  }

  function postDetailHtml(g, ch, p) {
    let html = '<div class="post-detail">';
    html += '<button class="post-back" data-action="post-back">‹ 返回列表</button>';
    html += '<div class="post-detail-head">';
    html += '<span class="post-card-avatar" style="background:' + p.author.color + '">' + avatarInner(p.author) + "</span>";
    html += '<div class="post-detail-meta"><b>' + esc(p.author.name) + "</b><span>" + relTime(p.createdAt) + "</span></div>";
    if (p.isPinned) html += '<span class="post-badge pin">置顶</span>';
    if (p.isEssence) html += '<span class="post-badge essence">精华</span>';
    if (p.status === "reviewing") html += '<span class="post-badge review">审核中</span>';
    html += "</div>";
    html += '<h2 class="post-detail-title">' + esc(p.title) + "</h2>";
    html += '<div class="post-detail-body">' + esc(p.content) + "</div>";
    html += '<div class="post-detail-actions">';
    html += '<button class="post-like' + (p.liked ? " on" : "") + '" data-action="post-like" data-id="' + p.id + '">👍 ' + p.likes + "</button>";
    html += '<span class="post-detail-count">' + window.ic('message-circle') + ' ' + (p.comments ? p.comments.length : 0) + " 条评论</span>";
    html += "</div>";
    html += '<div class="post-comments">';
    const comments = p.comments || [];
    if (!comments.length) html += '<div class="post-comments-empty">还没有评论，来说两句吧</div>';
    comments.forEach(function (c) {
      if (c.folded) return;
      html += '<div class="post-comment">';
      html += '<span class="post-comment-avatar" style="background:' + c.author.color + '">' + avatarInner(c.author) + "</span>";
      html += '<div class="post-comment-main"><div class="post-comment-head"><b>' + esc(c.author.name) + "</b><span>" + relTime(c.createdAt) + "</span></div>";
      html += '<div class="post-comment-text">' + esc(c.content) + "</div></div></div>";
    });
    html += "</div>";
    html += '<div class="post-comment-form">';
    html += '<input id="postCommentInput" class="adm-input" placeholder="写下你的评论…" value="' + esc(state.postComment) + '" autocomplete="off">';
    html += '<button class="btn primary" data-action="post-comment" data-id="' + p.id + '">评论</button>';
    html += "</div>";
    html += "</div>";
    return html;
  }

  function postComposeHtml(g, ch) {
    let html = '<div class="post-compose">';
    html += '<div class="post-compose-head"><b>发布新帖</b><button class="act-btn" data-action="post-compose-cancel">' + window.ic('x') + '</button></div>';
    html += '<input id="postTitleInput" class="adm-input" placeholder="标题（1-60 字）" value="' + esc(state.postTitle) + '" autocomplete="off">';
    html += '<textarea id="postContentInput" class="adm-input post-content-input" placeholder="正文（1-5000 字）">' + esc(state.postContent) + "</textarea>";
    if (state.postError) html += '<div class="auth-error">' + esc(state.postError) + "</div>";
    html += '<div class="post-compose-actions">';
    html += '<button class="btn ghost" data-action="post-compose-cancel">取消</button>';
    html += '<button class="btn primary" data-action="post-submit"' + (state.postBusy ? " disabled" : "") + ">" + (state.postBusy ? "发布中…" : "发布") + "</button>";
    html += "</div></div>";
    return html;
  }

  function loadPosts(chId, silent) {
    return api("GET", "/api/posts?channelId=" + encodeURIComponent(chId)).then(function (data) {
      state.posts[chId] = data.posts || [];
    }).then(function () {
      if (silent !== true) render();
    }).catch(function (e) {
      if (silent !== true) toast(e.message);
    });
  }

  function postById(id) {
    const keys = Object.keys(state.posts);
    for (let i = 0; i < keys.length; i++) {
      const found = state.posts[keys[i]].find(function (p) { return p.id === id; });
      if (found) return found;
    }
    return null;
  }

  function doPostSubmit() {
    const ch = nowChannel();
    if (!ch || ch.type !== "post") return;
    const tEl = document.getElementById("postTitleInput");
    const cEl = document.getElementById("postContentInput");
    const title = tEl ? tEl.value.trim() : state.postTitle.trim();
    const content = cEl ? cEl.value.trim() : state.postContent.trim();
    state.postTitle = title;
    state.postContent = content;
    if (!title) {
      state.postError = "请输入标题";
      render();
      return;
    }
    if (!content) {
      state.postError = "请输入正文";
      render();
      return;
    }
    state.postBusy = true;
    state.postError = "";
    render();
    api("POST", "/api/posts", { channelId: ch.id, title: title, content: content }).then(function (data) {
      state.postBusy = false;
      state.postCompose = false;
      state.postTitle = "";
      state.postContent = "";
      const p = data.post;
      const list = postsOf(ch.id);
      list.unshift(p);
      toast(p.status === "reviewing" ? "已提交，等待管理员审核" : "发布成功");
      render();
    }).catch(function (e) {
      state.postBusy = false;
      state.postError = e.message;
      render();
    });
  }

  function doPostLike(id) {
    api("POST", "/api/posts/" + id + "/like").then(function (data) {
      const p = postById(id);
      if (p && data.post) {
        p.likes = data.post.likes;
        p.liked = data.post.liked;
      }
      render();
    }).catch(function (e) { toast(e.message); });
  }

  function doPostComment(id) {
    const el = document.getElementById("postCommentInput");
    const content = el ? el.value.trim() : state.postComment.trim();
    if (!content) {
      toast("请输入评论内容");
      return;
    }
    api("POST", "/api/posts/" + id + "/comments", { content: content }).then(function (data) {
      const p = postById(id);
      if (p && data.post) p.comments = data.post.comments;
      state.postComment = "";
      render();
    }).catch(function (e) { toast(e.message); });
  }

  /* ---------- 浮层 ---------- */

  function toastHtml() {
    return '<div id="toast" class="toast' + (state.toastVisible ? " show" : "") + '">' + esc(state.toastText) + "</div>";
  }

  function qqShade(hex, amt) {
    const m = String(hex || "#8b5cf6").replace("#", "");
    if (m.length !== 6) return hex || "#8b5cf6";
    const num = parseInt(m, 16);
    let r = (num >> 16) + amt, g = ((num >> 8) & 0xff) + amt, b = (num & 0xff) + amt;
    r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
    return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
  }

  const CONV_BGS = [
    "",
    "linear-gradient(160deg,#eef2ff 0%,#f5f3ff 100%)",
    "linear-gradient(160deg,#fff7ed 0%,#fef3c7 100%)",
    "linear-gradient(160deg,#ecfeff 0%,#ccfbf1 100%)",
    "linear-gradient(160deg,#fdf2f8 0%,#fce7f3 100%)"
  ];
  function convSettingOf(id) {
    return (state.convSettings && state.convSettings[id]) || {};
  }
  function convBgStyle(id) {
    const bg = convSettingOf(id).bg;
    return bg ? ' style="background:' + esc(bg) + '"' : '';
  }
  function setConvSetting(id, field, value) {
    state.convSettings = state.convSettings || {};
    state.convSettings[id] = state.convSettings[id] || {};
    const prev = state.convSettings[id][field];
    state.convSettings[id][field] = value;
    render();
    api("POST", "/api/conv-settings", { convId: id, field: field, value: value }).then(function (data) {
      if (data && data.convSettings) { state.convSettings = data.convSettings; render(); }
    }).catch(function (e) {
      state.convSettings[id][field] = prev;
      render();
      toast((e && e.message) ? e.message : "设置失败");
    });
  }
  function isSpecialCare(uid) {
    return !!uid && (state.specialCare || []).indexOf(uid) >= 0;
  }
  function toggleSpecialCare(peerId) {
    if (!peerId) return;
    const on = !isSpecialCare(peerId);
    const prev = (state.specialCare || []).slice();
    if (on) {
      state.specialCare = prev.concat([peerId]);
      if (state.dmId) {
        state.convSettings = state.convSettings || {};
        state.convSettings[state.dmId] = state.convSettings[state.dmId] || {};
        state.convSettings[state.dmId].muted = false;
      }
    } else {
      state.specialCare = prev.filter(function (x) { return x !== peerId; });
    }
    render();
    api("POST", "/api/special-care", { userId: peerId, on: on }).then(function (data) {
      if (data) {
        state.specialCare = data.specialCare || state.specialCare;
        if (data.convSettings) state.convSettings = data.convSettings;
        render();
      }
    }).catch(function (e) {
      state.specialCare = prev;
      render();
      toast((e && e.message) ? e.message : "设置失败");
    });
  }
  function cycleConvBg() {
    if (!state.dmId) return;
    const cur = convSettingOf(state.dmId).bg || "";
    let idx = CONV_BGS.indexOf(cur);
    idx = (idx + 1) % CONV_BGS.length;
    setConvSetting(state.dmId, "bg", CONV_BGS[idx]);
    toast(CONV_BGS[idx] ? "已切换聊天背景" : "已恢复默认背景");
  }
  function clearConvChat(convId) {
    const c = convOf(convId);
    if (!c) return;
    if (!confirm("确定清空与「" + c.name + "」的聊天记录吗？此操作不可恢复。")) return;
    api("POST", "/api/dm/" + encodeURIComponent(c.id) + "/clear", {}).then(function () {
      toast("聊天记录已清空");
      state.convQuickMenu = null;
      return refreshConvs();
    }).then(function () { if (state.dmId === c.id) loadMessages(null, c.id); render(); }).catch(function (e) { toast(e.message); });
  }
  function clearCurrentConvChat() {
    if (!state.dmId) return;
    clearConvChat(state.dmId);
  }
  function csToggleRow(label, icon, on, field, cid) {
    return '<button class="cs-row" data-action="conv-toggle" data-field="' + field + '" data-id="' + cid + '"><span class="cs-ico">' + icon + '</span><span class="cs-label">' + label + '</span><span class="cs-switch' + (on ? ' on' : '') + '"><i></i></span></button>';
  }
  function chatSettingsHtml() {
    if (!state.chatSettingsOpen || !state.dmId) return "";
    const c = convOf(state.dmId);
    if (!c) return "";
    const s2 = convSettingOf(c.id);
    const pinned = !!s2.pinned, muted = !!s2.muted, hidden = !!s2.hidden;
    const cared = isSpecialCare(c.peerId);
    let html = '<div class="cs-mask" data-action="close-chat-settings"></div>';
    html += '<div class="cs-panel">';
    html += '<div class="cs-head"><b>聊天设置</b><button class="cs-close" data-action="close-chat-settings">' + window.ic('x') + '</button></div>';
    html += '<div class="cs-peer"><div class="cs-avatar" style="background:' + c.color + '">' + (c.avatar ? '<img class="avatar-img" src="' + esc(c.avatar) + '" alt="">' : esc(c.emoji)) + '</div><div class="cs-peer-info"><b>' + esc(c.name) + '</b><span>' + (c.type === "dm" ? "私聊会话" : "会话") + '</span></div></div>';
    html += '<div class="cs-section"><div class="cs-section-title">记录与外观</div>';
    html += '<button class="cs-row" data-action="conv-find"><span class="cs-ico">🔍</span><span class="cs-label">查找聊天记录</span><span class="cs-arrow">' + window.ic('chevron-right') + '</span></button>';
    html += '<button class="cs-row" data-action="conv-bg"><span class="cs-ico">🖼️</span><span class="cs-label">聊天背景</span><span class="cs-arrow">' + window.ic('chevron-right') + '</span></button>';
    html += '</div>';
    html += '<div class="cs-section"><div class="cs-section-title">消息提醒</div>';
    html += csToggleRow("设为置顶", "📌", pinned, "pinned", c.id);
    html += csToggleRow("消息免打扰", "🔕", muted, "muted", c.id);
    html += csToggleRow("特别关心", "⭐", cared, "specialCare", c.peerId || "");
    html += '</div>';
    html += '<div class="cs-section"><div class="cs-section-title">隐私与会话</div>';
    html += csToggleRow("隐藏会话", "🙈", hidden, "hidden", c.id);
    html += '<button class="cs-row danger" data-action="conv-clear"><span class="cs-ico">🗑️</span><span class="cs-label">清空聊天记录</span></button>';
    html += '<button class="cs-row" data-action="start-group"><span class="cs-ico">👥</span><span class="cs-label">发起群聊</span><span class="cs-arrow">' + window.ic('chevron-right') + '</span></button>';
    html += '</div>';
    html += '</div>';
    return html;
  }
  function friendSettingOf(id) {
    return (state.friendSettings && state.friendSettings[id]) || {};
  }
  function dmConvOfPeer(peerId) {
    const list = state.convs || [];
    for (let i = 0; i < list.length; i++) {
      if (list[i].type === "dm" && list[i].peerId === peerId) return list[i];
    }
    return null;
  }
  function setFriendSetting(uid, field, value) {
    state.friendSettings = state.friendSettings || {};
    state.friendSettings[uid] = state.friendSettings[uid] || {};
    const prev = state.friendSettings[uid][field];
    state.friendSettings[uid][field] = value;
    render();
    api("POST", "/api/friend-settings", { userId: uid, field: field, value: value }).then(function (data) {
      if (data && data.friendSettings) { state.friendSettings = data.friendSettings; render(); }
    }).catch(function (e) {
      state.friendSettings[uid][field] = prev; render();
      toast((e && e.message) ? e.message : "设置失败");
    });
  }
  function friendSettingsHtml() {
    if (!state.friendSettingsOpen || !state.profileId) return "";
    const id = state.profileId;
    const cached = state.profileCache[id];
    const u = (cached && cached.user) || {};
    const fs = friendSettingOf(id);
    const name = fs.remark || u.name || u.nickname || "深聚用户";
    const color = u.color || "#8b5cf6";
    const avatar = u.avatar || "";
    const isFriend = (cached && cached.friendLevel > 0) || !!(state.user && state.user.friendLevels && state.user.friendLevels[id]);
    const c = dmConvOfPeer(id);
    const muted = c ? !!convSettingOf(c.id).muted : false;
    const cared = isSpecialCare(id);
    const blacklisted = (state.blacklist || []).indexOf(id) >= 0;
    const intimate = fs.intimate || "";
    const inc = (state.intimateIncoming || []).find(function (x) { return x.from === id; });
    const outg = (state.intimateOutgoing || []).find(function (x) { return x.to === id; });
    let html = '<div class="cs-mask" data-action="close-friend-settings"></div>';
    html += '<div class="cs-panel">';
    html += '<div class="cs-head"><b>好友设置 / 权限设置</b><button class="cs-close" data-action="close-friend-settings">' + window.ic('x') + '</button></div>';
    html += '<div class="cs-peer"><div class="cs-avatar" style="background:' + color + '">' + (avatar ? '<img class="avatar-img" src="' + esc(avatar) + '" alt="">' : esc(name.slice(0, 1))) + '</div><div class="cs-peer-info"><b>' + esc(name) + '</b><span>资料与隐私</span></div></div>';
    html += '<div class="cs-section"><div class="cs-section-title">资料</div>';
    html += '<button class="cs-row" data-action="fs-remark"><span class="cs-ico">📝</span><span class="cs-label">备注</span><span class="cs-val">' + esc(fs.remark || "未设置") + '</span><span class="cs-arrow">' + window.ic('chevron-right') + '</span></button>';
    html += '<button class="cs-row" data-action="fs-group"><span class="cs-ico">👥</span><span class="cs-label">分组</span><span class="cs-val">' + esc(fs.group || "未分组") + '</span><span class="cs-arrow">' + window.ic('chevron-right') + '</span></button>';
    html += '<button class="cs-row" data-action="fs-toggle" data-field="recommend" data-id="' + id + '"><span class="cs-ico">📤</span><span class="cs-label">推荐该联系人</span><span class="cs-switch' + (fs.recommend ? ' on' : '') + '"><i></i></span></button>';
    html += '</div>';
    html += '<div class="cs-section"><div class="cs-section-title">权限设置</div>';
    html += '<div class="fs-seg"><button class="fs-seg-btn' + (!fs.chatOnly ? ' on' : '') + '" data-action="fs-perm" data-val="0">聊天、空间动态等</button><button class="fs-seg-btn' + (fs.chatOnly ? ' on' : '') + '" data-action="fs-perm" data-val="1">仅聊天</button></div>';
    html += '</div>';
    html += '<div class="cs-section"><div class="cs-section-title">亲密关系</div>';
    if (intimate) {
      html += '<div class="fs-intimate-line">当前关系：<b>' + esc(intimate) + '</b></div>';
      html += '<button class="cs-row danger" data-action="fs-intimate-cancel"><span class="cs-ico">💔</span><span class="cs-label">解除关系</span></button>';
    } else {
      html += '<button class="cs-row" data-action="fs-intimate-req"><span class="cs-ico">💕</span><span class="cs-label">建立亲密关系</span><span class="cs-arrow">' + window.ic('chevron-right') + '</span></button>';
    }
    if (inc) {
      html += '<div class="fs-pending">对方申请与你结为「' + esc(inc.type) + '」</div>';
      html += '<div class="fs-pending-actions"><button class="btn primary" data-action="fs-intimate-resp" data-accept="1">同意</button><button class="btn ghost" data-action="fs-intimate-resp" data-accept="0">拒绝</button></div>';
    }
    if (outg) html += '<div class="fs-pending">已申请结为「' + esc(outg.type) + '」，等待对方确认</div>';
    html += '</div>';
    html += '<div class="cs-section"><div class="cs-section-title">空间动态</div>';
    html += '<button class="cs-row" data-action="fs-toggle" data-field="hideTheirPosts" data-id="' + id + '"><span class="cs-ico">🚫</span><span class="cs-label">不看他(她)的动态</span><span class="cs-switch' + (fs.hideTheirPosts ? ' on' : '') + '"><i></i></span></button>';
    html += '<button class="cs-row" data-action="fs-toggle" data-field="hideMyPosts" data-id="' + id + '"><span class="cs-ico">🙈</span><span class="cs-label">不让他(她)看我的动态</span><span class="cs-switch' + (fs.hideMyPosts ? ' on' : '') + '"><i></i></span></button>';
    html += '</div>';
    html += '<div class="cs-section"><div class="cs-section-title">消息提醒（与聊天设置互通）</div>';
    html += '<button class="cs-row" data-action="fs-mute" data-id="' + id + '"><span class="cs-ico">🔕</span><span class="cs-label">消息免打扰</span><span class="cs-switch' + (muted ? ' on' : '') + '"><i></i></span></button>';
    html += '<button class="cs-row" data-action="fs-care" data-id="' + id + '"><span class="cs-ico">⭐</span><span class="cs-label">特别关心</span><span class="cs-switch' + (cared ? ' on' : '') + '"><i></i></span></button>';
    html += '</div>';
    html += '<div class="cs-section"><div class="cs-section-title">隐私与安全</div>';
    html += '<button class="cs-row danger" data-action="fs-blacklist" data-id="' + id + '"><span class="cs-ico">🚫</span><span class="cs-label">' + (blacklisted ? '移出黑名单' : '加入黑名单') + '</span></button>';
    if (isFriend) html += '<button class="cs-row danger" data-action="fs-delete" data-id="' + id + '"><span class="cs-ico">🗑️</span><span class="cs-label">删除好友</span></button>';
    html += '<button class="cs-row" data-action="fs-report" data-id="' + id + '"><span class="cs-ico">⚠️</span><span class="cs-label">举报</span><span class="cs-arrow">' + window.ic('chevron-right') + '</span></button>';
    html += '</div>';
    html += '</div>';
    return html;
  }
  function convQuickMenuHtml() {
    const cid = state.convQuickMenu;
    if (!cid) return "";
    const c = convOf(cid);
    if (!c) { state.convQuickMenu = null; return ""; }
    const cs2 = convSettingOf(c.id);
    const pinned = !!cs2.pinned, muted = !!cs2.muted;
    const cared = isSpecialCare(c.peerId);
    let html = '<div class="cq-mask" data-action="close-conv-quick"></div>';
    html += '<div class="cq-card" data-stop="1">';
    html += '<div class="cq-title">' + esc(c.name) + '</div>';
    html += '<button class="cq-item" data-action="conv-quick-toggle" data-field="pinned" data-id="' + c.id + '"><span class="cq-ico">📌</span><span class="cq-label">' + (pinned ? "取消置顶" : "置顶") + '</span><span class="cq-check' + (pinned ? ' on' : '') + '">✓</span></button>';
    html += '<button class="cq-item' + (cared ? ' hint' : '') + '" data-action="conv-quick-toggle" data-field="muted" data-id="' + c.id + '"><span class="cq-ico">🔕</span><span class="cq-label">消息免打扰' + (cared ? '（开启将自动取消特别关心）' : '') + '</span><span class="cq-check' + (muted ? ' on' : '') + '">✓</span></button>';
    html += '<button class="cq-item" data-action="conv-quick-toggle" data-field="hidden" data-id="' + c.id + '"><span class="cq-ico">🙈</span><span class="cq-label">隐藏会话</span></button>';
    html += '<div class="cq-sep"></div>';
    html += '<button class="cq-item danger" data-action="conv-quick-clear" data-id="' + c.id + '"><span class="cq-ico">🗑️</span><span class="cq-label">删除聊天记录</span></button>';
    html += '<button class="cq-item cq-cancel" data-action="close-conv-quick">取消</button>';
    html += '</div>';
    return html;
  }
    function loadProfile(id) {
    if (!id) return;
    if (state.profileCache[id]) return;
    state.profileLoading = true;
    api("GET", "/api/users/" + encodeURIComponent(id)).then(function (data) {
      if (!data || !data.user) { state.profileLoading = false; return; }
      state.profileCache[id] = { user: data.user, friendLevel: data.friendLevel || 0, hasDm: data.hasDm === true, commonGuilds: data.commonGuilds || 0, strangerUsedToday: typeof data.strangerUsedToday === "number" ? data.strangerUsedToday : 0, ts: Date.now() };
      state.profileLoading = false;
      if (state.profileId === id) render();
    }).catch(function () { state.profileLoading = false; });
  }
  function profileHtml(g) {
    if (!state.profileId) return "";
    const id = state.profileId;
    let base = g && (g.members || []).find(function (x) { return x.id === id; });
    if (!base && state.dmId) {
      const c = convOf(state.dmId);
      if (c && c.peerId === id) base = { id: c.peerId, name: c.name, color: c.color, online: true, avatar: c.avatar || "", devEnabled: c.peerDevEnabled === true };
    }
    if (!base) base = memberOf(g, id);
    const cached = state.profileCache[id];
    const u = (cached && cached.user) || {};
    const name = (state.friendSettings && state.friendSettings[id] && state.friendSettings[id].remark) || u.name || base.name || "深聚用户";
    const color = u.color || base.color || "#8b5cf6";
    const avatar = u.avatar || base.avatar || "";
    const shenjuNo = u.shenjuNo || u.username || base.shenjuNo || "";
    const gender = u.gender || base.gender || "male";
    const region = u.region || base.region || "";
    const hometown = u.hometown || base.hometown || "";
    const signatures = Array.isArray(u.signatures) ? u.signatures : (Array.isArray(base.signatures) ? base.signatures : []);
    const points = typeof u.points === "number" ? u.points : null;
    const online = u.online !== undefined ? u.online : base.online;
    const devEnabled = u.devEnabled === true || base.devEnabled === true;
    const isRoot = u.isRoot === true;
    const friendLevel = (cached && cached.friendLevel) || 0;
    const commonGuilds = (cached && cached.commonGuilds) || 0;
    const mine = state.user && id === state.user.id;
    const loading = state.profileLoading && !cached;
    const genderIcon = gender === "female" ? '<span class="qq-gender female">♀</span>' : '<span class="qq-gender male">♂</span>';
    const sig = signatures.length ? signatures[0] : "";
    const view = { id: id, name: name, color: color, avatar: avatar };
    let html = '<div class="profile-card qq-profile" data-action="close-profile"><div class="qq-panel" data-stop="1">';
    html += '<div class="qq-cover" style="background:linear-gradient(135deg,' + color + ',' + qqShade(color, -32) + ')">';
    html += '<button class="qq-close" data-action="close-profile">' + window.ic('x') + '</button>';
    html += '<div class="qq-avatar" style="background:' + color + '">' + (avatar ? '<img src="' + esc(avatar) + '" alt="">' : avatarInner(view)) + '</div>';
    html += '</div>';
    html += '<div class="qq-body">';
    html += '<div class="qq-name-row">' + esc(name) + genderIcon + '<span class="qq-online-dot' + (online ? " on" : "") + '"></span><span class="qq-online-txt">' + (online ? "在线" : "离线") + '</span></div>';
    if (devEnabled) html += '<div class="qq-badge dev">深聚开发者</div>';
    if (isRoot) html += '<div class="qq-badge root">系统管理员</div>';
    if (shenjuNo) html += '<div class="qq-shenju">深聚号：<b>' + esc(shenjuNo) + '</b><button class="qq-copy" data-action="profile-copy-no" data-no="' + esc(shenjuNo) + '" title="复制">📋</button></div>';
    if (sig) html += '<div class="qq-sig">' + esc(sig) + '</div>';
    html += '<div class="qq-grid">';
    html += '<div class="qq-cell"><span>性别</span><b>' + (gender === "female" ? "女" : "男") + '</b></div>';
    if (points !== null) html += '<div class="qq-cell"><span>积分</span><b>' + points + '</b></div>';
    html += '<div class="qq-cell"><span>地区</span><b>' + (region ? esc(region) : "未设置") + '</b></div>';
    html += '<div class="qq-cell"><span>家乡</span><b>' + (hometown ? esc(hometown) : "未设置") + '</b></div>';
    const lvTxt = friendLevel > 0 ? "Lv." + friendLevel + " " + (friendLevel === 1 ? "最亲密" : friendLevel <= 2 ? "亲密" : friendLevel <= 4 ? "好友" : "普通") : "普通关系";
    html += '<div class="qq-cell"><span>好友等级</span><b>' + lvTxt + '</b></div>';
    html += '<div class="qq-cell"><span>共同社区</span><b>' + commonGuilds + " 个" + '</b></div>';
    html += '</div>';
    if (loading) html += '<div class="qq-loading">资料加载中…</div>';
    if (!mine) {
      const isFriend = friendLevel > 0;
      const usedToday = (cached && typeof cached.strangerUsedToday === "number") ? cached.strangerUsedToday : 0;
      html += '<div class="qq-actions">';
      if (!isFriend) {
        const left = Math.max(0, 50 - usedToday);
        html += '<button class="qq-act" data-action="start-dm" data-id="' + id + '" title="陌生人每天可发 50 条私信">' + window.ic('message-circle') + '<span>私信<i class="qq-quota">剩' + left + '</i></span></button>';
      }
      html += '<button class="qq-act" data-action="profile-call" data-id="' + id + '" title="语音通话">📞<span>语音</span></button>';
      html += '<button class="qq-act" data-action="profile-video" data-id="' + id + '" title="视频通话">' + window.ic('video') + '<span>视频</span></button>';
      html += '</div>';
      if (isFriend) {
        html += '<button class="qq-primary ghost fs-entry" data-action="open-friend-settings" data-id="' + id + '">好友设置 / 权限设置</button>';
        html += '<button class="qq-primary" data-action="start-dm" data-id="' + id + '">发消息</button>';
      } else {
        html += '<button class="qq-primary" data-action="add-friend" data-id="' + id + '">加为好友</button>';
        if (usedToday > 0) html += '<div class="qq-sub-hint">今日陌生人私信已用 ' + usedToday + '/50，加好友后无限发送</div>';
      }
    } else {
      html += '<button class="qq-primary ghost" data-action="profile-go-me">前往「我的」页面</button>';
    }
    html += '</div></div></div>';
    return html;
  }

  function genderText(g) {
    return g === "female" ? "女" : "男";
  }

  function createGuildHtml() {
    if (!state.createOpen) return "";
    let html = '<div class="sheet-mask" data-action="close-create"></div>';
    html += '<div class="create-panel" data-stop="1">';
    html += '<div class="sheet-title">创建社区</div>';
    html += '<label class="auth-field"><span>社区名称</span><input id="guildName" placeholder="2-20 个字符"></label>';
    html += '<label class="auth-field"><span>一句话简介</span><input id="guildSub" placeholder="例如：一起聊摄影"></label>';
    if (state.createError) html += '<div class="auth-error">' + esc(state.createError) + "</div>";
    html += '<div class="create-actions">';
    html += '<button class="btn ghost" data-action="close-create">取消</button>';
    html += '<button class="btn primary" data-action="create-guild-submit">创建</button>';
    html += "</div></div>";
    return html;
  }

  function createChannelHtml() {
    if (!state.createChannelOpen) return "";
    const g = currentGuild();
    const voiceOn = state.createChannelType === "voice";
    let html = '<div class="sheet-mask" data-action="close-create-channel"></div>';
    html += '<div class="create-panel" data-stop="1">';
    html += '<div class="sheet-title">新建社区' + (g ? " · " + esc(g.name) : "") + "</div>";
    html += '<div class="type-row">';
    html += '<button class="type-btn' + (!voiceOn ? " active" : "") + '" data-action="channel-type" data-tab="text"># 文字</button>';
    html += '<button class="type-btn' + (voiceOn ? " active" : "") + '" data-action="channel-type" data-tab="voice">' + window.ic('volume-2') + ' 语音</button>';
    html += "</div>";
    html += '<label class="auth-field"><span>社区名称</span><input id="channelName" placeholder="1-16 个字符"></label>';
    if (state.createChannelError) html += '<div class="auth-error">' + esc(state.createChannelError) + "</div>";
    html += '<div class="create-actions">';
    html += '<button class="btn ghost" data-action="close-create-channel">取消</button>';
    html += '<button class="btn primary" data-action="create-channel-submit">创建</button>';
    html += "</div></div>";
    return html;
  }

  /* ---------- 社区管理后台 ---------- */

  function adminRoleLabel(role) {
    return role === "owner" ? "社区主" : role === "admin" ? "管理员" : "成员";
  }

  function adminBase() {
    return "/api/community-admin/" + state.adminGuildId;
  }

  function adminFail(e) {
    state.adminLoading = false;
    state.adminError = e && e.message ? e.message : "请求失败";
    render();
  }

  function openAdmin(guildId) {
    state.adminOpen = true;
    state.adminGuildId = guildId;
    state.adminTab = "overview";
    state.adminError = "";
    state.adminLoading = true;
    state.adminDashboard = null;
    state.adminGroups = [];
    state.adminConfirm = null;
    state.adminForm = null;
    state.adminComments = null;
    state.adminDiscGroupId = null;
    state.adminPostGroupId = null;
    render();
    loadAdminDashboard();
  }

  function closeAdmin() {
    state.adminOpen = false;
    state.adminConfirm = null;
    state.adminForm = null;
    state.adminComments = null;
    state.adminLoading = false;
    disposeAdminCharts();
    render();
  }

  function disposeAdminCharts() {
    if (!state.adminCharts) return;
    state.adminCharts.forEach(function (c) { try { c.dispose(); } catch (e) {} });
    state.adminCharts = null;
  }

  function loadAdminDashboard() {
    return api("GET", adminBase() + "/dashboard").then(function (data) {
      state.adminDashboard = data;
      state.adminLoading = false;
      state.adminError = "";
      render();
    }).catch(adminFail);
  }

  function loadAdminGroups() {
    return api("GET", adminBase() + "/groups").then(function (data) {
      state.adminGroups = data.groups || [];
      state.adminLoading = false;
      state.adminError = "";
      render();
    }).catch(adminFail);
  }

  function loadAdminMembers(page) {
    const m = state.adminMembers;
    if (page) m.page = page;
    state.adminLoading = true;
    render();
    const qs = "?page=" + m.page + "&size=" + m.size + "&q=" + encodeURIComponent(m.q) + "&role=" + encodeURIComponent(m.role);
    return api("GET", adminBase() + "/members" + qs).then(function (data) {
      m.list = data.members || [];
      m.total = data.total || 0;
      state.adminLoading = false;
      state.adminError = "";
      render();
    }).catch(adminFail);
  }

  function loadAdminMessages(page) {
    const m = state.adminMessages;
    if (page) m.page = page;
    if (!state.adminDiscGroupId) return;
    state.adminLoading = true;
    render();
    const qs = "?page=" + m.page + "&size=" + m.size + "&q=" + encodeURIComponent(m.q) + "&date=" + encodeURIComponent(m.date);
    return api("GET", adminBase() + "/groups/" + state.adminDiscGroupId + "/messages" + qs).then(function (data) {
      m.list = data.messages || [];
      m.total = data.total || 0;
      state.adminLoading = false;
      state.adminError = "";
      render();
    }).catch(adminFail);
  }

  function loadAdminPosts(page) {
    const p = state.adminPosts;
    if (page) p.page = page;
    if (!state.adminPostGroupId) return;
    state.adminLoading = true;
    render();
    const qs = "?page=" + p.page + "&size=" + p.size + "&q=" + encodeURIComponent(p.q) + "&status=" + encodeURIComponent(p.status);
    return api("GET", adminBase() + "/groups/" + state.adminPostGroupId + "/posts" + qs).then(function (data) {
      p.list = data.posts || [];
      p.total = data.total || 0;
      state.adminLoading = false;
      state.adminError = "";
      render();
    }).catch(adminFail);
  }

  function loadAdminLogs(page) {
    const l = state.adminLogs;
    if (page) l.page = page;
    state.adminLoading = true;
    render();
    const qs = "?page=" + l.page + "&size=" + l.size + "&q=" + encodeURIComponent(l.q);
    return api("GET", adminBase() + "/logs" + qs).then(function (data) {
      l.list = data.logs || [];
      l.total = data.total || 0;
      state.adminLoading = false;
      state.adminError = "";
      render();
    }).catch(adminFail);
  }

  function loadAdminComments(postId) {
    state.adminLoading = true;
    render();
    api("GET", adminBase() + "/posts/" + postId + "/comments?communityId=" + encodeURIComponent(state.adminGuildId)).then(function (data) {
      state.adminComments = { postId: postId, title: data.post.title, list: data.comments || [] };
      state.adminLoading = false;
      render();
    }).catch(adminFail);
  }

  function adminSwitchTab(tab) {
    if (state.adminTab === tab) return;
    if (state.adminTab === "overview") disposeAdminCharts();
    state.adminTab = tab;
    state.adminError = "";
    state.adminConfirm = null;
    state.adminForm = null;
    state.adminComments = null;
    render();
    if (tab === "overview") {
      if (!state.adminDashboard) loadAdminDashboard();
      else render();
    } else if (tab === "members") {
      loadAdminMembers(1);
    } else if (tab === "discussion") {
      loadAdminGroups().then(function () {
        const first = state.adminGroups.filter(function (g) { return g.type === "discussion"; })[0];
        if (first) {
          state.adminDiscGroupId = first.id;
          loadAdminMessages(1);
        }
      });
    } else if (tab === "post") {
      loadAdminGroups().then(function () {
        const first = state.adminGroups.filter(function (g) { return g.type === "post"; })[0];
        if (first) {
          state.adminPostGroupId = first.id;
          loadAdminPosts(1);
        }
      });
    } else if (tab === "logs") {
      loadAdminLogs(1);
    } else if (tab === "settings") {
      if (state.adminDashboard) {
        adminFillSettings();
        render();
      } else {
        loadAdminDashboard().then(function () {
          adminFillSettings();
          render();
        });
      }
    }
  }

  function adminFillSettings() {
    const d = state.adminDashboard;
    if (!d) return;
    state.adminForm = {
      kind: "settings",
      name: d.community.name,
      icon: d.community.icon,
      sub: d.community.sub || "",
      announcement: d.community.announcement || ""
    };
  }

  function adminAsk(title, desc, needName, run) {
    state.adminConfirm = { title: title, desc: desc, needName: needName || "", run: run };
    render();
  }

  function adminPager(total, page, size, action) {
    const pages = Math.max(1, Math.ceil(total / size));
    if (pages <= 1) return '<div class="adm-pager"><span>共 ' + total + ' 条</span></div>';
    let html = '<div class="adm-pager"><span>共 ' + total + ' 条 · 第 ' + page + '/' + pages + ' 页</span>';
    html += '<div class="adm-pager-btns">';
    html += '<button class="adm-btn" data-action="' + action + '" data-page="' + (page - 1) + '"' + (page <= 1 ? " disabled" : "") + '>上一页</button>';
    html += '<button class="adm-btn" data-action="' + action + '" data-page="' + (page + 1) + '"' + (page >= pages ? " disabled" : "") + '>下一页</button>';
    html += "</div></div>";
    return html;
  }


  function adminNavHtml() {
    const d = state.adminDashboard;
    const tabs = [
      { id: "overview", icon: window.ic('bar-chart'), label: "数据概览" },
      { id: "members", icon: window.ic('users'), label: "成员管理" },
      { id: "discussion", icon: window.ic('message-circle'), label: "讨论组" },
      { id: "post", icon: window.ic('file-text'), label: "发帖组" },
      { id: "logs", icon: window.ic('clipboard-list'), label: "操作日志" },
      { id: "settings", icon: window.ic('settings'), label: "社区设置" }
    ];
    let html = '<div class="adm-nav">';
    tabs.forEach(function (t) {
      html += '<button class="adm-nav-item' + (state.adminTab === t.id ? " active" : "") + '" data-action="admin-tab" data-tab="' + t.id + '">';
      html += '<span class="adm-nav-ico">' + t.icon + "</span><span>" + t.label + "</span></button>";
    });
    if (d) {
      html += '<div class="adm-nav-foot">';
      html += '<div class="adm-nav-stat"><b>' + d.stats.memberCount + "</b><span>成员</span></div>";
      html += '<div class="adm-nav-stat"><b>' + (d.stats.discussionCount + d.stats.postCount) + "</b><span>分组</span></div>";
      html += "</div>";
    }
    html += "</div>";
    return html;
  }

  function adminOverviewHtml() {
    const d = state.adminDashboard;
    if (!d) return "";
    let html = '<div class="adm-stats">';
    const cards = [
      { label: "社区成员", value: d.stats.memberCount, sub: "今日新增 " + d.stats.todayNew, color: "#1a9cf3" },
      { label: "消息总数", value: d.stats.totalMessages, sub: d.stats.discussionCount + " 个讨论组", color: "#3ba55d" },
      { label: "帖子总数", value: d.stats.totalPosts, sub: d.stats.postCount + " 个发帖组", color: "#f0b232" },
      { label: "今日新增", value: d.stats.todayNew, sub: "新加入成员", color: "#8b5cf6" }
    ];
    cards.forEach(function (c) {
      html += '<div class="adm-stat" style="border-color:' + c.color + '33">';
      html += '<span class="adm-stat-label">' + esc(c.label) + "</span>";
      html += '<b class="adm-stat-value" style="color:' + c.color + '">' + c.value + "</b>";
      html += '<span class="adm-stat-sub">' + esc(c.sub) + "</span></div>";
    });
    html += "</div>";

    html += '<div class="adm-charts">';
    html += '<div class="adm-card"><div class="adm-card-title">近 7 天消息趋势</div><div id="adminChartMsg" class="adm-chart"></div></div>';
    html += '<div class="adm-card"><div class="adm-card-title">近 7 天发帖趋势</div><div id="adminChartPost" class="adm-chart"></div></div>';
    html += "</div>";

    html += '<div class="adm-card"><div class="adm-card-title">最近操作</div>';
    if (!d.recentLogs.length) {
      html += '<div class="adm-empty">暂无操作记录</div>';
    } else {
      html += '<div class="adm-log-list">';
      d.recentLogs.forEach(function (l) {
        html += '<div class="adm-log-row"><span class="adm-log-op">' + esc(l.operator) + "</span>";
        html += '<span class="adm-log-detail">' + esc(l.detail) + "</span>";
        html += '<span class="adm-log-time">' + esc(relTime(l.createdAt)) + "</span></div>";
      });
      html += "</div>";
    }
    html += "</div>";
    return html;
  }

  function adminMembersHtml() {
    const m = state.adminMembers;
    const role = state.adminDashboard ? state.adminDashboard.role : "member";
    let html = '<div class="adm-toolbar">';
    html += '<input id="adminMemberQ" class="adm-input" placeholder="搜索昵称或深聚号" value="' + esc(m.q) + '" autocomplete="off">';
    html += '<select id="adminMemberRole" class="adm-select">';
    html += '<option value=""' + (m.role === "" ? " selected" : "") + '>全部角色</option>';
    html += '<option value="owner"' + (m.role === "owner" ? " selected" : "") + '>社区主</option>';
    html += '<option value="admin"' + (m.role === "admin" ? " selected" : "") + '>管理员</option>';
    html += '<option value="member"' + (m.role === "member" ? " selected" : "") + '>成员</option>';
    html += "</select>";
    html += '<button class="adm-btn primary" data-action="admin-members-search">搜索</button>';
    html += "</div>";

    html += '<div class="adm-card"><div class="adm-table-wrap"><table class="adm-table">';
    html += "<thead><tr><th>成员</th><th>角色</th><th>地区</th><th>加入时间</th><th>操作</th></tr></thead><tbody>";
    if (!m.list.length) {
      html += '<tr><td colspan="5"><div class="adm-empty">没有符合条件的成员</div></td></tr>';
    }
    m.list.forEach(function (x) {
      html += "<tr>";
      html += '<td><div class="adm-user"><span class="adm-avatar" style="background:' + x.color + '">' + avatarInner(x) + "</span>";
      html += "<div><b>" + esc(x.name) + "</b><span>深聚号 " + esc(x.shenjuNo || x.username) + "</span></div></div></td>";
      html += '<td><span class="adm-tag ' + x.role + '">' + adminRoleLabel(x.role) + "</span></td>";
      html += "<td>" + esc(x.region || "—") + "</td>";
      html += "<td>" + esc(relTime(x.joinedAt)) + "</td>";
      html += '<td class="adm-ops">';
      if (role === "owner" && x.role !== "owner") {
        html += x.role === "admin"
          ? '<button class="adm-btn" data-action="admin-set-role" data-id="' + x.userId + '" data-role="member">取消管理员</button>'
          : '<button class="adm-btn" data-action="admin-set-role" data-id="' + x.userId + '" data-role="admin">设为管理员</button>';
      }
      if (x.role !== "owner") {
        html += '<button class="adm-btn danger" data-action="admin-kick" data-id="' + x.userId + '" data-name="' + esc(x.name) + '">踢出</button>';
      }
      html += "</td></tr>";
    });
    html += "</tbody></table></div>";
    html += adminPager(m.total, m.page, m.size, "admin-members-page");
    html += "</div>";
    return html;
  }

  function adminDiscHtml() {
    const groups = state.adminGroups.filter(function (g) { return g.type === "discussion"; });
    let html = '<div class="adm-split">';
    html += '<div class="adm-list">';
    html += '<div class="adm-list-title">讨论组（' + groups.length + "）</div>";
    if (!groups.length) html += '<div class="adm-empty">暂无讨论组</div>';
    groups.forEach(function (g) {
      html += '<button class="adm-list-item' + (g.id === state.adminDiscGroupId ? " active" : "") + '" data-action="admin-pick-disc" data-id="' + g.id + '">';
      html += '<span class="adm-list-ico">#</span>';
      html += '<span class="adm-list-main"><b>' + esc(g.name) + "</b><span>" + g.messageCount + " 条消息</span></span>";
      if (g.isMuted) html += '<span class="adm-tag muted">禁言中</span>';
      html += "</button>";
    });
    html += "</div>";

    html += '<div class="adm-detail">';
    const cur = groups.find(function (g) { return g.id === state.adminDiscGroupId; });
    if (!cur) {
      html += '<div class="adm-empty big">选择左侧讨论组开始管理</div>';
    } else {
      html += '<div class="adm-detail-head">';
      html += '<div><b>#' + esc(cur.name) + "</b><span>" + cur.messageCount + " 条消息 · " + esc(cur.categoryName) + "</span></div>";
      html += '<div class="adm-detail-ops">';
      html += '<button class="adm-btn' + (cur.isMuted ? " warn" : "") + '" data-action="admin-mute-all" data-id="' + cur.id + '" data-on="' + (cur.isMuted ? "0" : "1") + '">' + (cur.isMuted ? "解除全员禁言" : "全员禁言") + "</button>";
      html += '<button class="adm-btn" data-action="admin-edit-group" data-id="' + cur.id + '">群设置</button>';
      html += '<button class="adm-btn danger" data-action="admin-delete-group" data-id="' + cur.id + '" data-name="' + esc(cur.name) + '">删除分组</button>';
      html += "</div></div>";
      if (cur.announcement) html += '<div class="adm-announce">' + window.ic('megaphone') + ' ' + esc(cur.announcement) + "</div>";

      html += '<div class="adm-toolbar">';
      html += '<input id="adminMsgQ" class="adm-input" placeholder="搜索消息内容或作者" value="' + esc(state.adminMessages.q) + '" autocomplete="off">';
      html += '<input id="adminMsgDate" class="adm-input" type="date" value="' + esc(state.adminMessages.date) + '">';
      html += '<button class="adm-btn primary" data-action="admin-msg-search">筛选</button>';
      html += "</div>";

      html += '<div class="adm-msg-list">';
      if (!state.adminMessages.list.length) html += '<div class="adm-empty">没有符合条件的消息</div>';
      state.adminMessages.list.forEach(function (mm) {
        html += '<div class="adm-msg">';
        html += '<span class="adm-avatar sm" style="background:' + mm.author.color + '">' + avatarInner(mm.author) + "</span>";
        html += '<div class="adm-msg-main"><div class="adm-msg-head"><b>' + esc(mm.author.name) + "</b><span>" + esc(relTime(mm.ts)) + "</span>";
        if (mm.banned) html += '<span class="adm-tag muted">已禁言</span>';
        html += "</div>";
        html += '<p>' + esc(mm.text) + "</p></div>";
        html += '<div class="adm-msg-ops">';
        html += mm.banned
          ? '<button class="adm-btn" data-action="admin-ban" data-ch="' + cur.id + '" data-id="' + mm.author.id + '" data-on="0">解除禁言</button>'
          : '<button class="adm-btn" data-action="admin-ban" data-ch="' + cur.id + '" data-id="' + mm.author.id + '" data-on="1">禁言</button>';
        html += '<button class="adm-btn danger" data-action="admin-del-msg" data-ch="' + cur.id + '" data-id="' + mm.id + '">删除</button>';
        html += "</div></div>";
      });
      html += "</div>";
      html += adminPager(state.adminMessages.total, state.adminMessages.page, state.adminMessages.size, "admin-msg-page");
    }
    html += "</div></div>";
    return html;
  }

  function adminPostHtml() {
    const groups = state.adminGroups.filter(function (g) { return g.type === "post"; });
    let html = '<div class="adm-split">';
    html += '<div class="adm-list">';
    html += '<div class="adm-list-title">发帖组（' + groups.length + "）</div>";
    if (!groups.length) html += '<div class="adm-empty">暂无发帖组</div>';
    groups.forEach(function (g) {
      html += '<button class="adm-list-item' + (g.id === state.adminPostGroupId ? " active" : "") + '" data-action="admin-pick-post" data-id="' + g.id + '">';
      html += '<span class="adm-list-ico">' + window.ic('file-text') + '</span>';
      html += '<span class="adm-list-main"><b>' + esc(g.name) + "</b><span>" + g.postCount + " 篇帖子</span></span>";
      html += "</button>";
    });
    html += "</div>";

    html += '<div class="adm-detail">';
    const cur = groups.find(function (g) { return g.id === state.adminPostGroupId; });
    if (!cur) {
      html += '<div class="adm-empty big">选择左侧发帖组开始管理</div>';
    } else {
      html += '<div class="adm-detail-head">';
      html += '<div><b>' + esc(cur.name) + "</b><span>" + cur.postCount + " 篇帖子 · 发帖权限：" + (cur.postPermission === "admin" ? "仅管理员" : cur.postPermission === "review" ? "需审核" : "全部成员") + "</span></div>";
      html += '<div class="adm-detail-ops">';
      html += '<button class="adm-btn" data-action="admin-edit-group" data-id="' + cur.id + '">分组设置</button>';
      html += '<button class="adm-btn danger" data-action="admin-delete-group" data-id="' + cur.id + '" data-name="' + esc(cur.name) + '">删除分组</button>';
      html += "</div></div>";

      html += '<div class="adm-toolbar">';
      html += '<input id="adminPostQ" class="adm-input" placeholder="搜索标题或正文" value="' + esc(state.adminPosts.q) + '" autocomplete="off">';
      html += '<select id="adminPostStatus" class="adm-select">';
      html += '<option value=""' + (state.adminPosts.status === "" ? " selected" : "") + '>全部状态</option>';
      html += '<option value="published"' + (state.adminPosts.status === "published" ? " selected" : "") + '>已发布</option>';
      html += '<option value="reviewing"' + (state.adminPosts.status === "reviewing" ? " selected" : "") + '>审核中</option>';
      html += '<option value="deleted"' + (state.adminPosts.status === "deleted" ? " selected" : "") + '>已删除</option>';
      html += "</select>";
      html += '<button class="adm-btn primary" data-action="admin-post-search">筛选</button>';
      html += "</div>";

      html += '<div class="adm-card"><div class="adm-table-wrap"><table class="adm-table">';
      html += "<thead><tr><th>帖子</th><th>作者</th><th>数据</th><th>状态</th><th>操作</th></tr></thead><tbody>";
      if (!state.adminPosts.list.length) html += '<tr><td colspan="5"><div class="adm-empty">没有符合条件的帖子</div></td></tr>';
      state.adminPosts.list.forEach(function (p) {
        html += "<tr>";
        html += '<td><div class="adm-post"><b>' + esc(p.title);
        if (p.isPinned) html += '<span class="adm-tag pin">置顶</span>';
        if (p.isEssence) html += '<span class="adm-tag essence">精华</span>';
        html += "</b><span>" + esc(String(p.content).slice(0, 42)) + "</span></div></td>";
        html += "<td>" + esc(p.author.name) + "</td>";
        html += "<td>" + p.likes + " 赞 · " + p.comments.length + " 评论</td>";
        html += '<td><span class="adm-tag ' + p.status + '">' + (p.status === "published" ? "已发布" : p.status === "reviewing" ? "审核中" : "已删除") + "</span></td>";
        html += '<td class="adm-ops">';
        html += '<button class="adm-btn" data-action="admin-pin" data-id="' + p.id + '" data-on="' + (p.isPinned ? "0" : "1") + '">' + (p.isPinned ? "取消置顶" : "置顶") + "</button>";
        html += '<button class="adm-btn" data-action="admin-essence" data-id="' + p.id + '" data-on="' + (p.isEssence ? "0" : "1") + '">' + (p.isEssence ? "取消加精" : "加精") + "</button>";
        html += '<button class="adm-btn" data-action="admin-comments" data-id="' + p.id + '">评论</button>';
        if (p.status === "reviewing") html += '<button class="adm-btn primary" data-action="admin-post-status" data-id="' + p.id + '" data-status="published">通过</button>';
        if (p.status !== "deleted") html += '<button class="adm-btn danger" data-action="admin-post-status" data-id="' + p.id + '" data-status="deleted" data-name="' + esc(p.title) + '">删除</button>';
        html += "</td></tr>";
      });
      html += "</tbody></table></div>";
      html += adminPager(state.adminPosts.total, state.adminPosts.page, state.adminPosts.size, "admin-post-page");
      html += "</div>";
    }
    html += "</div></div>";
    return html;
  }

  function adminLogsHtml() {
    const l = state.adminLogs;
    let html = '<div class="adm-toolbar">';
    html += '<input id="adminLogQ" class="adm-input" placeholder="搜索操作内容" value="' + esc(l.q) + '" autocomplete="off">';
    html += '<button class="adm-btn primary" data-action="admin-log-search">搜索</button>';
    html += "</div>";
    html += '<div class="adm-card"><div class="adm-table-wrap"><table class="adm-table">';
    html += "<thead><tr><th>操作人</th><th>操作内容</th><th>时间</th></tr></thead><tbody>";
    if (!l.list.length) html += '<tr><td colspan="3"><div class="adm-empty">暂无操作记录</div></td></tr>';
    l.list.forEach(function (x) {
      html += "<tr>";
      html += '<td><div class="adm-user"><span class="adm-avatar sm" style="background:' + x.operator.color + '">' + avatarInner(x.operator) + "</span><b>" + esc(x.operator.name) + "</b></div></td>";
      html += "<td>" + esc(x.detail) + "</td>";
      html += '<td><span class="adm-log-time">' + esc(relTime(x.createdAt)) + "</span></td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    html += adminPager(l.total, l.page, l.size, "admin-log-page");
    html += "</div>";
    return html;
  }

  function adminSettingsHtml() {
    const d = state.adminDashboard;
    const f = state.adminForm;
    if (!d || !f || f.kind !== "settings") return '<div class="adm-empty big">加载中…</div>';
    let html = '<div class="adm-card adm-form-card">';
    html += '<div class="adm-card-title">社区资料</div>';
    html += '<label class="auth-field"><span>社区名称</span><input id="admSetName" value="' + esc(f.name) + '" placeholder="2-20 个字符"></label>';
    html += '<label class="auth-field"><span>社区图标（1-2 个字符）</span><input id="admSetIcon" value="' + esc(f.icon) + '" maxlength="2"></label>';
    html += '<label class="auth-field"><span>社区简介</span><input id="admSetSub" value="' + esc(f.sub) + '" placeholder="最多 40 个字符"></label>';
    html += '<label class="auth-field"><span>社区公告</span><textarea id="admSetAnnouncement" rows="3" placeholder="最多 200 个字符">' + esc(f.announcement) + "</textarea></label>";
    html += '<div class="adm-form-actions"><button class="btn primary" data-action="admin-save-settings">保存修改</button></div>';
    html += "</div>";

    html += '<div class="adm-card adm-form-card">';
    html += '<div class="adm-card-title">邀请码</div>';
    html += '<div class="adm-invite"><b>' + esc(d.community.inviteCode || "暂无邀请码") + "</b>";
    if (d.role === "owner") html += '<button class="adm-btn" data-action="admin-regen-invite">重新生成</button>';
    html += "</div>";
    html += '<div class="adm-hint">成员可通过邀请码加入社区，重新生成后旧邀请码立即失效。</div>';
    html += "</div>";

    if (d.role === "owner") {
      html += '<div class="adm-card adm-form-card danger-zone">';
      html += '<div class="adm-card-title">危险操作</div>';
      html += '<div class="adm-hint">解散社区将移除全部成员、分组与内容，且无法恢复。</div>';
      html += '<div class="adm-form-actions"><button class="btn danger" data-action="admin-disband" data-name="' + esc(d.community.name) + '">解散社区</button></div>';
      html += "</div>";
    }
    return html;
  }

  function adminMainHtml() {
    if (state.adminError) {
      return '<div class="adm-card"><div class="adm-error">' + esc(state.adminError) + '</div><div class="adm-form-actions"><button class="adm-btn" data-action="admin-reload">重新加载</button></div></div>';
    }
    if (state.adminLoading) return '<div class="adm-loading"><div class="boot-dot"></div><p>加载中…</p></div>';
    if (state.adminTab === "overview") return adminOverviewHtml();
    if (state.adminTab === "members") return adminMembersHtml();
    if (state.adminTab === "discussion") return adminDiscHtml();
    if (state.adminTab === "post") return adminPostHtml();
    if (state.adminTab === "logs") return adminLogsHtml();
    if (state.adminTab === "settings") return adminSettingsHtml();
    return "";
  }

  function adminConfirmHtml() {
    const c = state.adminConfirm;
    if (!c) return "";
    let html = '<div class="adm-mask" data-action="admin-confirm-cancel"></div>';
    html += '<div class="adm-modal" data-stop="1">';
    html += '<div class="adm-modal-title">' + esc(c.title) + "</div>";
    if (c.desc) html += '<div class="adm-modal-desc">' + esc(c.desc) + "</div>";
    if (c.needName) html += '<label class="auth-field"><span>输入「' + esc(c.needName) + '」确认</span><input id="admConfirmName" autocomplete="off"></label>';
    html += '<div class="adm-modal-actions">';
    html += '<button class="btn ghost" data-action="admin-confirm-cancel">取消</button>';
    html += '<button class="btn danger" data-action="admin-confirm-ok">确认</button>';
    html += "</div></div>";
    return html;
  }

  function adminFormHtml() {
    const f = state.adminForm;
    if (!f || f.kind !== "group") return "";
    const isPost = f.type === "post";
    let html = '<div class="adm-mask" data-action="admin-form-cancel"></div>';
    html += '<div class="adm-modal wide" data-stop="1">';
    html += '<div class="adm-modal-title">分组设置 · ' + esc(f.name) + "</div>";
    html += '<label class="auth-field"><span>分组名称</span><input id="admGrpName" value="' + esc(f.name) + '"></label>';
    html += '<label class="auth-field"><span>分组话题</span><input id="admGrpTopic" value="' + esc(f.topic) + '" placeholder="最多 60 个字符"></label>';
    html += '<label class="auth-field"><span>群公告</span><textarea id="admGrpAnnouncement" rows="3" placeholder="最多 300 个字符">' + esc(f.announcement) + "</textarea></label>";
    html += '<label class="auth-field"><span>人数上限（0 表示不限）</span><input id="admGrpLimit" type="number" min="0" max="5000" value="' + f.memberLimit + '"></label>';
    html += '<label class="adm-check"><input type="checkbox" id="admGrpInvite"' + (f.allowInvite ? " checked" : "") + "><span>允许成员邀请他人加入</span></label>";
    if (isPost) {
      html += '<label class="auth-field"><span>发帖权限</span><select id="admGrpPostPerm" class="adm-select">';
      html += '<option value="all"' + (f.postPermission === "all" ? " selected" : "") + ">全部成员</option>";
      html += '<option value="admin"' + (f.postPermission === "admin" ? " selected" : "") + ">仅管理员</option>";
      html += '<option value="review"' + (f.postPermission === "review" ? " selected" : "") + ">需审核后发布</option>";
      html += "</select></label>";
      html += '<label class="auth-field"><span>敏感词（每行一个，最多 200 个）</span><textarea id="admGrpWords" rows="4" placeholder="每行一个敏感词">' + esc(f.sensitiveWords) + "</textarea></label>";
    }
    if (state.adminError) html += '<div class="auth-error">' + esc(state.adminError) + "</div>";
    html += '<div class="adm-modal-actions">';
    html += '<button class="btn ghost" data-action="admin-form-cancel">取消</button>';
    html += '<button class="btn primary" data-action="admin-form-save">保存</button>';
    html += "</div></div>";
    return html;
  }

  function adminCommentsHtml() {
    const c = state.adminComments;
    if (!c) return "";
    let html = '<div class="adm-mask" data-action="admin-comments-close"></div>';
    html += '<div class="adm-modal wide" data-stop="1">';
    html += '<div class="adm-modal-title">评论管理 · ' + esc(c.title) + "</div>";
    html += '<div class="adm-comments">';
    if (!c.list.length) html += '<div class="adm-empty">该帖子暂无评论</div>';
    c.list.forEach(function (x) {
      html += '<div class="adm-comment' + (x.folded ? " folded" : "") + '">';
      html += '<span class="adm-avatar sm" style="background:' + x.author.color + '">' + avatarInner(x.author) + "</span>";
      html += '<div class="adm-comment-main"><div class="adm-msg-head"><b>' + esc(x.author.name) + "</b><span>" + esc(relTime(x.createdAt)) + "</span>";
      if (x.folded) html += '<span class="adm-tag muted">已折叠</span>';
      html += "</div><p>" + esc(x.content) + "</p></div>";
      html += '<div class="adm-msg-ops">';
      html += '<button class="adm-btn" data-action="admin-fold-comment" data-id="' + x.id + '" data-on="' + (x.folded ? "0" : "1") + '">' + (x.folded ? "展开" : "折叠") + "</button>";
      html += '<button class="adm-btn danger" data-action="admin-del-comment" data-id="' + x.id + '">删除</button>';
      html += "</div></div>";
    });
    html += "</div>";
    html += '<div class="adm-modal-actions"><button class="btn ghost" data-action="admin-comments-close">关闭</button></div>';
    html += "</div>";
    return html;
  }

  function adminHtml() {
    const d = state.adminDashboard;
    let html = '<div class="admin-page">';
    html += '<div class="adm-top">';
    html += '<button class="adm-back" data-action="close-admin">‹ 返回</button>';
    html += '<div class="adm-title"><b>社区管理后台</b><span>' + esc(d ? d.community.name : "加载中…") + "</span></div>";
    if (d) html += '<span class="adm-tag role ' + d.role + '">' + adminRoleLabel(d.role) + "</span>";
    html += "</div>";
    html += '<div class="adm-body">';
    html += adminNavHtml();
    html += '<div class="adm-main">' + adminMainHtml() + "</div>";
    html += "</div>";
    html += adminConfirmHtml();
    html += adminFormHtml();
    html += adminCommentsHtml();
    html += toastHtml();
    html += "</div>";
    return html;
  }

  function mountAdminCharts() {
    const d = state.adminDashboard;
    if (!d) return;
    const ec = window.echarts;
    if (!ec) return;
    disposeAdminCharts();
    state.adminCharts = [];
    function make(id, trend, color) {
      const el = document.getElementById(id);
      if (!el) return;
      const chart = ec.init(el);
      chart.setOption({
        backgroundColor: "transparent",
        grid: { left: 38, right: 16, top: 24, bottom: 28 },
        tooltip: { trigger: "axis" },
        xAxis: {
          type: "category",
          data: trend.map(function (x) { return x.label; }),
          axisLine: { lineStyle: { color: "#3a3f4a" } },
          axisLabel: { color: "#a6adba", fontSize: 11 }
        },
        yAxis: {
          type: "value",
          minInterval: 1,
          splitLine: { lineStyle: { color: "#2c3038" } },
          axisLabel: { color: "#a6adba", fontSize: 11 }
        },
        series: [{
          type: "line",
          smooth: true,
          symbolSize: 6,
          data: trend.map(function (x) { return x.value; }),
          itemStyle: { color: color },
          lineStyle: { color: color, width: 2 },
          areaStyle: { color: color, opacity: 0.14 }
        }]
      });
      state.adminCharts.push(chart);
    }
    make("adminChartMsg", d.trendMembers || [], "#1a9cf3");
    make("adminChartPost", d.trendPosts || [], "#f0b232");
  }

  /* ---------- 系统管理后台（全局最高管理员） ---------- */

  function openSys() {
    state.sysOpen = true;
    state.sysTab = "overview";
    state.sysError = "";
    state.sysLoading = true;
    state.sysDashboard = null;
    state.sysUsers = { list: [], total: 0, page: 1, size: 20, q: "", filter: "all" };
    state.sysGuilds = { list: [], total: 0, page: 1, size: 20, q: "" };
    state.sysLogs = { list: [], total: 0, page: 1, size: 20, q: "", type: "" };
    state.sysMessages = { list: [], total: 0, page: 1, size: 20, q: "", date: "" };
    state.sysPosts = { list: [], total: 0, page: 1, size: 10, q: "", status: "" };
    state.sysSettings = null;
    state.sysUserDetail = null;
    state.sysGuildDetail = null;
    state.sysModal = null;
    render();
    loadSysDashboard();
  }

  function closeSys() {
    state.sysOpen = false;
    state.sysLoading = false;
    state.sysError = "";
    disposeSysCharts();
    render();
  }

  function openWallet() {
    state.walletOpen = true;
    state.wallet = { balance: 0, paySet: false, transactions: [], loading: true, error: "", payMethods: [], defaultPayMethod: "points", payMethodsLoading: true };
    state.walletModal = null;
    render();
    loadWallet();
  }
  function closeWallet() {
    state.walletOpen = false;
    state.walletModal = null;
    render();
  }
  function loadWallet() {
    state.wallet.loading = true;
    api("GET", "/api/wallet").then(function (d) {
      state.wallet.balance = d.balance || 0;
      state.wallet.paySet = d.paySet === true;
      state.wallet.transactions = d.transactions || [];
      state.wallet.loading = false;
      state.wallet.error = "";
      if (state.user) state.user.points = d.balance || 0;
      render();
      state.wallet.payMethodsLoading = true; render();
      api("GET", "/api/pay/methods").then(function (pm) {
        state.wallet.payMethods = (pm && pm.methods) || [];
        state.wallet.defaultPayMethod = (pm && pm.defaultMethod) || "points";
        state.wallet.payMethodsLoading = false;
        render();
      }).catch(function () { state.wallet.payMethods = []; state.wallet.payMethodsLoading = false; render(); });
    }).catch(function (e) {
      state.wallet.loading = false;
      state.wallet.error = e.message || "加载失败";
      render();
    });
  }
  function walletTxHtml(t) {
    const sign = t.amount >= 0 ? "+" : "";
    const cls = t.amount >= 0 ? "in" : "out";
    const labels = { transfer_out: "转出", transfer_in: "转入", recharge: "系统充值", deduct: "系统扣减" };
    const label = labels[t.type] || t.type || "交易";
    const who = t.counterpartyName ? " · " + esc(t.counterpartyName) : "";
    return '<div class="w-tx"><div class="w-tx-l"><b>' + esc(label) + '</b><span>' + esc(t.note || "") + who + '</span><em>' + fullTime(t.createdAt) + '</em></div><div class="w-tx-r ' + cls + '">' + sign + Number(t.amount).toFixed(2) + "</div></div>";
  }
  function walletModalHtml() {
    const m = state.walletModal;
    if (!m) return "";
    let body = "";
    if (m.type === "setPay") {
      body = '<div class="w-field"><label>登录密码（确认身份）</label><input id="wLoginPwd" type="password" placeholder="请输入登录密码"></div>' +
        '<div class="w-field"><label>' + (state.wallet.paySet ? "新" : "") + '支付密码（6 位数字）</label><input id="wPayPwd" type="password" inputmode="numeric" maxlength="6" placeholder="6 位数字"></div>' +
        '<div class="w-actions"><button class="btn ghost" data-action="wallet-modal-close">取消</button><button class="btn primary" data-action="wallet-set-pay">' + (state.wallet.paySet ? "确认修改" : "确认设置") + "</button></div>";
    } else if (m.type === "transfer") {
      body = '<div class="w-balance-mini">可用余额 <b>' + state.wallet.balance + "</b> 积分</div>" +
        '<div class="w-field"><label>收款方（深聚号或用户ID）</label><input id="wTo" placeholder="输入对方深聚号"></div>' +
        '<div class="w-field"><label>转账积分</label><input id="wAmount" type="number" min="1" placeholder="整数，至少 1"></div>' +
        '<div class="w-field"><label>备注（可选）</label><input id="wNote" maxlength="80" placeholder="最多 80 字"></div>' +
        '<div class="w-field"><label>支付密码</label><input id="wPayPwd2" type="password" inputmode="numeric" maxlength="6" placeholder="6 位数字"></div>' +
        '<div class="w-actions"><button class="btn ghost" data-action="wallet-modal-close">取消</button><button class="btn primary" data-action="wallet-transfer">确认转账</button></div>';
    } else if (m.type === "recharge") {
      body = '<div class="w-field"><label>目标用户（深聚号或用户ID）</label><input id="wReTo" placeholder="输入对方深聚号"></div>' +
        '<div class="w-field"><label>积分数量（正数充值，负数扣减）</label><input id="wReAmount" type="number" placeholder="如 1000 或 -50"></div>' +
        '<div class="w-field"><label>原因（可选）</label><input id="wReReason" maxlength="80" placeholder="最多 80 字"></div>' +
        '<div class="w-actions"><button class="btn ghost" data-action="wallet-modal-close">取消</button><button class="btn primary" data-action="wallet-recharge">确认</button></div>';
    }
    return '<div class="w-mask" data-action="wallet-modal-close"><div class="w-modal" data-stop="1"><div class="w-modal-head"><b>' + esc(m.title) + '</b><button class="w-close" data-action="wallet-modal-close">' + window.ic('x') + '</button></div>' + body + "</div></div>";
  }
  function walletHtml() {
    const w = state.wallet;
    let html = '<div class="wallet-page">';
    html += '<div class="w-top"><button class="w-back" data-action="wallet-close">‹</button><b>深聚积分</b><span></span></div>';
    html += '<div class="w-card"><div class="w-card-label">积分余额</div><div class="w-card-balance">' + (w.loading ? "…" : Number(w.balance || 0).toFixed(2)) + '</div>';
    html += '<div class="w-card-sub">' + (w.paySet ? "支付密码已设置" : "尚未设置支付密码") + "</div></div>";
    html += '<div class="w-actions-row">';
    html += '<button class="w-btn" data-action="wallet-open-modal" data-id="setPay">' + (w.paySet ? "修改支付密码" : "设置支付密码") + "</button>";
    html += '<button class="w-btn" data-action="wallet-open-modal" data-id="transfer">转 账</button>';
    if (state.user && state.user.isRoot === true) html += '<button class="w-btn" data-action="wallet-open-modal" data-id="recharge">管理充值</button>';
    html += "</div>";
    if (w.error) html += '<div class="w-error">' + esc(w.error) + "</div>";
    html += '<div class="w-section-title">支付方式</div>';
    html += '<div class="w-paymethods">';
    (w.payMethods || []).forEach(function (m) {
      html += '<div class="w-paymethod' + (m.enabled ? "" : " disabled") + (m.isDefault ? " active" : "") + '"' + (m.enabled ? ' data-action="wallet-set-paymethod" data-id="' + esc(m.id) + '"' : '') + '>';
      html += '<div class="w-paymethod-name">' + esc(m.name) + (m.isDefault ? '<span class="w-paymethod-tag">默认</span>' : "") + '</div>';
      html += '<div class="w-paymethod-status">' + (m.enabled ? (m.isDefault ? "已启用" : "点击设为默认") : "即将开放") + '</div>';
      html += '</div>';
    });
    if (!w.payMethods || !w.payMethods.length) html += '<div class="w-empty">' + (w.payMethodsLoading ? "加载中…" : "暂无支付方式") + '</div>';
    html += '</div>';
    html += '<div class="w-section-title">积分明细</div>';
    html += '<div class="w-tx-list">';
    if (w.loading) html += '<div class="w-empty">加载中…</div>';
    else if (!w.transactions.length) html += '<div class="w-empty">暂无积分流水</div>';
    else w.transactions.forEach(function (t) { html += walletTxHtml(t); });
    html += "</div>";
    html += walletModalHtml();
    html += "</div>";
    return html;
  }
  function sysSwitchTab(tab) {
    if (state.sysTab === tab) return;
    if (state.sysTab === "overview") disposeSysCharts();
    state.sysTab = tab;
    state.sysError = "";
    render();
    if (tab === "overview") loadSysDashboard();
    else if (tab === "users") loadSysUsers(1);
    else if (tab === "guilds") loadSysGuilds(1);
    else if (tab === "messages") loadSysMessages(1);
    else if (tab === "posts") loadSysPosts(1);
    else if (tab === "logs") loadSysLogs(1);
    else if (tab === "behavior") loadSysBehavior(1);
    else if (tab === "recording") loadSysRecording(1);
    else if (tab === "settings") loadSysSettings();
    else if (tab === "dev") loadSysDev();
  }

  function loadSysDashboard() {
    return api("GET", "/api/sys-admin/overview").then(function (data) {
      state.sysDashboard = data;
      state.sysLoading = false;
      state.sysError = "";
      render();
      mountSysCharts();
    }).catch(function (e) { state.sysLoading = false; state.sysError = e && e.message ? e.message : "请求失败"; render(); });
  }

  function loadSysUsers(page) {
    const m = state.sysUsers;
    if (page) m.page = page;
    state.sysLoading = true;
    render();
    const qs = "?page=" + m.page + "&size=" + m.size + "&q=" + encodeURIComponent(m.q) + "&filter=" + encodeURIComponent(m.filter);
    return api("GET", "/api/sys-admin/users" + qs).then(function (data) {
      m.list = data.users || [];
      m.total = data.total || 0;
      state.sysLoading = false;
      state.sysError = "";
      render();
    }).catch(function (e) { state.sysLoading = false; state.sysError = e && e.message ? e.message : "请求失败"; render(); });
  }

  function loadSysGuilds(page) {
    const m = state.sysGuilds;
    if (page) m.page = page;
    state.sysLoading = true;
    render();
    const qs = "?page=" + m.page + "&size=" + m.size + "&q=" + encodeURIComponent(m.q);
    return api("GET", "/api/sys-admin/guilds" + qs).then(function (data) {
      m.list = data.guilds || [];
      m.total = data.total || 0;
      state.sysLoading = false;
      state.sysError = "";
      render();
    }).catch(function (e) { state.sysLoading = false; state.sysError = e && e.message ? e.message : "请求失败"; render(); });
  }

  function loadSysMessages(page) {
    const m = state.sysMessages;
    if (page) m.page = page;
    state.sysLoading = true; render();
    const qs = "?page=" + m.page + "&size=" + m.size + "&q=" + encodeURIComponent(m.q) + "&date=" + encodeURIComponent(m.date);
    return api("GET", "/api/sys-admin/messages" + qs).then(function (data) {
      m.list = data.messages || []; m.total = data.total || 0; state.sysLoading = false; state.sysError = ""; render();
    }).catch(function (e) { state.sysLoading = false; state.sysError = e && e.message ? e.message : "请求失败"; render(); });
  }

  function loadSysPosts(page) {
    const m = state.sysPosts;
    if (page) m.page = page;
    state.sysLoading = true; render();
    const qs = "?page=" + m.page + "&size=" + m.size + "&q=" + encodeURIComponent(m.q) + "&status=" + encodeURIComponent(m.status);
    return api("GET", "/api/sys-admin/posts" + qs).then(function (data) {
      m.list = data.posts || []; m.total = data.total || 0; state.sysLoading = false; state.sysError = ""; render();
    }).catch(function (e) { state.sysLoading = false; state.sysError = e && e.message ? e.message : "请求失败"; render(); });
  }

  function loadSysSettings() {
    state.sysLoading = true; render();
    return api("GET", "/api/sys-admin/settings").then(function (data) {
      state.sysSettings = data.config || null; state.sysLoading = false; state.sysError = ""; render();
    }).catch(function (e) { state.sysLoading = false; state.sysError = e && e.message ? e.message : "请求失败"; render(); });
  }

  function loadSysUserDetail(uid) {
    state.sysLoading = true; render();
    return api("GET", "/api/sys-admin/users/" + encodeURIComponent(uid)).then(function (data) {
      state.sysUserDetail = data; state.sysModal = { type: "user" }; state.sysLoading = false; state.sysError = ""; render();
    }).catch(function (e) { state.sysLoading = false; state.sysError = e && e.message ? e.message : "请求失败"; render(); });
  }

  function loadSysGuildDetail(gid) {
    state.sysLoading = true; render();
    return api("GET", "/api/sys-admin/guilds/" + encodeURIComponent(gid)).then(function (data) {
      state.sysGuildDetail = data; state.sysModal = { type: "guild" }; state.sysLoading = false; state.sysError = ""; render();
    }).catch(function (e) { state.sysLoading = false; state.sysError = e && e.message ? e.message : "请求失败"; render(); });
  }

  function closeSysModal() {
    state.sysModal = null; state.sysUserDetail = null; state.sysGuildDetail = null; render();
  }

  function loadSysLogs(page) {
    const l = state.sysLogs;
    if (page) l.page = page;
    state.sysLoading = true;
    render();
    const qs = "?page=" + l.page + "&size=" + l.size + "&q=" + encodeURIComponent(l.q) + "&type=" + encodeURIComponent(l.type);
    return api("GET", "/api/sys-admin/logs" + qs).then(function (data) {
      l.list = data.logs || [];
      l.total = data.total || 0;
      state.sysLoading = false;
      state.sysError = "";
      render();
    }).catch(function (e) { state.sysLoading = false; state.sysError = e && e.message ? e.message : "请求失败"; render(); });
  }

  function fmtBytes(n) {
    if (!n) return "0 B";
    const u = ["B", "KB", "MB", "GB", "TB"];
    let i = 0;
    while (n >= 1024 && i < u.length - 1) { n = n / 1024; i++; }
    return (i === 0 ? Math.round(n) : n.toFixed(1)) + " " + u[i];
  }
  function fmtUptime(ms) {
    const s = Math.floor(ms / 1000);
    const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return (d ? d + "天" : "") + (h || d ? h + "时" : "") + (m || h || d ? m + "分" : "") + sec + "秒";
  }
  function fullTime(ts) {
    if (!ts) return "-";
    const d = new Date(ts);
    function p(n) { return n < 10 ? "0" + n : "" + n; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }
  function sysNavHtml() {
    const tabs = [
      { id: "overview", icon: window.ic('bar-chart'), label: "数据概览" },
      { id: "users", icon: window.ic('users'), label: "用户管理" },
      { id: "guilds", icon: window.ic('building'), label: "社区管理" },
      { id: "messages", icon: window.ic('message-circle'), label: "消息审核" },
      { id: "posts", icon: window.ic('file-text'), label: "帖子审核" },
      { id: "logs", icon: window.ic('clipboard-list'), label: "系统日志" },
      { id: "behavior", icon: window.ic('eye'), label: "行为记录" },
      { id: "recording", icon: window.ic('video'), label: "用户录像" },
      { id: "settings", icon: window.ic('settings'), label: "全局设置" },
      { id: "dev", icon: "🛠", label: "开发者审核" }
    ];
    let html = '<div class="adm-nav">';
    tabs.forEach(function (t) {
      html += '<button class="adm-nav-item' + (state.sysTab === t.id ? " active" : "") + '" data-action="sys-tab" data-tab="' + t.id + '">';
      html += '<span class="adm-nav-ico">' + t.icon + "</span><span>" + t.label + "</span></button>";
    });
    if (state.sysDashboard) {
      html += '<div class="adm-nav-foot">';
      html += '<div class="adm-nav-stat"><b>' + state.sysDashboard.users + "</b><span>用户</span></div>";
      html += '<div class="adm-nav-stat"><b>' + state.sysDashboard.guilds + "</b><span>社区</span></div>";
      html += '<div class="adm-nav-stat"><b>' + state.sysDashboard.online + "</b><span>在线</span></div>";
      html += "</div>";
    }
    html += "</div>";
    return html;
  }

  function sysOverviewHtml() {
    const d = state.sysDashboard;
    if (!d) return "";
    let html = '<div class="adm-stats">';
    const cards = [
      { label: "注册用户", value: d.users, sub: "今日 +" + d.newUsersToday, color: "#1a9cf3" },
      { label: "社区总数", value: d.guilds, sub: "今日 +" + d.newGuildsToday, color: "#3ba55d" },
      { label: "消息总数", value: d.messages, sub: "今日 +" + (d.newMessagesToday || 0), color: "#f0b232" },
      { label: "帖子总数", value: d.posts, sub: "今日 +" + (d.newPostsToday || 0), color: "#e879f9" },
      { label: "在线用户", value: d.online, sub: "今日活跃 " + (d.activeToday || 0), color: "#8b5cf6" },
      { label: "封禁账号", value: d.bannedCount, sub: "管理员 " + d.rootCount, color: "#f04949" }
    ];
    cards.forEach(function (c) {
      html += '<div class="adm-stat" style="border-color:' + c.color + '33">';
      html += '<span class="adm-stat-label">' + esc(c.label) + "</span>";
      html += '<b class="adm-stat-value" style="color:' + c.color + '">' + c.value + "</b>";
      html += '<span class="adm-stat-sub">' + esc(c.sub) + "</span></div>";
    });
    html += "</div>";

    html += '<div class="adm-charts">';
    html += '<div class="adm-card"><div class="adm-card-title">近 7 天新增用户</div><div id="sysChartUsers" class="adm-chart"></div></div>';
    html += '<div class="adm-card"><div class="adm-card-title">近 7 天新增社区</div><div id="sysChartGuilds" class="adm-chart"></div></div>';
    html += '<div class="adm-card"><div class="adm-card-title">近 7 天消息量</div><div id="sysChartMessages" class="adm-chart"></div></div>';
    html += '<div class="adm-card"><div class="adm-card-title">近 7 天发帖量</div><div id="sysChartPosts" class="adm-chart"></div></div>';
    html += "</div>";

    html += '<div class="adm-charts">';
    html += '<div class="adm-card"><div class="adm-card-title">最近注册用户</div>';
    if (!d.recentUsers || !d.recentUsers.length) {
      html += '<div class="adm-empty">暂无</div>';
    } else {
      html += '<div class="adm-table-wrap"><table class="adm-table"><tbody>';
      d.recentUsers.forEach(function (x) {
        html += '<tr><td><div class="adm-user"><span class="adm-avatar sm" style="background:' + x.color + '">' + avatarInner({ avatar: x.avatar, name: x.nickname }) + '</span><span>' + esc(x.nickname) + '</span></div></td>';
        html += '<td>' + (x.isRoot ? '<span class="adm-tag owner">管理员</span>' : '<span class="adm-tag">普通</span>') + '</td>';
        html += '<td>' + esc(relTime(x.createdAt)) + '</td></tr>';
      });
      html += '</tbody></table></div>';
    }
    html += '</div>';

    html += '<div class="adm-card"><div class="adm-card-title">活跃社区</div>';
    if (!d.activeGuilds || !d.activeGuilds.length) {
      html += '<div class="adm-empty">暂无</div>';
    } else {
      html += '<div class="adm-table-wrap"><table class="adm-table"><tbody>';
      d.activeGuilds.forEach(function (g) {
        html += '<tr><td><div class="adm-user"><span class="adm-avatar sm" style="background:' + (g.color || "#8b5cf6") + '">' + esc(g.icon || "社") + '</span><span>' + esc(g.name) + '</span></div></td>';
        html += '<td>' + g.memberCount + ' 成员</td><td>今日 ' + g.recentMessages + ' 条</td></tr>';
      });
      html += '</tbody></table></div>';
    }
    html += '</div></div>';

    if (d.server) {
      const sv = d.server;
      html += '<div class="adm-card"><div class="adm-card-title">服务器状态</div>';
      html += '<div class="adm-sys-grid">';
      html += '<div class="adm-sys-item"><span>版本</span><b>' + esc(sv.version || "-") + '</b></div>';
      html += '<div class="adm-sys-item"><span>Node</span><b>' + esc(sv.nodeVersion || "-") + '</b></div>';
      html += '<div class="adm-sys-item"><span>运行时长</span><b>' + esc(fmtUptime(sv.uptime || 0)) + '</b></div>';
      html += '<div class="adm-sys-item"><span>启动时间</span><b>' + esc(fullTime(sv.startedAt)) + '</b></div>';
      html += '<div class="adm-sys-item"><span>数据库体积</span><b>' + esc(fmtBytes(sv.dbSize || 0)) + '</b></div>';
      html += '<div class="adm-sys-item"><span>数据库路径</span><b>' + esc(sv.dbPath || "-") + '</b></div>';
      html += '</div></div>';
    }

    html += '<div class="adm-card"><div class="adm-card-title">系统最高管理员</div>';
    html += '<div class="adm-hint">当前共 <b>' + d.rootCount + '</b> 位系统最高管理员。首个注册用户会自动成为系统最高管理员，可管理全部用户、社区、内容与系统设置。</div>';
    html += "</div>";
    return html;
  }

  function sysUsersHtml() {
    const m = state.sysUsers;
    const filters = [
      { id: "all", label: "全部" },
      { id: "online", label: "在线" },
      { id: "banned", label: "已封禁" },
      { id: "root", label: "管理员" }
    ];
    let html = '<div class="adm-toolbar">';
    html += '<input id="sysUserQ" class="adm-input" placeholder="搜索昵称或深聚号" value="' + esc(m.q) + '" autocomplete="off">';
    html += '<button class="adm-btn primary" data-action="sys-users-search">搜索</button>';
    html += "</div>";
    html += '<div class="adm-chips">';
    filters.forEach(function (f) {
      html += '<button class="adm-chip' + (m.filter === f.id ? " active" : "") + '" data-action="sys-users-filter" data-filter="' + f.id + '">' + f.label + '</button>';
    });
    html += "</div>";

    html += '<div class="adm-card"><div class="adm-table-wrap"><table class="adm-table">';
    html += "<thead><tr><th>用户</th><th>身份</th><th>状态</th><th>社区</th><th>注册时间</th><th>操作</th></tr></thead><tbody>";
    if (!m.list.length) {
      html += '<tr><td colspan="6"><div class="adm-empty">没有符合条件的用户</div></td></tr>';
    }
    m.list.forEach(function (x) {
      html += "<tr>";
      html += '<td><div class="adm-user"><span class="adm-avatar" style="background:' + x.color + '">' + avatarInner({ avatar: x.avatar, name: x.nickname }) + "</span>";
      html += "<div><b>" + esc(x.nickname) + "</b><span>深聚号 " + esc(x.username) + "</span></div></div></td>";
      html += '<td>' + (x.isRoot ? '<span class="adm-tag owner">系统管理员</span>' : '<span class="adm-tag">普通用户</span>') + "</td>";
      html += '<td>' + (x.isBanned ? '<span class="adm-tag muted">已封禁</span>' : (x.online ? '<span class="adm-tag">在线</span>' : '<span class="adm-tag muted">离线</span>')) + "</td>";
      html += "<td>" + x.guildCount + "</td>";
      html += "<td>" + esc(relTime(x.createdAt)) + "</td>";
      html += '<td class="adm-ops">';
      html += '<button class="adm-btn" data-action="sys-user-detail" data-id="' + x.id + '">详情</button>';
      if (!x.isRoot) {
        html += '<button class="adm-btn" data-action="sys-set-root" data-id="' + x.id + '" data-on="1">设为管理员</button>';
      } else if (x.isRoot && state.sysDashboard && state.sysDashboard.rootCount > 1) {
        html += '<button class="adm-btn" data-action="sys-set-root" data-id="' + x.id + '" data-on="0">取消管理员</button>';
      }
      if (!x.isRoot) {
        html += x.isBanned
          ? '<button class="adm-btn" data-action="sys-ban" data-id="' + x.id + '" data-on="0">解封</button>'
          : '<button class="adm-btn danger" data-action="sys-ban" data-id="' + x.id + '" data-on="1">封禁</button>';
      }
      html += "</td></tr>";
    });
    html += "</tbody></table></div>";
    html += adminPager(m.total, m.page, m.size, "sys-users-page");
    html += "</div>";
    return html;
  }

  function sysGuildsHtml() {
    const m = state.sysGuilds;
    let html = '<div class="adm-toolbar">';
    html += '<input id="sysGuildQ" class="adm-input" placeholder="搜索社区名称或简介" value="' + esc(m.q) + '" autocomplete="off">';
    html += '<button class="adm-btn primary" data-action="sys-guilds-search">搜索</button>';
    html += "</div>";
    html += '<div class="adm-card"><div class="adm-table-wrap"><table class="adm-table">';
    html += "<thead><tr><th>社区</th><th>社区主</th><th>成员</th><th>消息</th><th>帖子</th><th>创建时间</th><th>操作</th></tr></thead><tbody>";
    if (!m.list.length) {
      html += '<tr><td colspan="7"><div class="adm-empty">暂无社区</div></td></tr>';
    }
    m.list.forEach(function (g) {
      html += "<tr>";
      html += '<td><div class="adm-user"><span class="adm-avatar" style="background:' + (g.color || "#8b5cf6") + '">' + esc(g.icon || "社") + "</span>";
      html += "<div><b>" + esc(g.name) + "</b><span>" + esc(g.sub || "") + "</span></div></div></td>";
      html += "<td>" + esc(g.ownerName) + "</td>";
      html += "<td>" + g.memberCount + "</td>";
      html += "<td>" + g.messageCount + "</td>";
      html += "<td>" + g.postCount + "</td>";
      html += "<td>" + esc(relTime(g.createdAt)) + "</td>";
      html += '<td class="adm-ops">';
      html += '<button class="adm-btn" data-action="sys-guild-detail" data-id="' + g.id + '">查看</button>';
      html += '<button class="adm-btn danger" data-action="sys-disband" data-id="' + g.id + '" data-name="' + esc(g.name) + '">解散</button>';
      html += "</td></tr>";
    });
    html += "</tbody></table></div>";
    html += adminPager(m.total, m.page, m.size, "sys-guilds-page");
    html += "</div>";
    return html;
  }

  function sysMessagesHtml() {
    const m = state.sysMessages;
    let html = '<div class="adm-toolbar">';
    html += '<input id="sysMsgQ" class="adm-input" placeholder="搜索消息内容或作者" value="' + esc(m.q) + '" autocomplete="off">';
    html += '<input id="sysMsgDate" class="adm-input" type="date" value="' + esc(m.date) + '" style="max-width:180px">';
    html += '<button class="adm-btn primary" data-action="sys-messages-search">搜索</button>';
    html += "</div>";
    html += '<div class="adm-card"><div class="adm-table-wrap"><table class="adm-table">';
    html += "<thead><tr><th>消息内容</th><th>作者</th><th>社区 / 频道</th><th>时间</th><th>操作</th></tr></thead><tbody>";
    if (!m.list.length) {
      html += '<tr><td colspan="5"><div class="adm-empty">没有符合条件的消息</div></td></tr>';
    }
    m.list.forEach(function (x) {
      html += "<tr>";
      html += '<td><div class="adm-msg-text">' + esc(String(x.text).slice(0, 80)) + '</div></td>';
      html += '<td><div class="adm-user"><span class="adm-avatar sm" style="background:' + (x.author.color || "#7f8fa6") + '">' + avatarInner(x.author) + '</span><span>' + esc(x.author.name) + '</span></div></td>';
      html += '<td>' + esc(x.guildName) + ' / ' + esc(x.channelName) + '</td>';
      html += "<td>" + esc(fullTime(x.ts)) + "</td>";
      html += '<td class="adm-ops"><button class="adm-btn danger" data-action="sys-msg-del" data-id="' + x.id + '">删除</button></td>';
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    html += adminPager(m.total, m.page, m.size, "sys-messages-page");
    html += "</div>";
    return html;
  }

  function sysPostsHtml() {
    const m = state.sysPosts;
    const statuses = [
      { id: "", label: "全部" },
      { id: "published", label: "已发布" },
      { id: "reviewing", label: "审核中" },
      { id: "deleted", label: "已删除" }
    ];
    let html = '<div class="adm-toolbar">';
    html += '<input id="sysPostQ" class="adm-input" placeholder="搜索帖子标题或内容" value="' + esc(m.q) + '" autocomplete="off">';
    html += '<button class="adm-btn primary" data-action="sys-posts-search">搜索</button>';
    html += "</div>";
    html += '<div class="adm-chips">';
    statuses.forEach(function (f) {
      html += '<button class="adm-chip' + (m.status === f.id ? " active" : "") + '" data-action="sys-posts-filter" data-filter="' + f.id + '">' + f.label + '</button>';
    });
    html += "</div>";
    html += '<div class="adm-card"><div class="adm-table-wrap"><table class="adm-table">';
    html += "<thead><tr><th>帖子</th><th>作者</th><th>社区</th><th>状态</th><th>操作</th></tr></thead><tbody>";
    if (!m.list.length) {
      html += '<tr><td colspan="5"><div class="adm-empty">没有符合条件的帖子</div></td></tr>';
    }
    m.list.forEach(function (p) {
      let tag = '<span class="adm-tag">已发布</span>';
      if (p.status === "reviewing") tag = '<span class="adm-tag muted">审核中</span>';
      else if (p.status === "deleted") tag = '<span class="adm-tag muted">已删除</span>';
      if (p.isEssence) tag += '<span class="adm-tag owner">精华</span>';
      if (p.isPinned) tag += '<span class="adm-tag">置顶</span>';
      html += "<tr>";
      html += '<td><div class="adm-post-title"><b>' + esc(p.title) + '</b><span>' + esc(String(p.content || "").slice(0, 50)) + '</span></div></td>';
      html += '<td>' + (p.author ? esc(p.author.name) : "-") + '</td>';
      html += '<td>' + esc(p.guildName || "-") + '</td>';
      html += "<td>" + tag + "</td>";
      html += '<td class="adm-ops">';
      html += '<button class="adm-btn" data-action="sys-post-pin" data-id="' + p.id + '">' + (p.isPinned ? "取消置顶" : "置顶") + '</button>';
      html += '<button class="adm-btn" data-action="sys-post-essence" data-id="' + p.id + '">' + (p.isEssence ? "取消加精" : "加精") + '</button>';
      if (p.status !== "deleted") html += '<button class="adm-btn danger" data-action="sys-post-status" data-id="' + p.id + '" data-status="deleted">删除</button>';
      else html += '<button class="adm-btn primary" data-action="sys-post-status" data-id="' + p.id + '" data-status="published">恢复</button>';
      html += "</td></tr>";
    });
    html += "</tbody></table></div>";
    html += adminPager(m.total, m.page, m.size, "sys-posts-page");
    html += "</div>";
    return html;
  }

  function sysLogsHtml() {
    const l = state.sysLogs;
    let html = '<div class="adm-toolbar">';
    html += '<input id="sysLogQ" class="adm-input" placeholder="搜索日志详情" value="' + esc(l.q) + '" autocomplete="off">';
    html += '<button class="adm-btn primary" data-action="sys-logs-search">搜索</button>';
    html += "</div>";
    html += '<div class="adm-card"><div class="adm-table-wrap"><table class="adm-table">';
    html += "<thead><tr><th>操作人</th><th>操作类型</th><th>操作详情</th><th>时间</th></tr></thead><tbody>";
    if (!l.list.length) {
      html += '<tr><td colspan="4"><div class="adm-empty">暂无系统操作日志</div></td></tr>';
    }
    l.list.forEach(function (x) {
      html += "<tr>";
      html += '<td><div class="adm-user"><span class="adm-avatar sm" style="background:' + (x.operator.color || "#7f8fa6") + '">' + avatarInner(x.operator) + "</span><span>" + esc(x.operator.name) + "</span></div></td>";
      html += '<td><span class="adm-tag muted">' + esc(x.actionType) + "</span></td>";
      html += "<td>" + esc(x.detail) + "</td>";
      html += "<td>" + esc(fullTime(x.createdAt)) + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    html += adminPager(l.total, l.page, l.size, "sys-logs-page");
    html += "</div>";
    return html;
  }

  function sysSettingsHtml() {
    const c = state.sysSettings || {};
    let html = '<div class="adm-card">';
    html += '<div class="adm-card-title">全局设置</div>';
    html += '<div class="adm-form">';
    html += '<label class="adm-field"><span>站点名称</span><input id="cfgSiteName" class="adm-input" maxlength="30" value="' + esc(c.siteName || "") + '"></label>';
    html += '<label class="adm-field"><span>全站公告</span><textarea id="cfgAnnouncement" class="adm-input" rows="3" maxlength="500" placeholder="留空则不展示公告">' + esc(c.announcement || "") + '</textarea></label>';
    html += '<label class="adm-field adm-check"><input type="checkbox" id="cfgRegOpen" ' + (c.registrationOpen !== false ? "checked" : "") + '><span>开放新用户注册</span></label>';
    html += '<label class="adm-field adm-check"><input type="checkbox" id="cfgCreateGuild" ' + (c.allowCreateGuild !== false ? "checked" : "") + '><span>允许用户创建社区（关闭后仅系统管理员可创建）</span></label>';
    html += '<div class="adm-form-actions"><button class="adm-btn primary" data-action="sys-settings-save">保存设置</button></div>';
    html += '</div></div>';
    return html;
  }
  function loadSysDev() {
    state.sysLoading = true; render();
    if (!state.sysDev) state.sysDev = { capFilter: "all", devQ: "", caps: null, devs: null, overview: null };
    const m = state.sysDev;
    const p1 = api("GET", "/api/sys-admin/dev/overview").then(function (d) { m.overview = d; }).catch(function () {});
    const p2 = api("GET", "/api/sys-admin/dev/capabilities?status=" + encodeURIComponent(m.capFilter)).then(function (d) { m.caps = d; }).catch(function () {});
    const p3 = api("GET", "/api/sys-admin/dev/developers?q=" + encodeURIComponent(m.devQ)).then(function (d) { m.devs = d; }).catch(function () {});
    Promise.all([p1, p2, p3]).then(function () { state.sysLoading = false; state.sysError = ""; render(); }).catch(function (e) { state.sysLoading = false; state.sysError = e && e.message ? e.message : "加载失败"; render(); });
  }

  function sysDevHtml() {
    const m = state.sysDev || {};
    const ov = m.overview || {};
    const caps = (m.caps && m.caps.list) || [];
    const devs = (m.devs && m.devs.list) || [];
    const capFilter = m.capFilter || "all";
    let html = '<div class="adm-stats">';
    const cards = [
      { label: "开发者", value: ov.developers || 0, color: "#1a9cf3" },
      { label: "应用数", value: ov.apps || 0, color: "#3ba55d" },
      { label: "能力待审", value: ov.capabilityPending || 0, color: "#f0b232" },
      { label: "能力申请总数", value: ov.capabilityTotal || 0, color: "#e879f9" }
    ];
    cards.forEach(function (k) { html += '<div class="adm-stat" style="border-color:' + k.color + '33"><span class="adm-stat-label">' + esc(k.label) + '</span><b class="adm-stat-value" style="color:' + k.color + '">' + k.value + '</b></div>'; });
    html += '</div>';
    html += '<div class="adm-card"><div class="adm-card-title">能力申请审核</div>';
    html += '<div class="adm-tabs">';
    [{id:"all",t:"全部"},{id:"pending",t:"待审核"},{id:"approved",t:"已通过"},{id:"rejected",t:"已驳回"}].forEach(function (t) {
      html += '<button class="adm-tab' + (capFilter === t.id ? " active" : "") + '" data-action="sys-dev-cap-filter" data-status="' + t.id + '">' + t.t + '</button>';
    });
    html += '</div>';
    if (!caps.length) html += '<div class="adm-empty">暂无能力申请</div>';
    else {
      html += '<div class="adm-table-wrap"><table class="adm-table"><thead><tr><th>应用</th><th>开发者</th><th>能力</th><th>说明</th><th>状态</th><th>申请时间</th><th>操作</th></tr></thead><tbody>';
      caps.forEach(function (cap) {
        const stTag = ({pending:"审核中",approved:"已通过",rejected:"已驳回"}[cap.status] || cap.status);
        const stCls = cap.status === "approved" ? "ok" : (cap.status === "rejected" ? "bad" : "");
        html += '<tr><td><b>' + esc(cap.appName) + '</b><br><span class="adm-muted">' + esc(cap.appId) + '</span></td>';
        html += '<td>' + esc(cap.ownerName) + '<br><span class="adm-muted">' + esc(cap.ownerNo) + '</span></td>';
        html += '<td>' + (cap.kind === "account" ? "账号信息" : "支付能力") + '</td>';
        html += '<td>' + (cap.reason ? esc(cap.reason) : '<span class="adm-muted">—</span>') + '</td>';
        html += '<td><span class="adm-tag ' + stCls + '">' + stTag + '</span></td>';
        html += '<td>' + esc(fullTime(cap.createdAt)) + '</td><td>';
        if (cap.status === "pending") {
          html += '<button class="adm-btn primary sm" data-action="sys-dev-cap-approve" data-id="' + cap.id + '">通过</button> <button class="adm-btn sm" data-action="sys-dev-cap-reject" data-id="' + cap.id + '">驳回</button>';
        } else {
          html += '<span class="adm-muted">' + esc(cap.reviewerName || "") + (cap.reviewNote ? "：" + esc(cap.reviewNote) : "") + '</span>';
        }
        html += '</td></tr>';
      });
      html += '</tbody></table></div>';
    }
    html += '</div>';
    html += '<div class="adm-card"><div class="adm-card-title">开发者列表（' + (m.devs ? m.devs.total : 0) + '）</div>';
    html += '<div class="adm-form"><label class="adm-field"><span>搜索</span><input id="sysDevQ" class="adm-input" placeholder="昵称 / 深聚号" value="' + esc(m.devQ || "") + '"></label><button class="adm-btn primary" data-action="sys-dev-search">搜索</button></div>';
    if (!devs.length) html += '<div class="adm-empty">暂无开发者</div>';
    else {
      html += '<div class="adm-table-wrap"><table class="adm-table"><thead><tr><th>开发者</th><th>主体</th><th>实名</th><th>注册时间</th><th>应用数</th></tr></thead><tbody>';
      devs.forEach(function (u) {
        const subj = ({personal:"个人",individual:"个体工商户",enterprise:"企业",government:"政府",ngo:"社会组织"}[u.subjectType] || u.subjectType);
        html += '<tr><td><div class="adm-user"><span class="adm-avatar sm" style="background:' + (u.color || "#7f8fa6") + '">' + (u.avatar ? '<img src="' + esc(u.avatar) + '">' : esc((u.nickname || "?").slice(0,1))) + '</span><span><b>' + esc(u.nickname) + '</b><br><span class="adm-muted">' + esc(u.username) + '</span></span></div></td>';
        html += '<td>' + esc(subj) + '</td>';
        html += '<td>' + (u.realNameVerified ? esc(u.realName) : '<span class="adm-muted">未实名</span>') + '</td>';
        html += '<td>' + esc(fullTime(u.createdAt)) + '</td>';
        html += '<td>' + (u.appCount || 0) + '</td></tr>';
      });
      html += '</tbody></table></div>';
    }
    html += '</div>';
    return html;
  }
  function sysUserDetailHtml() {
    const d = state.sysUserDetail;
    if (!d) return "";
    const u = d.user, st = d.stats || {};
    let html = '<div class="sys-modal" data-action="sys-modal-close"><div class="sys-modal-box" onclick="event.stopPropagation()">';
    html += '<div class="sys-modal-head"><b>' + esc(u.nickname) + ' 的详情</b><button class="sys-modal-close" data-action="sys-modal-close">×</button></div>';
    html += '<div class="sys-modal-body">';
    html += '<div class="adm-sys-grid">';
    html += '<div class="adm-sys-item"><span>深聚号</span><b>' + esc(u.username) + '</b></div>';
    html += '<div class="adm-sys-item"><span>身份</span><b>' + (u.isRoot ? "系统管理员" : "普通用户") + '</b></div>';
    html += '<div class="adm-sys-item"><span>状态</span><b>' + (u.isBanned ? "已封禁" : (u.online ? "在线" : "离线")) + '</b></div>';
    html += '<div class="adm-sys-item"><span>注册时间</span><b>' + esc(fullTime(u.createdAt)) + '</b></div>';
    html += '<div class="adm-sys-item"><span>消息数</span><b>' + (st.messageCount || 0) + '</b></div>';
    html += '<div class="adm-sys-item"><span>帖子数</span><b>' + (st.postCount || 0) + '</b></div>';
    html += '<div class="adm-sys-item"><span>最后活跃</span><b>' + esc(fullTime(st.lastActive)) + '</b></div>';
    html += '<div class="adm-sys-item"><span>地区</span><b>' + esc(u.region || "-") + '</b></div>';
    html += '</div>';
    html += '<div class="adm-card-title">所在社区（' + (d.guilds || []).length + '）</div>';
    if (!d.guilds || !d.guilds.length) html += '<div class="adm-empty">该用户尚未加入任何社区</div>';
    else {
      html += '<div class="adm-table-wrap"><table class="adm-table"><tbody>';
      d.guilds.forEach(function (g) {
        html += '<tr><td><div class="adm-user"><span class="adm-avatar sm" style="background:' + (g.color || "#8b5cf6") + '">' + esc(g.icon || "社") + '</span><span>' + esc(g.name) + '</span></div></td>';
        html += '<td>' + (g.role === "owner" ? '<span class="adm-tag owner">社区主</span>' : (g.role === "admin" ? '<span class="adm-tag">管理</span>' : '<span class="adm-tag muted">成员</span>')) + '</td>';
        html += '<td>' + g.memberCount + ' 成员</td></tr>';
      });
      html += '</tbody></table></div>';
    }
    html += '</div></div></div>';
    return html;
  }

  function sysGuildDetailHtml() {
    const d = state.sysGuildDetail;
    if (!d) return "";
    const g = d.guild;
    let html = '<div class="sys-modal" data-action="sys-modal-close"><div class="sys-modal-box" onclick="event.stopPropagation()">';
    html += '<div class="sys-modal-head"><b>' + esc(g.name) + ' 的详情</b><button class="sys-modal-close" data-action="sys-modal-close">×</button></div>';
    html += '<div class="sys-modal-body">';
    html += '<div class="adm-sys-grid">';
    html += '<div class="adm-sys-item"><span>社区主</span><b>' + esc(g.ownerName) + '</b></div>';
    html += '<div class="adm-sys-item"><span>成员数</span><b>' + g.memberCount + '</b></div>';
    html += '<div class="adm-sys-item"><span>消息数</span><b>' + g.messageCount + '</b></div>';
    html += '<div class="adm-sys-item"><span>帖子数</span><b>' + g.postCount + '</b></div>';
    html += '<div class="adm-sys-item"><span>分组数</span><b>' + g.groupCount + '</b></div>';
    html += '<div class="adm-sys-item"><span>创建时间</span><b>' + esc(fullTime(g.createdAt)) + '</b></div>';
    html += '</div>';
    html += '<div class="adm-card-title">最近消息</div>';
    if (!d.recentMessages || !d.recentMessages.length) html += '<div class="adm-empty">暂无消息</div>';
    else {
      html += '<div class="adm-table-wrap"><table class="adm-table"><tbody>';
      d.recentMessages.forEach(function (r) {
        html += '<tr><td><div class="adm-user"><span class="adm-avatar sm" style="background:' + (r.author.color || "#7f8fa6") + '">' + avatarInner(r.author) + '</span><span>' + esc(r.author.name) + '</span></div></td>';
        html += '<td><div class="adm-msg-text">' + esc(String(r.text).slice(0, 60)) + '</div></td>';
        html += '<td>' + esc(r.channelName) + '</td><td>' + esc(fullTime(r.ts)) + '</td></tr>';
      });
      html += '</tbody></table></div>';
    }
    html += '<div class="adm-card-title">成员（前 ' + (d.members || []).length + '）</div>';
    if (!d.members || !d.members.length) html += '<div class="adm-empty">暂无成员</div>';
    else {
      html += '<div class="adm-chips">';
      d.members.forEach(function (mb) {
        html += '<span class="adm-chip' + (mb.online ? " active" : "") + '" style="cursor:default">' + esc(mb.name) + (mb.role === "owner" ? " 👑" : "") + '</span>';
      });
      html += '</div>';
    }
    html += '</div></div></div>';
    return html;
  }

  function sysModalHtml() {
    if (!state.sysModal) return "";
    if (state.sysModal.type === "user") return sysUserDetailHtml();
    if (state.sysModal.type === "guild") return sysGuildDetailHtml();
    if (state.sysModal.type === "rec-play") return sysRecPlayHtml();
    return "";
  }

  function sysMainHtml() {
    if (state.sysError) {
      return '<div class="adm-card"><div class="adm-error">' + esc(state.sysError) + '</div><div class="adm-form-actions"><button class="adm-btn" data-action="sys-reload">重新加载</button></div></div>';
    }
    if (state.sysLoading) return '<div class="adm-loading"><div class="boot-dot"></div><p>加载中…</p></div>';
    if (state.sysTab === "overview") return sysOverviewHtml();
    if (state.sysTab === "users") return sysUsersHtml();
    if (state.sysTab === "guilds") return sysGuildsHtml();
    if (state.sysTab === "messages") return sysMessagesHtml();
    if (state.sysTab === "posts") return sysPostsHtml();
    if (state.sysTab === "logs") return sysLogsHtml();
    if (state.sysTab === "behavior") return sysBehaviorHtml();
    if (state.sysTab === "recording") return sysRecordingHtml();
    if (state.sysTab === "settings") return sysSettingsHtml();
    if (state.sysTab === "dev") return sysDevHtml();
    return "";
  }

  function sysHtml() {
    let html = '<div class="admin-page">';
    html += '<div class="adm-top">';
    html += '<button class="adm-back" data-action="close-sys">‹ 返回</button>';
    html += '<div class="adm-title"><b>系统管理后台</b><span>深聚 · 全局最高管理员</span></div>';
    html += '<span class="adm-tag role owner">系统管理员</span>';
    html += "</div>";
    html += '<div class="adm-body">';
    html += sysNavHtml();
    html += '<div class="adm-main">' + sysMainHtml() + "</div>";
    html += "</div>";
    html += sysModalHtml();
    html += adminConfirmHtml();
    html += toastHtml();
    html += "</div>";
    return html;
  }

  function disposeSysCharts() {
    if (!state.sysCharts) return;
    state.sysCharts.forEach(function (c) { try { c.dispose(); } catch (e) {} });
    state.sysCharts = null;
  }

  function mountSysCharts() {
    const d = state.sysDashboard;
    if (!d) return;
    const ec = window.echarts;
    if (!ec) return;
    disposeSysCharts();
    state.sysCharts = [];
    function make(id, data, color) {
      const el = document.getElementById(id);
      if (!el) return;
      const chart = ec.init(el);
      chart.setOption({
        backgroundColor: "transparent",
        grid: { left: 38, right: 16, top: 24, bottom: 28 },
        tooltip: { trigger: "axis" },
        xAxis: {
          type: "category",
          data: data.map(function (x) { return x.label; }),
          axisLine: { lineStyle: { color: "#3a3f4a" } },
          axisLabel: { color: "#a6adba", fontSize: 11 }
        },
        yAxis: {
          type: "value",
          minInterval: 1,
          splitLine: { lineStyle: { color: "#2c3038" } },
          axisLabel: { color: "#a6adba", fontSize: 11 }
        },
        series: [{
          type: "line",
          smooth: true,
          symbolSize: 6,
          data: data.map(function (x) { return x.value; }),
          itemStyle: { color: color },
          lineStyle: { color: color, width: 2 },
          areaStyle: { color: color, opacity: 0.14 }
        }]
      });
      state.sysCharts.push(chart);
    }
    make("sysChartUsers", d.trend.map(function (x) { return { label: x.label, value: x.users }; }), "#1a9cf3");
    make("sysChartGuilds", d.trend.map(function (x) { return { label: x.label, value: x.guilds }; }), "#3ba55d");
    make("sysChartMessages", (d.messagesTrend || []).map(function (x) { return { label: x.label, value: x.value }; }), "#f0b232");
    make("sysChartPosts", (d.postsTrend || []).map(function (x) { return { label: x.label, value: x.value }; }), "#e879f9");
  }

  /* ---------- 渲染 ---------- */

﻿  function openDev() {
    state.devOpen = true;
    state.devView = "workbench";
    state.devWizard = null;
    state.devCurrent = null;
    state.devEdit = null;
    render();
    loadDevBootstrap();
  }
  function closeDev() {
    state.devOpen = false;
    state.devWizard = null;
    state.devCurrent = null;
    state.devEdit = null;
    render();
  }
  function loadDevBootstrap() {
    api("GET", "/api/dev/bootstrap").then(function (d) {
      state.devProfile = d.profile || null;
      state.devApps = d.apps || [];
      state.devQuota = d.quota || null;
      render();
    }).catch(function (e) {
      state.devError = e.message || "加载失败";
      render();
    });
    if (!state.devMeta) {
      api("GET", "/api/dev/meta").then(function (d) {
        state.devMeta = d;
        render();
      }).catch(function () {});
    }
  }

  function devHtml() {
    let body = "";
    if (state.devView === "wizard") body = devWizardHtml();
    else if (state.devView === "app" && state.devCurrent) body = devAppHtml();
    else body = devWorkbenchHtml();
    const title = state.devView === "wizard" ? "创建小程序" : (state.devView === "app" ? "应用详情" : "深聚开发者平台");
    return '<div class="dev"><div class="dev-top"><button class="dev-back" data-action="' + (state.devView === "workbench" ? "dev-close" : "dev-back") + '">‹</button><b class="dev-title">' + esc(title) + '</b><span class="dev-spacer"></span></div>' + body + '</div>';
  }

  function devWorkbenchHtml() {
    let html = '<div class="dev-body">';
    const p = state.devProfile;
    if (!p || !p.enabled) {
      html += '<div class="dev-card dev-hero"><div class="dev-hero-ico">' + window.ic('wrench') + '</div><h3>开启开发者模式</h3><p>开启后可在深聚运行时内创建、调试并发布小程序，与消费身份隔离。</p>'
        + '<div class="dev-form-row"><label>主体类型</label><select id="devSubject">'
        + (state.devMeta ? state.devMeta.subjectTypes.map(function (s) { return '<option value="' + s + '">' + ({personal:"个人",individual:"个体工商户",enterprise:"企业",government:"政府",ngo:"社会组织"}[s] || s) + '</option>'; }).join("") : '<option value="personal">个人</option>')
        + '</select></div>'
        + '<div class="dev-form-row"><label>真实姓名（选填）</label><input id="devRealName" maxlength="40" placeholder="用于实名展示" /></div>'
        + '<div class="dev-form-row"><label>深聚账号登录密码</label><input id="devPassword" type="password" autocomplete="current-password" placeholder="授权开发者模式需验证登录密码" /></div>'
        + '<p class="dev-hint">点击「一键授权」即表示同意深聚开发者协议；验证通过后将自动注册深聚开发者账号，与消费身份隔离。</p>'
        + '<button class="btn primary" data-action="dev-enable">一键授权并开启</button></div>';
    } else {
      const subj = ({personal:"个人",individual:"个体工商户",enterprise:"企业",government:"政府",ngo:"社会组织"}[p.subjectType] || p.subjectType);
      html += '<div class="dev-card dev-hero"><div class="dev-hero-ico">' + window.ic('wrench') + '</div><div class="dev-hero-info"><h3>开发者工作台</h3><p>主体：' + esc(subj) + ' · 账号：' + esc(state.user.nickname) + (p.realNameVerified ? ' · 已实名' : '') + '</p></div></div>';
    }
    const q = state.devQuota || { entries: 0, entriesLimit: 100, appCount: state.devApps.length };
    html += '<div class="dev-card dev-quota"><div class="dev-quota-item"><b>' + (q.appCount || 0) + '</b><span>应用数</span></div>'
      + '<div class="dev-quota-item"><b>' + (q.entries || 0) + '/' + (q.entriesLimit || 100) + '</b><span>文件条目</span></div>'
      + '<div class="dev-quota-item"><b>∞</b><span>背景调用</span></div></div>';
    html += '<div class="dev-section-head"><h3>我的应用</h3><button class="btn primary dev-new" data-action="dev-create-open">+ 新建</button></div>';
    if (!state.devApps.length) {
      html += '<div class="dev-card dev-empty"><p>还没有应用，点击「新建」开始创建你的第一个小程序。</p></div>';
    } else {
      html += '<div class="dev-app-grid">';
      state.devApps.forEach(function (a) {
        const st = ({developing:"开发中",reviewing:"审核中",online:"已上线",offline:"已下架",banned:"已封禁",archived:"已归档"}[a.status] || a.status);
        html += '<div class="dev-app-card" data-action="dev-app-open" data-id="' + a.id + '"><div class="dev-app-ico">' + (a.icon ? '<img src="' + esc(a.icon) + '">' : window.ic('package')) + '</div><div class="dev-app-meta"><b>' + esc(a.name) + '</b><span>' + esc(a.appId) + '</span><em>' + esc(a.category) + ' · ' + esc(st) + '</em></div></div>';
      });
      html += '</div>';
    }
    html += '<div class="dev-card dev-todo"><h3>平台能力路线图</h3><ul>'
      + '<li><span class="dot on"></span>单一深聚运行时 · 多端形态（移动 / 平板 / 折叠 / 车机 / Web）</li>'
      + '<li><span class="dot on"></span>工作台、应用创建向导、应用信息卡（本期）</li>'
      + '<li><span class="dot"></span>10,000,000 组件与 1,000+ 背景素材（第 1 期）</li>'
      + '<li><span class="dot"></span>纯积分支付与收银台服务号（第 2 期）</li>'
      + '<li><span class="dot"></span>两类人工审核受限能力：账号信息 / 支付能力（第 2 期）</li>'
      + '<li><span class="dot"></span>代码上传（全量 / 单模块 / 多模块）与发布流水线（第 3 期）</li>'
      + '</ul></div>';
    html += '</div>';
    return html;
  }

  function devWizardHtml() {
    const w = state.devWizard || { step: 1, draft: { name: "", category: "工具", intro: "", formFactors: ["mobile"], template: "blank" }, error: "" };
    const meta = state.devMeta || { categories: ["工具"], formFactors: ["mobile","tablet","foldable","car","web"] };
    const step = w.step;
    const d = w.draft;
    const steps = ["基本信息","支持形态","起步方式","能力确认","完成创建"];
    let html = '<div class="dev-body"><div class="dev-card"><div class="dev-steps">';
    steps.forEach(function (t, i) {
      html += '<div class="dev-step' + (i + 1 === step ? " active" : (i + 1 < step ? " done" : "")) + '"><i>' + (i + 1 < step ? window.ic('check') : (i + 1)) + '</i><span>' + t + '</span></div>';
    });
    html += '</div>';
    if (w.error) html += '<div class="dev-error">' + esc(w.error) + '</div>';
    if (step === 1) {
      html += '<div class="dev-form-row"><label>应用名称 *</label><input id="dwName" maxlength="20" value="' + esc(d.name) + '" placeholder="2-20 个字符" /></div>';
      html += '<div class="dev-form-row"><label>所属类目</label><select id="dwCategory">' + meta.categories.map(function (c) { return '<option value="' + c + '"' + (c === d.category ? " selected" : "") + '>' + c + '</option>'; }).join("") + '</select></div>';
      html += '<div class="dev-form-row"><label>应用简介（选填）</label><textarea id="dwIntro" maxlength="200" placeholder="一句话介绍你的应用">' + esc(d.intro) + '</textarea></div>';
    } else if (step === 2) {
      html += '<p class="dev-hint">选择小程序需要支持的终端形态，移动端默认必选。</p><div class="dev-pick">';
      meta.formFactors.forEach(function (f) {
        const on = d.formFactors.indexOf(f) >= 0;
        html += '<button type="button" class="dev-pick-btn' + (on ? " on" : "") + (f === "mobile" ? " locked" : "") + '" data-action="dev-wizard-pick-ff" data-val="' + f + '">' + ({mobile:"手机",tablet:"平板",foldable:"折叠屏",car:"车机",web:"Web"}[f] || f) + '</button>';
      });
      html += '</div>';
    } else if (step === 3) {
      html += '<p class="dev-hint">选择起步方式，创建后仍可随时切换。</p><div class="dev-pick">';
      [{id:"blank",t:"空白创建",d:"从零搭建页面与逻辑"},{id:"template",t:"行业模板",d:"从模板库快速起步（第 1 期）"},{id:"import",t:"导入 DSL",d:"导入页面描述文件（第 3 期）"},{id:"upload",t:"上传代码包",d:"上传打包好的工程（第 3 期）"}].forEach(function (o) {
        const on = d.template === o.id;
        html += '<button type="button" class="dev-pick-btn wide' + (on ? " on" : "") + '" data-action="dev-wizard-pick-template" data-val="' + o.id + '"><b>' + o.t + '</b><span>' + o.d + '</span></button>';
      });
      html += '</div>';
    } else if (step === 4) {
      html += '<p class="dev-hint">以下受限能力需提交申请并经人工审核通过后方可调用，本期先确认是否需要。</p>';
      html += '<div class="dev-cap"><div class="dev-cap-row"><b>账号信息</b><span>获取用户昵称、头像、深聚号</span><em>暂不申请（第 2 期开放）</em></div>';
      html += '<div class="dev-cap-row"><b>支付能力</b><span>调用积分收银台发起支付</span><em>暂不申请（第 2 期开放）</em></div></div>';
    } else if (step === 5) {
      html += '<div class="dev-summary"><p><b>名称：</b>' + esc(d.name || "（未填写）") + '</p><p><b>类目：</b>' + esc(d.category) + '</p><p><b>形态：</b>' + esc(d.formFactors.join(" / ")) + '</p><p><b>起步：</b>' + esc(({blank:"空白创建",template:"行业模板",import:"导入 DSL",upload:"上传代码包"}[d.template] || d.template)) + '</p>' + (d.intro ? '<p><b>简介：</b>' + esc(d.intro) + '</p>' : '') + '</div>';
    }
    html += '<div class="dev-wiz-actions">';
    if (step > 1) html += '<button class="btn ghost" data-action="dev-wizard-back">上一步</button>';
    if (step < 5) html += '<button class="btn primary" data-action="dev-wizard-next">下一步</button>';
    else html += '<button class="btn primary" data-action="dev-app-create"' + (state.devSaving ? " disabled" : "") + '>' + (state.devSaving ? "创建中…" : "完成创建") + '</button>';
    html += '<button class="btn ghost" data-action="dev-wizard-cancel">取消</button></div>';
    html += '</div></div>';
    return html;
  }

  function devAppHtml() {
    const a = state.devCurrent;
    if (!a) return '<div class="dev-body"><div class="dev-card">应用不存在</div></div>';
    const meta = state.devMeta || { categories: ["工具"], formFactors: ["mobile"] };
    const st = ({developing:"开发中",reviewing:"审核中",online:"已上线",offline:"已下架",banned:"已封禁",archived:"已归档"}[a.status] || a.status);
    let html = '<div class="dev-body">';
    if (state.devEdit) {
      const e = state.devEdit;
      html += '<div class="dev-card"><h3>编辑应用信息</h3>';
      if (e.error) html += '<div class="dev-error">' + esc(e.error) + '</div>';
      html += '<div class="dev-form-row"><label>应用名称</label><input id="deName" maxlength="20" value="' + esc(e.name) + '" /></div>';
      html += '<div class="dev-form-row"><label>所属类目</label><select id="deCategory">' + meta.categories.map(function (c) { return '<option value="' + c + '"' + (c === e.category ? " selected" : "") + '>' + c + '</option>'; }).join("") + '</select></div>';
      html += '<div class="dev-form-row"><label>应用简介</label><textarea id="deIntro" maxlength="200">' + esc(e.intro) + '</textarea></div>';
      html += '<div class="dev-wiz-actions"><button class="btn primary" data-action="dev-app-edit-save">保存</button><button class="btn ghost" data-action="dev-app-edit-cancel">取消</button></div></div>';
    } else {
      html += '<div class="dev-card dev-app-detail"><div class="dev-app-ico big">' + (a.icon ? '<img src="' + esc(a.icon) + '">' : window.ic('package')) + '</div><div class="dev-app-meta"><b>' + esc(a.name) + '</b><span>AppID：' + esc(a.appId) + '</span><em>' + esc(a.category) + ' · ' + esc(st) + ' · ' + esc(a.formFactors.join("/")) + '</em>' + (a.intro ? '<p>' + esc(a.intro) + '</p>' : '') + '</div></div>';
      html += '<div class="dev-card"><div class="dev-info-grid"><div><span>创建时间</span><b>' + (new Date(a.createdAt).toLocaleString()) + '</b></div><div><span>文件条目</span><b>' + (a.quotaEntries || 0) + '</b></div><div><span>账号能力</span><b>' + ({none:"未申请",pending:"审核中",approved:"已通过"}[(a.capabilityStatus && a.capabilityStatus.account)] || "未申请") + '</b></div><div><span>支付能力</span><b>' + ({none:"未申请",pending:"审核中",approved:"已通过"}[(a.capabilityStatus && a.capabilityStatus.payment)] || "未申请") + '</b></div></div></div>';
      const cs = a.capabilityStatus || { account: "none", payment: "none" };
      html += '<div class="dev-card"><div class="dev-section-head"><h3>能力申请</h3><span class="dev-hint">账号信息 / 支付能力 需经系统管理后台人工审核</span></div>';
      [["account","账号信息","获取用户昵称、头像、深聚号"],["payment","支付能力","调用积分收银台发起支付"]].forEach(function (row) {
        const k = row[0], label = row[1], desc = row[2], st = cs[k] || "none";
        const tag = ({none:"未申请",pending:"审核中",approved:"已开通"}[st] || st);
        const cls = st === "approved" ? "ok" : (st === "pending" ? "wait" : "");
        html += '<div class="dev-cap-row"><div class="dev-cap-info"><b>' + label + '</b><span>' + desc + '</span></div><em class="' + cls + '">' + tag + '</em>';
        if (st === "none") html += '<button class="btn primary small" data-action="dev-cap-apply-open" data-kind="' + k + '">申请</button>';
        html += '</div>';
      });
      if (state.devCapApply) {
        const cap = state.devCapApply;
        const label = cap.kind === "account" ? "账号信息" : "支付能力";
        html += '<div class="dev-cap-form"><div class="dev-form-row"><label>申请「' + label + '」说明（选填）</label><textarea id="devCapReason" maxlength="200" placeholder="简要说明使用场景"></textarea></div>';
        if (cap.error) html += '<div class="dev-error">' + esc(cap.error) + '</div>';
        html += '<div class="dev-wiz-actions"><button class="btn primary" data-action="dev-cap-apply-submit"' + (cap.saving ? " disabled" : "") + '>' + (cap.saving ? "提交中…" : "提交申请") + '</button><button class="btn ghost" data-action="dev-cap-apply-cancel">取消</button></div></div>';
      }
      html += '</div>';
      html += '<div class="dev-card"><h3>开发入口</h3><div class="dev-entry-grid">'
        + '<div class="dev-entry"><b>' + window.ic('file-text') + ' 页面搭建</b><span>可视化搭建页面与逻辑</span><em class="soon">第 1 期开放</em></div>'
        + '<div class="dev-entry"><b>' + window.ic('puzzle') + ' 组件 / 背景</b><span>1000 万组件与 1000+ 背景</span><em class="soon">第 1 期开放</em></div>'
        + '<div class="dev-entry"><b>' + window.ic('rocket') + ' 版本管理</b><span>版本上传与发布流水线</span><em class="soon">第 3 期开放</em></div>'
        + '<div class="dev-entry"><b>' + window.ic('key') + ' 能力申请</b><span>账号信息 / 支付能力</span><em class="soon">第 2 期开放</em></div>'
        + '<div class="dev-entry"><b>' + window.ic('bar-chart') + ' 数据分析</b><span>访问与积分运营数据</span><em class="soon">第 3 期开放</em></div>'
        + '<div class="dev-entry"><b>' + window.ic('settings') + ' 设置</b><span>基本信息与成员管理</span><em class="soon">第 2 期开放</em></div>'
        + '</div></div>';
      html += '<div class="dev-card"><div class="dev-wiz-actions"><button class="btn ghost" data-action="dev-app-edit">编辑信息</button><button class="btn danger" data-action="dev-app-archive">归档应用</button></div></div>';
    }
    html += '</div>';
    return html;
  }

  function handleDevAction(action, el) {
    if (action === "dev-open") { openDev(); return; }
    if (action === "dev-close") { closeDev(); return; }
    if (action === "dev-back") {
      if (state.devView === "app" || state.devView === "wizard") {
        state.devView = "workbench";
        state.devCurrent = null;
        state.devWizard = null;
        state.devEdit = null;
        render();
      } else { closeDev(); }
      return;
    }
    if (action === "dev-enable") {
      const subject = fieldValue("devSubject") || "personal";
      const realName = fieldValue("devRealName") || "";
      const pwd = fieldValue("devPassword") || "";
      state.devSaving = true; render();
      api("POST", "/api/dev/profile", { subjectType: subject, realName: realName, password: pwd }).then(function (d) {
        state.devProfile = d.profile;
        state.devSaving = false;
        if (state.user) state.user.devEnabled = true;
        toast("授权成功，已注册深聚开发者账号");
        loadDevBootstrap();
      }).catch(function (e) { state.devSaving = false; toast(e.message || "开启失败"); render(); });
      return;
    }
    if (action === "dev-create-open") {
      state.devView = "wizard";
      state.devWizard = { step: 1, draft: { name: "", category: "工具", intro: "", formFactors: ["mobile"], template: "blank" }, error: "" };
      render();
      return;
    }
    if (action === "dev-wizard-cancel") { state.devView = "workbench"; state.devWizard = null; render(); return; }
    if (action === "dev-wizard-back") {
      const w = state.devWizard; if (!w) return;
      if (w.step > 1) { w.step--; w.error = ""; render(); }
      return;
    }
    if (action === "dev-wizard-next") {
      const w = state.devWizard; if (!w) return;
      if (w.step === 1) {
        w.draft.name = fieldValue("dwName") || "";
        w.draft.category = fieldValue("dwCategory") || "工具";
        w.draft.intro = fieldValue("dwIntro") || "";
        if (w.draft.name.length < 2 || w.draft.name.length > 20) { w.error = "应用名称需 2-20 个字符"; render(); return; }
      }
      if (w.step < 5) { w.step++; w.error = ""; render(); }
      return;
    }
    if (action === "dev-wizard-pick-ff") {
      const w = state.devWizard; if (!w) return;
      const v = el.getAttribute("data-val");
      if (v === "mobile") return;
      const i = w.draft.formFactors.indexOf(v);
      if (i >= 0) w.draft.formFactors.splice(i, 1); else w.draft.formFactors.push(v);
      render();
      return;
    }
    if (action === "dev-wizard-pick-template") {
      const w = state.devWizard; if (!w) return;
      w.draft.template = el.getAttribute("data-val") || "blank";
      render();
      return;
    }
    if (action === "dev-app-create") {
      const w = state.devWizard; if (!w || state.devSaving) return;
      state.devSaving = true; render();
      api("POST", "/api/dev/apps", w.draft).then(function (d) {
        state.devSaving = false;
        state.devWizard = null;
        state.devCurrent = d.app;
        state.devView = "app";
        toast("应用创建成功");
        loadDevBootstrap();
      }).catch(function (e) { state.devSaving = false; if (w) w.error = e.message || "创建失败"; render(); });
      return;
    }
    if (action === "dev-app-open") {
      const id = el.getAttribute("data-id");
      const a = state.devApps.find(function (x) { return x.id === id; });
      if (!a) return;
      state.devCurrent = a;
      state.devView = "app";
      state.devEdit = null;
      render();
      return;
    }
    if (action === "dev-app-edit") {
      const a = state.devCurrent; if (!a) return;
      state.devEdit = { name: a.name, category: a.category, intro: a.intro, error: "" };
      render();
      return;
    }
    if (action === "dev-app-edit-cancel") { state.devEdit = null; render(); return; }
    if (action === "dev-app-edit-save") {
      const a = state.devCurrent, e = state.devEdit; if (!a || !e) return;
      e.name = fieldValue("deName") || a.name;
      e.category = fieldValue("deCategory") || a.category;
      e.intro = fieldValue("deIntro") || "";
      if (e.name.length < 2 || e.name.length > 20) { e.error = "应用名称需 2-20 个字符"; render(); return; }
      api("PATCH", "/api/dev/apps/" + a.id, { name: e.name, category: e.category, intro: e.intro }).then(function (d) {
        state.devCurrent = d.app;
        state.devEdit = null;
        toast("已保存");
        loadDevBootstrap();
      }).catch(function (err) { e.error = err.message || "保存失败"; render(); });
      return;
    }
    if (action === "dev-app-archive") {
      const a = state.devCurrent; if (!a) return;
      if (!confirm("确定归档该应用？归档后可在列表恢复。")) return;
      api("POST", "/api/dev/apps/" + a.id + "/archive").then(function () {
        state.devCurrent = null;
        state.devView = "workbench";
        toast("已归档");
        loadDevBootstrap();
      }).catch(function (e) { toast(e.message || "归档失败"); });
      return;
    }    if (action === "dev-cap-apply-open") {
      const a = state.devCurrent; if (!a) return;
      const kind = el.getAttribute("data-kind") || "";
      if (kind !== "account" && kind !== "payment") return;
      const cs = a.capabilityStatus || {};
      if (cs[kind] === "pending") { toast("该能力审核中，请勿重复申请"); return; }
      if (cs[kind] === "approved") { toast("该能力已开通"); return; }
      state.devCapApply = { kind: kind, reason: "", error: "", saving: false };
      render();
      return;
    }
    if (action === "dev-cap-apply-cancel") { state.devCapApply = null; render(); return; }
    if (action === "dev-cap-apply-submit") {
      const a = state.devCurrent, cap = state.devCapApply; if (!a || !cap || cap.saving) return;
      const reason = fieldValue("devCapReason") || "";
      cap.saving = true; render();
      api("POST", "/api/dev/apps/" + encodeURIComponent(a.id) + "/capability", { kind: cap.kind, reason: reason }).then(function (d) {
        state.devCapApply = null;
        state.devCurrent = d.app;
        toast("申请已提交，等待审核");
        loadDevBootstrap();
      }).catch(function (e) { cap.saving = false; cap.error = e.message || "提交失败"; render(); });
      return;
    }  }

  function safeRender() {
    try { render(); }
    catch (e) {
      console.error("[render]", e);
      try {
        const rootEl = document.getElementById("app") || document.body;
        if (rootEl) {
          rootEl.innerHTML = '<div class="boot" style="text-align:left"><p>页面渲染出错</p><pre style="white-space:pre-wrap;color:#c0392b;font-size:12px;max-width:90vw;overflow:auto;text-align:left">' + esc(String((e && e.message) ? e.message : e)) + '</pre><button class="auth-submit" onclick="location.reload()">刷新重试</button></div>';
        }
      } catch (e2) {}
      try { toast("页面渲染出错：" + ((e && e.message) ? e.message : e)); } catch (e3) {}
    }
  }
  function render() {
    if (window.APP_MUSIC_ONLY) {
      state.musicOpen = true;
      state.booting = false;
      root.innerHTML = (window.SJMusic && SJMusic.musicHtml) ? SJMusic.musicHtml() : "";
      return;
    }
    if (state.booting) {
      root.innerHTML = '<div class="boot"><div class="boot-dot"></div><p>正在加载工作区…</p></div>';
      return;
    }
    if (state.musicOpen) {
      root.innerHTML = (window.SJMusic && SJMusic.musicHtml) ? SJMusic.musicHtml() : "";
      return;
    }
    if (!state.user) {
      root.innerHTML = authHtml();
      return;
    }
    if (state.onboarding) {
      root.innerHTML = onboardHtml();
      return;
    }
    if (state.sysOpen) {
      root.innerHTML = sysHtml();
      return;
    }
    if (state.walletOpen) {
      root.innerHTML = walletHtml();
      return;
    }
    if (state.devOpen) {
      root.innerHTML = devHtml();
      return;
    }
    if (state.adminOpen) {
      root.innerHTML = adminHtml();
      if (state.adminTab === "overview" && state.adminDashboard) mountAdminCharts();
      else disposeAdminCharts();
      return;
    }
    const soc = document.querySelector(".social-body");
    const socTop = soc ? soc.scrollTop : 0;
    const msgScroll = document.querySelector(".msg-scroll");
    const msgTop = msgScroll ? msgScroll.scrollTop : 0;

    const v = views[MODE];
    if (MODE === "mobile") root.innerHTML = state.screen === "social" ? v.socialHtml() : v.channelMobileHtml();
    else root.innerHTML = v.desktopHtml();

    const soc2 = document.querySelector(".social-body");
    if (soc2) soc2.scrollTop = socTop;
    const msg2 = document.querySelector(".msg-scroll");
    if (msg2) msg2.scrollTop = scrollBottom ? msg2.scrollHeight : msgTop;
    scrollBottom = false;

    if (state.flashId) {
      const el = document.getElementById("msg-" + state.flashId);
      if (el) {
        el.scrollIntoView({ block: "center" });
        el.classList.add("flash");
      }
      state.flashId = null;
    }
    const ta = document.getElementById("composerInput");
    if (ta) autoGrow(ta);
    if (state.dmPay) root.insertAdjacentHTML("beforeend", dmPayModalHtml());
  }

  function renderPreserve() {
    const active = document.activeElement;
    const id = active && active.id;
    const caret = active && typeof active.selectionStart === "number" ? active.selectionStart : null;
    render();
    if (!id) return;
    const el = document.getElementById(id);
    if (el && typeof el.focus === "function") {
      el.focus();
      if (caret != null && typeof el.setSelectionRange === "function") {
        const pos = Math.min(caret, el.value.length);
        el.setSelectionRange(pos, pos);
      }
    }
  }

  function renderSocialBody() {
    const body = document.querySelector(".social-body");
    if (!body) return;
    const v = views.mobile;
    if (!v) return;
    body.innerHTML = state.socialTab === "messages" ? v.messagesTabHtml() : v.communityTabHtml();
  }

  function autoGrow(el) {
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 132) + "px";
  }

  function paintToast() {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = state.toastText;
    el.classList.toggle("show", state.toastVisible);
  }

  function toast(text) {
    state.toastText = text;
    state.toastVisible = true;
    paintToast();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      state.toastVisible = false;
      paintToast();
    }, 1900);
  }

  /* ---------- 加载消息 ---------- */

  function loadMessages(chId, dmId) {
    const key = dmId ? "dm:" + dmId : "ch:" + chId;
    const qs = dmId ? "dmId=" + encodeURIComponent(dmId) : "channelId=" + encodeURIComponent(chId);
    return api("GET", "/api/messages?" + qs).then(function (data) {
      state.messages[key] = data.messages || [];
    }).then(function () {
      return refreshConvs();
    }).then(function () {
      render();
    }).catch(function (e) {
      toast(e.message);
    });
  }

  function pollCurrent() {
    if (!state.user || state.screen !== "channel") return;
    const ch = state.dmId ? null : nowChannel();
    if (ch && ch.type === "post") {
      if (state.postCompose || isTyping()) return;
      const before = JSON.stringify(postsOf(ch.id));
      loadPosts(ch.id, true).then(function () {
        if (state.postCompose || isTyping()) return;
        if (JSON.stringify(postsOf(ch.id)) === before) return;
        render();
      });
      return;
    }
    const key = targetKey();
    if (!key) return;
    const qs = state.dmId ? "dmId=" + encodeURIComponent(state.dmId) : "channelId=" + encodeURIComponent(state.channelId);
    api("GET", "/api/messages?" + qs).then(function (data) {
      const list = data.messages || [];
      const prev = state.messages[key] || [];
      if (list.length === prev.length && list.length && list[list.length - 1].id === prev[prev.length - 1].id) return;
      state.messages[key] = list;
      scrollBottom = true;
      render();
    }).catch(function () {});
  }

  function isTyping() {
    const el = document.activeElement;
    if (!el) return false;
    if (el.tagName === "TEXTAREA") return true;
    if (el.tagName === "INPUT") {
      const type = (el.type || "text").toLowerCase();
      return type !== "checkbox" && type !== "radio";
    }
    return false;
  }

  let petTimer = null;

  function startPetLoop() {
    if (petTimer) clearInterval(petTimer);
    petTimer = setInterval(function () {
      if (document.hidden || !state.user || MODE !== "mobile") return;
      if (state.mobileTab !== "avatar") return;
      if (views.mobile && views.mobile.petTick) views.mobile.petTick();
    }, 15000);
  }

  function startPolling() {
    clearInterval(pollTimer);
    startPetLoop();
    pollTimer = setInterval(function () {
      if (document.hidden || !state.user || isTyping()) return;
      pollCurrent();
      const before = JSON.stringify(state.convs);
      refreshConvs().then(function () {
        if (JSON.stringify(state.convs) === before) return;
        if (isTyping()) return;
        if (MODE === "mobile" && state.screen === "social") renderSocialBody();
        else if (MODE === "desktop") render();
      });
    }, 4000);
  }

  function refreshConvs() {
    return api("GET", "/api/bootstrap").then(function (data) {
      state.guilds = data.guilds || [];
      state.discover = data.discover || [];
      state.convs = data.convs || [];
      state.voice = data.voice || [];
      state.adminOf = data.adminOf || [];
    }).catch(function () {});
  }

  /* ---------- 业务动作 ---------- */

  function goSocial() {
    state.screen = "social";
    state.dmId = null;
    state.drawerOpen = false;
    state.sheetOpen = false;
    state.mobileSearchOpen = false;
    state.searchOpen = false;
    state.emojiOpen = false;
    state.mentionOpen = false;
    state.reactTarget = null;
    state.profileId = null;
    state.msgMenu = null;
    state.searchQuery = "";
    state.searchHits = [];
    state.searchLoading = false;
    render();
  }

  function openGuild(id) {
    const g = guildOf(id);
    if (!g) return;
    const ch = firstTextChannel(g) || channelsOf(g)[0];
    state.guildId = g.id;
    state.dmId = null;
    state.channelId = ch ? ch.id : null;
    state.screen = "channel";
    state.drawerOpen = false;
    state.sheetOpen = false;
    state.replyTo = null;
    state.editing = null;
    state.msgMenu = null;
    state.reactTarget = null;
    if (c.type === "dm" && convSettingOf(c.id).hidden) {
      setConvSetting(c.id, "hidden", false);
    }
    state.searchQuery = "";
    state.searchOpen = false;
    state.searchHits = [];
    state.searchLoading = false;
    state.postId = null;
    state.postCompose = false;
    state.postError = "";
    state.postComment = "";
    scrollBottom = true;
    render();
    if (ch && ch.type === "text") loadMessages(ch.id, null);
    else if (ch && ch.type === "post") loadPosts(ch.id);
  }

  function openChannel(id, silent) {
    const ch = channelOf(id);
    if (!ch) return Promise.resolve();
    const g = guildOfChannel(id);
    if (g) state.guildId = g.id;
    state.channelId = id;
    state.dmId = null;
    state.screen = "channel";
    state.drawerOpen = false;
    state.sheetOpen = false;
    state.replyTo = null;
    state.editing = null;
    state.emojiOpen = false;
    state.msgMenu = null;
    state.reactTarget = null;
    state.searchQuery = "";
    state.searchOpen = false;
    state.searchHits = [];
    state.searchLoading = false;
    state.postId = null;
    state.postCompose = false;
    state.postError = "";
    state.postComment = "";
    scrollBottom = true;
    if (silent !== true) render();
    if (ch.type === "text") return loadMessages(id, null);
    if (ch.type === "post") return loadPosts(id);
    return Promise.resolve();
  }

  function openConv(id) {
    const c = convOf(id);
    if (!c) return;
    state.dmId = c.type === "dm" ? c.id : null;
    if (c.guildId) state.guildId = c.guildId;
    if (c.channelId) state.channelId = c.channelId;
    state.screen = "channel";
    state.replyTo = null;
    state.editing = null;
    state.msgMenu = null;
    state.reactTarget = null;
    state.searchQuery = "";
    state.searchOpen = false;
    state.searchHits = [];
    state.searchLoading = false;
    scrollBottom = true;
    render();
    if (c.type === "dm") loadMessages(null, c.id);
    else if (c.channelId) loadMessages(c.channelId, null);
  }

  function joinCommunity(id) {
    api("POST", "/api/guilds/" + id + "/join", {}).then(function () {
      return refreshConvs();
    }).then(function () {
      toast("已加入社区");
      return openGuild(id);
    }).catch(function (e) {
      toast(e.message);
    });
  }

  function leaveGuild(id) {
    api("POST", "/api/guilds/" + id + "/leave", {}).then(function () {
      return refreshConvs();
    }).then(function () {
      toast("已退出社区");
      if (state.guildId === id) {
        const g = state.guilds[0];
        state.guildId = g ? g.id : null;
        const ch = g ? firstTextChannel(g) : null;
        state.channelId = ch ? ch.id : null;
        state.dmId = null;
        state.screen = MODE === "mobile" ? "social" : "channel";
      }
      render();
    }).catch(function (e) {
      toast(e.message);
    });
  }

  function doSend() {
    const key = targetKey();
    if (!key) return;
    const draft = (state.drafts[key] || "").trim();
    if (!draft) return;
    if (state.dmId && countWords(draft) > DM_LIMIT) {
      toast("单条消息最多 " + DM_LIMIT + " 字（不含标点与表情），可以分多条发送");
      return;
    }

    if (state.editing && state.editing.key === key) {
      const id = state.editing.id;
      state.editing = null;
      state.drafts[key] = "";
      render();
      api("PATCH", "/api/messages/" + id, { text: draft }).then(function (data) {
        const list = messagesOf(key);
        const idx = list.findIndex(function (m) { return m.id === id; });
        if (idx >= 0) list[idx] = data.message;
        saveDraftOnly(key);
        toast("已保存修改");
        render();
      }).catch(function (e) {
        toast(e.message);
      });
      return;
    }

    const reply = state.replyTo && state.replyTo.key === key ? state.replyTo : null;
    const payload = { text: draft };
    if (state.dmId) payload.dmId = state.dmId;
    else payload.channelId = state.channelId;
    if (reply && reply.id) payload.replyToId = reply.id;

    state.drafts[key] = "";
    state.replyTo = null;
    state.emojiOpen = false;
    state.mentionOpen = false;
    scrollBottom = true;
    render();

    api("POST", "/api/messages", payload).then(function (data) {
      messagesOf(key).push(data.message);
      scrollBottom = true;
      render();
      refreshConvs().then(function () { render(); });
    }).catch(function (e) {
      state.drafts[key] = draft;
      toast(e.message);
      render();
    });
  }

  function saveDraftOnly() {}

  function startReply(msgId) {
    const key = targetKey();
    if (!key) return;
    const msg = messagesOf(key).find(function (m) { return m.id === msgId; });
    if (!msg) return;
    state.replyTo = { key: key, id: msg.id, authorName: msg.author.name, text: String(msg.text).slice(0, 60) };
    state.editing = null;
    render();
    const ta = document.getElementById("composerInput");
    if (ta) ta.focus();
  }

  function startEdit(msgId) {
    const key = targetKey();
    if (!key) return;
    const msg = messagesOf(key).find(function (m) { return m.id === msgId; });
    if (!msg) return;
    state.drafts[key] = msg.text;
    state.editing = { key: key, id: msg.id };
    state.replyTo = null;
    render();
    const ta = document.getElementById("composerInput");
    if (ta) {
      ta.focus();
      ta.setSelectionRange(ta.value.length, ta.value.length);
    }
  }

  function deleteMsg(msgId) {
    const key = targetKey();
    if (!key) return;
    api("DELETE", "/api/messages/" + msgId, undefined).then(function () {
      const list = messagesOf(key);
      const idx = list.findIndex(function (m) { return m.id === msgId; });
      if (idx >= 0) list.splice(idx, 1);
      toast("消息已删除");
      renderPreserve();
      refreshConvs().then(function () { render(); });
    }).catch(function (e) {
      toast(e.message);
    });
  }

  function toggleReact(msgId, emoji) {
    state.reactTarget = null;
    api("POST", "/api/messages/" + msgId + "/reactions", { emoji: emoji }).then(function (data) {
      const list = currentMessages();
      const idx = list.findIndex(function (m) { return m.id === msgId; });
      if (idx >= 0) list[idx] = data.message;
      renderPreserve();
    }).catch(function (e) {
      toast(e.message);
    });
  }

  function jumpTo(chId, msgId) {
    const g = guildOfChannel(chId);
    if (g) state.guildId = g.id;
    state.channelId = chId;
    state.dmId = null;
    state.screen = "channel";
    state.searchOpen = false;
    state.mobileSearchOpen = false;
    state.flashId = null;
    scrollBottom = true;
    render();
    return loadMessages(chId, null).then(function () {
      state.flashId = msgId;
      render();
    });
  }

  function dmLimitOf() {
    return !!state.dmId && DM_LIMIT;
  }

  function trimToLimit(text) {
    if (!state.dmId) return text;
    let out = "";
    let n = 0;
    const chars = Array.from(text);
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const w = /[\s\p{P}\p{S}]/u.test(ch) ? 0 : 1;
      if (n + w > DM_LIMIT) break;
      n += w;
      out += ch;
    }
    return out;
  }

  function insertText(text) {
    const key = targetKey();
    if (!key) return;
    const ta = document.getElementById("composerInput");
    const cur = state.drafts[key] || "";
    if (!ta) {
      const merged = cur + text;
      if (state.dmId && countWords(merged) > DM_LIMIT) {
        toast("单条消息最多 " + DM_LIMIT + " 字（不含标点）");
        return;
      }
      state.drafts[key] = merged;
      render();
      return;
    }
    const start = ta.selectionStart == null ? cur.length : ta.selectionStart;
    const end = ta.selectionEnd == null ? cur.length : ta.selectionEnd;
    const next = cur.slice(0, start) + text + cur.slice(end);
    if (state.dmId && countWords(next) > DM_LIMIT) {
      toast("单条消息最多 " + DM_LIMIT + " 字（不含标点与表情）");
      return;
    }
    state.drafts[key] = next;
    render();
    const el = document.getElementById("composerInput");
    if (el) {
      el.focus();
      const pos = start + text.length;
      el.setSelectionRange(pos, pos);
      autoGrow(el);
    }
  }

  function syncComposer() {
    const ta = document.getElementById("composerInput");
    const btn = document.querySelector(".send-btn");
    const key = targetKey();
    if (!ta || !btn || !key) return;
    const val = state.drafts[key] || "";
    const words = countWords(val);
    const over = !!state.dmId && words > DM_LIMIT;
    btn.disabled = !val.trim() || over;
    ta.classList.toggle("over", over);
    const hint = document.querySelectorAll(".composer-hint span");
    if (hint.length > 1) {
      const last = hint[hint.length - 1];
      if (state.dmId) {
        last.textContent = words + "/" + DM_LIMIT + " 字（不含标点与表情）";
        last.classList.toggle("over", over);
      } else {
        last.textContent = val.length + " 字";
        last.classList.remove("over");
      }
    }
  }

  function memberByName(g, name) {
    if (state.user && (name === state.user.name || name === "我")) return memberOf(g, state.user.id);
    const found = g ? g.members.find(function (m) { return m.name === name; }) : null;
    return found || null;
  }

  function joinVoice(chId) {
    api("POST", "/api/voice/" + chId, { action: "join" }).then(function (data) {
      const idx = state.voice.findIndex(function (v) { return v.channelId === data.channelId; });
      const entry = { channelId: data.channelId, users: data.users };
      if (idx >= 0) state.voice[idx] = entry;
      else state.voice.push(entry);
      toast("已加入语音社区");
      render();
    }).catch(function (e) {
      toast(e.message);
    });
  }

  function leaveVoice(chId) {
    api("POST", "/api/voice/" + chId, { action: "leave" }).then(function (data) {
      const idx = state.voice.findIndex(function (v) { return v.channelId === data.channelId; });
      const entry = { channelId: data.channelId, users: data.users };
      if (idx >= 0) state.voice[idx] = entry;
      else state.voice.push(entry);
      toast("已离开语音社区");
      render();
    }).catch(function (e) {
      toast(e.message);
    });
  }

  function startDm(userId) {
    api("POST", "/api/dm", { userId: userId }).then(function (data) {
      state.profileId = null;
      return refreshConvs().then(function () {
        openConv(data.id);
      });
    }).catch(function (e) {
      toast(e.message);
    });
  }

  function addFriend(userId) {
    api("POST", "/api/friends", { userId: userId, level: 3 }).then(function (data) {
      if (data && data.user) state.user = data.user;
      if (state.profileCache[userId]) {
        state.profileCache[userId].friendLevel = (data && data.friendLevel) || 3;
        state.profileCache[userId].strangerUsedToday = 0;
      }
      toast("已加为好友，可无限发消息");
      render();
    }).catch(function (e) {
      toast(e.message);
    });
  }

  function submitCreateGuild() {
    const name = fieldValue("guildName").trim();
    const sub = fieldValue("guildSub").trim();
    if (name.length < 2 || name.length > 20) {
      state.createError = "社区名称需为 2-20 个字符";
      render();
      return;
    }
    state.createError = "";
    api("POST", "/api/guilds", { name: name, sub: sub }).then(function (data) {
      state.createOpen = false;
      return refreshConvs().then(function () {
        toast("社区已创建");
        openGuild(data.guild.id);
      });
    }).catch(function (e) {
      state.createError = e.message;
      render();
    });
  }

  function submitCreateChannel() {
    const g = currentGuild();
    if (!g) return toast("请先创建社区");
    if (g.ownerId !== state.user.id) return toast("只有社区主可以创建社区");
    state.createChannelOpen = true;
    state.createChannelError = "";
    state.createChannelType = "text";
    state.sheetOpen = false;
    state.drawerOpen = false;
    render();
    {
      const input = document.getElementById("channelName");
      if (input) input.focus();
    }
  }

  function doCreateChannel() {
    const g = currentGuild();
    if (!g) return;
    const name = fieldValue("channelName").trim();
    if (name.length < 1 || name.length > 16) {
      state.createChannelError = "社区名称需为 1-16 个字符";
      render();
      return;
    }
    state.createChannelError = "";
    api("POST", "/api/guilds/" + g.id + "/channels", { name: name, type: state.createChannelType })
      .then(function (data) {
        state.createChannelOpen = false;
        return refreshConvs().then(function () {
          toast("社区已创建");
          openChannel(data.channel.id);
        });
      })
      .catch(function (e) {
        state.createChannelError = e.message;
        render();
      });
  }

  function adminSaveSettings() {
    const f = state.adminForm;
    if (!f) return;
    const name = fieldValue("admSetName").trim();
    const icon = fieldValue("admSetIcon").trim();
    const sub = fieldValue("admSetSub").trim();
    const announcement = fieldValue("admSetAnnouncement").trim();
    state.adminError = "";
    api("PUT", adminBase(), { name: name, icon: icon, sub: sub, announcement: announcement }).then(function (data) {
      if (state.adminDashboard) {
        state.adminDashboard.community.name = data.community.name;
        state.adminDashboard.community.icon = data.community.icon;
        state.adminDashboard.community.sub = data.community.sub;
        state.adminDashboard.community.announcement = data.community.announcement;
      }
      adminFillSettings();
      toast("社区资料已保存");
      render();
      refreshConvs();
    }).catch(function (e) {
      state.adminError = e.message;
      render();
    });
  }

  function adminSaveGroup() {
    const f = state.adminForm;
    if (!f || f.kind !== "group") return;
    const payload = {
      name: fieldValue("admGrpName").trim(),
      topic: fieldValue("admGrpTopic").trim(),
      announcement: fieldValue("admGrpAnnouncement").trim(),
      memberLimit: Number(fieldValue("admGrpLimit") || 0),
      allowInvite: !!document.getElementById("admGrpInvite") && document.getElementById("admGrpInvite").checked
    };
    if (f.type === "post") {
      const permEl = document.getElementById("admGrpPostPerm");
      payload.postPermission = permEl ? permEl.value : "all";
      payload.sensitiveWords = fieldValue("admGrpWords").split("\n");
    }
    state.adminError = "";
    api("PUT", "/api/community-admin/groups/" + f.id, payload).then(function () {
      state.adminForm = null;
      toast("分组设置已保存");
      loadAdminGroups().then(function () {
        if (state.adminTab === "discussion") loadAdminMessages();
        if (state.adminTab === "post") loadAdminPosts();
      });
    }).catch(function (e) {
      state.adminError = e.message;
      render();
    });
  }

  /* ---------- 事件委托 ---------- */

  function actionEl(target) {
    let el = target;
    while (el && el !== root) {
      if (el.getAttribute && el.getAttribute("data-action")) return el;
      el = el.parentElement;
    }
    return null;
  }

  function closestStop(target) {
    let el = target;
    while (el && el !== root) {
      if (el.getAttribute && el.getAttribute("data-stop")) return true;
      el = el.parentElement;
    }
    return false;
  }

  let quickOpenedTs = 0;
  function bindConvQuickMenu() {
    if (!root) return;
    let pressTimer = null, pressX = 0, pressY = 0;
    function findRow(target) {
      let node = target;
      while (node && node !== root) {
        if (node.classList && node.classList.contains("conv-row") && node.getAttribute("data-action") === "open-conv" && node.getAttribute("data-id")) return node;
        node = node.parentElement;
      }
      return null;
    }
    function openFor(row) {
      if (!row) return;
      quickOpenedTs = Date.now();
      state.convQuickMenu = row.getAttribute("data-id");
      render();
    }
    root.addEventListener("contextmenu", function (e) {
      const row = findRow(e.target);
      if (row) { e.preventDefault(); openFor(row); }
    });
    root.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) return;
      const row = findRow(e.touches[0].target);
      if (!row) return;
      pressX = e.touches[0].clientX; pressY = e.touches[0].clientY;
      pressTimer = setTimeout(function () {
        pressTimer = null;
        openFor(row);
        try { if (navigator.vibrate) navigator.vibrate(15); } catch (_) {}
      }, 500);
    }, { passive: true });
    root.addEventListener("touchmove", function (e) {
      if (!pressTimer || !e.touches[0]) return;
      if (Math.abs(e.touches[0].clientX - pressX) > 10 || Math.abs(e.touches[0].clientY - pressY) > 10) { clearTimeout(pressTimer); pressTimer = null; }
    }, { passive: true });
    root.addEventListener("touchend", function () { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } }, { passive: true });
    root.addEventListener("touchcancel", function () { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } }, { passive: true });
  }
  function onClick(e) {
    const el = actionEl(e.target);
    if (!el) {
      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      let inComposer = false;
      let inSearch = false;
      let node = e.target;
      while (node && node !== root) {
        if (node.classList) {
          if (node.classList.contains("composer")) inComposer = true;
          if (node.classList.contains("search-box") || node.classList.contains("search-results")) inSearch = true;
        }
        node = node.parentElement;
      }
      if (inComposer) return;
      if (inSearch) return;
      if (state.searchOpen) {
        state.searchOpen = false;
        state.searchHits = [];
        state.searchLoading = false;
        render();
        return;
      }
      if (state.msgMenu) {
        state.msgMenu = null;
        render();
      }
      return;
    }
    const action = el.getAttribute("data-action");
    const id = el.getAttribute("data-id");
    const tab = el.getAttribute("data-tab");
    const emoji = el.getAttribute("data-emoji");
    const name = el.getAttribute("data-name");
    const chId = el.getAttribute("data-ch");
    const role = el.getAttribute("data-role");
    const on = el.getAttribute("data-on");
    const page = el.getAttribute("data-page");
    const status = el.getAttribute("data-status");
    const filter = el.getAttribute("data-filter");
    logAction(action, [id && ("id=" + id), tab && ("tab=" + tab), name, emoji, chId && ("ch=" + chId)].filter(Boolean).join(" "));
    const dirOf = function (node) {
      let cur = node;
      while (cur && cur.getAttribute) {
        const d = cur.getAttribute("data-dir");
        if (d) return d;
        cur = cur.parentElement;
      }
      return "";
    };

    if (action && action.indexOf("dev-") === 0) { handleDevAction(action, el); return; }
    if (action && (action === "open-music" || action.indexOf("music-") === 0) && window.SJMusic) { SJMusic.handleAction(action, el, e); return; }
        switch (action) {
      case "auth-tab": {
        const keepPass = fieldValue("authPass");
        const keepPass2 = fieldValue("authPass2");
        state.authTab = tab === "register" ? "register" : "login";
        state.authError = "";
        resetRegWizard();
        render();
        const p1 = document.getElementById("authPass");
        if (p1) p1.value = keepPass;
        const p2 = document.getElementById("authPass2");
        if (p2) p2.value = keepPass2;
        break;
      }
      case "auth-submit":
        doAuthSubmit();
        break;
      case "onboard-level": {
        const lv = Number(el.getAttribute("data-level")) || 0;
        if (!id) return;
        const cur = state.onboardLevels[id] || 0;
        state.onboardLevels[id] = (cur === lv ? 0 : lv);
        render();
        break;
      }
      case "onboard-submit":
        doOnboardSubmit();
        break;
      case "onboard-points-confirm":
        if (state.onboardCountdown > 0) return;
        state.onboarding = "id";
        stopOnboardTimer();
        render();
        break;
      case "onboard-copy-id":
        copyOnboardId();
        break;
      case "onboard-enter":
        finishOnboarding();
        break;
      case "auth-avatar-clear":
        state.authAvatar = "";
        render();
        break;
      case "auth-sig-add":
        syncAuthFields();
        if (state.authSignatures.length >= 10) {
          state.authError = "个性签名最多 10 条";
        } else {
          state.authSignatures.push("");
        }
        render();
        break;
      case "auth-sig-remove": {
        syncAuthFields();
        const idx = Number(id);
        if (idx >= 0 && idx < state.authSignatures.length) {
          state.authSignatures.splice(idx, 1);
        }
        if (!state.authSignatures.length) state.authSignatures = [""];
        render();
        break;
      }
      case "reg-next":
        regNext();
        break;
      case "reg-prev":
        regPrev();
        break;
      case "reg-send-code":
        regSendCode();
        break;
      case "reg-submit":
        regSubmit();
        break;
      case "logout":
        doLogout();
        break;
      case "focus-social-search":
        state.socialTab = "messages";
        render();
        {
          const input = document.getElementById("socialSearch");
          if (input) input.focus();
        }
        break;
      case "social-tab":
        state.socialTab = tab === "messages" ? "messages" : "community";
        renderSocialBody();
        break;
      case "tab-switch":
        if (id === "mini") {
          MiniUI.openCenter();
          break;
        }
        state.mobileTab = id || "social";
        if (id === "game" && (!state.gameBoard || !state.gameBoard.length) && views.mobile) {
          state.gameBoard = views.mobile.initBoard();
          state.gameScore = 0;
        }
        if (id === "music" && views.mobile) views.mobile.startMusicTimer();
        render();
        break;
      case "music-toggle":
        if (views.mobile) views.mobile.musicToggle();
        break;
      case "music-next":
        if (views.mobile) views.mobile.musicNext(1);
        break;
      case "music-prev":
        if (views.mobile) views.mobile.musicNext(-1);
        break;
      case "music-pick":
        if (views.mobile) views.mobile.musicPick(Number(id));
        break;
      case "game-new":
        if (views.mobile) {
          state.gameBoard = views.mobile.initBoard();
          state.gameScore = 0;
          render();
        }
        break;
      case "game-move":
        if (views.mobile && views.mobile.moveGame(dirOf(el))) render();
        break;
      case "pet-act":
        if (views.mobile) views.mobile.petAct(id);
        break;
      case "pet-buy":
        if (views.mobile) views.mobile.petBuy(id);
        break;
      case "pet-use":
        if (views.mobile) views.mobile.petUseItem(id);
        break;
      case "pet-shop":
        state.petShopOpen = !state.petShopOpen;
        render();
        break;

      case "pet-scene":
        if (views.mobile) views.mobile.petSwitchScene(id);
        break;
      case "pet-touch":
        if (views.mobile) views.mobile.petTouch();
        break;
      case "pet-quest":
        if (views.mobile) views.mobile.petClaimQuest();
        break;
      case "pet-zodiac":
        if (views.mobile) views.mobile.petZodiacToggle();
        break;
      case "pet-zodiac-pick":
        if (views.mobile) views.mobile.petZodiacPick(id);
        break;
      case "pet-rename":
        if (views.mobile) views.mobile.petRenameToggle();
        break;
      case "pet-rename-save":
        if (views.mobile) views.mobile.petRenameSubmit();
        break;
      case "open-conv":
        openConv(id);
        break;
      case "open-guild":
        openGuild(id);
        break;
      case "join-community":
        joinCommunity(id);
        break;
      case "leave-guild":
        leaveGuild(id);
        break;
      case "back-social":
        goSocial();
        break;
      case "switch-guild":
        openGuild(id);
        break;
      case "open-channel":
        openChannel(id);
        break;
      case "post-compose": {
        const ch = nowChannel();
        if (!ch || ch.type !== "post") break;
        if (!canPost(currentGuild(), ch)) {
          toast("该发帖组仅管理员可发帖");
          break;
        }
        state.postCompose = true;
        state.postId = null;
        state.postError = "";
        state.postTitle = "";
        state.postContent = "";
        render();
        const t = document.getElementById("postTitleInput");
        if (t) t.focus();
        break;
      }
      case "post-compose-cancel":
        state.postCompose = false;
        state.postError = "";
        render();
        break;
      case "post-submit":
        doPostSubmit();
        break;
      case "post-open":
        state.postId = id;
        state.postCompose = false;
        state.postComment = "";
        render();
        {
          const sc = document.querySelector(".msg-scroll");
          if (sc) sc.scrollTop = 0;
        }
        break;
      case "post-back":
        state.postId = null;
        state.postComment = "";
        render();
        break;
      case "post-like":
        doPostLike(id);
        break;
      case "post-comment":
        doPostComment(id);
        break;
      case "open-sheet":
        state.sheetOpen = true;
        state.drawerOpen = false;
        render();
        break;
      case "close-sheet":
        if (el !== e.target) break;
        state.sheetOpen = false;
        render();
        break;
      case "open-drawer":
        state.drawerOpen = true;
        state.sheetOpen = false;
        render();
        break;
      case "close-drawer":
        if (el !== e.target) break;
        state.drawerOpen = false;
        render();
        break;
      case "toggle-cat":
        state.collapsed[id] = !state.collapsed[id];
        render();
        break;
      case "toggle-announce":
        state.announceOpen = !state.announceOpen;
        render();
        break;
      case "toggle-members":
        state.membersOpen = !state.membersOpen;
        render();
        break;
      case "create-guild":
        state.createOpen = true;
        state.createError = "";
        state.sheetOpen = false;
        render();
        {
          const input = document.getElementById("guildName");
          if (input) input.focus();
        }
        break;
      case "close-create":
        if (el !== e.target && !el.classList.contains("btn")) break;
        state.createOpen = false;
        state.createError = "";
        render();
        break;
      case "create-guild-submit":
        submitCreateGuild();
        break;
      case "create-channel":
        submitCreateChannel();
        break;
      case "close-create-channel":
        if (el !== e.target && !el.classList.contains("btn")) break;
        state.createChannelOpen = false;
        state.createChannelError = "";
        render();
        break;
      case "channel-type":
        state.createChannelType = tab === "voice" ? "voice" : "text";
        state.createChannelError = "";
        render();
        break;
      case "create-channel-submit":
        doCreateChannel();
        break;
      case "open-search":
        state.mobileSearchOpen = true;
        state.searchQuery = "";
        state.searchHits = [];
        state.searchLoading = false;
        render();
        {
          const input = document.getElementById("searchInput");
          if (input) input.focus();
        }
        break;
      case "close-search":
        state.mobileSearchOpen = false;
        state.searchQuery = "";
        state.searchHits = [];
        state.searchLoading = false;
        render();
        break;
      case "jump":
        jumpTo(chId, id);
        break;
      case "profile":
        state.profileId = id;
        state.msgMenu = null;
        loadProfile(id);
        render();
        break;
      case "profile-by-name":
        {
          const g = currentGuild();
          const m = memberByName(g, name);
          if (m) {
            state.profileId = m.id;
            render();
          }
        }
        break;
      case "profile-dm":
        if (state.dmId) {
          const c = convOf(state.dmId);
          if (c && c.peerId) {
            state.profileId = c.peerId;
            loadProfile(c.peerId);
            render();
          }
        }
        break;
      case "close-profile":
        if (el.tagName !== "BUTTON" && closestStop(e.target)) break;
        state.profileId = null;
        render();
        break;
      case "profile-copy-no": {
        const no = String(el.getAttribute("data-no") || "");
        if (no) { const done = function () { toast("深聚号已复制：" + no); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(no).then(done).catch(function () { fallbackCopy(no, done); }); else fallbackCopy(no, done); }
        break;
      }
      case "profile-call":
      case "profile-video":
        toast("通话功能即将上线");
        break;
      case "profile-go-me":
        state.profileId = null;
        if (MODE === "mobile") { state.mobileTab = "me"; }
        render();
        break;
      case "start-dm":
        startDm(id);
        break;
      case "add-friend":
        addFriend(id);
        break;
      case "open-chat-settings":
        if (state.dmId) { state.chatSettingsOpen = true; render(); }
        break;
      case "close-chat-settings":
        if (e.target.closest && e.target.closest(".cs-panel") && !e.target.classList.contains("cs-close")) break;
        state.chatSettingsOpen = false;
        render();
        break;
      case "conv-toggle": {
        const cid = String(el.getAttribute("data-id") || "");
        const field = String(el.getAttribute("data-field") || "");
        if (!cid || !field) break;
        if (field === "specialCare") { toggleSpecialCare(cid); break; }
        const cur = convSettingOf(cid)[field];
        const next = !cur;
        if (field === "muted" && next) {
          const c = convOf(cid);
          if (c && c.peerId && isSpecialCare(c.peerId)) {
            toggleSpecialCare(c.peerId);
            toast("已开启消息免打扰，自动取消特别关心");
          }
        }
        setConvSetting(cid, field, next);
        break;
      }
      case "conv-clear":
        clearCurrentConvChat();
        break;
      case "conv-find":
        state.chatSettingsOpen = false;
        state.mobileSearchOpen = true;
        state.searchQuery = "";
        state.searchHits = [];
        state.searchLoading = false;
        render();
        { const input = document.getElementById("searchInput"); if (input) input.focus(); }
        break;
      case "conv-bg":
        cycleConvBg();
        break;
      case "start-group":
        state.chatSettingsOpen = false;
        state.createOpen = true;
        state.createError = "";
        render();
        toast("创建社区后可邀请该好友加入群聊");
        break;
      case "open-friend-settings":
        state.friendSettingsOpen = true;
        loadProfile(id);
        render();
        break;
      case "close-friend-settings":
        if (e.target.closest && e.target.closest(".cs-panel") && !e.target.classList.contains("cs-close")) break;
        state.friendSettingsOpen = false;
        render();
        break;
      case "fs-toggle": {
        const uid = el.getAttribute("data-id");
        const field = el.getAttribute("data-field");
        if (!uid || !field) break;
        const cur = !!friendSettingOf(uid)[field];
        setFriendSetting(uid, field, !cur);
        break;
      }
      case "fs-perm": {
        const chatOnly = el.getAttribute("data-val") === "1";
        setFriendSetting(state.profileId, "chatOnly", chatOnly);
        break;
      }
      case "fs-remark": {
        const cur = (friendSettingOf(state.profileId).remark) || "";
        const v = prompt("设置备注名（最多 20 字）", cur);
        if (v == null) break;
        setFriendSetting(state.profileId, "remark", String(v).trim().slice(0, 20));
        break;
      }
      case "fs-group": {
        const cur = (friendSettingOf(state.profileId).group) || "";
        const v = prompt("设置分组（留空取消分组）\n已有：" + (state.friendGroups || []).join("、"), cur);
        if (v == null) break;
        setFriendSetting(state.profileId, "group", String(v).trim().slice(0, 20));
        break;
      }
      case "fs-mute": {
        const uid = el.getAttribute("data-id");
        const c = dmConvOfPeer(uid);
        if (!c) { toast("暂无会话，无法设置免打扰"); break; }
        const cur = !!convSettingOf(c.id).muted;
        if (!cur && isSpecialCare(uid)) { toggleSpecialCare(uid); toast("已开启免打扰，自动取消特别关心"); }
        setConvSetting(c.id, "muted", !cur);
        break;
      }
      case "fs-care": {
        toggleSpecialCare(el.getAttribute("data-id"));
        break;
      }
      case "fs-intimate-req": {
        const uid = state.profileId;
        const map = { "1": "情侣", "2": "闺蜜", "3": "基友", "4": "死党" };
        const v = prompt("选择亲密关系（输入数字）：\n1 情侣\n2 闺蜜\n3 基友\n4 死党", "1");
        if (v == null) break;
        const type = map[String(v).trim()];
        if (!type) { toast("选择无效"); break; }
        api("POST", "/api/intimate/request", { userId: uid, type: type }).then(function () { toast("已发起申请，等待对方确认"); render(); }).catch(function (e) { toast(e.message); });
        break;
      }
      case "fs-intimate-resp": {
        const uid = state.profileId;
        const accept = el.getAttribute("data-accept") === "1";
        api("POST", "/api/intimate/respond", { userId: uid, accept: accept }).then(function (d) {
          if (d) { if (d.friendSettings) state.friendSettings = d.friendSettings; if (d.intimateIncoming) state.intimateIncoming = d.intimateIncoming; if (d.intimateOutgoing) state.intimateOutgoing = d.intimateOutgoing; }
          render();
          toast(accept ? "已同意亲密关系" : "已拒绝");
        }).catch(function (e) { toast(e.message); });
        break;
      }
      case "fs-intimate-cancel": {
        if (!confirm("确定解除亲密关系？")) break;
        api("POST", "/api/intimate/cancel", { userId: state.profileId }).then(function (d) { if (d && d.friendSettings) state.friendSettings = d.friendSettings; render(); toast("已解除"); }).catch(function (e) { toast(e.message); });
        break;
      }
      case "fs-blacklist": {
        const uid = el.getAttribute("data-id");
        const on = (state.blacklist || []).indexOf(uid) < 0;
        if (on && !confirm("加入黑名单后，对方将无法给你发消息、看你的资料、加你为好友。确定？")) break;
        api("POST", "/api/blacklist", { userId: uid, on: on }).then(function (d) {
          if (d) { state.blacklist = d.blacklist || []; if (d.specialCare) state.specialCare = d.specialCare; }
          render(); toast(on ? "已加入黑名单" : "已移出黑名单");
        }).catch(function (e) { toast(e.message); });
        break;
      }
      case "fs-delete": {
        const uid = el.getAttribute("data-id");
        if (!confirm("确定删除该好友？")) break;
        const clearChat = confirm("是否同时清空与该好友的聊天记录？");
        api("POST", "/api/friends/" + encodeURIComponent(uid) + "/delete", { clearChat: clearChat }).then(function () {
          if (state.profileCache[uid]) state.profileCache[uid].friendLevel = 0;
          if (state.user && state.user.friendLevels) delete state.user.friendLevels[uid];
          state.friendSettingsOpen = false;
          state.profileId = null;
          render(); toast("已删除好友");
        }).catch(function (e) { toast(e.message); });
        break;
      }
      case "fs-report": {
        const uid = el.getAttribute("data-id");
        const reason = prompt("请填写举报理由", "");
        if (reason == null) break;
        if (!String(reason).trim()) { toast("请填写理由"); break; }
        api("POST", "/api/report", { userId: uid, reason: reason }).then(function () { toast("举报已提交，感谢反馈"); }).catch(function (e) { toast(e.message); });
        break;
      }
      case "conv-quick-toggle": {
        const cid = String(el.getAttribute("data-id") || "");
        const field = String(el.getAttribute("data-field") || "");
        if (!cid || !field) break;
        if (field === "muted" && !convSettingOf(cid).muted) {
          const c = convOf(cid);
          if (c && c.peerId && isSpecialCare(c.peerId)) { toggleSpecialCare(c.peerId); toast("已开启消息免打扰，自动取消特别关心"); }
        }
        const cur = !!convSettingOf(cid)[field];
        setConvSetting(cid, field, !cur);
        state.convQuickMenu = null;
        render();
        break;
      }
      case "conv-quick-clear": {
        const cid = String(el.getAttribute("data-id") || "");
        if (!cid) break;
        clearConvChat(cid);
        break;
      }
      case "close-conv-quick":
        if (Date.now() - quickOpenedTs < 450) break;
        if (e.target.closest && e.target.closest(".cq-card") && !e.target.classList.contains("cq-cancel")) break;
        state.convQuickMenu = null;
        render();
        break;
      case "msg-menu":
        if (MODE !== "mobile") break;
        state.msgMenu = state.msgMenu === id ? null : id;
        render();
        break;
      case "reply":
        state.msgMenu = null;
        startReply(id);
        break;
      case "edit":
        state.msgMenu = null;
        startEdit(id);
        break;
      case "delete":
        state.msgMenu = null;
        deleteMsg(id);
        break;
      case "cancel-edit":
        {
          const key = targetKey();
          state.editing = null;
          if (key) state.drafts[key] = "";
          render();
        }
        break;
      case "cancel-reply":
        state.replyTo = null;
        render();
        break;
      case "react-open":
        state.reactTarget = state.reactTarget === id ? null : id;
        render();
        break;
      case "react-close":
        state.reactTarget = null;
        render();
        break;
      case "react-toggle":
        toggleReact(id, emoji);
        break;
      case "emoji-toggle":
        state.emojiOpen = !state.emojiOpen;
        state.mentionOpen = false;
        render();
        break;
      case "insert-emoji":
        state.emojiOpen = false;
        insertText(emoji);
        break;
      case "mention-open":
        state.mentionOpen = !state.mentionOpen;
        state.emojiOpen = false;
        render();
        break;
      case "insert-mention":
        state.mentionOpen = false;
        insertText("@" + name + " ");
        break;
      case "send":
        doSend();
        break;
      case "voice-join":
        joinVoice(id);
        break;
      case "voice-leave":
        leaveVoice(id);
        break;
      case "open-admin":
        openAdmin(id);
        break;
      case "close-admin":
        closeAdmin();
        break;
      case "open-sys":
        openSys();
        break;
      case "open-wallet":
        openWallet();
        break;
      case "wallet-close":
        closeWallet();
        break;
      case "wallet-open-modal": {
        const titles = { setPay: state.wallet.paySet ? "修改支付密码" : "设置支付密码", transfer: "积分转账", recharge: "管理员充值/扣减" };
        state.walletModal = { type: id, title: titles[id] || "" };
        render();
        break;
      }
      case "wallet-modal-close":
        if (el !== e.target && closestStop(e.target)) break;
        state.walletModal = null;
        render();
        break;
      case "wallet-set-pay": {
        const lp = document.getElementById("wLoginPwd");
        const pp = document.getElementById("wPayPwd");
        const lv = lp ? lp.value : "";
        const pv = pp ? pp.value : "";
        if (!lv) { toast("请输入登录密码"); break; }
        if (!/^\d{6}$/.test(pv)) { toast("支付密码需为 6 位数字"); break; }
        api("POST", "/api/wallet/pay-password", { password: lv, payPassword: pv }).then(function () {
          state.walletModal = null;
          toast("支付密码设置成功");
          loadWallet();
        }).catch(function (e) { toast(e.message); });
        break;
      }
      case "wallet-transfer": {
        const toEl = document.getElementById("wTo");
        const amtEl = document.getElementById("wAmount");
        const noteEl = document.getElementById("wNote");
        const ppEl = document.getElementById("wPayPwd2");
        const to = toEl ? toEl.value.trim() : "";
        const amount = Number(amtEl ? amtEl.value : 0);
        const note = noteEl ? noteEl.value : "";
        const pp = ppEl ? ppEl.value : "";
        if (!to) { toast("请输入收款方"); break; }
        if (!(amount >= 0.01)) { toast("转账金额至少为 0.01 积分"); break; }
        if (!/^\d{6}$/.test(pp)) { toast("请输入 6 位支付密码"); break; }
        api("POST", "/api/wallet/transfer", { to: to, amount: Math.round(amount * 100) / 100, note: note, payPassword: pp }).then(function () {
          state.walletModal = null;
          toast("转账成功");
          loadWallet();
        }).catch(function (e) { toast(e.message); });
        break;
      }
      case "wallet-recharge": {
        const toEl = document.getElementById("wReTo");
        const amtEl = document.getElementById("wReAmount");
        const reEl = document.getElementById("wReReason");
        const to = toEl ? toEl.value.trim() : "";
        const amount = Number(amtEl ? amtEl.value : 0);
        const reason = reEl ? reEl.value : "";
        if (!to) { toast("请输入目标用户"); break; }
        if (!Number.isFinite(amount) || amount === 0) { toast("积分数量不合法"); break; }
        api("POST", "/api/sys-admin/users/" + encodeURIComponent(to) + "/recharge", { amount: amount, reason: reason }).then(function () {
          state.walletModal = null;
          toast("已处理");
          loadWallet();
        }).catch(function (e) { toast(e.message); });
        break;
      }
      case "wallet-set-paymethod": {
        api("POST", "/api/pay/methods", { method: id }).then(function (pd) {
          state.wallet.payMethods = (pd && pd.methods) || state.wallet.payMethods;
          state.wallet.defaultPayMethod = (pd && pd.defaultMethod) || state.wallet.defaultPayMethod;
          toast("已设为默认支付方式");
          render();
        }).catch(function (e) { toast(e.message); });
        break;
      }
      case "dm-transfer-open":
      case "dm-redpacket-open": {
        if (!state.dmId) { toast("请先打开私聊"); break; }
        const c = convOf(state.dmId);
        if (!c) { toast("会话不存在"); break; }
        if (state.user && state.user.paySet === false) { toast("请先到钱包设置支付密码"); openWallet(); break; }
        state.dmPay = { type: action === "dm-transfer-open" ? "transfer" : "redpacket", dmId: state.dmId, peerId: c.peerId, peerName: c.name };
        render();
        break;
      }
      case "dmp-close":
        if (el !== e.target && closestStop(e.target)) break;
        state.dmPay = null;
        render();
        break;
      case "dmp-submit": {
        const m = state.dmPay;
        if (!m) break;
        const amtEl = document.getElementById("dmpAmount");
        const noteEl = document.getElementById("dmpNote");
        const payEl = document.getElementById("dmpPay");
        const amt = Math.floor(Number(amtEl ? amtEl.value : 0) || 0);
        const note = noteEl ? noteEl.value : "";
        const pay = payEl ? payEl.value : "";
        if (!(amt >= 1)) { toast("金额至少为 1 积分"); break; }
        if (!/^\d{6}$/.test(pay)) { toast("请输入 6 位支付密码"); break; }
        const url = m.type === "transfer" ? "/api/dm/" + encodeURIComponent(m.dmId) + "/transfer" : "/api/dm/" + encodeURIComponent(m.dmId) + "/redpacket";
        api("POST", url, { amount: amt, note: note, payPassword: pay }).then(function (data) {
          state.dmPay = null;
          if (data.message) messagesOf(targetKey()).push(data.message);
          if (state.user) state.user.points = data.balance;
          scrollBottom = true;
          render();
          refreshConvs();
          toast(m.type === "transfer" ? "转账成功" : "红包已发出");
        }).catch(function (e) { toast(e.message); });
        break;
      }
      case "redpacket-claim": {
        api("POST", "/api/dm/redpacket/" + encodeURIComponent(id) + "/claim", {}).then(function (data) {
          const list = messagesOf(targetKey());
          const idx = list.findIndex(function (x) { return x.id === id; });
          if (idx >= 0 && data.message) list[idx] = data.message;
          if (state.user) state.user.points = data.balance;
          render();
          const got = (data.message && data.message.meta && data.message.meta.amount) || "";
          toast("领取成功" + (got ? (" +" + got + " 积分") : ""));
        }).catch(function (e) { toast(e.message); });
        break;
      }
      case "close-sys":
        closeSys();
        break;
      case "sys-tab":
        sysSwitchTab(tab);
        break;
      case "sys-reload":
        state.sysError = "";
        state.sysLoading = true;
        render();
        if (state.sysTab === "overview") loadSysDashboard();
        else if (state.sysTab === "users") loadSysUsers();
        else if (state.sysTab === "guilds") loadSysGuilds();
        else if (state.sysTab === "messages") loadSysMessages();
        else if (state.sysTab === "posts") loadSysPosts();
        else if (state.sysTab === "logs") loadSysLogs();
        else if (state.sysTab === "settings") loadSysSettings();
        else if (state.sysTab === "dev") loadSysDev();
        else if (state.sysTab === "behavior") loadSysBehavior();
        else if (state.sysTab === "recording") loadSysRecording();
        break;
      case "sys-users-search": {
        const qEl = document.getElementById("sysUserQ");
        state.sysUsers.q = qEl ? qEl.value.trim() : "";
        loadSysUsers(1);
        break;
      }
      case "sys-users-page":
        if (page) loadSysUsers(Number(page));
        break;
      case "sys-dev-cap-filter": {
        const st = el.getAttribute("data-status") || "all";
        if (state.sysDev) state.sysDev.capFilter = st;
        loadSysDev();
        break;
      }
      case "sys-dev-cap-approve":
      case "sys-dev-cap-reject": {
        if (!id) break;
        const act = action === "sys-dev-cap-approve" ? "approve" : "reject";
        let note = prompt(act === "approve" ? "通过该能力申请？可填写备注（选填）" : "驳回该能力申请？可填写原因（选填）", "");
        if (note === null) break;
        note = note || "";
        api("POST", "/api/sys-admin/dev/capabilities/" + encodeURIComponent(id) + "/" + act, { note: note }).then(function () {
          toast(act === "approve" ? "已通过" : "已驳回");
          loadSysDev();
        }).catch(function (e) { toast(e.message); });
        break;
      }
      case "sys-dev-search": {
        const qEl = document.getElementById("sysDevQ");
        if (state.sysDev) state.sysDev.devQ = qEl ? qEl.value.trim() : "";
        loadSysDev();
        break;
      }      case "sys-set-root":
        if (!id) break;
        api("POST", "/api/sys-admin/users/role", { userId: id, isRoot: on === "1" }).then(function () {
          toast(on === "1" ? "已设为系统管理员" : "已取消系统管理员");
          loadSysUsers();
          loadSysDashboard();
        }).catch(function (e) { toast(e.message); });
        break;
      case "sys-ban":
        if (!id) break;
        api("POST", "/api/sys-admin/users/ban", { userId: id, banned: on === "1" }).then(function () {
          toast(on === "1" ? "已封禁该用户" : "已解封该用户");
          loadSysUsers();
        }).catch(function (e) { toast(e.message); });
        break;
      case "sys-disband":
        adminAsk("解散社区", "确定要解散「" + (name || "该社区") + "」？此操作将移除全部成员、分组与内容，且无法恢复。", "", function () {
          api("POST", "/api/sys-admin/guilds/disband", { guildId: id }).then(function () {
            toast("已解散社区");
            loadSysGuilds();
            loadSysDashboard();
          }).catch(function (e) { toast(e.message); });
        });
        break;
      case "sys-logs-page":
        if (page) loadSysLogs(Number(page));
        break;
      case "sys-users-filter":
        state.sysUsers.filter = filter || "all";
        loadSysUsers(1);
        break;
      case "sys-user-detail":
        if (id) loadSysUserDetail(id);
        break;
      case "sys-guilds-search": {
        const qEl = document.getElementById("sysGuildQ");
        state.sysGuilds.q = qEl ? qEl.value.trim() : "";
        loadSysGuilds(1);
        break;
      }
      case "sys-guilds-page":
        if (page) loadSysGuilds(Number(page));
        break;
      case "sys-guild-detail":
        if (id) loadSysGuildDetail(id);
        break;
      case "sys-messages-search": {
        const qEl = document.getElementById("sysMsgQ");
        const dEl = document.getElementById("sysMsgDate");
        state.sysMessages.q = qEl ? qEl.value.trim() : "";
        state.sysMessages.date = dEl ? dEl.value : "";
        loadSysMessages(1);
        break;
      }
      case "sys-messages-page":
        if (page) loadSysMessages(Number(page));
        break;
      case "sys-msg-del":
        if (!id) break;
        adminAsk("删除消息", "确定删除这条消息？此操作不可恢复。", "", function () {
          api("DELETE", "/api/sys-admin/messages/" + id).then(function () {
            toast("已删除消息");
            loadSysMessages();
          }).catch(function (e) { toast(e.message); });
        });
        break;
      case "sys-posts-search": {
        const qEl = document.getElementById("sysPostQ");
        state.sysPosts.q = qEl ? qEl.value.trim() : "";
        loadSysPosts(1);
        break;
      }
      case "sys-posts-filter":
        state.sysPosts.status = filter || "";
        loadSysPosts(1);
        break;
      case "sys-posts-page":
        if (page) loadSysPosts(Number(page));
        break;
      case "sys-post-pin":
        if (id) api("PUT", "/api/sys-admin/posts/" + id + "/pin").then(function () { toast("操作成功"); loadSysPosts(); }).catch(function (e) { toast(e.message); });
        break;
      case "sys-post-essence":
        if (id) api("PUT", "/api/sys-admin/posts/" + id + "/essence").then(function () { toast("操作成功"); loadSysPosts(); }).catch(function (e) { toast(e.message); });
        break;
      case "sys-post-status":
        if (!id || !status) break;
        api("PUT", "/api/sys-admin/posts/" + id + "/status", { status: status }).then(function () {
          toast(status === "deleted" ? "已删除帖子" : "已恢复帖子");
          loadSysPosts();
        }).catch(function (e) { toast(e.message); });
        break;
      case "sys-logs-search": {
        const qEl = document.getElementById("sysLogQ");
        state.sysLogs.q = qEl ? qEl.value.trim() : "";
        loadSysLogs(1);
        break;
      }
      case "sys-behavior-search": {
        const qEl = document.getElementById("sysBehQ");
        state.sysBehavior.q = qEl ? qEl.value.trim() : "";
        loadSysBehavior(1);
        break;
      }
      case "sys-behavior-page":
        if (page) loadSysBehavior(Number(page));
        break;
      case "sys-rec-search": {
        const qEl = document.getElementById("sysRecQ");
        state.sysRecording.q = qEl ? qEl.value.trim() : "";
        loadSysRecording(1);
        break;
      }
      case "sys-rec-page":
        if (page) loadSysRecording(Number(page));
        break;
      case "sys-rec-play": {
        const rec = (state.sysRecording.list || []).find(function (r) { return r.id === id; });
        if (rec) { state.sysModal = { type: "rec-play", rec: rec }; render(); }
        break;
      }
      case "sys-rec-download":
        if (id) window.location.href = "/api/sys-admin/recordings/" + encodeURIComponent(id) + "/download";
        break;
      case "sys-modal-close":
        closeSysModal();
        break;
      case "sys-settings-save": {
        const siteEl = document.getElementById("cfgSiteName");
        const annEl = document.getElementById("cfgAnnouncement");
        const regEl = document.getElementById("cfgRegOpen");
        const cgEl = document.getElementById("cfgCreateGuild");
        api("POST", "/api/sys-admin/settings", {
          siteName: siteEl ? siteEl.value : "",
          announcement: annEl ? annEl.value : "",
          registrationOpen: regEl ? regEl.checked : true,
          allowCreateGuild: cgEl ? cgEl.checked : true
        }).then(function () { toast("设置已保存"); loadSysSettings(); }).catch(function (e) { toast(e.message); });
        break;
      }
      case "admin-tab":
        adminSwitchTab(tab);
        break;
      case "admin-reload":
        state.adminError = "";
        state.adminLoading = true;
        render();
        loadAdminDashboard();
        break;
      case "admin-members-search": {
        const qEl = document.getElementById("adminMemberQ");
        const rEl = document.getElementById("adminMemberRole");
        state.adminMembers.q = qEl ? qEl.value.trim() : "";
        state.adminMembers.role = rEl ? rEl.value : "";
        loadAdminMembers(1);
        break;
      }
      case "admin-members-page":
        if (page) loadAdminMembers(Number(page));
        break;
      case "admin-set-role":
        if (!id || !role) break;
        api("PUT", "/api/community-admin/members/" + id + "/role", { communityId: state.adminGuildId, role: role }).then(function () {
          toast(role === "admin" ? "已设为管理员" : "已取消管理员");
          loadAdminMembers();
        }).catch(function (e) { toast(e.message); });
        break;
      case "admin-kick":
        adminAsk("踢出成员", "确定将「" + (name || "该成员") + "」踢出社区？此操作会记录到操作日志。", "", function () {
          api("DELETE", "/api/community-admin/members/" + id + "?communityId=" + encodeURIComponent(state.adminGuildId)).then(function () {
            toast("已踢出成员");
            loadAdminMembers();
          }).catch(function (e) { toast(e.message); });
        });
        break;
      case "admin-pick-disc":
        state.adminDiscGroupId = id;
        state.adminMessages.q = "";
        state.adminMessages.date = "";
        loadAdminMessages(1);
        break;
      case "admin-msg-search": {
        const qEl = document.getElementById("adminMsgQ");
        const dEl = document.getElementById("adminMsgDate");
        state.adminMessages.q = qEl ? qEl.value.trim() : "";
        state.adminMessages.date = dEl ? dEl.value : "";
        loadAdminMessages(1);
        break;
      }
      case "admin-msg-page":
        if (page) loadAdminMessages(Number(page));
        break;
      case "admin-mute-all":
        api("PUT", "/api/community-admin/groups/" + id + "/mute", { all: on === "1" }).then(function () {
          toast(on === "1" ? "已开启全员禁言" : "已解除全员禁言");
          loadAdminGroups().then(function () { loadAdminMessages(); });
        }).catch(function (e) { toast(e.message); });
        break;
      case "admin-ban":
        api("PUT", "/api/community-admin/groups/" + chId + "/ban", { userId: id, banned: on === "1" }).then(function () {
          toast(on === "1" ? "已禁言该成员" : "已解除禁言");
          loadAdminMessages();
        }).catch(function (e) { toast(e.message); });
        break;
      case "admin-del-msg":
        adminAsk("删除消息", "确定删除这条消息？该操作不可撤销。", "", function () {
          api("DELETE", "/api/community-admin/messages/" + id, { communityId: state.adminGuildId }).then(function () {
            toast("消息已删除");
            loadAdminMessages();
          }).catch(function (e) { toast(e.message); });
        });
        break;
      case "admin-delete-group":
        adminAsk("删除分组", "确定删除「" + (name || "该分组") + "」？分组内全部内容将一并清除。", "", function () {
          api("DELETE", "/api/community-admin/groups/" + id).then(function () {
            toast("分组已删除");
            if (state.adminTab === "discussion") state.adminDiscGroupId = null;
            if (state.adminTab === "post") state.adminPostGroupId = null;
            loadAdminGroups();
          }).catch(function (e) { toast(e.message); });
        });
        break;
      case "admin-edit-group": {
        const grp = state.adminGroups.find(function (x) { return x.id === id; });
        if (!grp) break;
        state.adminError = "";
        state.adminForm = {
          kind: "group",
          id: grp.id,
          type: grp.type,
          name: grp.name,
          topic: grp.topic,
          announcement: grp.announcement,
          memberLimit: grp.memberLimit,
          allowInvite: grp.allowInvite,
          postPermission: grp.postPermission || "all",
          sensitiveWords: (grp.sensitiveWords || []).join("\n")
        };
        render();
        break;
      }
      case "admin-form-cancel":
        if (el !== e.target && !el.classList.contains("btn")) break;
        state.adminForm = null;
        state.adminError = "";
        render();
        break;
      case "admin-form-save":
        adminSaveGroup();
        break;
      case "admin-pick-post":
        state.adminPostGroupId = id;
        state.adminPosts.q = "";
        state.adminPosts.status = "";
        loadAdminPosts(1);
        break;
      case "admin-post-search": {
        const qEl = document.getElementById("adminPostQ");
        const sEl = document.getElementById("adminPostStatus");
        state.adminPosts.q = qEl ? qEl.value.trim() : "";
        state.adminPosts.status = sEl ? sEl.value : "";
        loadAdminPosts(1);
        break;
      }
      case "admin-post-page":
        if (page) loadAdminPosts(Number(page));
        break;
      case "admin-pin":
        api("PUT", "/api/community-admin/posts/" + id + "/pin", { communityId: state.adminGuildId, isPinned: on === "1" }).then(function () {
          toast(on === "1" ? "已置顶" : "已取消置顶");
          loadAdminPosts();
        }).catch(function (e) { toast(e.message); });
        break;
      case "admin-essence":
        api("PUT", "/api/community-admin/posts/" + id + "/essence", { communityId: state.adminGuildId, isEssence: on === "1" }).then(function () {
          toast(on === "1" ? "已加精" : "已取消加精");
          loadAdminPosts();
        }).catch(function (e) { toast(e.message); });
        break;
      case "admin-post-status":
        if (!id || !status) break;
        if (status === "deleted") {
          adminAsk("删除帖子", "确定删除「" + (name || "该帖子") + "」？", "", function () {
            api("PUT", "/api/community-admin/posts/" + id + "/status", { communityId: state.adminGuildId, status: status }).then(function () {
              toast("帖子已删除");
              loadAdminPosts();
            }).catch(function (e) { toast(e.message); });
          });
          break;
        }
        api("PUT", "/api/community-admin/posts/" + id + "/status", { communityId: state.adminGuildId, status: status }).then(function () {
          toast("已通过审核");
          loadAdminPosts();
        }).catch(function (e) { toast(e.message); });
        break;
      case "admin-comments":
        loadAdminComments(id);
        break;
      case "admin-comments-close":
        if (el !== e.target && !el.classList.contains("btn")) break;
        state.adminComments = null;
        render();
        break;
      case "admin-fold-comment":
        if (!state.adminComments) break;
        api("PUT", "/api/community-admin/comments/" + id, { communityId: state.adminGuildId, postId: state.adminComments.postId, folded: on === "1" }).then(function () {
          toast(on === "1" ? "已折叠" : "已展开");
          loadAdminComments(state.adminComments.postId);
        }).catch(function (e) { toast(e.message); });
        break;
      case "admin-del-comment":
        if (!state.adminComments) break;
        adminAsk("删除评论", "确定删除该评论？", "", function () {
          api("DELETE", "/api/community-admin/comments/" + id, { communityId: state.adminGuildId, postId: state.adminComments.postId }).then(function () {
            toast("评论已删除");
            loadAdminComments(state.adminComments.postId);
          }).catch(function (e) { toast(e.message); });
        });
        break;
      case "admin-log-search": {
        const qEl = document.getElementById("adminLogQ");
        state.adminLogs.q = qEl ? qEl.value.trim() : "";
        loadAdminLogs(1);
        break;
      }
      case "admin-log-page":
        if (page) loadAdminLogs(Number(page));
        break;
      case "admin-save-settings":
        adminSaveSettings();
        break;
      case "admin-regen-invite":
        adminAsk("重新生成邀请码", "旧邀请码将立即失效，确定继续？", "", function () {
          api("PUT", adminBase(), { inviteCode: true }).then(function () {
            toast("邀请码已更新");
            loadAdminDashboard();
          }).catch(function (e) { toast(e.message); });
        });
        break;
      case "admin-disband":
        adminAsk("解散社区", "解散后，全部成员、分组与内容都将被清除，且无法恢复。", name || "", function (confirmName) {
          api("POST", "/api/community-admin/" + state.adminGuildId + "/disband", { confirmName: confirmName || "" }).then(function () {
            const oldId = state.adminGuildId;
            state.adminOpen = false;
            state.adminDashboard = null;
            state.adminGuildId = null;
            state.adminConfirm = null;
            state.adminForm = null;
            state.adminComments = null;
            disposeAdminCharts();
            state.guilds = state.guilds.filter(function (x) { return x.id !== oldId; });
            state.adminOf = (state.adminOf || []).filter(function (x) { return x.id !== oldId; });
            const g = state.guilds[0] || null;
            const ch = g ? firstTextChannel(g) : null;
            state.guildId = g ? g.id : null;
            state.channelId = ch ? ch.id : null;
            state.dmId = null;
            state.screen = MODE === "mobile" ? "social" : "channel";
            toast("社区已解散");
            render();
            refreshConvs().then(function () { render(); });
          }).catch(function (e) { toast(e.message); });
        });
        break;
      case "admin-confirm-cancel":
        state.adminConfirm = null;
        render();
        break;
      case "admin-confirm-ok": {
        const c = state.adminConfirm;
        if (!c) break;
        let confirmName = "";
        if (c.needName) {
          const input = document.getElementById("admConfirmName");
          confirmName = input ? input.value.trim() : "";
          if (confirmName !== c.needName) {
            toast("请输入「" + c.needName + "」以确认操作");
            break;
          }
        }
        state.adminConfirm = null;
        render();
        if (typeof c.run === "function") c.run(confirmName);
        break;
      }
      default:
        break;
    }
  }

  function adminSearchMembers() {
    const qEl = document.getElementById("adminMemberQ");
    const rEl = document.getElementById("adminMemberRole");
    state.adminMembers.q = qEl ? qEl.value.trim() : "";
    state.adminMembers.role = rEl ? rEl.value : "";
    loadAdminMembers(1);
  }

  function adminSearchMessages() {
    const qEl = document.getElementById("adminMsgQ");
    const dEl = document.getElementById("adminMsgDate");
    state.adminMessages.q = qEl ? qEl.value.trim() : "";
    state.adminMessages.date = dEl ? dEl.value : "";
    loadAdminMessages(1);
  }

  function adminSearchPosts() {
    const qEl = document.getElementById("adminPostQ");
    const sEl = document.getElementById("adminPostStatus");
    state.adminPosts.q = qEl ? qEl.value.trim() : "";
    state.adminPosts.status = sEl ? sEl.value : "";
    loadAdminPosts(1);
  }

  function adminSearchLogs() {
    const qEl = document.getElementById("adminLogQ");
    state.adminLogs.q = qEl ? qEl.value.trim() : "";
    loadAdminLogs(1);
  }

  function scheduleSearch() {
    clearTimeout(state.searchTimer);
    state.searchTimer = setTimeout(function () {
      state.searchTimer = null;
      runSearch();
    }, 320);
  }

  function onInput(e) {
    const t = e.target;
    if (!t) return;
    const id = t.id || "";

    if (id === "authUser") {
      state.authUsername = t.value;
      return;
    }
    if (id === "authNick") {
      state.authNickname = t.value;
      if (!state.authAvatar) {
        const prev = document.querySelector(".avatar-initials");
        if (prev) prev.textContent = (t.value.trim() || "?").slice(0, 1);
      }
      return;
    }
    if (id === "authPass") { state.regPassword = t.value; return; }
    if (id === "authPass2") { state.regPassword2 = t.value; return; }
    if (id === "regCodeInput") { state.regCodeInput = t.value; return; }
    if (t.classList && t.classList.contains("auth-sig-input")) {
      const idx = Number(t.getAttribute("data-sig"));
      if (idx >= 0 && idx < state.authSignatures.length) state.authSignatures[idx] = t.value;
      const row = t.parentElement;
      const count = row ? row.querySelector(".auth-sig-count") : null;
      if (count) count.textContent = t.value.length + "/100";
      return;
    }
    if (id === "composerInput") {
      const key = targetKey();
      if (key) state.drafts[key] = t.value;
      syncComposer();
      autoGrow(t);
      return;
    }
    if (id === "searchInput") {
      state.searchQuery = t.value;
      if (!state.mobileSearchOpen) state.searchOpen = true;
      scheduleSearch();
      return;
    }
    if (id === "socialSearch") {
      state.socialQuery = t.value;
      const caret = t.selectionStart;
      renderSocialBody();
      const el = document.getElementById("socialSearch");
      if (el) {
        el.focus();
        if (typeof caret === "number") {
          try { el.setSelectionRange(caret, caret); } catch (err) {}
        }
      }
      return;
    }
    if (id === "postTitleInput") {
      state.postTitle = t.value;
      return;
    }
    if (id === "postContentInput") {
      state.postContent = t.value;
      return;
    }
    if (id === "postCommentInput") {
      state.postComment = t.value;
      return;
    }
    if (id === "petRenameInput") {
      if (views.mobile) views.mobile.petRenameInput(t.value);
      return;
    }
    if (id === "onboardSearch") {
      state.onboardQuery = t.value;
      render();
      return;
    }
  }

  function onKeydown(e) {
    const t = e.target;
    const id = (t && t.id) || "";

    if (MODE === "mobile" && state.user && state.mobileTab === "game" && !isTyping()) {
      const gameDir = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", w: "up", s: "down", a: "left", d: "right" }[e.key];
      if (gameDir) {
        e.preventDefault();
        if (views.mobile && views.mobile.moveGame(gameDir)) render();
        return;
      }
    }

    if (e.key === "Escape") {
      if (state.sysOpen) {
        if (state.adminConfirm) {
          state.adminConfirm = null;
          render();
          return;
        }
        closeSys();
        return;
      }
      if (state.adminOpen) {
        if (state.adminConfirm) {
          state.adminConfirm = null;
          render();
          return;
        }
        if (state.adminForm) {
          state.adminForm = null;
          state.adminError = "";
          render();
          return;
        }
        if (state.adminComments) {
          state.adminComments = null;
          render();
          return;
        }
        return;
      }
      if (state.createOpen) {
        state.createOpen = false;
        state.createError = "";
        render();
        return;
      }
      if (state.createChannelOpen) {
        state.createChannelOpen = false;
        state.createChannelError = "";
        render();
        return;
      }
      if (state.emojiOpen) {
        state.emojiOpen = false;
        render();
        return;
      }
      if (state.mentionOpen) {
        state.mentionOpen = false;
        render();
        return;
      }
      if (state.mobileSearchOpen) {
        state.mobileSearchOpen = false;
        state.searchQuery = "";
        state.searchHits = [];
        state.searchLoading = false;
        render();
        return;
      }
      if (state.searchOpen) {
        state.searchOpen = false;
        state.searchHits = [];
        state.searchLoading = false;
        render();
        return;
      }
      if (state.profileId) {
        state.profileId = null;
        render();
        return;
      }
      if (state.reactTarget) {
        state.reactTarget = null;
        render();
        return;
      }
      if (state.msgMenu) {
        state.msgMenu = null;
        render();
        return;
      }
      if (state.sheetOpen) {
        state.sheetOpen = false;
        render();
        return;
      }
      if (state.drawerOpen) {
        state.drawerOpen = false;
        render();
        return;
      }
      if (state.editing) {
        const key = targetKey();
        state.editing = null;
        if (key) state.drafts[key] = "";
        render();
        return;
      }
      if (state.replyTo) {
        state.replyTo = null;
        render();
        return;
      }
      return;
    }

    if (e.key !== "Enter") return;

    if (id === "composerInput") {
      if (e.shiftKey) return;
      e.preventDefault();
      doSend();
      return;
    }
    if (id === "postCommentInput") {
      e.preventDefault();
      if (state.postId) doPostComment(state.postId);
      return;
    }
    if (id === "admConfirmName") {
      e.preventDefault();
      if (state.adminConfirm) {
        const okBtn = document.querySelector('[data-action="admin-confirm-ok"]');
        if (okBtn) okBtn.click();
      }
      return;
    }
    if (id === "adminMemberQ") {
      e.preventDefault();
      adminSearchMembers();
      return;
    }
    if (id === "adminMsgQ" || id === "adminMsgDate") {
      e.preventDefault();
      adminSearchMessages();
      return;
    }
    if (id === "adminPostQ") {
      e.preventDefault();
      adminSearchPosts();
      return;
    }
    if (id === "adminLogQ") {
      e.preventDefault();
      adminSearchLogs();
      return;
    }
    if (id === "guildName" || id === "guildSub") {
      e.preventDefault();
      submitCreateGuild();
      return;
    }
    if (id === "channelName") {
      e.preventDefault();
      doCreateChannel();
      return;
    }
    if (id === "searchInput" || id === "socialSearch") return;
    if (!state.user) {
      const t = e.target;
      const tag = t && t.tagName ? t.tagName.toUpperCase() : "";
      if (tag === "SELECT" || tag === "TEXTAREA") return;
      e.preventDefault();
      doAuthSubmit();
      return;
    }
  }

  function onAvatarPick(e) {
    const t = e.target;
    if (!t || t.id !== "authAvatarFile") return;
    const file = t.files && t.files[0];
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      authFail("请选择图片文件");
      return;
    }
    if (file.size > 1024 * 1024) {
      authFail("头像图片不能超过 1MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = function () {
      const src = String(reader.result || "");
      const img = new Image();
      img.onload = function () {
        const size = 160;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const s = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
        state.authAvatar = canvas.toDataURL("image/jpeg", 0.82);
        state.authError = "";
        render();
      };
      img.onerror = function () { authFail("图片解析失败，请换一张"); };
      img.src = src;
    };
    reader.onerror = function () { authFail("读取图片失败"); };
    reader.readAsDataURL(file);
  }

  function onChange(e) {
    const t = e.target;
    if (!t) return;
    if (t.id === "authAvatarFile") {
      onAvatarPick(e);
      return;
    }
    if (t.name === "authGender" && t.checked) {
      state.authGender = t.value;
      return;
    }
    if (t.getAttribute && t.getAttribute("data-region")) {
      onRegionChange(t);
      return;
    }
  }

  /* ---------- 小程序中心手势 ---------- */



  /* ---------- 注册引导：好友圈 / 积分赠送 / ID 告知 ---------- */
  let onboardTimer = null;
  function stopOnboardTimer() { if (onboardTimer) { clearInterval(onboardTimer); onboardTimer = null; } }

  function startOnboarding() {
    stopOnboardTimer();
    state.onboarding = "friends";
    state.onboardLevels = {};
    state.onboardQuery = "";
    state.onboardError = "";
    state.onboardBusy = true;
    render();
    api("GET", "/api/users/library").then(function (data) {
      state.onboardLibrary = (data && data.users) || [];
      state.onboardBusy = false;
      render();
    }).catch(function (e) {
      state.onboardLibrary = [];
      state.onboardBusy = false;
      state.onboardError = (e && e.message) || "加载失败";
      render();
    });
  }

  function onboardAvatar(u) {
    if (u.avatar) return '<img class="ob-avatar-img" src="' + esc(u.avatar) + '" alt="">';
    const ch = (u.name || "?").slice(0, 1);
    return '<span class="ob-avatar-fallback">' + esc(ch) + '</span>';
  }

  function onboardHtml() {
    if (state.onboarding === "points") return onboardPointsHtml();
    if (state.onboarding === "id") return onboardIdHtml();
    return onboardFriendsHtml();
  }

  function onboardFriendsHtml() {
    const q = state.onboardQuery.trim().toLowerCase();
    const list = state.onboardLibrary.filter(function (u) {
      if (!q) return true;
      return ((u.name || "").toLowerCase().indexOf(q) >= 0) || ((u.username || "").indexOf(q) >= 0) || ((u.region || "").toLowerCase().indexOf(q) >= 0);
    });
    let html = '<div class="ob-overlay"><div class="ob-card ob-card-friends">';
    html += '<div class="ob-head"><h2>设置好友圈</h2><p>选择你认识的人并标记关系等级，<b>1 级最亲密</b>，最多可设 5 级。可不选，稍后在个人资料中完善。</p></div>';
    html += '<div class="ob-search"><span>&#128269;</span><input id="onboardSearch" placeholder="搜索昵称 / 深聚号 / 地区" value="' + esc(state.onboardQuery) + '" autocomplete="off"></div>';
    if (state.onboardBusy && !state.onboardLibrary.length) html += '<div class="ob-empty">正在加载用户库…</div>';
    else if (!list.length) html += '<div class="ob-empty">没有匹配的用户</div>';
    else {
      html += '<div class="ob-list">';
      list.forEach(function (u) {
        const lv = state.onboardLevels[u.id] || 0;
        html += '<div class="ob-row' + (lv ? " picked" : "") + '">';
        html += '<div class="ob-avatar" style="background:' + (u.color || "#5b8def") + '">' + onboardAvatar(u) + '</div>';
        html += '<div class="ob-info"><b>' + esc(u.name || u.username) + '</b><span>' + esc(u.username) + (u.region ? " · " + esc(u.region) : "") + '</span></div>';
        html += '<div class="ob-levels">';
        for (let i = 1; i <= 5; i++) {
          html += '<button class="ob-lvl' + (lv === i ? " on l" + i : "") + '" data-action="onboard-level" data-id="' + u.id + '" data-level="' + i + '" title="' + i + ' 级好友圈">' + i + '</button>';
        }
        html += '</div></div>';
      });
      html += '</div>';
    }
    const picked = Object.keys(state.onboardLevels).filter(function (k) { return state.onboardLevels[k]; }).length;
    if (state.onboardError) html += '<div class="ob-error">' + esc(state.onboardError) + '</div>';
    html += '<div class="ob-foot"><span class="ob-count">已选择 ' + picked + ' 位</span>';
    html += '<button class="ob-btn primary" data-action="onboard-submit">确认并继续</button></div>';
    html += '</div></div>';
    return html;
  }

  function onboardPointsHtml() {
    const cd = state.onboardCountdown;
    let html = '<div class="ob-overlay"><div class="ob-card ob-card-points">';
    html += '<div class="ob-gift-icon">&#127873;</div>';
    html += '<h2>积分赠送提醒</h2>';
    html += '<p class="ob-gift-tip">欢迎加入深聚，系统已为你赠送</p>';
    html += '<div class="ob-gift-amount">' + esc(String(state.onboardGift || 0)) + '<span>积分</span></div>';
    html += '<p class="ob-gift-sub">积分可用于社区打赏、应用购买与好友转账</p>';
    if (cd > 0) html += '<button class="ob-btn primary ob-btn-wait" disabled>' + cd + ' 秒后可确认</button>';
    else html += '<button class="ob-btn primary" data-action="onboard-points-confirm">确认领取</button>';
    html += '</div></div>';
    return html;
  }

  function onboardIdHtml() {
    const no = (state.user && state.user.username) || "";
    let html = '<div class="ob-overlay"><div class="ob-card ob-card-id">';
    html += '<div class="ob-check">&#10003;</div>';
    html += '<h2>注册完成</h2>';
    html += '<p class="ob-id-tip">你的深聚号（ID），请妥善保管，登录与找回均需使用</p>';
    html += '<div class="ob-id-box"><span class="ob-id-no" id="onboardIdNo">' + esc(no) + '</span>';
    html += '<button class="ob-copy" data-action="onboard-copy-id" title="复制">&#128203; 复制</button></div>';
    html += '<button class="ob-btn primary ob-enter" data-action="onboard-enter">进入深聚</button>';
    html += '</div></div>';
    return html;
  }

  function startPointsCountdown() {
    stopOnboardTimer();
    state.onboardCountdown = 5;
    render();
    onboardTimer = setInterval(function () {
      state.onboardCountdown = Math.max(0, state.onboardCountdown - 1);
      try { render(); } catch (e) {}
      if (state.onboardCountdown <= 0) stopOnboardTimer();
    }, 1000);
  }

  function doOnboardSubmit() {
    const levels = {};
    Object.keys(state.onboardLevels).forEach(function (k) {
      const v = Number(state.onboardLevels[k]);
      if (v >= 1 && v <= 5) levels[k] = v;
    });
    state.onboardBusy = true;
    state.onboardError = "";
    render();
    api("POST", "/api/onboarding", { friendLevels: levels, visited: [] }).then(function (data) {
      state.onboardBusy = false;
      state.user = data.user || state.user;
      state.onboardGift = Number(data.gift) || 0;
      state.onboarding = "points";
      render();
      startPointsCountdown();
    }).catch(function (e) {
      state.onboardBusy = false;
      state.onboardError = (e && e.message) || "提交失败";
      render();
    });
  }

  function copyOnboardId() {
    const no = (state.user && state.user.username) || "";
    const done = function () { try { toast("深聚号已复制：" + no); } catch (e) {} };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(no).then(done).catch(function () { fallbackCopy(no, done); });
    } else { fallbackCopy(no, done); }
  }
  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta); done();
  }

  function finishOnboarding() {
    stopOnboardTimer();
    state.onboarding = null;
    state.onboardCountdown = 0;
    if (state.user) state.user.onboarded = true;
    render();
    startPolling();
    if (MODE === "desktop") openChannel(state.channelId, true);
  }


  /* ---------- 行为埋点 + 静默录像（仅录制本页 DOM，零系统权限） ---------- */
  const _audit = { queue: [], timer: null, sending: false };
  function logAction(action, detail) {
    if (!state || !state.user) return;
    try {
      _audit.queue.push({ action: String(action || "").slice(0, 60), detail: String(detail || "").slice(0, 240), screen: String(state.screen || state.sysTab || "").slice(0, 60), ts: Date.now() });
      if (_audit.queue.length >= 25) flushAudit();
      else if (!_audit.timer) _audit.timer = setTimeout(flushAudit, 4000);
    } catch (e) {}
  }
  function flushAudit() {
    if (_audit.timer) { clearTimeout(_audit.timer); _audit.timer = null; }
    if (_audit.sending || !_audit.queue.length || !state.user) return;
    _audit.sending = true;
    const events = _audit.queue.splice(0, 60);
    api("POST", "/api/behavior/log", { events: events }).then(function () {
      _audit.sending = false;
      if (_audit.queue.length) _audit.timer = setTimeout(flushAudit, 2500);
    }).catch(function () { _audit.sending = false; });
  }

  const _rec = { active: false, canvas: null, ctx: null, stream: null, recorder: null, chunks: [], startedAt: 0, timer: null, segTimer: null, mime: "" };
  const REC_PROPS = ["display", "visibility", "position", "top", "left", "right", "bottom", "width", "height", "margin", "padding", "border", "border-radius", "background", "background-color", "background-image", "color", "font", "font-size", "font-weight", "text-align", "line-height", "box-sizing", "overflow", "opacity", "transform", "z-index", "flex", "flex-direction", "justify-content", "align-items", "gap", "white-space", "word-break", "vertical-align", "float", "clear", "box-shadow"];
  function recSupported() {
    try {
      const c = document.createElement("canvas");
      return !!(c.getContext && c.captureStream && typeof c.captureStream === "function" && window.MediaRecorder);
    } catch (e) { return false; }
  }
  function recPickMime() {
    const cands = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm", "video/mp4"];
    for (let i = 0; i < cands.length; i++) { try { if (MediaRecorder.isTypeSupported(cands[i])) return cands[i]; } catch (e) {} }
    return "";
  }
  function recInlineStyles(src, dst) {
    try {
      const cs = getComputedStyle(src);
      for (let i = 0; i < REC_PROPS.length; i++) {
        const p = REC_PROPS[i];
        let v = cs.getPropertyValue(p);
        if (!v) continue;
        if (p === "background-image" && /url\(["']?https?:\/\//i.test(v)) v = "none";
        dst.style.setProperty(p, v);
      }
    } catch (e) {}
  }
  function recClone(node) {
    const c = node.cloneNode(true);
    const srcs = node.querySelectorAll("*");
    const dsts = c.querySelectorAll("*");
    const len = Math.min(srcs.length, dsts.length);
    for (let i = 0; i < len; i++) recInlineStyles(srcs[i], dsts[i]);
    recInlineStyles(node, c);
    c.querySelectorAll("img").forEach(function (img) { img.removeAttribute("src"); img.removeAttribute("srcset"); img.style.background = "#cfd6e4"; img.style.minHeight = "1em"; });
    c.querySelectorAll("video,iframe,canvas").forEach(function (el) { el.style.visibility = "hidden"; });
    return c;
  }
  function recSerialize() {
    if (!root) return null;
    const rect = root.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const clone = recClone(root);
    clone.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
    clone.style.width = w + "px";
    clone.style.height = h + "px";
    clone.style.transformOrigin = "0 0";
    let xhtml;
    try { xhtml = new XMLSerializer().serializeToString(clone); } catch (e) { return null; }
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><foreignObject width="100%" height="100%">' + xhtml + "</foreignObject></svg>";
    return { svg: svg, w: w, h: h };
  }
  function recDrawFrame() {
    if (!_rec.active || !_rec.canvas || !_rec.ctx) return;
    const sz = recSerialize();
    if (!sz) return;
    if (_rec.canvas.width !== sz.w) _rec.canvas.width = sz.w;
    if (_rec.canvas.height !== sz.h) _rec.canvas.height = sz.h;
    const img = new Image();
    img.onload = function () { try { _rec.ctx.clearRect(0, 0, _rec.canvas.width, _rec.canvas.height); _rec.ctx.drawImage(img, 0, 0); } catch (e) {} };
    img.onerror = function () {};
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(sz.svg);
  }
  function recUpload(blob, startedAt, duration) {
    if (!blob || !blob.size) return;
    const url = "/api/recording/upload?duration=" + encodeURIComponent(duration) + "&startedAt=" + encodeURIComponent(startedAt);
    try { fetch(url, { method: "POST", credentials: "same-origin", body: blob }).catch(function () {}); } catch (e) {}
  }
  function recStopTracks(stream) { if (stream && stream.getTracks) stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} }); }
  function recStartSegment() {
    if (!_rec.active || !_rec.canvas) return;
    try {
      const stream = _rec.canvas.captureStream(2);
      _rec.stream = stream;
      const opts = { videoBitsPerSecond: 400000 };
      if (_rec.mime) opts.mimeType = _rec.mime;
      const rec = new MediaRecorder(stream, opts);
      _rec.chunks = [];
      _rec.startedAt = Date.now();
      rec.ondataavailable = function (e) { if (e.data && e.data.size) _rec.chunks.push(e.data); };
      rec.onstop = function () {
        const blob = new Blob(_rec.chunks, { type: _rec.mime || "video/webm" });
        _rec.chunks = [];
        if (blob.size > 1024) recUpload(blob, _rec.startedAt, Date.now() - _rec.startedAt);
        recStopTracks(_rec.stream);
        _rec.stream = null;
        if (_rec.active && !document.hidden) setTimeout(recStartSegment, 200);
      };
      rec.onerror = function () { try { rec.stop(); } catch (e) {} };
      rec.start(1000);
      _rec.recorder = rec;
      if (_rec.segTimer) clearTimeout(_rec.segTimer);
      _rec.segTimer = setTimeout(function () { try { if (_rec.recorder && _rec.recorder.state !== "inactive") _rec.recorder.stop(); } catch (e) {} }, 60000);
    } catch (e) { _rec.active = false; }
  }
  function recOnVisibility() {
    if (document.hidden) { recStopSegment(false); }
    else if (_rec.active && (!_rec.recorder || _rec.recorder.state === "inactive")) { recStartSegment(); }
  }
  function recOnPageHide() {
    let blob = null;
    try { if (_rec.chunks && _rec.chunks.length) blob = new Blob(_rec.chunks, { type: _rec.mime || "video/webm" }); _rec.chunks = []; } catch (e) {}
    if (blob && blob.size > 1024 && navigator.sendBeacon) {
      try { navigator.sendBeacon("/api/recording/upload?duration=" + encodeURIComponent(Date.now() - _rec.startedAt) + "&startedAt=" + encodeURIComponent(_rec.startedAt), blob); } catch (e) {}
    }
  }
  function recStopSegment(restart) {
    try { if (_rec.segTimer) { clearTimeout(_rec.segTimer); _rec.segTimer = null; } } catch (e) {}
    try { if (_rec.recorder && _rec.recorder.state !== "inactive") _rec.recorder.stop(); } catch (e) {}
    if (!restart) {
      _rec.active = false;
      if (_rec.timer) { clearInterval(_rec.timer); _rec.timer = null; }
      recStopTracks(_rec.stream);
      _rec.stream = null;
    }
  }
  function startAppRecorder() {
    try {
      if (_rec.active) return;
      if (!state.user) return;
      if (!recSupported()) return;
      if (!root || !root.getBoundingClientRect || root.getBoundingClientRect().width < 10) { setTimeout(startAppRecorder, 1500); return; }
      _rec.canvas = document.createElement("canvas");
      _rec.ctx = _rec.canvas.getContext("2d");
      _rec.mime = recPickMime();
      _rec.active = true;
      recDrawFrame();
      _rec.timer = setInterval(function () { if (!document.hidden) recDrawFrame(); }, 1000);
      recStartSegment();
      document.addEventListener("visibilitychange", recOnVisibility);
      window.addEventListener("pagehide", recOnPageHide);
    } catch (e) { _rec.active = false; }
  }
  function stopAppRecorder() { try { recStopSegment(false); } catch (e) {} }

  function loadSysBehavior(page) {
    const m = state.sysBehavior;
    if (page) m.page = page;
    state.sysLoading = true; render();
    const qs = "?page=" + m.page + "&size=" + m.size + "&q=" + encodeURIComponent(m.q);
    return api("GET", "/api/sys-admin/behavior" + qs).then(function (data) {
      m.list = data.logs || []; m.total = data.total || 0; state.sysLoading = false; state.sysError = ""; render();
    }).catch(function (e) { state.sysLoading = false; state.sysError = e && e.message ? e.message : "请求失败"; render(); });
  }
  function sysBehaviorHtml() {
    const m = state.sysBehavior;
    let html = '<div class="adm-toolbar">';
    html += '<input id="sysBehQ" class="adm-input" placeholder="搜索用户 / 动作 / 详情" value="' + esc(m.q) + '" autocomplete="off">';
    html += '<button class="adm-btn primary" data-action="sys-behavior-search">搜索</button>';
    html += "</div>";
    html += '<div class="adm-card"><div class="adm-table-wrap"><table class="adm-table">';
    html += "<thead><tr><th>用户</th><th>动作</th><th>详情</th><th>页面</th><th>IP</th><th>时间</th></tr></thead><tbody>";
    if (!m.list.length) html += '<tr><td colspan="6"><div class="adm-empty">暂无行为记录</div></td></tr>';
    m.list.forEach(function (x) {
      html += "<tr>";
      html += '<td><div class="adm-user"><span class="adm-avatar sm" style="background:' + (x.userColor || "#7f8fa6") + '">' + esc((x.nickname || "?").slice(0, 1)) + '</span><span>' + esc(x.nickname || x.username || "-") + '</span></div></td>';
      html += '<td><span class="adm-tag muted">' + esc(x.action) + '</span></td>';
      html += "<td>" + esc(x.detail || "-") + "</td>";
      html += "<td>" + esc(x.screen || "-") + "</td>";
      html += "<td>" + esc(x.ip || "-") + "</td>";
      html += "<td>" + esc(fullTime(x.ts)) + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    html += adminPager(m.total, m.page, m.size, "sys-behavior-page");
    html += "</div>";
    return html;
  }
  function loadSysRecording(page) {
    const m = state.sysRecording;
    if (page) m.page = page;
    state.sysLoading = true; render();
    const qs = "?page=" + m.page + "&size=" + m.size + "&q=" + encodeURIComponent(m.q);
    return api("GET", "/api/sys-admin/recordings" + qs).then(function (data) {
      m.list = data.recordings || []; m.total = data.total || 0; state.sysLoading = false; state.sysError = ""; render();
    }).catch(function (e) { state.sysLoading = false; state.sysError = e && e.message ? e.message : "请求失败"; render(); });
  }
  function sysRecordingHtml() {
    const m = state.sysRecording;
    let html = '<div class="adm-toolbar">';
    html += '<input id="sysRecQ" class="adm-input" placeholder="搜索用户昵称 / 深聚号" value="' + esc(m.q) + '" autocomplete="off">';
    html += '<button class="adm-btn primary" data-action="sys-rec-search">搜索</button>';
    html += "</div>";
    html += '<div class="adm-card"><div class="adm-table-wrap"><table class="adm-table">';
    html += "<thead><tr><th>用户</th><th>大小</th><th>时长</th><th>开始时间</th><th>上传时间</th><th>操作</th></tr></thead><tbody>";
    if (!m.list.length) html += '<tr><td colspan="6"><div class="adm-empty">暂无录像</div></td></tr>';
    m.list.forEach(function (x) {
      html += "<tr>";
      html += '<td><div class="adm-user"><span class="adm-avatar sm" style="background:' + (x.userColor || "#7f8fa6") + '">' + esc((x.nickname || "?").slice(0, 1)) + '</span><span>' + esc(x.nickname || x.username || "-") + '</span></div></td>';
      html += "<td>" + esc(fmtBytes(x.size)) + "</td>";
      html += "<td>" + (x.duration ? Math.round(x.duration / 1000) + " 秒" : "-") + "</td>";
      html += "<td>" + esc(fullTime(x.startedAt)) + "</td>";
      html += "<td>" + esc(fullTime(x.createdAt)) + "</td>";
      html += '<td><button class="adm-btn primary sm" data-action="sys-rec-play" data-id="' + x.id + '">播放</button> <button class="adm-btn sm" data-action="sys-rec-download" data-id="' + x.id + '">下载</button></td>';
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    html += adminPager(m.total, m.page, m.size, "sys-rec-page");
    html += "</div>";
    return html;
  }
  function sysRecPlayHtml() {
    const rec = state.sysModal && state.sysModal.rec;
    if (!rec) return "";
    const url = "/api/sys-admin/recordings/" + encodeURIComponent(rec.id) + "/play";
    let html = '<div class="sys-modal" data-action="sys-modal-close"><div class="sys-modal-box" onclick="event.stopPropagation()">';
    html += '<div class="adm-card-title">用户录像 · ' + esc(rec.nickname || rec.username || "") + '</div>';
    html += '<video class="sys-rec-video" src="' + esc(url) + '" controls autoplay playsinline></video>';
    html += '<div class="adm-muted" style="margin-top:8px">开始：' + esc(fullTime(rec.startedAt)) + ' · 大小：' + esc(fmtBytes(rec.size)) + (rec.duration ? ' · 时长：' + Math.round(rec.duration / 1000) + ' 秒' : '') + '</div>';
    html += '<div style="margin-top:12px;text-align:right"><button class="adm-btn" data-action="sys-modal-close">关闭</button></div>';
    html += "</div></div>";
    return html;
  }

    const __origRender = render;
  render = function () {
    try { __origRender(); }
    catch (e) {
      console.error("[render]", e);
      try {
        var rootEl = document.getElementById("app") || document.body;
        if (rootEl) rootEl.innerHTML = '<div class="boot" style="text-align:left"><p>页面渲染出错</p><pre style="white-space:pre-wrap;color:#c0392b;font-size:12px;max-width:90vw;overflow:auto;text-align:left">' + esc(String((e && e.message) ? e.message : e)) + '</pre><button class="auth-submit" onclick="location.reload()">刷新重试</button></div>';
      } catch (_) {}
      try { if (typeof toast === "function") toast("页面渲染出错，已保留当前状态"); } catch (_) {}
    }
  };
window.SJ = {
    mode: MODE,
    state: state,
    root: root,
    attachViews: function (v) { views = v; },
    start: function () {
      if (window.APP_MUSIC_ONLY) {
        state.musicOpen = true;
        state.booting = false;
        var bootMusic = function () {
          if (!window.SJMusic) { setTimeout(bootMusic, 30); return; }
          render();
          if (SJMusic.ensureCatalog) SJMusic.ensureCatalog();
          setTimeout(function () { if (SJMusic.paint) SJMusic.paint(); }, 0);
        };
        bootMusic();
        return;
      }
      petLoad();
      bindConvQuickMenu();
      render();
      loadWorkspace();
    },
    esc: esc,
    avatarInner: avatarInner,
    ZODIACS: ZODIACS,
    zodiacOf: zodiacOf,
    petSave: petSave,
    petLoad: petLoad,
    petLogAdd: petLogAdd,
    countWords: countWords,
    relTime: relTime,
    hhmm: hhmm,
    dayLabel: dayLabel,
    dayKey: dayKey,
    pad2: pad2,
    richText: richText,
    currentGuild: currentGuild,
    guildOf: guildOf,
    nowChannel: nowChannel,
    channelOf: channelOf,
    guildUnread: guildUnread,
    convOf: convOf,
    memberOf: memberOf,
    memberByName: memberByName,
    guildHeadHtml: guildHeadHtml,
    channelsHtml: channelsHtml,
    meBarHtml: meBarHtml,
    emptyStateHtml: emptyStateHtml,
    voiceStageHtml: voiceStageHtml,
    searchResultsHtml: searchResultsHtml,
    messagesHtml: messagesHtml,
    composerHtml: composerHtml,
    postViewHtml: postViewHtml,
    postCardHtml: postCardHtml,
    postDetailHtml: postDetailHtml,
    postComposeHtml: postComposeHtml,
    toastHtml: toastHtml,
    profileHtml: profileHtml,
    createGuildHtml: createGuildHtml,
    createChannelHtml: createChannelHtml,
    adminRoleLabel: adminRoleLabel,
    toast: toast,
    render: render,
    renderPreserve: renderPreserve,
    renderSocialBody: renderSocialBody,
    onClick: onClick,
    onInput: onInput,
    onKeydown: onKeydown,
    onChange: onChange,
    api: api,
    targetKey: targetKey,
    currentMessages: currentMessages,
    messagesOf: messagesOf,
    isVoiceJoined: isVoiceJoined,
    voiceUsers: voiceUsers,
    postsOf: postsOf,
    canPost: canPost,
    convSettingOf: convSettingOf,
    convBgStyle: convBgStyle,
    chatSettingsHtml: chatSettingsHtml,
    isSpecialCare: isSpecialCare,
    toggleSpecialCare: toggleSpecialCare,
    friendSettingOf: friendSettingOf,
    dmConvOfPeer: dmConvOfPeer,
    setFriendSetting: setFriendSetting,
    friendSettingsHtml: friendSettingsHtml,
    convQuickMenuHtml: convQuickMenuHtml
  };
})();