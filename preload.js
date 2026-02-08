const { contextBridge, ipcRenderer } = require("electron");


contextBridge.exposeInMainWorld("electronAPI", {
  // Cuando el login fue exitoso
  loginSuccess: () => ipcRenderer.send("login-success"),

  // Cuando el usuario cierra sesión
  logout: () => ipcRenderer.send("logout")
});
