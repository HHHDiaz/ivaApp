import { d, w } from "./variables.js"

export function network() {
    const isOnLine = () => {
        const $DIV = document.createElement('div')
        if (navigator.onLine) {
            $DIV.textContent = 'Conexión restablecida'
            $DIV.classList.add('online')
            $DIV.classList.remove('offline')
        } else {
            $DIV.textContent = 'Conexión perdidad'
            $DIV.classList.add('offline')
            $DIV.classList.remove('online')
        }
        d.body.insertAdjacentElement('afterbegin', $DIV)
        setTimeout(() => d.body.removeChild($DIV), 4000)
    }
    w.addEventListener('online', (e) => isOnLine())
    w.addEventListener('offline', (e) => isOnLine())
}