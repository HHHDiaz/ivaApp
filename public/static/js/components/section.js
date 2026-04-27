import { $, $MAIN, ele, img } from "../helpers/variables.js"

export default function section (){
    $MAIN.insertAdjacentElement('beforeend', ele('section', 'section', ''))
    const $SECTION = $('.section')
    // $SECTION.insertAdjacentElement('beforeend', img('./static/assets/2.jpg','imgSec1','imgSec1'))
    // $SECTION.insertAdjacentElement('beforeend', ele('article','article',''))
}


