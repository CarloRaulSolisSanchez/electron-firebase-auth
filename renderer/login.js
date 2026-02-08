// Firebase por CDN (ESM)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

console.log("login.js cargado");


const firebaseConfig = {
  apiKey: "AIzaSyC9FMwWt7JJj6wdzlfKtVCfQvHlj0r911w",
  authDomain: "electron-auth-demo.firebaseapp.com",
  projectId: "electron-auth-demo",
  storageBucket: "electron-auth-demo.appspot.com",
  messagingSenderId: "895834402613",
  appId: "1:895834402613:web:5afde049daf5e4f10be67c"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Elementos del DOM
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const msg = document.getElementById("msg");

loginBtn.addEventListener("click", async () => {
  const email = emailInput.value;
  const password = passwordInput.value;

  msg.innerText = "Cargando...";

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log("Login OK:", userCredential.user.email);
    msg.innerText = "Login exitoso 🎉";
    window.electronAPI.loginSuccess();

  } catch (error) {
    console.error(error);
    msg.innerText = error.message;
  }
});
