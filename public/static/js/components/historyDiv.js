import { API } from "../helpers/api.js";
import { fetching } from "../helpers/fetching.js";
import { $, $All, $C, ele, inputBtn, inputFormTN } from "../helpers/variables.js";

export default function historyDiv() {
    $('.divSection1').insertAdjacentElement('beforeend', ele('div', 'historyDiv', ''))
    $('.historyDiv').insertAdjacentElement('beforeend', ele('h2', 'clinicHistoryTitle', 'Historia clínica'))
    $('.historyDiv').insertAdjacentElement('beforeend', ele('form', 'clinicHistory', ''))
    // $('.historyDiv').insertAdjacentElement('beforeend', ele('div', 'clinicHistoryBtn', ''))
    // $('.clinicHistoryBtn').insertAdjacentElement('beforeend', inputBtn('histNext', 'Siguiente', ''))
    // $('.clinicHistory').insertAdjacentElement('beforeend', ele('form', 'antecedentesDiv1', ''))
    $('.clinicHistory').insertAdjacentElement('beforeend', ele('h3', 'antecedentesDivTitle', 'Datos del paciente:'))
    // $('.antecedentesDiv1').insertAdjacentElement('beforeend', ele('div', 'antecedentesDiv1Div1', ''))
    $('.clinicHistory').insertAdjacentElement('beforeend', inputFormTN('fechaIpt', '', 'date', '', 'Fecha de nacimiento:', '', '', '', '', 'required', '', ''))
    // $('.antecedentesDiv1Div1').insertAdjacentElement('beforeend', inputFormTN('ageIpt', '', 'text', '', 'Edad:', '', '', '', '', 'required', '', ''))
    $('.clinicHistory').insertAdjacentElement('beforeend', inputFormTN('nameIpt', '', 'text', '', 'Nombre:', '', '', '', '', 'required', '', ''))
    $('.clinicHistory').insertAdjacentElement('beforeend', inputFormTN('addressIpt', '', 'text', '', 'Domicilio:', '', '', '', '', 'required', '', ''))
    // $('.antecedentesDiv1').insertAdjacentElement('beforeend', ele('div', 'antecedentesDiv1Div2', ''))
    $('.clinicHistory').insertAdjacentElement('beforeend', inputFormTN('mailIpt', '', 'mail', '', 'Correo electrónico:', '', '', '', '', 'required', '', ''))
    $('.clinicHistory').insertAdjacentElement('beforeend', inputFormTN('celIpt', '', 'text', '', 'Celular:', '', '', '', '', 'required', '', ''))
    $('.clinicHistory').insertAdjacentElement('beforeend', ele('div', 'ipthis', ''))
    $('.ipthis').innerHTML = `
        <legend>Sexo:</legend>
        <label for="male">Masculino</label>
        <input type="radio" id="male" name="sexo" value="male" />
        <label for="fame">Femenino</label>
        <input type="radio" id="fame" name="sexo" value="fame" />
    `

    // $('.clinicHistory').insertAdjacentElement('beforeend', ele('div', 'antecedentesDiv2', ''))
    $('.antecedentesDiv2').insertAdjacentElement('beforeend', ele('h3', 'antecedentesDivTitle', 'Antecedentes:'))
    $('.antecedentesDiv2').insertAdjacentElement('beforeend', inputFormTN('iqIpt', '', 'text', '', 'Padre otutor:', '', '', '', '', 'required', '', ''))
    $('.antecedentesDiv2').insertAdjacentElement('beforeend', inputFormTN('iqIpt', '', 'text', '', 'Escolaridad:', '', '', '', '', 'required', '', ''))
    $('.antecedentesDiv2').insertAdjacentElement('beforeend', inputFormTN('alergIpt', '', 'text', '', 'Alergias:', '', '', '', '', 'required', '', ''))
    $('.antecedentesDiv2').insertAdjacentElement('beforeend', inputFormTN('vacunaIpt', '', 'text', '', 'Esquema de vacunas:', '', '', '', '', 'required', '', ''))
    // $('.antecedentesDiv2').insertAdjacentElement('beforeend', inputFormTN('familyIpt', '', 'text', '', 'Heredo familiares:', '', '', '', '', 'required', '', ''))
    // $('.antecedentesDiv2').insertAdjacentElement('beforeend', inputFormTN('pato', '', 'text', '', 'Patológicos:', '', '', '', '', 'required', '', ''))
    $('.clinicHistory').insertAdjacentElement('beforeend', ele('div', 'antecedentesDiv3', ''))
    $('.antecedentesDiv3').insertAdjacentElement('beforeend', ele('div', 'famDiv', ''))
    $('.clinicHistory').insertAdjacentElement('beforeend', ele('div', 'antecedentesDiv4', ''))
    $('.antecedentesDiv4').insertAdjacentElement('beforeend', ele('div', 'famDiv1', ''))
    let heredoFamObj = [
        { patology: 'alcolismo' }, 
        { patology: 'cardiopatías' },
        { patology: 'diabetes' }, 
        { patology: 'epilepsia' }, 
        { patology: 'enf. mental o nerviosa' }, 
        { patology: 'hemofílicos' }, 
        { patology: 'hepatitis' }, 
        { patology: 'hipertensión' }, 
        { patology: 'obesidad' }, 
        { patology: 'oncológicas' }, 
        { patology: 'reumatológicas' }, 
        { patology: 'tabaquismo' }, 
        { patology: 'toxicomannias' }, 
        { patology: 'tuberculosis' },
        { patology: 'otras' }, 
        { patology: 'niega antecedentes' }
    ]
    let patologyObj = [
        { patology: 'alcoholismo' }, 
        { patology: 'alergias' }, 
        { patology: 'asma' }, 
        { patology: 'amigdalitis de rep.' }, 
        { patology: 'caries' }, 
        { patology: 'cardiopatías' }, 
        { patology: 'convulsiones' }, 
        { patology: 'diarreas frecuentes' }, 
        { patology: 'estrabismo' }, 
        { patology: 'hepatitis' }, 
        { patology: 'malformaciones' }, 
        { patology: 'meningitis' }, 
        { patology: 'mutilaciones' }, 
        { patology: 'otras' }, 
        { patology: 'parásitos intestinales' }, 
        { patology: 'respiración oral' }, 
        { patology: 'tabaquismo' }, 
        { patology: 'tos persistente' }, 
        { patology: 'toxicomanías' }, 
        { patology: 'traumatismos severos' }, 
        { patology: 'tuberculosis' }, 
        { patology: 'niega antecedentes' }
    ]

    const DIV = $C('div')
    DIV.classList.add('divListP')

    for (const p in heredoFamObj) {
        const element = heredoFamObj[p];
        DIV.innerHTML += `
        <div class="patologyDiv">
            <input type="checkbox" id="${element.patology}" name="${element.patology}" />
            <label for="${element.patology}">${element.patology}:</label>
        </div>
        `
    }

    $('.famDiv').insertAdjacentElement('beforeend', ele('h3', 'famDivTitle', 'Antecedentes hereditarios'))
    $('.famDiv').insertAdjacentElement('beforeend', DIV)

    $All('.patologyDiv').forEach(d => {
        d.insertAdjacentElement('beforeend', inputFormTN('', '', 'text', '', 'Detalle:', '', '', '', '', 'required', '', ''))
    })

    const DIV1 = $C('div')
    DIV1.classList.add('divListP1')

    for (const p in patologyObj) {
        const element = patologyObj[p];
        DIV1.innerHTML += `
        <div class="patologyDiv1">
            <input type="checkbox" id="${element.patology}" name="${element.patology}" />
            <label for="${element.patology}">${element.patology}:</label>
        </div>
        `
    }

    $('.famDiv1').insertAdjacentElement('beforeend', ele('h3', 'famDivTitle', 'Antecedentes personales'))
    $('.famDiv1').insertAdjacentElement('beforeend', DIV1)

    $All('.patologyDiv1').forEach(d => {
        d.insertAdjacentElement('beforeend', inputFormTN('', '', 'text', '', 'Detalle:', '', '', '', '', 'required', '', ''))
    })



    $('.histNext').addEventListener('click', nextHis)

    function nextHis(e) {
        e.preventDefault()
        $('.antecedentesDiv1').style.visibility = 'hidden'
        $('.antecedentesDiv1').style.zIndex = '0'
        $('.antecedentesDiv2').style.visibility = 'visible'
        $('.antecedentesDiv2').style.zIndex = '10'
        $('.clinicHistoryBtn').innerHTML = ''
        $('.clinicHistoryBtn').insertAdjacentElement('beforeend', inputBtn('histPrev', 'Atrás', ''))
        $('.clinicHistoryBtn').insertAdjacentElement('beforeend', inputBtn('histNext2', 'Siguiente', ''))

        $('.histPrev').addEventListener('click', prevHis)
        $('.histNext2').addEventListener('click', next2His)

    }

    function next2His(e) {
        e.preventDefault()
        $('.antecedentesDiv2').style.visibility = 'hidden'
        $('.antecedentesDiv2').style.zIndex = '0'
        $('.antecedentesDiv3').style.visibility = 'visible'
        $('.antecedentesDiv3').style.zIndex = '10'
        $('.clinicHistoryBtn').innerHTML = ''
        $('.clinicHistoryBtn').insertAdjacentElement('beforeend', inputBtn('histPrev1', 'Atrás', ''))
        $('.clinicHistoryBtn').insertAdjacentElement('beforeend', inputBtn('histNext2', 'Siguiente', ''))

        $('.histPrev1').addEventListener('click', prev1His)
        $('.histNext2').addEventListener('click', next3His)

    }

    function next3His(e) {
        e.preventDefault()
        $('.antecedentesDiv3').style.visibility = 'hidden'
        $('.antecedentesDiv3').style.zIndex = '0'
        $('.antecedentesDiv4').style.visibility = 'visible'
        $('.antecedentesDiv4').style.zIndex = '10'
        $('.clinicHistoryBtn').innerHTML = ''
        $('.clinicHistoryBtn').insertAdjacentElement('beforeend', inputBtn('histPrev1', 'Atrás', ''))
        $('.clinicHistoryBtn').insertAdjacentElement('beforeend', inputBtn('sendHis', 'Enviar', ''))

        $('.histPrev1').addEventListener('click', prev2His)
        $('.sendHis').addEventListener('click', sendHis)

    }

    function prevHis(e) {
        e.preventDefault()
        $('.antecedentesDiv2').style.visibility = 'hidden'
        $('.antecedentesDiv2').style.zIndex = '0'
        $('.antecedentesDiv1').style.visibility = 'visible'
        $('.antecedentesDiv1').style.zIndex = '10'
        $('.clinicHistoryBtn').innerHTML = ''
        $('.clinicHistoryBtn').insertAdjacentElement('beforeend', inputBtn('histNext1', 'Siguiente', ''))
        $('.histNext1').addEventListener('click', nextHis)

    }

    function prev1His(e) {
        e.preventDefault()
        $('.antecedentesDiv3').style.visibility = 'hidden'
        $('.antecedentesDiv3').style.zIndex = '0'
        $('.antecedentesDiv2').style.visibility = 'visible'
        $('.antecedentesDiv2').style.zIndex = '10'
        $('.clinicHistoryBtn').innerHTML = ''
        $('.clinicHistoryBtn').insertAdjacentElement('beforeend', inputBtn('histPrev1', 'Atrás', ''))
        $('.clinicHistoryBtn').insertAdjacentElement('beforeend', inputBtn('histNext1', 'Siguiente', ''))
        $('.histPrev1').addEventListener('click', prevHis)
        $('.histNext1').addEventListener('click', next2His)

    }

    function prev2His(e) {
        e.preventDefault()
        $('.antecedentesDiv4').style.visibility = 'hidden'
        $('.antecedentesDiv4').style.zIndex = '0'
        $('.antecedentesDiv3').style.visibility = 'visible'
        $('.antecedentesDiv3').style.zIndex = '10'
        $('.clinicHistoryBtn').innerHTML = ''
        $('.clinicHistoryBtn').insertAdjacentElement('beforeend', inputBtn('histPrev1', 'Atrás', ''))
        $('.clinicHistoryBtn').insertAdjacentElement('beforeend', inputBtn('histNext2', 'Siguiente', ''))
        $('.histPrev1').addEventListener('click', prev1His)
        $('.histNext2').addEventListener('click', next3His)

    }

    function sendHis(e) {
        e.preventDefault()

        let fechaNacimiento = $('.fechaIpt').value
        let edad = $('.ageIpt').value
        let nombre = $('.nameIpt').value
        let direccion = $('.addressIpt').value
        let mail = $('.mailIpt').value
        let cel = $('.celIpt').value
        let sexo = $('input[name="sexo"]:checked') ? $('input[name="sexo"]:checked').value : null
        let iq = $('.iqIpt').value
        let familia = $('.familyIpt').value
        let pato = $('.pato').value
        let alergias = $('.alergIpt').value
        let vacunas = $('.vacunaIpt').value

        const NEWOBJ = { sheet: 'clinicHistory', fechaNacimiento, edad, nombre, direccion, mail, cel, sexo, iq, familia, pato, alergias, vacunas }
        console.log(NEWOBJ)

        // fetching(`${API}`, 'clinicHistory', 'POST', NEWOBJ)
    }
}