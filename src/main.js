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
import { ironHalo, audioSystem } from './effects.js'
import { game } from './play.js'
import { clamp } from './motion.js'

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
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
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
  const models = { actor: (name, color) => (name === 'hero' ? hero() : people(name, color)), fleet }
  const post = film(renderer),
    exhibit = gallery(models, world.environment, menuScreen, renderer, assets)
  const sky = environment(world, city, assets)
  const traffic = streets(world, models, city)
  const audio = audioSystem()
  const play = game(world, camera, city, models, audio, panel)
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
      quality * Math.min(devicePixelRatio, 1.6, Math.sqrt(2900000 / (innerWidth * innerHeight)))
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
  $('startText').textContent = 'Start game'
  $('showroom').disabled = $('controls').disabled = $('audio').disabled = false
  $('start').disabled = false
  function clear() {
    pressed.clear()
    Object.assign(k, { x: 0, z: 0, jump: false, dive: false, fire: false, swing: false, blade: false })
  }
  function start(restart = true) {
    clear()
    audio.init()
    audio.sound('click')
    if (restart) play.reset()
    state = 'play'
    $('menu').hidden = $('overlay').hidden = $('audio').hidden = true
    $('hud').hidden = false
    canvas.requestPointerLock?.()?.catch(() => {})
  }
  function menuScreen() {
    state = 'menu'
    $('gallery').hidden = true
    play.hide()
    $('menu').hidden = $('audio').hidden = false
    $('overlay').hidden = $('hud').hidden = true
    audio.wind(0)
    if (document.pointerLockElement) document.exitPointerLock()
  }
  function panel(mode) {
    state = mode
    clear()
    audio.wind(0)
    if (document.pointerLockElement) document.exitPointerLock()
    $('overlay').hidden = false
    $('hud').hidden = true
    $('audio').hidden = mode !== 'pause'
    $('title').hidden = mode === 'controls'
    $('bindings').hidden = $('hint').hidden = ['lost', 'won'].includes(mode)
    const labels = {
      lost: [
        'Suit offline',
        'The suit took too much damage. Break line of sight for five seconds to start recovering health.',
        'Retry',
      ],
      won: [
        'City secured',
        'All three teams are down. Keep exploring New Meridian or return to the main menu.',
        'Free roam',
      ],
      controls: [
        'Controls',
        'Take down three mercenary teams across the city. The cyan diamond marks your next grip.',
        'Back',
      ],
      pause: ['Paused', 'Defeat all three mercenary teams. Red markers show their positions.', 'Resume'],
    }[mode]
    $('panelTitle').textContent = labels[0]
    $('brief').textContent = labels[1]
    $('resume').textContent = labels[2]
  }
  function resume() {
    if (state === 'controls') menuScreen()
    else start(state === 'lost')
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
  $('start').onclick = () => start()
  $('title').onclick = menuScreen
  $('controls').onclick = () => panel('controls')
  $('resume').onclick = resume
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
    if (e.code === 'KeyF') play.selectFloor('passage')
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
    k.yaw += e.movementX * 0.0025
    k.pitch = clamp(k.pitch - e.movementY * 0.00235, -1.37, 1.28)
  })
  document.addEventListener('mousedown', (e) => {
    if (state !== 'play' || e.target !== canvas) return
    if (!document.pointerLockElement) canvas.requestPointerLock?.()?.catch(() => {})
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
  function frame(now) {
    const dt = Math.min(0.066, (now - last) * 0.001)
    // Wait for shader compilation and isolated hitches before adjusting resolution.
    average += 0.05 * (dt - average)
    if (++stable > 130) {
      const next =
        average > 0.028
          ? Math.max(0.67, quality - 0.11)
          : average < 0.018
            ? Math.min(1, quality + 0.11)
            : quality
      if (next !== quality) {
        quality = next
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
      post.end(exhibit.camera)
      requestAnimationFrame(frame)
      return
    }
    const menu = state === 'menu' || state === 'controls'
    if (!menu && state !== 'play') {
      requestAnimationFrame(frame)
      return
    }
    time += dt
    if (menu) titleScene()
    else play.tick(dt)
    traffic(camera, time)
    sky(camera, time, menu, renderer)
    post.begin()
    renderer.render(world, camera)
    if (menu) {
      post.defocus()
      renderer.clearDepth()
      renderer.render(portrait, lens)
    }
    post.end(menu ? lens : camera, menu ? 0 : play.speed)
    requestAnimationFrame(frame)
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
