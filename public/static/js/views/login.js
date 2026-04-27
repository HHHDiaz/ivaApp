import { sendSignInLinkToEmail } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";
import { API_URL } from "../helpers/config.js"
import { auth } from "../helpers/credentials.js";
import { fetching } from "../helpers/fetching.js"
import { $, $All, $MAIN, a, ele, inputBtn, inputFormTN } from "../helpers/variables.js"


const enviarEnlaceAcceso = async (email) => {
  const actionCodeSettings = {
    url: location.origin,
    handleCodeInApp: true,
  };

  try {
    await sendSignInLinkToEmail(auth, email, actionCodeSettings);
    localStorage.setItem('emailForSignIn', email);
    $MAIN.innerHTML = '';
    $MAIN.insertAdjacentElement('beforeend', ele('p', 'plogged', '¡Enlace de acceso enviado! Revisa tu correo electrónico.'))
    $MAIN.insertAdjacentElement('beforeend', a(`www.${email.split('@')[1]}`, 'alogged', `https://www.${email.split('@')[1]}`))
  } catch (error) {
    alert( error.message )
  }
};

export default function login() {
  $MAIN.insertAdjacentElement('beforeend', ele('form', 'formLogin', ''))
  $('.formLogin').insertAdjacentElement('beforeend', inputFormTN('mail', '', 'email', '', 'Correo electrónico:', 'Introduce tu correo electrónico válido', '/^[^\s@]+@[^\s@]+\.[^\s@]+$/', 'correo electrónico', '', 'required', '', ''))
  $('.formLogin').insertAdjacentElement('beforeend', inputBtn('btnLogin', 'Ingresar', '/admin'))

  $All('.ipt').forEach(i => i.addEventListener('focus', () => i.style.color = 'var(--dark-color)'))

  $('.btnLogin').addEventListener('click', async (e) => {
    e.preventDefault()
    const $MAIL = $('.mail').value
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($MAIL)) {
      alert('Por favor, ingresa un correo electrónico válido.')
    } else {
      await enviarEnlaceAcceso($MAIL)
      // fetching(API_URL, 'login', 'POST', { "data": { mail: $MAIL, action: 'login', origin: location.origin } })
    }
  })
}