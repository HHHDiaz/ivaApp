import { slider } from "../helpers/slider.js"
import { $, $MAIN, ele, inputBtn } from "../helpers/variables.js"

export default function init() {
    $('.section').insertAdjacentElement('beforeend', ele('div', 'banner', ''))
    $('.banner').insertAdjacentElement('beforeend', ele('div', 'banner1', ''))
    $('.banner1').insertAdjacentElement('beforeend', ele('h2', 'bannerH3', '¡Hola!'))
    $('.banner1').insertAdjacentElement('beforeend', ele('h4', 'bannerH4', 'Soy Ivana Ustariz,'))
    $('.banner1').insertAdjacentElement('beforeend', ele('h4', 'bannerH4', 'Médico Especialista en Pediatría, medicina general y asesora de lactancia.'))
    $('.banner1').insertAdjacentElement('beforeend', inputBtn('schedule', 'Agendar cita', '/schedule'))
    $('.banner').insertAdjacentElement('beforeend', ele('div', 'banner2', ''))
    $('.banner2').insertAdjacentElement('beforeend', ele('div', 'triangulo-redondeado', ''))
    $('.banner2').insertAdjacentElement('beforeend', ele('div', 'svgContainer', ''))
    $('.svgContainer').innerHTML = '<img src="./static/assets/img/pediatra.svg" alt="Mi SVG">'

    slider()
}