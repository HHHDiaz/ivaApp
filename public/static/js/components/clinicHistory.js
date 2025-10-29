import { API } from "../helpers/api.js";
import { fetching } from "../helpers/fetching.js";
import { $, ele, inputBtn, inputFormTN } from "../helpers/variables.js";

export function clinicHistory() {
    $('.section').insertAdjacentElement('beforeend', ele('div', 'divSearch', ''))
    $('.divSearch').insertAdjacentElement('beforeend', inputFormTN('searchHistory', '', 'text', '', 'Inroduce Nombre o matrícula.', '', '', '', '', '', 'autofocus', ''))
    $('.divSearch').insertAdjacentElement('beforeend', inputBtn('searchBtn', 'Buscar', 'GET'))
    $('.searchBtn').addEventListener('click', clickSearch)
}

function clickSearch(e) {
    e.preventDefault()
    const VALUE = $('.searchHistory').value || 'all'
    const PATH = location.pathname
    fetching(`${API}?sheet=Users&path=${PATH.slice(1)}&filter=${VALUE}&token=${JSON.parse(localStorage.getItem('token'))}`, 'dataHistory', 'GET', '')
}

export function dataSearch(json) {
    $('.searchData')?$('.searchData').remove():null
    $('.section').insertAdjacentElement('beforeend', ele('div', 'searchData', ''))
    let data = json.filter((value, index, self) =>
        index === self.findIndex((t) => (
            t.pacientID === value.pacientID
        ))
    )
    for (const d in data) {
       $('.searchData').innerHTML += `
        <div class="divDataSearch">
            <div class = "divDataSearchTitle">
                <h3>Paciente</h3>
            </div>
            <div class = "divDataSearchID">
                <p>Matrícula:</p>
                <h4>${data[d].pacientID}</h4>
            </div>
            <div class = "divDataSearchName">
                <p>Nombre:</p>
                <h4>${data[d].name}</h4>
            </div>
        </div>
        `
    }
}