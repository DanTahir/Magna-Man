import { lifts } from './lift.js'
import * as T from 'three'
import { STEP, newPlayer, clamp, advance, ray, forward, right, anchor } from './motion.js'
import { poseHero, wrist } from './actors.js'
import { dust, filament, bladeTrace } from './effects.js'
import { combat } from './fight.js'

const $ = (id) => document.getElementById(id)
const V = T.Vector3
const ctx = $('markers').getContext('2d')
const tip = $('tips').innerHTML

function markers(camera, a, result, preview) {
  const w = innerWidth,
    h = innerHeight
  if (ctx.canvas.width !== w || ctx.canvas.height !== h) {
    ctx.canvas.width = w
    ctx.canvas.height = h
  }
  ctx.clearRect(0, 0, w, h)
  ctx.lineWidth = 2
  ctx.font = '500 12px "IBM Plex Mono"'
  ctx.textAlign = 'center'
  ctx.shadowBlur = 5
  ctx.shadowColor = '#130929'
  function badge(p, tint, size, offscreen = false, label = '') {
    const ndc = p.clone().project(camera)
    if (ndc.z > 1) {
      ndc.x *= -1
      ndc.y *= -1
    }
    const off = ndc.z > 1 || Math.abs(ndc.x) > 0.93 || Math.abs(ndc.y) > 0.78
    if (off && !offscreen) return
    const x = clamp(((ndc.x + 1) * w) / 2, 41, w - 41),
      y = clamp(((1 - ndc.y) * h) / 2, 118, h - 100)
    ctx.save()
    ctx.translate(x, y)
    ctx.strokeStyle = tint
    ctx.beginPath()
    if (off) {
      ctx.save()
      ctx.rotate(Math.atan2(-ndc.y, ndc.x))
      ctx.moveTo(-4, -8)
      ctx.lineTo(6, 0)
      ctx.lineTo(-4, 8)
      ctx.restore()
    } else {
      ctx.moveTo(0, -size)
      ctx.lineTo(size, 0)
      ctx.lineTo(0, size)
      ctx.lineTo(-size, 0)
      ctx.closePath()
    }
    ctx.stroke()
    if (label) {
      ctx.fillStyle = '#0c0c22c9'
      ctx.fillRect(-26, 12, 52, 19)
      ctx.fillStyle = '#fafaff'
      ctx.fillText(label, 0, 26)
    }
    ctx.restore()
  }
  if (preview) badge(preview.point, '#80fbff', 5, true)
  result.sites.forEach((site, i) => {
    if (!result.teams[i]) return
    const p = new V(...site)
    p.y += 3.2
    const d = p.distanceTo(a.p)
    if (d > 27) badge(p, '#ff4358', 9, true, Math.round(d) + ' m')
  })
  for (const e of result.foes) {
    if (e.hp <= 0 || e.point.distanceTo(a.p) > 34) continue
    const point = e.point.clone().add(new V(0, 1.41, 0))
    badge(point, e.flash ? 'white' : '#ff4e54', 5)
  }
}

