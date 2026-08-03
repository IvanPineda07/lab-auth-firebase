  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.0/firebase-app.js";

  import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.17.0/firebase-auth.js";

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDe6EqKhcXm8NwnftP6pyauVWc7Bxpm2M0",
    authDomain: "lab-auth-firebase-b850b.firebaseapp.com",
    projectId: "lab-auth-firebase-b850b",
    storageBucket: "lab-auth-firebase-b850b.firebasestorage.app",
    messagingSenderId: "883450004602",
    appId: "1:883450004602:web:d5b32883cbc0f9d53127c3"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  // Test
console.log("Firebase conectado correctamente");
console.log(app);

// Formulario de Registro
const formRegistro = document.getElementById("form-registro");

if (formRegistro) {
  formRegistro.addEventListener("submit", async (event) => {
    event.preventDefault(); 

    const email = document.getElementById("email-registro").value;
    const password = document.getElementById("password-registro").value;

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      alert("Usuario registrado correctamente");
      console.log("Usuario creado:", userCredential.user);
      window.location.href = "index.html"; 
    } catch (error) {
      console.error("Error al registrar usuario:", error.message);
      alert("Error al registrar usuario: " + error.message);
    }
  });
}

// Conexion Formulario de Inicio de Sesión
const formLogin = document.getElementById("form-login");

if (formLogin) {
  formLogin.addEventListener("submit", async (event) => {
    event.preventDefault(); 

    const email = document.getElementById("email-login").value;
    const password = document.getElementById("password-login").value;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("Usuario autenticado:", userCredential.user);
      alert("Inicio de sesión exitoso");
      window.location.href = "dashboard.html"; 
    } catch (error) {
      console.error(error);
      alert("Correo electrónico o contraseña incorrectos");
    }
  });
}

// Private - Protección del Dashboard
const usuarioInfo = document.getElementById("usuario-info");

if (usuarioInfo) {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      usuarioInfo.textContent = "Bienvenido: " + user.email;
    } else {
      window.location.href = "index.html";
    }
  });
}

// Logout - Cierre de Sesión
const btnLogout = document.getElementById("btn-logout");

if (btnLogout) {
  btnLogout.addEventListener("click", async () => {
    try {
      await signOut(auth);
      alert("Sesión cerrada correctamente");
      window.location.href = "index.html";
    } catch (error) {
      console.error(error);
      alert("Error al cerrar sesión");
    }
  });
}