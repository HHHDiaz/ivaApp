import { $, ele } from "../helpers/variables.js"

export default function footer(){
    const $FOOTER = $('.footer')
    $FOOTER.insertAdjacentElement('beforeend', ele('p', 'pFooter6', '© 2025 Harold Díaz. Todos los derechos reservados'))
}