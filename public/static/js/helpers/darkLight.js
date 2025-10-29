import { $ } from "./variables.js"

export function darkLight() {
    const BTN = $('.darkLight')
    BTN.addEventListener('click', e => {
        localStorage.setItem('mode', JSON.stringify(e.target.textContent))
        if (e.target.textContent == 'Modo oscuro') {
            e.target.textContent = 'Modo claro'
            $("html").style.setProperty('--dark-color', '#f9f9f9')
            $("html").style.setProperty('--light-color', '#222222')
        } else {
            e.target.textContent = 'Modo oscuro'
            $("html").style.setProperty('--dark-color', '#222222')
            $("html").style.setProperty('--light-color', '#f9f9f9')
        }
    })

}

export function modeDark() {
    const MODE = localStorage.getItem('mode') ? JSON.parse(localStorage.getItem('mode')) : null
    if (MODE == 'Modo oscuro') {
        $("html").style.setProperty('--dark-color', '#f9f9f9')
        $("html").style.setProperty('--light-color', '#222222')
    } else {
        $("html").style.setProperty('--dark-color', '#222222')
        $("html").style.setProperty('--light-color', '#f9f9f9')
    }
}