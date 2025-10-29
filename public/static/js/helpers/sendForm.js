import api from "../../../assets/api/api.js"
import { fetching } from "./fetching.js"
import { $, $All, $C } from "./variables.js"

export function sendForm() {
    const $FORM = $('.form')
    $FORM.addEventListener('submit', e => {
        e.preventDefault()
        if (validationLength('.ipt') == true) {
            validationForm('.ipt')
            $('.mail') ? localStorage.setItem('mail', $('.mail').value) : null
            $('.password') ? localStorage.setItem('password', $('.password').value) : null
            if ($('.btn').value == 'iniciar') {
                const URL = arrayApi('.ipt')
                fetching(`${api.USERS}?${URL}`, $('.btn').value, 'GET', '')
            } else {
                const OBJ = createObject('.ipt')
                fetching(api.USERS, $('.btn').value, 'POST', OBJ)
            }
        } else {
            return
        }
    })
}

function validationLength(ipt) {
    let value = []
    const $IPT = $All(ipt)
    $IPT.forEach(input => {

        if (input.value == '') {
            const $SPAN = $C('span')
            $SPAN.id = input.name
            $SPAN.textContent = input.title || 'Verifica la información'
            $SPAN.classList.add('errorSpan');
            !$(`#${input.name}`) ? input.insertAdjacentElement('afterend', $SPAN) : null
        }
        let pattern = new RegExp(input.pattern)
        input.addEventListener('keyup', e => {
            if (pattern.test(input.value)) {
                $(`#${input.name}`) ? $(`#${input.name}`).remove() : null
            }
        })
        if (pattern.test(input.value)) {
            value.push(input.value)
        }
    })

    let l1 = value.length == $IPT.length
    return l1
}

function validationForm(ipt) {
    const $IPT = $All(ipt)
    $IPT.forEach(input => {
        if (input.value.length === 0) {
            const $SPAN = $C('span')
            $SPAN.id = input.name
            $SPAN.textContent = input.title || 'Verifica la información'
            $SPAN.classList.add('errorSpan')
            let pattern = new RegExp(input.pattern)
            input.addEventListener('keyup', e => {
                if (!pattern.test(input.value) || input.value.length > 2) {
                    input.insertAdjacentElement('afterend', $SPAN)
                }
                if (input.value == '' || pattern.test(input.value)) {
                    $(`#${input.name}`) ? $(`#${input.name}`).remove() : null
                }
            })
        }
    })
}

function createObject(slc) {
    const $IPT = $All(slc)
    let img = $('.imgUser').src ? $('.imgUser').src : ''
    const HEAD = ['imgUser', 'location']
    $IPT.forEach(tl => {
        HEAD.push(tl.name.toLowerCase())
    })
    let CONTENT = [img, location.origin]
    $IPT.forEach(tl => {
        CONTENT.push(tl.value.toLowerCase())
    })

    let obj = {};

    HEAD.forEach((k, i) => { obj[k] = CONTENT[i] })

    return obj
}


function arrayApi(slc) {
    const tag = document.querySelectorAll(slc)
    let tagTxt = []
    for (let i = 0; i < tag.length; i++) {
        tagTxt[i] = tag[i].getAttribute('name') + '=' + tag[i].value.trim()
    }
    const ARRAYAPI = tagTxt.join('&')
    return ARRAYAPI
}