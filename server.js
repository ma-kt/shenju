/* ---------- 全局异常兜底：单个请求错误不得拖垮整个服务 ---------- */
process.on("uncaughtException", function (err) {
  try { console.error("[uncaughtException]", err && err.stack ? err.stack : err); } catch (e) {}
});
process.on("unhandledRejection", function (reason) {
  try { console.error("[unhandledRejection]", reason && reason.stack ? reason.stack : reason); } catch (e) {}
});
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFile, spawn } = require("child_process");
const mini = require("./mini");
const dev = require("./dev");
const docxBuild = require("./assets/office/docx-build");
const PORT = Number(process.env.PORT || 5050);
const PUBLIC_BASE = String(process.env.PUBLIC_BASE || "").replace(/\/+$/, "");
const MOBILE_DOMAIN = String(process.env.MOBILE_DOMAIN || "deeply").toLowerCase();
const ROOT = __dirname;
const ASSET_DIR = path.join(ROOT, "assets");
const DATA_ROOT = process.env.SHENJU_DATA_DIR ? path.resolve(process.env.SHENJU_DATA_DIR) : ROOT;
const REC_DIR = path.join(DATA_ROOT, "recordings");
fs.mkdirSync(REC_DIR, { recursive: true });
const CLOUD_DIR = path.join(DATA_ROOT, "cloud");
fs.mkdirSync(CLOUD_DIR, { recursive: true });
const OFFICE_DIR = path.join(DATA_ROOT, "data", "office");
fs.mkdirSync(OFFICE_DIR, { recursive: true });
const APK_FILE = process.env.SHENJU_APK || path.join(ROOT, "..", "..", "download", "shenju.apk");
const DB_FILE = process.env.SHENJU_DB
  ? path.resolve(process.env.SHENJU_DB)
  : path.join(DATA_ROOT, "data", "db.json");
const SESSION_TTL = 30 * 24 * 60 * 60 * 1000; // 30 天，活跃请求自动续期
const COLORS = ["#8b5cf6", "#5b8def", "#00a8a8", "#e17055", "#f0932b", "#6ab04c", "#9b59b6", "#4a90d9", "#e84393", "#00b894"];
const SERVER_START = Date.now();
const APP_VERSION2 = "0.0.2";
function emptyDb() {
  return { users: [], guilds: [], messages: {}, dmConvs: [], dms: {}, sessions: {}, voice: {}, reads: {}, posts: {}, groupBans: {}, mutes: {}, auditLogs: [], transactions: [], redpackets: [], behaviorLogs: [], recordings: [], shenjuCounter: 0, shenjuDate: "", config: {}, dev: {}, shortlinks: [], officeDocs: [], cloudFiles: [], community: [] };
}
function defaultConfig() {
  return {
    siteName: "深聚",
    announcement: "",
    registrationOpen: true,
    allowCreateGuild: true
  };
}
function getConfig() {
  return Object.assign(defaultConfig(), db.config || {});
}
function readDb() {
  try {
    const parsed = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
    const merged = Object.assign(emptyDb(), parsed || {});
    return merged;
  } catch (e) {
    return emptyDb();
  }
}
let db = readDb();
function ensureRootUser() {
  if (!db.users || !db.users.length) return;
  if (db.users.some(function (u) { return u.isRoot === true; })) return;
  const first = db.users.slice().sort(function (a, b) { return (a.createdAt || 0) - (b.createdAt || 0); })[0];
  if (!first) return;
  first.isRoot = true;
  try { save(); } catch (e) {}
}
function ensureWalletFields() {
  let dirty = false;
  (db.users || []).forEach(function (u) {
    if (typeof u.points !== "number") { u.points = 0; dirty = true; }
    if (typeof u.paySet !== "boolean") { u.paySet = false; dirty = true; }
    if (u.paySalt === undefined) { u.paySalt = ""; dirty = true; }
    if (u.payHash === undefined) { u.payHash = ""; dirty = true; }
  });
  if (!Array.isArray(db.transactions)) { db.transactions = []; dirty = true; }
  if (!Array.isArray(db.redpackets)) { db.redpackets = []; dirty = true; }
  if (dirty) { try { save(); } catch (e) {} }
}
function ensureDevFields() {
  let dirty = false;
  if (!db.dev || typeof db.dev !== "object") { db.dev = {}; dirty = true; }
  const v = db.dev;
  ["apps","pages","modules","components","backgrounds","capabilityApps"].forEach(function (k) { if (!Array.isArray(v[k])) { v[k] = []; dirty = true; } });
  if (!v.quotas || typeof v.quotas !== "object") { v.quotas = {}; dirty = true; }
  if (typeof v.appCounter !== "number") { v.appCounter = 0; dirty = true; }
  (db.users || []).forEach(function (u) {
    if (typeof u.devEnabled !== "boolean") { u.devEnabled = false; dirty = true; }
  });
  if (dirty) { try { save(); } catch (e) {} }
}
function ensureVipFields() {
  let dirty = false;
  (db.users || []).forEach(function (u) {
    if (typeof u.vipPermLevel !== "number") { u.vipPermLevel = 0; dirty = true; }
    if (typeof u.vipSubLevel !== "number") { u.vipSubLevel = 0; dirty = true; }
    if (typeof u.vipSubExpiry !== "number") { u.vipSubExpiry = 0; dirty = true; }
    if (typeof u.cloudSpace !== "number") { u.cloudSpace = 0; dirty = true; }
    if (typeof u.cloudBytes !== "number") { u.cloudBytes = Math.round((Number(u.cloudSpace) || 0) * CLOUD_UNIT_BYTES.GB); dirty = true; }
    if (typeof u.defaultPayMethod !== "string") { u.defaultPayMethod = "points"; dirty = true; }
  });
  if (dirty) { try { save(); } catch (e) {} }
}
function ensureAllFields() { ensureRootUser(); ensureWalletFields(); ensureDevFields(); ensureVipFields(); ensureOfficeFields(); }
function ensureOfficeFields() { if (!Array.isArray(db.officeDocs)) { db.officeDocs = []; try { save(); } catch (e) {} } }
const CLOUD_UNIT_BYTES = { MB: 1048576, GB: 1073741824, TB: 1099511627776 };
const CLOUD_MAX_BYTES = CLOUD_UNIT_BYTES.TB * 1024;
ensureAllFields();
// ===== VIP / SVIP 会员与云盘永久空间 =====
const VIP_BASE_SPACE_GB = 10;
const VIP_PRICE_PER_GB = 100;
const VIP_DISCOUNT = { normal: 0.9, vip: 0.85, svip: 0.8 };
const VIP_PLANS = {
  vip_month: { level: 1, days: 30, price: 300, label: "VIP 月卡", perm: false },
  vip_year:  { level: 1, days: 365, price: 3000, label: "VIP 年卡", perm: false },
  vip_perm:  { level: 1, days: 0, price: 9800, label: "VIP 永久", perm: true },
  svip_month:{ level: 2, days: 30, price: 600, label: "SVIP 月卡", perm: false },
  svip_year: { level: 2, days: 365, price: 6000, label: "SVIP 年卡", perm: false },
  svip_perm: { level: 2, days: 0, price: 19800, label: "SVIP 永久", perm: true }
};
function vipEffective(u) {
  if (!u) return 0;
  let lvl = Number(u.vipPermLevel) || 0;
  if ((Number(u.vipSubExpiry) || 0) > Date.now()) lvl = Math.max(lvl, Number(u.vipSubLevel) || 0);
  return lvl;
}
function vipDiscountOf(u) {
  const lvl = vipEffective(u);
  return lvl >= 2 ? VIP_DISCOUNT.svip : lvl >= 1 ? VIP_DISCOUNT.vip : VIP_DISCOUNT.normal;
}
function round2(n) { return Math.round((Number(n) || 0) * 100) / 100; }
function cloudBytesOf(amount, unit) {
  const u = String(unit || "GB").toUpperCase();
  const factor = CLOUD_UNIT_BYTES[u] || CLOUD_UNIT_BYTES.GB;
  return Math.max(0, Math.round(Number(amount) * factor));
}
function cloudGbEquiv(bytes) { return (Number(bytes) || 0) / CLOUD_UNIT_BYTES.GB; }
function cloudUserBytes(u) { return typeof (u && u.cloudBytes) === "number" ? u.cloudBytes : Math.round((Number(u && u.cloudSpace) || 0) * CLOUD_UNIT_BYTES.GB); }
function cloudTotalBytes(u) { return VIP_BASE_SPACE_GB * CLOUD_UNIT_BYTES.GB + cloudUserBytes(u); }
const PAY_METHODS = [
  { id: "points", name: "深聚积分", enabled: true, isDefault: true },
  { id: "wechat", name: "微信支付", enabled: false, isDefault: false },
  { id: "alipay", name: "支付宝", enabled: false, isDefault: false }
];
function payMethodList(user) {
  const def = user && user.defaultPayMethod ? String(user.defaultPayMethod) : "points";
  return PAY_METHODS.map(function (m) { return { id: m.id, name: m.name, enabled: m.enabled, isDefault: m.enabled && def === m.id }; });
}
function vipCloudPrice(gb, u) {
  const raw = Number(gb) * VIP_PRICE_PER_GB * vipDiscountOf(u);
  return Math.max(0.01, round2(raw));
}
// ===== Backblaze B2 云端持久化（录像归档 + 数据库备份，容器重启不丢）=====
const https = require("https");
const B2_KEY_ID = String(process.env.B2_KEY_ID || "");
const B2_APP_KEY = String(process.env.B2_APP_KEY || "");
const B2_BUCKET = String(process.env.B2_BUCKET || "");
const B2_BUCKET_ID = String(process.env.B2_BUCKET_ID || "");
const B2_REC_PREFIX = "recordings/";
const B2_DB_PREFIX = "db/";
const B2_MAX_BYTES = Number(process.env.B2_MAX_GB || 8) * 1024 * 1024 * 1024;
const B2_ENABLED = !!(B2_KEY_ID && B2_APP_KEY && B2_BUCKET);
let b2Auth = null;
let b2AuthExpire = 0;
let dbBackupTimer = null;
mini.init({
  getDb: function () { return db; },
  save: save,
  sendJson: sendJson,
  fail: fail
});
dev.init({
  getDb: function () { return db; },
  save: save,
  sendJson: sendJson,
  fail: fail,
  readBody: readBody,
  uid: uid,
  auditLog: auditLog,
  userById: userById,
  verifyPass: verifyPass
});
function save() {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  const tmp = DB_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmp, DB_FILE);
  scheduleDbBackup();
}
function uid(prefix) {
  return prefix + crypto.randomBytes(9).toString("hex");
}
const SHENJU_BATCH_SIZE = 20;
function pad2(n) {
  return String(n).padStart(2, "0");
}
function todayKey() {
  const n = new Date();
  return String(n.getFullYear()).slice(2) + pad2(n.getMonth() + 1) + pad2(n.getDate());
}
function nextShenjuNo() {
  const tk = todayKey();
  if (db.shenjuDate !== tk) { db.shenjuDate = tk; db.shenjuCounter = 0; }
  let seq = (db.shenjuCounter || 0) + 1;
  let no = tk + String(seq).padStart(2, "0");
  let guard = 0;
  while (db.users.some(function (u) { return u.username === no; }) && guard < 1000) {
    seq += 1; guard += 1;
    no = tk + String(seq).padStart(2, "0");
  }
  db.shenjuCounter = seq;
  return no;
}
function hashPass(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}
function verifyPass(user, password) {
  const hash = hashPass(password, user.salt);
  try {
    return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(user.hash, "hex"));
  } catch (e) {
    return false;
  }
}
const CORS_ORIGIN_LIST = String(process.env.CORS_ORIGINS || "")
  .split(",").map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean);
function allowedOrigin(req) {
  const origin = req && req.headers && req.headers.origin;
  if (!origin) return "";
  try {
    const host = new URL(origin).host;
    if (host && host === (req.headers.host || "")) return origin;
  } catch (e) {}
  if (CORS_ORIGIN_LIST.indexOf(String(origin).toLowerCase()) >= 0) return origin;
  // 公开音乐接口：APK WebView 与第三方前端跨域调用放行（免登录、无需 cookie）
  const p = req && req.url ? String(req.url) : "";
  if (p.indexOf("/api/kam/") === 0 || p.indexOf("/api/music/proxy") === 0) return origin;
  return "";
}
function sendJson(res, code, payload) {
  const body = JSON.stringify(payload);
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Credentials": "true"
  };
  const ao = allowedOrigin(res.req);
  if (ao) { headers["Access-Control-Allow-Origin"] = ao; headers["Vary"] = "Origin"; }
  res.writeHead(code, headers);
  res.end(body);
}
function sendHtml(res, html, code) {
  res.writeHead(code || 200, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-cache, no-store, must-revalidate"
  });
  res.end(html);
}
function fail(res, message, code) {
  sendJson(res, code || 400, { error: message });
}
function readBody(req) {
  return new Promise(function (resolve) {
    let raw = "";
    let size = 0;
    req.on("data", function (chunk) {
      size += chunk.length;
      if (size > 512 * 1024) {
        req.destroy();
        return resolve({});
      }
      raw += chunk;
    });
    req.on("end", function () {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (e) {
        resolve({});
      }
    });
    req.on("error", function () {
      resolve({});
    });
  });
}
function readRaw(req, maxBytes) {
  return new Promise(function (resolve) {
    const chunks = [];
    let size = 0;
    let aborted = false;
    req.on("data", function (c) { size += c.length; if (size > maxBytes) { aborted = true; req.destroy(); return; } chunks.push(c); });
    req.on("end", function () { resolve(aborted ? null : Buffer.concat(chunks)); });
    req.on("error", function () { resolve(null); });
  });
}


function b2Log(m) { console.log("[B2] " + m); }
function b2Https(method, url, headers, body) {
  return new Promise(function (resolve, reject) {
    let u;
    try { u = new URL(url); } catch (e) { return reject(e); }
    const opts = { method: method, hostname: u.hostname, port: u.port || 443, path: u.pathname + u.search, headers: headers || {} };
    const req = https.request(opts, function (res) {
      if ((res.statusCode === 301 || res.statusCode === 302 || res.statusCode === 303 || res.statusCode === 307 || res.statusCode === 308) && res.headers.location) {
        const nm = (res.statusCode === 307 || res.statusCode === 308) ? method : "GET";
        const nb = (res.statusCode === 307 || res.statusCode === 308) ? body : undefined;
        return b2Https(nm, res.headers.location, headers, nb).then(resolve, reject);
      }
      const chunks = [];
      res.on("data", function (c) { chunks.push(c); });
      res.on("end", function () { resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }); });
    });
    req.on("error", reject);
    req.setTimeout(60000, function () { req.destroy(new Error("timeout")); });
    if (body) req.write(body);
    req.end();
  });
}
function b2Authorize() {
  const token = Buffer.from(B2_KEY_ID + ":" + B2_APP_KEY).toString("base64");
  return b2Https("GET", "https://api.backblazeb2.com/b2api/v3/b2_authorize_account", { Authorization: "Basic " + token }).then(function (r) {
    if (r.status !== 200) throw new Error("authorize " + r.status + " " + r.body.toString());
    const j = JSON.parse(r.body.toString());
    b2Auth = { apiUrl: j.apiUrl, downloadUrl: j.downloadUrl, authToken: j.authorizationToken, bucketId: (j.allowed && j.allowed.bucketId) || B2_BUCKET_ID };
    b2AuthExpire = Date.now() + 23 * 3600 * 1000;
    b2Log("authorized bucket=" + b2Auth.bucketId);
    return b2Auth;
  });
}
function b2EnsureAuth() {
  if (b2Auth && Date.now() < b2AuthExpire) return Promise.resolve(b2Auth);
  return b2Authorize();
}
function b2Api(pathName, payload) {
  return b2EnsureAuth().then(function (a) {
    const body = Buffer.from(JSON.stringify(payload || {}), "utf8");
    return b2Https("POST", a.apiUrl + pathName, { Authorization: a.authToken, "Content-Type": "application/json", "Content-Length": body.length }, body).then(function (r) {
      if (r.status !== 200) throw new Error(pathName + " " + r.status + " " + r.body.toString());
      return JSON.parse(r.body.toString());
    });
  });
}
function b2UploadFile(fileName, buf, contentType) {
  return b2EnsureAuth().then(function (a) {
    return b2Api("/b2api/v3/b2_get_upload_url", { bucketId: a.bucketId }).then(function (up) {
      const sha1 = crypto.createHash("sha1").update(buf).digest("hex");
      return b2Https("POST", up.uploadUrl, { Authorization: up.authorizationToken, "Content-Type": contentType || "application/octet-stream", "Content-Length": buf.length, "X-Bz-File-Name": fileName, "X-Bz-Content-Sha1": sha1 }, buf).then(function (r) {
        if (r.status !== 200) throw new Error("upload " + r.status + " " + r.body.toString());
        return JSON.parse(r.body.toString());
      });
    });
  });
}
function b2DownloadFile(fileName) {
  return b2EnsureAuth().then(function (a) {
    const enc = fileName.split("/").map(function (seg) { return encodeURIComponent(seg); }).join("/");
    const url = a.downloadUrl + "/file/" + encodeURIComponent(B2_BUCKET) + "/" + enc;
    return b2Https("GET", url, { Authorization: a.authToken }).then(function (r) {
      if (r.status === 404) return null;
      if (r.status !== 200) throw new Error("download " + fileName + " " + r.status);
      return r.body;
    });
  });
}
function b2ListFiles(prefix) {
  let start = "";
  const all = [];
  function page() {
    const payload = { bucketId: b2Auth.bucketId, maxFileCount: 1000, prefix: prefix };
    if (start) payload.startFileName = start;
    return b2Api("/b2api/v3/b2_list_file_names", payload).then(function (j) {
      (j.files || []).forEach(function (f) { all.push(f); });
      if (j.nextFileName) { start = j.nextFileName; return page(); }
      return all;
    });
  }
  return b2EnsureAuth().then(page);
}
function b2DeleteFile(fileName, fileId) {
  return b2Api("/b2api/v3/b2_delete_file_version", { fileName: fileName, fileId: fileId }).catch(function () {});
}
function archiveRecordingToB2(fname) {
  if (!B2_ENABLED) return Promise.resolve(false);
  const fp = path.join(REC_DIR, fname);
  return new Promise(function (resolve) {
    fs.readFile(fp, function (err, buf) {
      if (err || !buf || !buf.length) { resolve(false); return; }
      b2UploadFile(B2_REC_PREFIX + fname, buf, "video/webm").then(function () {
        b2Log("archived " + fname + " (" + buf.length + ")");
        try { fs.unlinkSync(fp); } catch (e) {}
        resolve(true);
      }).catch(function (e) { b2Log("archive FAIL " + fname + ": " + e.message); resolve(false); });
    });
  });
}
function scheduleDbBackup(delayMs) {
  if (!B2_ENABLED) return;
  if (dbBackupTimer) return;
  dbBackupTimer = setTimeout(function () { dbBackupTimer = null; backupDbToB2(); }, delayMs || 30000);
}
function backupDbToB2() {
  if (!B2_ENABLED) return Promise.resolve(false);
  try { save(); } catch (e) {}
  const buf = Buffer.from(JSON.stringify(db), "utf8");
  const fname = B2_DB_PREFIX + "db-" + Date.now() + ".json";
  return b2UploadFile(fname, buf, "application/json").then(function () {
    b2Log("db backed up -> " + fname + " (" + buf.length + ")");
    b2ListFiles(B2_DB_PREFIX).then(function (files) {
      const sorted = files.slice().sort(function (a, b) { return (b.uploadTimestamp || 0) - (a.uploadTimestamp || 0); });
      sorted.slice(3).forEach(function (f) { b2DeleteFile(f.fileName, f.fileId); });
    }).catch(function () {});
    return true;
  }).catch(function (e) { b2Log("db backup FAIL: " + e.message); return false; });
}
function restoreDbFromB2() {
  if (!B2_ENABLED) return Promise.resolve(false);
  return b2ListFiles(B2_DB_PREFIX).then(function (files) {
    const sorted = files.slice().sort(function (a, b) { return (b.uploadTimestamp || 0) - (a.uploadTimestamp || 0); });
    if (!sorted.length) return false;
    const latest = sorted[0];
    return b2DownloadFile(latest.fileName).then(function (buf) {
      if (!buf) return false;
      const parsed = JSON.parse(buf.toString("utf8"));
      db = Object.assign(emptyDb(), parsed || {});
      if (!db.shenjuCounter) db.shenjuCounter = (db.users || []).length;
      b2Log("db restored from " + latest.fileName + " users=" + (db.users || []).length);
      return true;
    });
  }).catch(function (e) { b2Log("restore FAIL: " + e.message); return false; });
}
function b2CleanupOld() {
  if (!B2_ENABLED) return;
  b2ListFiles(B2_REC_PREFIX).then(function (files) {
    let total = 0;
    files.forEach(function (f) { total += Number(f.contentLength) || 0; });
    b2Log("recordings: " + files.length + " files, " + (total / 1048576).toFixed(1) + "MB / cap " + (B2_MAX_BYTES / 1073741824).toFixed(0) + "GB");
    if (total <= B2_MAX_BYTES) return;
    const sorted = files.slice().sort(function (a, b) { return (a.uploadTimestamp || 0) - (b.uploadTimestamp || 0); });
    let freed = 0, changed = false;
    sorted.forEach(function (f) {
      if (total - freed <= B2_MAX_BYTES) return;
      const sz = Number(f.contentLength) || 0;
      b2DeleteFile(f.fileName, f.fileId);
      const base = f.fileName.slice(B2_REC_PREFIX.length);
      if (Array.isArray(db.recordings)) {
        const idx = db.recordings.findIndex(function (r) { return r.filename === base; });
        if (idx >= 0) { db.recordings.splice(idx, 1); changed = true; }
      }
      freed += sz;
    });
    if (freed > 0) { b2Log("cleaned " + (freed / 1048576).toFixed(1) + "MB old recordings"); if (changed) { try { save(); } catch (e) {} } }
  }).catch(function (e) { b2Log("cleanup FAIL: " + e.message); });
}

const LOGIN_FAIL_LIMIT = 5;
const LOGIN_LOCK_MS = 60 * 1000;
const LOGIN_WINDOW_MS = 5 * 60 * 1000;
const loginFails = {};
function clientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (fwd) return String(fwd).split(",")[0].trim();
  return req.socket && req.socket.remoteAddress ? req.socket.remoteAddress : "";
}
function loginCheck(req, username) {
  const key = clientIp(req) + "|" + String(username || "").trim().toLowerCase();
  const rec = loginFails[key];
  const now = Date.now();
  if (rec && rec.lockUntil > now) {
    return { blocked: true, wait: Math.ceil((rec.lockUntil - now) / 1000) };
  }
  return { blocked: false, key: key };
}
function loginFail(key) {
  const now = Date.now();
  let rec = loginFails[key];
  if (!rec || now - rec.firstAt > LOGIN_WINDOW_MS) {
    rec = { count: 0, firstAt: now, lockUntil: 0 };
    loginFails[key] = rec;
  }
  rec.count += 1;
  if (rec.count >= LOGIN_FAIL_LIMIT) rec.lockUntil = now + LOGIN_LOCK_MS;
}
function loginClear(key) { delete loginFails[key]; }
function parseCookies(req) {
  const raw = req.headers.cookie || "";
  const out = {};
  raw.split(";").forEach(function (part) {
    const i = part.indexOf("=");
    if (i < 0) return;
    out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  });
  return out;
}
function userById(id) {
  return db.users.find(function (u) { return u.id === id; }) || null;
}
function isOnline(id) {
  const now = Date.now();
  return Object.keys(db.sessions).some(function (sid) {
    const s = db.sessions[sid];
    return s && s.userId === id && s.expires > now;
  });
}
function publicUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    username: u.username,
    shenjuNo: u.username,
    name: u.nickname,
    color: u.color,
    online: isOnline(u.id),
    avatar: u.avatar || "",
    gender: u.gender || "male",
    region: u.region || "",
    hometown: u.hometown || "",
    signatures: u.signatures || [],
    onboarded: u.onboarded !== false,
    friendLevels: u.friendLevels || {},
    visited: u.visited || [],
    isRoot: u.isRoot === true,
    isBanned: u.isBanned === true,
    points: u.points || 0,
    vipLevel: vipEffective(u),
    vipExpiry: u.vipSubExpiry || 0,
    vipPermanent: (u.vipPermLevel || 0) > 0,
    cloudSpace: u.cloudSpace || 0,
    devEnabled: u.devEnabled === true,
    paySet: u.paySet === true,
    isGuest: u.isGuest === true
  };
}
function payVerify(user, password) {
  if (!user || user.paySet !== true || !user.paySalt || !user.payHash) return false;
  const hash = hashPass(String(password || ""), user.paySalt);
  try { return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(user.payHash, "hex")); } catch (e) { return false; }
}
function userByNoOrId(ref) {
  const r = String(ref || "").trim();
  if (!r) return null;
  return db.users.find(function (u) { return u.id === r || u.username === r; }) || null;
}
function sessionUser(req, res) {
  const sid = parseCookies(req).sid || String(((req.headers && req.headers["x-shenju-sid"]) || "")).trim();
  if (!sid) return null;
  const s = db.sessions[sid];
  if (!s) return null;
  const now = Date.now();
  if (s.expires < now) {
    delete db.sessions[sid];
    try { if (res) res.setHeader("Set-Cookie", cookieFor("", true)); } catch (e) {}
    save();
    return null;
  }
  const u = userById(s.userId);
  if (u && u.isBanned === true) return null;
  // 滑动续期：每次活跃请求把过期时间推后 30 天；30 天内无任何请求才会真正登出。常登录用户永不过期。
  const newExp = now + SESSION_TTL;
  if (newExp - s.expires > 60 * 1000) {
    s.expires = newExp;
    save();
    try { if (res) res.setHeader("Set-Cookie", cookieFor(sid, false)); } catch (e) {}
  }
  return u;
}
function createSession(userId) {
  const sid = uid("s");
  db.sessions[sid] = { userId: userId, expires: Date.now() + SESSION_TTL };
  save();
  return sid;
}
function cookieFor(sid, clear) {
  if (clear) return "sid=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0";
  return "sid=" + sid + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" + Math.floor(SESSION_TTL / 1000);
}
function guildById(id) {
  return db.guilds.find(function (g) { return g.id === id; }) || null;
}
function channelById(chId) {
  for (let i = 0; i < db.guilds.length; i++) {
    const g = db.guilds[i];
    for (let j = 0; j < g.categories.length; j++) {
      const chs = g.categories[j].channels;
      for (let k = 0; k < chs.length; k++) {
        if (chs[k].id === chId) return { guild: g, channel: chs[k] };
      }
    }
  }
  return null;
}
function isMember(g, userId) {
  return (g.memberIds || []).indexOf(userId) >= 0;
}
function guildAdminRole(g, userId) {
  if (!g) return null;
  if (g.ownerId === userId) return "owner";
  if ((g.adminIds || []).indexOf(userId) >= 0) return "admin";
  return null;
}
function locatePost(postId) {
  const keys = Object.keys(db.posts || {});
  for (let i = 0; i < keys.length; i++) {
    const list = db.posts[keys[i]] || [];
    const idx = list.findIndex(function (p) { return p.id === postId; });
    if (idx >= 0) return { list: list, idx: idx, post: list[idx], channelId: keys[i] };
  }
  return null;
}
function publicPost(p, viewerId) {
  const u = userById(p.authorId);
  return {
    id: p.id,
    channelId: p.channelId,
    title: p.title,
    content: p.content,
    status: p.status,
    isPinned: !!p.isPinned,
    isEssence: !!p.isEssence,
    likes: (p.likes || []).length,
    liked: viewerId ? (p.likes || []).indexOf(viewerId) >= 0 : false,
    createdAt: p.createdAt,
    author: {
      id: p.authorId,
      name: u ? u.nickname : "未知用户",
      color: u ? u.color : "#7f8fa6",
      avatar: u ? u.avatar || "" : ""
    },
    comments: (p.comments || []).map(function (c) {
      const cu = userById(c.authorId);
      return {
        id: c.id,
        content: c.content,
        folded: !!c.folded,
        createdAt: c.createdAt,
        author: {
          id: c.authorId,
          name: cu ? cu.nickname : "未知用户",
          color: cu ? cu.color : "#7f8fa6",
          avatar: cu ? cu.avatar || "" : ""
        }
      };
    })
  };
}
function auditLog(operatorId, guildId, actionType, detail) {
  db.auditLogs = db.auditLogs || [];
  db.auditLogs.push({
    id: uid("log"),
    operatorId: operatorId,
    guildId: guildId,
    actionType: actionType,
    detail: detail,
    createdAt: Date.now()
  });
  if (db.auditLogs.length > 2000) db.auditLogs = db.auditLogs.slice(-2000);
  save();
}
function groupKey(guildId, groupId) {
  return guildId + ":" + groupId;
}
function memberOf(g, userId) {
  const u = userById(userId);
  if (!u) return null;
  const online = isOnline(userId);
  return {
    id: userId,
    name: u.nickname,
    shenjuNo: u.username,
    color: u.color,
    devEnabled: u.devEnabled === true,
    role: userId === "owner" ? "owner" : "member",
    online: online,
    status: online ? "在线" : "离线",
    avatar: u.avatar || "",
    gender: u.gender || "male",
    region: u.region || "",
    hometown: u.hometown || "",
    signatures: u.signatures || []
  };
}
function publicGuild(g) {
  const voiceUsers = {};
  g.categories.forEach(function (cat) {
    cat.channels.forEach(function (ch) {
      if (ch.type === "voice") voiceUsers[ch.id] = (db.voice[ch.id] || []).slice();
    });
  });
  return {
    id: g.id,
    name: g.name,
    icon: g.icon,
    color: g.color,
    sub: g.sub || "",
    announcement: g.announcement || "",
    ownerId: g.ownerId,
    memberCount: (g.memberIds || []).length,
    categories: g.categories,
    members: (g.memberIds || []).map(function (id) { return memberOf(g, id); }).filter(Boolean),
    voiceUsers: voiceUsers
  };
}
function publicMessage(m) {
  const u = userById(m.authorId);
  return {
    id: m.id,
    ts: m.ts,
    text: m.text,
    type: m.type || "text",
    meta: m.meta || null,
    edited: !!m.edited,
    replyTo: m.replyTo || null,
    reactions: m.reactions || {},
    author: {
      id: m.authorId,
      name: u ? u.nickname : "未知用户",
      color: u ? u.color : "#7f8fa6",
      online: isOnline(m.authorId),
      avatar: u ? u.avatar || "" : ""
    }
  };
}
function convsFor(userId) {
  const out = [];
  db.guilds.forEach(function (g) {
    if (!isMember(g, userId)) return;
    g.categories.forEach(function (cat) {
      cat.channels.forEach(function (ch) {
        if (ch.type !== "text") return;
        const list = db.messages[ch.id] || [];
        if (!list.length) return;
        const last = list[list.length - 1];
        const u = userById(last.authorId);
        out.push({
          id: "conv-" + ch.id,
          type: "channel",
          name: g.name + " · " + ch.name,
          emoji: g.icon,
          color: g.color,
          preview: (u ? u.nickname : "用户") + "：" + String(last.text).slice(0, 40),
          ts: last.ts,
          unread: unreadOf(userId, ch.id, list),
          guildId: g.id,
          channelId: ch.id
        });
      });
    });
  });
  db.dmConvs.forEach(function (c) {
    if (c.users.indexOf(userId) < 0) return;
    const peerId = c.users.filter(function (x) { return x !== userId; })[0];
    const peer = userById(peerId);
    const list = db.dms[c.id] || [];
    const last = list[list.length - 1];
    out.push({
      id: c.id,
      type: "dm",
      name: peer ? peer.nickname : "未知用户",
      emoji: peer ? peer.nickname.slice(0, 1) : "?",
      color: peer ? peer.color : "#7f8fa6",
      avatar: peer ? peer.avatar || "" : "",
      preview: last ? (last.type === "transfer" ? "[转账] " + ((last.meta && last.meta.amount) || 0) + " 积分" : (last.type === "redpacket" ? "[积分红包] " + ((last.meta && last.meta.amount) || 0) + " 积分" : String(last.text).slice(0, 40))) : "开始聊天吧",
      ts: last ? last.ts : c.createdAt,
      unread: unreadOf(userId, c.id, list),
      peerDevEnabled: peer ? (peer.devEnabled === true) : false,
      peerId: peerId
    });
  });
  out.sort(function (a, b) { return b.ts - a.ts; });
  return out;
}
function findDmConv(id) {
  return db.dmConvs.find(function (c) { return c.id === id; }) || null;
}
function locateMessage(id) {
  const chKeys = Object.keys(db.messages);
  for (let i = 0; i < chKeys.length; i++) {
    const list = db.messages[chKeys[i]];
    const idx = list.findIndex(function (m) { return m.id === id; });
    if (idx >= 0) return { list: list, idx: idx, scope: "channel", key: chKeys[i] };
  }
  const dmKeys = Object.keys(db.dms);
  for (let i = 0; i < dmKeys.length; i++) {
    const list = db.dms[dmKeys[i]];
    const idx = list.findIndex(function (m) { return m.id === id; });
    if (idx >= 0) return { list: list, idx: idx, scope: "dm", key: dmKeys[i] };
  }
  return null;
}
function markRead(userId, key) {
  if (!db.reads[userId]) db.reads[userId] = {};
  db.reads[userId][key] = Date.now();
}
function unreadOf(userId, key, list) {
  const msgs = list || db.messages[key] || [];
  const seen = (db.reads[userId] || {})[key] || 0;
  return msgs.filter(function (m) { return m.ts > seen && m.authorId !== userId; }).length;
}
function dmWordCount(text) {
  return String(text == null ? "" : text).replace(/[\s\p{P}\p{S}]/gu, "").length;
}
function pushMessage(scope, key, userId, text, replyTo, opts) {
  const list = scope === "dm" ? (db.dms[key] = db.dms[key] || []) : (db.messages[key] = db.messages[key] || []);
  opts = opts || {};
  const msg = {
    id: uid("m"),
    authorId: userId,
    ts: Date.now(),
    text: text,
    type: opts.type || "text",
    meta: opts.meta || null,
    reactions: {},
    replyTo: replyTo || null,
    edited: false
  };
  list.push(msg);
  save();
  return msg;
}

