import init from "../components/init.js"
import login from "../components/login.js"
import index from "../views/index.js"
import notFound from "../views/notFound.js"
import menuAdmin from "../components/menuAdmin.js"
import { schedule } from "../components/schedule.js"
import historyDiv from "../components/historyDiv.js"
import enrollment from "../components/enrollment.js"
import {appointments} from "../components/appointments.js"
import { fetching } from "./fetching.js"
import { API } from "./api.js"
import { clinicHistory } from "../components/clinicHistory.js"
import { dates } from "../components/dates.js"
import { atention } from "../components/atention.js"
import { setting } from "../components/setting.js"
import { $ } from "./variables.js"


export default function router() {
    const PATH = location.pathname
    console.log(PATH)
    index()
    let link = PATH == '/' ? 'init' : PATH
    if (PATH === '/') {
        init()
    } else if (PATH === '/schedule') {
        $('title').textContent = link.slice(1)
        // schedule()
        fetching(`${API}?sheet=Record`, 'schedule', 'GET', '')
    } else if (PATH === '/login') {
        $('title').textContent = link.slice(1)
        login()
    } else if (PATH === '/enrollment') {
        $('title').textContent = link.slice(1)
        enrollment()
    } else if (PATH === '/setting') {
        $('title').textContent = link.slice(1)
        setting()
    } else if (PATH === '/admin') {
        $('title').textContent = link.slice(1)
        if (!localStorage.getItem('token')) {
            history.back()
            location.reload()
        } else {
            menuAdmin()
        }
    } else if (PATH === '/Appointment') {
        let token = JSON.parse(localStorage.getItem('token'))
        fetching(`${API}?token=${token}&sheet=Users&path=${PATH.slice(1)}`, PATH.slice(1),'GET','')
    } else if (PATH === '/ClinicHistory') {
        // let token = JSON.parse(localStorage.getItem('token'))
        // fetching(`${API}?token=${token}&sheet=Users&path=${PATH.slice(1)}`, PATH.slice(1),'GET','')
        clinicHistory()
    } else if (PATH === '/dates') {
        // let token = JSON.parse(localStorage.getItem('token'))
        // fetching(`${API}?token=${token}&sheet=Users&path=${PATH.slice(1)}`, PATH.slice(1),'GET','')
        dates()
    } else if (PATH === '/atention') {
        $('title').textContent = link.slice(1)
        // let token = JSON.parse(localStorage.getItem('token'))
        // fetching(`${API}?token=${token}&sheet=Users&path=${PATH.slice(1)}`, PATH.slice(1),'GET','')
        atention()
    } else if (PATH === '/exit') {
        if (localStorage.getItem('token')) {
            localStorage.removeItem('token')
            location.pathname = '/'
            init()
        } else {
            init()
        }
    } else {
        notFound()
    }
}