import { film } from './film.js'
import { gallery } from './gallery.js'
import { lightProbe } from './finishes.js'
import * as T from 'three'
import { poseTitle } from './actors.js'
import { loadHero } from './hero.js'
import { loadPeople } from './people.js'
import { loadFleet } from './fleet.js'
import { district } from './district.js'
import { layout } from './city.js'
import { environment } from './scenery.js'
import { streets } from './street.js'
import { ironHalo } from './effects.js'
import { soundtrack } from './sound.js'
import { display } from './hud.js'
import { FREE, contracts, opening, progress as saves } from './missions.js'
import { preferences, settingsPanel, gamepad } from './controls.js'
import { game } from './play.js'

import { clamp } from './motion.js'
import { mood } from './mood.js'

// Every key that somebody may press while holding Ctrl for the shield.
const GAME_KEYS =
  'KeyW KeyA KeyS KeyD KeyQ KeyE KeyF KeyC KeyR KeyT KeyP Digit1 Digit2 Digit3 ArrowUp ArrowDown ArrowLeft ArrowRight'.split(
    ' '
  )

const $ = (id) => document.getElementById(id)
const canvas = $('world')
let state = 'menu',
  closed = 0,
  time = 0,
  last = 0
async function boot() {
  $('showroom').disabled = $('controls').disabled = $('audio').disabled = true
  // The GLB loaders discover embedded textures as each model is decoded.
  let progress = 0
  T.DefaultLoadingManager.onProgress = (_, loaded, total) => {
    progress = Math.max(progress, Math.min(99, Math.round((100 * loaded) / total)))
    $('startText').textContent = 'Loading ' + progress + '%'
  }
  const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
  renderer.autoClear = false
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const world = new T.Scene(),
    camera = new T.PerspectiveCamera(52, 1, 0.075, 960)
  const portrait = new T.Scene(),
    lens = new T.PerspectiveCamera(36, 1, 0.05, 30)
  world.environment = portrait.environment = lightProbe(renderer)
  world.environmentIntensity = 0.62
  portrait.environmentIntensity = 0.65
  const city = layout()
  const [hero, people, fleet, assets] = await Promise.all([loadHero(), loadPeople(), loadFleet(), district()])
  T.DefaultLoadingManager.onProgress = undefined
  // Rigid Blender parts by name: enemy gear, props and the boss.
  const gear = Object.fromEntries(
    assets.skylife.children.map((part) => [
      part.name,
      () => {
        const copy = part.clone(true)
        copy.position.set(0, 0, 0)
        const rotors = [0, 1, 2, 3].map((i) => copy.getObjectByName('Rotor' + i)).filter(Boolean)
        copy.spin = (dt) => rotors.forEach((r, i) => (r.rotation.y += dt * (i % 3 ? 44 : -44)))
        return copy
      },
    ])
  )
  const models = {
    actor: (name, color) => (name === 'hero' ? hero() : people(name, color)),
    fleet,
    gear,
    drone: gear.Drone,
    core: () => new T.Group(),
  }
  const settings = preferences(),
    store = saves()
  const post = film(renderer),
    exhibit = gallery(models, world.environment, menuScreen, renderer, assets)
  const sky = environment(world, city, assets, renderer)
  const traffic = streets(world, models, city)
  const audio = soundtrack(settings)
  $('bindings').innerHTML = [
    ['Move', 'W A S D, arrows'],
    ['Look and aim', 'Mouse'],
    ['Swing, hold', 'Right mouse'],
    ['Shorten, lengthen the line', 'W S'],
    ['Jump, launch', 'Space'],
    ['Zip to a ledge or enemy', 'F'],
    ['Dash, dodge', 'Q'],
    ['Sword combo, parry', 'E'],
    ['Fire iron dust', 'Left mouse'],
    ['Iron shield, hold', 'Ctrl'],
    ['Sprint, dive in the air', 'Shift'],
    ['Ground slam', 'C'],
    ['Day or night, free roam', 'T'],
    ['Race the last trial again', 'R'],
    ['Pause', 'Esc'],
  ]
    .map(([a, b]) => '<div>' + a + '<kbd>' + b + '</kbd></div>')
    .join('')
  const hud = display()
  // The pad is read further down. Nothing shakes before then.
  let pad = null
  const rumble = (...force) => pad?.rumble(...force)
  const play = game(world, camera, city, models, audio, panel, { hud, store, settings, post, rumble })
  // A chapter list and settings share the pause panel.
  const options = settingsPanel(settings, () => {
    audio.levels()
    if (!settings.fullscreen) leaveScreen()
  })
  const chapters = document.createElement('div')
  chapters.id = 'chapters'
  ;[...contracts.map(([name]) => name), 'Free roam'].forEach((name, i) => {
    const b = document.createElement('button')
    b.textContent = (i < FREE ? i + 1 + '  ' : '') + name
    b.onclick = () => start(i)
    chapters.append(b)
  })
  $('hint').after(options, chapters)
  const tally = document.createElement('div')
  tally.id = 'tally'
  tally.innerHTML =
    '<div><b></b><output></output></div><div class="run"><i></i><u></u></div><div><span></span><span></span></div>'
  $('brief').after(tally)
  const k = play.keys,
    pressed = new Set()
  const halo = ironHalo(portrait)
  const suit = models.actor('hero')
  portrait.add(suit)
  suit.traverse((o) => {
    if (o.isMesh) o.castShadow = o.receiveShadow = true
  })
  portrait.add(new T.HemisphereLight(0xffedf4, 0x7a7da6, 1.58))
  function light(color, intensity, x, y, z) {
    const l = new T.DirectionalLight(color, intensity)
    l.position.set(x, y, z)
    if (z > 0) {
      l.castShadow = true
      l.shadow.mapSize.set(1024, 1024)
      Object.assign(l.shadow.camera, { left: -1.2, right: 1.2, bottom: -1.6, top: 1.6, near: 0.6, far: 16 })
      l.target.position.y = 1.0
      portrait.add(l.target)
      l.shadow.normalBias = 0.003
      l.shadow.bias = -0.00016
      l.shadow.radius = 2.4
    }
    portrait.add(l)
  }
  light(0xffeeed, 1.84, -4, 5, 4)
  light(0xff2251, 4.55, -4, 4, -3)
  light(0x4acfff, 3.6, 4, 2, -1.5)
  light(0xffb892, 2, 0, 3, -4)
  let px = 0,
    py = 0
  window.addEventListener('mousemove', (e) => {
    px = e.clientX / innerWidth - 0.5
    py = e.clientY / innerHeight - 0.5
  })
  let quality = 1,
    average = 0.016,
    stable = 0
  function resize() {
    renderer.setPixelRatio(
      quality * Math.min(devicePixelRatio, 1.6, Math.sqrt(4300000 / (innerWidth * innerHeight)))
    )
    renderer.setSize(innerWidth, innerHeight, false)
    post.resize()
    camera.aspect = lens.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
    lens.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize)
  function titleScene() {
    camera.position.set(0, 74, 6)
    camera.rotation.set(0.066 - py * 0.012, -px * 0.034, 0, 'YXZ')
    camera.fov = 52
    camera.updateProjectionMatrix()
    poseTitle(suit, time)
    halo(time)
    lens.position.set(0, 1.39, 1.84)
    lens.setViewOffset(
      innerWidth,
      innerHeight,
      -innerWidth * (lens.aspect < 0.9 ? 0.19 : 0.221) + px * 9,
      innerHeight * 0.023 + py * 7,
      innerWidth,
      innerHeight
    )
  }
  // Compile every shader and upload every mesh and texture while the button still
  // says so. Otherwise the first swing and the first squad freeze the picture.
  async function warm() {
    const pause = (ms = 0) => new Promise((ok) => setTimeout(ok, ms))
    $('startText').textContent = 'Warming up'
    await pause(20)
    audio.init(false)
    for (const o of Object.values(assets)) if (o?.isTexture) renderer.initTexture(o)
    const restore = play.prime()
    try {
      const at = play.position
      camera.position.copy(at).y += 2
      camera.near = 0.085
      camera.updateProjectionMatrix()
      const look = (yaw) => {
        camera.rotation.set(-0.12, yaw, 0, 'YXZ')
        camera.updateMatrixWorld()
        traffic(camera, 0)
        sky(camera, 0, false, at)
      }
      look(0)
      post.begin()
      const ready = [renderer.compileAsync(world, camera), renderer.compileAsync(portrait, lens)]
      post.prepare()
      await Promise.race([Promise.all(ready), pause(15000)])
      // One look in each direction puts the whole street on the graphics card.
      for (let i = 0; i < 4; i++) {
        look((i * Math.PI) / 2)
        post.begin()
        renderer.render(world, camera)
        post.end(camera, 0, 1)
        await pause()
      }
    } finally {
      camera.near = 0.075
      restore()
    }
  }
  try {
    await warm()
  } catch (e) {
    // The game also runs cold. It only stutters a little at first.
    console.warn(e)
  }
  titleScene()
  $('startText').textContent =
    { 0: 'Start game', [FREE]: 'Free roam' }[opening(store.data)] ?? 'New contracts'
  $('showroom').disabled = $('controls').disabled = $('audio').disabled = false
  $('start').disabled = false
  function clear() {
    pressed.clear()
    Object.assign(k, {
      x: 0,
      z: 0,
      jump: false,
      dive: false,
      shield: false,
      fire: false,
      swing: false,
      blade: false,
      dash: false,
      zip: false,
      slam: false,
    })
  }
  // Start a chapter by number, retry with 'retry', or resume with nothing.
  function start(chapter) {
    clear()
    audio.init()
    audio.sound('click')
    if (chapter === 'retry') play.resume()
    else if (chapter !== undefined) play.reset(chapter)
    state = 'play'
    $('menu').hidden = $('overlay').hidden = $('audio').hidden = true
    $('hud').hidden = false
    lockPointer()
    fillScreen()
  }
  // No page may cancel Ctrl+W, which would close the tab on anyone who runs behind
  // the shield. Chrome and Edge hand these keys to a page that fills the screen.
  async function fillScreen() {
    if (!settings.fullscreen) return
    try {
      if (!document.fullscreenElement)
        await document.documentElement.requestFullscreen({ navigationUI: 'hide' })
      await navigator.keyboard?.lock?.(GAME_KEYS)
    } catch {
      // Refused or unsupported. The question before the tab closes still helps.
    }
  }
  function leaveScreen() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
  }
  // Raw movement skips the desktop pointer curve where the browser allows it.
  function lockPointer() {
    const plain = () => canvas.requestPointerLock?.()?.catch?.(() => {})
    try {
      const p = canvas.requestPointerLock?.({ unadjustedMovement: true })
      p?.catch?.((e) => e.name === 'NotSupportedError' && plain())
    } catch {
      plain()
    }
  }
  function menuScreen() {
    state = 'menu'
    $('gallery').hidden = true
    play.hide()
    $('menu').hidden = $('audio').hidden = false
    $('overlay').hidden = $('hud').hidden = true
    audio.hush()
    leaveScreen()
    if (document.pointerLockElement) document.exitPointerLock()
  }
  function panel(mode) {
    state = mode
    clear()
    audio.hush()
    if (document.pointerLockElement) document.exitPointerLock()
    $('overlay').hidden = false
    $('hud').hidden = true
    $('audio').hidden = mode !== 'pause'
    $('title').hidden = mode === 'controls'
    const report = ['lost', 'won'].includes(mode)
    closed = performance.now()
    score(mode === 'lost' ? play.outcome : null)
    $('bindings').hidden = $('hint').hidden = options.hidden = report
    chapters.hidden = mode === 'controls' || mode === 'lost'
    $('hint').textContent =
      'Let go of a swing on the way up for a perfect release. Hold a direction and tap Q as a shot arrives to slip it. A gamepad works too.'
    const labels = {
      lost: [
        play.outcome?.failed ? 'Witness lost' : 'Suit offline',
        [
          'Retry keeps every squad you have beaten down. Every takedown restores the suit.',
          'Retry keeps half of its shielding down, once you have got that far. Every takedown restores the suit.',
          'Retry keeps every jammer you have broken. Every takedown restores the suit.',
          'WARDEN gets repaired, but you never have to cross the city to it twice. A dash slips the beam.',
          play.outcome?.failed
            ? 'Doctor Wren did not make it. Hunters who get hit turn on you, so hit them early and often.'
            : 'Retry starts halfway once Wren has got that far. Hunters who get hit turn on you instead of him.',
          'Retry keeps every team you have beaten down. An eye stops dead before it fires. Move then, or raise the shield.',
          'Its core is only open from the front. Shoot the missiles down, because their blast goes through your shield.',
          'Every iron core and medal is safe. Retry puts you back on the last quiet spot you stood on.',
        ][play.chapter],
        'Retry',
      ],
      won: [
        'City secured',
        'SOLDIER is scrap, Doctor Wren is on every screen, and Halcyon is finished. Style score ' +
          play.score.toLocaleString('en-US') +
          '. New Meridian is open: time trials, 40 iron cores, and whoever is foolish enough to come back.',
        'Free roam',
      ],
      controls: ['Controls', 'New Meridian, 2089. Seven contracts, then the whole city.', 'Back'],
      pause: ['Paused', 'Best style score ' + store.data.best.toLocaleString('en-US') + '.', 'Resume'],
    }[mode]
    $('panelTitle').textContent = labels[0]
    $('brief').textContent = labels[1]
    $('resume').textContent = labels[2]
  }
  // One honest bar: how far this attempt got, the best one so far, and the goal.
  function score(run) {
    tally.hidden = !run
    if (!run) return
    const percent = (v) => Math.min(99, Math.floor(v * 100)) + '%'
    const [head, bar, foot] = tally.children
    head.firstChild.textContent = run.note
    head.lastChild.textContent = percent(run.value)
    bar.firstChild.style.width = run.value * 100 + '%'
    const fresh = run.value > run.best,
      known = run.best > 0 && run.best < 1
    bar.lastChild.hidden = !known
    bar.lastChild.style.left = run.best * 100 + '%'
    foot.firstChild.textContent =
      run.best >= 1
        ? 'Finished before'
        : fresh && known
          ? 'Furthest yet, ' + percent(run.best) + ' before'
          : known
            ? 'Best attempt ' + percent(run.best)
            : 'First attempt'
    foot.lastChild.textContent = run.goal
  }
  // The key that was held in the fight must not skip the result.
  const retry = () => state === 'lost' && performance.now() - closed > 350 && start('retry')
  function resume() {
    if (state === 'controls') menuScreen()
    else start(state === 'lost' ? 'retry' : undefined)
  }
  $('audio').onclick = () => {
    const enabled = audio.toggle()
    $('audio').setAttribute('aria-pressed', enabled)
    $('audio').querySelector('span').textContent = enabled ? 'Sound on' : 'Sound off'
    $('waves').setAttribute('d', enabled ? 'M16 8q4 4 0 8M19 5q7 7 0 14' : 'M16 9l6 6m0-6-6 6')
  }
  $('showroom').onclick = () => {
    state = 'showroom'
    $('menu').hidden = $('audio').hidden = true
    $('gallery').hidden = false
    exhibit.open()
  }
  $('start').onclick = () => start(opening(store.data))
  $('title').onclick = menuScreen
  $('controls').onclick = () => panel('controls')
  $('resume').onclick = resume
  // One key, by context: the passage at a lift, otherwise a line.
  function hook() {
    play.selectFloor('passage')
    k.zip = true
  }
  const shielding = () => pressed.has('ControlLeft') || pressed.has('ControlRight')
  function movement() {
    const on = (...codes) => Number(codes.some((code) => pressed.has(code)))
    k.x = on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft')
    k.z = on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown')
    k.shield = shielding()
    k.dive = pressed.has('ShiftLeft') || pressed.has('ShiftRight')
    k.blade = pressed.has('KeyE')
  }
  document.addEventListener('keydown', (e) => {
    // Ctrl is the shield, so Ctrl+S, Ctrl+D and the like must not reach the browser.
    if (state === 'play' && e.ctrlKey && (GAME_KEYS.includes(e.code) || e.code === 'Space'))
      e.preventDefault()
    if (e.repeat) return
    if (state === 'showroom') {
      if (e.code === 'Escape') menuScreen()
      if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') exhibit.step(e.code === 'ArrowRight' ? 1 : -1)
      return
    }
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (state === 'play') panel('pause')
      else if (state === 'controls') menuScreen()
      return
    }
    if (state === 'lost' && ['Enter', 'NumpadEnter', 'Space', 'KeyR'].includes(e.code)) {
      // A focused button would answer to the same key a second time.
      if (e.code === 'KeyR' || !document.activeElement?.matches?.('.panel button')) {
        e.preventDefault()
        retry()
      }
      return
    }
    if (state !== 'play') return
    if (e.code === 'KeyR') play.again()
    if (/^(Digit|Numpad)[123]$/.test(e.code)) play.selectFloor(Number(e.code.at(-1)) - 1)
    if (e.code === 'KeyF') hook()
    if (e.code === 'KeyQ') k.dash = true
    if (e.code === 'KeyC') k.slam = true
    if (e.code === 'KeyT') play.toggleHour()
    pressed.add(e.code)
    movement()
    if (e.code === 'Space') {
      e.preventDefault()
      k.jump = true
    }
  })
  document.addEventListener('keyup', (e) => {
    pressed.delete(e.code)
    movement()
  })
  document.addEventListener('mousemove', (e) => {
    if (state !== 'play') return
    if (Math.abs(e.movementX) > 450 || Math.abs(e.movementY) > 450) return
    k.moved = true
    k.yaw += e.movementX * 0.0025 * settings.look
    k.pitch = clamp(k.pitch - e.movementY * 0.00235 * settings.look * (settings.invert ? -1 : 1), -1.37, 1.28)
  })
  document.addEventListener('mousedown', (e) => {
    if (state !== 'play' || e.target !== canvas) return
    if (!document.pointerLockElement) lockPointer()
    if (e.button === 0) k.fire = true
    if (e.button === 2) k.swing = true
  })
  document.addEventListener('mouseup', (e) => {
    if (e.button === 0) k.fire = false
    if (e.button === 2) k.swing = false
  })
  // Ctrl and the wheel would zoom the page.
  document.addEventListener('wheel', (e) => state === 'play' && e.ctrlKey && e.preventDefault(), {
    passive: false,
  })
  window.addEventListener('beforeunload', (e) => {
    if (state === 'play' && shielding()) e.preventDefault()
  })
  document.addEventListener('fullscreenchange', () => {
    if (state === 'play' && settings.fullscreen && !document.fullscreenElement) panel('pause')
  })
  canvas.addEventListener('contextmenu', (e) => e.preventDefault())
  window.addEventListener('blur', () => {
    if (state === 'play') panel('pause')
  })
  document.addEventListener('pointerlockchange', () => {
    if (state === 'play' && !document.pointerLockElement) panel('pause')
  })
  pad = gamepad(play, pressed, settings, (what) => {
    if (what === 'pause') panel('pause')
    else if (what === 'again') play.again()
    else if (what === 'hook') hook()
    else if (state === 'menu' && what === 'confirm') $('start').click()
    else if (state !== 'menu' && state !== 'showroom') {
      if (what === 'confirm') state === 'lost' ? retry() : resume()
      else if (state !== 'lost') menuScreen()
    } else if (state === 'showroom' && what === 'back') menuScreen()
  })
  let locked = false
  function draw(now) {
    const dt = Math.min(0.066, (now - last) * 0.001)
    pad(dt, state)
    // Wait for shader compilation and isolated hitches before adjusting resolution.
    average += 0.05 * (dt - average)
    if (++stable > 130 && !locked) {
      const next =
        average > 0.028
          ? Math.max(0.56, quality - 0.11)
          : average < 0.018
            ? Math.min(1, quality + 0.11)
            : quality
      if (next !== quality) {
        quality = next
        // Below three quarters, thin out the light shafts as well.
        post.params.steps.value = quality < 0.75 ? 10 : quality < 0.95 ? 18 : 28
        resize()
      }
      stable = 0
    }
    last = now
    if (state === 'showroom') {
      time += dt
      exhibit.update(time, dt)
      post.begin()
      renderer.render(exhibit.scene, exhibit.camera)
      post.end(exhibit.camera, 0, 0)
      return
    }
    const menu = state === 'menu' || state === 'controls'
    if (!menu && state !== 'play') return
    time += dt
    if (menu) {
      audio.idle()
      titleScene()
      city.traffic.step(dt, camera.position)
    } else play.tick(dt)
    traffic(camera, time)
    sky(camera, time, menu, menu ? null : play.position)
    post.begin()
    renderer.render(world, camera)
    if (menu) {
      post.defocus(camera)
      renderer.clearDepth()
      renderer.render(portrait, lens)
    }
    post.end(menu ? lens : camera, menu ? 0 : play.speed, menu ? 0 : 1)
  }
  function frame(now) {
    if (!locked) draw(now)
    requestAnimationFrame(frame)
  }
  if (location.hash === '#bench') {
    locked = true
    start(FREE)
    import('./bench.js').then(({ bench }) =>
      bench({
        renderer,
        play,
        mood,
        step: draw,
        size(w, h) {
          renderer.setPixelRatio(1)
          renderer.setSize(w, h, false)
          post.resize()
          camera.aspect = w / h
        },
      })
    )
  }
  // Deterministic frame stepping for visual checks. Absent from production builds.
  if (import.meta.env.DEV)
    window.lab = {
      mood,
      play,
      store,
      settings,
      frame,
      camera,
      world,
      renderer,
      city,
      post,
      // Lets a free camera see the traffic and the crowd too.
      streets: traffic,
      get state() {
        return state
      },
    }
  requestAnimationFrame(frame)
}
boot().catch((e) => {
  T.DefaultLoadingManager.onProgress = undefined
  console.error(e)
  $('failure').hidden = false
  $('failure').textContent =
    'Unable to load the Blender Version. Reload in a WebGL 2 browser or try the Sculta Version below. ' +
    String(e?.message ?? e).slice(0, 160)
})
