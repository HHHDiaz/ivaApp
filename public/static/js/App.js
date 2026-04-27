import { $, $MAIN, d } from "./helpers/variables.js"
import router from "./helpers/router.js";
import { auth } from "./helpers/credentials.js";
import { isSignInWithEmailLink, signInWithEmailLink } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

async function completarLogin() {
    if (isSignInWithEmailLink(auth, window.location.href)) {
        let email = localStorage.getItem("emailForSignIn");
        // Si no existe (otro dispositivo)
        if (!email) {
            email = prompt("Confirma tu correo:");
        }
        try {
            window.history.replaceState({}, document.title, '/');
            const result = await signInWithEmailLink(auth, email, window.location.href);
            localStorage.removeItem("emailForSignIn");
            router({ data: { patient: [] } });
        } catch (error) {
            console.error('Error: '+error.message);
        }
    }
}

export default async function App() {
    if (window.location.hash || window.location.search.includes('apiKey') || localStorage.getItem('emailForSignIn')) {
        await completarLogin();
    } else {
        router({ data: { patient: [] } });
    }
    // responsive()
    // permissionSW()
}

