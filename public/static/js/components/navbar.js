import { $, $All, a, ele, inputBtn } from "../helpers/variables.js"

export default function navbar(){
    const $NAVBAR = $('.navbar')
    $NAVBAR.insertAdjacentElement('beforeend', ele('div','navDivPC1',''))
    const $NAVDIV1 = $('.navDivPC1')
    $NAVDIV1.insertAdjacentElement('beforeend', ele('div','nav5',''))
    const $NAV5 = $('.nav5')
    $NAV5.insertAdjacentElement('beforeend', a('Solicita tu matrícula','enrollment','/enrollment'))
    $NAVDIV1.insertAdjacentElement('beforeend', ele('div','nav1',''))
    const $NAV1 = $('.nav1')
    $NAV1.insertAdjacentElement('beforeend', a('Consulta general','inning','/inning'))
    $NAVDIV1.insertAdjacentElement('beforeend', ele('div','nav2',''))
    const $NAV2 = $('.nav2')
    $NAV2.insertAdjacentElement('beforeend', a('Consulta pediátrica','init','/init'))
    $NAVDIV1.insertAdjacentElement('beforeend', ele('div','nav3',''))
    const $NAV3 = $('.nav3')
    $NAV3.insertAdjacentElement('beforeend', a('Asesoría de lactancia','Breastfeeding','/breastfeeding'))
    $NAVDIV1.insertAdjacentElement('beforeend', ele('div','nav4',''))
    const $NAV4 = $('.nav4')
    $NAV4.insertAdjacentElement('beforeend', a('Configuración','Setting','/setting'))
    $NAVBAR.insertAdjacentElement('beforeend', ele('div','navDivPC2',''))
    const $NAVDIV2 = $('.navDivPC2')
    !localStorage.getItem('token')?$NAVDIV2.insertAdjacentElement('beforeend', inputBtn('login','Ingresar','/login')):$NAVDIV2.insertAdjacentElement('beforeend', inputBtn('login','Menu','/admin'))
    $All('a').forEach(a=>a.addEventListener('click',e=>{
        e.preventDefault()
        $('.navCel')?$('.navCel').classList.add('navbar'):null
        $('.navCel')?$('.navbar').style.display ='none':null
        $('.navCel')?$('.svgDivNavbar1').style.display = 'block':null
        $('.navCel')?$('.svgDivNavbar2').style.display = 'none':null
        location.assign(`${a.href}`)
    }))
    $('.login').addEventListener('click',e=>{
        e.preventDefault()
        $('.navCel')?$('.navCel').classList.add('navbar'):null
        $('.navCel')?$('.navbar').style.display ='none':null
        $('.navCel')?$('.svgDivNavbar1').style.display = 'block':null
        $('.navCel')?$('.svgDivNavbar2').style.display = 'none':null
        e.target.value == 'Menu' ? location.assign(`/admin`) : location.assign('/login')
    })
}