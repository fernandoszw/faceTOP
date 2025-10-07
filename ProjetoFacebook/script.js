import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDZoa5R2l6i5uV69AHfpc518Brq29xcr70",
  authDomain: "facebook-7c5f3.firebaseapp.com",
  projectId: "facebook-7c5f3",
  storageBucket: "facebook-7c5f3.appspot.com",
  messagingSenderId: "1005627005631",
  appId: "1:1005627005631:web:e867e6ecdaca767791840a"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const signupBtn = document.getElementById("signup-btn");
  const loginBtn = document.getElementById("login-btn");
  const messageDiv = document.getElementById("message");

  function setMessage(text, isError = true) {
    messageDiv.textContent = text;
    messageDiv.style.color = isError ? "#b00020" : "#007700";
  }

  function toggleButtons(disabled = true) {
    loginBtn.disabled = disabled;
    signupBtn.disabled = disabled;
  }

  onAuthStateChanged(auth, (user) => {
    if (user) {
      setMessage("Você já está logado! Redirecionando...", false);
      setTimeout(() => window.location.href = "home.html", 500);
    }
  });

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) return setMessage("Preencha email e senha.");

    try {
      toggleButtons(true);
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setMessage(mapAuthError(err));
    } finally {
      toggleButtons(false);
    }
  });

  signupBtn.addEventListener("click", async () => {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) return setMessage("Preencha email e senha.");
    if (password.length < 6) return setMessage("Senha precisa ter ao menos 6 caracteres.");

    try {
      toggleButtons(true);
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setMessage(mapAuthError(err));
    } finally {
      toggleButtons(false);
    }
  });

  function mapAuthError(err) {
    const code = err?.code || "";
    if (code.includes("auth/email-already-in-use")) return "Esse e-mail já está em uso.";
    if (code.includes("auth/invalid-email")) return "E-mail inválido.";
    if (code.includes("auth/weak-password")) return "Senha muito fraca (mínimo 6 caracteres).";
    if (code.includes("auth/wrong-password")) return "Senha incorreta.";
    if (code.includes("auth/user-not-found")) return "Usuário não encontrado.";
    return err.message || "Erro desconhecido. Veja o console (F12).";
  }
});
