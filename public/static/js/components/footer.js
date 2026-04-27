import { $, $MAIN, ele } from "../helpers/variables.js"

export default function footer(){
    $MAIN.insertAdjacentElement('beforeend', ele('footer', 'footer', ''))
    const $FOOTER = $('.footer')
    $FOOTER.insertAdjacentElement('beforeend', ele('p', 'pFooter6', '© 2025 Harold Díaz. Todos los derechos reservados'))
}