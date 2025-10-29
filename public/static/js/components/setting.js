import { $, $C, inputBtn } from "../helpers/variables.js";

export function setting(){
    const USER1 = $C('div')
    USER1.classList.add('divUser1')
    const USER1_1 = $C('div')
    USER1_1.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" fill="var(--main-color)" class="userIcon" viewBox="0 0 16 16"><path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/><path fill-rule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"/></svg>'
    const USER2 = $C('div')
    USER2.classList.add('divUser2')
    const USER3 = $C('div')
    USER3.classList.add('divUser3')
    $('.section').insertAdjacentElement('beforeend', USER1)
    $('.section').insertAdjacentElement('beforeend', USER2)
    $('.section').insertAdjacentElement('beforeend', USER3)
    $('.section').insertAdjacentElement('beforeend', inputBtn('login','Ingresar','/login'))
}