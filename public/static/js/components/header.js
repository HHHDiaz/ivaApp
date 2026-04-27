import { $, $MAIN, a, ele, img } from "../helpers/variables.js"

export default function header(data){
    
    $MAIN.insertAdjacentElement('beforeend', ele('header', 'header', ''))
    
    const $HEADER = $('.header')
    $HEADER.insertAdjacentElement('beforeend', a('', 'aHeader', '/'))
    $('.aHeader').insertAdjacentElement('beforeend', img('./static/assets/img/logo.svg', 'logo', 'imgLogo'))
    $HEADER.insertAdjacentElement('beforeend', ele('div','divHeader',''))
    const $DIVHEADER = $('.divHeader')
    $DIVHEADER.insertAdjacentElement('beforeend', ele('h1','title','Dra. Ivana Ustariz'))
    $DIVHEADER.insertAdjacentElement('beforeend', ele('h2','subTitle','Pediatra'))
    console.log(data)
    if (!data){
        $HEADER.insertAdjacentElement('beforeend', a('', 'iconUser', '/login'))
        $('.iconUser').innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="var(--main-color)" class="userIcon" viewBox="0 0 16 16"><path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/><path fill-rule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"/></svg>'
    } else {
        if (data.patient.length > 0){
            $HEADER.insertAdjacentElement('beforeend', a('', 'iconUser', '/profile'))
            $('.iconUser').innerHTML = 'P'
        } else {
            return
        }
    }
    
}