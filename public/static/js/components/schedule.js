import { API } from "../helpers/api.js"
import { fetching } from "../helpers/fetching.js"
import { $, $All, $C, ele, inputBtn, inputFormTN } from "../helpers/variables.js"

export function schedule(json) {
    $('.section').insertAdjacentElement('beforeend', ele('div', 'schedule', ''))
    $('.schedule').innerHTML = `
    <div class="registerSchedule">
        <h3>Selecciona una fecha:</h3>
        <div class="selectDate">
            <select class ="selectoption1" name="date" id="date">
                <option class= "listDate" value=""></option>
            </select>
        </div>
        <h3 class="titleHour"></h3>
        <div class="selectHour"></div>
    </div>
    `
    const DIVOPTION = $C('div')
    DIVOPTION.classList.add('divooption')
    DIVOPTION.innerHTML = `
    <label class ="labeloption" for="body">Tipo de consulta</label>
    <select class ="selectoption" name="cuerpo" id="body">
        <option class= "listCuerpo" value=""></option>
        <option class= "listCuerpo" value="Consulta pediátrica">Consulta pediátrica</option>
        <option class= "listCuerpo" value="Consulta general">Consulta general</option>
    </select>
    `

    // $('.registerSchedule').insertAdjacentElement('beforeend', inputFormTN('patient', '', 'text', '', 'Registra tu nombre:', '', '', '', '', '', 'required', ''))
    $('.registerSchedule').insertAdjacentElement('beforeend', inputFormTN('enrollmentValue', '', 'text', '', 'Matrícula:', '', '', '', '', '', 'required', ''))
    $('.registerSchedule').insertAdjacentElement('beforeend', DIVOPTION)
    $('.registerSchedule').insertAdjacentElement('beforeend', inputBtn('scheduleBtn', 'Agendar', '/scheduleSucces'))
    $All('.ipt').forEach(i=>i.addEventListener('focus',()=>i.style.color='var(--dark-color)'))
    scheduleFun(json)
}

function scheduleFun(json) {
    $('.scheduleBtn').disabled = true
    const UNIQUEJSON = json.filter((value, index, self) =>
        index === self.findIndex((t) => (
            t.date === value.date
        ))
    )
    
    UNIQUEJSON.forEach(el => $('.selectoption1').innerHTML += `<option value="${new Date(el.date).toLocaleDateString("es-BO")}">${new Date(el.date).toLocaleDateString("es-BO")}</option>`)
    
    $('.selectoption1').addEventListener('change', () => {
        $('.titleHour').innerHTML = 'Citas disponibles:'
        $('.selectHour').innerHTML = ''
        const DATAFILTER = json.filter(dt => new Date(dt.date).toLocaleDateString("es-BO") == $('.selectoption1').value)

        if (DATAFILTER.length < 1){
            $('.selectHour').innerHTML = 'Disculpa, hoy no podré atenderte. '
        } else {
            DATAFILTER.forEach(el => $('.selectHour').innerHTML += `<div data-idDate="${el.IdDate}" class="hour">${el.hour}</div>`)
            $All('.hour').forEach(h => {
                h.addEventListener('click', e => {
                    $('.hourSelect') ? $('.hourSelect').classList.remove('hourSelect') : null
                    $All('.hour').forEach(k => {
                        k.style.removeProperty('background-color')
                        k.style.removeProperty('color')
                    })
                    const CLICK = e.target
                    const DIVHOUR = CLICK.closest('.hour')
                    DIVHOUR.style.backgroundColor = 'var(--main-color)'
                    DIVHOUR.style.color = 'var(--light-color)'
                    DIVHOUR.classList.add('hourSelect')
                    $('.scheduleBtn').disabled = false
                })
            })
            scheduleSend()
        }
    })
}

function scheduleSend() {
    $('.scheduleBtn').addEventListener('click', e => {
        e.preventDefault()
        let dateAppointment = $('.selectoption1').value
        let hour = $('.hourSelect').textContent
        let enrollment = $('.enrollmentValue').value
        let iddate = $('.hourSelect').dataset.iddate
        let consult = $('.selectoption').value

        const OBJSCHEDULE = {'sheet':'Appointment', dateAppointment, hour, enrollment, iddate, consult }
        fetching(API, 'schedule', 'POST', OBJSCHEDULE)
    })
}