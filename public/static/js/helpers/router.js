import { $, d } from "./variables.js"
import init from "../views/init.js"
import login from "../views/login.js"
import notFound from "../views/notFound.js"

export default function router(data) {
    
    const PATH = location.pathname
    console.log(PATH)

    let link = PATH == '/' ? 'init' : PATH.slice(1)

    const linkCSS = d.createElement('link');
    linkCSS.rel = 'stylesheet';
    linkCSS.href = `static/css/${link}.css`;
    d.head.appendChild(linkCSS);
    
    if (link == 'init') {
        init(data)
    } else if (link === 'login') {
        login()
    } else {
        notFound()
    }
    
    $('title').textContent = link.charAt(0).toUpperCase() + link.slice(1)
    
}