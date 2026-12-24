import { DefaultLoadingManager } from 'three'
import { count } from './count.js'

// A page navigation releases all WebGL resources and pointer lock from the other edition.
const classic = new URLSearchParams(location.search).get('version') === 'sculta'
document.body.classList.add(classic ? 'sculta' : 'blender')
const selected = document.querySelectorAll('#editions a')[Number(classic)]
selected.setAttribute('aria-current', 'page')
selected.removeAttribute('href')
if (window.embedded) {
  DefaultLoadingManager.setURLModifier((url) => {
    if (url.startsWith('blob:') || url.startsWith('data:')) return url
    return window.embedded[url.split('?')[0].replace(/^\.\//, '')] ?? url
  })
}
count(classic)
if (classic) import('../sculta/src/main.js')
else import('./main.js')
