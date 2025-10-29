import { $C } from "./variables.js"

export default function loader() {
    const $LOADER = $C('div')
    $LOADER.classList.add('loading')
    return $LOADER
}