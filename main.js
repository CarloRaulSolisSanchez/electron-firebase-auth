const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

let loginWindow;
let homeWindow;

function createLoginWindow() {
  loginWindow = new BrowserWindow({
    width: 400,
    height: 300,
    webPreferences: {
      preload: path.join(__dirname, "preload.js")
    }
  });

  loginWindow.loadFile("renderer/login.html");
}

function createHomeWindow() {
  homeWindow = new BrowserWindow({
    width: 600,
    height: 400,
    webPreferences: {
      preload: path.join(__dirname, "preload.js")
    }
  });

  homeWindow.loadFile("renderer/home.html");
}

// cargar la ventana de login al iniciar la app
app.whenReady().then(createLoginWindow);

// abrir ventana si no hay ninguna abierta 
ipcMain.on("login-success", () => {
  if (loginWindow) loginWindow.close();
  createHomeWindow();
});

// cerrar sesión y volver a login
ipcMain.on("logout", () => {
  if (homeWindow) homeWindow.close();
  createLoginWindow();
});
