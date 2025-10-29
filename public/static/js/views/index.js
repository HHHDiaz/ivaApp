import footer from "../components/footer.js"
import header from "../components/header.js"
import navbar from "../components/navbar.js"
import section from "../components/section.js"
import { $, $MAIN, ele } from "../helpers/variables.js"

export default function index() {
    $MAIN.insertAdjacentElement('beforeend', ele('header', 'header', ''))
    // $MAIN.insertAdjacentElement('beforeend', ele('navbar', 'navbar', ''))
    $MAIN.insertAdjacentElement('beforeend', ele('section', 'section', ''))
    $MAIN.insertAdjacentElement('beforeend', ele('footer', 'footer', ''))
    header()
    // navbar()
    section()
    footer()
}

