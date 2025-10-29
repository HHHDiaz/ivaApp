import { appointments } from "../components/appointments.js"
import { dataSearch } from "../components/clinicHistory.js"
import menuAdmin from "../components/menuAdmin.js"
import { schedule } from "../components/schedule.js"
import { succes } from "./success.js"
import { $ } from "./variables.js"

export function resFetch(json, slc) {
    console.log(json, slc)
    $('.loading') ? $('.loading').remove() : null
    succes(json)
    if(slc == 'login'){
        localStorage.setItem('token', JSON.stringify(json.token))
        history.pushState(json,'','/admin')
        location.reload()
    } else if (slc == 'schedule'){
        schedule(json.data)
    } else if (slc == 'enrollment'){
        succes({message:'Se registro correctamente, por favor revisa tu correo.'})
        setTimeout(()=>{
            history.back()
            init()
        },3000)
    } else if (slc == 'admin'){
        menuAdmin()
    } else if (slc == 'Appointment'){
        appointments(json.data)
    } else if (slc == 'dataHistory'){
        dataSearch(json.data)
    }
}