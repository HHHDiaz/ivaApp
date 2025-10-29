import { $, ele } from "../helpers/variables.js"

export function atention(){
    
    $('.section').insertAdjacentElement('beforeend', ele('div', 'atention', ''))
    $('.atention').innerHTML = `
    <div class="atentionTitle">
        <h2>Atención de pacientes</h2>
    </div>
    <div class="atentionContainer">
        <div class="atentionContainer1">
            <h3><h3>
        </div>
        <div class="atentionContainer2">
        </div>
    </div>
    `
}