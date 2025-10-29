export const w = window
export const d = document
export const $ = (h) => d.querySelector(h)
export const $All = (h) => d.querySelectorAll(h)
export const $C = (h) => d.createElement(h)
export const $MAIN = $('.main')

export function ele(el, cl, tx) {
    const $ELE = $C(el)
    $ELE.classList.add(cl)
    tx ? $ELE.innerHTML = tx : null
    return $ELE
}

export function a(txt, cl, href) {
    const $A = $C('a')
    $A.classList.add(cl)
    $A.setAttribute('href', href)
    $A.textContent = txt
    return $A
}

export function img(sr, al, cl) {
    const $IMG = $C('img')
    $IMG.setAttribute('src', sr)
    $IMG.setAttribute('alt', al)
    $IMG.classList.add(cl)
    return $IMG
}

export function inputFormTN(class_1, class_2, type_1, value_1, placeholder_1, title_1, patron_1, name_1, autocomplete_1, required_1, autofocus_1, readonly_1) {

    const $DIV1 = $C('div')
    $DIV1.classList.add('form-row')

    const $DIV1_1 = $C('div')
    $DIV1_1.classList.add('input-data')

    const $DIV1_1_1 = $C('div')
    $DIV1_1_1.classList.add('underline')

    const $INPUT = $C('input')
    $INPUT.classList.add('ipt')
    class_1 ? $INPUT.classList.add(class_1) : null
    class_2 ? $INPUT.classList.add(class_2) : null
    type_1 ? $INPUT.setAttribute('type', type_1) : null
    value_1 ? $INPUT.setAttribute('value', value_1) : null
    title_1 ? $INPUT.setAttribute('title', title_1) : null
    patron_1 ? $INPUT.setAttribute('pattern', patron_1) : null
    name_1 ? $INPUT.setAttribute('name', name_1) : null
    name_1 ? $INPUT.setAttribute('id', name_1) : null
    autocomplete_1 ? $INPUT.setAttribute('autocomplete', autocomplete_1) : null
    required_1 ? $INPUT.setAttribute('required', required_1) : null
    autofocus_1 ? $INPUT.setAttribute('autofocus', autofocus_1) : null
    readonly_1 ? $INPUT.setAttribute('readonly', readonly_1) : null

    const $LABEL = $C('label')
    $LABEL.setAttribute('for', name_1)
    $LABEL.textContent = placeholder_1

    $DIV1_1.insertAdjacentElement("beforeend", $INPUT)
    $DIV1_1.insertAdjacentElement("beforeend", $DIV1_1_1)
    $DIV1_1.insertAdjacentElement("beforeend", $LABEL)

    $DIV1.insertAdjacentElement('beforeend', $DIV1_1)
    return $DIV1
}

export function inputBtn(class_1, value_1, action_1) {

    const $DIV1 = $C('form')
    $DIV1.classList.add('submit-btn')
    $DIV1.setAttribute('action', action_1)

    const $DIV1_1 = $C('div')
    $DIV1_1.classList.add('input-data')

    const $DIV1_1_1 = $C('div')
    $DIV1_1_1.classList.add('inner')

    const $INPUT = $C('input')
    $INPUT.classList.add('btn')
    $INPUT.classList.add('ipt')
    class_1 ? $INPUT.classList.add(class_1) : null
    $INPUT.setAttribute('type', 'submit')
    value_1 ? $INPUT.setAttribute('value', value_1) : null

    $DIV1_1.insertAdjacentElement("beforeend", $INPUT)
    $DIV1_1.insertAdjacentElement("beforeend", $DIV1_1_1)

    $DIV1.insertAdjacentElement('beforeend', $DIV1_1)

    return $DIV1
}