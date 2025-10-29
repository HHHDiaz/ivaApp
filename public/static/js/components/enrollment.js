import { API } from "../helpers/api.js";
import { fetching } from "../helpers/fetching.js";
import { $, $All, ele, inputBtn, inputFormTN } from "../helpers/variables.js";

export default function enrollment() {
    $('.section').insertAdjacentElement('beforeend', ele('div', 'historyDiv', ''))
        $('.historyDiv').insertAdjacentElement('beforeend', ele('h2', 'clinicHistoryTitle', 'Historia clínica'))
        $('.historyDiv').insertAdjacentElement('beforeend', ele('h3', 'antecedentesDivTitle', 'Datos del paciente:'))
        $('.historyDiv').insertAdjacentElement('beforeend', ele('form', 'clinicHistory', ''))
        $('.clinicHistory').insertAdjacentElement('beforeend', inputFormTN('fechaIpt', '', 'date', '', 'Fecha de nacimiento:', '', '', '', '', 'required', '', ''))
        $('.clinicHistory').insertAdjacentElement('beforeend', inputFormTN('nameIpt', '', 'text', '', 'Nombre completo:', '', '', '', '', 'required', '', ''))
        $('.clinicHistory').insertAdjacentElement('beforeend', inputFormTN('addressIpt', '', 'text', '', 'Domicilio:', '', '', '', '', 'required', '', ''))
        $('.clinicHistory').insertAdjacentElement('beforeend', inputFormTN('mailIpt', '', 'mail', '', 'Correo electrónico:', '', '', '', '', 'required', '', ''))
        $('.clinicHistory').insertAdjacentElement('beforeend', inputFormTN('celIpt', '', 'text', '', 'Celular:', '', '', '', '', 'required', '', ''))
        $('.clinicHistory').insertAdjacentElement('beforeend', ele('div', 'ipthis', ''))
        $('.ipthis').innerHTML = `
        <legend>Sexo:</legend>
        <label for="male">Masculino</label>
        <input type="radio" id="male" name="sexo" value="masculino" />
        <label for="fame">Femenino</label>
        <input type="radio" id="fame" name="sexo" value="femenino" />
        `
        $('.clinicHistory').insertAdjacentElement('beforeend', inputBtn('histNext', 'Enviar', ''))
        
        $All('.ipt').forEach(i=>i.addEventListener('focus',()=>i.style.color='var(--dark-color)'))
    $('.histNext').addEventListener('click', sendHis)

    function sendHis(e) {
        e.preventDefault()

        let birthdate = $('.fechaIpt').value
        let name = $('.nameIpt').value
        let address = $('.addressIpt').value
        let mail = $('.mailIpt').value
        let phone = $('.celIpt').value
        let sex = $('input[name="sexo"]:checked') ? $('input[name="sexo"]:checked').value : null
        
        const NEWOBJ = { sheet: 'Enrollment', birthdate, name, address, mail, phone, sex }
        console.log(NEWOBJ)

        fetching(`${API}`, 'enrollment', 'POST', NEWOBJ)
    }
}