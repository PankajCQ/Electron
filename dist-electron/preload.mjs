"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("ipcRenderer", {
  on(...args) {
    const [channel, listener] = args;
    return electron.ipcRenderer.on(channel, (event, ...args2) => listener(event, ...args2));
  },
  off(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.off(channel, ...omit);
  },
  send(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.send(channel, ...omit);
  },
  invoke(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.invoke(channel, ...omit);
  }
  // You can expose other APTs you need here.
  // ...
});
electron.contextBridge.exposeInMainWorld("todoAPI", {
  list() {
    return electron.ipcRenderer.invoke("todos:list");
  },
  create(text) {
    return electron.ipcRenderer.invoke("todos:create", text);
  },
  toggle(id, completed) {
    return electron.ipcRenderer.invoke("todos:toggle", id, completed);
  },
  remove(id) {
    return electron.ipcRenderer.invoke("todos:delete", id);
  }
});
