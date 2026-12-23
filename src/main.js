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
import { progress as saves } from './missions.js'
import { preferences, settingsPanel, gamepad } from './controls.js'
import { game } from './play.js'
import { clamp } from './motion.js'
import { mood } from './mood.js'

const $ = (id) => document.getElementById(id)
const canvas = $('world')
let state = 'menu',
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
    ['Move', 'W A S D'],
    ['Look and aim', 'Mouse'],
    ['Swing, hold', 'Right mouse'],
    ['Jump, launch', 'Space'],
    ['Zip to a ledge or enemy', 'F'],
    ['Dash, dodge', 'Q'],
    ['Sword combo, parry', 'E'],
    ['Fire iron dust', 'Left mouse'],
    ['Sprint, dive in the air', 'Shift'],
    ['Ground slam', 'C'],
    ['Day or night, free roam', 'T'],
    ['Pause', 'Esc'],
  ]
    .map(([a, b]) => '<div>' + a + '<kbd>' + b + '</kbd></div>')
    .join('')
  const hud = display()
  const play = game(world, camera, city, models, audio, panel, { hud, store, settings, post })
  // A chapter list and settings share the pause panel.
  const options = settingsPanel(settings, () => audio.levels())
  const chapters = document.createElement('div')
  chapters.id = 'chapters'
  ;['Iron sunset', 'Stolen signal', 'Blackout', 'Warden', 'Free roam'].forEach((name, i) => {
    const b = document.createElement('button')
    b.textContent = (i < 4 ? i + 1 + '  ' : '') + name
    b.onclick = () => start(i)
    chapters.append(b)
  })
  $('hint').after(options, chapters)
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
  $('startText').textContent = store.data.done ? 'Free roam' : 'Start game'
  $('showroom').disabled = $('controls').disabled = $('audio').disabled = false
  $('start').disabled = false
  function clear() {
    pressed.clear()
    Object.assign(k, {
      x: 0,
      z: 0,
      jump: false,
      dive: false,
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
    $('bindings').hidden = $('hint').hidden = options.hidden = report
    chapters.hidden = mode === 'controls' || mode === 'lost'
    $('hint').textContent =
      'Let go of a swing on the way up for a perfect release. Hold a direction and tap Q as a shot arrives to slip it. A gamepad works too.'
    const labels = {
      lost: [
        'Suit offline',
        'The weave could not hold. Dash through incoming fire, and keep cuts coming: every takedown restores the suit.',
        'Retry',
      ],
      won: [
        'City secured',
        'WARDEN is scrap in Koi Court and Halcyon is on every front page. Style score ' +
          play.score.toLocaleString('en-US') +
          '. New Meridian is open: time trials, 40 iron cores, and whoever is foolish enough to come back.',
        'Free roam',
      ],
      controls: ['Controls', 'New Meridian, 2089. Four contracts, then the whole city.', 'Back'],
      pause: ['Paused', 'Best style score ' + store.data.best.toLocaleString('en-US') + '.', 'Resume'],
    }[mode]
    $('panelTitle').textContent = labels[0]
    $('brief').textContent = labels[1]
    $('resume').textContent = labels[2]
  }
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
  $('start').onclick = () => start(store.data.done ? 4 : 0)
  $('title').onclick = menuScreen
  $('controls').onclick = () => panel('controls')
  $('resume').onclick = resume
  // One key, by context: the passage at a lift, otherwise a line.
  function hook() {
    play.selectFloor('passage')
    k.zip = true
  }
  function movement() {
    k.x = Number(pressed.has('KeyD')) - Number(pressed.has('KeyA'))
    k.z = Number(pressed.has('KeyW')) - Number(pressed.has('KeyS'))
    k.dive = pressed.has('ShiftLeft') || pressed.has('ShiftRight')
    k.blade = pressed.has('KeyE')
  }
  document.addEventListener('keydown', (e) => {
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
    if (state !== 'play') return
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
  canvas.addEventListener('contextmenu', (e) => e.preventDefault())
  window.addEventListener('blur', () => {
    if (state === 'play') panel('pause')
  })
  document.addEventListener('pointerlockchange', () => {
    if (state === 'play' && !document.pointerLockElement) panel('pause')
  })
  const pad = gamepad(play, pressed, settings, (what) => {
    if (what === 'pause') panel('pause')
    else if (what === 'hook') hook()
    else if (state === 'menu' && what === 'confirm') $('start').click()
    else if (state !== 'menu' && state !== 'showroom') {
      if (what === 'confirm') resume()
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
    start(4)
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
