import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyC9FMwWt7JJj6wdzlfKtVCfQvHlj0r911w",
  authDomain: "electron-auth-demo.firebaseapp.com",
  projectId: "electron-auth-demo",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", async () => {
  try {
    await signOut(auth);
    console.log("Sesión cerrada");

    // Notificar al proceso principal
    window.electronAPI.logout();

  } catch (error) {
    console.error("Error al cerrar sesión:", error);
  }
});
