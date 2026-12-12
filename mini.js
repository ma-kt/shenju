"use strict";

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const SESSION_TTL = 12 * 60 * 60 * 1000;
const FACE_THRESHOLD = 0.6;
const FACE_LOCK_HOURS = 24;
const FACE_LOCK_LIMIT = 3;

const SCHOOL_NAME = "广东省汕头市潮阳区贵屿中学 2026-2027学年度 八年级（1）（2）班 道德与法治 网";
const SCHOOL_SHORT = "贵屿中学 道德与法治";

const CLASSES = [
  { id: "82", label: "八年级（2）班", reserved: false },
  { id: "81", label: "八年级（1）班", reserved: true }
];

const STUDENTS = [
  [8, "陈欣彤"], [10, "陈梓健"], [13, "陈梓涛"], [14, "陈欣如"], [15, "马梓阳"],
  [17, "马浩腾"], [18, "陈鑫顺"], [19, "杨佳恩"], [20, "陈炜婷"], [22, "彭凯阳"],
  [24, "陈欣怡"], [25, "陈芷欣"], [26, "陈宝仪"], [27, "陈元淏"], [28, "陈耿涛"],
  [29, "马梓鑫"], [30, "陈梓鸿"], [31, "陈芷欣"], [32, "陈祥龙"], [34, "马昕彤"],
  [35, "陈妍儿"], [36, "陈可儿"], [37, "杨再勇"], [38, "陈梓曈"], [39, "杨佳儿"],
  [40, "陈桂欣"], [41, "彭栋"], [42, "卢泽楷"], [43, "庄文森"], [44, "卢绵铧"],
  [45, "刚恩慧"], [46, "彭雅雯"], [47, "卢杰鑫"], [48, "陈昱丞"], [49, "陈桐欣"],
  [50, "杨若锜"], [51, "陈梓坚"], [52, "陈宇欣"], [53, "陈嘉欣"], [54, "杨鑫"],
  [55, "陈家宇"], [56, "庄金平"], [57, "陈妍彤"], [58, "陈伊涵"], [59, "陈铭锋"],
  [60, "陈钦一"], [61, "苏灿植"], [62, "陈子涵"], [63, "陈俊森"], [64, "庄浩宇"],
  [65, "陈文敏"], [66, "陈森健"], [67, "卢梓键"]
];

const D_LEADERS = [
  [1, "李悦彤"], [2, "庄圳轩"], [3, "陈童欣"], [4, "陈一宁"], [5, "代淑慧"],
  [6, "陈焕辉"], [7, "陈凌宣"], [11, "庄梓欣"], [12, "卢琳丽"]
];

const C_LEADERS = [
  [16, "庄梓彤"], [21, "陈凯欣"], [23, "庄欣欣"], [33, "陈梓杰"]
];

const B_LEADERS = [];

const A_LEADER = [9, "马楷桐"];

const RECITE_TASKS = [
  ["第一单元 · 第1课 踏上强国之路", "2026-12-05"],
  ["第一单元 · 第2课 创新驱动发展", "2026-12-19"],
  ["第二单元 · 第3课 追求民主价值", "2027-01-09"],
  ["第二单元 · 第4课 建设法治中国", "2027-01-23"],
  ["第三单元 · 第5课 守望精神家园", "2027-03-06"],
  ["第三单元 · 第6课 建设美丽中国", "2027-03-20"],
  ["第四单元 · 第7课 中华一家亲", "2027-04-10"],
  ["第四单元 · 第8课 中国人 中国梦", "2027-04-24"]
];

const ROLE_LABEL = {
  student: "普通学生",
  groupleaderc: "收发作业组长",
  groupleaderd: "听背诵组长",
  groupleaderb: "预留组长",
  representative: "课代表"
};

const ROLE_BADGE = {
  student: "学生",
  groupleaderc: "C类",
  groupleaderd: "D类",
  groupleaderb: "B类",
  representative: "A类"
};

const STAFF_ROLE_CODE = { A: "representative", B: "groupleaderb", C: "groupleaderc", D: "groupleaderd" };

let ctx = null;
let S = null;

function init(c) {
  ctx = c;
  S = ensureStore();
}

function save() {
  ctx.save();
}

function ensureStore() {
  const d = ctx.getDb();
  if (!d.mini) d.mini = {};
  const s = d.mini;
  const base = {
    accounts: [], sessions: {}, assignments: [], submissions: [], tasks: [],
    progress: [], announcements: [], violations: [], recordings: [],
    logs: [], notifications: [], faceLogs: [], locks: {}, seeded: false,
    faceKey: "", lastReminder: ""
  };
  Object.keys(base).forEach(function (k) {
    if (s[k] === undefined) s[k] = base[k];
  });
  if (!s.faceKey) s.faceKey = crypto.randomBytes(32).toString("hex");
  if (!s.seeded) {
    seed(s);
    s.seeded = true;
    save();
  }
  return s;
}

function seed(s) {
  D_LEADERS.forEach(function (row, i) {
    s.accounts.push(staffAccount(row[0], row[1], "groupleaderd", "D" + (i + 1)));
  });
  C_LEADERS.forEach(function (row, i) {
    s.accounts.push(staffAccount(row[0], row[1], "groupleaderc", "C" + (i + 1)));
  });
  s.accounts.push(staffAccount(A_LEADER[0], A_LEADER[1], "representative", reciteGroupOf(A_LEADER[0])));
  RECITE_TASKS.forEach(function (t, i) {
    s.tasks.push({ id: "t" + (i + 1), title: t[0], deadline: t[1], order: i + 1 });
  });
}

function staffAccount(no, name, role, groupId) {
  const salt = crypto.randomBytes(16).toString("hex");
  const acc = {
    id: "m" + crypto.randomBytes(9).toString("hex"),
    studentNo: String(no),
    name: name,
    role: role,
    groupId: groupId,
    classId: "82",
    faceEnrolled: false,
    faceCipher: "",
    registered: true,
    passwordSalt: salt,
    passwordHash: hashPass("123456", salt),
    createdAt: Date.now()
  };
  if (role === "groupleaderc") acc.homeworkGroup = groupId;
  if (role === "groupleaderd") acc.homeworkGroup = homeworkGroupOf(no);
  return acc;
}

function hashPass(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

function verifyPass(acc, password) {
  try {
    const hash = hashPass(String(password), acc.passwordSalt);
    return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(acc.passwordHash, "hex"));
  } catch (e) {
    return false;
  }
}

function reciteGroupOf(no) {
  return "D" + ((Number(no) - 1) % 9 + 1);
}

function homeworkGroupOf(no) {
  return "C" + ((Number(no) - 1) % 4 + 1);
}

function groupLabel(groupId) {
  if (!groupId) return "";
  const n = Number(String(groupId).slice(1));
  const t = groupId.charAt(0);
  if (t === "D") return "背诵第 " + n + " 组";
  if (t === "C") return "作业第 " + n + " 组";
  if (t === "B") return "预留第 " + n + " 组";
  return groupId;
}

/* ---------- 人脸特征向量加密存储 ---------- */

function faceKeyBuf() {
  if (!S.faceKey) S.faceKey = crypto.randomBytes(32).toString("hex");
  return Buffer.from(S.faceKey, "hex");
}

function encVector(vec) {
  const plain = vec.map(function (x) { return Math.max(0, Math.min(255, Math.round(x * 255))); }).join(",");
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", faceKeyBuf(), iv);
  const body = Buffer.concat([cipher.update(Buffer.from(plain, "utf8")), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64");
}

function decVector(cipherText) {
  try {
    const buf = Buffer.from(cipherText, "base64");
    const iv = buf.slice(0, 12);
    const tag = buf.slice(12, 28);
    const body = buf.slice(28);
    const decipher = crypto.createDecipheriv("aes-256-gcm", faceKeyBuf(), iv);
    decipher.setAuthTag(tag);
    const plain = Buffer.concat([decipher.update(body), decipher.final()]).toString("utf8");
    return plain.split(",").map(Number);
  } catch (e) {
    return null;
  }
}

function normalizeVector(raw) {
  if (!Array.isArray(raw)) return null;
  const vec = raw.slice(0, 256).map(function (x) { return Number(x); });
  if (!vec.length || vec.some(function (x) { return !isFinite(x); })) return null;
  return vec.map(function (x) { return Math.max(0, Math.min(1, x)); });
}

function cosine(a, b) {
  if (!a || !b) return 0;
  const n = Math.min(a.length, b.length);
  const ma = a.slice(0, n).reduce(function (p, c) { return p + c; }, 0) / n;
  const mb = b.slice(0, n).reduce(function (p, c) { return p + c; }, 0) / n;
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < n; i++) {
    const x = a[i] - ma;
    const y = b[i] - mb;
    dot += x * y;
    na += x * x;
    nb += y * y;
  }
  if (!na || !nb) return 0;
  return dot / Math.sqrt(na * nb);
}

/* ---------- 通用工具 ---------- */

function readBody(req, limit) {
  return new Promise(function (resolve) {
    let raw = "";
    let size = 0;
    req.on("data", function (chunk) {
      size += chunk.length;
      if (size > (limit || 512 * 1024)) {
        req.destroy();
        resolve({});
        return;
      }
      raw += chunk;
    });
    req.on("end", function () {
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); } catch (e) { resolve({}); }
    });
    req.on("error", function () { resolve({}); });
  });
}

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

