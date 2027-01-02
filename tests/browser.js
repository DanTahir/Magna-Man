import { chromium } from 'playwright'
import { createServer } from 'vite'
import { pathToFileURL } from 'node:url'
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { steady } from './helpers.js'

const live = process.argv.includes('--live')
// SLOW=25 VIEW=480x300 lets a machine without a graphics card run the same checks.
const slow = Number(process.env.SLOW || 1)
const [width, height] = (process.env.VIEW || '1440x900').split('x').map(Number)
const server = live ? null : await createServer({ server: { host: '127.0.0.1', port: 5198 } })
await server?.listen()
// Plain http works with or without the certificate: GitHub sends it on to https once that is enforced.
const url = live ? 'http://magna-man.com/' : server.resolvedUrls.local[0]
console.log('Testing', url)
mkdirSync('test-output', { recursive: true })
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || 'msedge',
  headless: true,
  args: ['--enable-unsafe-swiftshader', '--no-first-run'],
})
try {
  const page = await browser.newPage({ viewport: { width, height } })
  page.setDefaultTimeout(30000 * slow)
  await steady(page)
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
  // The visitor counter belongs on the live page only. What it sends there is answered here,
  // so a test proves that it works without showing up in the statistics.
  const counted = new Set()
  page.on('request', (r) => {
    if (/^https:[^?]*(goatcounter|zgo\.at)/.test(r.url()))
      counted.add(new URL(r.url()).searchParams.get('p') ?? 'script')
  })
  if (live) await page.route('https://dantahir.goatcounter.com/**', (route) => route.fulfill({ status: 204 }))
  const response = await page.goto(url, { waitUntil: 'networkidle' })
  assert.equal(response.status(), 200)
  await page.waitForSelector('#start:enabled')
  assert.equal(await page.textContent('#editions [aria-current]'), 'Blender Version')
  await page.waitForTimeout(1100)
  await page.screenshot({ path: 'test-output/title.png' })
  await page.click('#showroom')
  assert.equal(await page.textContent('#modelName'), 'APEX R')
  const exhibits =
    'car touring lumen vanta porter goliath hero merc duelist courier local executive engineer kestrel wasp warden whistleblower watcher soldier'
  for (const subject of exhibits.split(' ')) {
    await page.waitForTimeout(200)
    await page.screenshot({ path: 'test-output/' + subject + '.png' })
    if (subject === 'car') {
      await page.click('#finishes button[aria-label="Violet"]')
      assert.equal(await page.getAttribute('#finishes button[aria-label="Violet"]', 'aria-pressed'), 'true')
      await page.mouse.move(760, 430)
      await page.mouse.down()
      await page.mouse.move(922, 430, { steps: 6 })
      await page.mouse.up()
      await page.screenshot({ path: 'test-output/rear.png' })
    }
    await page.click('#nextModel')
  }
  // Past the six vehicles and on to the suit.
  for (let i = 0; i < 6; i++) await page.click('#nextModel')
  assert.equal(await page.textContent('#modelName'), 'MAGNA-MAN')
  assert(await page.isHidden('#finishes'))
  await page.mouse.move(850, 410)
  await page.mouse.wheel(0, -625)
  await page.waitForTimeout(180)
  await page.screenshot({ path: 'test-output/mask.png' })
  await page.click('#closeGallery')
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
    timeout: 5000 * slow,
  })
  await frames(10)
  await page.screenshot({ path: 'test-output/swing.png' })
  await page.mouse.move(1010, 411, { steps: 5 })
  await frames(5)
  await page.mouse.move(760, 419, { steps: 5 })
  await frames(4)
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
  async function visitMarkets(label) {
    await page.click('#start')
    const floor = page.locator('#lift .current')
    await page.waitForSelector('#lift:visible')
    assert.match(await floor.textContent(), /Canopy Gardens/)
    for (const [key, name] of [
      ['1', 'Lantern Row'],
      ['2', 'Circuit Walk'],
      ['3', 'Canopy Gardens'],
    ]) {
      await page.keyboard.press(key)
      await page.waitForFunction(
        (n) =>
          document.querySelector('#lift .current')?.textContent.includes(n) &&
          document.querySelector('#liftFade').hidden,
        name,
        { timeout: 6000 * slow }
      )
      await frames(10)
      await page.screenshot({ path: 'test-output/' + label + '-market-' + key + '.png' })
    }
    await page.keyboard.down('w')
    await page.waitForSelector('#lift', { state: 'hidden', timeout: 4000 * slow })
    await page.keyboard.up('w')
    await page.keyboard.press('1')
    await frames(20)
    assert.match(await page.textContent('.objective small'), /CANOPY GARDENS/)
    await page.keyboard.press('p')
    await page.click('#title')
    console.log(label, 'three lift destinations and walking out of lift range passed')
  }
  async function visitPassage(label, swing = false) {
    await page.click('#start')
    if (swing) {
      await page.waitForSelector('#lift:visible')
      await page.keyboard.press('2')
      await page.waitForFunction(
        () =>
          document.querySelector('#lift .current')?.textContent.includes('Circuit Walk') &&
          document.querySelector('#liftFade').hidden
      )
    }
    await page.waitForSelector('#passageExit:visible')
    await page.keyboard.press('f')
    await page.waitForFunction(
      () => document.querySelector('#liftFade').hidden && document.querySelector('#lift').hidden,
      null,
      { timeout: 4000 * slow }
    )
    await frames(6)
    await page.screenshot({ path: 'test-output/' + label + '-entrance.png' })
    await page.keyboard.down('w')
    if (swing) {
      await page.mouse.down({ button: 'right' })
      await page.waitForFunction(() => document.querySelector('#line').textContent === 'LINKED')
    }
    for (const [step, loc] of ['PASSAGE', 'BRIDGE', 'PASSAGE'].entries()) {
      await page.waitForFunction(
        (name) => document.querySelector('.objective small').textContent.includes(name),
        loc,
        { timeout: 7000 * slow }
      )
      await frames(swing ? 6 : 15)
      await page.screenshot({ path: 'test-output/' + label + '-passage-' + step + '.png' })
    }
    if (swing) await page.mouse.up({ button: 'right' })
    await page.keyboard.up('w')
    await page.keyboard.press('p')
    await page.click('#title')
    console.log(label, 'travelled through a tower, across the intervening bridge and into the next tower')
  }
  // Defeat and retry with the keyboard alone, then a trial against its own ghost.
  // The state is set through the dev build's `lab`, so the live page skips this.
  async function retryAndRace() {
    await page.click('#start')
    await frames(5)
    const until = (check) => page.waitForFunction(check, null, { timeout: 6000 * slow })
    await page.evaluate(() => {
      const { play } = window.lab
      for (const e of play.fight.foes) if (e.team === 2) e.hp = 0
      play.player.hp = 0
    })
    await page.waitForSelector('#tally:visible')
    assert.equal(await page.textContent('#panelTitle'), 'Suit offline')
    assert.match(await page.textContent('#tally'), /4 of 12 hunters down.*33%.*First attempt/)
    await page.screenshot({ path: 'test-output/defeat.png' })
    // A key held over from the fight must not skip the result.
    await page.keyboard.press('Space')
    await page.waitForTimeout(400)
    await page.keyboard.press('Enter')
    await until(() => document.getElementById('overlay').hidden && window.lab.play.player.hp === 100)
    assert.equal(await page.evaluate(() => window.lab.play.fight.foes.length), 8)
    await page.evaluate(() => (window.lab.play.player.hp = 0))
    await page.waitForSelector('#tally:visible')
    assert.match(await page.textContent('#tally'), /Best attempt 33%/)
    await page.click('#title')

    await page.click('#start')
    await page.keyboard.press('p')
    await page.click('#chapters button:last-child')
    const ring = () => {
      const { play } = window.lab
      const { gates } = play.quests.tracks[0]
      play.player.p.copy(gates[play.quests.race?.n ?? 0].p)
    }
    const total = await page.evaluate(() => window.lab.play.quests.tracks[0].gates.length)
    for (let i = 0; i < total; i++) {
      await page.evaluate(ring)
      await frames(8)
    }
    assert.match(await page.textContent('#card'), /R to race again/)
    await page.keyboard.press('r')
    await until(() => window.lab.play.quests.race)
    await page.waitForSelector('#gap.live')
    assert.match(await page.textContent('#gap'), /\d\.\d s.*your ghost/)
    await frames(20)
    await page.screenshot({ path: 'test-output/ghost.png' })
    // Another R starts over at once.
    const before = await page.evaluate(() => window.lab.play.quests.race.time)
    await page.keyboard.press('r')
    await page.waitForFunction((t) => (window.lab.play.quests.race?.time ?? 0) < t, before)
    await page.keyboard.press('p')
    await page.click('#title')
    await page.evaluate(() => {
      localStorage.clear()
      window.lab.store.wipe()
    })
    console.log('Keyboard retry kept a beaten squad, and a trial raced its own ghost')
  }
  if (!live) await retryAndRace()
  await visitPassage(live ? 'pages' : 'local')
  await visitPassage(live ? 'pages-swing' : 'local-swing', true)
  await visitMarkets(live ? 'pages' : 'local')
  async function toggleVersions(label) {
    await page.click('#editions [href*="sculta"]')
    await page.waitForSelector('body.sculta #start:enabled')
    assert.equal(await page.textContent('#editions [aria-current]'), 'Sculta Version')
    await frames(4)
    await page.screenshot({ path: 'test-output/' + label + '-sculta.png' })
    await page.click('#showroom')
    assert.equal(await page.textContent('#modelName'), 'LYNX R')
    await page.click('#closeGallery')
    await page.click('#start')
    await page.mouse.down({ button: 'right' })
    await page.waitForFunction(() => document.querySelector('#line').textContent === 'LINKED')
    await frames(7)
    await page.mouse.up({ button: 'right' })
    await page.keyboard.press('p')
    await page.click('#title')
    await page.click('#editions [href*="blender"]')
    await page.waitForSelector('body.blender #start:enabled')
    await page.click('#showroom')
    assert.equal(await page.textContent('#modelName'), 'APEX R')
    await page.click('#closeGallery')
    console.log(label, 'Blender ↔ Sculta checks passed')
  }
  await toggleVersions(live ? 'pages' : 'local')
  if (existsSync('dist/Magna-Man.html')) {
    await page.context().setOffline(true)
    await page.goto(pathToFileURL('dist/Magna-Man.html').href)
    await page.waitForSelector('#start:enabled', { timeout: 20000 * slow })
    assert(await page.isHidden('#incomplete'))
    await toggleVersions('offline')
    await visitMarkets('offline')
    await visitPassage('offline')
    await page.click('#start')
    // Off the corner of the roof and down to the crossing.
    await page.keyboard.down('d')
    await page.keyboard.down('w')
    await page.waitForFunction(() => Number(document.getElementById('hp').textContent) < 100, null, {
      timeout: 6000 * slow,
    })
    await page.keyboard.up('d')
    await page.keyboard.up('w')
    await frames(8)
    await page.screenshot({ path: 'test-output/street.png' })
    await page.mouse.down({ button: 'right' })
    await page.waitForFunction(() => document.getElementById('line').textContent === 'LINKED', null, {
      timeout: 4000 * slow,
    })
    await page.mouse.up({ button: 'right' })
    console.log('Offline load, street landing and street launch passed')
    // The page on its own, without its data files, explains what to do.
    const folder = mkdtempSync(join(tmpdir(), 'magna-man-'))
    copyFileSync('dist/Magna-Man.html', join(folder, 'Magna-Man.html'))
    const alone = await browser.newPage()
    await alone.goto(pathToFileURL(join(folder, 'Magna-Man.html')).href)
    assert.match(await alone.textContent('#incomplete'), /Unpack the whole ZIP/)
    await alone.close()
    rmSync(folder, { recursive: true })
  }
  const visits = ['script', '/Magna-Man/', 'start-game', '/Magna-Man/?version=sculta']
  assert.deepEqual([...counted], live ? visits : [])
  assert.deepEqual(errors, [])
  console.log('Browser checks passed')
} finally {
  await browser.close()
  await server?.close()
}
