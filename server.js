import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBWBcVdyCCnaAaaJaxC71fDXPTvkIqFSKo",
  authDomain: "pruebaivanaapp.firebaseapp.com",
  projectId: "pruebaivanaapp",
  storageBucket: "pruebaivanaapp.firebasestorage.app",
  messagingSenderId: "431212549947",
  appId: "1:431212549947:web:ddd3015632a921560f091e"
};

// Initialize Firebase
// const app = initializeApp(firebaseConfig);
const app = express()

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const port = 3000;

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Ruta catch-all para enviar index.html
app.get('/*splat', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
