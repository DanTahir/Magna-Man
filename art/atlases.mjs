// Pack the four sign and shop atlases for the web: node art/atlases.mjs
// Edge encodes the WebP, so no image tools are needed. The PNG originals stay
// here, outside public/, because every one of them would be another 3 MB download.
import { chromium } from 'playwright'
import { readFileSync, writeFileSync } from 'node:fs'

const quality = 0.92
const browser = await chromium.launch({ channel: 'msedge' })
const page = await browser.newPage()
for (const name of ['campaigns', 'shops', 'circuit', 'canopy']) {
  const source = readFileSync(new URL(`atlases/${name}.png`, import.meta.url))
  const { packed, width, height, error } = await page.evaluate(
    async ([png, quality]) => {
      const decode = async (url) => {
        const blob = await (await fetch(url)).blob()
        return createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })
      }
      const pixels = (image) => {
        const canvas = new OffscreenCanvas(image.width, image.height)
        const c = canvas.getContext('2d')
        c.drawImage(image, 0, 0)
        return [canvas, c.getImageData(0, 0, image.width, image.height).data]
      }
      const image = await decode('data:image/png;base64,' + png)
      const [canvas, before] = pixels(image)
      const blob = await canvas.convertToBlob({ type: 'image/webp', quality })
      const packed = await new Promise((done) => {
        const reader = new FileReader()
        reader.onload = () => done(reader.result)
        reader.readAsDataURL(blob)
      })
      const [, after] = pixels(await decode(packed))
      let sum = 0
      for (let i = 0; i < before.length; i++) sum += (before[i] - after[i]) ** 2
      // Alpha is always equal, so it takes no part in the error.
      return { packed, width: image.width, height: image.height, error: sum / (before.length * 0.75) }
    },
    [source.toString('base64'), quality]
  )
  const webp = Buffer.from(packed.split(',')[1], 'base64')
  writeFileSync(new URL(`../public/textures/${name}.webp`, import.meta.url), webp)
  const kb = (n) => Math.round(n / 1024) + ' kB'
  console.log(
    `${name} ${width}x${height}: ${kb(source.length)} to ${kb(webp.length)}, PSNR ${(10 * Math.log10(255 ** 2 / error)).toFixed(1)} dB`
  )
}
await browser.close()