function accountByNo(no) {
  return S.accounts.find(function (a) { return a.studentNo === String(no); }) || null;
}

function accountById(id) {
  return S.accounts.find(function (a) { return a.id === id; }) || null;
}

function membersOf(groupId) {
  return S.accounts.filter(function (a) {
    return a.role === "student" && a.groupId === groupId;
  }).sort(function (x, y) { return Number(x.studentNo) - Number(y.studentNo); });
}

function homeworkMembersOf(groupId) {
  return S.accounts.filter(function (a) {
    return a.role === "student" && (a.homeworkGroup || homeworkGroupOf(a.studentNo)) === groupId;
  }).sort(function (x, y) { return Number(x.studentNo) - Number(y.studentNo); });
}

function studentsAll() {
  return S.accounts.filter(function (a) { return a.role === "student"; });
}

function publicAccount(a) {
  if (!a) return null;
  return {
    id: a.id,
    studentNo: a.studentNo,
    name: a.name,
    role: a.role,
    roleLabel: ROLE_LABEL[a.role] || a.role,
    roleBadge: ROLE_BADGE[a.role] || "",
    classId: a.classId || "82",
    classLabel: classLabelOf(a.classId || "82"),
    groupId: a.groupId,
    groupLabel: groupLabel(a.groupId),
    homeworkGroupId: a.homeworkGroup || homeworkGroupOf(a.studentNo),
    homeworkGroupLabel: groupLabel(a.homeworkGroup || homeworkGroupOf(a.studentNo)),
    faceEnrolled: !!a.faceEnrolled,
    frozen: a.frozenUntil && a.frozenUntil > Date.now()
  };
}

function classLabelOf(id) {
  const c = CLASSES.find(function (x) { return x.id === id; });
  return c ? c.label : "八年级（2）班";
}

function sessionOf(req) {
  const sid = parseCookies(req).mini_sid;
  if (!sid) return null;
  const s = S.sessions[sid];
  if (!s) return null;
  if (s.expires < Date.now()) {
    delete S.sessions[sid];
    save();
    return null;
  }
  const acc = accountById(s.accountId);
  if (!acc) return null;
  return { sid: sid, account: acc };
}

function createSession(acc) {
  const sid = "ms" + crypto.randomBytes(12).toString("hex");
  S.sessions[sid] = { accountId: acc.id, expires: Date.now() + SESSION_TTL };
  save();
  return sid;
}

function cookieFor(sid, clear) {
  if (clear) return "mini_sid=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0";
  return "mini_sid=" + sid + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" + Math.floor(SESSION_TTL / 1000);
}

function uid(prefix) {
  return prefix + crypto.randomBytes(9).toString("hex");
}

function notify(accountIds, type, title, content) {
  (accountIds || []).forEach(function (accId) {
    if (!accId) return;
    S.notifications.push({
      id: uid("n"),
      accountId: accId,
      type: type,
      title: title,
      content: content,
      isRead: false,
      isHandled: false,
      createdAt: Date.now()
    });
  });
  save();
}

function notifyGroup(groupId, type, title, content) {
  notify(membersOf(groupId).map(function (a) { return a.id; }), type, title, content);
}

function notifyAllStudents(type, title, content) {
  notify(studentsAll().map(function (a) { return a.id; }), type, title, content);
}

function leaderOfGroup(groupId) {
  return S.accounts.find(function (a) {
    return (a.role === "groupleaderd" || a.role === "representative") && a.groupId === groupId;
  }) || null;
}

function faceLockKey(acc) {
  return acc.id;
}

function faceLocked(acc) {
  const l = S.locks[faceLockKey(acc)];
  return !!(l && l.lockedUntil && l.lockedUntil > Date.now());
}

function faceFail(acc, res) {
  const key = faceLockKey(acc);
  const l = S.locks[key] || { count: 0, lockedUntil: 0 };
  l.count += 1;
  if (l.count >= FACE_LOCK_LIMIT) {
    l.lockedUntil = Date.now() + FACE_LOCK_HOURS * 60 * 60 * 1000;
    l.count = 0;
  }
  S.locks[key] = l;
  save();
  if (l.lockedUntil && l.lockedUntil > Date.now()) {
    return ctx.fail(res, "人脸连续 3 次不匹配，找回功能已锁定 24 小时，请联系教师人工处理", 403);
  }
  return ctx.fail(res, "人脸比对未通过，请正对镜头重试（" + l.count + "/3）", 403);
}

function faceOk(acc) {
  const key = faceLockKey(acc);
  delete S.locks[key];
  save();
}

function faceLog(acc, actionType, result) {
  S.faceLogs.push({
    id: uid("f"),
    accountId: acc ? acc.id : "",
    actionType: actionType,
    verifiedAt: Date.now(),
    result: result
  });
  save();
}

function matchFace(acc, vector) {
  const stored = decVector(acc.faceCipher || "");
  if (!stored) return false;
  return cosine(stored, vector) >= FACE_THRESHOLD;
}

function requireLogin(req, res) {
  const s = sessionOf(req);
  if (!s) {
    ctx.fail(res, "登录已失效，请重新登录", 401);
    return null;
  }
  return s;
}

/* ---------- 数据 DTO ---------- */

function assignmentDto(a, viewer) {
  const mine = S.submissions.filter(function (x) {
    return x.assignmentId === a.id && viewer && x.studentId === viewer.id;
  })[0];
  const unsub = S.submissions.filter(function (x) {
    return x.assignmentId === a.id && x.status === "unsubmitted" && x.reviewStatus === "approved";
  });
  return {
    id: a.id,
    title: a.title,
    content: a.content || "",
    deadline: a.deadline || "",
    publishedBy: a.publishedBy,
    publishedByName: a.publishedByName || "",
    createdAt: a.createdAt,
    myStatus: mine ? mine.status : "none",
    myReview: mine ? mine.reviewStatus : "none",
    classUnsubmitted: unsub.length
  };
}

function taskDto(t) {
  return { id: t.id, title: t.title, deadline: t.deadline, order: t.order };
}

function progressDto(p, viewerId) {
  const stu = accountById(p.studentId);
  const task = S.tasks.find(function (t) { return t.id === p.taskId; });
  const leader = p.submittedBy ? accountById(p.submittedBy) : null;
  return {
    id: p.id,
    taskId: p.taskId,
    taskTitle: task ? task.title : "",
    studentId: p.studentId,
    studentName: stu ? stu.name : "",
    studentNo: stu ? stu.studentNo : "",
    status: p.status,
    completedAt: p.completedAt || "",
    note: p.note || "",
    submittedBy: p.submittedBy || "",
    submittedByName: leader ? leader.name : "",
    reviewStatus: p.reviewStatus,
    rejectReason: p.rejectReason || "",
    spotcheckFailCount: p.spotcheckFailCount || 0,
    penaltyLevel: p.penaltyLevel || "none",
    penaltyStartDate: p.penaltyStartDate || "",
    penaltyEndDate: p.penaltyEndDate || "",
    supervisionStatus: p.supervisionStatus || "",
    isMine: viewerId ? p.studentId === viewerId : false
  };
}

function announcementDto(a) {
  return {
    id: a.id,
    type: a.type,
    title: a.title,
    content: a.content,
    publishedBy: a.publishedBy,
    publishedByName: a.publishedByName,
    providers: a.providers || [],
    createdAt: a.createdAt
  };
}

function notificationDto(n) {
  return {
    id: n.id,
    type: n.type,
    title: n.title,
    content: n.content,
    isRead: !!n.isRead,
    isHandled: !!n.isHandled,
    createdAt: n.createdAt
  };
}

function statusLabel(s) {
  return {
    notstarted: "未开始",
    inprogress: "进行中",
    completed: "已完成",
    resubmitted: "已补背",
    draft: "草稿",
    pendingreview: "待审核",
    approved: "已通过",
    rejected: "已撤回"
  }[s] || s;
}

/* ---------- 每日提醒 ---------- */

function todayKey() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function maybeDailyReminder() {
  const key = todayKey();
  if (S.lastReminder === key) return;
  S.lastReminder = key;
  studentsAll().forEach(function (stu) {
    const unsub = S.submissions.filter(function (x) {
      return x.studentId === stu.id && x.status === "unsubmitted" && x.reviewStatus === "approved";
    });
    if (unsub.length) {
      const a = S.assignments.find(function (x) { return x.id === unsub[0].assignmentId; });
      notify([stu.id], "欠交提醒", "欠交作业提醒", "你共有 " + unsub.length + " 项作业被标记为未交" + (a ? "（" + a.title + "）" : "") + "，请尽快补交。");
    }
    const unrecite = S.progress.filter(function (x) {
      return x.studentId === stu.id && (x.status === "notstarted" || x.status === "inprogress") && x.reviewStatus === "approved";
    });
    if (unrecite.length) {
      notify([stu.id], "未背提醒", "背诵进度提醒", "你有 " + unrecite.length + " 个背诵任务尚未完成，请及时向听背诵组长提交。");
    }
  });
  save();
}

/* ---------- 接口处理 ---------- */

