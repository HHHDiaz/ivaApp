import { $, $All } from "../helpers/variables.js";
export function dates() {

    $('.section').innerHTML = `
        <h3 class ="dateTitle">Fechas</h3>
        <div class="datesDiv">
            <div class="calendar-container">
                <div class="calendar-header">
                    <button id="prev">◀</button>
                    <h2 id="monthYear"></h2>
                    <button id="next">▶</button>
                </div>
                <div class="calendar-days">
                    <div>Dom</div><div>Lun</div><div>Mar</div><div>Mié</div><div>Jue</div><div>Vie</div><div>Sáb</div>
                </div>
                <div id="calendar"></div>
            </div>
            <div class="hoursDiv">
            </div>
        </div>
        `

    const calendar = document.getElementById("calendar");
    const monthYear = document.getElementById("monthYear");
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");

    let date = new Date();

    function renderCalendar() {
        const year = date.getFullYear();
        const month = date.getMonth();

        // Primer día del mes
        const firstDay = new Date(year, month, 1).getDay();
        // Número de días en el mes
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        calendar.innerHTML = "";
        monthYear.textContent = `${date.toLocaleString("es-ES", { month: "long" })} ${year}`;

        // Espacios vacíos antes del primer día
        for (let i = 0; i < firstDay; i++) {
            const emptyCell = document.createElement("div");
            calendar.appendChild(emptyCell);
        }

        // Días del mes
        for (let day = 1; day <= daysInMonth; day++) {
            let dateToday = `${month + 1}/${day}/${year}`
            const dayCell = document.createElement("div");
            dayCell.dataset.date = dateToday
            dayCell.textContent = day;
            calendar.appendChild(dayCell);
            if (new Date(dateToday).setHours(0, 0, 0, 0) < new Date().setHours(0, 0, 0, 0)) {
                dayCell.classList.add('divDay1')
            } else {
                dayCell.classList.add('divDay')
                dayCell.addEventListener('click', clickDate)
            }

        }
    }

    function clickDate(e) {
        const CLICK = e.target
        const DIV = CLICK.closest('.divDay')
        const MONTH = $('#monthYear').textContent
        const DAY = DIV.textContent
        DIV.removeEventListener('click', clickDate)
        DIV.classList.add('divDayAll')
        setTimeout(() => {
            DIV.innerHTML = `
                <div class="hourDayContainer">
                    <div class="hourDayTitle">
                        <h3 class="hourDayH3">${DAY}</h3> 
                        <p>${MONTH}</p>         
                    </div>
                    <div class="hourDay">
                        <p class="hourDayP">9:00</p>
                        <p class="hourDayP">9:30</p>
                        <p class="hourDayP">10:00</p>
                        <p class="hourDayP">10:30</p>
                        <p class="hourDayP">11:00</p>
                        <p class="hourDayP">11:30</p>
                        <p class="hourDayP">12:00</p>
                        <p class="hourDayP">12:30</p>
                        <p class="hourDayP">13:00</p>
                        <p class="hourDayP">13:30</p>
                        <p class="hourDayP">14:00</p>
                        <p class="hourDayP">14:30</p>
                        <p class="hourDayA">Todo</p>
                    </div>
                </div>
                <div class="hourDayBtn">
                    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="var(--second-color)" class="x" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="var(--main-color)" class="check" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="m10.97 4.97-.02.022-3.473 4.425-2.093-2.094a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"/></svg> 
                </div>
        `
            $('.x').addEventListener('click', e => {
                e.stopPropagation()
                e.preventDefault()
                const CLICK1 = e.target
                const DIV1 = CLICK1.closest('.divDay')
                DIV1.addEventListener('click', clickDate)
                DIV1.classList.remove('divDayAll')
                DIV1.innerHTML = $('.hourDayH3').textContent

            })
            
            $('.hourDayA').addEventListener('click', e => {
                e.stopPropagation()
                e.preventDefault()
                const CLICK1 = e.target
                CLICK1.textContent == 'Todo' ? CLICK1.textContent = 'Quitar' : CLICK1.textContent = 'Todo'
                CLICK1.classList.toggle('hourDayAll')
                $('.hourDayPS')?$All('.hourDayPS').forEach(c =>c.classList.remove('hourDayPS')):null
                $All('.hourDayP').forEach(c => {
                    CLICK1.textContent == 'Todo' ?c.classList.remove('hourDayPS'):c.classList.add('hourDayPS')
                })        
            })
            $All('.hourDayP').forEach(c => {
                c.addEventListener('click', e => {
                    e.stopPropagation()
                    e.preventDefault()
                    c.classList.toggle('hourDayPS')
                })
            })
            $('.check').addEventListener('click', e => {
                e.stopPropagation()
                e.preventDefault()
                const CLICK1 = e.target
                $All('.hourDayPS').forEach(c => {
                
                console.log(c.textContent)
            })
            })
        }, 300)
    }

    prevBtn.addEventListener("click", () => {
        date.setMonth(date.getMonth() - 1);
        renderCalendar();
    });

    nextBtn.addEventListener("click", () => {
        date.setMonth(date.getMonth() + 1);
        renderCalendar();
    });

    renderCalendar();

}
