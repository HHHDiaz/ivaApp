import { $, $C } from "./variables.js"

export function succes(json) {
    const $DIV = $C('div')
    $DIV.classList.add('succes')
    let res = json == null ? 'Perfecto...' : json.message
    $DIV.textContent = res
    $('.main').insertAdjacentElement('beforeend', $DIV)
    setTimeout(() => {
        $('.succes') ? $('.succes').remove() : null
    }, 2000)
}