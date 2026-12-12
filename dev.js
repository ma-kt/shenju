"use strict";
const crypto = require("crypto");

let G = null;
function db() { return G.getDb(); }
function devSpace() {
  const d = db();
  if (!d.dev || typeof d.dev !== "object") d.dev = {};
  const v = d.dev;
  if (!Array.isArray(v.apps)) v.apps = [];
  if (!Array.isArray(v.pages)) v.pages = [];
  if (!Array.isArray(v.modules)) v.modules = [];
  if (!Array.isArray(v.components)) v.components = [];
  if (!Array.isArray(v.backgrounds)) v.backgrounds = [];
  if (!Array.isArray(v.capabilityApps)) v.capabilityApps = [];
  if (!v.quotas || typeof v.quotas !== "object") v.quotas = {};
  if (typeof v.appCounter !== "number") v.appCounter = 0;
  return v;
}
function uid(prefix) { return G.uid(prefix); }
function now() { return Date.now(); }
function validIcon(v) {
  if (!v) return true;
  return /^data:image\//.test(v) && v.length <= 200000;
}

const CATEGORIES = ["工具","电商","到店","内容社区","教育","医疗预约","游戏","生活服务","资讯","办公","金融资讯","出行","餐饮","房产","汽车","母婴","运动","旅游","社交","其他"];
const FORM_FACTORS = ["mobile","tablet","foldable","car","web"];
const SUBJECT_TYPES = ["personal","individual","enterprise","government","ngo"];
const ENTRIES_LIMIT = 100;
﻿const BG_TOTAL = 1200;
const BG_PALETTES = [["#667eea","#764ba2"],["#f093fb","#f5576c"],["#4facfe","#00f2fe"],["#43e97b","#38f9d7"],["#fa709a","#fee140"],["#30cfd0","#330867"],["#a8edea","#fed6e3"],["#ff9a9e","#fecfef"],["#ffecd2","#fcb69f"],["#84fab0","#8fd3f4"],["#cfd9df","#e2ebf0"],["#fbc2eb","#a6c1ee"],["#a1c4fd","#c2e9fb"],["#d4fc79","#96e6a1"],["#ff6e7f","#bfe9ff"]];
const BG_TYPES = ["linear","radial","angle","dots","lines","grid","diag","glow","split","triple"];
const THEMES = ["#12b7f5","#667eea","#f5576c","#00b894","#f0932b","#e84393","#9b59b6","#fdcb6e","#00cec9","#2d3436"];
const COMPONENT_BASE = [
 {type:"view",name:"容器",icon:"▢",category:"布局",container:true,props:[{key:"flexDir",label:"方向",type:"select",options:["column","row"],default:"column"},{key:"gap",label:"间距",type:"number",default:8,min:0,max:60},{key:"padding",label:"内边距",type:"number",default:12,min:0,max:60},{key:"bgColor",label:"背景色",type:"color",default:"#ffffff"},{key:"radius",label:"圆角",type:"number",default:8,min:0,max:40},{key:"align",label:"对齐",type:"select",options:["flex-start","center","flex-end","stretch"],default:"flex-start"}]},
 {type:"text",name:"文本",icon:"T",category:"基础",props:[{key:"content",label:"内容",type:"text",default:"文本内容"},{key:"color",label:"颜色",type:"color",default:"#111111"},{key:"size",label:"字号",type:"number",default:14,min:8,max:72},{key:"weight",label:"字重",type:"select",options:["400","500","600","700","800"],default:"400"},{key:"align",label:"对齐",type:"select",options:["left","center","right"],default:"left"}]},
 {type:"button",name:"按钮",icon:"⬚",category:"基础",props:[{key:"content",label:"文字",type:"text",default:"按钮"},{key:"theme",label:"主题色",type:"theme",default:"#12b7f5"},{key:"size",label:"尺寸",type:"select",options:["小","中","大"],default:"中"},{key:"block",label:"整行",type:"switch",default:false}]},
 {type:"image",name:"图片",icon:"🖼",category:"基础",props:[{key:"src",label:"图片地址",type:"text",default:""},{key:"radius",label:"圆角",type:"number",default:8,min:0,max:40},{key:"height",label:"高度",type:"number",default:160,min:20,max:800}]},
 {type:"input",name:"输入框",icon:"⌨",category:"表单",props:[{key:"placeholder",label:"占位提示",type:"text",default:"请输入"},{key:"label",label:"标签",type:"text",default:""}]},
 {type:"textarea",name:"多行输入",icon:"≡",category:"表单",props:[{key:"placeholder",label:"占位提示",type:"text",default:"请输入"}]},
 {type:"switch",name:"开关",icon:"◐",category:"表单",props:[{key:"label",label:"标签",type:"text",default:"开关"},{key:"checked",label:"默认开",type:"switch",default:false}]},
 {type:"slider",name:"滑块",icon:"━",category:"表单",props:[{key:"min",label:"最小",type:"number",default:0},{key:"max",label:"最大",type:"number",default:100},{key:"value",label:"默认值",type:"number",default:50}]},
 {type:"card",name:"卡片",icon:"▣",category:"布局",container:true,props:[{key:"title",label:"标题",type:"text",default:"卡片标题"},{key:"radius",label:"圆角",type:"number",default:12,min:0,max:40}]},
 {type:"list",name:"列表",icon:"☰",category:"布局",props:[{key:"items",label:"项(逗号分隔)",type:"text",default:"列表项一,列表项二,列表项三"}]},
 {type:"nav",name:"导航栏",icon:"☰",category:"导航",props:[{key:"title",label:"标题",type:"text",default:"页面标题"},{key:"theme",label:"主题色",type:"theme",default:"#12b7f5"}]},
 {type:"divider",name:"分割线",icon:"—",category:"布局",props:[{key:"color",label:"颜色",type:"color",default:"#e0e0e0"}]},
 {type:"icon",name:"图标",icon:"★",category:"基础",props:[{key:"content",label:"符号",type:"text",default:"★"},{key:"size",label:"大小",type:"number",default:24,min:8,max:120},{key:"color",label:"颜色",type:"color",default:"#12b7f5"}]},
 {type:"badge",name:"徽标",icon:"●",category:"反馈",props:[{key:"content",label:"文字",type:"text",default:"NEW"},{key:"theme",label:"主题",type:"theme",default:"#ff4d4f"}]},
 {type:"avatar",name:"头像",icon:"◉",category:"基础",props:[{key:"src",label:"图片地址",type:"text",default:""},{key:"size",label:"大小",type:"number",default:48,min:16,max:200}]},
 {type:"tag",name:"标签",icon:"▷",category:"基础",props:[{key:"content",label:"文字",type:"text",default:"标签"},{key:"theme",label:"主题",type:"theme",default:"#12b7f5"}]},
 {type:"stepper",name:"步进器",icon:"±",category:"表单",props:[{key:"value",label:"默认值",type:"number",default:1},{key:"min",label:"最小",type:"number",default:0},{key:"max",label:"最大",type:"number",default:99}]},
 {type:"grid",name:"宫格",icon:"▦",category:"布局",container:true,props:[{key:"cols",label:"列数",type:"number",default:4,min:1,max:8},{key:"gap",label:"间距",type:"number",default:8,min:0,max:30}]},
 {type:"carousel",name:"轮播",icon:"❐",category:"展示",props:[{key:"items",label:"图片(逗号分隔)",type:"text",default:""},{key:"height",label:"高度",type:"number",default:160,min:40,max:600}]},
 {type:"form",name:"表单块",icon:"✎",category:"表单",container:true,props:[{key:"title",label:"标题",type:"text",default:"表单"}]},
 {type:"space",name:"占位",icon:"␣",category:"布局",props:[{key:"height",label:"高度",type:"number",default:20,min:0,max:200}]},
 {type:"price",name:"价格",icon:"¥",category:"电商",props:[{key:"value",label:"金额",type:"text",default:"99.00"},{key:"color",label:"颜色",type:"color",default:"#ff4d4f"},{key:"size",label:"字号",type:"number",default:22,min:10,max:60}]}
];
const COMPONENT_DECLARED = 176000000;
function backgroundAt(i) {
  if (i < 1) i = 1;
  if (i > BG_TOTAL) i = BG_TOTAL;
  const p = BG_PALETTES[(i - 1) % BG_PALETTES.length];
  const t = BG_TYPES[Math.floor((i - 1) / BG_PALETTES.length) % BG_TYPES.length];
  const a = (i * 37) % 360;
  const x = (i * 13) % 100, y = (i * 7) % 100;
  let css = "";
  if (t === "linear") css = "linear-gradient(" + a + "deg," + p[0] + "," + p[1] + ")";
  else if (t === "radial") css = "radial-gradient(circle at " + x + "% " + y + "%," + p[0] + "," + p[1] + ")";
  else if (t === "angle") css = "conic-gradient(from " + a + "deg at " + x + "% " + y + "%," + p[0] + "," + p[1] + "," + p[0] + ")";
  else if (t === "dots") css = "radial-gradient(" + p[0] + " 2px, transparent 2px), " + p[1];
  else if (t === "lines") css = "repeating-linear-gradient(" + a + "deg," + p[0] + " 0," + p[0] + " 6px," + p[1] + " 6px," + p[1] + " 12px)";
  else if (t === "grid") css = "linear-gradient(" + p[0] + " 1px, transparent 1px), linear-gradient(90deg," + p[0] + " 1px, transparent 1px), " + p[1];
  else if (t === "diag") css = "repeating-linear-gradient(45deg," + p[0] + " 0 10px," + p[1] + " 10px 20px)";
  else if (t === "glow") css = "radial-gradient(circle at 50% 0%," + p[0] + " 0%, transparent 60%), " + p[1];
  else if (t === "split") css = "linear-gradient(105deg," + p[0] + " 0 45%," + p[1] + " 45% 100%)";
  else css = "linear-gradient(" + a + "deg," + p[0] + "," + BG_PALETTES[(i) % BG_PALETTES.length][0] + "," + p[1] + ")";
  return { id: "bg-" + String(i).padStart(4, "0"), css: css, type: t, colors: p };
}
function publicPage(p) {
  if (!p) return null;
  return { id: p.id, appId: p.appId, name: p.name, path: p.path, dsl: p.dsl, backgroundId: p.backgroundId || "", updatedAt: p.updatedAt, createdAt: p.createdAt };
}
function recalcQuotaEntries(app) {
  const v = devSpace();
  const n = v.pages.filter(function (pg) { return pg.appId === app.id; }).length;
  app.quotaEntries = n;
}