function strangerDmCountToday(userId) {
  const u = userById(userId);
  if (!u) return 0;
  const d = new Date();
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  let n = 0;
  db.dmConvs.forEach(function (c) {
    if (!c.users || c.users.indexOf(userId) < 0) return;
    const peerId = c.users.filter(function (x) { return x !== userId; })[0];
    if (u.friendLevels && u.friendLevels[peerId] > 0) return;
    const list = db.dms[c.id] || [];
    for (let i = 0; i < list.length; i++) {
      const m = list[i];
      if (m.authorId === userId && m.ts >= start && (!m.type || m.type === "text")) n++;
    }
  });
  return n;
}

/* ---------- 页面路由 ---------- */
function pageHtml(mode, musicOnly) {
  const title = musicOnly ? "深聚音乐" : (mode === "mobile" ? "深聚 · 手机版" : "深聚 · 电脑版");
  return [
    "<!DOCTYPE html>",
    '<html lang="zh-CN">',
    "<head>",
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />',
    '<meta name="theme-color" content="#ffffff" />',
    '<meta name="mobile-web-app-capable" content="yes" />',
    '<meta name="apple-mobile-web-app-capable" content="yes" />',
    '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />',
    '<meta name="apple-mobile-web-app-title" content="深聚" />',
    '<meta name="format-detection" content="telephone=no" />',
    "<title>" + title + "</title>",
    '<link rel="manifest" href="/manifest.json" />',
    '<link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/icon-180.png" />',
    '<link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/icon-192.png" />',
    '<link rel="icon" type="image/png" sizes="512x512" href="/assets/icons/icon-512.png" />',
    '<link rel="stylesheet" href="/assets/app.css?v=' + currentAssetHash + '" />',
    "</head>",
    '<body class="mode-' + mode + '">',
    '<div id="root"></div>',
    '<script>window.APP_MODE = "' + mode + '";</script>',
    musicOnly ? '<script>window.APP_MUSIC_ONLY = true;</script>' : '',
    '<script>window.APP_DOMAIN = "' + MOBILE_DOMAIN + '";</script>',
    '<script src="/assets/echarts.min.js?v=' + currentAssetHash + '"></script>',
    '<script src="/assets/mini-ui.js?v=' + currentAssetHash + '"></script>',
    '<script src="/assets/regions.js?v=' + currentAssetHash + '"></script>',
    '<script src="/assets/core.js?v=' + currentAssetHash + '"></script>',
    '<script src="/assets/' + (mode === "mobile" ? "mobile.js" : "desktop.js") + '?v=' + currentAssetHash + '"></script>',
    (mode === "mobile" ? '' : '<script src="/assets/desktop-shell.js?v=' + currentAssetHash + '"></script>'),
    (mode === "mobile" ? '<script src="/assets/mobile-shell.js?v=' + currentAssetHash + '"></script>' : ''),
    '<script src="/assets/app.js?v=' + currentAssetHash + '"></script>',
    '<script src="/assets/music.js?v=' + currentAssetHash + '"></script>',
    '<script>window.addEventListener("error",function(e){try{fetch("/_diag/log",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({t:"err",m:e.message||String(e),src:(e.filename||"")+":"+(e.lineno||"")})}).catch(function(){})}catch(_){}});</script>',
    '<script>window.addEventListener("unhandledrejection",function(e){try{var r=e.reason||{};fetch("/_diag/log",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({t:"rej",m:r.message||String(r)})}).catch(function(){})}catch(_){}});</script>',musicOnly ? '<script>if("serviceWorker" in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister()})})}if("caches" in window){caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k)})})}</script>' : '<script>if("serviceWorker" in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister()})}).catch(function(){});}if("caches" in window){caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k)})}).catch(function(){});}</script>',
    "</body>",
    "</html>"
  ].join("\n");
}
function hostMode(req) {
  const host = String(req.headers.host || "").toLowerCase().split(":")[0];
  if (host.startsWith(MOBILE_DOMAIN + ".")) return "mobile";
  if (host.startsWith("pc.") || host.startsWith("desktop.")) return "desktop";
  return null;
}
function pageMode(req) {
  try {
    const _u = new URL(req.url, "http://x");
    if (_u.searchParams.get("mode") === "mobile") return "mobile";
    if (_u.searchParams.get("mode") === "desktop") return "desktop";
  } catch (e) {}
  const mode = hostMode(req);
  if (mode) return mode;
  const ua = String(req.headers["user-agent"] || "").toLowerCase();
  return /(android|iphone|ipad|ipod|mobile)/.test(ua) ? "mobile" : "desktop";
}
/* ---------- 深聚办公 Word ---------- */
function officeGuestUser() {
  let u = db.users.find(function (x) { return x.username === "office_guest"; });
  if (u) return u;
  const salt = crypto.randomBytes(16).toString("hex");
  u = {
    id: uid("u"), username: "office_guest", nickname: "本地访客", avatar: "", gender: "male",
    region: "", hometown: "", signatures: [], color: COLORS[0],
    salt: salt, hash: hashPass("office-guest-local", salt),
    isRoot: false, onboarded: false, friendLevels: {}, visited: [], points: 0,
    paySalt: "", payHash: "", paySet: false, createdAt: Date.now()
  };
  db.users.push(u);
  save();
  return u;
}
function officeLocalHtml() {
  return [
    "<!DOCTYPE html>",
    '<html lang="zh-CN">',
    "<head>",
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    "<title>深聚办公 · 本地文档</title>",
    '<link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/icon-192.png" />',
    '<link rel="stylesheet" href="/assets/office/office.css" />',
    '<link rel="stylesheet" href="/assets/office/editor.css" />',
    "</head>",
    '<body style="background:#f5f7fb">',
    '<div id="office-app" style="height:100vh">',
    '  <main id="office-main">',
    '    <div id="office-topbar">',
    '      <input id="office-local-title" class="office-title" placeholder="本地文档" readonly />',
    '      <span id="office-local-status" class="office-status"></span>',
    '      <button id="office-local-save" class="office-btn" title="保存到原文件 (Ctrl+S)">保存</button>',
    '    </div>',
    '    <div id="office-editor-host"></div>',
    '  </main>',
    '</div>',
    '<script src="/assets/office/editor.js"></script>',
    '<script src="/assets/office/office-local.js"></script>',
    "</body>",
    "</html>"
  ].join("\n");
}
function isLocalRequest(req) {
  const addr = String((req.socket && req.socket.remoteAddress) || "");
  return addr === "127.0.0.1" || addr === "::1" || addr === "::ffff:127.0.0.1";
}
function resolveLocalDocx(p) {
  const a = path.resolve(String(p || ""));
  if (!/\.docx$/i.test(a)) return null;
  try { if (fs.existsSync(a) && fs.statSync(a).isFile()) return a; } catch (e) {}
  return null;
}
function htmlToPlainText(html) {
  const s = String(html || "")
    .replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|tr|li)>/gi, "\n")
    .replace(/<\/td>/gi, "\t")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  return trimText(s.split("\n").map(function (l) { return l.replace(/\s+$/g, ""); }).join("\n"));
}
function htmlToMarkdown(html) {
  let s = String(html || "")
    .replace(/<h1(?:\s[^>]*)?>/gi, "\n# ")
    .replace(/<h2(?:\s[^>]*)?>/gi, "\n## ")
    .replace(/<h3(?:\s[^>]*)?>/gi, "\n### ")
    .replace(/<h4(?:\s[^>]*)?>/gi, "\n#### ")
    .replace(/<h5(?:\s[^>]*)?>/gi, "\n##### ")
    .replace(/<h6(?:\s[^>]*)?>/gi, "\n###### ")
    .replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<\/(p|h[1-6])>/gi, "\n")
    .replace(/<table[^>]*>/gi, "\n")
    .replace(/<\/table>/gi, "\n")
    .replace(/<\/tr>/gi, "\n")
    .replace(/<\/t[dh]>/gi, " | ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  return trimText(s.split("\n").map(function (l) { return l.replace(/[ \t]+$/g, "").replace(/^[ \t]+/, ""); }).filter(function (l) { return l.length > 0; }).join("\n"));
}
function trimText(s) { return String(s || "").replace(/\n{3,}/g, "\n\n").trim(); }
function officeHtml() {
  return [
    "<!DOCTYPE html>",
    '<html lang="zh-CN">',
    "<head>",
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    "<title>深聚办公 · Word</title>",
    '<link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/icon-192.png" />',
    '<link rel="stylesheet" href="/assets/office/office.css" />',
    '<link rel="stylesheet" href="/assets/office/editor.css" />',
    "</head>",
    '<body>',
    '<div id="office-app">',
    '  <aside id="office-sidebar">',
    '    <div class="office-brand">深聚办公</div>',
    '    <div class="office-sub">Word 文档</div>',
    '    <button id="office-new" class="office-new-btn">＋ 新建文档</button>',
    '    <div id="office-list" class="office-list"></div>',
    '    <a class="office-back" href="/desktop">← 返回深聚</a>',
    '  </aside>',
    '  <main id="office-main">',
    '    <div id="office-topbar">',
    '      <input id="office-title" class="office-title" placeholder="未命名文档" />',
    '      <span id="office-status" class="office-status"></span>',
    '      <button id="office-download" class="office-btn" title="下载当前文档为 .docx">下载</button>',
    '    </div>',
    '    <div id="office-editor-host">',
    '      <div id="superdoc-toolbar" style="display:none"></div>',
    '      <div id="superdoc" style="display:none"></div>',
    '    </div>',
    '    <div id="office-empty" class="office-empty">从左侧选择或新建一个文档开始编辑</div>',
    '  </main>',
    '</div>',
    '<div id="office-loader" class="office-loader">正在加载编辑器…</div>',
    '<script>window.__officeShim=(function(){var msgs=[];var vscode={postMessage:function(m){msgs.push(m);if(window.__officeOnMsg)window.__officeOnMsg(m);}};window.acquireVsCodeApi=function(){return vscode;};window.__officePost=function(msg){window.postMessage(msg,location.origin);};window.__officeMsgs=msgs;return vscode;})();</script>',
    '<script src="/assets/office/superdoc-main.js"></script>',
    '<script src="/assets/office/editor.js"></script>',
    '<script src="/assets/office/office.js"></script>',
    "</body>",
    "</html>"
  ].join("\n");
}
async function handleOffice(req, res, pathname) {
  if (pathname.indexOf("/api/office/") !== 0) return false;
  const url = new URL(req.url, "http://localhost");
  if (pathname === "/api/office/local/html" || pathname === "/api/office/local/save") {
    if (!isLocalRequest(req)) { fail(res, "仅允许本机访问", 403); return true; }
    if (pathname === "/api/office/local/html" && req.method === "GET") {
      const fp = resolveLocalDocx(url.searchParams.get("file"));
      if (!fp) { fail(res, "文件无效或不存在", 400); return true; }
      try {
        const html = docxBuild.docxToHtml(fs.readFileSync(fp));
        return sendHtml(res, html);
      } catch (e) { return fail(res, "解析文档失败：" + e.message, 500); }
    }
    if (pathname === "/api/office/local/save" && req.method === "POST") {
      const body = await readBody(req).catch(function () { return {}; });
      const fp = resolveLocalDocx(body && body.file);
      if (!fp) { fail(res, "文件无效或不存在", 400); return true; }
      const html = String((body && body.html) || "");
      const baseName = path.basename(fp).replace(/\.docx$/i, "");
      const name = (String((body && body.name) || "").trim().slice(0, 80)) || baseName;
      try {
        const tpl = path.join(ASSET_DIR, "office", "blank.docx");
        let buf = docxBuild.htmlToDocx(html, fs.readFileSync(tpl));
        buf = docxBuild.stampMeta(buf, { title: name, creator: "访客" });
        fs.writeFileSync(fp, buf);
        return sendJson(res, 200, { ok: true, size: buf.length });
      } catch (e) { return fail(res, "保存失败：" + e.message, 500); }
    }
    return false;
  }
  const user = sessionUser(req, res);
  if (!user) { fail(res, "请先登录", 401); return true; }
  if (pathname === "/api/office/docs" && req.method === "GET") {
    const list = (db.officeDocs || []).filter(function (d) { return d.userId === user.id; })
      .map(function (d) { return { id: d.id, name: d.name, updatedAt: d.updatedAt, size: d.size }; })
      .sort(function (a, b) { return b.updatedAt - a.updatedAt; });
    return sendJson(res, 200, { docs: list });
  }
  if (pathname === "/api/office/docs" && req.method === "POST") {
    const body = await readBody(req).catch(function () { return "{}"; });
    let name = "未命名文档";
    try { const o = JSON.parse(body || "{}"); if (o.name && String(o.name).trim()) name = String(o.name).trim().slice(0, 80); } catch (e) {}
    const id = crypto.randomBytes(8).toString("hex");
    const now = Date.now();
    const doc = { id: id, userId: user.id, name: name, createdAt: now, updatedAt: now, size: 0 };
    try {
      const tpl = path.join(ASSET_DIR, "office", "blank.docx");
      const dst = path.join(OFFICE_DIR, id + ".docx");
      fs.copyFileSync(tpl, dst);
      doc.size = fs.statSync(dst).size;
    } catch (e) { return fail(res, "创建文档失败：" + e.message, 500); }
    if (!Array.isArray(db.officeDocs)) db.officeDocs = [];
    db.officeDocs.push(doc);
    save();
    return sendJson(res, 200, { id: id, name: name, updatedAt: now, size: doc.size });
  }
  const m = pathname.match(/^\/api\/office\/docs\/([a-zA-Z0-9_-]+)(?:\/(html|convert))?$/);
  if (!m) return false;
  const id = m[1];
  const sub = m[2] || "";
  const doc = (db.officeDocs || []).find(function (d) { return d.id === id; });
  if (!doc || doc.userId !== user.id) { fail(res, "文档不存在", 404); return true; }
  if (sub === "html" && req.method === "GET") {
    const fp = path.join(OFFICE_DIR, id + ".docx");
    if (!fs.existsSync(fp)) { fail(res, "文档文件缺失", 404); return true; }
    try {
      return sendHtml(res, docxBuild.docxToHtml(fs.readFileSync(fp)));
    } catch (e) { return fail(res, "解析文档失败：" + e.message, 500); }
  }
  if (sub === "convert" && req.method === "GET") {
    const fp = path.join(OFFICE_DIR, id + ".docx");
    if (!fs.existsSync(fp)) { fail(res, "文档文件缺失", 404); return true; }
    const fmt = String(url.searchParams.get("format") || "html").toLowerCase();
    try {
      const raw = fs.readFileSync(fp);
      if (fmt === "md" || fmt === "txt") {
        const html = docxBuild.docxToHtml(raw);
        const txt = fmt === "md" ? htmlToMarkdown(html) : htmlToPlainText(html);
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end(txt);
      }
      if (fmt === "docx") {
        res.writeHead(200, { "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "Content-Length": raw.length });
        return res.end(raw);
      }
      return sendHtml(res, docxBuild.docxToHtml(raw));
    } catch (e) { return fail(res, "导出失败：" + e.message, 500); }
  }
  if (sub === "" && req.method === "GET") {
    const fp = path.join(OFFICE_DIR, id + ".docx");
    if (!fs.existsSync(fp)) { fail(res, "文档文件缺失", 404); return true; }
    const st = fs.statSync(fp);
    res.writeHead(200, { "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "Content-Length": st.size });
    fs.createReadStream(fp).pipe(res);
    return true;
  }
  if (sub === "" && req.method === "PUT") {
    const fp = path.join(OFFICE_DIR, id + ".docx");
    const raw = await readRaw(req, 4 * 1024 * 1024);
    if (!raw || raw.length === 0) { fail(res, "内容为空", 400); return true; }
    let buf = raw;
    if (raw.length > 0 && raw[0] !== 0x50) {
      try {
        const tpl = path.join(ASSET_DIR, "office", "blank.docx");
        buf = docxBuild.htmlToDocx(raw.toString("utf8"), fs.readFileSync(tpl));
        buf = docxBuild.stampMeta(buf, { title: doc.name, creator: user.nickname || "访客" });
      } catch (e) { return fail(res, "内容转换失败：" + e.message, 500); }
    }
    fs.writeFileSync(fp, buf);
    doc.size = buf.length;
    doc.updatedAt = Date.now();
    save();
    return sendJson(res, 200, { ok: true, size: buf.length, updatedAt: doc.updatedAt });
  }
  if (req.method === "PATCH") {
    const o = await readBody(req).catch(function () { return {}; });
    if (o && o.name && String(o.name).trim()) { doc.name = String(o.name).trim().slice(0, 80); doc.updatedAt = Date.now(); save(); }
    return sendJson(res, 200, { ok: true, name: doc.name, updatedAt: doc.updatedAt });
  }
  if (req.method === "DELETE") {
    const fp = path.join(OFFICE_DIR, id + ".docx");
    try { fs.unlinkSync(fp); } catch (e) {}
    db.officeDocs = (db.officeDocs || []).filter(function (d) { return d.id !== id; });
    save();
    return sendJson(res, 200, { ok: true });
  }
  return false;
}
/* ---------- 接口 ---------- */
async function handleAuth(req, res, pathname) {
  if (pathname === "/api/register" && req.method === "POST") {
    if (getConfig().registrationOpen !== true && db.users.length > 0) return fail(res, "注册功能已关闭，请联系系统管理员", 403);
    const body = await readBody(req);
    const nickname = String(body.nickname || "").trim();
    const password = String(body.password || "");
    const avatar = String(body.avatar || "").trim();
    const gender = String(body.gender || "male").trim();
    const region = String(body.region || "").trim();
    const hometown = String(body.hometown || "").trim();
    const sigRaw = Array.isArray(body.signatures) ? body.signatures : [];
    if (password.length < 6 || password.length > 32) return fail(res, "密码需为 6-32 位");
    if (nickname.length < 1 || nickname.length > 20) return fail(res, "昵称需为 1-20 个字符");
    if (!["male", "female"].includes(gender)) return fail(res, "性别仅支持男或女");
    if (region.length > 120) return fail(res, "地区最多 120 个字符");
    if (hometown.length > 120) return fail(res, "故乡最多 120 个字符");
    const signatures = sigRaw
      .map(function (s) { return String(s == null ? "" : s).trim(); })
      .filter(function (s) { return s.length > 0; });
    if (signatures.length > 10) return fail(res, "个性签名最多 10 条");
    if (signatures.some(function (s) { return s.length > 100; })) return fail(res, "每条个性签名最多 100 字");
    if (avatar && (!/^data:image\//.test(avatar) || avatar.length > 200000)) return fail(res, "头像格式不合法");
    const username = nextShenjuNo();
    const salt = crypto.randomBytes(16).toString("hex");
    const isFirst = db.users.length === 0;
    const user = {
      id: uid("u"),
      username: username,
      nickname: nickname,
      avatar: avatar,
      gender: gender,
      region: region,
      hometown: hometown,
      signatures: signatures,
      color: COLORS[db.users.length % COLORS.length],
      salt: salt,
      hash: hashPass(password, salt),
      isRoot: isFirst,
      onboarded: false,
      friendLevels: {},
      visited: [],
      points: 100,
      paySalt: "",
      payHash: "",
      paySet: false,
      createdAt: Date.now()
    };
    db.users.push(user);
    if (isFirst) auditLog(user.id, "", "sys_first_root", "首个注册用户自动成为系统最高管理员");
    save();
    const sid = createSession(user.id);
    res.setHeader("Set-Cookie", cookieFor(sid, false));
    return sendJson(res, 200, { user: publicUser(user), token: sid });
  }
  if (pathname === "/api/login" && req.method === "POST") {
    const body = await readBody(req);
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    if (!username || !password) return fail(res, "请填写深聚号与密码");
    const lc = loginCheck(req, username);
    if (lc.blocked) return fail(res, "尝试过于频繁，请 " + lc.wait + " 秒后重试", 429);
    const user = db.users.find(function (u) { return u.username.toLowerCase() === username.toLowerCase(); });
    if (!user || !verifyPass(user, password)) { loginFail(lc.key); return fail(res, "深聚号或密码不正确", 401); }
    if (user.isBanned === true) return fail(res, "账号已被封禁，请联系管理员", 403);
    loginClear(lc.key);
    Object.keys(db.sessions).forEach(function (k) { if (db.sessions[k] && db.sessions[k].userId === user.id) delete db.sessions[k]; });
    const sid = createSession(user.id);
    res.setHeader("Set-Cookie", cookieFor(sid, false));
    return sendJson(res, 200, { user: publicUser(user), token: sid });
  }
  if (pathname === "/api/logout" && req.method === "POST") {
    const sid = parseCookies(req).sid;
    if (sid && db.sessions[sid]) {
      delete db.sessions[sid];
      save();
    }
    res.setHeader("Set-Cookie", cookieFor("", true));
    return sendJson(res, 200, { ok: true });
  }
  if (pathname === "/api/session" && req.method === "GET") {
    const u = sessionUser(req, res);
    const sid = parseCookies(req).sid || String(((req.headers && req.headers["x-shenju-sid"]) || "")).trim();
    return sendJson(res, 200, { user: publicUser(u), token: u ? (sid || "") : "" });
  }
  if (pathname === "/api/guest" && req.method === "POST") {
    const body = await readBody(req);
    const deviceId = String((body && body.deviceId) || "").trim().slice(0, 64);
    let user = deviceId ? db.users.find(function (u) { return u.guestDevice === deviceId; }) : null;
    if (!user) {
      const salt = crypto.randomBytes(16).toString("hex");
      const guestNo = nextShenjuNo();
      user = {
        id: uid("u"), username: guestNo, nickname: "深聚用户·" + guestNo.slice(-4),
        avatar: "", gender: "male", region: "", hometown: "", signatures: [],
        color: COLORS[db.users.length % COLORS.length],
        salt: salt, hash: hashPass("guest" + Date.now(), salt),
        isRoot: false, onboarded: true, isGuest: true, guestDevice: deviceId || ("anon_" + Date.now()),
        friendLevels: {}, visited: [], points: 100, paySalt: "", payHash: "", paySet: false,
        createdAt: Date.now()
      };
      db.users.push(user); save();
    }
    const sid = createSession(user.id);
    res.setHeader("Set-Cookie", cookieFor(sid, false));
    return sendJson(res, 200, { user: publicUser(user), token: sid });
  }
  return false;
}
function yyyymmdd(d) {
  const x = d || new Date();
  return x.getFullYear() + pad2(x.getMonth() + 1) + pad2(x.getDate());
}
function shortLinkUrl(code) {
  return (PUBLIC_BASE || "") + "/s/" + encodeURIComponent(code);
}
function extractShortCode(input) {
  const s = String(input || "").trim();
  if (!s) return "";
  const m = s.match(/(deeply-[a-z]+-[a-zA-Z0-9]+)/i);
  return m ? m[1] : "";
}
function findShortLink(code) {
  const c2 = extractShortCode(code);
  if (!c2 || !Array.isArray(db.shortlinks)) return null;
  return db.shortlinks.find(function (x) { return x && x.code === c2; }) || null;
}
function isShenjuEcosystem(req) {
  if (req && req.headers) {
    if (String(req.headers["x-shenju-client"] || "").trim()) return true;
    const ua = String(req.headers["user-agent"] || "");
    if (/Shenju|Deeply/i.test(ua)) return true;
  }
  try { return !!sessionUser(req); } catch (e) { return false; }
}
function generateMusicShortLink(user, recId) {
  if (!user || !recId) return null;
  if (!Array.isArray(db.shortlinks)) db.shortlinks = [];
  const ownerNo = String(user.username || "").trim();
  const dk = yyyymmdd();
  let maxSeq = 0;
  db.shortlinks.forEach(function (x) {
    if (x && x.type === "music" && x.ownerId === user.id && x.dateKey === dk && Number(x.seq) > maxSeq) maxSeq = Number(x.seq);
  });
  const seq = maxSeq + 1;
  const code = "deeply-music-" + ownerNo + dk + String(seq).padStart(4, "0");
  const rec = { id: uid("sl"), type: "music", code: code, targetId: recId, ownerId: user.id, ownerNo: ownerNo, dateKey: dk, seq: seq, createdAt: Date.now(), clicks: 0 };
  db.shortlinks.push(rec);
  return rec;
}
function shortLinkOfWork(r) {
  if (!r) return null;
  if (r.shortCode) { const ex = (db.shortlinks || []).find(function (x) { return x && x.code === r.shortCode; }); if (ex) return ex; }
  return (db.shortlinks || []).find(function (x) { return x && x.type === "music" && x.targetId === r.id; }) || null;
}
function karaokeWorkDto(r) {
  const sl = shortLinkOfWork(r);
  return {
    id: r.id, song: r.song || "未知歌曲", artist: r.artist || "", score: Number(r.score) || 0,
    cover: r.cover || "", duration: Number(r.duration) || 0, size: r.size || 0, createdAt: r.createdAt || 0,
    songHash: r.songHash || "", songId: r.songId || "", playUrl: "/api/karaoke/works/" + r.id + "/play",
    shortCode: sl ? sl.code : "", shortLink: sl ? shortLinkUrl(sl.code) : "", deeplyUri: sl ? ("Deeply://" + sl.code) : ""
  };
}
function serveAudioFile(req, res, fp, contentType, downloadName) {
  fs.stat(fp, function (err, st) {
    if (err) { return fail(res, "文件丢失", 404); }
    const total = st.size;
    const range = req.headers && req.headers.range;
    const disp = downloadName ? ("attachment; filename=\"" + downloadName + "\"") : "inline";
    if (range) {
      const mm = /bytes=(\d*)-(\d*)/.exec(range);
      if (mm) {
        let start = mm[1] ? parseInt(mm[1], 10) : 0;
        let end = mm[2] ? parseInt(mm[2], 10) : total - 1;
        if (start >= total) { res.writeHead(416, { "Content-Range": "bytes */" + total }); return res.end(); }
        if (end >= total) end = total - 1;
        if (end < start) end = start;
        const len = end - start + 1;
        res.writeHead(206, { "Content-Type": contentType, "Content-Range": "bytes " + start + "-" + end + "/" + total, "Accept-Ranges": "bytes", "Content-Length": len, "Content-Disposition": disp });
        fs.createReadStream(fp, { start: start, end: end }).pipe(res);
        return;
      }
    }
    res.writeHead(200, { "Content-Type": contentType, "Accept-Ranges": "bytes", "Content-Length": total, "Content-Disposition": disp });
    fs.createReadStream(fp).pipe(res);
  });
}
async function handleApi(req, res, pathname) {
  const me = sessionUser(req, res);

const _srvHttp = require("http");
const _srvHttps = require("https");
function srvGetJson(urlStr, timeout){
  return new Promise(function(resolve, reject){
    const u = new URL(urlStr); const lib = u.protocol === "https:" ? _srvHttps : _srvHttp;
    const req = lib.get({hostname:u.hostname, path:u.pathname+u.search, headers:{"User-Agent":"Mozilla/5.0","Referer":"https://music.163.com/","Cookie":"appver=2.0.2"}, timeout:timeout||10000}, function(r){
      let buf = ""; r.setEncoding("utf8"); r.on("data", function(d){ buf += d; }); r.on("end", function(){ try{ resolve(JSON.parse(buf)); }catch(e){ reject(new Error("JSON 解析失败")); } });
    });
    req.on("error", reject); req.on("timeout", function(){ req.destroy(new Error("请求超时")); });
  });
}
function srvResolveUrl(urlStr, timeout){
  return new Promise(function(resolve, reject){
    let hops = 0; (function step(u){ if(++hops > 6) return reject(new Error("重定向过多")); const uu = new URL(u); const lib = uu.protocol === "https:" ? _srvHttps : _srvHttp;
      const req = lib.get({hostname:uu.hostname, path:uu.pathname+uu.search, headers:{"User-Agent":"Mozilla/5.0","Referer":"https://music.163.com/"}, timeout:timeout||10000}, function(r){
        r.resume();
        if(r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) return step(new URL(r.headers.location, uu).toString());
        resolve(u);
      });
      req.on("error", reject); req.on("timeout", function(){ req.destroy(new Error("请求超时")); });
    })(urlStr);
  });
}
function parseLrc(text){
  const re = /\[(\d+):(\d+(?:\.\d+)?)\]/g; const raw = [];
  String(text || "").split(/\r?\n/).forEach(function(line){
    const tags = []; let m; re.lastIndex = 0;
    while((m = re.exec(line))){ tags.push({min:+m[1], sec:+m[2], idx:m.index + m[0].length}); }
    if(!tags.length) return;
    const rest = line.slice(tags[tags.length-1].idx).trim();
    if(!rest) return;
    tags.forEach(function(tg){ raw.push({t:+(tg.min*60 + tg.sec).toFixed(2), text:rest}); });
  });
  raw.sort(function(a,b){ return a.t - b.t; });
  const out = [];
  for(let i=0;i<raw.length;i++){
    const ln = raw[i], next = raw[i+1], dur = Math.max(0.2, (next ? next.t : ln.t + 4) - ln.t), chars = [];
    const per = dur / Math.max(1, ln.text.length);
    for(let k=0;k<ln.text.length;k++){ chars.push({t:+(ln.t + per*k).toFixed(3), d:+per.toFixed(3), text:ln.text[k]}); }
    for(let k=chars.length-1;k>0;k--){ if(chars[k].text === " "){ chars[k-1].text += " "; chars.splice(k,1); } }
    out.push({t:ln.t, d:+dur.toFixed(3), text:ln.text, words:chars});
  }
  return out.slice(0, 80);
}
const NET_SEARCH_CACHE = {}; let NET_COOL_UNTIL = 0;
const NET_COVER_CACHE = {};
function mapNeteaseArr(arr, t, limit){
  return (arr || []).map(function(it){
    if(t === 100){ return {id:"net_ar_" + it.id, title:it.name, artist:"歌手", album:"", duration:0, url:null, cover:(it.picUrl || "") + "?param=200y200", quality:"hq", source:"netease", vip:false}; }
    const artists = (it.artists || []).map(function(a){ return a.name; }).join(" / ");
    const cover = (it.album && it.album.picUrl) ? (it.album.picUrl + "?param=200y200") : null;
    return {id:"net_" + it.id, title:it.name, artist:artists, album:(it.album && it.album.name) || "", duration:Math.round((it.duration || 0)/1000), url:null, cover:cover, quality:"hq", source:"netease", vip:false};
  }).filter(function(x){ return x && x.title; }).slice(0, limit || 30);
}
async function neteaseSearch(keyword, type, limit){
  if(NET_COOL_UNTIL && Date.now() < NET_COOL_UNTIL) return [];
  const t = type === "artist" ? 100 : (type === "album" ? 10 : 1);
  const ck = String(keyword) + "|" + t;
  const cached = NET_SEARCH_CACHE[ck];
  if(cached && Date.now() - cached.ts < 60000){ return mapNeteaseArr(cached.arr, t, limit); }
  const url = "https://music.163.com/api/search/get/web?s=" + encodeURIComponent(keyword) + "&type=" + t + "&limit=" + (limit||30) + "&offset=0";
  const j = await srvGetJson(url, 10000);
  if(j && (j.code === 405 || j.code === 406 || j.code === -1)){ NET_COOL_UNTIL = Date.now() + 30000; return []; }
  const arr = (j && j.result && (j.result.songs || j.result.artists || j.result.albums)) || [];
  NET_SEARCH_CACHE[ck] = {ts: Date.now(), arr: arr};
  const _netList = mapNeteaseArr(arr, t, limit);
  if(t === 1){
    const _need = [];
    _netList.forEach(function(it){
      if(!it.cover){
        const _nid = String(it.id).replace(/^net_/, "");
        if(NET_COVER_CACHE[_nid]){ it.cover = NET_COVER_CACHE[_nid]; }
        else if(_nid){ _need.push(_nid); }
      }
    });
    for(let _b=0; _b<_need.length; _b+=80){
      const _batch = _need.slice(_b, _b+80);
      try {
        const _dj = await srvGetJson("https://music.163.com/api/song/detail?ids=%5B" + encodeURIComponent(_batch.join(",")) + "%5D", 12000);
        ((_dj && _dj.songs) || []).forEach(function(s){
          const _pic = s && s.album && s.album.picUrl;
          if(_pic){ NET_COVER_CACHE[String(s.id)] = _pic + "?param=300y300"; }
        });
      } catch(e){}
    }
    _netList.forEach(function(it){
      if(!it.cover){ const _nid = String(it.id).replace(/^net_/, ""); if(NET_COVER_CACHE[_nid]) it.cover = NET_COVER_CACHE[_nid]; }
    });
  }
  return _netList;
}
const NET_SONG_CACHE = {};
async function neteaseSongInfo(id){
  const nid = String(id).replace(/^net_/, "");
  const cached = NET_SONG_CACHE[nid];
  if(cached && Date.now() - cached.ts < 300000){ return {url: cached.url, cover: cached.cover}; }
  let url = null;
  try { url = await srvResolveUrl("https://music.163.com/song/media/outer/url?id=" + encodeURIComponent(nid) + ".mp3", 10000); } catch(e) {}
  let cover = null;
  try { const j = await srvGetJson("https://music.163.com/api/song/detail?ids=%5B" + encodeURIComponent(nid) + "%5D", 10000); const s = (j && j.songs && j.songs[0]) || null; if(s && s.album && s.album.picUrl) cover = s.album.picUrl + "?param=300y300"; } catch(e) {}
  NET_SONG_CACHE[nid] = {ts: Date.now(), url: url, cover: cover};
  return {url:url, cover:cover};
}

const LYRIC_CACHE = {};
const _kgMid = require("crypto").randomBytes(16).toString("hex");
function srvGetText(urlStr, headers, timeout){
  return new Promise(function(resolve, reject){
    const u = new URL(urlStr); const lib = u.protocol === "https:" ? _srvHttps : _srvHttp;
    const req = lib.get({hostname:u.hostname, path:u.pathname+u.search, headers: headers || {"User-Agent":"Mozilla/5.0"}, timeout:timeout||10000}, function(r){
      let buf = ""; r.setEncoding("utf8"); r.on("data", function(d){ buf += d; }); r.on("end", function(){ resolve(buf); });
    });
    req.on("error", reject); req.on("timeout", function(){ req.destroy(new Error("请求超时")); });
  });
}
const HI_CACHE = {};
function srvPostForm(urlStr, params, headers, timeout){
  return new Promise(function(resolve, reject){
    const u = new URL(urlStr); const lib = u.protocol === "https:" ? _srvHttps : _srvHttp;
    const qs = require("querystring"); const body = qs.stringify(params || {});
    const req = lib.request({method:"POST", hostname:u.hostname, path:u.pathname+u.search, headers:Object.assign({"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8","Content-Length":Buffer.byteLength(body),"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36","Referer":"https://flac.music.hi.cn/","Origin":"https://flac.music.hi.cn"}, headers||{}), timeout:timeout||12000}, function(r){
      let buf=""; r.setEncoding("utf8"); r.on("data", function(d){ buf+=d; }); r.on("end", function(){ resolve(buf); });
    });
    req.on("error", reject); req.on("timeout", function(){ req.destroy(new Error("请求超时")); }); req.write(body); req.end();
  });
}
function probeAudioUrl(urlStr){
  return new Promise(function(resolve){
    let done = false;
    function finish(v){ if(!done){ done = true; resolve(v); } }
    let hops = 0;
    function step(cur){
      if(hops > 5){ finish(false); return; }
      hops++;
      try {
        const u = new URL(cur); const lib = u.protocol === "https:" ? _srvHttps : _srvHttp;
        const req = lib.get({hostname:u.hostname, path:u.pathname+u.search, headers:{"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36","Referer":u.protocol+"//"+u.hostname+"/"}, timeout:9000}, function(r){
          if(r.statusCode >= 300 && r.statusCode < 400 && r.headers.location){ r.resume(); r.destroy(); step(new URL(r.headers.location, cur).href); return; }
          const ct = String(r.headers["content-type"] || "").toLowerCase();
          const ok = (r.statusCode >= 200 && r.statusCode < 400) && (ct.indexOf("audio") >= 0 || ct.indexOf("octet-stream") >= 0 || ct.indexOf("mpeg") >= 0);
          r.resume(); r.destroy(); finish(ok);
        });
        req.on("error", function(){ finish(false); });
        req.on("timeout", function(){ req.destroy(); finish(false); });
      } catch(e){ finish(false); }
    }
    step(urlStr);
  });
}
async function hiApi(act, params){
  const txt = await srvPostForm("https://flac.music.hi.cn/ajax.php?act=" + act, params);
  return JSON.parse(txt);
}
async function hiSearch(keyword, limit){
  limit = limit || 30;
  let list = [], platform = "kuwo";
  for(const p of ["kuwo","wyy"]){
    try { const j = await hiApi("search", {platform:p, keyword:keyword, page:1, size:Math.min(limit, 40)}); if(j && j.code === 0 && j.data && Array.isArray(j.data.list) && j.data.list.length){ list = j.data.list; platform = p; break; } } catch(e){}
  }
  return list.map(function(it){
    const sid = String(it.id || "");
    const minfo = it.minfo || [];
    HI_CACHE[sid] = {platform:platform, songid:sid, time:it.time, sign:it.sign, minfo:minfo, title:it.name, artist:it.artist, cover:it.pic_url || ""};
    const hasFlac = minfo.some(function(m){ return m.format === "flac"; });
    return {id:"hi_" + sid, title:it.name || "", artist:it.artist || "", album:it.album_name || "", duration:Number(it.duration) || 0, url:null, cover:it.pic_url || null, quality:hasFlac ? "flac" : (it.hasHQ ? "hq" : "std"), source:"hi-" + platform, vip:false};
  }).filter(function(x){ return x && x.title; }).slice(0, limit);
}
async function hiResolve(songid){
  const meta = HI_CACHE[songid]; if(!meta) return null;
  const minfo = meta.minfo || [];
  const tryOne = async function(m){
    try {
      const j = await hiApi("getUrl", {platform:meta.platform, songid:meta.songid, format:m.format, bitrate:m.bitrate, time:meta.time, sign:meta.sign});
      if(j && j.code === 0 && j.data && j.data.url){
        if(await probeAudioUrl(j.data.url)) return {url:j.data.url, cover:meta.cover, format:m.format, bitrate:m.bitrate};
      }
    } catch(e){}
    return null;
  };
  let pick = minfo.find(function(m){ return m.format === "mp3" && String(m.bitrate) === "320"; }) || minfo.find(function(m){ return m.format === "mp3"; }) || minfo[0];
  if(pick){ const r = await tryOne(pick); if(r) return r; }
  for(const m of minfo){ if(m === pick) continue; const r = await tryOne(m); if(r) return r; }
  return null;
}
async function hiLyric(songid){
  const meta = HI_CACHE[songid]; if(!meta) return null;
  try { const j = await hiApi("getLyric", {platform:meta.platform, songid:meta.songid, time:meta.time, sign:meta.sign}); if(j && j.code === 0 && j.data){ const l = parseLrc(j.data); if(l && l.length) return l; } } catch(e){}
  return null;
}
const _kgZlib = require("zlib");
const _kgEnKey = [64,71,97,119,94,50,116,71,81,54,49,45,206,210,110,105];
function _kgBigMid(dfid){ return BigInt("0x" + _kgMd5(dfid || "-")).toString(); }
function _kgRandDfid(){ return crypto.randomBytes(12).toString("hex"); }
function _kgSignParams(params, body, salt){
  const keys = Object.keys(params).sort();
  let raw = (salt || _kgV5.liteSalt);
  for(let i=0;i<keys.length;i++){ raw += keys[i] + "=" + params[keys[i]]; }
  raw += (body || "") + (salt || _kgV5.liteSalt);
  return _kgMd5(raw);
}
async function kgSignedGet(baseUrl, path, params, opts){
  opts = opts || {};
  const sess = opts.useSession ? getKgSession() : null;
  const dfid = (sess && sess.Dfid) || _kgRandDfid();
  const mid = (sess && sess.Mid) || _kgBigMid(dfid);
  const uuid = (sess && sess.Uuid) || _kgMd5(dfid + mid);
  const userid = (sess && sess.UserId) ? String(sess.UserId) : "0";
  const token = (sess && sess.Token) || "";
  const clienttime = String(Math.floor(Date.now()/1000));
  const p = Object.assign({}, params || {});
  if(!opts.clearDef){
    if(p.appid === undefined) p.appid = _kgV5.appid;
    if(p.clientver === undefined) p.clientver = _kgV5.clientver;
    if(p.dfid === undefined) p.dfid = dfid;
    if(p.mid === undefined) p.mid = mid;
    if(p.uuid === undefined) p.uuid = uuid;
    if(p.userid === undefined) p.userid = userid;
    if(p.clienttime === undefined) p.clienttime = clienttime;
    if(token && p.token === undefined) p.token = token;
  }
  if(opts.v5 && p.hash) p.key = _kgMd5(p.hash + _kgV5.v5KeySalt + _kgV5.appid + p.mid + p.userid);
  p.signature = _kgSignParams(p, opts.body || "", opts.salt);
  const qs = Object.keys(p).sort().map(function(k){ return k + "=" + encodeURIComponent(p[k]); }).join("&");
  const headers = { "User-Agent": _kgV5.ua, "dfid": dfid, "mid": mid, "clienttime": clienttime, "kg-rc": "1", "kg-thash": "5d816a0", "kg-rec": "1", "kg-rf": "B9EDA08A64250DEFFBCADDEE00F8F25F" };
  if(opts.router) headers["x-router"] = opts.router;
  const url = baseUrl + path + "?" + qs;
  try { return await srvGetText(url, headers, opts.timeout || 12000); } catch(e){ return ""; }
}
function _kgDecodeKrc(b64){
  if(!b64) return "";
  try {
    const buf = Buffer.from(String(b64), "base64");
    if(buf.length <= 4) return "";
    for(let i=4;i<buf.length;i++) buf[i] = buf[i] ^ _kgEnKey[(i-4) % 16];
    return _kgZlib.inflateSync(buf.slice(4)).toString("utf8");
  } catch(e){ return ""; }
}
function _kgParseKrc(krcText){
  const out = [];
  if(!krcText) return out;
  const lines = krcText.split(/\r?\n/);
  for(let i=0;i<lines.length;i++){
    const raw = lines[i];
    if(!raw || raw.charAt(0) !== "[") continue;
    const m = raw.match(/^\[(\d+),(\d+)\]/);
    if(!m) continue;
    const start = parseInt(m[1],10) / 1000;
    const dur = parseInt(m[2],10) / 1000;
    const rest = raw.slice(m[0].length);
    const words = []; let text = "";
    const re = /<(\d+),(\d+),\d+>([^<]*)/g; let w;
    while((w = re.exec(rest))){ words.push({ t: +(start + parseInt(w[1],10)/1000).toFixed(3), d: +(parseInt(w[2],10)/1000).toFixed(3), text: w[3] }); text += w[3]; }
    if(!text) text = rest;
    out.push({ t: +start.toFixed(3), d: +dur.toFixed(3), text: text, words: words });
  }
  out.sort(function(a,b){ return a.t - b.t; });
  return out;
}
function _lyricPick(cands, title, artist, duration){
  if(!Array.isArray(cands) || !cands.length) return null;
  if(cands.length === 1) return cands[0];
  let best = null, bestScore = -1;
  const hDur = Number(duration) || 0;
  for(let i=0;i<cands.length;i++){
    const c = cands[i]; if(!c) continue;
    const cDur = (Number(c.duration) || 0) / 1000;
    const sc = _mvMatchScore({SongName: c.song || "", SingerName: c.singer || "", Duration: cDur}, {title: title || "", artist: artist || "", duration: hDur});
    if(sc > bestScore){ bestScore = sc; best = c; }
  }
  return bestScore >= 100 ? best : null;
}
async function kugouLyrics(hash, keyword, albumAudioId, title, artist, duration){
  hash = String(hash || "").toLowerCase();
  keyword = String(keyword || "");
  let cand = null;
  let cands = [];
  try {
    const txt = await kgSignedGet("https://lyrics.kugou.com", "/v1/search", {
      album_audio_id: String(albumAudioId || 0), duration: "0", hash: hash, keyword: keyword, lrctxt: "1", man: "no"
    }, {});
    const j = JSON.parse(txt || "{}");
    if(j && Array.isArray(j.candidates)) cands = j.candidates;
  } catch(e){}
  cand = _lyricPick(cands, title, artist, duration);
  if(!cand){
    try {
      const txt = await kgSignedGet("https://lyrics.kugou.com", "/search", {
        ver: "1", man: "yes", client: "pc", duration: "0", hash: hash, keyword: keyword
      }, {});
      const j = JSON.parse(txt || "{}");
      if(j && Array.isArray(j.candidates) && j.candidates.length){
        const c2 = _lyricPick(j.candidates, title, artist, duration);
        if(c2) cand = c2;
      }
    } catch(e){}
  }
  if(!cand || !cand.id) return null;
  try {
    const txt = await kgSignedGet("https://lyrics.kugou.com", "/download", {
      ver: "1", client: "android", id: String(cand.id), accesskey: cand.accesskey, fmt: "krc", charset: "utf8"
    }, {});
    const j = JSON.parse(txt || "{}");
    if(j && j.content){ const parsed = _kgParseKrc(_kgDecodeKrc(j.content)); if(parsed.length) return parsed; }
  } catch(e){}
  return null;
}
async function kugouSearch(keyword, limit){
  limit = limit || 30;
  let lists = [];
  try {
    const txt = await kgSignedGet("https://complexsearch.kugou.com", "/v3/search/song", {
      keyword: String(keyword || ""), page: "1", pagesize: String(limit), platform: "AndroidFilter", iscorrection: "1"
    }, { router: "complexsearch.kugou.com" });
    const j = JSON.parse(txt || "{}");
    lists = (j && j.data && (j.data.lists || j.data.list)) || [];
  } catch(e){ lists = []; }
  if(!lists.length){
    try {
      const url = "https://songsearch.kugou.com/song_search_v2?keyword=" + encodeURIComponent(keyword) + "&page=1&pagesize=" + limit + "&userid=-1&clientver=&platform=WebFilter&tag=em&filter=2&iscorrection=1&privilege_filter=0";
      const txt = await srvGetText(url, {"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64)","Referer":"https://www.kugou.com/"}, 10000);
      const j = JSON.parse(txt || "{}");
      lists = (j && j.data && j.data.lists) || [];
    } catch(e){}
  }
  return lists.map(function(it){
    let _kgImg = it.Image || (it.trans_param && it.trans_param.union_cover) || it.AlbumImage || "";
    _kgImg = String(_kgImg).replace(/\{size\}/g, "400");
    const _kgSq = it.SQFileHash || (it.SQ && (it.SQ.FileHash || it.SQ.hash)); const _kgHq = it.HQFileHash || (it.HQ && (it.HQ.FileHash || it.HQ.hash)); const _kgQ = _kgSq ? "sq" : (_kgHq ? "hq" : "std");
    const _kgMv0 = (it.mvdata && it.mvdata[0]) || it.Mv || null; const _kgMvHash = _kgMv0 ? (_kgMv0.hash || _kgMv0.Hash || "") : ""; const _kgMvId = _kgMv0 ? (_kgMv0.id || _kgMv0.Id || 0) : 0;
    return {id:"kg_" + it.FileHash, title:String(it.OriSongName || it.FileName || it.SongName || "").replace(/<[^>]+>/g,""), artist:it.SingerName || "", album:it.AlbumName || "", duration:Number(it.Duration)||0, url:null, cover:_kgImg||null, quality:_kgQ, source:"kugou", vip:false, albumId:it.AlbumID||0, singerId:it.SingerId||0, mixSongId:it.MixSongID||0, hash:String(it.FileHash || "").toUpperCase(), mvHash:_kgMvHash, mvId:_kgMvId, hasMv:!!_kgMvHash};
  }).filter(function(x){ return x && x.title; }).slice(0, limit);
}

const _kgV5 = {
  appid:"3116", clientver:"11440", version:"11440",
  liteSalt:"LnT6xpN3khm36zse0QzvmgTZ3waWdRSA",
  v5KeySalt:"185672dd44712f60bb1736df5a377e82",
  ua:"Android15-1070-11083-46-0-DiscoveryDRADProtocol-wifi"
};
const _kgV5Cache = { session:null, sessionTs:0, url:{} };
function _kgV5PsScript(){
  return [
    "$ErrorActionPreference='Stop'",
    "$db=\"$env:APPDATA\\kugou\\kugou-player.db\"",
    "if(-not (Test-Path $db)){ Write-Output '{}'; exit }",
    "$fs=[IO.File]::Open($db,[IO.FileMode]::Open,[IO.FileAccess]::Read,[IO.FileShare]::ReadWrite)",
    "$b=New-Object byte[] $fs.Length;[void]$fs.Read($b,0,$b.Length);$fs.Close()",
    "$a=[Text.Encoding]::ASCII.GetString($b)",
    "$i=$a.IndexOf('KGSESSION:v1:')",
    "if($i -lt 0){ Write-Output '{}'; exit }",
    "$s=$i+13; $sb=New-Object Text.StringBuilder",
    "for($j=$s;$j -lt $a.Length;$j++){$c=$a[$j];if($c -match '[A-Za-z0-9+/=]'){[void]$sb.Append($c)}else{break}}",
    "try{",
    "  Add-Type -AssemblyName System.Security",
    "  $blob=[Convert]::FromBase64String($sb.ToString())",
    "  $plain=[Security.Cryptography.ProtectedData]::Unprotect($blob,$null,[Security.Cryptography.DataProtectionScope]::CurrentUser)",
    "  Write-Output ([Text.Encoding]::UTF8.GetString($plain))",
    "}catch{ Write-Output '{}' }"
  ].join("\n");
}
function _kgV5DecodeSession(){
  try {
    const cp = require("child_process");
    const enc = Buffer.from(_kgV5PsScript(), "utf16le").toString("base64");
    const r = cp.spawnSync("powershell.exe", ["-NoProfile","-NonInteractive","-EncodedCommand", enc], {encoding:"utf8", timeout:12000, windowsHide:true});
    if(r.status !== 0 || !r.stdout) return null;
    const j = JSON.parse(r.stdout.trim());
    return (j && j.UserId && j.Token) ? j : null;
  } catch(e){ return null; }
}
function getKgSession(){
  const now = Date.now();
  if(_kgV5Cache.session && now - _kgV5Cache.sessionTs < 5*60*1000) return _kgV5Cache.session;
  const s = _kgV5DecodeSession();
  if(s){ _kgV5Cache.session = s; _kgV5Cache.sessionTs = now; }
  return s;
}
function _kgMd5(s){ return require("crypto").createHash("md5").update(s,"utf8").digest("hex"); }
async function kugouPlayUrlV5(hash, quality){
  hash = String(hash||"").toLowerCase();
  if(!hash) return null;
  const ck = hash + "|" + (quality||"128");
  const cached = _kgV5Cache.url[ck];
  if(cached && Date.now() - cached.ts < 30000) return cached.url;
  const sess = getKgSession();
  if(!sess || !sess.UserId || !sess.Token) return null;
  const dfid = sess.Dfid, mid = sess.Mid, uuid = sess.Uuid, userid = sess.UserId;
  const clienttime = Math.floor(Date.now()/1000).toString();
  const key = _kgMd5(hash + _kgV5.v5KeySalt + _kgV5.appid + mid + userid);
  const params = {
    album_id:"0", area_code:"1", hash, ssa_flag:"is_fromtrack", version:_kgV5.version,
    page_id:"967177915", quality: quality||"128", album_audio_id:"0", behavior:"play", pid:"411",
    cmd:"26", pidversion:"3001", IsFreePart:"0",
    ppage_id:"356753938,823673182,967485191", cdnBackup:"1", kcard:"0", module:"",
    appid:_kgV5.appid, clientver:_kgV5.clientver, dfid, mid, uuid, userid, clienttime, key,
    token: sess.Token
  };
  const keys = Object.keys(params).sort();
  let raw = _kgV5.liteSalt;
  for(let i=0;i<keys.length;i++){ raw += keys[i] + "=" + params[keys[i]]; }
  raw += _kgV5.liteSalt;
  params.signature = _kgMd5(raw);
  const qs = Object.keys(params).sort().map(function(k){ return k + "=" + encodeURIComponent(params[k]); }).join("&");
  const url = "https://gateway.kugou.com/v5/url?" + qs;
  try {
    const txt = await srvGetText(url, {
      "x-router":"trackercdn.kugou.com", "User-Agent":_kgV5.ua,
      "dfid":dfid, "mid":mid, "clienttime":clienttime,
      "kg-rc":"1","kg-thash":"5d816a0","kg-rec":"1","kg-rf":"B9EDA08A64250DEFFBCADDEE00F8F25F"
    }, 10000);
    const j = JSON.parse(txt);
    if(j && j.status === 1){
      let playUrl = null;
      if(Array.isArray(j.url) && j.url.length) playUrl = j.url[0];
      else if(Array.isArray(j.backupUrl) && j.backupUrl.length) playUrl = j.backupUrl[0];
      if(playUrl){ _kgV5Cache.url[ck] = {ts:Date.now(), url:playUrl}; return playUrl; }
    }
    return null;
  } catch(e){ return null; }
}
async function kugouSongInfo(hash){
  let v5url = null;
  try { v5url = await kugouPlayUrlV5(hash, "128"); } catch(e){}
  const url = "https://m.kugou.com/app/i/getSongInfo.php?cmd=playInfo&hash=" + encodeURIComponent(hash) + "&mid=" + _kgMid;
  let j = {};
  try { j = JSON.parse(await srvGetText(url, {"User-Agent":"Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X)","Referer":"https://m.kugou.com/"}, 10000)) || {}; } catch(e){ j = {}; }
  let playUrl = v5url || j.url || null;
  if(!playUrl && Array.isArray(j.backup_url) && j.backup_url.length) playUrl = j.backup_url[0];
  const cover = (j.imgUrl || j.album_img || "").replace(/\{size\}/g, "400") || null;
  if(j.lyrics){ try { LYRIC_CACHE["kg_" + hash] = parseLrc(j.lyrics); } catch(e){} }
  return {url:playUrl, cover:cover, songName:j.songName||"", singerName:j.singerName||"", error:j.error||null};
}
const _kgMvHashCache = new Map();
function _mvNorm(s){ return String(s||"").replace(/<[^>]+>/g,"").replace(/\s+/g,"").toLowerCase(); }
function _mvBaseTitle(s){ return _mvNorm(s).replace(/[（(\u3010\[][^)）\u3011\]]*[)）\u3011\]]/g,"").replace(/(原版|正式版|高清版|官方版|无损版)$/,""); }
function _mvArtistFirst(s){ return String(s||"").replace(/<[^>]+>/g,"").split(/[&＆,，、\/]/)[0].replace(/\s+/g,"").toLowerCase(); }
function _mvVersion(s){
  const t = String(s||"").toLowerCase(); const v = [];
  if(/live|演唱会|现场|音乐会/.test(t)) v.push("live");
  if(/\bdj\b|remix|混音|rework|edit/.test(t)) v.push("dj");
  if(/伴奏|instrumental|纯音乐|消音|karaoke|ktv|和声/.test(t)) v.push("acc");
  if(/cover|翻唱/.test(t)) v.push("cover");
  if(/吉他|钢琴|acoustic|不插电|弦乐/.test(t)) v.push("acoustic");
  if(/合唱|ft\.?|feat|和声版/.test(t)) v.push("feat");
  return v;
}
function _mvMatchScore(it, hint){
  const itT = _mvNorm(it.SongName || it.FileName || "");
  const hT = _mvNorm(hint.title || "");
  const baseIt = _mvBaseTitle(it.SongName || it.FileName || "");
  const baseH = _mvBaseTitle(hint.title || "");
  let score = 0, titleOk = false;
  if (hT && (itT === hT || (baseIt && baseIt === baseH))) { score += 100; titleOk = true; }
  else if (hT && baseIt && baseH && (baseIt.indexOf(baseH) >= 0 || baseH.indexOf(baseIt) >= 0)) { score += 65; titleOk = true; }
  else if (hT && (itT.indexOf(hT) >= 0 || hT.indexOf(itT) >= 0)) { score += 55; titleOk = true; }
  if (!titleOk) return -1;
  const itA = _mvArtistFirst(it.SingerName || "");
  const hA = _mvArtistFirst(hint.artist || "");
  if (hA && (itA === hA || itA.indexOf(hA) >= 0 || hA.indexOf(itA) >= 0)) score += 50;
  else if (hA) score -= 25;
  const itAl = _mvNorm(it.AlbumName || "");
  const hAl = _mvNorm(hint.album || "");
  if (hAl && itAl) { if (itAl === hAl) score += 60; else if (itAl.indexOf(hAl) >= 0 || hAl.indexOf(itAl) >= 0) score += 30; }
  const itV = _mvVersion(it.SongName || it.FileName || "");
  const hV = _mvVersion(hint.title || "");
  const sameV = itV.filter(function(x){ return hV.indexOf(x) >= 0; }).length;
  if (hV.length || itV.length) {
    if (sameV === itV.length && itV.length === hV.length) score += 40;
    else if (sameV > 0) score += 15;
    else score -= 18;
  }
  const itD = Number(it.Duration) || 0, hD = Number(hint.duration) || 0;
  if (itD && hD) { const diff = Math.abs(itD - hD); if (diff <= 5) score += 25; else if (diff <= 15) score += 10; else if (diff > 90) score -= 15; }
  return score;
}
async function kugouMvHashBySong(songHash, hint) {
  hint = hint || {};
  songHash = String(songHash || "").toLowerCase();
  const cacheKey = songHash || (_mvNorm(hint.title) + "|" + _mvNorm(hint.artist) + "|" + _mvNorm(hint.album));
  const cached = _kgMvHashCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < 6 * 3600 * 1000) return cached.mvHash || "";
  let title = hint.title, artist = hint.artist;
  if (songHash) {
    try {
      const gi = await srvGetText("https://m.kugou.com/app/i/getSongInfo.php?cmd=playInfo&hash=" + encodeURIComponent(songHash) + "&mid=" + _kgMid, { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X)", "Referer": "https://m.kugou.com/" }, 10000);
      const j = JSON.parse(gi || "{}");
      if (j && j.mvhash) { const mh = String(j.mvhash).trim(); if (mh) { _kgMvHashCache.set(cacheKey, { mvHash: mh, ts: Date.now() }); return mh; } }
      if (j && j.songName && !title) title = j.songName;
      if (j && j.singerName && !artist) artist = j.singerName;
      if (j && j.album_img && !hint.cover) hint.cover = j.album_img;
    } catch (e) {}
  }
  const kw = ((title || "") + (artist ? " " + artist : "")).trim();
  if (!kw) { _kgMvHashCache.set(cacheKey, { mvHash: "", ts: Date.now() }); return ""; }
  try {
    const txt = await srvGetText("https://songsearch.kugou.com/song_search_v2?keyword=" + encodeURIComponent(kw) + "&page=1&pagesize=20&userid=-1&platform=WebFilter&tag=em&filter=2&iscorrection=1&privilege_filter=0", { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Referer": "https://www.kugou.com/" }, 12000);
    const j = JSON.parse(txt || "{}");
    const lists = (j && j.data && j.data.lists) || [];
    let best = "", bestScore = -1;
    for (let i = 0; i < lists.length; i++) {
      const it = lists[i];
      const mv = (it.mvdata && it.mvdata[0]) || it.Mv;
      const mh = mv ? String(mv.hash || mv.Hash || "").trim() : "";
      if (!mh) continue;
      const sc = _mvMatchScore(it, { title: title, artist: artist, album: hint.album, duration: hint.duration });
      if (sc > bestScore) { bestScore = sc; best = mh; }
    }
    if (bestScore < 50) best = "";
    _kgMvHashCache.set(cacheKey, { mvHash: best, ts: Date.now() });
    return best;
  } catch (e) { _kgMvHashCache.set(cacheKey, { mvHash: "", ts: Date.now() }); return ""; }
}
async function kugouMvUrl(mvHash){
  mvHash = String(mvHash||"").toLowerCase();
  if(!mvHash) return null;
  const ck = "mv|" + mvHash;
  const cached = _kgV5Cache.url[ck];
  if(cached && Date.now() - cached.ts < 60000) return cached;
  const sess = getKgSession();
  if(!sess || !sess.UserId || !sess.Token) return null;
  const dfid = sess.Dfid, mid = sess.Mid, uuid = sess.Uuid, userid = sess.UserId;
  const clienttime = Math.floor(Date.now()/1000).toString();
  const key = _kgMd5(mvHash + _kgV5.v5KeySalt + _kgV5.appid + mid + userid);
  const params = {
    backupdomain:"1", cmd:"123", ext:"mp4", ismp3:"0", hash:mvHash, pid:"1", type:"1",
    appid:_kgV5.appid, clientver:_kgV5.clientver, dfid, mid, uuid, userid, clienttime, key,
    token:sess.Token
  };
  const keys = Object.keys(params).sort();
  let raw = _kgV5.liteSalt;
  for(let i=0;i<keys.length;i++){ raw += keys[i] + "=" + params[keys[i]]; }
  raw += _kgV5.liteSalt;
  params.signature = _kgMd5(raw);
  const qs = Object.keys(params).sort().map(function(k){ return k + "=" + encodeURIComponent(params[k]); }).join("&");
  const url = "https://gateway.kugou.com/v2/interface/index?" + qs;
  try {
    const txt = await srvGetText(url, {
      "x-router":"trackermv.kugou.com", "User-Agent":_kgV5.ua,
      "dfid":dfid, "mid":mid, "clienttime":clienttime
    }, 12000);
    const j = JSON.parse(txt);
    if(j && j.status === 1 && j.data){
      const d = j.data[mvHash] || j.data[Object.keys(j.data)[0]];
      if(d){
        const playUrl = d.downurl || (Array.isArray(d.backupdownurl) && d.backupdownurl[0]) || null;
        if(playUrl){ const ret = {url:playUrl, filesize:d.filesize||0, cover:d.imgurl||d.cover||""}; _kgV5Cache.url[ck] = Object.assign({ts:Date.now()}, ret); return ret; }
      }
    }
    return null;
  } catch(e){ return null; }
}
function _parsePyDict(s){try{return JSON.parse(s.replace(/'/g,'"'));}catch(e){return null;}}
function _htmlDec(s){return String(s||"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/<[^>]+>/g,"").trim();}
async function kuwoSearch(keyword, limit){
  const url = "http://search.kuwo.cn/r.s?client=kt&all=" + encodeURIComponent(keyword) + "&ft=music&itemset=web_2013&cluster=0&pn=0&rn=" + (limit||30) + "&rformat=json&encoding=utf8";
  const txt = await srvGetText(url, {"User-Agent":"Mozilla/5.0"}, 10000);
  const j = _parsePyDict(txt);
  const lists = (j && j.abslist) || [];
  return lists.map(function(it){
    const rid = String(it.MUSICRID || "").replace(/\D/g, "");
    let _kwCover = null;
    const _kwAp = String(it.web_albumpic_short || "");
    if(_kwAp){ _kwCover = "http://img1.kuwo.cn/star/albumcover/500/" + _kwAp.replace(/^\d+\//, ""); }
    return {id:"kw_" + rid, title:_htmlDec(it.SONGNAME), artist:_htmlDec(it.ARTIST), album:_htmlDec(it.ALBUM), duration:Number(it.DURATION)||0, url:null, cover:_kwCover, quality:"hq", source:"kuwo", vip:false};
  }).filter(function(x){ return x && x.id !== "kw_" && x.title; }).slice(0, limit||30);
}
async function resolveByKeyword(title, artist, excludeId, excludeUrl){
  const q = (title || "") + (artist ? " " + artist : "");
  if(!q.trim()) return null;
  const badUrls = {};
  if(excludeUrl) badUrls[excludeUrl] = 1;
  try {
    const list = await neteaseSearch(q, "song", 8);
    for(let i=0;i<(list||[]).length;i++){
      if(excludeId && String(list[i].id) === String(excludeId)) continue;
      const r = await neteaseSongInfo(list[i].id);
      if(r && r.url){ if(!badUrls[r.url] && await probeAudioUrl(r.url)) return Object.assign({via:"netease", fallback:true, trackId:list[i].id}, r); badUrls[r.url] = 1; }
    }
  } catch(e){}
  try {
    const kl = await kugouSearch(q, 6);
    for(let i=0;i<(kl||[]).length;i++){
      if(excludeId && String(kl[i].id) === String(excludeId)) continue;
      const r = await kugouSongInfo(String(kl[i].id).replace(/^kg_/, ""));
      if(r && r.url){ if(!badUrls[r.url] && await probeAudioUrl(r.url)) return Object.assign({via:"kugou", fallback:true, trackId:kl[i].id}, r); badUrls[r.url] = 1; }
    }
  } catch(e){}
  return null;
}
function mergeTranslation(lines, transLines){
  if(!lines || !lines.length || !transLines || !transLines.length) return;
  for(let i=0;i<lines.length;i++){
    const lt = lines[i].t || 0; let best = null, bestD = 0.6;
    for(let j=0;j<transLines.length;j++){ const d = Math.abs((transLines[j].t||0) - lt); if(d < bestD){ bestD = d; best = transLines[j]; } }
    if(best && best.text) lines[i].translation = best.text;
  }
}
function looksTranslatable(lines){
  for(let i=0;i<(lines||[]).length;i++){ if(/[A-Za-z]/.test(lines[i].text||"")) return true; }
  return false;
}
async function fetchTranslationByHint(title, artist){
  const kw = ((title||"") + " " + (artist||"")).trim();
  if(!kw) return [];
  try {
    const list = await neteaseSearch(kw, "song", 3);
    if(!list || !list.length) return [];
    const norm = function(s){ return String(s||"").toLowerCase().replace(/\s/g,""); };
    const want = norm(title); let pick = null;
    for(let i=0;i<list.length;i++){ if(norm(list[i].title) === want){ pick = list[i]; break; } }
    if(!pick) pick = list[0];
    const nid = String(pick.id||"").replace(/^net_/,"");
    if(!nid) return [];
    const lj = await srvGetJson("https://music.163.com/api/song/lyric?id="+encodeURIComponent(nid)+"&lv=1&kv=1&tv=-1", 10000);
    const tRaw = (lj && lj.tlyric && lj.tlyric.lyric) || "";
    return tRaw ? parseLrc(tRaw) : [];
  } catch(e){ return []; }
}
async function neteaseLyricById(nid){
  const lj = await srvGetJson("https://music.163.com/api/song/lyric?id="+encodeURIComponent(nid)+"&lv=1&kv=1&tv=-1", 10000);
  const raw = (lj && lj.lrc && lj.lrc.lyric) || "";
  if(!raw) return null;
  const lines = parseLrc(raw);
  const tRaw = (lj && lj.tlyric && lj.tlyric.lyric) || "";
  if(tRaw){ const tr = parseLrc(tRaw); if(tr.length) mergeTranslation(lines, tr); }
  return lines;
}
async function lyricsFor(id, hint){
  hint = hint || {};
  if(LYRIC_CACHE[id]) return LYRIC_CACHE[id];
  const title = hint.title || "", artist = hint.artist || "";
  const kw = (title + " " + artist).trim() || title;
  const hash = String(hint.hash || (id.indexOf("kg_") === 0 ? id.slice(3) : "") || "").toLowerCase();
  const audioId = hint.audioId || hint.albumAudioId || "";
  const duration = hint.duration || 0;
  let result = null;
  try {
    result = await kugouLyrics(hash, kw, audioId, title, artist, duration);
    if(!result && id.indexOf("net_") === 0){ const l = await neteaseLyricById(id.slice(4)); if(l && l.length) result = l; }
  } catch(e){ result = null; }
  if(result && result.length){
    if(!result.some(function(l){ return l.translation; }) && looksTranslatable(result)){
      try { const tr = await fetchTranslationByHint(title, artist); if(tr.length) mergeTranslation(result, tr); } catch(e){}
    }
    LYRIC_CACHE[id] = result; return result;
  }
  LYRIC_CACHE[id] = [];
  return [];
}
async function multiSearch(keyword, type, limit){
  limit = limit || 40;
  const errs = [];
  const sub = Math.min(limit, 100);
  const jobs = [
    ["netease", neteaseSearch(keyword, type, sub)],
    ["kugou", kugouSearch(keyword, sub)],
    ["kuwo", kuwoSearch(keyword, sub)]
  ];
  const settled = await Promise.all(jobs.map(async function(j){ try { return [j[0], (await j[1]) || []]; } catch(e){ errs.push(j[0] + ":" + e.message); return [j[0], []]; } }));
  const pools = {}; settled.forEach(function(s){ pools[s[0]] = s[1]; });
  const out = []; const seen = {}; const seenAlbum = {};
  function push(t){ if(!t || !t.title) return false; const idKey = (String(t.title).replace(/\s/g,"") + "|" + String(t.artist||"").replace(/\s/g,"") + "|" + String(t.id||"")).toLowerCase(); if(seen[idKey]) return false; const alb = String(t.album||"").replace(/\s/g,"").toLowerCase(); if(alb){ const ak = (String(t.title).replace(/\s/g,"") + "|" + String(t.artist||"").replace(/\s/g,"") + "|" + alb).toLowerCase(); if(seenAlbum[ak]) return false; seenAlbum[ak] = 1; } seen[idKey] = 1; out.push(t); return true; }
  const order = ["kugou", "netease", "kuwo"];
  let idx = 0;
  const maxLen = Math.max.apply(null, order.map(function(o){ return (pools[o] || []).length; }));
  done:
  while(out.length < limit && idx < maxLen){
    for(let oi = 0; oi < order.length; oi++){
      const pool = pools[order[oi]] || [];
      if(idx < pool.length) push(pool[idx]);
      if(out.length >= limit) break done;
    }
    idx++;
  }
  if(!out.length){
    // 多源聚合均无结果
  }
  const _normCt = function(s){ return String(s||"").replace(/\s/g,"").replace(/[（(\u3010\[][^)）\u3011\]]*[)）\u3011\]]/g,"").split(/[-\u2014~\u2013]/)[0].toLowerCase(); };
  const _normAr = function(s){ return String(s||"").split(/[&\uFF06/,\u3001/\/]/)[0].replace(/\s/g,"").toLowerCase(); };
  const _normAl = function(s){ return String(s||"").replace(/\s/g,"").replace(/[（(\u3010\[][^)）\u3011\]]*[)）\u3011\]]/g,"").split(/[-\u2014~\u2013]/)[0].toLowerCase(); };
  const _coverKey = function(t){ let k = _normCt(t.title) + "|" + _normAr(t.artist); const al = _normAl(t.album); if(al) k += "|" + al; return k; };
  const _coverKeyLoose = function(t){ return _normCt(t.title) + "|" + _normAr(t.artist); };
  const _ctMap = {}; const _ctMapLoose = {};
  out.forEach(function(t){ if(t && t.cover && t.source !== "kuwo"){ const k = _coverKey(t); if(k && !_ctMap[k]) _ctMap[k] = t.cover; const kl = _coverKeyLoose(t); if(kl && !_ctMapLoose[kl]) _ctMapLoose[kl] = t.cover; } });
  out.forEach(function(t){ if(t && (!t.cover || t.source === "kuwo")){ const k = _coverKey(t); if(_ctMap[k]){ t.cover = _ctMap[k]; } else if(!_normAl(t.album)){ const kl = _coverKeyLoose(t); if(_ctMapLoose[kl]) t.cover = _ctMapLoose[kl]; } } });
  return {tracks: out.slice(0, limit), errors: errs};
}
async function resolveAny(id, hint){
  hint = hint || {};
  if(id.indexOf("kg_") === 0){
    try {
      const info = await kugouSongInfo(id.slice(3));
      if(info && info.url){ if(await probeAudioUrl(info.url)) return Object.assign({via:"kugou"}, info); const fb = await resolveByKeyword(hint.title, hint.artist, null, info.url); if(fb) return fb; }
    } catch(e){}
    const fb = await resolveByKeyword(hint.title, hint.artist, null, null);
    if(fb) return fb;
    throw new Error("该曲目暂无可用音源，已自动切换接口仍失败");
  }
  if(id.indexOf("net_") === 0){
    const info = await neteaseSongInfo(id);
    if(info && info.url){ if(await probeAudioUrl(info.url)) return Object.assign({via:"netease"}, info); const fb = await resolveByKeyword(hint.title, hint.artist, id, info.url); if(fb) return fb; }
    const fb = await resolveByKeyword(hint.title, hint.artist, id, null);
    if(fb) return fb;
    throw new Error("该曲目暂无可用音源，已自动切换接口仍失败");
  }
  // kw_ / hi_ / 其他外部 id：统一按 标题+歌手 去网易/酷狗重搜解析（播放主力 netease/kugou）
  const fb = await resolveByKeyword(hint.title, hint.artist, null, null);
  if(fb) return fb;
  throw new Error("该曲目暂无可用音源，已自动切换接口仍失败");
}

function proxyStream(target, req, res, name){
  return new Promise(function(resolve, reject){
    let hops = 0; (function step(u){ if(++hops > 6) return reject(new Error("重定向过多")); const uu = new URL(u); const lib = uu.protocol === "https:" ? _srvHttps : _srvHttp;
      const headers = {"User-Agent":"Mozilla/5.0","Referer":"https://music.163.com/"};
      if(req.headers.range) headers["Range"] = req.headers.range;
      const req2 = lib.get({hostname:uu.hostname, path:uu.pathname+uu.search, headers:headers, timeout:20000}, function(r){
        if(r.statusCode >= 300 && r.statusCode < 400 && r.headers.location){ r.resume(); return step(new URL(r.headers.location, uu).toString()); }
        const h = {"Access-Control-Allow-Origin":"*", "Content-Type":r.headers["content-type"] || "audio/mpeg"};
        if(r.headers["content-length"]) h["Content-Length"] = r.headers["content-length"];
        if(r.headers["content-range"]) h["Content-Range"] = r.headers["content-range"];
        if(r.headers["accept-ranges"]) h["Accept-Ranges"] = r.headers["accept-ranges"];
        if(name) h["Content-Disposition"] = "attachment; filename=\"" + encodeURIComponent(name).replace(/%20/g, " ") + ".mp3\"";
        res.writeHead(r.statusCode || 200, h);
        r.pipe(res);
        r.on("end", function(){ resolve(); });
        r.on("error", function(){ if(!res.writableEnded) res.end(); resolve(); });
      });
      req2.on("error", function(e){ if(!res.headersSent) reject(e); else { try{ res.end(); }catch(x){} resolve(); } });
      req2.on("timeout", function(){ req2.destroy(new Error("请求超时")); });
    })(target);
  });
}

/* ---------- KAM：本地酷狗客户端数据库（只读） ---------- */
const KAM_KGDB_MODULE = String(process.env.KAM_KGDB_MODULE || "better-sqlite3");
const KAM_KUGOU_DB = String(process.env.KAM_KUGOU_DB || "").trim() ||
  path.join(String(process.env.APPDATA || path.join(ROOT, "..")), "kugou", "kugou-player.db");
let _kgDb = null;
function kgDb() {
  if (_kgDb) return _kgDb;
  try {
    const Database = require(KAM_KGDB_MODULE);
    _kgDb = new Database(KAM_KUGOU_DB, { readonly: true });
  } catch (e) { console.error("[kam-db]", e && e.message); _kgDb = false; }
  return _kgDb;
}
function kgTrackFromRow(r) {
  const hash = String(r.hash || "").toUpperCase();
  return {
    id: "kg_" + (hash || r.song_key || ("" + Math.random()).slice(2)),
    songKey: r.song_key || "",
    hash: hash,
    audioId: String(r.audio_id || ""),
    title: r.name || "",
    artist: r.singer_text || "",
    album: r.album_name || "",
    albumId: r.album_id || "",
    cover: r.cover || "",
    duration: Math.round((r.duration_ms || 0) / 1000),
    url: r.remote_url || "",
    source: "kugou",
    vip: !!(r.remote_url && /vip/i.test(String(r.remote_url))),
    hasMv: false, mvHash: "", mvId: 0
  };
}
async function enrichMvForTracks(tracks){
  if(!Array.isArray(tracks) || !tracks.length) return tracks;
  const need = tracks.filter(function(t){ return t && t.hash && !(t.hasMv && t.mvHash); });
  if(!need.length) return tracks;
  const concurrency = 6; let idx = 0;
  async function worker(){
    while(idx < need.length){
      const t = need[idx++];
      try { const mh = await kugouMvHashBySong(t.hash, { title: t.title, artist: t.artist, album: t.album, duration: t.duration }); if(mh){ t.hasMv = true; t.mvHash = mh; } } catch(e){}
    }
  }
  const workers = []; for(let w=0; w<concurrency; w++) workers.push(worker());
  await Promise.all(workers);
  return tracks;
}
/* ---------- 封面代理缓存 ---------- */
const COVER_CACHE = new Map();
const COVER_MAX = 600, COVER_TTL = 3600 * 1000;
function coverCacheGet(u) { const it = COVER_CACHE.get(u); if (!it) return null; if (Date.now() - it.ts > COVER_TTL) { COVER_CACHE.delete(u); return null; } return it; }
function coverCacheSet(u, buf, ct) { if (COVER_CACHE.size >= COVER_MAX) { const k = COVER_CACHE.keys().next().value; if (k) COVER_CACHE.delete(k); } COVER_CACHE.set(u, { buf: buf, ct: ct, ts: Date.now() }); }
function fetchCoverBuffer(u) {
  const hit = coverCacheGet(u); if (hit) return Promise.resolve(hit);
  return new Promise(function (resolve, reject) {
    let hops = 0; (function step(url) { if (++hops > 4) return reject(new Error("重定向过多")); const uu = new URL(url); const lib = uu.protocol === "https:" ? _srvHttps : _srvHttp;
      const req2 = lib.get({ hostname: uu.hostname, path: uu.pathname + uu.search, headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Referer": "https://www.kugou.com/" }, timeout: 9000 }, function (r) {
        if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) { r.resume(); return step(new URL(r.headers.location, uu).toString()); }
        if (r.statusCode !== 200) { r.resume(); return reject(new Error("status " + r.statusCode)); }
        const chunks = []; r.on("data", function (c) { chunks.push(c); }); r.on("end", function () { const buf = Buffer.concat(chunks); const ct = r.headers["content-type"] || "image/jpeg"; coverCacheSet(u, buf, ct); resolve({ buf: buf, ct: ct }); });
        r.on("error", reject);
      });
      req2.on("error", reject); req2.on("timeout", function () { req2.destroy(new Error("cover timeout")); });
    })(u);
  });
}




  if (pathname === "/api/bootstrap" && req.method === "GET") {
    if (!me) return fail(res, "未登录", 401);
    const joined = db.guilds.filter(function (g) { return isMember(g, me.id); });
    const discover = db.guilds.filter(function (g) { return !isMember(g, me.id); });
    const convs = convsFor(me.id);
    return sendJson(res, 200, {
      user: publicUser(me),
      guilds: joined.map(publicGuild),
      discover: discover.map(publicGuild),
      convs: convs,
      prefs: {
        convSettings: me.convSettings || {},
        friendSettings: me.friendSettings || {},
        specialCare: me.specialCare || [],
        blacklist: me.blacklist || [],
        friendGroups: me.friendGroups || [],
        intimateOutgoing: me.intimateOutgoing || [],
        intimateIncoming: me.intimateIncoming || [],
        music: me.music || null
      },
      adminOf: db.guilds
        .filter(function (g) { return guildAdminRole(g, me.id); })
        .map(function (g) { return { id: g.id, role: guildAdminRole(g, me.id) }; }),
      voice: Object.keys(db.voice).map(function (chId) {
        return { channelId: chId, users: (db.voice[chId] || []).slice() };
      })
    });
  }

  // ===== 音乐模块（全仿 KugouAvaloniaPlayer，访客免登录可用）=====
  if ((pathname === "/api/kam/library" || pathname === "/api/music/catalog") && req.method === "GET") {
    let tracks = []; const db = kgDb();
    if (db) { try { tracks = db.prepare("SELECT * FROM listening_songs ORDER BY updated_at DESC").all().map(kgTrackFromRow); } catch (e) { console.error("[kam-lib]", e.message); } }
    await enrichMvForTracks(tracks);
    return sendJson(res, 200, { tracks: tracks, count: tracks.length, date: new Date().toISOString().slice(0, 10) });
  }
  if (pathname === "/api/kam/recommend" && req.method === "GET") {
    let tracks = []; const db = kgDb();
    if (db) { try { tracks = db.prepare("SELECT * FROM listening_songs ORDER BY RANDOM() LIMIT 30").all().map(kgTrackFromRow); } catch (e) {} }
    if (tracks.length < 12) {
      try {
        const hotKw = ["热歌榜","华语流行","欧美经典","热门单曲","抖音热歌"][new Date().getDate() % 5];
        const r = await multiSearch(hotKw, "song", 40);
        const seen = new Set(tracks.map(function (t) { return t.id || t.title; }));
        for (const t of (r.tracks || [])) { const k = t.id || t.title; if (k && !seen.has(k)) { seen.add(k); tracks.push(t); if (tracks.length >= 30) break; } }
      } catch (e) {}
    }
    await enrichMvForTracks(tracks);
    return sendJson(res, 200, { tracks: tracks, date: new Date().toISOString().slice(0, 10) });
  }
  if (pathname === "/api/kam/history" && req.method === "GET") {
    let tracks = []; const db = kgDb();
    if (db) { try { tracks = db.prepare("SELECT s.* FROM play_events e JOIN listening_songs s ON s.song_key = e.song_key ORDER BY e.played_at DESC LIMIT 50").all().map(kgTrackFromRow); } catch (e) { try { tracks = db.prepare("SELECT * FROM listening_songs ORDER BY updated_at DESC LIMIT 50").all().map(kgTrackFromRow); } catch (e2) {} } }
    await enrichMvForTracks(tracks);
    return sendJson(res, 200, { tracks: tracks });
  }
  if ((pathname === "/api/kam/search" || pathname === "/api/music/search") && req.method === "GET") {
    const u = new URL(req.url, "http://x"); const kw = (u.searchParams.get("q") || u.searchParams.get("keyword") || "").trim(); const type = u.searchParams.get("type") || "song"; const limit = parseInt(u.searchParams.get("limit") || "40", 10) || 40;
    if (!kw) return sendJson(res, 200, { tracks: [] });
    try { const r = await multiSearch(kw, type, limit); return sendJson(res, 200, { tracks: r.tracks, kw: kw, type: type, errors: r.errors }); } catch (e) { return fail(res, "搜索失败：" + (e.message || ""), 502); }
  }
  if ((pathname === "/api/kam/lyrics" || pathname === "/api/music/lyrics") && req.method === "GET") {
    const u = new URL(req.url, "http://x"); const id = u.searchParams.get("id") || ""; const title = u.searchParams.get("title") || ""; const artist = u.searchParams.get("artist") || ""; const hash = u.searchParams.get("hash") || ""; const audioId = u.searchParams.get("audio_id") || "";
    try { const l = await lyricsFor(id || hash, { title: title, artist: artist, hash: hash, audioId: audioId }); return sendJson(res, 200, { id: id || hash, lyrics: l }); } catch (e) { return sendJson(res, 200, { id: id || hash, lyrics: [] }); }
  }
  if ((pathname === "/api/kam/url" || pathname === "/api/music/song") && req.method === "GET") {
    const u = new URL(req.url, "http://x"); const id = u.searchParams.get("id") || ""; const title = u.searchParams.get("title") || ""; const artist = u.searchParams.get("artist") || ""; const hash = u.searchParams.get("hash") || ""; const audioId = u.searchParams.get("audio_id") || "";
    if (!id && !hash) return fail(res, "缺少歌曲标识", 400);
    try { const info = await resolveAny(id || hash, { title: title, artist: artist, hash: hash, audioId: audioId }); return sendJson(res, 200, info); } catch (e) { return fail(res, "解析失败：" + (e.message || ""), 502); }
  }
  if (pathname === "/api/music/proxy" && req.method === "GET") {
    const u = new URL(req.url, "http://x"); const target = u.searchParams.get("url") || ""; const name = u.searchParams.get("name") || "";
    if (!/^https?:\/\//.test(target)) return fail(res, "非法地址", 400);
    try { return await proxyStream(target, req, res, name); } catch (e) { return fail(res, "代理失败：" + (e.message || ""), 502); }
  }
  if ((pathname === "/api/kam/cover" || pathname === "/api/music/cover") && req.method === "GET") {
    const u = new URL(req.url, "http://x"); const target = u.searchParams.get("url") || "";
    if (!/^https?:\/\//.test(target)) return fail(res, "非法图片地址", 400);
    try { const it = await fetchCoverBuffer(target); res.writeHead(200, { "Content-Type": it.ct, "Cache-Control": "public, max-age=3600", "Content-Length": it.buf.length }); res.end(it.buf); return; }
    catch (e) { console.error("[cover-err]", e && e.message, target); return fail(res, "封面加载失败: " + (e && e.message), 502); }
  }
  if (pathname === "/api/kam/mv" && req.method === "GET") {
    const u = new URL(req.url, "http://x");
    const hash = u.searchParams.get("hash") || "";
    const title = u.searchParams.get("title") || "", artist = u.searchParams.get("artist") || "";
    const album = u.searchParams.get("album") || "";
    const duration = parseInt(u.searchParams.get("duration") || "0", 10) || 0;
    if (!hash && !title) return fail(res, "缺少 hash 或 title", 400);
    try {
      let r = null, mvHash = "";
      if (hash) r = await kugouMvUrl(hash);
      if (!r || !r.url) { mvHash = await kugouMvHashBySong(hash, { title: title, artist: artist, album: album, duration: duration }); if (mvHash) r = await kugouMvUrl(mvHash); }
      if (!r || !r.url) return fail(res, "未获取到 MV 播放地址", 404);
      return sendJson(res, 200, { url: r.url, filesize: r.filesize || 0, cover: r.cover || "", mvHash: mvHash || hash });
    } catch (e) { return fail(res, "获取 MV 失败：" + (e.message || ""), 502); }
  }
  if (pathname === "/api/music/auth" && req.method === "POST") {
    if (!me) return fail(res, "请先登录后再授权", 401);
    const body = await readBody(req);
    const password = String((body && body.password) || "");
    if (!password) return fail(res, "请输入登录密码", 400);
    if (!verifyPass(me, password)) return fail(res, "登录密码错误，授权失败", 403);
    me.music = me.music || {};
    me.music.authorized = { at: Date.now(), by: me.id };
    me.music.disclaimerSeen = true;
    save();
    return sendJson(res, 200, { ok: true, authorized: me.music.authorized });
  }
  if (pathname === "/api/music/sync" && req.method === "POST") {
    const body = await readBody(req);
    if (me) { me.music = { playlists: Array.isArray(body.playlists) ? body.playlists : [], liked: Array.isArray(body.liked) ? body.liked : [], recent: Array.isArray(body.recent) ? body.recent : [], disliked: Array.isArray(body.disliked) ? body.disliked : [], settings: body.settings || {}, disclaimerSeen: !!body.disclaimerSeen, authorized: (me.music && me.music.authorized) ? me.music.authorized : false, syncedAt: Date.now() }; save(); return sendJson(res, 200, { ok: true, syncedAt: me.music.syncedAt }); }
    return sendJson(res, 200, { ok: true, syncedAt: Date.now(), guest: true });
  }
  if (pathname === "/api/music/reset" && req.method === "POST") {
    if (me) { me.music = { playlists: [], liked: [], recent: [], disliked: [], settings: (me.music && me.music.settings) ? me.music.settings : {}, disclaimerSeen: !!(me.music && me.music.disclaimerSeen), authorized: (me.music && me.music.authorized) ? me.music.authorized : false, syncedAt: Date.now() }; save(); }
    return sendJson(res, 200, { ok: true });
  }
  if (pathname === "/api/karaoke/works" && req.method === "GET") {
    if (!me) return fail(res, "未登录", 401);
    const all = (db.recordings || []).filter(function (r) { return r && r.userId === me.id && r.kind === "karaoke"; }).slice().reverse();
    return sendJson(res, 200, { works: all.map(karaokeWorkDto) });
  }
  if (pathname === "/api/shortlink/resolve" && req.method === "GET") {
    if (!isShenjuEcosystem(req)) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); res.end("404 Not Found"); return true; }
    const code = extractShortCode(new URL(req.url, "http://localhost").searchParams.get("code") || "");
    const sl = findShortLink(code);
    if (!sl) return fail(res, "短链不存在", 404);
    if (sl.clicks !== undefined) sl.clicks += 1;
    if (sl.type === "music") {
      const rec = (db.recordings || []).find(function (r) { return r.id === sl.targetId; });
      if (!rec || rec.kind !== "karaoke") return fail(res, "作品不存在", 404);
      return sendJson(res, 200, { type: "music", code: sl.code, work: karaokeWorkDto(rec) });
    }
    return sendJson(res, 200, { type: sl.type, code: sl.code, targetId: sl.targetId });
  }
  const workMetaMatch = pathname.match(/^\/api\/karaoke\/works\/([^/]+)$/);
  if (workMetaMatch && req.method === "GET") {
    const rec = (db.recordings || []).find(function (r) { return r.id === workMetaMatch[1]; });
    if (!rec || rec.kind !== "karaoke") return fail(res, "作品不存在", 404);
    return sendJson(res, 200, { work: karaokeWorkDto(rec) });
  }
  const workPlayMatch = pathname.match(/^\/api\/karaoke\/works\/([^/]+)\/play$/);
  if (workPlayMatch && req.method === "GET") {
    const rec = (db.recordings || []).find(function (r) { return r.id === workPlayMatch[1]; });
    if (!rec || rec.kind !== "karaoke") return fail(res, "作品不存在", 404);
    const fp = path.join(REC_DIR, rec.filename);
    if (fs.existsSync(fp)) { serveAudioFile(req, res, fp, "audio/webm"); return true; }
    if (B2_ENABLED) {
      b2DownloadFile(B2_REC_PREFIX + rec.filename).then(function (buf) {
        if (!buf) return fail(res, "作品文件丢失", 404);
        try { fs.writeFileSync(fp, buf); } catch (e) {}
        serveAudioFile(req, res, fp, "audio/webm");
      }).catch(function () { fail(res, "作品读取失败", 500); });
      return true;
    }
    return fail(res, "作品文件丢失", 404);
  }
  if (workMetaMatch && req.method === "DELETE") {
    if (!me) return fail(res, "未登录", 401);
    const idx = (db.recordings || []).findIndex(function (r) { return r.id === workMetaMatch[1]; });
    if (idx < 0) return fail(res, "作品不存在", 404);
    const rec = db.recordings[idx];
    if (rec.userId !== me.id) return fail(res, "无权删除", 403);
    db.recordings.splice(idx, 1); save();
    try { if (fs.existsSync(path.join(REC_DIR, rec.filename))) fs.unlinkSync(path.join(REC_DIR, rec.filename)); } catch (e) {}
    return sendJson(res, 200, { ok: true });
  }
  if (!me) return fail(res, "未登录", 401);
  if (pathname === "/api/behavior/log" && req.method === "POST") {
    const body = await readBody(req);
    const events = Array.isArray(body.events) ? body.events : [];
    if (!Array.isArray(db.behaviorLogs)) db.behaviorLogs = [];
    const ip = clientIp(req);
    const ua = String(req.headers["user-agent"] || "").slice(0, 200);
    events.forEach(function (e) {
      if (!e || typeof e !== "object") return;
      db.behaviorLogs.push({ id: uid("b"), userId: me.id, username: me.username, nickname: me.nickname, userColor: me.color || "#7f8fa6", action: String(e.action || "").slice(0, 60), detail: String(e.detail || "").slice(0, 240), screen: String(e.screen || "").slice(0, 60), ip: ip, ua: ua, ts: Number(e.ts) || Date.now() });
    });
    if (db.behaviorLogs.length > 30000) db.behaviorLogs = db.behaviorLogs.slice(-30000);
    save();
    return sendJson(res, 200, { ok: true });
  }
  if (pathname === "/api/users/library" && req.method === "GET") {
    const list = db.users.filter(function (u) { return u.id !== me.id; }).slice(0, 200).map(function (u) { return { id: u.id, username: u.username, name: u.nickname, avatar: u.avatar || "", color: u.color, gender: u.gender || "male", region: u.region || "", signatures: u.signatures || [] }; });
    return sendJson(res, 200, { users: list });
  }
  if (pathname.startsWith("/api/users/") && req.method === "GET") {
    const ref = decodeURIComponent(pathname.slice("/api/users/".length));
    const target = userByNoOrId(ref);
    if (!target) return fail(res, "用户不存在", 404);
    const friendLevel = (me.friendLevels && me.friendLevels[target.id]) || 0;
    const hasDm = db.dmConvs.some(function (cc) { return cc.users && cc.users.indexOf(me.id) >= 0 && cc.users.indexOf(target.id) >= 0; });
    const commonGuilds = db.guilds.filter(function (gg) { return isMember(gg, me.id) && isMember(gg, target.id); }).length;
    return sendJson(res, 200, { user: publicUser(target), friendLevel: friendLevel, hasDm: hasDm, commonGuilds: commonGuilds, strangerUsedToday: strangerDmCountToday(me.id) });
  }
  if (pathname === "/api/wallet" && req.method === "GET") {
    const txs = (db.transactions || []).filter(function (t) { return t.userId === me.id; }).slice().reverse().slice(0, 50);
    return sendJson(res, 200, { balance: me.points || 0, paySet: me.paySet === true, transactions: txs });
  }
  if (pathname === "/api/wallet/pay-password" && req.method === "POST") {
    const body = await readBody(req);
    const loginPwd = String(body.password || "");
    const payPwd = String(body.payPassword || "");
    if (!loginPwd) return fail(res, "请输入登录密码以确认身份");
    if (!verifyPass(me, loginPwd)) return fail(res, "登录密码不正确", 403);
    if (!/^\d{6}$/.test(payPwd)) return fail(res, "支付密码需为 6 位数字");
    me.paySalt = crypto.randomBytes(16).toString("hex");
    me.payHash = hashPass(payPwd, me.paySalt);
    me.paySet = true;
    save();
    auditLog(me.id, "", "wallet_set_paypass", "设置/修改积分支付密码");
    return sendJson(res, 200, { paySet: true });
  }
  if (pathname === "/api/wallet/transfer" && req.method === "POST") {
    const body = await readBody(req);
    if (me.paySet !== true) return fail(res, "请先设置支付密码", 400);
    const payPwd = String(body.payPassword || "");
    if (!payVerify(me, payPwd)) return fail(res, "支付密码不正确", 403);
    const to = String(body.to || "").trim();
    const amount = round2(Number(body.amount) || 0);
    const note = String(body.note || "").slice(0, 80);
    if (amount < 0.01) return fail(res, "转账金额至少为 0.01 积分");
    const target = userByNoOrId(to);
    if (!target) return fail(res, "收款方不存在", 404);
    if (target.id === me.id) return fail(res, "不能给自己转账");
    if ((me.points || 0) < amount) return fail(res, "积分余额不足", 400);
    const ts = Date.now();
    me.points = round2((me.points || 0) - amount);
    target.points = round2((target.points || 0) + amount);
    db.transactions.push({ id: uid("tx"), type: "transfer_out", userId: me.id, counterpartyId: target.id, counterpartyName: target.nickname, amount: -amount, balanceAfter: me.points, note: note, createdAt: ts });
    db.transactions.push({ id: uid("tx"), type: "transfer_in", userId: target.id, counterpartyId: me.id, counterpartyName: me.nickname, amount: amount, balanceAfter: target.points, note: note, createdAt: ts });
    save();
    auditLog(me.id, "", "wallet_transfer", "向 " + target.nickname + " 转账 " + amount + " 积分");
    return sendJson(res, 200, { balance: me.points });
  }
  if (pathname === "/api/wallet/transactions" && req.method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const page = Math.max(1, Number(q.get("page")) || 1);
    const size = Math.min(100, Math.max(1, Number(q.get("size")) || 20));
    const all = (db.transactions || []).filter(function (t) { return t.userId === me.id; }).slice().reverse();
    const start = (page - 1) * size;
    return sendJson(res, 200, { transactions: all.slice(start, start + size), total: all.length, page: page, size: size });
  }
  if (pathname === "/api/vip" && req.method === "GET") {
    const lvl = vipEffective(me);
    const subActive = (Number(me.vipSubExpiry) || 0) > Date.now();
    const permLvl = Number(me.vipPermLevel) || 0;
    const plans = {};
    Object.keys(VIP_PLANS).forEach(function (k) {
      const p = VIP_PLANS[k];
      plans[k] = { level: p.level, days: p.days, price: p.price, label: p.label, perm: p.perm === true };
    });
    return sendJson(res, 200, {
      vipLevel: lvl,
      vipLabel: lvl >= 2 ? "SVIP" : lvl >= 1 ? "VIP" : "普通用户",
      vipExpiry: me.vipSubExpiry || 0,
      vipSubActive: subActive,
      vipSubLevel: me.vipSubLevel || 0,
      vipPermLevel: permLvl,
      vipPermanent: permLvl > 0,
      balance: round2(me.points || 0),
      baseSpaceGb: VIP_BASE_SPACE_GB,
      cloudBytes: cloudUserBytes(me),
      cloudSpace: round2(cloudGbEquiv(cloudUserBytes(me))),
      totalBytes: cloudTotalBytes(me),
      totalSpaceGb: round2(cloudGbEquiv(cloudTotalBytes(me))),
      pricePerGb: VIP_PRICE_PER_GB,
      discount: vipDiscountOf(me),
      plans: plans
    });
  }
  if (pathname === "/api/vip/buy" && req.method === "POST") {
    const body = await readBody(req);
    if (me.paySet !== true) return fail(res, "请先在钱包设置支付密码", 400);
    if (!payVerify(me, String(body.payPassword || ""))) return fail(res, "支付密码不正确", 403);
    const key = String(body.plan || "");
    const plan = VIP_PLANS[key];
    if (!plan) return fail(res, "套餐不存在", 400);
    const price = Number(plan.price) || 0;
    if ((me.points || 0) < price) return fail(res, "积分余额不足，无法开通", 400);
    const now = Date.now();
    me.points = round2((me.points || 0) - price);
    if (plan.perm) {
      me.vipPermLevel = Math.max(Number(me.vipPermLevel) || 0, plan.level);
    } else {
      const curActive = vipEffective(me);
      let base = now;
      if ((Number(me.vipSubExpiry) || 0) > now && (Number(me.vipSubLevel) || 0) === plan.level) base = Number(me.vipSubExpiry);
      else if (curActive >= plan.level && (Number(me.vipSubExpiry) || 0) > now) base = Number(me.vipSubExpiry);
      me.vipSubLevel = Math.max(Number(me.vipSubLevel) || 0, plan.level);
      me.vipSubExpiry = base + plan.days * 86400000;
    }
    db.transactions.push({ id: uid("tx"), type: "vip_buy", userId: me.id, counterpartyId: "", counterpartyName: "系统", amount: -price, balanceAfter: me.points, note: "开通 " + plan.label, createdAt: now });
    save();
    auditLog(me.id, "", "vip_buy", "开通 " + plan.label + "，消耗 " + price + " 积分");
    return sendJson(res, 200, { balance: me.points, vipLevel: vipEffective(me), vipExpiry: me.vipSubExpiry || 0, vipPermLevel: me.vipPermLevel || 0, vipPermanent: (me.vipPermLevel || 0) > 0 });
  }
  if (pathname === "/api/cloud/buy" && req.method === "POST") {
    const body = await readBody(req);
    if (me.paySet !== true) return fail(res, "请先在钱包设置支付密码", 400);
    if (!payVerify(me, String(body.payPassword || ""))) return fail(res, "支付密码不正确", 403);
    let bytes = 0;
    if (body.amount !== undefined && body.amount !== null && body.amount !== "") {
      bytes = cloudBytesOf(body.amount, body.unit);
    } else {
      const gb = Math.floor(Number(body.gb) || 0);
      if (gb < 1) return fail(res, "购买容量至少 1 GB", 400);
      bytes = cloudBytesOf(gb, "GB");
    }
    if (bytes < CLOUD_UNIT_BYTES.MB) return fail(res, "购买容量至少 1 MB", 400);
    if (bytes > CLOUD_MAX_BYTES) return fail(res, "单次购买容量过大", 400);
    const gbEquiv = cloudGbEquiv(bytes);
    const price = vipCloudPrice(gbEquiv, me);
    if ((me.points || 0) < price) return fail(res, "积分余额不足，无法购买", 400);
    const now = Date.now();
    me.points = round2((me.points || 0) - price);
    me.cloudBytes = cloudUserBytes(me) + bytes;
    me.cloudSpace = round2(cloudGbEquiv(me.cloudBytes));
    db.transactions.push({ id: uid("tx"), type: "cloud_space_buy", userId: me.id, counterpartyId: "", counterpartyName: "系统", amount: -price, balanceAfter: me.points, note: "购买 " + gbEquiv.toFixed(3) + "GB 永久云空间", createdAt: now });
    save();
    auditLog(me.id, "", "cloud_buy", "购买 " + gbEquiv.toFixed(3) + "GB 永久云空间，消耗 " + price + " 积分");
    return sendJson(res, 200, { balance: round2(me.points), cloudBytes: me.cloudBytes, cloudSpace: round2(cloudGbEquiv(me.cloudBytes)), totalBytes: cloudTotalBytes(me), totalSpaceGb: round2(cloudGbEquiv(cloudTotalBytes(me))), discount: vipDiscountOf(me), price: price });
  }
  if (pathname === "/api/cloud/files" && req.method === "GET") {
    if (!Array.isArray(db.cloudFiles)) db.cloudFiles = [];
    const files = db.cloudFiles.filter(function (f) { return f.userId === me.id; }).slice().sort(function (a, b) { return (b.uploadedAt || 0) - (a.uploadedAt || 0); });
    const used = files.reduce(function (s, f) { return s + (Number(f.size) || 0); }, 0);
    const total = cloudTotalBytes(me);
    return sendJson(res, 200, {
      files: files.map(function (f) { return { id: f.id, name: f.name, size: Number(f.size) || 0, type: f.type || "", uploadedAt: f.uploadedAt || 0 }; }),
      usedBytes: used,
      totalBytes: total,
      baseSpaceGb: VIP_BASE_SPACE_GB,
      cloudBytes: cloudUserBytes(me),
      cloudSpace: round2(cloudGbEquiv(cloudUserBytes(me))),
      totalSpaceGb: round2(cloudGbEquiv(total))
    });
  }
  if (pathname === "/api/cloud/upload" && req.method === "POST") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const rawName = String(q.get("name") || "");
    const name = (rawName ? decodeURIComponent(rawName) : ("file_" + Date.now())).slice(0, 200) || ("file_" + Date.now());
    const type = String(q.get("type") || "").slice(0, 100);
    return readRaw(req, 2 * 1024 * 1024 * 1024).then(function (buf) {
      if (!buf || !buf.length) return fail(res, "文件为空", 400);
      if (!Array.isArray(db.cloudFiles)) db.cloudFiles = [];
      const files = db.cloudFiles.filter(function (f) { return f.userId === me.id; });
      const used = files.reduce(function (s, f) { return s + (Number(f.size) || 0); }, 0);
      const total = cloudTotalBytes(me);
      if (used + buf.length > total) return fail(res, "云盘空间不足，请先购买扩容", 400);
      const id = uid("cf");
      const storedName = id + "_" + Date.now();
      const dir = path.join(CLOUD_DIR, me.id);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, storedName), buf);
      const rec = { id: id, userId: me.id, name: name, size: buf.length, type: type, storedName: storedName, uploadedAt: Date.now() };
      db.cloudFiles.push(rec);
      save();
      return sendJson(res, 200, { ok: true, file: { id: rec.id, name: rec.name, size: rec.size, type: rec.type, uploadedAt: rec.uploadedAt } });
    });
  }
  if (pathname === "/api/cloud/download" && req.method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const id = String(q.get("id") || "");
    if (!Array.isArray(db.cloudFiles)) db.cloudFiles = [];
    const f = db.cloudFiles.find(function (x) { return x.id === id && x.userId === me.id; });
    if (!f) return fail(res, "文件不存在", 404);
    const fp = path.join(CLOUD_DIR, me.id, f.storedName);
    if (!fs.existsSync(fp)) return fail(res, "文件已丢失", 404);
    const st = fs.statSync(fp);
    res.writeHead(200, { "Content-Type": f.type || "application/octet-stream", "Content-Length": st.size, "Content-Disposition": "attachment; filename*=UTF-8''" + encodeURIComponent(f.name), "Cache-Control": "no-store" });
    fs.createReadStream(fp).pipe(res);
    return;
  }
  if (pathname === "/api/cloud/delete" && req.method === "POST") {
    const body = await readBody(req);
    const id = String(body.id || "");
    if (!Array.isArray(db.cloudFiles)) db.cloudFiles = [];
    const idx = db.cloudFiles.findIndex(function (x) { return x.id === id && x.userId === me.id; });
    if (idx < 0) return fail(res, "文件不存在", 404);
    const f = db.cloudFiles[idx];
    try { fs.unlinkSync(path.join(CLOUD_DIR, me.id, f.storedName)); } catch (e) {}
    db.cloudFiles.splice(idx, 1);
    save();
    return sendJson(res, 200, { ok: true });
  }
  if (pathname === "/api/onboarding" && req.method === "POST") {
    const body = await readBody(req);
    const rawLevels = body.friendLevels && typeof body.friendLevels === "object" ? body.friendLevels : {};
    const levels = {};
    Object.keys(rawLevels).forEach(function (k) {
      const v = Number(rawLevels[k]);
      if (v >= 1 && v <= 5) levels[String(k)] = v;
    });
    const rawVisited = Array.isArray(body.visited) ? body.visited : [];
    const visited = rawVisited
      .map(function (v) {
        if (!v || typeof v !== "object") return null;
        const country = String(v.country || "").trim();
        const region = String(v.region || "").trim();
        const city = String(v.city || "").trim();
        if (!country || !city) return null;
        return {
          country: country.slice(0, 60),
          region: region.slice(0, 60),
          city: city.slice(0, 80),
          note: String(v.note || "").trim().slice(0, 300),
          at: Number(v.at) || Date.now()
        };
      })
      .filter(Boolean);
    if (visited.length > 500) return fail(res, "去过的地方最多 500 个");
    me.friendLevels = levels;
    if (visited.length) me.visited = visited;
    const firstTime = me.onboarded !== true;
    let gift = 0;
    if (firstTime) {
      gift = 1000;
      me.points = round2((me.points || 0) + gift);
      db.transactions.push({ id: uid("tx"), type: "gift_in", userId: me.id, counterpartyId: "", counterpartyName: "系统", amount: gift, balanceAfter: me.points, note: "新用户注册赠送积分", createdAt: Date.now() });
      auditLog(me.id, "", "onboard_gift", "完成引导，获赠 " + gift + " 积分");
    }
    me.onboarded = true;
    save();
    return sendJson(res, 200, { user: publicUser(me), gift: gift, balance: me.points || 0 });
  }

  if (pathname === "/api/friends" && req.method === "POST") {
    const body = await readBody(req);
    const target = userById(String(body.userId || "").trim());
    if (!target) return fail(res, "用户不存在", 404);
    if (target.id === me.id) return fail(res, "不能加自己为好友", 400);
    if (target.blacklist && target.blacklist.indexOf(me.id) >= 0) return fail(res, "对方已将你加入黑名单", 403);
    const level = Math.min(5, Math.max(1, Number(body.level) || 3));
    me.friendLevels = me.friendLevels || {};
    me.friendLevels[target.id] = level;
    save();
    auditLog(me.id, "", "friend_add", "加 " + (target.nickname || target.username || target.id) + " 为好友 Lv." + level);
    return sendJson(res, 200, { ok: true, friendLevel: level, user: publicUser(me) });
  }

  if (pathname === "/api/conv-settings" && req.method === "POST") {
    const body = await readBody(req);
    const convId = String(body.convId || "").trim();
    const field = String(body.field || "").trim();
    if (!convId) return fail(res, "缺少会话参数", 400);
    const allowed = ["pinned", "muted", "hidden", "bg"];
    if (allowed.indexOf(field) < 0) return fail(res, "不支持的设置项", 400);
    me.convSettings = me.convSettings || {};
    me.convSettings[convId] = me.convSettings[convId] || {};
    if (field === "bg") {
      me.convSettings[convId][field] = String(body.value || "").slice(0, 300);
    } else {
      me.convSettings[convId][field] = body.value === true || body.value === "true" || body.value === 1;
    }
    save();
    auditLog(me.id, "", "conv_setting", "会话设置 " + convId + " " + field + "=" + String(me.convSettings[convId][field]));
    return sendJson(res, 200, { ok: true, convSettings: me.convSettings });
  }
  const dmClearMatch = pathname.match(/^\/api\/dm\/([^/]+)\/clear$/);
  if (dmClearMatch && req.method === "POST") {
    const c = findDmConv(dmClearMatch[1]);
    if (!c) return fail(res, "会话不存在", 404);
    if (c.users.indexOf(me.id) < 0) return fail(res, "无权操作该会话", 403);
    db.dms[c.id] = [];
    save();
    auditLog(me.id, "", "dm_clear", "清空会话 " + c.id + " 的聊天记录");
    return sendJson(res, 200, { ok: true });
  }
  if (pathname === "/api/special-care" && req.method === "POST") {
    const body = await readBody(req);
    const targetId = String(body.userId || "").trim();
    const on = body.on !== false && body.on !== "false";
    if (!targetId) return fail(res, "缺少用户参数", 400);
    if (targetId === me.id) return fail(res, "不能特别关心自己", 400);
    if (!userById(targetId)) return fail(res, "用户不存在", 404);
    me.specialCare = me.specialCare || [];
    if (on) {
      if (me.specialCare.indexOf(targetId) < 0) {
        const isVip = me.isVip === true;
        const limit = isVip ? 30 : 10;
        if (me.specialCare.length >= limit) {
          return fail(res, isVip ? "会员特别关心已达上限 30 人" : "特别关心已达上限 10 人，开通会员可升至 30 人", 400);
        }
        me.specialCare.push(targetId);
      }
    } else {
      me.specialCare = me.specialCare.filter(function (x) { return x !== targetId; });
    }
    if (me.convSettings) {
      Object.keys(me.convSettings).forEach(function (cid) {
        const cs = me.convSettings[cid];
        if (cs && cs.muted === true) {
          const dc = findDmConv(cid);
          if (dc && dc.users && dc.users.indexOf(targetId) >= 0) cs.muted = false;
        }
      });
    }
    save();
    auditLog(me.id, "", "special_care", (on ? "添加" : "取消") + "特别关心 " + targetId);
    return sendJson(res, 200, { ok: true, specialCare: me.specialCare, convSettings: me.convSettings || {} });
  }
  if (pathname === "/api/friend-settings" && req.method === "POST") {
    const body = await readBody(req);
    const targetId = String(body.userId || "").trim();
    const field = String(body.field || "").trim();
    if (!targetId || !field) return fail(res, "缺少参数", 400);
    if (targetId === me.id) return fail(res, "不能设置自己", 400);
    if (!userById(targetId)) return fail(res, "用户不存在", 404);
    const allowedStr = ["remark", "group", "intimate"];
    const allowedBool = ["recommend", "chatOnly", "hideTheirPosts", "hideMyPosts"];
    me.friendSettings = me.friendSettings || {};
    me.friendSettings[targetId] = me.friendSettings[targetId] || {};
    if (allowedBool.indexOf(field) >= 0) {
      me.friendSettings[targetId][field] = body.value === true || body.value === "true" || body.value === 1;
    } else if (allowedStr.indexOf(field) >= 0) {
      let v = String(body.value == null ? "" : body.value).trim();
      if (field === "remark" || field === "group") v = v.slice(0, 20);
      if (field === "intimate" && v && ["情侣","闺蜜","基友","死党"].indexOf(v) < 0) return fail(res, "亲密关系取值不合法", 400);
      me.friendSettings[targetId][field] = v;
    } else {
      return fail(res, "不支持的设置项", 400);
    }
    save();
    auditLog(me.id, "", "friend_setting", "好友设置 " + targetId + " " + field);
    return sendJson(res, 200, { ok: true, friendSettings: me.friendSettings });
  }
  if (pathname === "/api/friend-groups" && req.method === "POST") {
    const body = await readBody(req);
    const action = String(body.action || "").trim();
    me.friendGroups = Array.isArray(me.friendGroups) ? me.friendGroups : [];
    if (action === "add") {
      const name = String(body.name || "").trim().slice(0, 20);
      if (!name) return fail(res, "分组名不能为空", 400);
      if (me.friendGroups.indexOf(name) >= 0) return fail(res, "该分组已存在", 400);
      me.friendGroups.push(name);
    } else if (action === "remove") {
      const name = String(body.name || "").trim();
      me.friendGroups = me.friendGroups.filter(function (x) { return x !== name; });
    } else {
      return fail(res, "不支持的操作", 400);
    }
    save();
    return sendJson(res, 200, { ok: true, friendGroups: me.friendGroups });
  }
  if (pathname === "/api/intimate/request" && req.method === "POST") {
    const body = await readBody(req);
    const targetId = String(body.userId || "").trim();
    const type = String(body.type || "").trim();
    if (!targetId || !type) return fail(res, "缺少参数", 400);
    if (["情侣","闺蜜","基友","死党"].indexOf(type) < 0) return fail(res, "亲密关系类型不合法", 400);
    const target = userById(targetId);
    if (!target) return fail(res, "用户不存在", 404);
    if (!(me.friendLevels && me.friendLevels[targetId] > 0)) return fail(res, "需先加为好友", 400);
    me.friendSettings = me.friendSettings || {};
    if (me.friendSettings[targetId] && me.friendSettings[targetId].intimate) return fail(res, "你们已存在亲密关系，换绑请先解绑", 400);
    me.intimateOutgoing = me.intimateOutgoing || [];
    if (me.intimateOutgoing.some(function (x) { return x.to === targetId; })) return fail(res, "已发起申请，等待对方确认", 400);
    me.intimateOutgoing.push({ to: targetId, type: type, ts: Date.now() });
    target.intimateIncoming = (target.intimateIncoming || []).filter(function (x) { return x.from !== me.id; });
    target.intimateIncoming.push({ from: me.id, type: type, ts: Date.now() });
    save();
    auditLog(me.id, "", "intimate_req", "向 " + targetId + " 发起 " + type);
    return sendJson(res, 200, { ok: true, intimateOutgoing: me.intimateOutgoing });
  }
  if (pathname === "/api/intimate/respond" && req.method === "POST") {
    const body = await readBody(req);
    const fromId = String(body.userId || "").trim();
    const accept = body.accept !== false && body.accept !== "false";
    const inc = (me.intimateIncoming || []).find(function (x) { return x.from === fromId; });
    if (!inc) return fail(res, "未找到该申请", 404);
    const target = userById(fromId);
    if (!target) return fail(res, "用户不存在", 404);
    if (accept) {
      me.friendSettings = me.friendSettings || {}; target.friendSettings = target.friendSettings || {};
      me.friendSettings[fromId] = me.friendSettings[fromId] || {};
      target.friendSettings[me.id] = target.friendSettings[me.id] || {};
      if (me.friendSettings[fromId].intimate || target.friendSettings[me.id].intimate) return fail(res, "一方已存在其他亲密关系，请先解绑", 400);
      me.friendSettings[fromId].intimate = inc.type;
      target.friendSettings[me.id].intimate = inc.type;
    }
    me.intimateIncoming = (me.intimateIncoming || []).filter(function (x) { return x.from !== fromId; });
    target.intimateOutgoing = (target.intimateOutgoing || []).filter(function (x) { return x.to !== me.id; });
    save();
    auditLog(me.id, "", "intimate_resp", (accept ? "同意" : "拒绝") + " " + fromId + " 的 " + inc.type);
    return sendJson(res, 200, { ok: true, friendSettings: me.friendSettings, intimateIncoming: me.intimateIncoming, intimateOutgoing: me.intimateOutgoing });
  }
  if (pathname === "/api/intimate/cancel" && req.method === "POST") {
    const body = await readBody(req);
    const targetId = String(body.userId || "").trim();
    const target = userById(targetId);
    if (!target) return fail(res, "用户不存在", 404);
    me.friendSettings = me.friendSettings || {}; target.friendSettings = target.friendSettings || {};
    if (me.friendSettings[targetId]) delete me.friendSettings[targetId].intimate;
    if (target.friendSettings[me.id]) delete target.friendSettings[me.id].intimate;
    save();
    auditLog(me.id, "", "intimate_cancel", "与 " + targetId + " 解绑亲密关系");
    return sendJson(res, 200, { ok: true, friendSettings: me.friendSettings });
  }
  if (pathname === "/api/blacklist" && req.method === "POST") {
    const body = await readBody(req);
    const targetId = String(body.userId || "").trim();
    const on = body.on !== false && body.on !== "false";
    if (!targetId || targetId === me.id) return fail(res, "参数不合法", 400);
    if (!userById(targetId)) return fail(res, "用户不存在", 404);
    me.blacklist = me.blacklist || [];
    if (on) {
      if (me.blacklist.indexOf(targetId) < 0) me.blacklist.push(targetId);
      me.specialCare = (me.specialCare || []).filter(function (x) { return x !== targetId; });
    } else {
      me.blacklist = me.blacklist.filter(function (x) { return x !== targetId; });
    }
    save();
    auditLog(me.id, "", "blacklist", (on ? "拉黑" : "取消拉黑") + " " + targetId);
    return sendJson(res, 200, { ok: true, blacklist: me.blacklist, specialCare: me.specialCare || [] });
  }
  const delFriendMatch = pathname.match(/^\/api\/friends\/([^/]+)\/delete$/);
  if (delFriendMatch && req.method === "POST") {
    const targetId = delFriendMatch[1];
    const body = await readBody(req);
    const clearChat = body.clearChat === true || body.clearChat === "true";
    if (!userById(targetId)) return fail(res, "用户不存在", 404);
    if (me.friendLevels) delete me.friendLevels[targetId];
    if (clearChat) {
      const dc = db.dmConvs.find(function (c) { return c.users.indexOf(me.id) >= 0 && c.users.indexOf(targetId) >= 0; });
      if (dc) db.dms[dc.id] = [];
    }
    me.specialCare = (me.specialCare || []).filter(function (x) { return x !== targetId; });
    save();
    auditLog(me.id, "", "friend_delete", "删除好友 " + targetId + (clearChat ? "（含聊天记录）" : ""));
    return sendJson(res, 200, { ok: true });
  }
  if (pathname === "/api/report" && req.method === "POST") {
    const body = await readBody(req);
    const targetId = String(body.userId || "").trim();
    const reason = String(body.reason || "").trim().slice(0, 300);
    if (!targetId || !reason) return fail(res, "请填写举报理由", 400);
    if (!userById(targetId)) return fail(res, "用户不存在", 404);
    db.behaviorLogs = db.behaviorLogs || [];
    db.behaviorLogs.push({ id: uid("rpt"), type: "report", userId: me.id, targetId: targetId, reason: reason, createdAt: Date.now(), status: "pending" });
    save();
    auditLog(me.id, "", "report", "举报 " + targetId + "：" + reason);
    return sendJson(res, 200, { ok: true });
  }

  /* music routes moved above (guest-accessible) */


  if (pathname.indexOf("/api/community-admin") === 0) {
    return handleCommunityAdmin(req, res, pathname, me);
  }
  if (pathname.indexOf("/api/sys-admin") === 0) {
    return handleSysAdmin(req, res, pathname, me);
  }  if (pathname.indexOf("/api/dev") === 0) {
    return dev.handle(req, res, pathname, me);
  }
  if (pathname === "/api/pay/methods" && req.method === "GET") {
    return sendJson(res, 200, { defaultMethod: me.defaultPayMethod || "points", methods: payMethodList(me) });
  }
  if (pathname === "/api/pay/methods" && req.method === "POST") {
    const body = await readBody(req);
    const id = String(body.method || body.id || "").trim();
    const m = PAY_METHODS.find(function (x) { return x.id === id; });
    if (!m) return fail(res, "支付方式不存在", 404);
    if (!m.enabled) return fail(res, "该支付方式暂未开放", 400);
    me.defaultPayMethod = m.id;
    save();
    return sendJson(res, 200, { defaultMethod: me.defaultPayMethod, methods: payMethodList(me) });
  }
  if (pathname === "/api/cashier/preview" && req.method === "POST") {
    const body = await readBody(req);
    const bizType = String(body.bizType || "");
    let original = 0, price = 0, label = "", detail = {};
    const discount = vipDiscountOf(me);
    if (bizType === "cloud") {
      const bytes = cloudBytesOf(body.amount, body.unit);
      if (bytes < CLOUD_UNIT_BYTES.MB) return fail(res, "购买容量至少 1 MB", 400);
      if (bytes > CLOUD_MAX_BYTES) return fail(res, "单次购买容量过大", 400);
      const gbEquiv = cloudGbEquiv(bytes);
      original = round2(gbEquiv * VIP_PRICE_PER_GB);
      price = vipCloudPrice(gbEquiv, me);
      label = "购买 " + gbEquiv.toFixed(3) + " GB 永久云空间";
      detail = { bytes: bytes, gbEquiv: round2(gbEquiv), unit: String(body.unit || "GB").toUpperCase() };
    } else if (bizType === "vip") {
      const plan = VIP_PLANS[String(body.planId || "")];
      if (!plan) return fail(res, "套餐不存在", 404);
      original = round2(Number(plan.price));
      price = original;
      label = plan.label;
      detail = { planId: body.planId, level: plan.level, days: plan.days, perm: !!plan.perm };
    } else {
      return fail(res, "不支持的业务类型", 400);
    }
    const balance = round2(me.points || 0);
    return sendJson(res, 200, { bizType: bizType, label: label, detail: detail, originalPrice: original, price: price, discount: discount, balance: balance, enough: balance >= price, methods: payMethodList(me), defaultMethod: me.defaultPayMethod || "points", paySet: me.paySet === true });
  }
  if (pathname === "/api/posts" && req.method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const chId = q.get("channelId");
    const found = channelById(chId);
    if (!found) return fail(res, "发帖组不存在", 404);
    if (found.channel.type !== "post") return fail(res, "该分组不是发帖组", 400);
    if (!isMember(found.guild, me.id)) return fail(res, "尚未加入该社区", 403);
    const list = (db.posts[chId] || []).filter(function (p) { return p.status !== "deleted"; });
    return sendJson(res, 200, { posts: list.map(function (p) { return publicPost(p, me.id); }) });
  }
  if (pathname === "/api/posts" && req.method === "POST") {
    const body = await readBody(req);
    const chId = String(body.channelId || "");
    const found = channelById(chId);
    if (!found) return fail(res, "发帖组不存在", 404);
    if (found.channel.type !== "post") return fail(res, "该分组不是发帖组", 400);
    if (!isMember(found.guild, me.id)) return fail(res, "尚未加入该社区", 403);
    const title = String(body.title || "").trim();
    const content = String(body.content || "").trim();
    if (title.length < 1 || title.length > 60) return fail(res, "标题需为 1-60 个字符");
    if (content.length < 1 || content.length > 5000) return fail(res, "正文需为 1-5000 个字符");
    const perm = found.channel.postPermission || "all";
    const role = guildAdminRole(found.guild, me.id);
    if (perm === "admin" && !role) return fail(res, "该发帖组仅管理员可发帖", 403);
    const words = found.channel.sensitiveWords || [];
    const hit = words.filter(function (w) { return w && (title.indexOf(w) >= 0 || content.indexOf(w) >= 0); });
    const status = hit.length || perm === "review" ? "reviewing" : "published";
    db.posts[chId] = db.posts[chId] || [];
    const post = {
      id: uid("p"),
      channelId: chId,
      authorId: me.id,
      title: title,
      content: content,
      status: status,
      isPinned: false,
      isEssence: false,
      likes: [],
      comments: [],
      createdAt: Date.now()
    };
    db.posts[chId].push(post);
    save();
    return sendJson(res, 200, { post: publicPost(post, me.id) });
  }
  const postLikeMatch = pathname.match(/^\/api\/posts\/([^/]+)\/like$/);
  if (postLikeMatch && req.method === "POST") {
    const loc = locatePost(postLikeMatch[1]);
    if (!loc) return fail(res, "帖子不存在", 404);
    const post = loc.post;
    post.likes = post.likes || [];
    const idx = post.likes.indexOf(me.id);
    if (idx >= 0) post.likes.splice(idx, 1);
    else post.likes.push(me.id);
    save();
    return sendJson(res, 200, { post: publicPost(post, me.id) });
  }
  const postCommentMatch = pathname.match(/^\/api\/posts\/([^/]+)\/comments$/);
  if (postCommentMatch && req.method === "POST") {
    const loc = locatePost(postCommentMatch[1]);
    if (!loc) return fail(res, "帖子不存在", 404);
    if (loc.post.status === "deleted") return fail(res, "帖子已删除", 404);
    const body = await readBody(req);
    const content = String(body.content || "").trim();
    if (content.length < 1 || content.length > 500) return fail(res, "评论需为 1-500 个字符");
    loc.post.comments = loc.post.comments || [];
    loc.post.comments.push({ id: uid("c"), authorId: me.id, content: content, folded: false, createdAt: Date.now() });
    save();
    return sendJson(res, 200, { post: publicPost(loc.post, me.id) });
  }
  if (pathname === "/api/guilds" && req.method === "POST") {
    if (getConfig().allowCreateGuild !== true && me.isRoot !== true) return fail(res, "创建社区功能已关闭，请联系系统管理员", 403);
    const body = await readBody(req);
    const name = String(body.name || "").trim();
    const sub = String(body.sub || "").trim();
    if (name.length < 2 || name.length > 20) return fail(res, "社区名称需为 2-20 个字符");
    const chId = uid("ch");
    const guild = {
      id: uid("g"),
      name: name,
      icon: String(body.icon || name.slice(0, 1)).slice(0, 2),
      color: COLORS[db.guilds.length % COLORS.length],
      sub: sub || "新建社区",
      announcement: "欢迎加入「" + name + "」，先发个自我介绍吧。",
      ownerId: me.id,
      memberIds: [me.id],
      createdAt: Date.now(),
      categories: [
        {
          id: uid("cat"),
          name: "交流",
          channels: [{ id: chId, type: "text", name: "大厅", topic: "社区大厅，随便聊" }]
        }
      ]
    };
    db.guilds.push(guild);
    db.messages[chId] = [];
    save();
    return sendJson(res, 200, { guild: publicGuild(guild), channelId: chId });
  }
  const joinMatch = pathname.match(/^\/api\/guilds\/([^/]+)\/join$/);
  if (joinMatch && req.method === "POST") {
    const g = guildById(joinMatch[1]);
    if (!g) return fail(res, "社区不存在", 404);
    if (!isMember(g, me.id)) {
      g.memberIds.push(me.id);
      save();
    }
    return sendJson(res, 200, { guild: publicGuild(g) });
  }
  const leaveMatch = pathname.match(/^\/api\/guilds\/([^/]+)\/leave$/);
  if (leaveMatch && req.method === "POST") {
    const g = guildById(leaveMatch[1]);
    if (!g) return fail(res, "社区不存在", 404);
    if (g.ownerId === me.id) return fail(res, "社区主不能退出自己的社区");
    g.memberIds = g.memberIds.filter(function (id) { return id !== me.id; });
    save();
    return sendJson(res, 200, { ok: true });
  }
  const chCreateMatch = pathname.match(/^\/api\/guilds\/([^/]+)\/channels$/);
  if (chCreateMatch && req.method === "POST") {
    const g = guildById(chCreateMatch[1]);
    if (!g) return fail(res, "社区不存在", 404);
    if (g.ownerId !== me.id) return fail(res, "只有社区主可以创建社区", 403);
    const body = await readBody(req);
    const name = String(body.name || "").trim();
    const type = body.type === "voice" ? "voice" : "text";
    if (name.length < 1 || name.length > 16) return fail(res, "社区名称需为 1-16 个字符");
    const chId = uid("ch");
    const ch = { id: chId, type: type, name: name, topic: String(body.topic || "").slice(0, 60) };
    if (!g.categories.length) g.categories.push({ id: uid("cat"), name: "交流", channels: [] });
    g.categories[g.categories.length - 1].channels.push(ch);
    if (type === "text") db.messages[chId] = [];
    save();
    return sendJson(res, 200, { guild: publicGuild(g), channel: ch });
  }
  if (pathname === "/api/messages" && req.method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const chId = q.get("channelId");
    const dmId = q.get("dmId");
    if (dmId) {
      const c = findDmConv(dmId);
      if (!c) return fail(res, "会话不存在", 404);
      if (c.users.indexOf(me.id) < 0) return fail(res, "无权访问该会话", 403);
      markRead(me.id, dmId);
      save();
      return sendJson(res, 200, { messages: (db.dms[dmId] || []).map(publicMessage) });
    }
    if (!chId) return fail(res, "缺少社区参数");
    const found = channelById(chId);
    if (!found) return fail(res, "社区不存在", 404);
    if (!isMember(found.guild, me.id)) return fail(res, "尚未加入该社区", 403);
    markRead(me.id, chId);
    save();
    return sendJson(res, 200, { messages: (db.messages[chId] || []).map(publicMessage) });
  }
  if (pathname === "/api/search" && req.method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const g = guildById(q.get("guildId"));
    if (!g) return fail(res, "社区不存在", 404);
    if (!isMember(g, me.id)) return fail(res, "尚未加入该社区", 403);
    const kw = String(q.get("q") || "").trim().toLowerCase();
    if (!kw) return sendJson(res, 200, { hits: [] });
    const hits = [];
    g.categories.forEach(function (cat) {
      cat.channels.forEach(function (ch) {
        if (ch.type !== "text") return;
        (db.messages[ch.id] || []).forEach(function (m) {
          if (String(m.text).toLowerCase().indexOf(kw) < 0) return;
          const u = userById(m.authorId);
          hits.push({
            id: m.id,
            ts: m.ts,
            text: m.text,
            channelId: ch.id,
            channelName: ch.name,
            author: u ? u.nickname : "未知用户"
          });
        });
      });
    });
    hits.sort(function (a, b) { return b.ts - a.ts; });
    return sendJson(res, 200, { hits: hits.slice(0, 30) });
  }
  if (pathname === "/api/messages" && req.method === "POST") {
    const body = await readBody(req);
    const text = String(body.text || "").trim();
    if (!text) return fail(res, "消息内容不能为空");
    if (text.length > 2000) return fail(res, "消息不能超过 2000 字");
    let scope = null;
    let key = null;
    if (body.dmId) {
      const c = findDmConv(body.dmId);
      if (!c) return fail(res, "会话不存在", 404);
      if (c.users.indexOf(me.id) < 0) return fail(res, "无权访问该会话", 403);
      if (dmWordCount(text) > 100) return fail(res, "单条私聊消息最多 100 字（不含标点与表情），可发送多条");
      const peerId = c.users.filter(function (x) { return x !== me.id; })[0];
      const peer = userById(peerId);
      if (peer && Array.isArray(peer.blacklist) && peer.blacklist.indexOf(me.id) >= 0) return fail(res, "对方已将你加入黑名单，无法发送消息", 403);
      if (!(me.friendLevels && me.friendLevels[peerId] > 0)) {
        if (strangerDmCountToday(me.id) >= 50) return fail(res, "陌生人私信每天最多 50 条，加为好友后可无限发送", 403);
      }
      scope = "dm";
      key = body.dmId;
    } else if (body.channelId) {
      const found = channelById(body.channelId);
      if (!found) return fail(res, "社区不存在", 404);
      if (!isMember(found.guild, me.id)) return fail(res, "尚未加入该社区", 403);
      if (found.channel.type === "text") {
        if (found.channel.isMuted && !guildAdminRole(found.guild, me.id)) {
          return fail(res, "该讨论组已开启全员禁言", 403);
        }
        const bans = db.groupBans[groupKey(found.guild.id, found.channel.id)] || [];
        if (bans.indexOf(me.id) >= 0) return fail(res, "你已被管理员禁言", 403);
      }
      scope = "channel";
      key = body.channelId;
    } else {
      return fail(res, "缺少发送目标");
    }
    let replyTo = null;
    if (body.replyToId) {
      const loc = locateMessage(body.replyToId);
      if (loc) {
        const ref = loc.list[loc.idx];
        const au = userById(ref.authorId);
        replyTo = { author: au ? au.nickname : "用户", text: String(ref.text).slice(0, 60) };
      }
    }
    const msg = pushMessage(scope, key, me.id, text, replyTo);
    markRead(me.id, key);
    save();
    return sendJson(res, 200, { message: publicMessage(msg) });
  }
  const msgMatch = pathname.match(/^\/api\/messages\/([^/]+)$/);
  if (msgMatch) {
    const loc = locateMessage(msgMatch[1]);
    if (!loc) return fail(res, "消息不存在", 404);
    const msg = loc.list[loc.idx];
    if (msg.authorId !== me.id) return fail(res, "只能操作自己发送的消息", 403);
    if (req.method === "PATCH") {
      const body = await readBody(req);
      const text = String(body.text || "").trim();
      if (!text) return fail(res, "消息内容不能为空");
      if (text.length > 2000) return fail(res, "消息不能超过 2000 字");
      if (loc.scope === "dm" && dmWordCount(text) > 100) {
        return fail(res, "单条私聊消息最多 100 字（不含标点与表情）");
      }
      msg.text = text;
      msg.edited = true;
      save();
      return sendJson(res, 200, { message: publicMessage(msg) });
    }
    if (req.method === "DELETE") {
      loc.list.splice(loc.idx, 1);
      save();
      return sendJson(res, 200, { ok: true });
    }
  }
  const reactMatch = pathname.match(/^\/api\/messages\/([^/]+)\/reactions$/);
  if (reactMatch && req.method === "POST") {
    const loc = locateMessage(reactMatch[1]);
    if (!loc) return fail(res, "消息不存在", 404);
    const body = await readBody(req);
    const emoji = String(body.emoji || "").slice(0, 8);
    if (!emoji) return fail(res, "缺少表情参数");
    const msg = loc.list[loc.idx];
    msg.reactions = msg.reactions || {};
    const users = msg.reactions[emoji] || [];
    const idx = users.indexOf(me.id);
    if (idx >= 0) users.splice(idx, 1);
    else users.push(me.id);
    if (users.length) msg.reactions[emoji] = users;
    else delete msg.reactions[emoji];
    save();
    return sendJson(res, 200, { message: publicMessage(msg) });
  }
  const readMatch = pathname.match(/^\/api\/read\/([^/]+)$/);
  if (readMatch && req.method === "POST") {
    markRead(me.id, readMatch[1]);
    save();
    return sendJson(res, 200, { ok: true });
  }
  const voiceMatch = pathname.match(/^\/api\/voice\/([^/]+)$/);
  if (voiceMatch && req.method === "POST") {
    const chId = voiceMatch[1];
    const found = channelById(chId);
    if (!found || found.channel.type !== "voice") return fail(res, "语音社区不存在", 404);
    if (!isMember(found.guild, me.id)) return fail(res, "尚未加入该社区", 403);
    const body = await readBody(req);
    db.voice[chId] = db.voice[chId] || [];
    if (body.action === "leave") {
      db.voice[chId] = db.voice[chId].filter(function (id) { return id !== me.id; });
    } else if (db.voice[chId].indexOf(me.id) < 0) {
      db.voice[chId].push(me.id);
    }
    save();
    return sendJson(res, 200, { channelId: chId, users: db.voice[chId].slice() });
  }
  if (pathname === "/api/dm" && req.method === "POST") {
    const body = await readBody(req);
    const peerId = String(body.userId || "");
    if (!userById(peerId)) return fail(res, "用户不存在", 404);
    if (peerId === me.id) return fail(res, "不能和自己发起会话");
    let conv = db.dmConvs.find(function (c) {
      return c.users.indexOf(me.id) >= 0 && c.users.indexOf(peerId) >= 0;
    });
    if (!conv) {
      conv = { id: uid("dmc"), users: [me.id, peerId], createdAt: Date.now() };
      db.dmConvs.push(conv);
      db.dms[conv.id] = [];
      save();
    }
    return sendJson(res, 200, { id: conv.id });
  }
  const dmTransferMatch = pathname.match(/^\/api\/dm\/([^/]+)\/transfer$/);
  if (dmTransferMatch && req.method === "POST") {
    const body = await readBody(req);
    const c = findDmConv(dmTransferMatch[1]);
    if (!c) return fail(res, "会话不存在", 404);
    if (c.users.indexOf(me.id) < 0) return fail(res, "无权操作该会话", 403);
    const peerId = c.users.filter(function (x) { return x !== me.id; })[0];
    const target = userById(peerId);
    if (!target) return fail(res, "收款方不存在", 404);
    if (me.paySet !== true) return fail(res, "请先在钱包设置支付密码", 400);
    if (!payVerify(me, String(body.payPassword || ""))) return fail(res, "支付密码不正确", 403);
    const amount = round2(Number(body.amount) || 0);
    const note = String(body.note || "").slice(0, 80);
    if (amount < 0.01) return fail(res, "转账金额至少为 0.01 积分");
    if ((me.points || 0) < amount) return fail(res, "积分余额不足", 400);
    const ts = Date.now();
    me.points = round2((me.points || 0) - amount);
    target.points = round2((target.points || 0) + amount);
    db.transactions.push({ id: uid("tx"), type: "transfer_out", userId: me.id, counterpartyId: target.id, counterpartyName: target.nickname, amount: -amount, balanceAfter: me.points, note: note, createdAt: ts });
    db.transactions.push({ id: uid("tx"), type: "transfer_in", userId: target.id, counterpartyId: me.id, counterpartyName: me.nickname, amount: amount, balanceAfter: target.points, note: note, createdAt: ts });
    const msg = pushMessage("dm", c.id, me.id, "", null, { type: "transfer", meta: { amount: amount, note: note, peerId: target.id, peerName: target.nickname, status: "done" } });
    auditLog(me.id, "", "dm_transfer", "私聊向 " + target.nickname + " 转账 " + amount + " 积分");
    save();
    return sendJson(res, 200, { message: publicMessage(msg), balance: me.points });
  }
  const dmRpMatch = pathname.match(/^\/api\/dm\/([^/]+)\/redpacket$/);
  if (dmRpMatch && req.method === "POST") {
    const body = await readBody(req);
    const c = findDmConv(dmRpMatch[1]);
    if (!c) return fail(res, "会话不存在", 404);
    if (c.users.indexOf(me.id) < 0) return fail(res, "无权操作该会话", 403);
    const peerId = c.users.filter(function (x) { return x !== me.id; })[0];
    const target = userById(peerId);
    if (!target) return fail(res, "对方不存在", 404);
    if (me.paySet !== true) return fail(res, "请先在钱包设置支付密码", 400);
    if (!payVerify(me, String(body.payPassword || ""))) return fail(res, "支付密码不正确", 403);
    const amount = round2(Number(body.amount) || 0);
    const note = String(body.note || "").slice(0, 40) || "恭喜发财，大吉大利";
    if (amount < 0.01) return fail(res, "红包金额至少为 0.01 积分");
    if ((me.points || 0) < amount) return fail(res, "积分余额不足", 400);
    const ts = Date.now();
    me.points = round2((me.points || 0) - amount);
    const msg = pushMessage("dm", c.id, me.id, "", null, { type: "redpacket", meta: { amount: amount, note: note, peerId: target.id, peerName: target.nickname, status: "pending", claimerId: null, claimTs: null } });
    db.redpackets.push({ msgId: msg.id, convId: c.id, senderId: me.id, peerId: target.id, amount: amount, note: note, status: "pending", createdAt: ts });
    db.transactions.push({ id: uid("tx"), type: "transfer_out", userId: me.id, counterpartyId: target.id, counterpartyName: target.nickname, amount: -amount, balanceAfter: me.points, note: "红包（待领取）:" + note, createdAt: ts });
    auditLog(me.id, "", "dm_redpacket_create", "私聊发给 " + target.nickname + " 红包 " + amount + " 积分");
    save();
    return sendJson(res, 200, { message: publicMessage(msg), balance: me.points });
  }
  const rpClaimMatch = pathname.match(/^\/api\/dm\/redpacket\/([^/]+)\/claim$/);
  if (rpClaimMatch && req.method === "POST") {
    const msgId = rpClaimMatch[1];
    const idx = (db.redpackets || []).findIndex(function (r) { return r.msgId === msgId; });
    if (idx < 0) return fail(res, "红包不存在", 404);
    const rp = db.redpackets[idx];
    const c = findDmConv(rp.convId);
    if (!c || c.users.indexOf(me.id) < 0) return fail(res, "无权领取", 403);
    if (me.id === rp.senderId) return fail(res, "不能领取自己的红包", 400);
    if (me.id !== rp.peerId) return fail(res, "该红包不属于你", 403);
    if (rp.status !== "pending") return fail(res, "红包已被领取或已退回", 400);
    const target = userById(rp.peerId);
    const sender = userById(rp.senderId);
    rp.status = "claimed";
    rp.claimerId = me.id;
    rp.claimTs = Date.now();
    if (target) target.points = round2((target.points || 0) + rp.amount);
    const loc = locateMessage(msgId);
    if (loc) { loc.list[loc.idx].meta.status = "claimed"; loc.list[loc.idx].meta.claimerId = me.id; loc.list[loc.idx].meta.claimTs = rp.claimTs; }
    db.transactions.push({ id: uid("tx"), type: "transfer_in", userId: me.id, counterpartyId: rp.senderId, counterpartyName: sender ? sender.nickname : "用户", amount: rp.amount, balanceAfter: target ? target.points : 0, note: "领取红包:" + (rp.note || ""), createdAt: Date.now() });
    auditLog(me.id, "", "dm_redpacket_claim", "领取 " + (sender ? sender.nickname : "用户") + " 红包 " + rp.amount + " 积分");
    save();
    return sendJson(res, 200, { message: loc ? publicMessage(loc.list[loc.idx]) : null, balance: target ? target.points : 0 });
  }
  return fail(res, "接口不存在", 404);
}
/* ---------- 社区管理后台 ---------- */
function groupTypeLabel(type) {
  return type === "post" ? "发帖组" : "讨论组";
}
function adminGroups(g) {
  const out = [];
  g.categories.forEach(function (cat) {
    cat.channels.forEach(function (ch) {
      if (ch.type !== "text" && ch.type !== "post") return;
      out.push({
        id: ch.id,
        name: ch.name,
        type: ch.type === "post" ? "post" : "discussion",
        categoryId: cat.id,
        categoryName: cat.name,
        topic: ch.topic || "",
        announcement: ch.announcement || "",
        isMuted: !!ch.isMuted,
        postPermission: ch.postPermission || "all",
        sensitiveWords: ch.sensitiveWords || [],
        memberLimit: ch.memberLimit || 0,
        allowInvite: ch.allowInvite !== false,
        messageCount: (db.messages[ch.id] || []).length,
        postCount: (db.posts[ch.id] || []).length
      });
    });
  });
  return out;
}
function adminMemberDto(g, userId) {
  const u = userById(userId);
  if (!u) return null;
  const role = g.ownerId === userId ? "owner" : (g.adminIds || []).indexOf(userId) >= 0 ? "admin" : "member";
  return {
    userId: userId,
    name: u.nickname,
    username: u.username,
    shenjuNo: u.username,
    avatar: u.avatar || "",
    color: u.color,
    gender: u.gender || "male",
    region: u.region || "",
    hometown: u.hometown || "",
    devEnabled: u.devEnabled === true,
    role: role,
    joinedAt: u.createdAt || 0,
    online: isOnline(userId)
  };
}
function requireAdmin(g, me, res) {
  const role = guildAdminRole(g, me.id);
  if (!role) {
    fail(res, "无权限操作", 403);
    return null;
  }
  return role;
}
async function handleCommunityAdmin(req, res, pathname, me) {
  const method = req.method;
  if (pathname === "/api/community-admin/mine" && method === "GET") {
    const list = db.guilds
      .filter(function (g) { return guildAdminRole(g, me.id); })
      .map(function (g) {
        return {
          id: g.id,
          name: g.name,
          icon: g.icon,
          color: g.color,
          role: guildAdminRole(g, me.id),
          memberCount: (g.memberIds || []).length
        };
      });
    return sendJson(res, 200, { communities: list });
  }
  const dashMatch = pathname.match(/^\/api\/community-admin\/([^/]+)\/dashboard$/);
  if (dashMatch && method === "GET") {
    const g = guildById(dashMatch[1]);
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    const groups = adminGroups(g);
    const now = Date.now();
    const dayMs = 86400000;
    const todayKey = new Date(now).toDateString();
    let totalMessages = 0;
    let totalPosts = 0;
    let todayNew = 0;
    const trendMembers = [];
    const trendPosts = [];
    for (let i = 6; i >= 0; i--) {
      const start = new Date(now - i * dayMs);
      start.setHours(0, 0, 0, 0);
      const end = start.getTime() + dayMs;
      const label = (start.getMonth() + 1) + "/" + start.getDate();
      let msgCount = 0;
      let postCount = 0;
      groups.forEach(function (grp) {
        if (grp.type === "discussion") {
          (db.messages[grp.id] || []).forEach(function (m) {
            if (m.ts >= start.getTime() && m.ts < end) msgCount += 1;
          });
        } else {
          (db.posts[grp.id] || []).forEach(function (p) {
            if (p.createdAt >= start.getTime() && p.createdAt < end) postCount += 1;
          });
        }
      });
      trendMembers.push({ label: label, value: msgCount });
      trendPosts.push({ label: label, value: postCount });
    }
    groups.forEach(function (grp) {
      totalMessages += grp.type === "discussion" ? grp.messageCount : 0;
      totalPosts += grp.type === "post" ? grp.postCount : 0;
    });
    (g.memberIds || []).forEach(function (id) {
      const u = userById(id);
      if (u && new Date(u.createdAt || 0).toDateString() === todayKey) todayNew += 1;
    });
    const recentLogs = (db.auditLogs || [])
      .filter(function (l) { return l.guildId === g.id; })
      .slice(-8)
      .reverse()
      .map(function (l) {
        const op = userById(l.operatorId);
        return {
          id: l.id,
          actionType: l.actionType,
          detail: l.detail,
          createdAt: l.createdAt,
          operator: op ? op.nickname : "未知用户"
        };
      });
    return sendJson(res, 200, {
      community: {
        id: g.id,
        name: g.name,
        icon: g.icon,
        color: g.color,
        sub: g.sub || "",
        announcement: g.announcement || "",
        inviteCode: g.inviteCode || "",
        ownerId: g.ownerId,
        memberCount: (g.memberIds || []).length
      },
      role: guildAdminRole(g, me.id),
      stats: {
        memberCount: (g.memberIds || []).length,
        todayNew: todayNew,
        totalMessages: totalMessages,
        totalPosts: totalPosts,
        discussionCount: groups.filter(function (x) { return x.type === "discussion"; }).length,
        postCount: groups.filter(function (x) { return x.type === "post"; }).length
      },
      trendMembers: trendMembers,
      trendPosts: trendPosts,
      recentLogs: recentLogs
    });
  }
  const settingsMatch = pathname.match(/^\/api\/community-admin\/([^/]+)$/);
  if (settingsMatch && method === "PUT") {
    const g = guildById(settingsMatch[1]);
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    const body = await readBody(req);
    const name = body.name === undefined ? g.name : String(body.name).trim();
    const sub = body.sub === undefined ? (g.sub || "") : String(body.sub).trim();
    const announcement = body.announcement === undefined ? (g.announcement || "") : String(body.announcement).trim();
    const icon = body.icon === undefined ? g.icon : String(body.icon).trim();
    if (name.length < 2 || name.length > 20) return fail(res, "社区名称需为 2-20 个字符");
    if (sub.length > 40) return fail(res, "简介最多 40 个字符");
    if (announcement.length > 200) return fail(res, "公告最多 200 个字符");
    if (icon.length > 2) return fail(res, "图标最多 2 个字符");
    if (body.inviteCode !== undefined && guildAdminRole(g, me.id) !== "owner") {
      return fail(res, "只有社区主可以生成邀请码", 403);
    }
    const before = { name: g.name, sub: g.sub || "", announcement: g.announcement || "", icon: g.icon };
    g.name = name;
    g.sub = sub;
    g.announcement = announcement;
    g.icon = icon;
    if (body.inviteCode !== undefined) {
      g.inviteCode = uid("inv").slice(0, 8).toUpperCase();
    }
    save();
    auditLog(me.id, g.id, "update_community", "修改社区信息：" + before.name + " → " + g.name);
    return sendJson(res, 200, {
      community: {
        id: g.id,
        name: g.name,
        icon: g.icon,
        color: g.color,
        sub: g.sub,
        announcement: g.announcement,
        inviteCode: g.inviteCode || ""
      }
    });
  }
  const disbandMatch = pathname.match(/^\/api\/community-admin\/([^/]+)\/disband$/);
  if (disbandMatch && method === "POST") {
    const g = guildById(disbandMatch[1]);
    if (!g) return fail(res, "社区不存在", 404);
    if (guildAdminRole(g, me.id) !== "owner") return fail(res, "只有社区主可以解散社区", 403);
    const body = await readBody(req);
    const confirmName = String(body.confirmName || "").trim();
    if (confirmName !== g.name) return fail(res, "请输入正确的社区名称以确认解散");
    db.guilds = db.guilds.filter(function (x) { return x.id !== g.id; });
    save();
    auditLog(me.id, g.id, "disband_community", "解散社区：" + g.name);
    return sendJson(res, 200, { ok: true });
  }
  const membersMatch = pathname.match(/^\/api\/community-admin\/([^/]+)\/members$/);
  if (membersMatch && method === "GET") {
    const g = guildById(membersMatch[1]);
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    const q = new URL(req.url, "http://localhost").searchParams;
    const kw = String(q.get("q") || "").trim().toLowerCase();
    const roleFilter = String(q.get("role") || "");
    const page = Math.max(1, Number(q.get("page") || 1));
    const size = Math.min(50, Math.max(5, Number(q.get("size") || 10)));
    let list = (g.memberIds || []).map(function (id) { return adminMemberDto(g, id); }).filter(Boolean);
    if (kw) {
      list = list.filter(function (m) {
        return m.name.toLowerCase().indexOf(kw) >= 0 || m.username.toLowerCase().indexOf(kw) >= 0;
      });
    }
    if (roleFilter) list = list.filter(function (m) { return m.role === roleFilter; });
    list.sort(function (a, b) {
      const order = { owner: 0, admin: 1, member: 2 };
      if (order[a.role] !== order[b.role]) return order[a.role] - order[b.role];
      return b.joinedAt - a.joinedAt;
    });
    const total = list.length;
    const start = (page - 1) * size;
    return sendJson(res, 200, {
      members: list.slice(start, start + size),
      total: total,
      page: page,
      size: size,
      role: guildAdminRole(g, me.id)
    });
  }
  const roleMatch = pathname.match(/^\/api\/community-admin\/members\/([^/]+)\/role$/);
  if (roleMatch && method === "PUT") {
    const body = await readBody(req);
    const guildId = String(body.communityId || "");
    const g = guildById(guildId);
    if (!g) return fail(res, "社区不存在", 404);
    const myRole = guildAdminRole(g, me.id);
    if (!myRole) return fail(res, "无权限操作", 403);
    if (myRole !== "owner") return fail(res, "只有社区主可以任命管理员", 403);
    const targetId = roleMatch[1];
    const role = String(body.role || "");
    if (!["admin", "member"].includes(role)) return fail(res, "角色取值不合法");
    if (!isMember(g, targetId)) return fail(res, "该用户不在社区内", 404);
    if (targetId === g.ownerId) return fail(res, "不能修改社区主的角色", 403);
    g.adminIds = g.adminIds || [];
    const isAdmin = g.adminIds.indexOf(targetId) >= 0;
    if (role === "admin" && !isAdmin) g.adminIds.push(targetId);
    if (role === "member" && isAdmin) g.adminIds = g.adminIds.filter(function (id) { return id !== targetId; });
    save();
    const tu = userById(targetId);
    auditLog(me.id, g.id, role === "admin" ? "appoint_admin" : "revoke_admin", (role === "admin" ? "任命管理员：" : "取消管理员：") + (tu ? tu.nickname : targetId));
    return sendJson(res, 200, { member: adminMemberDto(g, targetId) });
  }
  const memberDelMatch = pathname.match(/^\/api\/community-admin\/members\/([^/]+)$/);
  if (memberDelMatch && method === "DELETE") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const g = guildById(q.get("communityId"));
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    const targetId = memberDelMatch[1];
    if (targetId === g.ownerId) return fail(res, "不能踢出社区主", 403);
    if (!isMember(g, targetId)) return fail(res, "该用户不在社区内", 404);
    const tu = userById(targetId);
    g.memberIds = g.memberIds.filter(function (id) { return id !== targetId; });
    g.adminIds = (g.adminIds || []).filter(function (id) { return id !== targetId; });
    save();
    auditLog(me.id, g.id, "kick_member", "踢出成员：" + (tu ? tu.nickname : targetId));
    return sendJson(res, 200, { ok: true });
  }
  const groupsMatch = pathname.match(/^\/api\/community-admin\/([^/]+)\/groups$/);
  if (groupsMatch && method === "GET") {
    const g = guildById(groupsMatch[1]);
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    return sendJson(res, 200, { groups: adminGroups(g), role: guildAdminRole(g, me.id) });
  }
  if (groupsMatch && method === "POST") {
    const g = guildById(groupsMatch[1]);
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    const body = await readBody(req);
    const name = String(body.name || "").trim();
    const type = body.type === "post" ? "post" : "text";
    if (name.length < 1 || name.length > 16) return fail(res, "分组名称需为 1-16 个字符");
    const chId = uid("ch");
    const ch = { id: chId, type: type, name: name, topic: String(body.topic || "").slice(0, 60) };
    if (type === "post") {
      ch.postPermission = "all";
      ch.sensitiveWords = [];
    }
    if (!g.categories.length) g.categories.push({ id: uid("cat"), name: "交流", channels: [] });
    g.categories[g.categories.length - 1].channels.push(ch);
    if (type === "text") db.messages[chId] = [];
    else db.posts[chId] = [];
    save();
    auditLog(me.id, g.id, "create_group", "新建" + groupTypeLabel(type) + "：" + name);
    return sendJson(res, 200, { group: adminGroups(g).find(function (x) { return x.id === chId; }) });
  }
  const groupMatch = pathname.match(/^\/api\/community-admin\/groups\/([^/]+)$/);
  if (groupMatch && method === "PUT") {
    const found = channelById(groupMatch[1]);
    if (!found) return fail(res, "分组不存在", 404);
    if (!requireAdmin(found.guild, me, res)) return;
    const body = await readBody(req);
    const ch = found.channel;
    if (body.name !== undefined) {
      const name = String(body.name).trim();
      if (name.length < 1 || name.length > 16) return fail(res, "分组名称需为 1-16 个字符");
      ch.name = name;
    }
    if (body.topic !== undefined) ch.topic = String(body.topic).slice(0, 60);
    if (body.announcement !== undefined) {
      const ann = String(body.announcement).trim();
      if (ann.length > 300) return fail(res, "群公告最多 300 个字符");
      ch.announcement = ann;
    }
    if (body.memberLimit !== undefined) {
      const limit = Number(body.memberLimit);
      if (!isFinite(limit) || limit < 0 || limit > 5000) return fail(res, "人数上限需为 0-5000");
      ch.memberLimit = Math.floor(limit);
    }
    if (body.allowInvite !== undefined) ch.allowInvite = !!body.allowInvite;
    if (body.postPermission !== undefined) {
      if (ch.type !== "post") return fail(res, "仅发帖组可配置发帖权限", 400);
      if (!["all", "admin", "review"].includes(body.postPermission)) return fail(res, "发帖权限取值不合法");
      ch.postPermission = body.postPermission;
    }
    if (body.sensitiveWords !== undefined) {
      if (ch.type !== "post") return fail(res, "仅发帖组可配置敏感词", 400);
      const raw = Array.isArray(body.sensitiveWords) ? body.sensitiveWords : String(body.sensitiveWords).split(/\s+/);
      const words = raw.map(function (w) { return String(w).trim(); }).filter(function (w) { return w.length > 0; });
      if (words.length > 200) return fail(res, "敏感词最多 200 个");
      if (words.some(function (w) { return w.length > 20; })) return fail(res, "单个敏感词最多 20 个字符");
      ch.sensitiveWords = words;
    }
    save();
    auditLog(me.id, found.guild.id, "update_group", "修改" + groupTypeLabel(ch.type) + "：" + ch.name);
    return sendJson(res, 200, { group: adminGroups(found.guild).find(function (x) { return x.id === ch.id; }) });
  }
  if (groupMatch && method === "DELETE") {
    const found = channelById(groupMatch[1]);
    if (!found) return fail(res, "分组不存在", 404);
    if (!requireAdmin(found.guild, me, res)) return;
    const chName = found.channel.name;
    const chType = found.channel.type;
    found.guild.categories.forEach(function (cat) {
      cat.channels = cat.channels.filter(function (x) { return x.id !== found.channel.id; });
    });
    delete db.messages[found.channel.id];
    delete db.posts[found.channel.id];
    save();
    auditLog(me.id, found.guild.id, "delete_group", "删除" + groupTypeLabel(chType) + "：" + chName);
    return sendJson(res, 200, { ok: true });
  }
  const msgsMatch = pathname.match(/^\/api\/community-admin\/groups\/([^/]+)\/messages$/);
  if (msgsMatch && method === "GET") {
    const found = channelById(msgsMatch[1]);
    if (!found) return fail(res, "分组不存在", 404);
    if (!requireAdmin(found.guild, me, res)) return;
    if (found.channel.type !== "text") return fail(res, "该分组不是讨论组", 400);
    const q = new URL(req.url, "http://localhost").searchParams;
    const kw = String(q.get("q") || "").trim().toLowerCase();
    const date = String(q.get("date") || "");
    const page = Math.max(1, Number(q.get("page") || 1));
    const size = Math.min(100, Math.max(10, Number(q.get("size") || 20)));
    let list = (db.messages[found.channel.id] || []).slice();
    if (kw) {
      list = list.filter(function (m) {
        const u = userById(m.authorId);
        return String(m.text).toLowerCase().indexOf(kw) >= 0 || (u && u.nickname.toLowerCase().indexOf(kw) >= 0);
      });
    }
    if (date) {
      const d = new Date(date + "T00:00:00");
      const start = d.getTime();
      const end = start + 86400000;
      if (isFinite(start)) list = list.filter(function (m) { return m.ts >= start && m.ts < end; });
    }
    list.reverse();
    const total = list.length;
    const start = (page - 1) * size;
    const bans = db.groupBans[groupKey(found.guild.id, found.channel.id)] || [];
    return sendJson(res, 200, {
      group: { id: found.channel.id, name: found.channel.name, type: found.channel.type, announcement: found.channel.announcement || "", isMuted: !!found.channel.isMuted },
      messages: list.slice(start, start + size).map(function (m) {
        const u = userById(m.authorId);
        return {
          id: m.id,
          text: m.text,
          ts: m.ts,
          author: { id: m.authorId, name: u ? u.nickname : "未知用户", color: u ? u.color : "#7f8fa6", avatar: u ? u.avatar || "" : "" },
          banned: bans.indexOf(m.authorId) >= 0
        };
      }),
      total: total,
      page: page,
      size: size
    });
  }
  const muteMatch = pathname.match(/^\/api\/community-admin\/groups\/([^/]+)\/mute$/);
  if (muteMatch && method === "PUT") {
    const found = channelById(muteMatch[1]);
    if (!found) return fail(res, "分组不存在", 404);
    if (!requireAdmin(found.guild, me, res)) return;
    if (found.channel.type !== "text") return fail(res, "该分组不是讨论组", 400);
    const body = await readBody(req);
    if (body.all !== undefined) found.channel.isMuted = !!body.all;
    save();
    auditLog(me.id, found.guild.id, found.channel.isMuted ? "mute_all" : "unmute_all", (found.channel.isMuted ? "开启" : "关闭") + "全员禁言：" + found.channel.name);
    return sendJson(res, 200, { group: { id: found.channel.id, isMuted: !!found.channel.isMuted } });
  }
  const msgOpMatch = pathname.match(/^\/api\/community-admin\/messages\/([^/]+)$/);
  if (msgOpMatch) {
    const body = await readBody(req);
    const guildId = String(body.communityId || "");
    const g = guildById(guildId);
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    const loc = locateMessage(msgOpMatch[1]);
    if (!loc || loc.scope !== "channel") return fail(res, "消息不存在", 404);
    const found = channelById(loc.key);
    if (!found || found.guild.id !== g.id) return fail(res, "消息不属于该社区", 403);
    if (method === "DELETE") {
      const target = loc.list[loc.idx];
      const au = userById(target.authorId);
      loc.list.splice(loc.idx, 1);
      save();
      auditLog(me.id, g.id, "delete_message", "删除消息（作者 " + (au ? au.nickname : "未知") + "）：" + String(target.text).slice(0, 40));
      return sendJson(res, 200, { ok: true });
    }
    return fail(res, "不支持的请求方法", 405);
  }
  const banMatch = pathname.match(/^\/api\/community-admin\/groups\/([^/]+)\/ban$/);
  if (banMatch && method === "PUT") {
    const found = channelById(banMatch[1]);
    if (!found) return fail(res, "分组不存在", 404);
    if (!requireAdmin(found.guild, me, res)) return;
    if (found.channel.type !== "text") return fail(res, "该分组不是讨论组", 400);
    const body = await readBody(req);
    const userId = String(body.userId || "");
    if (!isMember(found.guild, userId)) return fail(res, "该用户不在社区内", 404);
    if (userId === found.guild.ownerId) return fail(res, "不能禁言社区主", 403);
    const banned = body.banned !== false;
    const key = groupKey(found.guild.id, found.channel.id);
    db.groupBans[key] = db.groupBans[key] || [];
    if (banned) {
      if (db.groupBans[key].indexOf(userId) < 0) db.groupBans[key].push(userId);
    } else {
      db.groupBans[key] = db.groupBans[key].filter(function (id) { return id !== userId; });
    }
    save();
    const tu = userById(userId);
    auditLog(me.id, found.guild.id, banned ? "ban_member_group" : "unban_member_group", (banned ? "禁言：" : "解除禁言：") + (tu ? tu.nickname : userId) + "（" + found.channel.name + "）");
    return sendJson(res, 200, { userId: userId, banned: banned });
  }
  const kickGroupMatch = pathname.match(/^\/api\/community-admin\/groups\/([^/]+)\/kick$/);
  if (kickGroupMatch && method === "PUT") {
    const found = channelById(kickGroupMatch[1]);
    if (!found) return fail(res, "分组不存在", 404);
    if (!requireAdmin(found.guild, me, res)) return;
    if (found.channel.type !== "text") return fail(res, "该分组不是讨论组", 400);
    const body = await readBody(req);
    const userId = String(body.userId || "");
    if (!isMember(found.guild, userId)) return fail(res, "该用户不在社区内", 404);
    if (userId === found.guild.ownerId) return fail(res, "不能踢出社区主", 403);
    const key = groupKey(found.guild.id, found.channel.id);
    db.groupBans[key] = (db.groupBans[key] || []).filter(function (id) { return id !== userId; });
    const tu = userById(userId);
    save();
    auditLog(me.id, found.guild.id, "kick_group_member", "从讨论组踢出：" + (tu ? tu.nickname : userId) + "（" + found.channel.name + "）");
    return sendJson(res, 200, { ok: true });
  }
  const postsMatch = pathname.match(/^\/api\/community-admin\/groups\/([^/]+)\/posts$/);
  if (postsMatch && method === "GET") {
    const found = channelById(postsMatch[1]);
    if (!found) return fail(res, "分组不存在", 404);
    if (!requireAdmin(found.guild, me, res)) return;
    if (found.channel.type !== "post") return fail(res, "该分组不是发帖组", 400);
    const q = new URL(req.url, "http://localhost").searchParams;
    const kw = String(q.get("q") || "").trim().toLowerCase();
    const status = String(q.get("status") || "");
    const page = Math.max(1, Number(q.get("page") || 1));
    const size = Math.min(50, Math.max(5, Number(q.get("size") || 10)));
    let list = (db.posts[found.channel.id] || []).slice();
    if (kw) {
      list = list.filter(function (p) { return p.title.toLowerCase().indexOf(kw) >= 0 || p.content.toLowerCase().indexOf(kw) >= 0; });
    }
    if (status) list = list.filter(function (p) { return p.status === status; });
    list.sort(function (a, b) {
      if (!!b.isPinned !== !!a.isPinned) return (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0);
      return b.createdAt - a.createdAt;
    });
    const total = list.length;
    const start = (page - 1) * size;
    return sendJson(res, 200, {
      group: {
        id: found.channel.id,
        name: found.channel.name,
        postPermission: found.channel.postPermission || "all",
        sensitiveWords: found.channel.sensitiveWords || []
      },
      posts: list.slice(start, start + size).map(function (p) { return publicPost(p, me.id); }),
      total: total,
      page: page,
      size: size
    });
  }
  const postStatusMatch = pathname.match(/^\/api\/community-admin\/posts\/([^/]+)\/status$/);
  if (postStatusMatch && method === "PUT") {
    const body = await readBody(req);
    const g = guildById(String(body.communityId || ""));
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    const loc = locatePost(postStatusMatch[1]);
    if (!loc) return fail(res, "帖子不存在", 404);
    const found = channelById(loc.channelId);
    if (!found || found.guild.id !== g.id) return fail(res, "帖子不属于该社区", 403);
    const status = String(body.status || "");
    if (!["published", "reviewing", "deleted"].includes(status)) return fail(res, "状态取值不合法");
    loc.post.status = status;
    save();
    auditLog(me.id, g.id, "post_status", "帖子状态改为 " + status + "：" + loc.post.title);
    return sendJson(res, 200, { post: publicPost(loc.post, me.id) });
  }
  const postPinMatch = pathname.match(/^\/api\/community-admin\/posts\/([^/]+)\/pin$/);
  if (postPinMatch && method === "PUT") {
    const body = await readBody(req);
    const g = guildById(String(body.communityId || ""));
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    const loc = locatePost(postPinMatch[1]);
    if (!loc) return fail(res, "帖子不存在", 404);
    const found = channelById(loc.channelId);
    if (!found || found.guild.id !== g.id) return fail(res, "帖子不属于该社区", 403);
    loc.post.isPinned = body.isPinned === undefined ? !loc.post.isPinned : !!body.isPinned;
    save();
    auditLog(me.id, g.id, "post_pin", (loc.post.isPinned ? "置顶：" : "取消置顶：") + loc.post.title);
    return sendJson(res, 200, { post: publicPost(loc.post, me.id) });
  }
  const postEssenceMatch = pathname.match(/^\/api\/community-admin\/posts\/([^/]+)\/essence$/);
  if (postEssenceMatch && method === "PUT") {
    const body = await readBody(req);
    const g = guildById(String(body.communityId || ""));
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    const loc = locatePost(postEssenceMatch[1]);
    if (!loc) return fail(res, "帖子不存在", 404);
    const found = channelById(loc.channelId);
    if (!found || found.guild.id !== g.id) return fail(res, "帖子不属于该社区", 403);
    loc.post.isEssence = body.isEssence === undefined ? !loc.post.isEssence : !!body.isEssence;
    save();
    auditLog(me.id, g.id, "post_essence", (loc.post.isEssence ? "加精：" : "取消加精：") + loc.post.title);
    return sendJson(res, 200, { post: publicPost(loc.post, me.id) });
  }
  const commentMatch = pathname.match(/^\/api\/community-admin\/posts\/([^/]+)\/comments$/);
  if (commentMatch && method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const g = guildById(q.get("communityId"));
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    const loc = locatePost(commentMatch[1]);
    if (!loc) return fail(res, "帖子不存在", 404);
    const found = channelById(loc.channelId);
    if (!found || found.guild.id !== g.id) return fail(res, "帖子不属于该社区", 403);
    return sendJson(res, 200, {
      post: { id: loc.post.id, title: loc.post.title },
      comments: (loc.post.comments || []).map(function (c) {
        const cu = userById(c.authorId);
        return {
          id: c.id,
          content: c.content,
          folded: !!c.folded,
          createdAt: c.createdAt,
          author: { id: c.authorId, name: cu ? cu.nickname : "未知用户", color: cu ? cu.color : "#7f8fa6", avatar: cu ? cu.avatar || "" : "" }
        };
      })
    });
  }
  const commentDelMatch = pathname.match(/^\/api\/community-admin\/comments\/([^/]+)$/);
  if (commentDelMatch) {
    const body = await readBody(req);
    const g = guildById(String(body.communityId || ""));
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    const postId = String(body.postId || "");
    const loc = locatePost(postId);
    if (!loc) return fail(res, "帖子不存在", 404);
    const found = channelById(loc.channelId);
    if (!found || found.guild.id !== g.id) return fail(res, "帖子不属于该社区", 403);
    loc.post.comments = loc.post.comments || [];
    const idx = loc.post.comments.findIndex(function (c) { return c.id === commentDelMatch[1]; });
    if (idx < 0) return fail(res, "评论不存在", 404);
    const c = loc.post.comments[idx];
    if (method === "DELETE") {
      loc.post.comments.splice(idx, 1);
      save();
      auditLog(me.id, g.id, "delete_comment", "删除评论：" + String(c.content).slice(0, 40));
      return sendJson(res, 200, { ok: true });
    }
    if (method === "PUT") {
      c.folded = body.folded === undefined ? !c.folded : !!body.folded;
      save();
      auditLog(me.id, g.id, c.folded ? "fold_comment" : "unfold_comment", (c.folded ? "折叠" : "展开") + "评论：" + String(c.content).slice(0, 30));
      return sendJson(res, 200, { comment: { id: c.id, folded: c.folded } });
    }
    return fail(res, "不支持的请求方法", 405);
  }
  const logsMatch = pathname.match(/^\/api\/community-admin\/([^/]+)\/logs$/);
  if (logsMatch && method === "GET") {
    const g = guildById(logsMatch[1]);
    if (!g) return fail(res, "社区不存在", 404);
    if (!requireAdmin(g, me, res)) return;
    const q = new URL(req.url, "http://localhost").searchParams;
    const kw = String(q.get("q") || "").trim().toLowerCase();
    const page = Math.max(1, Number(q.get("page") || 1));
    const size = Math.min(50, Math.max(10, Number(q.get("size") || 15)));
    let list = (db.auditLogs || []).filter(function (l) { return l.guildId === g.id; }).slice().reverse();
    if (kw) list = list.filter(function (l) { return String(l.detail).toLowerCase().indexOf(kw) >= 0; });
    const total = list.length;
    const start = (page - 1) * size;
    return sendJson(res, 200, {
      logs: list.slice(start, start + size).map(function (l) {
        const op = userById(l.operatorId);
        return {
          id: l.id,
          actionType: l.actionType,
          detail: l.detail,
          createdAt: l.createdAt,
          operator: { id: l.operatorId, name: op ? op.nickname : "未知用户", color: op ? op.color : "#7f8fa6", avatar: op ? op.avatar || "" : "" }
        };
      }),
      total: total,
      page: page,
      size: size
    });
  }
  return fail(res, "接口不存在", 404);
}
/* ---------- 系统管理后台（全局最高管理员） ---------- */
function requireRoot(me, res) {
  if (!me) { fail(res, "未登录", 401); return null; }
  if (me.isRoot !== true) { fail(res, "仅系统最高管理员可操作", 403); return null; }
  return me;
}
function sysUserDto(u) {
  if (!u) return null;
  return {
    id: u.id,
    nickname: u.nickname,
    username: u.username,
    avatar: u.avatar || "",
    color: u.color,
    gender: u.gender || "male",
    region: u.region || "",
    hometown: u.hometown || "",
    isRoot: u.isRoot === true,
    isBanned: u.isBanned === true,
    online: isOnline(u.id),
    points: u.points || 0,
    createdAt: u.createdAt || 0,
    guildCount: db.guilds.filter(function (g) { return isMember(g, u.id); }).length,
    adminCount: db.guilds.filter(function (g) { return guildAdminRole(g, u.id); }).length,
    devEnabled: u.devEnabled === true
  };
}
function sysGuildDto(g) {
  const owner = userById(g.ownerId);
  return {
    id: g.id,
    name: g.name,
    icon: g.icon || "",
    color: g.color || "",
    sub: g.sub || "",
    ownerId: g.ownerId,
    ownerName: owner ? owner.nickname : "未知",
    memberCount: (g.memberIds || []).length,
    groupCount: (g.categories || []).reduce(function (n, c) { return n + c.channels.length; }, 0),
    messageCount: Object.keys(db.messages || {}).reduce(function (n, k) {
      const ch = channelById(k);
      return ch && ch.guild.id === g.id ? n + (db.messages[k] || []).length : n;
    }, 0),
    postCount: Object.keys(db.posts || {}).reduce(function (n, k) {
      const ch = channelById(k);
      return ch && ch.guild.id === g.id ? n + (db.posts[k] || []).length : n;
    }, 0),
    createdAt: g.createdAt || 0
  };
}
function sysLogDto(l) {
  const op = userById(l.operatorId);
  return {
    id: l.id,
    actionType: l.actionType,
    detail: l.detail,
    createdAt: l.createdAt,
    operator: { id: l.operatorId, name: op ? op.nickname : "未知用户", color: op ? op.color : "#7f8fa6", avatar: op ? (op.avatar || "") : "" }
  };
}
async function handleSysAdmin(req, res, pathname, me) {
  const method = req.method;
  if (!requireRoot(me, res)) return true;
  if (pathname === "/api/sys-admin/overview" && method === "GET") {
    const now = Date.now();
    const dayAgo = now - 24 * 3600 * 1000;
    const totalMessages = Object.keys(db.messages || {}).reduce(function (n, k) { return n + (db.messages[k] || []).length; }, 0);
    const totalPosts = Object.keys(db.posts || {}).reduce(function (n, k) { return n + (db.posts[k] || []).length; }, 0);
    const trend = [];
    const msgTrend = [];
    const postTrend = [];
    for (let i = 6; i >= 0; i--) {
      const start = now - (i + 1) * 24 * 3600 * 1000;
      const end = now - i * 24 * 3600 * 1000;
      trend.push({
        label: "D-" + i,
        users: db.users.filter(function (u) { return u.createdAt >= start && u.createdAt < end; }).length,
        guilds: db.guilds.filter(function (g) { return g.createdAt >= start && g.createdAt < end; }).length
      });
      let mc = 0;
      Object.keys(db.messages || {}).forEach(function (k) { (db.messages[k] || []).forEach(function (m) { if (m.ts >= start && m.ts < end) mc++; }); });
      msgTrend.push({ label: "D-" + i, value: mc });
      let pc = 0;
      Object.keys(db.posts || {}).forEach(function (k) { (db.posts[k] || []).forEach(function (p) { if (p.createdAt >= start && p.createdAt < end) pc++; }); });
      postTrend.push({ label: "D-" + i, value: pc });
    }
    const activeToday = {};
    Object.keys(db.messages || {}).forEach(function (k) { (db.messages[k] || []).forEach(function (m) { if (m.ts >= dayAgo) activeToday[m.authorId] = true; }); });
    const recentUsers = db.users.slice().sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); }).slice(0, 8).map(sysUserDto);
    const activeGuilds = db.guilds.map(function (g) {
      let cnt = 0;
      Object.keys(db.messages || {}).forEach(function (k) {
        const f = channelById(k);
        if (f && f.guild.id === g.id) cnt += (db.messages[k] || []).filter(function (m) { return m.ts >= dayAgo; }).length;
      });
      return { id: g.id, name: g.name, icon: g.icon || "", color: g.color || "", recentMessages: cnt, memberCount: (g.memberIds || []).length };
    }).sort(function (a, b) { return b.recentMessages - a.recentMessages; }).slice(0, 6);
    let dbSize = 0;
    try { dbSize = fs.statSync(DB_FILE).size; } catch (e) {}
    return sendJson(res, 200, {
      users: db.users.length,
      guilds: db.guilds.length,
      messages: totalMessages,
      posts: totalPosts,
      online: db.users.filter(function (u) { return isOnline(u.id); }).length,
      newUsersToday: db.users.filter(function (u) { return u.createdAt >= dayAgo; }).length,
      newGuildsToday: db.guilds.filter(function (g) { return g.createdAt >= dayAgo; }).length,
      newMessagesToday: msgTrend[6] ? msgTrend[6].value : 0,
      newPostsToday: postTrend[6] ? postTrend[6].value : 0,
      activeToday: Object.keys(activeToday).length,
      rootCount: db.users.filter(function (u) { return u.isRoot === true; }).length,
      bannedCount: db.users.filter(function (u) { return u.isBanned === true; }).length,
      trend: trend,
      messagesTrend: msgTrend,
      postsTrend: postTrend,
      recentUsers: recentUsers,
      activeGuilds: activeGuilds,
      server: {
        version: APP_VERSION2,
        startedAt: SERVER_START,
        uptime: now - SERVER_START,
        dbSize: dbSize,
        dbPath: DB_FILE,
        nodeVersion: process.version
      }
    });
  }
  if (pathname === "/api/sys-admin/users" && method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const kw = (q.get("q") || "").trim().toLowerCase();
    const filter = String(q.get("filter") || "");
    const page = Math.max(1, Number(q.get("page")) || 1);
    const size = Math.min(100, Math.max(1, Number(q.get("size")) || 20));
    let list = db.users.slice();
    if (kw) {
      list = list.filter(function (u) {
        return (u.nickname || "").toLowerCase().indexOf(kw) >= 0 || String(u.username || "").indexOf(kw) >= 0;
      });
    }
    if (filter === "online") list = list.filter(function (u) { return isOnline(u.id); });
    else if (filter === "banned") list = list.filter(function (u) { return u.isBanned === true; });
    else if (filter === "root") list = list.filter(function (u) { return u.isRoot === true; });
    list.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    const total = list.length;
    const start = (page - 1) * size;
    return sendJson(res, 200, { users: list.slice(start, start + size).map(sysUserDto), total: total, page: page, size: size });
  }
  if (pathname === "/api/sys-admin/users/role" && method === "POST") {
    const body = await readBody(req);
    const targetId = String(body.userId || "");
    const grant = body.isRoot === true;
    const target = userById(targetId);
    if (!target) return fail(res, "用户不存在", 404);
    if (target.id === me.id && !grant) return fail(res, "不能取消自己的系统最高管理员身份", 400);
    if (!grant && target.isRoot === true) {
      const rootCount = db.users.filter(function (u) { return u.isRoot === true; }).length;
      if (rootCount <= 1) return fail(res, "至少保留一位系统最高管理员", 400);
    }
    target.isRoot = grant;
    auditLog(me.id, "", grant ? "sys_grant_root" : "sys_revoke_root", (grant ? "授予" : "取消") + "系统最高管理员：" + target.nickname);
    save();
    return sendJson(res, 200, { user: sysUserDto(target) });
  }
  if (pathname === "/api/sys-admin/users/ban" && method === "POST") {
    const body = await readBody(req);
    const targetId = String(body.userId || "");
    const banned = body.banned === true;
    const target = userById(targetId);
    if (!target) return fail(res, "用户不存在", 404);
    if (target.isRoot === true) return fail(res, "系统最高管理员不可被封禁", 400);
    if (target.id === me.id) return fail(res, "不能封禁自己", 400);
    target.isBanned = banned;
    if (banned) {
      Object.keys(db.sessions || {}).forEach(function (sid) {
        if (db.sessions[sid] && db.sessions[sid].userId === target.id) delete db.sessions[sid];
      });
    }
    auditLog(me.id, "", banned ? "sys_ban_user" : "sys_unban_user", (banned ? "封禁" : "解封") + "用户：" + target.nickname);
    save();
    return sendJson(res, 200, { user: sysUserDto(target) });
  }
  if (pathname === "/api/sys-admin/guilds" && method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const kw = String(q.get("q") || "").trim().toLowerCase();
    const page = Math.max(1, Number(q.get("page")) || 1);
    const size = Math.min(100, Math.max(1, Number(q.get("size")) || 20));
    let list = db.guilds.slice();
    if (kw) list = list.filter(function (g) { return (g.name || "").toLowerCase().indexOf(kw) >= 0 || (g.sub || "").toLowerCase().indexOf(kw) >= 0; });
    list.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    const total = list.length;
    const start = (page - 1) * size;
    return sendJson(res, 200, { guilds: list.slice(start, start + size).map(sysGuildDto), total: total, page: page, size: size });
  }
  if (pathname === "/api/sys-admin/guilds/disband" && method === "POST") {
    const body = await readBody(req);
    const gid = String(body.guildId || "");
    const g = guildById(gid);
    if (!g) return fail(res, "社区不存在", 404);
    const name = g.name;
    db.guilds = db.guilds.filter(function (x) { return x.id !== gid; });
    auditLog(me.id, "", "sys_disband_guild", "系统解散社区：" + name);
    save();
    return sendJson(res, 200, { ok: true });
  }
  if (pathname === "/api/sys-admin/logs" && method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const kw = String(q.get("q") || "").trim().toLowerCase();
    const type = String(q.get("type") || "");
    const page = Math.max(1, Number(q.get("page")) || 1);
    const size = Math.min(100, Math.max(1, Number(q.get("size")) || 20));
    let all = (db.auditLogs || []).filter(function (l) { return !l.guildId; }).slice().reverse();
    if (kw) all = all.filter(function (l) { return String(l.detail).toLowerCase().indexOf(kw) >= 0; });
    if (type) all = all.filter(function (l) { return l.actionType === type; });
    const total = all.length;
    const start = (page - 1) * size;
    return sendJson(res, 200, { logs: all.slice(start, start + size).map(sysLogDto), total: total, page: page, size: size });
  }

  if (pathname === "/api/sys-admin/behavior" && method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const kw = String(q.get("q") || "").trim().toLowerCase();
    const userId = String(q.get("userId") || "").trim();
    const page = Math.max(1, Number(q.get("page")) || 1);
    const size = Math.min(200, Math.max(1, Number(q.get("size")) || 30));
    let all = (db.behaviorLogs || []).slice().reverse();
    if (kw) all = all.filter(function (l) { return String(l.action).toLowerCase().indexOf(kw) >= 0 || String(l.detail).toLowerCase().indexOf(kw) >= 0 || String(l.nickname || "").toLowerCase().indexOf(kw) >= 0 || String(l.username || "").toLowerCase().indexOf(kw) >= 0; });
    if (userId) all = all.filter(function (l) { return l.userId === userId; });
    const total = all.length;
    const start = (page - 1) * size;
    return sendJson(res, 200, { logs: all.slice(start, start + size), total: total, page: page, size: size });
  }
  if (pathname === "/api/sys-admin/recordings" && method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const kw = String(q.get("q") || "").trim().toLowerCase();
    const userId = String(q.get("userId") || "").trim();
    const page = Math.max(1, Number(q.get("page")) || 1);
    const size = Math.min(200, Math.max(1, Number(q.get("size")) || 20));
    let all = (db.recordings || []).slice().reverse();
    if (kw) all = all.filter(function (r) { return String(r.nickname || "").toLowerCase().indexOf(kw) >= 0 || String(r.username || "").toLowerCase().indexOf(kw) >= 0; });
    if (userId) all = all.filter(function (r) { return r.userId === userId; });
    const total = all.length;
    const start = (page - 1) * size;
    return sendJson(res, 200, { recordings: all.slice(start, start + size), total: total, page: page, size: size });
  }
  const userDetailMatch = pathname.match(/^\/api\/sys-admin\/users\/([^/]+)$/);
  if (userDetailMatch && method === "GET") {
    const u = userById(userDetailMatch[1]);
    if (!u) return fail(res, "用户不存在", 404);
    const guilds = db.guilds.filter(function (g) { return isMember(g, u.id); }).map(function (g) {
      return { id: g.id, name: g.name, icon: g.icon || "", color: g.color || "", role: guildAdminRole(g, u.id) || "member", memberCount: (g.memberIds || []).length };
    });
    let msgCount = 0, postCount = 0, lastActive = 0;
    Object.keys(db.messages || {}).forEach(function (k) { (db.messages[k] || []).forEach(function (m) { if (m.authorId === u.id) { msgCount++; if (m.ts > lastActive) lastActive = m.ts; } }); });
    Object.keys(db.posts || {}).forEach(function (k) { (db.posts[k] || []).forEach(function (p) { if (p.authorId === u.id) { postCount++; if ((p.createdAt || 0) > lastActive) lastActive = p.createdAt; } }); });
    const logs = (db.auditLogs || []).filter(function (l) { return l.operatorId === u.id; }).slice().reverse().slice(0, 10);
    return sendJson(res, 200, { user: sysUserDto(u), stats: { messageCount: msgCount, postCount: postCount, lastActive: lastActive }, guilds: guilds, logs: logs.map(sysLogDto) });
  }
  const userLogsMatch = pathname.match(/^\/api\/sys-admin\/users\/([^/]+)\/logs$/);
  if (userLogsMatch && method === "GET") {
    const u = userById(userLogsMatch[1]);
    if (!u) return fail(res, "用户不存在", 404);
    const q = new URL(req.url, "http://localhost").searchParams;
    const page = Math.max(1, Number(q.get("page")) || 1);
    const size = Math.min(100, Math.max(1, Number(q.get("size")) || 15));
    const all = (db.auditLogs || []).filter(function (l) { return l.operatorId === u.id; }).slice().reverse();
    const total = all.length;
    const start = (page - 1) * size;
    return sendJson(res, 200, { logs: all.slice(start, start + size).map(sysLogDto), total: total, page: page, size: size });
  }
  const guildDetailMatch = pathname.match(/^\/api\/sys-admin\/guilds\/([^/]+)$/);
  if (guildDetailMatch && method === "GET") {
    const g = guildById(guildDetailMatch[1]);
    if (!g) return fail(res, "社区不存在", 404);
    const members = (g.memberIds || []).slice(0, 300).map(function (uid) {
      const mu = userById(uid);
      return mu ? { id: mu.id, name: mu.nickname, color: mu.color || "#7f8fa6", role: guildAdminRole(g, uid) || "member", online: isOnline(uid), shenjuNo: mu.username, joinedAt: 0 } : null;
    }).filter(Boolean);
    const recentRaw = [];
    Object.keys(db.messages || {}).forEach(function (k) {
      const f = channelById(k);
      if (f && f.guild.id === g.id) (db.messages[k] || []).forEach(function (m) { recentRaw.push({ m: m, channelName: f.channel.name }); });
    });
    recentRaw.sort(function (a, b) { return b.m.ts - a.m.ts; });
    const recentMessages = recentRaw.slice(0, 20).map(function (r) {
      const au = userById(r.m.authorId);
      return { id: r.m.id, text: r.m.text, ts: r.m.ts, channelName: r.channelName, author: { id: r.m.authorId, name: au ? au.nickname : "未知用户", color: au ? au.color : "#7f8fa6" } };
    });
    return sendJson(res, 200, { guild: sysGuildDto(g), members: members, recentMessages: recentMessages });
  }
  const recPlayMatch = pathname.match(/^\/api\/sys-admin\/recordings\/([^/]+)\/(play|download)$/);
  if (recPlayMatch && method === "GET") {
    const rec = (db.recordings || []).find(function (r) { return r.id === recPlayMatch[1]; });
    if (!rec) return fail(res, "录像不存在", 404);
    const fp = path.join(REC_DIR, rec.filename);
    const disp = recPlayMatch[2] === "download" ? "attachment" : "inline";
    const sendRec = function () {
      res.writeHead(200, { "Content-Type": "video/webm", "Content-Disposition": disp + "; filename=\"" + rec.filename + "\"", "Accept-Ranges": "bytes" });
      res.end(fs.readFileSync(fp));
    };
    if (fs.existsSync(fp)) { sendRec(); return true; }
    if (B2_ENABLED) {
      b2DownloadFile(B2_REC_PREFIX + rec.filename).then(function (buf) {
        if (!buf) return fail(res, "录像文件丢失", 404);
        try { fs.writeFileSync(fp, buf); } catch (e) {}
        sendRec();
      }).catch(function () { fail(res, "录像读取失败", 500); });
      return true;
    }
    return fail(res, "录像文件丢失", 404);
  }
  if (pathname === "/api/sys-admin/messages" && method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const kw = String(q.get("q") || "").trim().toLowerCase();
    const date = String(q.get("date") || "");
    const page = Math.max(1, Number(q.get("page")) || 1);
    const size = Math.min(100, Math.max(1, Number(q.get("size")) || 20));
    const all = [];
    Object.keys(db.messages || {}).forEach(function (k) {
      const f = channelById(k);
      if (!f) return;
      (db.messages[k] || []).forEach(function (m) { all.push({ m: m, guild: f.guild, channel: f.channel }); });
    });
    let list = all;
    if (kw) list = list.filter(function (r) { const au = userById(r.m.authorId); return String(r.m.text).toLowerCase().indexOf(kw) >= 0 || (au && au.nickname.toLowerCase().indexOf(kw) >= 0); });
    if (date) { const d = new Date(date + "T00:00:00"); const st = d.getTime(); const en = st + 86400000; if (isFinite(st)) list = list.filter(function (r) { return r.m.ts >= st && r.m.ts < en; }); }
    list.sort(function (a, b) { return b.m.ts - a.m.ts; });
    const total = list.length;
    const start = (page - 1) * size;
    return sendJson(res, 200, {
      messages: list.slice(start, start + size).map(function (r) {
        const au = userById(r.m.authorId);
        return { id: r.m.id, text: r.m.text, ts: r.m.ts, guildId: r.guild.id, guildName: r.guild.name, channelId: r.channel.id, channelName: r.channel.name, author: { id: r.m.authorId, name: au ? au.nickname : "未知用户", color: au ? au.color : "#7f8fa6", avatar: au ? (au.avatar || "") : "" }, isBanned: au ? au.isBanned === true : false };
      }),
      total: total, page: page, size: size
    });
  }
  const sysMsgDelMatch = pathname.match(/^\/api\/sys-admin\/messages\/([^/]+)$/);
  if (sysMsgDelMatch && method === "DELETE") {
    const loc = locateMessage(sysMsgDelMatch[1]);
    if (!loc || loc.scope !== "channel") return fail(res, "消息不存在", 404);
    const target = loc.list[loc.idx];
    const au = userById(target.authorId);
    loc.list.splice(loc.idx, 1);
    save();
    auditLog(me.id, "", "sys_delete_message", "系统删除消息（作者 " + (au ? au.nickname : "未知") + "）：" + String(target.text).slice(0, 40));
    return sendJson(res, 200, { ok: true });
  }
  if (pathname === "/api/sys-admin/posts" && method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const kw = String(q.get("q") || "").trim().toLowerCase();
    const status = String(q.get("status") || "");
    const page = Math.max(1, Number(q.get("page")) || 1);
    const size = Math.min(50, Math.max(1, Number(q.get("size")) || 10));
    const all = [];
    Object.keys(db.posts || {}).forEach(function (k) {
      const f = channelById(k);
      if (!f) return;
      (db.posts[k] || []).forEach(function (p) { all.push({ p: p, guild: f.guild, channel: f.channel }); });
    });
    let list = all;
    if (kw) list = list.filter(function (r) { return String(r.p.title).toLowerCase().indexOf(kw) >= 0 || String(r.p.content).toLowerCase().indexOf(kw) >= 0; });
    if (status) list = list.filter(function (r) { return r.p.status === status; });
    list.sort(function (a, b) { return (b.p.createdAt || 0) - (a.p.createdAt || 0); });
    const total = list.length;
    const start = (page - 1) * size;
    return sendJson(res, 200, {
      posts: list.slice(start, start + size).map(function (r) {
        const d = publicPost(r.p, me.id);
        d.guildId = r.guild.id; d.guildName = r.guild.name; d.channelId = r.channel.id; d.channelName = r.channel.name;
        return d;
      }),
      total: total, page: page, size: size
    });
  }
  const sysPostStatusMatch = pathname.match(/^\/api\/sys-admin\/posts\/([^/]+)\/status$/);
  if (sysPostStatusMatch && method === "PUT") {
    const body = await readBody(req);
    const loc = locatePost(sysPostStatusMatch[1]);
    if (!loc) return fail(res, "帖子不存在", 404);
    const status = String(body.status || "");
    if (!["published", "reviewing", "deleted"].includes(status)) return fail(res, "状态取值不合法", 400);
    loc.post.status = status;
    save();
    auditLog(me.id, "", "sys_post_status", "系统修改帖子状态为 " + status + "：" + loc.post.title);
    return sendJson(res, 200, { ok: true });
  }
  const sysPostPinMatch = pathname.match(/^\/api\/sys-admin\/posts\/([^/]+)\/pin$/);
  if (sysPostPinMatch && method === "PUT") {
    const body = await readBody(req);
    const loc = locatePost(sysPostPinMatch[1]);
    if (!loc) return fail(res, "帖子不存在", 404);
    loc.post.isPinned = body.isPinned === undefined ? !loc.post.isPinned : !!body.isPinned;
    save();
    auditLog(me.id, "", "sys_post_pin", (loc.post.isPinned ? "系统置顶：" : "系统取消置顶：") + loc.post.title);
    return sendJson(res, 200, { ok: true });
  }
  const sysPostEssenceMatch = pathname.match(/^\/api\/sys-admin\/posts\/([^/]+)\/essence$/);
  if (sysPostEssenceMatch && method === "PUT") {
    const body = await readBody(req);
    const loc = locatePost(sysPostEssenceMatch[1]);
    if (!loc) return fail(res, "帖子不存在", 404);
    loc.post.isEssence = body.isEssence === undefined ? !loc.post.isEssence : !!body.isEssence;
    save();
    auditLog(me.id, "", "sys_post_essence", (loc.post.isEssence ? "系统加精：" : "系统取消加精：") + loc.post.title);
    return sendJson(res, 200, { ok: true });
  }
  if (pathname === "/api/sys-admin/settings" && method === "GET") {
    return sendJson(res, 200, { config: getConfig() });
  }
  if (pathname === "/api/sys-admin/settings" && method === "POST") {
    const body = await readBody(req);
    const next = {};
    if (typeof body.siteName === "string") next.siteName = body.siteName.slice(0, 30);
    if (typeof body.announcement === "string") next.announcement = body.announcement.slice(0, 500);
    if (typeof body.registrationOpen === "boolean") next.registrationOpen = body.registrationOpen;
    if (typeof body.allowCreateGuild === "boolean") next.allowCreateGuild = body.allowCreateGuild;
    db.config = Object.assign({}, db.config || {}, next);
    save();
    auditLog(me.id, "", "sys_update_settings", "系统更新全局设置");
    return sendJson(res, 200, { config: getConfig() });
  }
  const rechargeMatch = pathname.match(/^\/api\/sys-admin\/users\/([^/]+)\/recharge$/);
  if (rechargeMatch && method === "POST") {
    const body = await readBody(req);
    const target = userByNoOrId(rechargeMatch[1]);
    if (!target) return fail(res, "用户不存在", 404);
    const amount = round2(Number(body.amount) || 0);
    if (!Number.isFinite(amount) || amount === 0) return fail(res, "积分数量不合法", 400);
    const reason = String(body.reason || "").slice(0, 80);
    const before = target.points || 0;
    const after = round2(Math.max(0, before + amount));
    target.points = round2(after);
    db.transactions.push({ id: uid("tx"), type: amount > 0 ? "recharge" : "deduct", userId: target.id, counterpartyId: me.id, counterpartyName: me.nickname, amount: amount, balanceAfter: after, note: reason || (amount > 0 ? "系统充值" : "系统扣减"), createdAt: Date.now() });
    save();
    auditLog(me.id, "", amount > 0 ? "sys_recharge" : "sys_deduct", (amount > 0 ? "系统充值 " : "系统扣减 ") + Math.abs(amount) + " 积分 给 " + target.nickname + (reason ? "（" + reason + "）" : ""));
    return sendJson(res, 200, { user: sysUserDto(target), balance: after });
  }
  const devOverviewMatch = pathname.match(/^\/api\/sys-admin\/dev\/overview$/);
  if (devOverviewMatch && method === "GET") {
    const v = dev.devSpace();
    const devUsers = db.users.filter(function (u) { return u.devEnabled === true; });
    const caps = v.capabilityApps || [];
    const pending = caps.filter(function (c) { return c.status === "pending"; }).length;
    return sendJson(res, 200, {
      developers: devUsers.length,
      apps: (v.apps || []).length,
      capabilityPending: pending,
      capabilityTotal: caps.length,
      recent: devUsers.slice().sort(function (a, b) { return (b.devCreatedAt || 0) - (a.devCreatedAt || 0); }).slice(0, 8).map(function (u) {
        return { id: u.id, nickname: u.nickname, username: u.username, avatar: u.avatar || "", color: u.color, subjectType: u.devSubjectType || "personal", realName: u.devRealName || "", realNameVerified: u.devRealNameVerified === true, createdAt: u.devCreatedAt || 0 };
      })
    });
  }
  const devCapsMatch = pathname.match(/^\/api\/sys-admin\/dev\/capabilities$/);
  if (devCapsMatch && method === "GET") {
    const v = dev.devSpace();
    const q = new URL(req.url, "http://localhost").searchParams;
    const status = q.get("status") || "all";
    let list = (v.capabilityApps || []).slice();
    if (status !== "all") list = list.filter(function (x) { return x.status === status; });
    list.sort(function (a, b) { return b.createdAt - a.createdAt; });
    return sendJson(res, 200, { list: list, total: list.length, status: status });
  }
  const devCapReviewMatch = pathname.match(/^\/api\/sys-admin\/dev\/capabilities\/([^/]+)\/(approve|reject)$/);
  if (devCapReviewMatch && method === "POST") {
    const v = dev.devSpace();
    const cap = (v.capabilityApps || []).find(function (x) { return x.id === devCapReviewMatch[1]; });
    if (!cap) return fail(res, "申请记录不存在", 404);
    if (cap.status !== "pending") return fail(res, "该申请已处理", 400);
    const body = await readBody(req);
    const note = String(body.note || "").trim().slice(0, 200);
    const action = devCapReviewMatch[2];
    cap.status = action === "approve" ? "approved" : "rejected";
    cap.reviewedAt = Date.now();
    cap.reviewerId = me.id;
    cap.reviewerName = me.nickname;
    cap.reviewNote = note;
    const app = (v.apps || []).find(function (a) { return a.appId === cap.appId; });
    if (app) {
      if (!app.capabilityStatus) app.capabilityStatus = { account: "none", payment: "none" };
      app.capabilityStatus[cap.kind] = action === "approve" ? "approved" : "none";
      app.updatedAt = Date.now();
    }
    save();
    auditLog(me.id, "", "sys_dev_cap_" + action, (action === "approve" ? "通过" : "驳回") + " 能力申请 " + cap.kind + " 应用 " + cap.appId + "（" + cap.ownerName + "）" + (note ? "：" + note : ""));
    return sendJson(res, 200, { ok: true, cap: cap });
  }
  const devDevsMatch = pathname.match(/^\/api\/sys-admin\/dev\/developers$/);
  if (devDevsMatch && method === "GET") {
    const v = dev.devSpace();
    const q = new URL(req.url, "http://localhost").searchParams;
    const kw = (q.get("q") || "").trim();
    let list = db.users.filter(function (u) { return u.devEnabled === true; });
    if (kw) list = list.filter(function (u) { return (u.nickname || "").indexOf(kw) >= 0 || (u.username || "").indexOf(kw) >= 0; });
    list.sort(function (a, b) { return (b.devCreatedAt || 0) - (a.devCreatedAt || 0); });
    const dto = list.map(function (u) {
      const apps = (v.apps || []).filter(function (a) { return a.ownerId === u.id; });
      return { id: u.id, nickname: u.nickname, username: u.username, avatar: u.avatar || "", color: u.color, subjectType: u.devSubjectType || "personal", realName: u.devRealName || "", realNameVerified: u.devRealNameVerified === true, createdAt: u.devCreatedAt || 0, appCount: apps.length, apps: apps.map(function (a) { return { appId: a.appId, name: a.name, status: a.status }; }) };
    });
    return sendJson(res, 200, { list: dto, total: dto.length });
  }
  return fail(res, "接口不存在", 404);
}
/* ---------- 静态资源 ---------- */
const MIME = {
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".eot": "application/vnd.ms-fontobject"
};
const APP_VERSION = "0.0.2";
function assetFingerprint() {
  const files = ["core.js", "mobile.js", "desktop.js", "app.js", "app.css", "mini-ui.js", "echarts.min.js", "music.js"];
  const h = crypto.createHash("sha256");
  files.forEach(function (f) {
    const full = path.join(ASSET_DIR, f);
    if (fs.existsSync(full)) {
      const st = fs.statSync(full);
      h.update(f + ":" + st.size + ":" + st.mtimeMs);
    }
  });
  return h.digest("hex").slice(0, 16);
}

const sseClients = new Set();
let currentAssetHash = assetFingerprint();
function broadcastAssetUpdate() {
  const msg = "event: update\ndata: " + JSON.stringify({ assetHash: currentAssetHash, version: APP_VERSION, serverTime: Date.now() }) + "\n\n";
  sseClients.forEach(function (cl) { try { cl.write(msg); } catch (e) {} });
}
setInterval(function () {
  const h = assetFingerprint();
  if (h !== currentAssetHash) {
    currentAssetHash = h;
    broadcastAssetUpdate();
  }
}, 1500);

/* ---------- 私聊红包：超时未领自动退回（冲正） ---------- */
const REDPACKET_TTL = 24 * 60 * 60 * 1000;
function expireRedpackets() {
  const now = Date.now();
  let dirty = false;
  (db.redpackets || []).forEach(function (rp) {
    if (rp.status !== "pending") return;
    if (now - (rp.createdAt || 0) < REDPACKET_TTL) return;
    rp.status = "refunded";
    const sender = userById(rp.senderId);
    if (sender) {
      sender.points = round2((sender.points || 0) + rp.amount);
      db.transactions.push({ id: uid("tx"), type: "transfer_in", userId: rp.senderId, counterpartyId: rp.peerId, counterpartyName: sender.nickname, amount: rp.amount, balanceAfter: sender.points, note: "红包超时退回:" + (rp.note || ""), createdAt: now });
    }
    const loc = locateMessage(rp.msgId);
    if (loc) { loc.list[loc.idx].meta.status = "refunded"; }
    auditLog(rp.senderId, "", "dm_redpacket_refund", "红包超时退回 " + rp.amount + " 积分");
    dirty = true;
  });
  if (dirty) save();
}
setInterval(expireRedpackets, 60 * 1000);
expireRedpackets();
setInterval(function () {
  const now = Date.now();
  let dirty = false;
  Object.keys(db.sessions || {}).forEach(function (sid) {
    if (db.sessions[sid] && db.sessions[sid].expires < now) { delete db.sessions[sid]; dirty = true; }
  });
  if (dirty) save();
  Object.keys(loginFails).forEach(function (k) {
    const r = loginFails[k];
    if (!r || (r.lockUntil < now && now - r.firstAt > LOGIN_WINDOW_MS * 2)) delete loginFails[k];
  });
}, 10 * 60 * 1000);

/* ---------- GitHub 自动同步（PWA 热更新源：GitHub 推送 -> 拉取 -> SSE -> 客户端热更新） ---------- */
const GIT_DIR = path.join(ROOT, ".git");
const HAS_GIT = fs.existsSync(GIT_DIR);
const SYNC_INTERVAL = Math.max(0, Number(process.env.GITHUB_SYNC_INTERVAL || 60)) * 1000;
const AUTO_RESTART = /^(1|true|yes|on)$/i.test(String(process.env.GITHUB_AUTO_RESTART || ""));
const GH_SECRET = process.env.GITHUB_SECRET || "";
const GITHUB_BRANCH = String(process.env.GITHUB_BRANCH || "").trim();
const SYNC_FILES = ["server.js", "mini.js", "assets/core.js", "assets/mobile.js", "assets/desktop.js", "assets/app.js", "assets/app.css", "assets/mini-ui.js", "assets/echarts.min.js", "assets/music.js"];
function gitExec(args) {
  return new Promise(function (resolve) {
    execFile("git", args, { cwd: ROOT, windowsHide: true, timeout: 60000 }, function (err, stdout, stderr) {
      resolve({ ok: !err, out: String(stdout || "") + String(stderr || "") });
    });
  });
}
function snapshotFiles() {
  const snap = {};
  SYNC_FILES.forEach(function (f) { const full = path.join(ROOT, f); if (fs.existsSync(full)) snap[f] = fs.statSync(full).mtimeMs; });
  return snap;
}
let syncing = false;
async function syncFromGitHub(reason) {
  if (!HAS_GIT || syncing) return { changed: false };
  syncing = true;
  try {
    const before = snapshotFiles();
    const branch = GITHUB_BRANCH || (await gitExec(["symbolic-ref", "--short", "HEAD"])).out.trim() || "main";
    await gitExec(["fetch", "origin", branch]);
    const behindRes = await gitExec(["rev-list", "--count", "HEAD..origin/" + branch]);
    const n = parseInt((behindRes.out || "").trim(), 10) || 0;
    if (n <= 0) return { changed: false, reason: reason };
    await gitExec(["pull", "--ff-only", "origin", branch]);
    const after = snapshotFiles();
    let serverChanged = false, assetsChanged = false;
    SYNC_FILES.forEach(function (f) { if (after[f] !== before[f]) { if (f === "server.js" || f === "mini.js") serverChanged = true; else assetsChanged = true; } });
    const nh = assetFingerprint();
    if (nh !== currentAssetHash) { currentAssetHash = nh; broadcastAssetUpdate(); }
    else if (assetsChanged) { broadcastAssetUpdate(); }
    if (serverChanged && AUTO_RESTART) scheduleRestart();
    return { changed: true, pulled: n, reason: reason };
  } finally { syncing = false; }
}
function scheduleRestart() {
  try {
    const child = spawn(process.execPath, [process.argv[1]], { cwd: ROOT, detached: true, stdio: "ignore", env: Object.assign({}, process.env) });
    child.unref();
  } catch (e) {}
  setTimeout(function () { process.exit(0); }, 300);
}
if (HAS_GIT && SYNC_INTERVAL > 0) {
  setInterval(function () { syncFromGitHub("poll"); }, SYNC_INTERVAL);
}

const SW_JS = "const CACHE=\"shenju-pwa-v5\";\nconst CORE=[\"/\",\"/mobile\"];\nself.addEventListener(\"install\",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE).catch(()=>{})).then(()=>self.skipWaiting()))});\nself.addEventListener(\"activate\",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});\nself.addEventListener(\"fetch\",e=>{\n  const req=e.request;\n  if(req.method!==\"GET\")return;\n  const url=new URL(req.url);\n  if(url.origin!==location.origin)return;\n  if(url.pathname.indexOf(\"/api/\")===0)return;\n  e.respondWith(fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{});return res}).catch(()=>caches.match(req).then(r=>r||caches.match(\"/mobile\"))));\n});";
const CHANGELOG = [
  "新增系统管理后台：首个注册用户自动成为全局最高管理员，可管理全部用户、社区与系统日志",
  "权限申请升级：新增定位权限（精确定位/粗略定位），相机、录音、存储、通知一并申请",
  "新增深聚积分收银台规格：全链路仅积分支付，唯一收银台与自动冲正机制",
  "APK 全屏自适应适配主流手机屏幕，含屏幕顶部安全区域",
  "修复若干已知问题与体验优化"
];
function serveAsset(res, pathname) {
  if (!pathname.startsWith("/assets/")) return false;
  const rel = pathname.slice("/assets/".length);
  if (rel.indexOf("..") >= 0) return false;
  const full = path.join(ASSET_DIR, rel);
  if (full !== ASSET_DIR && full.indexOf(ASSET_DIR + path.sep) !== 0) return false;
  if (!fs.existsSync(full) || !fs.statSync(full).isFile()) return false;
  const ext = path.extname(full).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control": "no-cache, no-store, must-revalidate"
  });
  res.end(fs.readFileSync(full));
  return true;
}
/* ---------- 服务入口 ---------- */
const server = http.createServer(function (req, res) {
  const parsed = new URL(req.url, "http://localhost");
  const pathname = parsed.pathname;
  if (req.method === "OPTIONS") {
    const oh = {
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    const oao = allowedOrigin(req);
    if (oao) { oh["Access-Control-Allow-Origin"] = oao; oh["Vary"] = "Origin"; }
    res.writeHead(204, oh);
    res.end();
    return;
  }
  if (pathname === "/_diag/log" && req.method === "POST") {
    let body = "";
    req.on("data", function (c) { body += c; });
    req.on("end", function () {
      try { console.log("[DIAG] " + body); } catch (e) {}
      res.writeHead(200, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" });
      res.end('{"ok":true}');
    });
    return;
  }
  if (pathname === "/api/recording/upload" && req.method === "POST") {
    const me = sessionUser(req, res);
    if (!me) return fail(res, "未登录", 401);
    const q = new URL(req.url, "http://localhost").searchParams;
    readRaw(req, 90 * 1024 * 1024).then(function (buf) {
      if (!buf || !buf.length) return fail(res, "录像为空", 400);
      const fname = me.id + "_" + Date.now() + "_" + uid("r") + ".webm";
      try { fs.writeFileSync(path.join(REC_DIR, fname), buf); } catch (e) { return fail(res, "保存失败", 500); }
      const rec = { id: uid("v"), userId: me.id, username: me.username, nickname: me.nickname, userColor: me.color || "#7f8fa6", filename: fname, size: buf.length, duration: Number(q.get("duration")) || 0, startedAt: Number(q.get("startedAt")) || Date.now(), createdAt: Date.now() };
      const kind = String(q.get("kind") || "").trim(); if (kind) rec.kind = kind;
      const song = String(q.get("song") || "").trim(); if (song) rec.song = song;
      const artist = String(q.get("artist") || "").trim(); if (artist) rec.artist = artist;
      const score = Number(q.get("score")) || 0; if (score) rec.score = score;
      const cover = String(q.get("cover") || "").trim(); if (cover) rec.cover = cover;
      const songHash = String(q.get("songHash") || "").trim(); if (songHash) rec.songHash = songHash;
      const songId = String(q.get("songId") || "").trim(); if (songId) rec.songId = songId;
      if (!Array.isArray(db.recordings)) db.recordings = [];
      db.recordings.push(rec);
      if (db.recordings.length > 5000) db.recordings = db.recordings.slice(-5000);
      let sl = null;
      if (kind === "karaoke") { sl = generateMusicShortLink(me, rec.id); if (sl) rec.shortCode = sl.code; }
      save();
      scheduleDbBackup(5000);
      archiveRecordingToB2(fname).then(function (done) { if (done) scheduleDbBackup(3000); }).catch(function () {});
      sendJson(res, 200, { ok: true, id: rec.id, shortCode: sl ? sl.code : "", shortLink: sl ? shortLinkUrl(sl.code) : "", deeplyUri: sl ? ("Deeply://" + sl.code) : "" });
    });
    return true;
  }
  if (pathname === "/api/app/version" && req.method === "GET") {
    return sendJson(res, 200, {
      version: APP_VERSION,
      assetHash: currentAssetHash,
      changelog: CHANGELOG,
      apkUrl: "/download/shenju.apk",
      serverTime: Date.now()
    });
  }
  if (pathname === "/api/app/updates" && req.method === "GET") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "Connection": "keep-alive",
      "X-Accel-Buffering": "no"
    });
    res.write("retry: 3000\n\n");
    res.write("event: ready\ndata: " + JSON.stringify({ assetHash: currentAssetHash, version: APP_VERSION, serverTime: Date.now() }) + "\n\n");
    sseClients.add(res);
    const keepAlive = setInterval(function () { try { res.write(": ping\n\n"); } catch (e) {} }, 25000);
    req.on("close", function () { clearInterval(keepAlive); sseClients.delete(res); });
    return;
  }
  if (pathname === "/api/_gh/hook" && req.method === "POST") {
    if (GH_SECRET) {
      const sig = String(req.headers["x-hub-signature-256"] || "");
      const chunks = [];
      req.on("data", function (x) { chunks.push(x); });
      req.on("end", function () {
        const body = Buffer.concat(chunks);
        const expect = "sha256=" + crypto.createHmac("sha256", GH_SECRET).update(body).digest("hex");
        if (!sig || sig !== expect) return fail(res, "签名校验失败", 403);
        syncFromGitHub("webhook");
        return sendJson(res, 200, { ok: true });
      });
      return;
    }
    fail(res, "未配置 GITHUB_SECRET，webhook 已禁用", 403);
    return;
  }
  if (pathname === "/download/shenju.apk" && req.method === "GET") {
    if (!fs.existsSync(APK_FILE)) return sendJson(res, 404, { error: "安装包尚未生成，请先在服务端构建 APK" });
    const st = fs.statSync(APK_FILE);
    res.writeHead(200, {
      "Content-Type": "application/vnd.android.package-archive",
      "Content-Length": st.size,
      "Content-Disposition": "attachment; filename=\"shenju.apk\""
    });
    fs.createReadStream(APK_FILE).pipe(res);
    return;
  }
  if (serveAsset(res, pathname)) return;
  if (pathname === "/") {
    return sendHtml(res, pageHtml(pageMode(req)));
  }
  if (pathname === "/sw.js" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-cache, no-store, must-revalidate" });
    res.end(SW_JS);
    return;
  }
  if (pathname === "/manifest.json" && req.method === "GET") {
    sendJson(res, 200, {
      name: "深聚",
      short_name: "深聚",
      description: "深聚社区 · 随时开聊",
      start_url: PUBLIC_BASE ? PUBLIC_BASE + "/mobile" : "/mobile",
      scope: "/",
      display: "fullscreen",
      orientation: "portrait",
      background_color: "#f5f7fb",
      theme_color: "#8b5cf6",
      icons: [
        { src: "/assets/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/assets/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
        { src: "/assets/icon.svg", sizes: "any", type: "image/svg+xml" }
      ]
    });
    return;
  }
  if (pathname === "/mobile" || pathname === "/mobile.html") {
    return sendHtml(res, pageHtml("mobile"));
  }
  if (pathname === "/desktop" || pathname === "/desktop.html") {
    return sendHtml(res, pageHtml("desktop"));
  }
  if (pathname === "/music" || pathname === "/music.html") {
    return sendHtml(res, pageHtml("desktop", true));
  }
  if (pathname === "/office" || pathname === "/office.html") {
    let ou = sessionUser(req, res);
    if (!ou) {
      ou = officeGuestUser();
      const sid = createSession(ou.id);
      res.setHeader("Set-Cookie", cookieFor(sid, false));
    }
    return sendHtml(res, officeHtml());
  }
  if (pathname === "/office-local" || pathname === "/office-local.html") {
    if (!isLocalRequest(req)) { res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" }); res.end("403 Forbidden"); return; }
    return sendHtml(res, officeLocalHtml());
  }
  const slMatch = pathname.match(/^\/s\/(deeply-[a-z0-9-]+)$/i);
  if (slMatch && req.method === "GET") {
    if (!isShenjuEcosystem(req)) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); res.end("404 Not Found"); return; }
    const sl = findShortLink(slMatch[1]);
    if (!sl) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); res.end("404 Not Found"); return; }
    if (sl.clicks !== undefined) sl.clicks += 1;
    const wantJson = new URL(req.url, "http://localhost").searchParams.get("json") === "1";
    if (sl.type === "music") {
      const rec = (db.recordings || []).find(function (r) { return r.id === sl.targetId; });
      if (!rec || rec.kind !== "karaoke") { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); res.end("404 Not Found"); return; }
      if (wantJson) { save(); return sendJson(res, 200, { type: "music", code: sl.code, work: karaokeWorkDto(rec) }); }
      save();
      res.writeHead(302, { Location: (PUBLIC_BASE || "") + "/music?work=" + encodeURIComponent(rec.id) });
      res.end();
      return;
    }
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); res.end("404 Not Found"); return;
  }
  if (pathname.indexOf("/api/mini/") === 0) {
    Promise.resolve()
      .then(function () {
        return mini.handle(req, res, pathname);
      })
      .then(function (handled) {
        if (handled === false || handled === undefined) {
          if (!res.headersSent) fail(res, "接口不存在", 404);
        }
        return null;
      })
      .catch(function (err) {
        if (!res.headersSent) fail(res, "服务异常：" + err.message, 500);
      });
    return;
  }
  if (pathname.indexOf("/api/") === 0) {
    Promise.resolve()
      .then(function () {
        return handleOffice(req, res, pathname);
      })
      .then(function (handled) {
        if (handled === false) return handleAuth(req, res, pathname);
        return null;
      })
      .then(function (handled) {
        if (handled === false) return handleApi(req, res, pathname);
        return null;
      })
      .catch(function (err) {
        if (!res.headersSent) fail(res, "服务异常：" + err.message, 500);
      });
    return;
  }
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("404 Not Found");
});
server.listen(PORT, function () {
  const base = PUBLIC_BASE || "http://localhost:" + PORT;
  function lanUrl() {
    const os = require("os");
    const nis = os.networkInterfaces();
    for (const key in nis) {
      const list = nis[key] || [];
      for (const it of list) {
        if (it.family === "IPv4" && !it.internal) return "http://" + it.address + ":" + PORT;
      }
    }
    return base;
  }
  const lan = lanUrl();
  console.log("\u2014\u2014 \u6df1\u805a \u76f4\u8fbe\u94fe\u63a5 (\u672c\u673a) \u2014\u2014");
  console.log("\u624b\u673a\u7248:  http://localhost:" + PORT + "/mobile");
  console.log("\u7535\u8111\u7248:  http://localhost:" + PORT + "/desktop");
  if (lan !== base) console.log("\u540cWiFi\u98ce\u60c5:   " + lan + "/mobile \u3001 " + lan + "/desktop");
  if (typeof B2_ENABLED !== "undefined" && B2_ENABLED) {
    const localEmpty = !db.users || !db.users.length;
    if (!fs.existsSync(DB_FILE) || localEmpty) {
      restoreDbFromB2().then(function (restored) {
        if (restored) { ensureAllFields(); try { save(); } catch (e) {} b2Log("db restored on startup"); }
        else { b2Log("no cloud backup, fresh start"); scheduleDbBackup(15000); }
      });
    } else {
      b2Log("local db present, will sync to cloud");
      scheduleDbBackup(15000);
    }
    const t = setInterval(function () { b2CleanupOld(); scheduleDbBackup(); }, 6 * 3600 * 1000);
    if (t.unref) t.unref();
  }
});
