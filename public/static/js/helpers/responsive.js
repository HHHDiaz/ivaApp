import { $ } from "./variables.js";

export default function responsive() {
  const ANCHO = window.innerWidth;
  const $SVGM = $('.svgDivNavbar1')
  const $SVGX = $('.svgDivNavbar2')

  if (ANCHO < 768) {
    $SVGM.style.display = 'flex';
    $SVGX.style.display = 'none';
    $('.main').style.marginTop = '10vh'
    $('.main').style.height = '90vh'
    $('.section').style.height = '85vh'
    $('.banner') ? $('.banner').style.marginBottom = '5vh' : null
    $('.banner') ? $('.banner').style.height = '50vh' : null
    $('.navbar').style.display = 'none'
    $('.navDivPC1').classList.add('navDivCel1')
  } else {
    $SVGM.style.display = 'none';
    $SVGX.style.display = 'none';
    $('.main').style.marginTop = '25vh'
    $('.main').style.height = '75vh'
    $('.section').style.height = '75vh'
    $('.banner') ? $('.banner').style.marginBottom = '0px' : null
    $('.banner') ? $('.banner').style.height = '40vh' : null
    $('.navbar').style.display = 'flex';
    $('.navbar').classList.remove('navCel')
    $('.navDivPC1').classList.remove('navDivCel1')
  }
}