async function handle(req, res, pathname) {
  const method = req.method;

  if (pathname === "/api/mini/roster" && method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const kind = String(q.get("kind") || "");
    const roleCode = String(q.get("role") || "D").toUpperCase();
    if (kind === "classes") {
      return ctx.sendJson(res, 200, {
        list: CLASSES.map(function (c) {
          const count = studentsAll().filter(function (a) { return (a.classId || "82") === c.id; }).length;
          return { id: c.id, label: c.label, reserved: c.reserved, registered: count };
        })
      });
    }
    if (kind === "students-unregistered") {
      const classId = String(q.get("class") || "82");
      const cls = CLASSES.find(function (c) { return c.id === classId; });
      if (cls && cls.reserved) return ctx.sendJson(res, 200, { list: [], total: 0, remaining: 0, reserved: true, classLabel: cls.label });
      const taken = studentsAll().map(function (a) { return a.studentNo; });
      const list = STUDENTS.filter(function (row) { return taken.indexOf(String(row[0])) < 0; })
        .map(function (row) { return { studentNo: String(row[0]), name: row[1] }; });
      return ctx.sendJson(res, 200, {
        list: list, total: STUDENTS.length, remaining: list.length,
        reserved: false, classLabel: classLabelOf(classId)
      });
    }
    if (kind === "students-registered") {
      const list = studentsAll().sort(function (x, y) { return Number(x.studentNo) - Number(y.studentNo); })
        .map(function (a) {
          return { studentNo: a.studentNo, name: a.name, classId: a.classId || "82", classLabel: classLabelOf(a.classId || "82") };
        });
      return ctx.sendJson(res, 200, { list: list });
    }
    if (kind === "staff") {
      const role = STAFF_ROLE_CODE[roleCode] || "groupleaderd";
      const list = S.accounts.filter(function (a) { return a.role === role; })
        .sort(function (x, y) { return Number(x.studentNo) - Number(y.studentNo); })
        .map(function (a) { return { studentNo: a.studentNo, name: a.name, faceEnrolled: !!a.faceEnrolled }; });
      return ctx.sendJson(res, 200, {
        list: list, role: role, roleCode: roleCode,
        roleLabel: ROLE_LABEL[role], roleBadge: ROLE_BADGE[role],
        reserved: list.length === 0
      });
    }
    return ctx.fail(res, "未知名单类型", 400);
  }

  if (pathname === "/api/mini/register" && method === "POST") {
    const body = await readBody(req);
    const studentNo = String(body.studentNo || "").trim();
    const name = String(body.name || "").trim();
    const password = String(body.password || "");
    const classId = String(body.classId || "82");
    const cls = CLASSES.find(function (c) { return c.id === classId; });
    if (cls && cls.reserved) return ctx.fail(res, cls.label + "名单尚未导入，暂不可注册", 400);
    const whitelist = STUDENTS.find(function (row) { return String(row[0]) === studentNo; });
    if (!whitelist || whitelist[1] !== name) {
      return ctx.fail(res, "学号或姓名不在名单内，请核对", 400);
    }
    if (accountByNo(studentNo)) return ctx.fail(res, "该学号已注册，请直接登录", 400);
    if (password.length < 6) return ctx.fail(res, "密码不少于 6 位", 400);
    const salt = crypto.randomBytes(16).toString("hex");
    const acc = {
      id: "m" + crypto.randomBytes(9).toString("hex"),
      studentNo: studentNo,
      name: name,
      role: "student",
      groupId: reciteGroupOf(studentNo),
      homeworkGroup: homeworkGroupOf(studentNo),
      classId: classId,
      faceEnrolled: false,
      faceCipher: "",
      registered: true,
      passwordSalt: salt,
      passwordHash: hashPass(password, salt),
      createdAt: Date.now()
    };
    S.accounts.push(acc);
    save();
    return ctx.sendJson(res, 200, { ok: true, studentNo: studentNo, name: name });
  }

  if (pathname === "/api/mini/login" && method === "POST") {
    const body = await readBody(req);
    const studentNo = String(body.studentNo || "").trim();
    const password = String(body.password || "");
    const acc = accountByNo(studentNo);
    if (!acc || acc.role !== "student") return ctx.fail(res, "该学号尚未注册，请先注册", 401);
    if (!verifyPass(acc, password)) return ctx.fail(res, "学号或密码不正确", 401);
    const sid = createSession(acc);
    res.setHeader("Set-Cookie", cookieFor(sid, false));
    maybeDailyReminder();
    return ctx.sendJson(res, 200, { account: publicAccount(acc), token: sid });
  }

  if (pathname === "/api/mini/staff-login" && method === "POST") {
    const body = await readBody(req);
    const roleCode = String(body.roleCode || "D").toUpperCase();
    const studentNo = String(body.studentNo || "").trim();
    const password = String(body.password || "");
    const vector = normalizeVector(body.faceVector);
    const role = STAFF_ROLE_CODE[roleCode];
    if (!role) return ctx.fail(res, "身份不合法", 400);
    const acc = accountByNo(studentNo);
    if (!acc || acc.role !== role) return ctx.fail(res, "该学号不属于所选身份", 401);
    if (acc.frozenUntil && acc.frozenUntil > Date.now()) {
      return ctx.fail(res, "账号处于处罚冻结期，暂不可登录后台", 403);
    }
    if (!verifyPass(acc, password)) return ctx.fail(res, "学号或密码不正确", 401);
    if (!acc.faceEnrolled) {
      if (!vector) return ctx.sendJson(res, 200, { needFaceEnroll: true, account: publicAccount(acc) });
      acc.faceCipher = encVector(vector);
      acc.faceEnrolled = true;
      faceLog(acc, "enroll", "通过");
      const sid = createSession(acc);
      res.setHeader("Set-Cookie", cookieFor(sid, false));
      return ctx.sendJson(res, 200, { account: publicAccount(acc), token: sid, enrolled: true });
    }
    if (!vector) return ctx.sendJson(res, 200, { needFaceVerify: true, account: publicAccount(acc) });
    if (!matchFace(acc, vector)) {
      faceLog(acc, "login", "失败");
      return ctx.fail(res, "人脸验证未通过，请重试", 401);
    }
    faceLog(acc, "login", "通过");
    faceOk(acc);
    const sid = createSession(acc);
    res.setHeader("Set-Cookie", cookieFor(sid, false));
    return ctx.sendJson(res, 200, { account: publicAccount(acc), token: sid });
  }

  if (pathname === "/api/mini/logout" && method === "POST") {
    const sid = parseCookies(req).mini_sid;
    if (sid && S.sessions[sid]) {
      delete S.sessions[sid];
      save();
    }
    res.setHeader("Set-Cookie", cookieFor("", true));
    return ctx.sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/mini/session" && method === "GET") {
    const s = sessionOf(req);
    return ctx.sendJson(res, 200, { account: s ? publicAccount(s.account) : null });
  }

  if (pathname === "/api/mini/staff-roster" && method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const roleCode = String(q.get("role") || "D").toUpperCase();
    const role = STAFF_ROLE_CODE[roleCode] || "groupleaderd";
    const list = S.accounts.filter(function (a) { return a.role === role; })
      .sort(function (x, y) { return Number(x.studentNo) - Number(y.studentNo); })
      .map(function (a) { return { studentNo: a.studentNo, name: a.name, faceEnrolled: !!a.faceEnrolled }; });
    return ctx.sendJson(res, 200, {
      list: list, roleCode: roleCode, roleLabel: ROLE_LABEL[role],
      roleBadge: ROLE_BADGE[role], reserved: list.length === 0
    });
  }

  if (pathname === "/api/mini/recover/account" && method === "POST") {
    const body = await readBody(req);
    const name = String(body.name || "").trim();
    const tail = String(body.tail || "").trim();
    const list = studentsAll().filter(function (a) {
      return a.name === name && a.studentNo.slice(-2) === tail;
    });
    if (!list.length) return ctx.fail(res, "姓名与学号后两位不匹配", 404);
    return ctx.sendJson(res, 200, {
      list: list.map(function (a) { return { studentNo: a.studentNo, name: a.name }; })
    });
  }

  if (pathname === "/api/mini/recover/password" && method === "POST") {
    const body = await readBody(req);
    const studentNo = String(body.studentNo || "").trim();
    const name = String(body.name || "").trim();
    const newPass = String(body.password || "");
    const acc = accountByNo(studentNo);
    if (!acc || acc.name !== name) return ctx.fail(res, "学号与姓名不匹配", 404);
    if (newPass.length < 6) return ctx.fail(res, "密码不少于 6 位", 400);
    const salt = crypto.randomBytes(16).toString("hex");
    acc.passwordSalt = salt;
    acc.passwordHash = hashPass(newPass, salt);
    save();
    return ctx.sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/mini/staff-recover/account" && method === "POST") {
    const body = await readBody(req);
    const name = String(body.name || "").trim();
    const studentNo = String(body.studentNo || "").trim();
    const vector = normalizeVector(body.faceVector);
    const acc = accountByNo(studentNo);
    if (!acc || acc.role === "student") return ctx.fail(res, "未找到对应课代表/组长账号", 404);
    if (acc.name !== name) return ctx.fail(res, "姓名与学号不匹配", 404);
    if (faceLocked(acc)) return ctx.fail(res, "人脸找回功能已锁定 24 小时，请联系教师处理", 403);
    if (!vector || !matchFace(acc, vector)) {
      faceLog(acc, "recover-account", "失败");
      return faceFail(acc, res);
    }
    faceLog(acc, "recover-account", "通过");
    faceOk(acc);
    return ctx.sendJson(res, 200, {
      studentNo: acc.studentNo,
      name: acc.name,
      roleLabel: ROLE_LABEL[acc.role],
      roleCode: acc.role === "groupleaderd" ? "D" : acc.role === "groupleaderc" ? "C" : acc.role === "groupleaderb" ? "B" : "A",
      roleBadge: ROLE_BADGE[acc.role] || ""
    });
  }

  if (pathname === "/api/mini/staff-recover/password" && method === "POST") {
    const body = await readBody(req);
    const name = String(body.name || "").trim();
    const studentNo = String(body.studentNo || "").trim();
    const newPass = String(body.password || "");
    const vector = normalizeVector(body.faceVector);
    const acc = accountByNo(studentNo);
    if (!acc || acc.role === "student") return ctx.fail(res, "未找到对应课代表/组长账号", 404);
    if (acc.name !== name) return ctx.fail(res, "姓名与学号不匹配", 404);
    if (newPass.length < 6) return ctx.fail(res, "密码不少于 6 位", 400);
    if (faceLocked(acc)) return ctx.fail(res, "人脸找回功能已锁定 24 小时，请联系教师处理", 403);
    if (!vector || !matchFace(acc, vector)) {
      faceLog(acc, "recover-password", "失败");
      return faceFail(acc, res);
    }
    faceLog(acc, "recover-password", "通过");
    faceOk(acc);
    const salt = crypto.randomBytes(16).toString("hex");
    acc.passwordSalt = salt;
    acc.passwordHash = hashPass(newPass, salt);
    save();
    return ctx.sendJson(res, 200, { ok: true });
  }

  return handleAuthed(req, res, pathname, method);
}

