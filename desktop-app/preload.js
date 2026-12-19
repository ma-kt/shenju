const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("shenjuApp", {
  version: "0.0.1",
  isDesktop: true,
  onUpdate: function (cb) {
    if (typeof cb !== "function") return;
    ipcRenderer.on("update-state", function (_e, state) {
      try { cb(state); } catch (e) {}
    });
  },
  installUpdate: function () {
    ipcRenderer.send("update-install");
  }
});
