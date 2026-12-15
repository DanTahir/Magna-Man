// Keep the static build for Pages and a double-clickable, offline edition.
import { readFileSync, writeFileSync } from 'node:fs'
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
  .join('\n\n')
writeFileSync('dist/third-party.txt', notices)
writeFileSync('dist/.nojekyll', '')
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
    const js = read('dist/' + path).replace('./models/cast.glb?v=2', data('models/cast.glb', 'model/gltf-binary'))
    return '<script type="module">' + js.replace(/<\/script/gi, '<\\/script') + '</script>'
  })
assert(html.includes('data:model/gltf-binary;') && html.includes('data:font/woff2;'))
writeFileSync('dist/Magna-Man.html', html + '\n<!--\n' + notices + '\n-->\n')
console.log('Offline game ready at dist/Magna-Man.html')
