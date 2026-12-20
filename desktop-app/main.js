const { app, BrowserWindow, shell, ipcMain } = require("electron");
const path = require("path");
const net = require("net");
const fs = require("fs");
const { autoUpdater } = require("electron-updater");

const SERVER_ENTRY = path.join(__dirname, "..", "server.js");
const ICON_PATH = path.join(__dirname, "icon.png");
let mainWin = null;
let serverPort = null;
let booting = false;
let pendingUpdate = null;

/* ---------- 热更新：静默下载，APP 空闲时自动安装 ---------- */
function isAppIdle() {
  if (!mainWin || mainWin.isDestroyed()) return true;
  return mainWin.isMinimized() || !mainWin.isVisible() || !mainWin.isFocused();
}
function sendUpdate(state) {
  try {
    if (mainWin && !mainWin.isDestroyed()) mainWin.webContents.send("update-state", state);
  } catch (e) {}
}
function checkForUpdates() {
  try {
    const p = autoUpdater.checkForUpdates();
    if (p && typeof p.catch === "function") p.catch(function () {});
  } catch (e) {}
}
function tryInstallIfReady() {
  if (pendingUpdate && isAppIdle()) {
    const info = pendingUpdate;
    pendingUpdate = null;
    setTimeout(function () {
      try { autoUpdater.quitAndInstall(false, true); } catch (e) {}
    }, 600);
  }
}
try {
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.autoDownload = true;
  autoUpdater.allowDowngrade = false;
  autoUpdater.on("checking-for-update", function () { sendUpdate({ status: "checking" }); });
  autoUpdater.on("update-available", function (info) { sendUpdate({ status: "available", version: info && info.version }); });
  autoUpdater.on("update-not-available", function (info) { sendUpdate({ status: "latest", version: info && info.version }); });
  autoUpdater.on("download-progress", function (p) { sendUpdate({ status: "downloading", percent: Math.round(p.percent || 0) }); });
  autoUpdater.on("update-downloaded", function (info) {
    pendingUpdate = info || true;
    sendUpdate({ status: "downloaded", version: info && info.version });
    tryInstallIfReady();
  });
  autoUpdater.on("error", function (e) {
    sendUpdate({ status: "error", message: (e && e.message) || String(e) });
  });
} catch (e) {}
ipcMain.on("update-install", function () { tryInstallIfReady(); });

function extractDocx(argv) {
  for (let i = 1; i < argv.length; i++) {
    const a = argv[i];
    if (typeof a === "string" && /\.docx$/i.test(a)) {
      try {
        const r = path.resolve(a);
        if (fs.existsSync(r)) return r;
      } catch (e) {}
    }
  }
  return null;
}

const initialFile = extractDocx(process.argv);

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", function (event, argv) {
    const f = extractDocx(argv);
    if (f) openLocalFile(f);
    if (mainWin) {
      if (mainWin.isMinimized()) mainWin.restore();
      mainWin.focus();
    } else {
      createMainWin();
    }
  });
}

function baseUrl() { return "http://127.0.0.1:" + serverPort; }

function portFree(p) {
  return new Promise(function (resolve) {
    const srv = net.createServer();
    srv.once("error", function () { resolve(false); });
    srv.once("listening", function () { srv.close(function () { resolve(true); }); });
    srv.listen(p);
  });
}

async function pickPort() {
  for (let p = 5050; p < 5130; p++) { if (await portFree(p)) return p; }
  return 5050;
}

function startServer(port) {
  process.env.PORT = String(port);
  process.env.SHENJU_DATA_DIR = app.getPath("userData");
  process.env.PUBLIC_BASE = "";
  delete require.cache[require.resolve(SERVER_ENTRY)];
  require(SERVER_ENTRY);
  serverPort = port;
}

function waitForPort(port, timeout) {
  return new Promise(function (resolve, reject) {
    const start = Date.now();
    (function check() {
      const sock = net.connect({ port: port, host: "127.0.0.1" });
      sock.on("connect", function () { sock.destroy(); resolve(true); });
      sock.on("error", function () {
        sock.destroy();
        if (Date.now() - start > timeout) reject(new Error("server boot timeout"));
        else setTimeout(check, 120);
      });
    })();
  });
}

function commonWebPrefs() {
  return {
    contextIsolation: true,
    nodeIntegration: false,
    sandbox: true,
    preload: path.join(__dirname, "preload.js")
  };
}

function createMainWin() {
  if (mainWin) return mainWin;
  mainWin = new BrowserWindow({
    width: 1280, height: 820, minWidth: 900, minHeight: 600,
    title: "深聚",
    icon: ICON_PATH,
    autoHideMenuBar: true,
    backgroundColor: "#ffffff",
    show: false,
    webPreferences: commonWebPrefs()
  });
  mainWin.once("ready-to-show", function () { try { mainWin.show(); } catch (e) {} });
  mainWin.loadURL(baseUrl() + "/desktop");
  mainWin.on("closed", function () { mainWin = null; });
  mainWin.on("minimize", function () { checkForUpdates(); tryInstallIfReady(); });
  mainWin.on("hide", function () { checkForUpdates(); tryInstallIfReady(); });
  mainWin.on("blur", function () { setTimeout(tryInstallIfReady, 2500); });
  mainWin.webContents.setWindowOpenHandler(function (d) {
    if (d.url && /^https?:/i.test(d.url)) { shell.openExternal(d.url); }
    return { action: "deny" };
  });
  return mainWin;
}

function openLocalFile(absPath) {
  if (!serverPort) return;
  const win = new BrowserWindow({
    width: 1120, height: 800, minWidth: 720, minHeight: 520,
    title: path.basename(absPath) + " - 深聚办公",
    icon: ICON_PATH,
    autoHideMenuBar: true,
    backgroundColor: "#ffffff",
    show: false,
    webPreferences: commonWebPrefs()
  });
  win.once("ready-to-show", function () { try { win.show(); } catch (e) {} });
  win.loadURL(baseUrl() + "/office-local?file=" + encodeURIComponent(absPath));
  win.webContents.setWindowOpenHandler(function (d) {
    if (d.url && /^https?:/i.test(d.url)) { shell.openExternal(d.url); }
    return { action: "deny" };
  });
}

async function boot() {
  if (booting) return;
  booting = true;
  const port = await pickPort();
  startServer(port);
  try { await waitForPort(port, 10000); } catch (e) {}
  if (initialFile) openLocalFile(initialFile);
  else createMainWin();
  // 启动后延迟检查，避开登录高峰；之后每 30 分钟静默检查
  setTimeout(checkForUpdates, 10000);
  setInterval(checkForUpdates, 30 * 60 * 1000);
}

app.whenReady().then(boot);

app.on("activate", function () {
  if (BrowserWindow.getAllWindows().length === 0) {
    if (serverPort) createMainWin(); else boot();
  }
});

app.on("window-all-closed", function () {
  if (process.platform !== "darwin") app.quit();
});
