//asignar un nombre y versión al cache
const CACHE_NAME = 'v1 IvanaApp',
    urlsToCache = [
        '/',
        '/main.js',
        './static/css/style.css',
        './static/assets/img/logo.svg',
        './static/js/helpers/sw.js'
    ]

//durante la fase de instalación, generalmente se almacena en caché los activos estáticos
self.addEventListener('install', e => {
    e.waitUntil(
        caches
        .open(CACHE_NAME)
        .then(cache => {
            console.log('Services Worker: Caching Files')
            cache.addAll(urlsToCache)
        })
        .then(() => self.skipWaiting())
        .catch(err => console.log('Falló registro de cache', err))
    )
})

//una vez que se instala el SW, se activa y busca los recursos para hacer que funcione sin conexión
self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cache => {
                    //Eliminamos lo que ya no se necesita en cache
                    if (cache != CACHE_NAME) {
                        console.log('services worker: Clearing')
                        return caches.delete(cache)
                    }
                })
            )
        })
    )
})

//cuando el navegador recupera una url
self.addEventListener('fetch', e => {
    //Responder ya sea con el objeto en caché o continuar y buscar la url real
    e.respondWith(
        fetch(e.request)
        .then(res => {
            const RESCLONE = res.clone()
            caches
                .open(CACHE_NAME)
                .then(cache => {
                    cache.put(e.request, RESCLONE)
                })
            return res;
        }).catch(err => caches.match(e.request).then(res => res))
    )
})