function logBehav(session, page, actionType, target, summary, faceResult) {
  if (!session) return;
  const acc = session.account;
  S.logs.push({
    id: uid("bl"),
    sessionId: session.sid,
    timestamp: Date.now(),
    accountId: acc.id,
    studentNo: acc.studentNo,
    name: acc.name,
    role: acc.role,
    roleLabel: ROLE_LABEL[acc.role] || acc.role,
    page: page || "",
    actionType: actionType,
    target: target || "",
    summary: summary || "",
    faceResult: faceResult || "未触发",
    mp4Url: "/api/mini/recording/" + session.sid,
    seekTime: 0
  });
  save();
}

function requireStaff(session, res, roles) {
  if (!session) return false;
  if (session.account.role === "student") {
    ctx.fail(res, "无权限访问该后台", 403);
    return false;
  }
  if (roles && roles.indexOf(session.account.role) < 0) {
    ctx.fail(res, "无权限访问该后台", 403);
    return false;
  }
  if (session.account.frozenUntil && session.account.frozenUntil > Date.now()) {
    ctx.fail(res, "账号处于处罚冻结期，权限已冻结", 403);
    return false;
  }
  return true;
}

async function handleAuthed(req, res, pathname, method) {
  const session = sessionOf(req);
  const acc = session ? session.account : null;

  if (pathname === "/api/mini/student/home" && method === "GET") {
    if (!acc || acc.role !== "student") return ctx.fail(res, "未登录", 401);
    maybeDailyReminder();
    const assignments = S.assignments.slice().reverse().map(function (a) { return assignmentDto(a, acc); });
    const progresses = S.progress.filter(function (p) {
      return p.studentId === acc.id && p.reviewStatus === "approved";
    }).map(function (p) { return progressDto(p, acc.id); });
    const tasks = S.tasks.map(taskDto);
    const anns = S.announcements.slice().reverse().slice(0, 8).map(announcementDto);
    const unread = S.notifications.filter(function (n) { return n.accountId === acc.id && !n.isRead; }).length;
    return ctx.sendJson(res, 200, {
      account: publicAccount(acc),
      assignments: assignments,
      progresses: progresses,
      tasks: tasks,
      announcements: anns,
      unread: unread
    });
  }

  if (pathname === "/api/mini/student/announcements" && method === "GET") {
    if (!acc || acc.role !== "student") return ctx.fail(res, "未登录", 401);
    const q = new URL(req.url, "http://localhost").searchParams;
    const type = String(q.get("type") || "");
    const date = String(q.get("date") || "");
    const page = Math.max(1, Number(q.get("page") || 1));
    const size = 10;
    let list = S.announcements.slice().reverse();
    if (type) list = list.filter(function (a) { return a.type === type; });
    if (date) {
      list = list.filter(function (a) {
        const d = new Date(a.createdAt);
        return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()) === date;
      });
    }
    const total = list.length;
    return ctx.sendJson(res, 200, {
      list: list.slice((page - 1) * size, page * size).map(announcementDto),
      total: total, page: page, size: size
    });
  }

  if (pathname === "/api/mini/notifications" && method === "GET") {
    if (!acc) return ctx.fail(res, "未登录", 401);
    const q = new URL(req.url, "http://localhost").searchParams;
    const status = String(q.get("status") || "");
    const type = String(q.get("type") || "");
    let list = S.notifications.filter(function (n) { return n.accountId === acc.id; }).slice().reverse();
    if (status === "unread") list = list.filter(function (n) { return !n.isRead; });
    else if (status === "read") list = list.filter(function (n) { return n.isRead && !n.isHandled; });
    else if (status === "handled") list = list.filter(function (n) { return n.isHandled; });
    if (type) list = list.filter(function (n) { return n.type === type; });
    const unread = S.notifications.filter(function (n) { return n.accountId === acc.id && !n.isRead; }).length;
    return ctx.sendJson(res, 200, { list: list.map(notificationDto), unread: unread });
  }

  if (pathname === "/api/mini/notifications/read" && method === "POST") {
    if (!acc) return ctx.fail(res, "未登录", 401);
    const body = await readBody(req);
    const ids = Array.isArray(body.ids) ? body.ids : null;
    S.notifications.forEach(function (n) {
      if (n.accountId !== acc.id) return;
      if (!ids || ids.indexOf(n.id) >= 0) n.isRead = true;
    });
    save();
    logBehav(session, "通知中心", "notificationread", "通知", ids ? "标记 " + ids.length + " 条已读" : "全部标为已读");
    return ctx.sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/mini/notifications/handle" && method === "POST") {
    if (!acc) return ctx.fail(res, "未登录", 401);
    const body = await readBody(req);
    const n = S.notifications.find(function (x) { return x.id === body.id && x.accountId === acc.id; });
    if (!n) return ctx.fail(res, "通知不存在", 404);
    n.isRead = true;
    n.isHandled = true;
    save();
    logBehav(session, "通知中心", "click", "通知", "标记已处理：" + n.title);
    return ctx.sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/mini/notifications/clear-read" && method === "POST") {
    if (!acc) return ctx.fail(res, "未登录", 401);
    S.notifications = S.notifications.filter(function (n) {
      return !(n.accountId === acc.id && n.isRead);
    });
    save();
    return ctx.sendJson(res, 200, { ok: true });
  }

  return handleStaff(req, res, pathname, method, session);
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

/* ---------- 后台 ---------- */