function publicApp(app, viewerId) {
  if (!app) return null;
  return {
    id: app.id,
    appId: app.appId,
    ownerId: app.ownerId,
    ownerName: app.ownerName,
    name: app.name,
    icon: app.icon || "",
    intro: app.intro || "",
    category: app.category,
    formFactors: app.formFactors || ["mobile"],
    template: app.template || "blank",
    startScheme: app.startScheme || "blank",
    status: app.status,
    capabilityStatus: app.capabilityStatus || { account: "none", payment: "none" },
    quotaEntries: app.quotaEntries || 0,
    pointsQuota: app.pointsQuota || { used: 0, limit: 0 },
    canEdit: app.ownerId === viewerId,
    createdAt: app.createdAt,
    updatedAt: app.updatedAt,
    lastPublisherId: app.lastPublisherId || "",
    lastPublishedAt: app.lastPublishedAt || 0
  };
}

function profileOf(userId) {
  const u = G.userById(userId);
  if (!u) return { enabled: false };
  return {
    enabled: u.devEnabled === true,
    subjectType: u.devSubjectType || "personal",
    realName: u.devRealName || "",
    realNameVerified: u.devRealNameVerified === true,
    createdAt: u.devCreatedAt || 0
  };
}

function quotaOf(userId) {
  const v = devSpace();
  const apps = v.apps.filter(function (a) { return a.ownerId === userId && a.status !== "archived"; });
  let entries = 0;
  apps.forEach(function (a) { entries += a.quotaEntries || 0; });
  return { entries: entries, entriesLimit: ENTRIES_LIMIT, appCount: apps.length };
}

