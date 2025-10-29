import { API } from "../helpers/api.js"
import { fetching } from "../helpers/fetching.js"
import { $, $All, ele, inputBtn, inputFormTN } from "../helpers/variables.js"

export default function login(){
    $('.section').insertAdjacentElement('beforeend',ele('form','formLogin',''))
    $('.formLogin').insertAdjacentElement('beforeend',inputFormTN('user','','text','','Usuario:','Introduce tu usuario registrado','','usuario','','required','',''))
    $('.formLogin').insertAdjacentElement('beforeend',inputFormTN('password','','password','','Contraseña:','Introduce tu contraseña','','password','','required','',''))
    $('.formLogin').insertAdjacentElement('beforeend',inputBtn('btnLogin', 'Ingresar', '/admin'))
    $All('.ipt').forEach(i=>i.addEventListener('focus',()=>i.style.color='var(--dark-color)'))
    fetchLogin()
}

function fetchLogin(){
    $('.btnLogin').addEventListener('click', e => {
        e.preventDefault()
        const $USER = $('.user').value
        const $PASS = $('.password').value

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($USER)) {
            alert('Por favor, ingresa un correo electrónico válido.')
        } else {
            fetching(`${API}?mail=${$USER}&sheet=Users`,'login','GET','')
        }
    })
}