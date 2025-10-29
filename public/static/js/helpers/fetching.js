import { error } from "./error.js"
import loader from "./loader.js"
import { resFetch } from "./resFetch.js"
import { $ } from "./variables.js"

export async function fetching(url, slc, met, obj) {
    $('.main').insertAdjacentElement("beforeend", loader())
    if (met === 'GET') {
        await fetch(url)
            .then((res) => (res.ok ? res.json() : Promise.reject(res)))
            .then((json) => {
                resFetch(json, slc)
            })
            .catch(err => {
                // if (slc === '/') {
                //     resFetch(null, slc)
                // } else {
                // }
                error(err)
            })
    } else {
        await fetch(url, {
                method: met,
                mode: 'no-cors',
                cache: 'no-cache',
                headers: {
                    'Content-Type': 'application/json'
                },
                redirect: 'follow',
                body: JSON.stringify(obj)
            })
            .then((res) => (res ? resFetch({ "status": 200, "message": obj.message }, slc) : Promise.reject(res)))
            .catch(err => { error(err) })
    }
}