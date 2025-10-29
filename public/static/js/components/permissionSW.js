export function permissionSW() {
    if (!("Notification" in window)) {
        alert("This browser does not support desktop notification");
    }
    if ('serviceWorker' in navigator) {
        send().catch(err => console.log(err))
    }

    async function send() {
        await navigator.serviceWorker.register('./static/JS/components/sw.js')
    }
}