async function handle(req, res, pathname, me) {
  if (!me) return G.fail(res, "未登录", 401);
  try {
    if (pathname === "/api/dev/bootstrap" && req.method === "GET") {
      const v = devSpace();
      const apps = v.apps.filter(function (a) { return a.ownerId === me.id; }).map(function (a) { return publicApp(a, me.id); });
      return G.sendJson(res, 200, { profile: profileOf(me.id), apps: apps, quota: quotaOf(me.id) });
    }

    if (pathname === "/api/dev/profile" && req.method === "POST") {
      const body = await G.readBody(req);
      if (me.devEnabled !== true) {
        const pwd = String(body.password || "");
        if (!pwd) return G.fail(res, "请输入深聚账号登录密码以完成授权", 400);
        if (typeof G.verifyPass !== "function" || !G.verifyPass(me, pwd)) return G.fail(res, "深聚账号密码不正确，授权失败", 401);
      }
      const subjectType = SUBJECT_TYPES.indexOf(String(body.subjectType || "")) >= 0 ? String(body.subjectType) : "personal";
      const realName = String(body.realName || "").trim().slice(0, 40);
      me.devEnabled = true;
      me.devSubjectType = subjectType;
      me.devRealName = realName;
      me.devRealNameVerified = !!realName;
      if (!me.devCreatedAt) me.devCreatedAt = now();
      G.save();
      G.auditLog(me.id, "", "dev_profile_enable", "开启开发者模式，主体：" + subjectType);
      return G.sendJson(res, 200, { profile: profileOf(me.id) });
    }

    if (pathname === "/api/dev/apps" && req.method === "GET") {
      const v = devSpace();
      const apps = v.apps.filter(function (a) { return a.ownerId === me.id; }).map(function (a) { return publicApp(a, me.id); });
      return G.sendJson(res, 200, { apps: apps, quota: quotaOf(me.id) });
    }

    if (pathname === "/api/dev/apps" && req.method === "POST") {
      if (me.devEnabled !== true) return G.fail(res, "请先开启开发者模式", 400);
      const body = await G.readBody(req);
      const name = String(body.name || "").trim();
      const intro = String(body.intro || "").trim().slice(0, 200);
      const category = CATEGORIES.indexOf(String(body.category || "")) >= 0 ? String(body.category) : "工具";
      let formFactors = Array.isArray(body.formFactors) ? body.formFactors.map(function (x) { return String(x); }).filter(function (x) { return FORM_FACTORS.indexOf(x) >= 0; }) : [];
      if (formFactors.indexOf("mobile") < 0) formFactors.unshift("mobile");
      const template = ["blank","template","import","upload"].indexOf(String(body.template || "")) >= 0 ? String(body.template) : "blank";
      const startScheme = ["blank","template","import","upload"].indexOf(String(body.startScheme || "")) >= 0 ? String(body.startScheme) : template;
      if (name.length < 2 || name.length > 20) return G.fail(res, "应用名称需 2-20 个字符");
      if (intro.length > 200) return G.fail(res, "简介最多 200 字");
      const v = devSpace();
      v.appCounter = (v.appCounter || 0) + 1;
      const ts = now();
      const appId = "sj" + new Date(ts).getFullYear() + String(v.appCounter).padStart(6, "0");
      const iconRaw = String(body.icon || "");
      if (iconRaw && !validIcon(iconRaw)) return G.fail(res, "应用图标格式不合法", 400);
      const app = {
        id: uid("mpa"),
        appId: appId,
        ownerId: me.id,
        ownerName: me.nickname,
        name: name,
        icon: iconRaw,
        intro: intro,
        category: category,
        formFactors: formFactors,
        template: template,
        startScheme: startScheme,
        status: "developing",
        pages: [],
        modules: [],
        capabilityStatus: { account: "none", payment: "none" },
        quotaEntries: 0,
        pointsQuota: { used: 0, limit: 0 },
        createdAt: ts,
        updatedAt: ts,
        lastPublisherId: "",
        lastPublishedAt: 0
      };
      v.apps.push(app);
      G.save();
      G.auditLog(me.id, "", "dev_app_create", "创建小程序应用 " + name + "（" + appId + "）");
      return G.sendJson(res, 200, { app: publicApp(app, me.id) });
    }

    const appMatch = pathname.match(/^\/api\/dev\/apps\/([^/]+)$/);
    if (appMatch) {
      const v = devSpace();
      const app = v.apps.find(function (a) { return a.id === appMatch[1] || a.appId === appMatch[1]; });
      if (!app) return G.fail(res, "应用不存在", 404);
      if (app.ownerId !== me.id) return G.fail(res, "无权操作该应用", 403);
      if (req.method === "GET") return G.sendJson(res, 200, { app: publicApp(app, me.id) });
      if (req.method === "PATCH") {
        const body = await G.readBody(req);
        if (body.name !== undefined) {
          const name = String(body.name).trim();
          if (name.length < 2 || name.length > 20) return G.fail(res, "应用名称需 2-20 个字符");
          app.name = name;
        }
        if (body.intro !== undefined) app.intro = String(body.intro).trim().slice(0, 200);
        if (body.icon !== undefined) {
          const iv = String(body.icon);
          if (iv && !validIcon(iv)) return G.fail(res, "应用图标格式不合法", 400);
          app.icon = iv;
        }
        if (body.category !== undefined && CATEGORIES.indexOf(String(body.category)) >= 0) app.category = String(body.category);
        if (Array.isArray(body.formFactors)) {
          let ff = body.formFactors.map(function (x) { return String(x); }).filter(function (x) { return FORM_FACTORS.indexOf(x) >= 0; });
          if (ff.indexOf("mobile") < 0) ff.unshift("mobile");
          app.formFactors = ff;
        }
        app.updatedAt = now();
        G.save();
        G.auditLog(me.id, "", "dev_app_update", "更新应用信息 " + app.appId);
        return G.sendJson(res, 200, { app: publicApp(app, me.id) });
      }
    }

    const archiveMatch = pathname.match(/^\/api\/dev\/apps\/([^/]+)\/archive$/);
    if (archiveMatch && req.method === "POST") {
      const v = devSpace();
      const app = v.apps.find(function (a) { return a.id === archiveMatch[1] || a.appId === archiveMatch[1]; });
      if (!app) return G.fail(res, "应用不存在", 404);
      if (app.ownerId !== me.id) return G.fail(res, "无权操作该应用", 403);
      app.status = "archived";
      app.updatedAt = now();
      G.save();
      G.auditLog(me.id, "", "dev_app_archive", "归档应用 " + app.appId);
      return G.sendJson(res, 200, { app: publicApp(app, me.id) });
    }

    const metaMatch = pathname.match(/^\/api\/dev\/meta$/);
    if (metaMatch && req.method === "GET") {
      return G.sendJson(res, 200, { categories: CATEGORIES, formFactors: FORM_FACTORS, subjectTypes: SUBJECT_TYPES, entriesLimit: ENTRIES_LIMIT, componentSystem: { baseCount: COMPONENT_BASE.length, themes: THEMES.length, declaredCount: COMPONENT_DECLARED, backgroundTotal: BG_TOTAL } });
    }

﻿    if (pathname === "/api/dev/components" && req.method === "GET") {
      return G.sendJson(res, 200, { components: COMPONENT_BASE, themes: THEMES, declaredCount: COMPONENT_DECLARED, categories: ["基础","布局","表单","导航","展示","反馈","电商"] });
    }

    if (pathname === "/api/dev/backgrounds" && req.method === "GET") {
      const q = new URL(req.url, "http://localhost").searchParams;
      let from = parseInt(q.get("from") || "1", 10);
      let to = parseInt(q.get("to") || String(Math.min(BG_TOTAL, from + 39)), 10);
      if (!from || from < 1) from = 1;
      if (!to || to > BG_TOTAL) to = BG_TOTAL;
      if (to - from > 119) to = from + 119;
      const list = [];
      for (let i = from; i <= to; i++) list.push(backgroundAt(i));
      return G.sendJson(res, 200, { backgrounds: list, total: BG_TOTAL, from: from, to: to });
    }

    const pagesListMatch = pathname.match(/^\/api\/dev\/apps\/([^/]+)\/pages$/);
    if (pagesListMatch) {
      const v = devSpace();
      const app = v.apps.find(function (a) { return a.id === pagesListMatch[1] || a.appId === pagesListMatch[1]; });
      if (!app) return G.fail(res, "应用不存在", 404);
      if (app.ownerId !== me.id) return G.fail(res, "无权操作该应用", 403);
      if (req.method === "GET") {
        const list = v.pages.filter(function (p) { return p.appId === app.id; }).map(publicPage);
        return G.sendJson(res, 200, { pages: list });
      }
      if (req.method === "POST") {
        const q = quotaOf(me.id);
        if (q.entries >= q.entriesLimit) return G.fail(res, "文件条目已达上限（" + q.entriesLimit + "），请归档或删除旧页面", 400);
        const body = await G.readBody(req);
        const name = String(body.name || "").trim().slice(0, 20) || "页面" + (v.pages.filter(function (p) { return p.appId === app.id; }).length + 1);
        const pathName = String(body.path || "").trim().slice(0, 40) || "/page" + (v.pages.filter(function (p) { return p.appId === app.id; }).length + 1);
        const ts = now();
        const page = { id: uid("pg"), appId: app.id, ownerId: me.id, name: name, path: pathName, dsl: { root: { type: "view", id: "root", props: { flexDir: "column", gap: 8, padding: 12, bgColor: "#ffffff", radius: 0, align: "flex-start" }, children: [] } }, backgroundId: body.backgroundId || "", createdAt: ts, updatedAt: ts };
        v.pages.push(page);
        recalcQuotaEntries(app);
        app.updatedAt = ts;
        G.save();
        G.auditLog(me.id, "", "dev_page_create", "在应用 " + app.appId + " 创建页面 " + name);
        return G.sendJson(res, 200, { page: publicPage(page), quota: quotaOf(me.id) });
      }
    }

    const pageMatch = pathname.match(/^\/api\/dev\/pages\/([^/]+)$/);
    if (pageMatch) {
      const v = devSpace();
      const page = v.pages.find(function (p) { return p.id === pageMatch[1]; });
      if (!page) return G.fail(res, "页面不存在", 404);
      const app = v.apps.find(function (a) { return a.id === page.appId; });
      if (!app || app.ownerId !== me.id) return G.fail(res, "无权操作该页面", 403);
      if (req.method === "GET") return G.sendJson(res, 200, { page: publicPage(page) });
      if (req.method === "PUT") {
        const body = await G.readBody(req);
        if (body.name !== undefined) page.name = String(body.name).trim().slice(0, 20) || page.name;
        if (body.path !== undefined) page.path = String(body.path).trim().slice(0, 40) || page.path;
        if (body.backgroundId !== undefined) page.backgroundId = String(body.backgroundId).slice(0, 20);
        if (body.dsl !== undefined) page.dsl = body.dsl;
        page.updatedAt = now();
        app.updatedAt = page.updatedAt;
        G.save();
        return G.sendJson(res, 200, { page: publicPage(page) });
      }
    }

    const pageDelMatch = pathname.match(/^\/api\/dev\/pages\/([^/]+)\/delete$/);
    if (pageDelMatch && req.method === "POST") {
      const v = devSpace();
      const idx = v.pages.findIndex(function (p) { return p.id === pageDelMatch[1]; });
      if (idx < 0) return G.fail(res, "页面不存在", 404);
      const page = v.pages[idx];
      const app = v.apps.find(function (a) { return a.id === page.appId; });
      if (!app || app.ownerId !== me.id) return G.fail(res, "无权操作该页面", 403);
      v.pages.splice(idx, 1);
      recalcQuotaEntries(app);
      app.updatedAt = now();
      G.save();
      G.auditLog(me.id, "", "dev_page_delete", "在应用 " + app.appId + " 删除页面 " + page.name);
      return G.sendJson(res, 200, { ok: true, quota: quotaOf(me.id) });
    }
    const capMatch = pathname.match(/^\/api\/dev\/apps\/([^/]+)\/capability$/);
    if (capMatch && req.method === "POST") {
      if (me.devEnabled !== true) return G.fail(res, "请先开启开发者模式", 400);
      const v = devSpace();
      const app = v.apps.find(function (a) { return a.id === capMatch[1] || a.appId === capMatch[1]; });
      if (!app) return G.fail(res, "应用不存在", 404);
      if (app.ownerId !== me.id) return G.fail(res, "无权操作该应用", 403);
      const body = await G.readBody(req);
      const kind = String(body.kind || "");
      if (kind !== "account" && kind !== "payment") return G.fail(res, "能力类型不合法", 400);
      if (!app.capabilityStatus) app.capabilityStatus = { account: "none", payment: "none" };
      if (app.capabilityStatus[kind] === "approved") return G.fail(res, "该能力已开通", 400);
      if (app.capabilityStatus[kind] === "pending") return G.fail(res, "该能力审核中，请勿重复申请", 400);
      const reason = String(body.reason || "").trim().slice(0, 200);
      app.capabilityStatus[kind] = "pending";
      app.updatedAt = now();
      if (!Array.isArray(v.capabilityApps)) v.capabilityApps = [];
      v.capabilityApps.push({ id: uid("cap"), appId: app.appId, appName: app.name, ownerId: me.id, ownerName: me.nickname, ownerNo: me.username, kind: kind, reason: reason, status: "pending", createdAt: now(), reviewedAt: 0, reviewerId: "", reviewerName: "", reviewNote: "" });
      G.save();
      G.auditLog(me.id, "", "dev_capability_apply", "申请能力 " + kind + " 应用 " + app.appId);
      return G.sendJson(res, 200, { app: publicApp(app, me.id) });
    }
    return false;
  } catch (e) {
    G.fail(res, "服务异常：" + e.message, 500);
    return true;
  }
}

module.exports = {
  init: function (opts) { G = opts; },
  handle: handle,
  devSpace: devSpace,
  publicApp: publicApp
};