export function game(world, camera, city, models, audio, end) {
  const scene = new T.Group()
  world.add(scene)
  scene.visible = false
  const hero = models.actor('hero')
  scene.add(hero)
  const shade = document.createElement('canvas')
  shade.width = shade.height = 96
  const c = shade.getContext('2d'),
    gradient = c.createRadialGradient(48, 48, 0, 48, 48, 48)
  gradient.addColorStop(0, '#fff')
  gradient.addColorStop(1, '#ffffff00')
  c.fillStyle = gradient
  c.fillRect(0, 0, 96, 96)
  const shadow = new T.Mesh(
    new T.PlaneGeometry(1.8, 1.38),
    new T.MeshBasicMaterial({
      color: 0x03051a,
      map: new T.CanvasTexture(shade),
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    })
  )
  shadow.rotation.x = -Math.PI / 2
  const cast = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.ShadowMaterial({
      color: 0x00020a,
      opacity: 0.47,
      depthWrite: false,
    })
  )
  cast.receiveShadow = true
  cast.rotation.x = -Math.PI / 2
  const glint = new T.PointLight(0xff0f32, 0, 3.8)
  scene.add(shadow, cast, glint)
  const fx = dust(scene, 1300),
    cord = filament(scene),
    slash = bladeTrace(scene)
  const fight = combat(scene, models, city.boxes, fx, audio.sound, notify)
  let a, elapsed, acc, notice, done, zoom, bank
  const keys = {}
  const lift = lifts(city.markets, audio)
  function notify(text) {
    $('notice').textContent = text
    notice = 2.2
  }
  function reset() {
    scene.visible = true
    a = newPlayer()
    Object.assign(keys, {
      x: 0,
      z: 0,
      pitch: -0.18,
      yaw: 0,
      fire: false,
      swing: false,
      jump: false,
      dive: false,
      blade: false,
    })
    elapsed = acc = notice = bank = 0
    done = false
    zoom = 61
    $('notice').textContent = ''
    $('tips').innerHTML = tip
    hero.rotation.set(0, 0, 0)
    hero.userData.heading = hero.userData.bank = 0
    fight.reset()
    lift.reset()
  }
  function chase(dt) {
    const { yaw, pitch } = keys
    const f = forward(yaw).multiplyScalar(Math.cos(pitch)).setY(Math.sin(pitch))
    const origin = a.p.clone().add(new V(0, 0.61 - a.land * 0.23, 0))
    const speed = a.v.length()
    const dist = 3.34 + Math.min(speed, 44) * 0.049
    const offset = f.clone().multiplyScalar(-dist).addScaledVector(right(yaw), 0.64)
    const wall = ray(city.boxes, origin, offset.clone().normalize(), offset.length(), 0.21)
    if (wall) offset.setLength(Math.max(0.12, wall.dist - 0.03))
    // At a wall the camera falls back to first person. Keep shallow facade
    // trim on the camera side of the near plane during the transition.
    camera.near = offset.length() < 1.1 ? 0.68 : 0.085
    camera.position.copy(origin).add(offset)
    camera.position.y = Math.max(0.38, camera.position.y)
    if (a.hit) camera.position.y += Math.sin(elapsed * 94) * a.hit * 0.14
    bank = T.MathUtils.damp(bank, clamp(a.v.dot(right(yaw)) * 0.0034, -0.065, 0.065), 5, dt)
    camera.rotation.set(pitch, -yaw, bank, 'YXZ')
    hero.visible = camera.position.distanceTo(a.p) > 0.92
    zoom = T.MathUtils.damp(zoom, 60 + clamp((speed - 8) * 0.48, 0, 20), 4.5, dt)
    camera.fov = zoom
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }
  function tick(dt) {
    elapsed += dt
    const riding = lift.travel(a, keys, hero, dt)
    if (riding) {
      acc = bank = 0
      zoom = 60
      dt = 0
    }
    acc += dt
    const before = a.land
    while (acc >= STEP) {
      advance(a, keys, city.boxes, STEP, audio.sound)
      acc -= STEP
    }
    lift.update(a)
    if (a.land > before + 0.1) {
      audio.sound('land')
      fx.burst(a.p.clone().add(new V(0, -0.91, 0)), 0xd6c0ba, 46, 5, 0.41)
    }
    chase(dt)
    poseHero(hero, a, keys, elapsed, dt)
    const from = wrist(hero, a.hand)
    cord(from, a.rope, elapsed)
    if (a.rope) fx.burst(from, 0xff2346, 3, 1.8, 0.24)
    if (!a.ground && a.v.length() > 23) fx.burst(a.p, 0xf32645, 3, 1, 0.25)
    const result = fight.update(a, riding ? {} : keys, hero, camera, dt, elapsed)
    slash(hero.j.sword, elapsed)
    fx.tick(dt)
    const below = ray(city.boxes, a.p, new V(0, -1, 0), 16)
    const floor = below?.point.y || 0
    const bounds = below?.box
    cast.visible = hero.visible && a.p.y - floor < 5
    if (cast.visible) {
      // Clip the shadow receiver to the actual ledge under the boots.
      const x0 = Math.max(a.p.x - 5, bounds?.lo[0] ?? -Infinity)
      const x1 = Math.min(a.p.x + 5, bounds?.hi[0] ?? Infinity)
      const z0 = Math.max(a.p.z - 5, bounds?.lo[2] ?? -Infinity)
      const z1 = Math.min(a.p.z + 5, bounds?.hi[2] ?? Infinity)
      cast.position.set((x0 + x1) * 0.5, floor + 0.011, (z0 + z1) * 0.5)
      cast.scale.set(x1 - x0, z1 - z0, 1)
      cast.material.opacity = 0.48 * (1 - T.MathUtils.smoothstep(a.p.y - floor, 2.5, 5))
    }
    const blade = a.blade > 0
    glint.position.copy(
      blade
        ? hero.j.sword.localToWorld(new V(0, 0, -0.59))
        : a.fire
          ? wrist(hero, a.rope ? -a.hand : 1)
          : from
    )
    glint.intensity = blade ? 1.08 : a.fire ? (2.25 * a.fire) / 0.126 : a.rope ? 0.18 : 0
    shadow.position.set(a.p.x, floor + 0.035, a.p.z)
    shadow.material.opacity = clamp(0.61 - (a.p.y - floor) * 0.046, 0, 0.6)
    audio.wind(a.v.length())
    const preview = a.rope ? null : anchor(city.boxes, a.p, keys.yaw, keys.pitch, -a.hand)
    markers(camera, a, result, preview)
    $('reticle').classList.toggle('on', !!result.target)
    $('hp').textContent = Math.ceil(a.hp)
    $('bar').style.width = a.hp + '%'
    $('speed').textContent = Math.round(a.v.length() * 3.6)
    $('mission').textContent = result.finished
      ? 'Free roam'
      : 'Mercenary teams  ' + result.teams.filter((n) => !n).length + ' / 3'
    const edge = Math.max(Math.abs(a.p.x), Math.abs(a.p.z)) > 307
    $('line').textContent = edge
      ? 'DISTRICT EDGE'
      : a.rope
        ? 'LINKED'
        : a.wall
          ? 'WALL RUN'
          : preview
            ? 'IN RANGE'
            : 'NO ANCHOR'
    $('damage').style.opacity = a.hit * 2.1
    if (elapsed > 9 || a.rope) $('tips').textContent = ''
    if (notice > 0) {
      notice -= dt
      if (notice <= 0) $('notice').textContent = ''
    }
    if (!a.hp) end('lost')
    else if (result.finished && !done) {
      done = true
      end('won')
    }
  }
  return {
    keys,
    selectFloor(tier) {
      lift.request(a, tier)
    },
    tick,
    reset,
    get speed() {
      return a?.v.length() || 0
    },
    hide() {
      scene.visible = false
    },
  }
}
