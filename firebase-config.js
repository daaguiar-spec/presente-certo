// Configuração do Firebase do PresenteCerto (projeto presentecerto-e3938).
// Estes dados não são secretos: a proteção vem das regras do arquivo firestore.rules.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDqb-am7CUgvOIIRnR8wFN6cKVrKc1ZUzs",
  // o login com Google passa pelo nosso próprio endereço (vercel.json repassa /__/auth para o Firebase).
  // Assim funciona no navegador do WhatsApp e do Instagram no iPhone.
  authDomain: location.hostname === "presente-certo-zeta.vercel.app" ? "presente-certo-zeta.vercel.app" : "presentecerto-e3938.firebaseapp.com",
  projectId: "presentecerto-e3938",
  storageBucket: "presentecerto-e3938.firebasestorage.app",
  messagingSenderId: "994864000919",
  appId: "1:994864000919:web:a63b0609cc7b92069d1ed2",
  measurementId: "G-ZDJEYY2BJ9"
};

// E-mail de quem vê o Painel de administrador (precisa entrar com o Google usando este e-mail)
window.ADMIN_EMAIL = "daaguiar@gmail.com";