async function handleStaff(req, res, pathname, method, session) {
  if (!session) return ctx.fail(res, "登录已失效，请重新登录", 401);
  const acc = session.account;

  if (pathname === "/api/mini/staff/bootstrap" && method === "GET") {
    const role = acc.role;
    if (role === "student") return ctx.fail(res, "无权限", 403);
    const myGroup = acc.groupId;
    const myMembers = role === "groupleaderc" ? homeworkMembersOf(myGroup) : membersOf(myGroup);
    const overview = {
      account: publicAccount(acc),
      pendingReview: S.submissions.filter(function (x) { return x.reviewStatus === "pendingreview"; }).length +
        S.progress.filter(function (x) { return x.reviewStatus === "pendingreview"; }).length,
      myGroupMembers: myMembers.length,
      assignments: S.assignments.length,
      announcements: S.announcements.length,
      violations: S.violations.length,
      frozen: !!(acc.frozenUntil && acc.frozenUntil > Date.now()),
      reserved: role === "groupleaderb"
    };
    return ctx.sendJson(res, 200, {
      overview: overview,
      assignments: S.assignments.slice().reverse().map(function (a) {
        return { id: a.id, title: a.title, content: a.content || "", deadline: a.deadline || "", createdAt: a.createdAt, publishedByName: a.publishedByName || "" };
      }),
      tasks: S.tasks.map(taskDto),
      members: myMembers.map(function (m) { return { id: m.id, name: m.name, studentNo: m.studentNo }; }),
      groupLabel: groupLabel(myGroup)
    });
  }

  /* ---------- C 类：收发作业 ---------- */

  if (pathname === "/api/mini/staff/c/list" && method === "GET") {
    if (!requireStaff(session, res, ["groupleaderc"])) return null;
    const q = new URL(req.url, "http://localhost").searchParams;
    const assignmentId = String(q.get("assignmentId") || "");
    const members = homeworkMembersOf(acc.groupId);
    const mine = S.submissions.filter(function (x) {
      return x.assignmentId === assignmentId && x.submittedBy === acc.id;
    });
    return ctx.sendJson(res, 200, {
      assignmentId: assignmentId,
      groupLabel: groupLabel(acc.groupId),
      members: members.map(function (m) {
        const rec = mine.find(function (x) { return x.studentId === m.id; });
        return {
          id: m.id, name: m.name, studentNo: m.studentNo,
          status: rec ? rec.status : "none",
          reviewStatus: rec ? rec.reviewStatus : "none",
          rejectReason: rec ? rec.rejectReason || "" : "",
          submittedAt: rec ? rec.submittedAt : 0,
          makeupAt: rec ? rec.makeupAt || "" : ""
        };
      })
    });
  }

  if (pathname === "/api/mini/staff/c/submit-unsubmitted" && method === "POST") {
    if (!requireStaff(session, res, ["groupleaderc"])) return null;
    const body = await readBody(req);
    const assignmentId = String(body.assignmentId || "");
    const unsubmitted = Array.isArray(body.unsubmitted) ? body.unsubmitted : [];
    const vector = normalizeVector(body.faceVector);
    const assignment = S.assignments.find(function (a) { return a.id === assignmentId; });
    if (!assignment) return ctx.fail(res, "作业不存在", 404);
    if (!matchFace(acc, vector)) {
      faceLog(acc, "submit-unsubmitted", "失败");
      logBehav(session, "收发作业", "faceverify", "提交未交名单", "人脸验证失败", "失败");
      return ctx.fail(res, "人脸验证未通过，操作已取消", 403);
    }
    faceLog(acc, "submit-unsubmitted", "通过");
    faceOk(acc);
    const members = homeworkMembersOf(acc.groupId);
    const now = Date.now();
    members.forEach(function (m) {
      let rec = S.submissions.find(function (x) {
        return x.assignmentId === assignmentId && x.studentId === m.id && x.submittedBy === acc.id;
      });
      if (!rec) {
        rec = {
          id: uid("sub"), assignmentId: assignmentId, studentId: m.id,
          status: "submitted", submittedBy: acc.id, submittedAt: now,
          reviewStatus: "pendingreview", reviewedBy: "", reviewedAt: 0, rejectReason: ""
        };
        S.submissions.push(rec);
      }
      if (rec.reviewStatus === "approved" || rec.reviewStatus === "pendingreview") {
        rec.reviewStatus = "pendingreview";
        rec.submittedAt = now;
        rec.rejectReason = "";
        rec.status = unsubmitted.indexOf(m.id) >= 0 ? "unsubmitted" : "submitted";
      }
    });
    save();
    logBehav(session, "收发作业", "submit", "未交名单", "提交未交名单，共 " + unsubmitted.length + " 人", "通过");
    return ctx.sendJson(res, 200, { ok: true, count: unsubmitted.length });
  }

  if (pathname === "/api/mini/staff/c/withdraw-unsubmitted" && method === "POST") {
    if (!requireStaff(session, res, ["groupleaderc"])) return null;
    const body = await readBody(req);
    const assignmentId = String(body.assignmentId || "");
    const list = S.submissions.filter(function (x) {
      return x.assignmentId === assignmentId && x.submittedBy === acc.id && x.reviewStatus === "pendingreview";
    });
    if (!list.length) return ctx.fail(res, "没有可撤回的提交", 400);
    list.forEach(function (x) {
      x.reviewStatus = "rejected";
      x.rejectReason = "组长主动撤回";
    });
    save();
    logBehav(session, "收发作业", "reject", "未交名单", "撤回提交 " + list.length + " 条");
    return ctx.sendJson(res, 200, { ok: true, count: list.length });
  }

  if (pathname === "/api/mini/staff/c/makeup" && method === "POST") {
    if (!requireStaff(session, res, ["groupleaderc"])) return null;
    const body = await readBody(req);
    const assignmentId = String(body.assignmentId || "");
    const ids = Array.isArray(body.studentIds) ? body.studentIds : [];
    const date = String(body.date || "");
    const vector = normalizeVector(body.faceVector);
    if (!matchFace(acc, vector)) {
      faceLog(acc, "makeup-submit", "失败");
      logBehav(session, "收发作业", "faceverify", "补交登记", "人脸验证失败", "失败");
      return ctx.fail(res, "人脸验证未通过，操作已取消", 403);
    }
    faceLog(acc, "makeup-submit", "通过");
    faceOk(acc);
    const assignment = S.assignments.find(function (a) { return a.id === assignmentId; });
    ids.forEach(function (sid) {
      let rec = S.submissions.find(function (x) {
        return x.assignmentId === assignmentId && x.studentId === sid;
      });
      if (!rec) {
        rec = {
          id: uid("sub"), assignmentId: assignmentId, studentId: sid,
          status: "submitted", submittedBy: acc.id, submittedAt: Date.now(),
          reviewStatus: "pendingreview", reviewedBy: "", reviewedAt: 0, rejectReason: ""
        };
        S.submissions.push(rec);
      }
      rec.status = "submitted";
      rec.makeupAt = date;
      rec.submittedBy = acc.id;
      rec.submittedAt = Date.now();
      rec.reviewStatus = "pendingreview";
      notify([sid], "补交确认", "补交已登记", "你在《" + (assignment ? assignment.title : "作业") + "》的补交已由组长登记，日期 " + date + "。");
    });
    save();
    logBehav(session, "收发作业", "submit", "补交登记", "补交 " + ids.length + " 人，日期 " + date, "通过");
    return ctx.sendJson(res, 200, { ok: true, count: ids.length });
  }

  /* ---------- B 类：预留 ---------- */

  if (pathname === "/api/mini/staff/b/info" && method === "GET") {
    if (!requireStaff(session, res, ["groupleaderb"])) return null;
    return ctx.sendJson(res, 200, {
      reserved: true, roleLabel: ROLE_LABEL.groupleaderb, roleBadge: ROLE_BADGE.groupleaderb,
      message: "B 类后台为预留模块，名单尚未导入，暂不开放业务功能。"
    });
  }

  return handleStaffRest(req, res, pathname, method, session);
}

/* ---------- D 类：听背诵 / A 类嵌入模块 ---------- */

function reciteMembersOf(session) {
  const acc = session.account;
  if (acc.role === "groupleaderd") return membersOf(acc.groupId);
  if (acc.role === "representative") return membersOf(acc.groupId);
  return [];
}

