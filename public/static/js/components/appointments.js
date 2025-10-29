import { $, $All, ele } from "../helpers/variables.js";

export function appointments(json) {

    $('.section').insertAdjacentElement('beforeend', ele('div', 'appointment', ''))

    const UNIQUEJSON = json.filter((value, index, self) =>
        index === self.findIndex((t) => (
            t.scheduledDate === value.scheduledDate
        ))
    )

    $('.appointment').innerHTML = `
    <h3>Citas reservadas</h3>   
    ${UNIQUEJSON.map(d => `<div class="dateContainer"><div class="dates"><p class="listDate" >${new Date(d.scheduledDate).toLocaleDateString("es-BO")}</p><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="var(--main-color)" viewBox="0 0 16 16"><path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/></svg></div></div>`).join("")}
    `

    $All('.dates').forEach(r => r.addEventListener('click', e => {
        $('.nDiv') ? $All('.nDiv').forEach(a => a.remove()) : null
        const CLICK = e.target
        const DIV = CLICK.closest('.dateContainer')
        const ROW = DIV.querySelector('svg')
        ROW.classList.toggle('row')
        const LISTDATE = DIV.querySelector('.listDate')
        const DATEFILTER = json.filter(v => new Date(v.scheduledDate).toLocaleDateString("es-BO") == LISTDATE.textContent)
        DATEFILTER.map(d => {
            const NODO = ele('div', 'nDiv', `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="var(--main-color)" class="dot" viewBox="0 0 16 16"><path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/></svg><p>${new Date(d.hour).toLocaleTimeString("es-BO")}</p><div><p>${d.name}</p><p>${d.consult}</p></div>`)
            DIV.insertAdjacentElement('beforeend', NODO);
        })
        if ($('.row')) {
            $('.row').addEventListener('click', e=>{
                        e.stopPropagation()
            $('.nDiv')?$All('.nDiv').forEach(a=>a.remove()):null
            $('.row')?$('.row').classList.remove('row'):null
            })
        }
    }))
    // $('.appointment').addEventListener('click',e=>{
    //     e.stopPropagation()
    //     $('.nDiv')?$All('.nDiv').forEach(a=>a.remove()):null
    //     $('.row')?$All('.row').forEach(a=>a.classList.remove('row')):null
    // })
}