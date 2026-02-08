import { auth } from './firebase.js';
import { createUserWithEmailAndPassword } from "firebase/auth";

document.getElementById('register').addEventListener('click', async () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    console.log("Usuario creado:", userCredential.user.email);
    document.getElementById('msg').innerText = "Usuario creado correctamente";

    // redirigir al login
    window.location.href = "login.html";

  } catch (error) {
    document.getElementById('msg').innerText = error.message;
  }
});
