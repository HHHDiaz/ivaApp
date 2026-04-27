import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getAuth,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCLHDbVoKgzjDcGlKw06bUXGdgAJqTunjs",
    authDomain: "prueba-04-2023.firebaseapp.com",
    projectId: "prueba-04-2023",
    storageBucket: "prueba-04-2023.firebasestorage.app",
    messagingSenderId: "998582865839",
    appId: "1:998582865839:web:7bd568a79b1e196a49e95a"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Exportamos las instancias para usarlas en otros archivos
export const auth = getAuth(app);
export const db = getFirestore(app);