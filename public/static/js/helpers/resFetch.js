import { appointments } from "../components/appointments.js"
import { dataSearch } from "../components/clinicHistory.js"
import menuAdmin from "../components/menuAdmin.js"
import { schedule } from "../components/schedule.js"
import router from "./router.js"
import { succes } from "./success.js"
import { $ } from "./variables.js"

export function resFetch(json, slc) {
    $('.loading') ? $('.loading').remove() : null
    succes(json)
    router(json)
}