import { $ } from "../helpers/variables.js";

export default function calendar(){
    $('.divSection1').innerHTML=`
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
    </div>`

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
            let dateToday = `${day}/${month+1}/${year}`
            let dateNow = new Date().toLocaleDateString()
            const dayCell = document.createElement("div");
            dayCell.classList.add('divDay')
            dayCell.dataset.date = dateToday
            dayCell.textContent = day;
            dayCell.style.color = 'var(--second-color)'
            calendar.appendChild(dayCell);
            
            let arrayDate = ['1/6/2025','25/6/2025','26/6/2025','27/6/2025','28/6/2025','29/6/2025','30/6/2025']
            arrayDate.forEach(el => {
                
                if (el === dateToday){
                    dayCell.style.color = 'var(--main-color)'
                    dayCell.style.cursor = 'pointer'
                    dayCell.addEventListener('click', e => {
                        $('.selectDate').textContent = e.target.dataset.date
                        $('.selectDate').style.backgroundColor = 'var(--main-color)'
                    })
                }
            })
            
        }
    }

        // Navegar entre meses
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