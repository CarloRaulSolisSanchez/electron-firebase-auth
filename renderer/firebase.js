
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyC9FMwWt7JJj6wdzlfKtVCfQvHlj0r911w",
  authDomain: "electron-auth-demo.firebaseapp.com",
  projectId: "electron-auth-demo",
  storageBucket: "electron-auth-demo.firebasestorage.app",
  messagingSenderId: "895834402613",
  appId: "1:895834402613:web:5afde049daf5e4f10be67c"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar la autenticación
export const auth = getAuth(app);
