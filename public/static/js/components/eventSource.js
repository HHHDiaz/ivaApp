export function eventServer() {
    let eventSource = new EventSource('/serverSend')
    eventSource.addEventListener('message', e => {
        try {
            console.log(JSON.parse(e.data))
        } catch (err) {

        }
    })
}