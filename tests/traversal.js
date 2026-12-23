// Repeatable GPU smoke test against the static production build. Measure the
// browser's presented frame cadence, including the game's adaptive scaling.
import { chromium } from 'playwright'
import { preview } from 'vite'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { steady } from './helpers.js'

mkdirSync('test-output', { recursive: true })
const server = await preview({ preview: { host: '127.0.0.1', port: 5239 } })
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || 'msedge',
  args: ['--no-first-run'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
  await steady(page)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await page.goto(server.resolvedUrls.local[0])
  await page.waitForSelector('#start:enabled')
  await page.click('#start')
  await page.waitForTimeout(1200)
  await page.keyboard.down('w')
  await page.mouse.down({ button: 'right' })
  await page.waitForFunction(() => document.querySelector('#line').textContent === 'LINKED')
  const summary = await page.evaluate(async () => {
    const gl = document.querySelector('#world').getContext('webgl2')
    const gpu = gl.getExtension('WEBGL_debug_renderer_info')
    const times = [],
      status = {}
    let fastest = 0,
      width = gl.drawingBufferWidth
    const frame = () => new Promise((resolve) => requestAnimationFrame(resolve))
    const start = await frame()
    let prev = start
    while (prev - start < 9000) {
      const t = await frame()
      times.push(t - prev)
      prev = t
      width = Math.min(width, gl.drawingBufferWidth)
      const tag = document.querySelector('#line').textContent
      status[tag] = (status[tag] || 0) + 1
      fastest = Math.max(fastest, Number(document.querySelector('#speed').textContent))
    }
    times.sort((a, b) => a - b)
    return {
      adapter: gpu ? gl.getParameter(gpu.UNMASKED_RENDERER_WEBGL) : 'unknown',
      minRenderWidth: width,
      frames: times.length,
      fps: Math.round((10000 * times.length) / (prev - start)) / 10,
      p95ms: Number(times[Math.floor(times.length * 0.95)].toFixed(2)),
      status,
      fastest,
    }
  })
  console.log(JSON.stringify(summary))
  assert(summary.fastest > 40)
  assert(summary.status.LINKED > 0)
  await page.screenshot({ path: 'test-output/traversal.png' })
  await page.mouse.up({ button: 'right' })
  await page.keyboard.up('w')
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server.close()
}
