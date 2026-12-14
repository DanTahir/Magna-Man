import { chromium } from 'playwright'
import { createServer } from 'vite'
import { pathToFileURL } from 'node:url'
import { existsSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'

const live = process.argv.includes('--live')
const server = live ? null : await createServer({ server: { host: '127.0.0.1', port: 5198 } })
await server?.listen()
const url = live ? 'https://dantahir.github.io/Magna-Man/' : server.resolvedUrls.local[0]
console.log('Testing', url)
mkdirSync('test-output', { recursive: true })
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || 'msedge',
  headless: true,
  args: ['--enable-unsafe-swiftshader', '--no-first-run'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.error('ERROR', e)
  })
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('console', (m) => {
    if (m.type() !== 'debug') console.log(m.text())
  })
  const response = await page.goto(url, { waitUntil: 'networkidle' })
  assert.equal(response.status(), 200)
  await page.waitForTimeout(1600)
  await page.screenshot({ path: 'test-output/title.png' })
  await page.click('#controls')
  assert.equal(await page.textContent('#panelTitle'), 'Controls')
  await page.click('#resume')
  await page.click('#start')
  const frames = (n) =>
    page.evaluate(
      (count) =>
        new Promise((resolve) => {
          function tick() {
            if (--count > 0) requestAnimationFrame(tick)
            else resolve()
          }
          requestAnimationFrame(tick)
        }),
      n
    )
  await frames(5)
  await page.screenshot({ path: 'test-output/roof.png' })
  await page.keyboard.down('w')
  await page.mouse.down({ button: 'right' })
  await page.waitForFunction(() => document.getElementById('line').textContent === 'LINKED', null, {
    timeout: 5000,
  })
  await frames(10)
  await page.screenshot({ path: 'test-output/swing.png' })
  await page.mouse.up({ button: 'right' })
  await page.keyboard.press('Space')
  await page.mouse.down()
  await frames(10)
  await page.mouse.up()
  await page.keyboard.up('w')
  await page.keyboard.down('e')
  await frames(3)
  await page.screenshot({ path: 'test-output/sword.png' })
  await page.keyboard.up('e')
  await page.keyboard.press('p')
  assert.equal(await page.textContent('#panelTitle'), 'Paused')
  await page.click('#title')
  assert(await page.isVisible('#start'))
  if (existsSync('dist/Magna-Man.html')) {
    await page.goto(pathToFileURL('dist/Magna-Man.html').href)
    await page.waitForSelector('#start:enabled', { timeout: 8000 })
    await page.click('#start')
    await page.keyboard.down('d')
    await page.waitForFunction(() => Number(document.getElementById('hp').textContent) < 100, null, {
      timeout: 6000,
    })
    await page.keyboard.up('d')
    await frames(8)
    await page.screenshot({ path: 'test-output/street.png' })
    await page.mouse.down({ button: 'right' })
    await page.waitForFunction(() => document.getElementById('line').textContent === 'LINKED', null, {
      timeout: 4000,
    })
    await page.mouse.up({ button: 'right' })
    console.log('Offline load, street landing and street launch passed')
  }
  assert.deepEqual(errors, [])
  console.log('Browser checks passed')
} finally {
  await browser.close()
  await server?.close()
}
