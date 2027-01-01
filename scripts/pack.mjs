// Keep the static build for Pages and a double-clickable, offline edition: a small
// Magna-Man.html with the code, and the models and pictures beside it in offline/.
// A page opened from disk may not fetch files, but it may run scripts, so each of
// those files is a script that hands over its share of the data.
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { strict as assert } from 'node:assert'
const read = (path) => readFileSync(path, 'utf8')
const data = (name, type) => 'data:' + type + ';base64,' + readFileSync('dist/' + name).toString('base64')
const notices = [
  'three',
  '@fontsource/ibm-plex-mono',
  '@fontsource/barlow-condensed',
  '@fontsource/space-grotesk',
]
  .map((lib) => lib + '\n' + read('node_modules/' + lib + '/LICENSE'))
  .concat(read('art/credits.txt'))
  .join('\n\n')
writeFileSync('dist/third-party.txt', notices)
writeFileSync('dist/.nojekyll', '')
// The GLTF and texture loaders resolve these URLs only for the selected edition.
const types = {
  glb: 'model/gltf-binary',
  png: 'image/png',
  jpg: 'image/jpeg',
  hdr: 'application/octet-stream',
  webp: 'image/webp',
}
// Grouped by what changes together, so a new release only adds what is new in it.
const groups = {
  suit: ['models/hero.glb', 'models/cast.glb'],
  people: ['models/people.glb', 'models/market.glb'],
  vehicles: ['models/fleet.glb', 'models/skylife.glb'],
  sky: ['textures/industrial_sunset_02_puresky_2k.hdr'],
  textures: [],
  city: [],
}
const LIMIT = 24e6
const parts = {}
for (const dir of ['models', 'textures']) {
  for (const name of readdirSync('dist/' + dir)) {
    const path = dir + '/' + name
    const type = types[name.split('.').at(-1)]
    assert(type, 'Unknown asset type ' + path)
    const group =
      Object.keys(groups).find((key) => groups[key].includes(path)) ??
      (dir === 'models' ? 'city' : 'textures')
    ;(parts[group] ??= {})[path] = data(path, type)
  }
}
mkdirSync('dist/offline', { recursive: true })
const names = []
for (const [name, files] of Object.entries(parts)) {
  const script = 'Object.assign((window.embedded ??= {}), ' + JSON.stringify(files) + ')\n'
  // GitHub refuses files over 100 MB, warns above 50 and takes 25 through its web page.
  assert(script.length < LIMIT, name + '.js is too big: move some of its files to another group')
  writeFileSync('dist/offline/' + name + '.js', script)
  names.push('offline/' + name + '.js')
}
// Somebody who has the page without its data, or opened it inside the ZIP, gets told.
const notice = `addEventListener('DOMContentLoaded', () => {
  if (${JSON.stringify(Object.values(parts).flatMap(Object.keys))}.every((path) => window.embedded?.[path])) return
  const note = document.createElement('p')
  note.id = 'incomplete'
  note.style.cssText =
    'position:fixed;inset:0;z-index:99;margin:0;padding:20vh 12vw;background:#0b0c12;color:#fff;font:22px/1.5 sans-serif'
  note.textContent =
    'Some game files are missing. Magna-Man.html needs the folder "offline" beside it. Unpack the whole ZIP file first, then open Magna-Man.html again.'
  document.body.append(note)
})`
const html = read('dist/index.html')
  .replaceAll('./mark.svg', data('mark.svg', 'image/svg+xml'))
  .replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/, (_, path) => {
    const css = read('dist/' + path).replace(
      /url\(\.\/([\w.-]+\.(woff2?))\)/g,
      (_, file, ext) => 'url(' + data('assets/' + file, 'font/' + ext) + ')'
    )
    return '<style>' + css + '</style>'
  })
  .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/, (_, path) => {
    const js = read('dist/' + path)
    return (
      names.map((name) => '<script src="' + name + '"></script>').join('') +
      '<script>' +
      notice +
      '</script><script type="module">' +
      js.replace(/<\/script/gi, '<\\/script') +
      '</script>'
    )
  })
assert(html.includes(names[0]) && html.includes('data:font/woff2;') && html.length < LIMIT)
writeFileSync('dist/Magna-Man.html', html + '\n<!--\n' + notices + '\n-->\n')
console.log('Offline game ready at dist/Magna-Man.html, with ' + names.length + ' data files in dist/offline')
