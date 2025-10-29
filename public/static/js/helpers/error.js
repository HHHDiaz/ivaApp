import { $, $C } from "./variables.js"

export function error(err) {
    const $DIV = $C('div')
    $DIV.classList.add('error1')
    let error = err || 'Datos inválidos'
    $DIV.textContent = `Error: ${error}`
    document.body.insertAdjacentElement('beforeend', $DIV)
    setTimeout(() => {
        $('.error1') ? $('.error1').remove() : null
        $('.loading') ? $('.loading').remove() : null
        location.assign('/')
    }, 2000)
}