async function handleStaffRest(req, res, pathname, method, session) {
  const acc = session.account;

  if (pathname === "/api/mini/staff/d/table" && method === "GET") {
    if (!requireStaff(session, res, ["groupleaderd", "representative"])) return null;
    const members = reciteMembersOf(session);
    const tasks = S.tasks.map(taskDto);
    const rows = members.map(function (m) {
      const recs = S.progress.filter(function (p) { return p.studentId === m.id; });
      const cells = tasks.map(function (t) {
        const rec = recs.filter(function (p) { return p.taskId === t.id; })
          .sort(function (x, y) { return y.updatedAt - x.updatedAt; })[0];
        return {
          taskId: t.id,
          progressId: rec ? rec.id : "",
          status: rec ? rec.status : "notstarted",
          statusLabel: statusLabel(rec ? rec.status : "notstarted"),
          completedAt: rec ? rec.completedAt || "" : "",
          reviewStatus: rec ? rec.reviewStatus : "none",
          reviewLabel: rec ? statusLabel(rec.reviewStatus) : "",
          rejectReason: rec ? rec.rejectReason || "" : "",
          note: rec ? rec.note || "" : ""
        };
      });
      const fails = S.progress.filter(function (p) { return p.studentId === m.id && (p.spotcheckFailCount || 0) >= 2; })
        .sort(function (x, y) { return (y.spotcheckFailCount || 0) - (x.spotcheckFailCount || 0); })[0];
      return {
        id: m.id, name: m.name, studentNo: m.studentNo,
        cells: cells,
        supervision: fails ? {
          active: true,
          failCount: fails.spotcheckFailCount,
          level: fails.penaltyLevel || "none",
          taskTitle: (S.tasks.find(function (t) { return t.id === fails.taskId; }) || {}).title || "",
          startDate: fails.penaltyStartDate || "",
          endDate: fails.penaltyEndDate || "",
          status: fails.supervisionStatus || "监督中"
        } : { active: false }
      };
    });
    return ctx.sendJson(res, 200, {
      groupLabel: groupLabel(acc.groupId),
      tasks: tasks,
      rows: rows,
      drafts: S.progress.filter(function (p) {
        return p.submittedBy === acc.id && p.reviewStatus === "draft";
      }).map(function (p) { return progressDto(p, null); })
    });
  }

  if (pathname === "/api/mini/staff/d/draft" && method === "POST") {
    if (!requireStaff(session, res, ["groupleaderd", "representative"])) return null;
    const body = await readBody(req);
    const studentId = String(body.studentId || "");
    const taskId = String(body.taskId || "");
    const completedAt = String(body.completedAt || "");
    const note = String(body.note || "");
    const status = String(body.status || "completed");
    const member = membersOf(acc.groupId).find(function (m) { return m.id === studentId; });
    if (!member) return ctx.fail(res, "该成员不在本组", 403);
    const task = S.tasks.find(function (t) { return t.id === taskId; });
    if (!task) return ctx.fail(res, "背诵任务不存在", 404);
    let rec = S.progress.filter(function (p) {
      return p.studentId === studentId && p.taskId === taskId;
    }).sort(function (x, y) { return y.updatedAt - x.updatedAt; })[0];
    if (!rec) {
      rec = {
        id: uid("p"), taskId: taskId, studentId: studentId, status: status,
        completedAt: completedAt, submittedBy: acc.id, reviewStatus: "draft",
        spotcheckFailCount: 0, penaltyLevel: "none", updatedAt: Date.now()
      };
      S.progress.push(rec);
    } else {
      rec.status = status;
      rec.completedAt = completedAt;
      rec.note = note;
      rec.submittedBy = acc.id;
      rec.reviewStatus = "draft";
      rec.rejectReason = "";
      rec.updatedAt = Date.now();
    }
    save();
    logBehav(session, "背诵进度表", "input", member.name + " · " + task.title, "写入草稿箱：" + statusLabel(status));
    return ctx.sendJson(res, 200, { ok: true, id: rec.id });
  }

  if (pathname === "/api/mini/staff/d/draft-delete" && method === "POST") {
    if (!requireStaff(session, res, ["groupleaderd", "representative"])) return null;
    const body = await readBody(req);
    const ids = Array.isArray(body.ids) ? body.ids : [];
    S.progress = S.progress.filter(function (p) {
      return !(ids.indexOf(p.id) >= 0 && p.reviewStatus === "draft" && p.submittedBy === acc.id);
    });
    save();
    return ctx.sendJson(res, 200, { ok: true, count: ids.length });
  }

  if (pathname === "/api/mini/staff/d/submit" && method === "POST") {
    if (!requireStaff(session, res, ["groupleaderd", "representative"])) return null;
    const body = await readBody(req);
    const ids = Array.isArray(body.ids) ? body.ids : [];
    const vector = normalizeVector(body.faceVector);
    const confirmed = !!body.confirmed;
    if (!confirmed) return ctx.fail(res, "请勾选确认提交声明", 400);
    if (!ids.length) return ctx.fail(res, "请选择要提交的条目", 400);
    if (!matchFace(acc, vector)) {
      faceLog(acc, "recite-submit", "失败");
      logBehav(session, "背诵进度表", "faceverify", "批量提交", "人脸验证失败", "失败");
      return ctx.fail(res, "人脸验证未通过，操作已取消", 403);
    }
    faceLog(acc, "recite-submit", "通过");
    faceOk(acc);
    const targets = S.progress.filter(function (p) {
      return ids.indexOf(p.id) >= 0 && p.reviewStatus === "draft" && p.submittedBy === acc.id;
    });
    if (!targets.length) return ctx.fail(res, "没有可提交的草稿", 400);
    targets.forEach(function (p) {
      p.reviewStatus = "pendingreview";
      p.submittedAt = Date.now();
      p.updatedAt = Date.now();
    });
    save();
    logBehav(session, "背诵进度表", "submit", "批量提交", "提交 " + targets.length + " 条背诵记录", "通过");
    const rep = S.accounts.find(function (a) { return a.role === "representative"; });
    if (rep && rep.id !== acc.id) {
      notify([rep.id], "背诵公告", "新的背诵提交待审核", acc.name + "（" + ROLE_LABEL[acc.role] + "）提交了 " + targets.length + " 条背诵记录，请审核。");
    }
    return ctx.sendJson(res, 200, { ok: true, count: targets.length });
  }

  if (pathname === "/api/mini/staff/d/withdraw" && method === "POST") {
    if (!requireStaff(session, res, ["groupleaderd", "representative"])) return null;
    const body = await readBody(req);
    const ids = Array.isArray(body.ids) ? body.ids : [];
    const list = S.progress.filter(function (p) {
      return ids.indexOf(p.id) >= 0 && p.reviewStatus === "pendingreview" && p.submittedBy === acc.id;
    });
    list.forEach(function (p) {
      p.reviewStatus = "draft";
      p.updatedAt = Date.now();
    });
    save();
    logBehav(session, "背诵进度表", "reject", "撤回", "撤回 " + list.length + " 条待审核记录");
    return ctx.sendJson(res, 200, { ok: true, count: list.length });
  }

  if (pathname === "/api/mini/staff/d/supervise" && method === "POST") {
    if (!requireStaff(session, res, ["groupleaderd", "representative"])) return null;
    const body = await readBody(req);
    const studentId = String(body.studentId || "");
    const taskId = String(body.taskId || "");
    const action = String(body.action || "confirm");
    const vector = normalizeVector(body.faceVector);
    const member = membersOf(acc.groupId).find(function (m) { return m.id === studentId; });
    if (!member) return ctx.fail(res, "该成员不在本组", 403);
    if (!matchFace(acc, vector)) {
      faceLog(acc, action === "report" ? "report-cheat" : "supervise-confirm", "失败");
      logBehav(session, "监督被处罚成员", "faceverify", member.name, "人脸验证失败", "失败");
      return ctx.fail(res, "人脸验证未通过，操作已取消", 403);
    }
    faceLog(acc, action === "report" ? "report-cheat" : "supervise-confirm", "通过");
    faceOk(acc);
    if (action === "report") {
      S.violations.push({
        id: uid("v"), leaderId: studentId, leaderType: "student", incidentDate: todayKey(),
        violationType: "协助应付", evidence: String(body.note || ""),
        penaltyLevel: "首次", actionTaken: "组长举报作弊，待课代表核实",
        reportedToTeacher: false, teacherName: "", resolvedAt: 0,
        reportedBy: acc.id, createdAt: Date.now()
      });
      const rep = S.accounts.find(function (a) { return a.role === "representative"; });
      if (rep) notify([rep.id], "处罚通知", "作弊举报", acc.name + " 举报 " + member.name + " 在背诵监督中作弊，请核实。");
      notify([member.id], "处罚通知", "作弊举报", "你在背诵监督中被举报存在作弊行为，课代表将核实处理。");
      save();
      logBehav(session, "监督被处罚成员", "report", member.name, "举报作弊", "通过");
      return ctx.sendJson(res, 200, { ok: true });
    }
    const rec = S.progress.filter(function (p) {
      return p.studentId === studentId && (!taskId || p.taskId === taskId);
    }).sort(function (x, y) { return y.updatedAt - x.updatedAt; })[0];
    if (rec) {
      rec.supervisionStatus = "已完成";
      rec.supervisedBy = acc.id;
      rec.supervisedAt = Date.now();
      rec.updatedAt = Date.now();
    }
    notify([studentId], "监督完成", "当面背诵确认完成", "你已完成当面背诵给课代表听，组长 " + acc.name + " 已到场确认。");
    save();
    logBehav(session, "监督被处罚成员", "confirm", member.name, "标记已当面背完", "通过");
    return ctx.sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/mini/staff/d/face-check" && method === "POST") {
    if (!requireStaff(session, res, ["groupleaderd", "representative"])) return null;
    const body = await readBody(req);
    const vector = normalizeVector(body.faceVector);
    const action = String(body.action || "generic");
    if (!matchFace(acc, vector)) {
      faceLog(acc, action, "失败");
      logBehav(session, "人脸验证", "faceverify", action, "人脸验证失败", "失败");
      return ctx.fail(res, "人脸验证未通过，操作已取消", 403);
    }
    faceLog(acc, action, "通过");
    faceOk(acc);
    logBehav(session, "人脸验证", "faceverify", action, "人脸验证通过", "通过");
    return ctx.sendJson(res, 200, { ok: true });
  }

  /* ---------- A 类：审核 / 公告 / 抽查 / 组长管理 / 账号 / 录屏 / 日志 ---------- */

  if (pathname === "/api/mini/staff/a/reviews" && method === "GET") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const subs = S.submissions.filter(function (x) { return x.reviewStatus === "pendingreview"; });
    const grouped = {};
    subs.forEach(function (x) {
      const leader = accountById(x.submittedBy);
      const key = x.assignmentId + "|" + x.submittedBy;
      if (!grouped[key]) {
        grouped[key] = {
          assignmentId: x.assignmentId,
          assignmentTitle: (S.assignments.find(function (a) { return a.id === x.assignmentId; }) || {}).title || "",
          leaderId: x.submittedBy,
          leaderName: leader ? leader.name : "",
          groupLabel: leader ? groupLabel(leader.groupId) : "",
          submittedAt: x.submittedAt,
          items: []
        };
      }
      grouped[key].items.push({
        id: x.id,
        studentId: x.studentId,
        studentName: (accountById(x.studentId) || {}).name || "",
        status: x.status,
        reviewStatus: x.reviewStatus
      });
    });
    const list = Object.keys(grouped).map(function (k) { return grouped[k]; });
    const progresses = S.progress.filter(function (p) { return p.reviewStatus === "pendingreview"; })
      .map(function (p) {
        const dto = progressDto(p, null);
        const leader = p.submittedBy ? accountById(p.submittedBy) : null;
        dto.submittedByName = leader ? leader.name : "";
        dto.groupLabel = leader ? groupLabel(leader.groupId) : "";
        dto.kind = "progress";
        return dto;
      });
    const submissionRows = list.map(function (g) {
      const items = g.items || [];
      return {
        id: items.length ? items[0].id : "",
        ids: items.map(function (i) { return i.id; }),
        studentName: items.length > 1 ? items[0].studentName + " 等 " + items.length + " 人" : (items[0] ? items[0].studentName : ""),
        assignmentTitle: g.assignmentTitle,
        groupLabel: g.groupLabel,
        submittedByName: g.leaderName,
        status: items.length && items[0].status === "unsubmitted" ? "unsubmitted" : "submitted",
        kind: "submission",
        count: items.length
      };
    });
    return ctx.sendJson(res, 200, {
      list: list, submissions: submissionRows, progresses: progresses,
      total: submissionRows.length + progresses.length
    });
  }

  if (pathname === "/api/mini/staff/a/audit" && method === "POST") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const body = await readBody(req);
    const kind = String(body.kind || "submission");
    let ids = Array.isArray(body.ids) ? body.ids : [];
    if (!ids.length && body.id) ids = [String(body.id)];
    let mode = String(body.mode || "");
    if (!mode) mode = body.pass === false || body.pass === "0" ? "reject" : "approve";
    const reason = String(body.reason || (mode === "reject" ? "课代表驳回" : "")).trim();
    if (mode !== "approve" && !reason) return ctx.fail(res, "撤回必须填写原因", 400);
    if (!ids.length) return ctx.fail(res, "请选择审核条目", 400);

    if (kind === "recite" || kind === "progress") {
      const targets = S.progress.filter(function (p) { return ids.indexOf(p.id) >= 0 && p.reviewStatus === "pendingreview"; });
      targets.forEach(function (p) {
        if (mode === "approve") {
          p.reviewStatus = "approved";
          p.reviewedBy = acc.id;
          p.reviewedAt = Date.now();
          notify([p.studentId], "背诵公告", "背诵记录已通过", "你的背诵任务《" + (S.tasks.find(function (t) { return t.id === p.taskId; }) || {}).title + "》已通过课代表审核。");
        } else {
          p.reviewStatus = "rejected";
          p.rejectReason = reason;
          p.reviewedBy = acc.id;
          p.reviewedAt = Date.now();
          notify([p.studentId], "背诵公告", "背诵记录被撤回", "你的背诵记录被课代表撤回：" + reason);
        }
      });
      save();
      logBehav(session, "作业审核", mode === "approve" ? "audit" : "reject", "背诵记录", (mode === "approve" ? "通过 " : "撤回 ") + targets.length + " 条" + (reason ? "，原因：" + reason : ""));
      return ctx.sendJson(res, 200, { ok: true, count: targets.length });
    }

    const targets = S.submissions.filter(function (x) { return ids.indexOf(x.id) >= 0 && x.reviewStatus === "pendingreview"; });
    targets.forEach(function (x) {
      if (mode === "approve") {
        x.reviewStatus = "approved";
        x.reviewedBy = acc.id;
        x.reviewedAt = Date.now();
        if (x.status === "unsubmitted") {
          notify([x.studentId], "欠交提醒", "欠交作业提醒", "你在《" + (S.assignments.find(function (a) { return a.id === x.assignmentId; }) || {}).title + "》中被记录为未交，请尽快补交。");
        }
      } else {
        x.reviewStatus = "rejected";
        x.rejectReason = reason;
        x.reviewedBy = acc.id;
        x.reviewedAt = Date.now();
        const leader = accountById(x.submittedBy);
        if (leader) notify([leader.id], "作业公告", "未交名单被撤回", "你提交的《" + (S.assignments.find(function (a) { return a.id === x.assignmentId; }) || {}).title + "》名单被课代表撤回：" + reason);
      }
    });
    save();
    logBehav(session, "作业审核", mode === "approve" ? "audit" : "reject", "未交名单", (mode === "approve" ? "通过 " : "撤回 ") + targets.length + " 条" + (reason ? "，原因：" + reason : ""));
    return ctx.sendJson(res, 200, { ok: true, count: targets.length });
  }

  if (pathname === "/api/mini/staff/a/assignment" && method === "POST") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const body = await readBody(req);
    const title = String(body.title || "").trim();
    const content = String(body.content || "").trim();
    const deadline = String(body.deadline || "");
    const deadlineEnd = String(body.deadlineEnd || "");
    if (!title) return ctx.fail(res, "请填写作业标题", 400);
    const item = {
      id: uid("as"), title: title, content: content,
      deadline: deadlineEnd ? deadline + " ~ " + deadlineEnd : deadline,
      publishedBy: acc.id, publishedByName: acc.name, createdAt: Date.now()
    };
    S.assignments.push(item);
    save();
    notifyAllStudents("作业公告", "新的作业布置", title + (deadline ? "（截止 " + item.deadline + "）" : "") + "，请按时完成。");
    logBehav(session, "公告管理", "publish", "作业公告", "发布作业：" + title);
    return ctx.sendJson(res, 200, { ok: true, id: item.id });
  }

  if (pathname === "/api/mini/staff/a/announcement" && method === "POST") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const body = await readBody(req);
    const type = String(body.type || "assignment");
    const title = String(body.title || "").trim();
    const content = String(body.content || "").trim();
    if (!title) return ctx.fail(res, "请填写公告标题", 400);
    const providers = Array.isArray(body.providers) ? body.providers : [];
    const ann = {
      id: uid("an"), type: type, title: title, content: content,
      publishedBy: acc.id, publishedByName: acc.name,
      providers: providers, createdAt: Date.now()
    };
    S.announcements.push(ann);
    save();
    const label = type === "recite" ? "背诵公告" : type === "combined" ? "综合公告" : "作业公告";
    notifyAllStudents(label, title, content);
    logBehav(session, "公告管理", "publish", label, "发布公告：" + title);
    return ctx.sendJson(res, 200, { ok: true, id: ann.id });
  }

  if (pathname === "/api/mini/staff/a/announcements" && method === "GET") {
    if (!requireStaff(session, res, ["representative"])) return null;
    return ctx.sendJson(res, 200, { list: S.announcements.slice().reverse().map(announcementDto) });
  }

  if (pathname === "/api/mini/staff/a/spotcheck" && method === "POST") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const body = await readBody(req);
    const progressId = String(body.progressId || "");
    const result = String(body.result || "pass");
    const p = S.progress.find(function (x) { return x.id === progressId; });
    if (!p) return ctx.fail(res, "背诵记录不存在", 404);
    if (result === "fail") {
      p.spotcheckFailCount = (p.spotcheckFailCount || 0) + 1;
      p.status = "inprogress";
      p.reviewStatus = "approved";
      p.spotcheckAt = Date.now();
      p.updatedAt = Date.now();
      const n = p.spotcheckFailCount;
      if (n >= 3) {
        p.penaltyLevel = "level3";
        p.penaltyStartDate = todayKey();
        p.supervisionStatus = "监督中";
      } else if (n === 2) {
        p.penaltyLevel = "level2";
        p.penaltyStartDate = todayKey();
        const end = new Date();
        end.setDate(end.getDate() + 14);
        p.penaltyEndDate = end.getFullYear() + "-" + pad2(end.getMonth() + 1) + "-" + pad2(end.getDate());
        p.supervisionStatus = "监督中";
      }
      notify([p.studentId], "抽查结果", "背诵抽查不通过", "你的背诵抽查未通过（累计 " + n + " 次），请重新背诵并当面背给课代表听。");
      const leader = leaderOfGroup((accountById(p.studentId) || {}).groupId);
      if (leader) notify([leader.id], "监督完成", "本组成员需加强监督", (accountById(p.studentId) || {}).name + " 抽查累计不通过 " + n + " 次，请到场监督其当面背诵。");
      const stu = accountById(p.studentId);
      if (stu) {
        stu.spotcheckFailTotal = (stu.spotcheckFailTotal || 0) + 1;
      }
    } else {
      p.spotcheckAt = Date.now();
      p.status = "completed";
      p.updatedAt = Date.now();
      notify([p.studentId], "抽查结果", "背诵抽查通过", "你的背诵抽查已通过，继续保持。");
    }
    save();
    logBehav(session, "抽查管理", "spotcheck", (accountById(p.studentId) || {}).name, "抽查结果：" + (result === "pass" ? "通过" : "不通过"));
    return ctx.sendJson(res, 200, {
      ok: true,
      failCount: p.spotcheckFailCount || 0,
      penaltyLevel: p.penaltyLevel || "none"
    });
  }

  if (pathname === "/api/mini/staff/a/spotcheck-list" && method === "GET") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const list = S.progress.filter(function (p) { return p.status === "completed"; });
    return ctx.sendJson(res, 200, {
      list: list.map(function (p) {
        const dto = progressDto(p, null);
        return dto;
      })
    });
  }

  if (pathname === "/api/mini/staff/a/leaders" && method === "GET") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const leaders = S.accounts.filter(function (a) {
      return a.role === "groupleaderc" || a.role === "groupleaderd" || a.role === "groupleaderb";
    }).sort(function (x, y) { return Number(x.studentNo) - Number(y.studentNo); });
    return ctx.sendJson(res, 200, {
      list: leaders.map(function (a) {
        const vios = S.violations.filter(function (v) { return v.leaderId === a.id; });
        return {
          id: a.id, studentNo: a.studentNo, name: a.name,
          roleLabel: ROLE_LABEL[a.role], roleBadge: ROLE_BADGE[a.role],
          groupLabel: groupLabel(a.groupId),
          violationCount: vios.length,
          frozen: !!(a.frozenUntil && a.frozenUntil > Date.now()),
          frozenUntil: a.frozenUntil || 0,
          lastPenalty: vios.length ? vios[vios.length - 1].penaltyLevel : ""
        };
      })
    });
  }

  if (pathname === "/api/mini/staff/a/leader-penalty" && method === "POST") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const body = await readBody(req);
    const leaderId = String(body.leaderId || "");
    const violationType = String(body.violationType || "虚报");
    const note = String(body.note || "");
    const leader = accountById(leaderId);
    if (!leader) return ctx.fail(res, "组长不存在", 404);
    const prev = S.violations.filter(function (v) { return v.leaderId === leaderId; }).length;
    const level = prev === 0 ? "首次" : prev === 1 ? "第二次" : "第三次";
    let actionTaken = "";
    let freezeMs = 0;
    if (level === "首次") {
      actionTaken = "口头警告 + 接管本组背诵 2 周";
      freezeMs = 14 * 24 * 60 * 60 * 1000;
    } else if (level === "第二次") {
      actionTaken = "正式警告 + 接管全组背诵本学期 + 上报班主任/科任老师";
      freezeMs = 120 * 24 * 60 * 60 * 1000;
    } else {
      actionTaken = "取消组长资格 + 接管本组背诵整学年 + 上报班主任/科任老师";
      freezeMs = 365 * 24 * 60 * 60 * 1000;
    }
    const vio = {
      id: uid("v"), leaderId: leaderId, leaderType: leader.role, incidentDate: todayKey(),
      violationType: violationType, evidence: note,
      penaltyLevel: level, actionTaken: actionTaken,
      reportedToTeacher: level !== "首次", teacherName: level !== "首次" ? "班主任/科任老师" : "",
      resolvedAt: 0, reportedBy: acc.id, createdAt: Date.now()
    };
    S.violations.push(vio);
    leader.frozenUntil = Date.now() + freezeMs;
    save();
    notify([leaderId], "处罚通知", "包庇行为处罚通知", "你因「" + violationType + "」被课代表处罚：" + actionTaken);
    const rep = S.accounts.find(function (a) { return a.role === "representative"; });
    if (rep) notify([rep.id], "处罚通知", "组长处罚已执行", leader.name + "：" + level + "，已冻结其后台权限。");
    logBehav(session, "组长管理", "penalty", leader.name, level + "处罚：" + actionTaken);
    return ctx.sendJson(res, 200, { ok: true, level: level, actionTaken: actionTaken });
  }

  if (pathname === "/api/mini/staff/a/violations" && method === "GET") {
    if (!requireStaff(session, res, ["representative"])) return null;
    return ctx.sendJson(res, 200, {
      list: S.violations.slice().reverse().map(function (v) {
        const l = accountById(v.leaderId);
        return {
          id: v.id, leaderName: l ? l.name : "", leaderNo: l ? l.studentNo : "",
          leaderTypeLabel: ROLE_LABEL[v.leaderType] || v.leaderType,
          incidentDate: v.incidentDate, violationType: v.violationType,
          evidence: v.evidence, penaltyLevel: v.penaltyLevel, actionTaken: v.actionTaken,
          reportedToTeacher: !!v.reportedToTeacher, createdAt: v.createdAt
        };
      })
    });
  }

  if (pathname === "/api/mini/staff/a/accounts" && method === "GET") {
    if (!requireStaff(session, res, ["representative"])) return null;
    return ctx.sendJson(res, 200, {
      list: S.accounts.slice().sort(function (x, y) { return Number(x.studentNo) - Number(y.studentNo); })
        .map(function (a) {
          return {
            id: a.id, studentNo: a.studentNo, name: a.name,
            roleLabel: ROLE_LABEL[a.role], role: a.role,
            groupLabel: groupLabel(a.groupId),
            faceEnrolled: !!a.faceEnrolled,
            frozen: !!(a.frozenUntil && a.frozenUntil > Date.now())
          };
        })
    });
  }

  if (pathname === "/api/mini/staff/a/reset-password" && method === "POST") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const body = await readBody(req);
    const id = String(body.id || "");
    const a = accountById(id);
    if (!a) return ctx.fail(res, "账号不存在", 404);
    const salt = crypto.randomBytes(16).toString("hex");
    a.passwordSalt = salt;
    a.passwordHash = hashPass("123456", salt);
    save();
    logBehav(session, "账号管理", "click", a.name, "重置密码为默认密码");
    return ctx.sendJson(res, 200, { ok: true, defaultPassword: "123456" });
  }

  if (pathname === "/api/mini/staff/a/unfreeze" && method === "POST") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const body = await readBody(req);
    const a = accountById(String(body.id || ""));
    if (!a) return ctx.fail(res, "账号不存在", 404);
    a.frozenUntil = 0;
    save();
    logBehav(session, "账号管理", "click", a.name, "解除处罚冻结");
    return ctx.sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/mini/staff/a/recordings" && method === "GET") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const q = new URL(req.url, "http://localhost").searchParams;
    const keyword = String(q.get("keyword") || "").trim();
    const roleLabel = String(q.get("role") || "");
    const date = String(q.get("date") || "");
    const action = String(q.get("action") || "");
    const sessions = {};
    S.logs.forEach(function (l) {
      if (!sessions[l.sessionId]) {
        sessions[l.sessionId] = {
          sessionId: l.sessionId, studentNo: l.studentNo, name: l.name,
          roleLabel: l.roleLabel, startTime: l.timestamp, endTime: l.timestamp,
          count: 0, actions: [], mp4Url: l.mp4Url
        };
      }
      const s = sessions[l.sessionId];
      s.startTime = Math.min(s.startTime, l.timestamp);
      s.endTime = Math.max(s.endTime, l.timestamp);
      s.count += 1;
      if (s.actions.indexOf(l.actionType) < 0) s.actions.push(l.actionType);
    });
    let list = Object.keys(sessions).map(function (k) { return sessions[k]; });
    if (keyword) {
      list = list.filter(function (s) { return s.name.indexOf(keyword) >= 0 || s.studentNo.indexOf(keyword) >= 0; });
    }
    if (roleLabel) list = list.filter(function (s) { return s.roleLabel === roleLabel; });
    if (action) list = list.filter(function (s) { return s.actions.indexOf(action) >= 0; });
    if (date) {
      list = list.filter(function (s) {
        const d = new Date(s.startTime);
        return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()) === date;
      });
    }
    return ctx.sendJson(res, 200, {
      list: list.sort(function (x, y) { return y.startTime - x.startTime; })
    });
  }

  if (pathname === "/api/mini/staff/a/logs" && method === "GET") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const q = new URL(req.url, "http://localhost").searchParams;
    const keyword = String(q.get("keyword") || "").trim();
    const action = String(q.get("action") || "");
    const sessionId = String(q.get("sessionId") || "");
    let list = S.logs.slice().reverse();
    if (keyword) {
      list = list.filter(function (l) {
        return l.name.indexOf(keyword) >= 0 || l.studentNo.indexOf(keyword) >= 0 ||
          (l.summary || "").indexOf(keyword) >= 0 || (l.target || "").indexOf(keyword) >= 0;
      });
    }
    if (action) list = list.filter(function (l) { return l.actionType === action; });
    if (sessionId) list = list.filter(function (l) { return l.sessionId === sessionId; });
    return ctx.sendJson(res, 200, {
      list: list.slice(0, 500).map(function (l) {
        return {
          id: l.id, sessionId: l.sessionId, timestamp: l.timestamp,
          studentNo: l.studentNo, name: l.name, roleLabel: l.roleLabel,
          page: l.page, actionType: l.actionType, target: l.target,
          summary: l.summary, faceResult: l.faceResult,
          mp4Url: l.mp4Url, seekTime: l.seekTime
        };
      })
    });
  }

  if (pathname === "/api/mini/staff/a/logs-csv" && method === "GET") {
    if (!requireStaff(session, res, ["representative"])) return null;
    const rows = [["序号", "时间", "学号", "姓名", "身份", "页面", "行为类型", "行为对象", "行为摘要", "人脸结果", "录屏"]];
    S.logs.forEach(function (l, i) {
      rows.push([String(i + 1), new Date(l.timestamp).toISOString(), l.studentNo, l.name, l.roleLabel,
        l.page, l.actionType, l.target, (l.summary || "").replace(/"/g, "''"), l.faceResult, l.mp4Url]);
    });
    const csv = rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(",");
    }).join("\r\n");
    res.writeHead(200, {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="behavior-logs.csv"'
    });
    res.end("\ufeff" + csv);
    return true;
  }

  if (pathname === "/api/mini/recording" && method === "GET") {
    const q = new URL(req.url, "http://localhost").searchParams;
    const sid = String(q.get("sid") || "");
    const logs = S.logs.filter(function (l) { return l.sessionId === sid; });
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("SESSION " + sid + "\nEVENTS " + logs.length + "\n" + logs.map(function (l) {
      return new Date(l.timestamp).toISOString() + "  " + l.actionType + "  " + l.target + "  " + l.summary;
    }).join("\n"));
    return true;
  }

  return null;
}

module.exports = {
  init: init,
  handle: handle,
  ROLE_LABEL: ROLE_LABEL,
  STUDENTS: STUDENTS
};