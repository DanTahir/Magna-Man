import { lifts } from './lift.js'
import * as T from 'three'
import {
  STEP,
  newPlayer,
  clamp,
  advance,
  around,
  ray,
  forward,
  right,
  anchor,
  perch,
  press,
  carry,
} from './motion.js'
import { EDGE } from './plan.js'
import { poseHero, wrist } from './actors.js'
import { dust, filament, bladeTrace, lightning, shockwave } from './effects.js'
import { impacts } from './impact.js'
import { phantom } from './ghost.js'
import { combat } from './fight.js'
import { warden } from './boss.js'
import { FREE, missions } from './missions.js'
import { soldier } from './mech.js'
import { witness } from './witness.js'
import { bulwark } from './shield.js'
import { promenade } from './skyways.js'
import { mood } from './mood.js'

const V = T.Vector3
const ranks = [
  [0, 'D'],
  [400, 'C'],
  [1100, 'B'],
  [2400, 'A'],
  [4500, 'S'],
]

export function game(
  world,
  camera,
  city,
  models,
  audio,
  end,
  { hud, store, settings, post, rumble = () => {} }
) {
  const scene = new T.Group()
  world.add(scene)
  scene.visible = false
  const { boxes } = city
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
    new T.ShadowMaterial({ color: 0x00020a, opacity: 0.47, depthWrite: false })
  )
  cast.receiveShadow = true
  cast.rotation.x = -Math.PI / 2
  const glint = new T.PointLight(0xff0f32, 0, 3.8)
  scene.add(shadow, cast, glint)
  const fx = dust(scene, 3600),
    cord = filament(scene),
    slash = bladeTrace(scene),
    ring = shockwave(scene),
    impact = (fx.impact = impacts(scene)),
    bolts = (fx.bolts = lightning(scene)),
    shield = bulwark(scene, fx),
    spectre = phantom(scene, () => models.actor('hero'))
  const style = { score: 0, chain: 0, heat: 0, mult: 1, idle: 0 }
  let a, elapsed, acc, zoom, bank, shake, slow, stop, over, prior, near, tunnel, kick, idleLook, quiet
  let flurry = 0,
    lastHit = -9,
    drift = 0,
    outcome = null,
    // Slow motion for the view only, without the cold tint of a dodge.
    savour = false
  // Firelight of the last explosion. It borrows the lamp of the suit's own glow.
  const flare = { p: new V(), reach: 0, life: 0, span: 1 }
  const ignite = (p, reach, span) => Object.assign(flare, { reach, span, life: span }).p.copy(p)
  const before = new V(),
    swayed = new V(),
    // The last quiet place the suit stood on, and which way it faced.
    haven = { p: new V(), yaw: 0 }
  const DOWN = new V(0, -1, 0)

  // Traffic brakes for the suit and for anybody fighting in the road. A driver
  // who has to wait leans on the horn.
  function street(dt) {
    const people = [{ p: a.p, v: a.v }]
    for (const e of fight.foes)
      if (e.hp > 0 && !e.rules.flying && !e.rules.fixed) people.push({ p: e.point, v: e.v })
    if (ward.walking) people.push({ p: ward.p, v: ward.v })
    people.push(...mech.crowd)
    city.traffic.step(dt, a.p, people)
    for (const car of city.traffic.cars) {
      if (!car.held) car.patience = 0
      else if (car.held > (car.patience ||= 0.7 + Math.random() * 1.6)) {
        // Nobody keeps it up for long when a fight blocks the street.
        car.patience = car.held * 2 + 2 + Math.random() * 5
        const at = new V(car.x, car.y + 1, car.z)
        if (at.distanceTo(a.p) < 45) spatial('horn', at)
      }
    }
  }

  // Air thrown out by a heavy impact, seen as one ripple across the picture.
  function displace(at, strength) {
    if (!post || settings.calm) return
    const q = at.clone().project(camera)
    if (q.z < 1) post.params.ripple.value.set(q.x / 2 + 0.5, q.y / 2 + 0.5, 0, strength)
  }

  function award(label, points) {
    if (!a?.hp) return
    style.chain++
    style.idle = 5
    style.mult = Math.min(5, 1 + Math.floor(style.chain / 4) * 0.5)
    const gain = Math.round(points * style.mult)
    style.score += gain
    style.heat = Math.min(6200, style.heat + gain)
    hud.award(label, gain)
  }
  // Combat reports what happened. Presentation and score are decided here.
  function react(name, info) {
    if (name === 'hit' && info.how === 'dust' && Math.random() < 0.6) audio.sound('hit', 0.35)
    if (name === 'hit' && info.how !== 'dust') {
      flurry = elapsed - lastHit < 1.6 ? flurry + 1 : 1
      lastHit = elapsed
      audio.sound('hit', 0.9, 0, flurry)
      const heavy = info.how !== 'blade'
      rumble(heavy ? 0.75 : 0.3, heavy ? 0.6 : 0.45, heavy ? 130 : 70)
    }
    if (name === 'hit') stop = Math.max(stop, info.how === 'dust' ? 0 : info.how === 'blade' ? 0.045 : 0.085)
    if (name === 'cut') shake = Math.max(shake, info.combo === 2 ? 0.5 : 0.22)
    if (name === 'kill') {
      const { e, how } = info
      const label =
        {
          finisher: 'Finisher',
          slam: 'Ground slam',
          strike: 'Tether strike',
          parry: 'Return to sender',
          fall: 'Long way down',
          blade: 'Cut down',
        }[how] ?? 'Takedown'
      if (e.type === 'missile') return award('Missile down', e.rules.points)
      award(a.ground ? label : 'Air ' + label.toLowerCase(), e.rules.points)
      if (e.rules.flying) {
        const near = 1 / (1 + (e.point.distanceTo(a.p) / 14) ** 2)
        ignite(e.point, e.type === 'eye' ? 30 : 20, e.type === 'eye' ? 0.6 : 0.42)
        shake = Math.max(shake, 0.75 * near)
        rumble(0.7 * near, 0.5 * near, 170)
      }
      a.hp = Math.min(100, a.hp + 6)
      if (
        !fight.foes.some((o) => o.hp > 0 && o.type !== 'core' && o.point.distanceTo(a.p) < 60) &&
        how !== 'dust'
      )
        slow = Math.max(slow, 0.55)
    }
    if (name === 'dodge') {
      if (near.dodge > 0) return
      near.dodge = 0.8
      slow = 0.75
      savour = false
      audio.sound('sense')
      rumble(0, 0.7, 160)
      award('Perfect dodge', 120)
    }
    if (name === 'parry') {
      stop = Math.max(stop, 0.05)
      shake = Math.max(shake, 0.3)
      rumble(0.35, 0.8, 90)
      award('Parry', 90)
    }
    if (name === 'hurt') {
      shake = Math.max(shake, 0.35 + info.damage * 0.022)
      style.chain = Math.floor(style.chain / 2)
      style.heat *= 0.75
      hud.wound(info.dir, view.yaw)
      rumble(Math.min(1, 0.35 + info.damage * 0.03), 0.4, 120 + info.damage * 6)
    }
    // What the shield takes still pushes, but it costs nothing else.
    if (name === 'block' || name === 'shatter') {
      shield.strike(info.dir)
      const broken = name === 'shatter'
      shake = Math.max(shake, broken ? 0.7 : 0.16 + info.damage * 0.012)
      rumble(broken ? 0.9 : 0.3, 0.5, broken ? 240 : 70)
      if (broken) {
        // It stays away until he asks for it again.
        keys.shield = false
        fx.burst(shield.mesh.position, 0xff2c48, 160, 11, 0.9)
        impact.spark(shield.mesh.position, 30, 14, 0.5, 0xff6a50, { girth: 0.02 })
      }
    }
    if (name === 'lightning') {
      const near = 1 / (1 + (info.at.distanceTo(a.p) / 9) ** 2)
      shake = Math.max(shake, 0.6 * near)
      if (!settings.calm) mood.flash.value = Math.max(mood.flash.value, 0.22 * near)
      rumble(0.6 * near, 0.8 * near, 120)
    }
    if (name === 'blast' || name === 'stomp') {
      const near = 1 / (1 + (info.at.distanceTo(a.p) / 13) ** 2)
      shake = Math.max(shake, (info.strength ?? 0.95) * near)
      rumble((info.strength ?? 0.9) * near, 0.4 * near, name === 'blast' ? 220 : 90)
      if (name === 'blast') ignite(info.at, 24, 0.45)
      else if (info.strength === 1) displace(info.at, 0.035 * near)
    }
    if (name === 'stage') {
      slow = Math.max(slow, 0.6)
      shake = Math.max(shake, 0.8)
      award('Armour broken', 700)
    }
    if (name === 'ringout') award('Off the edge', 60)
    if (name === 'core' || name === 'bossdown') {
      slow = 1
      shake = 1
      displace(info.at ?? (boss.active ? boss.position : a.p), 0.03)
      rumble(1, 1, 420)
      award(
        name === 'core' ? 'Reactor torn out' : (info.name ?? 'WARDEN') + ' down',
        name === 'core' ? 700 : 2500
      )
    }
    if (name === 'deflect') {
      shake = Math.max(shake, 0.12)
      rumble(0, 0.25, 40)
    }
    if (name === 'wreck') {
      // One bright frame, then time runs slow while the fireball opens.
      stop = 0.09
      slow = 1.2
      savour = true
      shake = 2
      mood.flash.value = 0.4
      const at = (info.at ?? boss.position).clone()
      ignite(at, 95, 2.6)
      displace(at, 0.075)
      ring(at, 0xffb070, 30, 0.9)
      ring(at, 0xffe8cc, 17, 0.55)
      rumble(1, 1, 1400)
    }
    quests.event(name, info)
  }
  const fight = combat(scene, models, boxes, fx, spatial, (text) => hud.notify(text), react)
  const boss = warden(scene, models.gear?.Warden, boxes, fight, fx, spatial, react)
  const mech = soldier(scene, models, city, fight, fx, spatial, react)
  const ward = witness(scene, models, city, { fx, sound: spatial })
  const quests = missions({ scene, city, models, fight, boss, mech, ward, audio, hud, store, end })
  // Either of the two big machines.
  const giant = () => boss.active || mech.active
  let slammed = false
  // Where no slab is known, the cracks simply run their full length.
  const open = { lo: [-1e4, 0, -1e4], hi: [1e4, 0, 1e4] }
  const view = (hud.view = { yaw: 0, pitch: 0 })
  const keys = {}
  const lift = lifts(city, audio)

  function spatial(key, at) {
    if (!at || !a) return audio.sound(key)
    const d = at.clone().sub(a.p)
    audio.sound(key, 1 / (1 + (d.length() / 22) ** 1.6), clamp(d.dot(right(view.yaw)) / 25, -0.8, 0.8))
  }
  function reset(chapter = 0, retry = false) {
    scene.visible = true
    a = newPlayer()
    Object.assign(keys, {
      x: 0,
      z: 0,
      pitch: -0.1,
      yaw: 0,
      fire: false,
      swing: false,
      jump: false,
      dive: false,
      blade: false,
      dash: false,
      zip: false,
      slam: false,
      shield: false,
    })
    hero.userData.brace = null
    bolts.clear()
    elapsed = acc = bank = shake = slow = stop = kick = idleLook = quiet = flurry = drift = 0
    lastHit = -9
    over = false
    prior = 'ground'
    near = { miss: 0, dodge: 0 }
    tunnel = null
    zoom = 61
    swayed.set(0, 0, 0)
    impact.clear()
    flare.life = 0
    savour = false
    spectre.hide()
    if (post) post.params.ripple.value.w = 0
    Object.assign(style, { score: 0, chain: 0, heat: 0, mult: 1, idle: 0 })
    hero.rotation.set(0, 0, 0)
    hero.userData.heading = hero.userData.bank = 0
    hero.userData.flip = 0
    lift.reset()
    hud.reset()
    if (retry) {
      const { court } = quests.again()
      if (court) arrive(city.plazas[3])
      else {
        a.p.copy(haven.p)
        keys.yaw = haven.yaw
        const goal = quests.targets(a)[0]?.p
        if (goal && quests.chapter < FREE) keys.yaw = Math.atan2(goal.x - a.p.x, a.p.z - goal.z)
      }
    } else quests.begin(chapter)
    before.copy(a.p)
    Object.assign(haven, { yaw: keys.yaw }).p.copy(a.p)
    quests.apply(a)
  }
  // The boss starts over, so a retry begins at the edge of its court.
  function arrive({ x, z }) {
    for (const r of [32, 26, 38])
      for (let i = 0; i < 12; i++) {
        const angle = Math.PI / 2 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 6)
        a.p.set(x + Math.cos(angle) * r, 1.05, z + Math.sin(angle) * r)
        keys.yaw = Math.atan2(x - a.p.x, a.p.z - z)
        keys.pitch = 0.18
        if (quests.clear(a.p, 1)) return
      }
  }

  // Cracks need flat ground to run through. A curved deck is made of narrow pieces,
  // so there the crack only grows as far as the deck reaches on every side.
  function slab(radius) {
    const box = ray(boxes, a.p, DOWN, 1.6)?.box
    if (!box) return { radius, box: open }
    if (box.climb || box.velocity) return null
    if (Math.min(box.w, box.d) > 4) return { radius, box }
    const y = box.hi[1],
      spot = new V()
    const firm = (x, z) => {
      spot.set(x, y + 1, z)
      for (const b of around(boxes, x, z))
        if (!b.velocity && !b.climb && Math.abs(b.hi[1] - y) < 0.12 && press(b, spot, 0).depth > 0)
          return true
      return false
    }
    for (; radius > 0.7; radius *= 0.84) {
      let whole = true
      for (let i = 0; i < 12 && whole; i++)
        whole = firm(a.p.x + Math.cos(i * 0.5236) * radius, a.p.z + Math.sin(i * 0.5236) * radius)
      if (whole) return { radius, box: open }
    }
    return null
  }
  // A fast landing is reported from just inside the floor, so look the height up.
  const sole = () => a.p.clone().setY(ray(boxes, a.p, DOWN, 1.6)?.point.y ?? Math.max(0, a.p.y - 1))
  function emit(name) {
    if (name === 'perfect') {
      audio.sound('perfect')
      ring(a.p, 0xff5a4a, 3.4, 0.4, a.v)
      award('Perfect release', 80)
      rumble(0.1, 0.6, 110)
      kick = settings.calm ? 0 : 1
    } else if (name === 'slam') {
      audio.sound('slam')
      const reach = 8.5 * (a.reach ?? 1),
        feet = sole()
      impact.slam(feet, reach, feet.y, slab(reach * 0.47))
      fx.burst(feet.clone().setY(feet.y + 0.2), 0xff3a3a, 90, 19, 0.55)
      displace(feet, 0.034)
      rumble(1, 0.8, 260)
      shake = 1.1
      stop = 0.06
      slammed = true
      if (fight.shock(a.p, reach)) award('Ground slam', 60)
    } else if (name === 'dash') {
      audio.sound('dash')
      const back = a.v.clone().setY(0).normalize().multiplyScalar(-9)
      fx.burst(a.p, 0xff3048, 46, 4, 0.4, back)
      impact.dash(a.p, a.v)
      if (a.ground) impact.land(sole(), 0.2, a.p.y - 1)
      rumble(0.25, 0.6, 90)
    } else if (name === 'splash') {
      audio.sound('splash')
      fx.burst(a.p.clone().add(new V(0, -0.5, 0)), 0x9adfe8, 70, 7, 0.6, new V(0, 5, 0))
      impact.splash(a.p.clone().setY(a.p.y - 0.8))
    } else if (name === 'catch') {
      audio.sound('catch')
      if (a.rope) impact.bite(a.rope.point)
      rumble(0, 0.3, 45)
      if (a.peak - a.p.y > 42) award('Dive catch', 110)
    } else if (name === 'wall') {
      audio.sound('step')
      if (a.v.length() > 20 && prior !== 'wall') award('Wall run', 30)
    } else audio.sound(name)
  }

  // F picks the most useful line: an opponent in the sights, then a ledge.
  function hook() {
    const e = fight.target
    if (e && e.hp > 0 && e.point.distanceTo(a.p) < 48) {
      const offset = a.p.clone().sub(e.point).setY(0).clampLength(1.3, 1.3)
      if (e.rules.fixed) offset.multiplyScalar(1.7)
      const track = () => e.point.clone().add(offset)
      a.zip = {
        from: a.p.clone(),
        to: track(),
        track,
        t: 0,
        time: clamp(e.point.distanceTo(a.p) / 52, 0.18, 0.8),
        arc: 0.5,
        strike: true,
        line: { point: e.point, age: 0 },
        done: () => fight.strike(a, e),
      }
    } else {
      const spot = perch(boxes, a.p, keys.yaw, keys.pitch)
      if (!spot) return false
      a.zip = {
        from: a.p.clone(),
        to: spot.spot,
        t: 0,
        time: clamp(spot.dist / 46, 0.2, 1.4),
        arc: 0.4,
        line: { point: spot.lip, age: 0 },
      }
    }
    a.rope = null
    a.slam = 0
    a.blade = 0
    audio.sound('catch')
    if (!a.zip.strike) impact.bite(a.zip.line.point)
    return true
  }

  function chase(dt, eye) {
    const { yaw, pitch } = view
    const f = forward(yaw).multiplyScalar(Math.cos(pitch)).setY(Math.sin(pitch))
    const speed = a.v.length()
    // The camera trails sudden changes in speed, then settles behind the suit.
    const drift = a.v.clone().multiplyScalar(-0.021).clampLength(0, 0.95)
    swayed.lerp(drift, 1 - Math.exp(-dt * 6.5))
    const origin = eye
      .clone()
      .add(new V(0, 0.61 - a.land * 0.3, 0))
      .add(swayed)
    const dist = 3.35 + Math.min(speed, 56) * 0.043 + (giant() ? 0.8 : 0)
    const offset = f.clone().multiplyScalar(-dist).addScaledVector(right(yaw), 0.64)
    const wall = ray(boxes, origin, offset.clone().normalize(), offset.length(), 0.21)
    if (wall) offset.setLength(Math.max(0.12, wall.dist - 0.03))
    // At a wall the camera falls back to first person. Keep shallow facade
    // trim on the camera side of the near plane during the transition.
    camera.near = offset.length() < 1.1 ? 0.68 : 0.085
    camera.position.copy(origin).add(offset)
    camera.position.y = Math.max(0.38, camera.position.y)
    shake = Math.max(0, shake - dt * 2.4)
    kick = Math.max(0, kick - dt * 1.7)
    const sway = settings.shake * (settings.calm ? 0.25 : 1)
    const s = shake * shake * sway
    const jolt = (n) => Math.sin(elapsed * (37 + n * 11) + n * 2) * Math.sin(elapsed * (23 + n * 7))
    const roll = clamp(a.v.dot(right(yaw)) * 0.0046 + (a.rope ? -a.hand * 0.022 : 0), -0.11, 0.11)
    bank = T.MathUtils.damp(bank, roll * sway, 4.2, dt)
    camera.rotation.set(
      pitch + jolt(1) * s * 0.05,
      -yaw + jolt(2) * s * 0.05,
      bank + jolt(3) * s * 0.06,
      'YXZ'
    )
    hero.visible = camera.position.distanceTo(eye) > 0.92
    zoom = T.MathUtils.damp(
      zoom,
      settings.fov + clamp((speed - 8) * 0.5, 0, 23) + kick * 5 - (slow > 0 ? 7 : 0),
      4.5,
      dt
    )
    camera.fov = zoom
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }

  function tick(real) {
    // Impact frames, then slow motion, then normal time.
    stop = Math.max(0, stop - real)
    slow = Math.max(0, slow - real)
    let dt = real * (stop > 0 ? 0.06 : slow > 0 ? 0.3 : 1)
    elapsed += dt
    street(dt)
    const riding = lift.travel(a, keys, hero, dt)
    if (riding) {
      acc = bank = 0
      zoom = 60
      dt = 0
      before.copy(a.p)
    }
    if (keys.zip) {
      keys.zip = false
      if (!a.zip && !riding && !lift.gate(a) && a.hp) {
        if (!hook()) audio.sound('deny')
      }
    }
    const started = a.p.clone(),
      wasLand = a.land
    slammed = false
    prior = a.ground ? 'ground' : a.wall ? 'wall' : 'air'
    acc += dt
    while (acc >= STEP) {
      before.copy(a.p)
      if (a.zip) a.zip.line.age += STEP
      advance(a, keys, boxes, STEP, emit)
      carry(a, boxes, STEP)
      acc -= STEP
    }
    lift.update(a)
    if (a.land > wasLand + 0.1) {
      audio.sound('land', 0.5 + a.land)
      shake = Math.max(shake, a.land * 0.6)
      if (!slammed) {
        const feet = sole()
        impact.land(feet, a.land, feet.y, a.land > 0.55 ? slab(0.9 + a.land) : null)
        rumble(a.land * 0.6, 0.2, 90)
      }
    }
    // Draw between the last two physics steps, so motion is even at any rate.
    const eye = before.clone().lerp(a.p, a.p.distanceToSquared(before) > 4 ? 1 : acc / STEP)
    const solid = a.p.clone()

    idleLook += real
    if (keys.moved) idleLook = 0
    keys.moved = false
    // With no aiming for a while, let the view ease towards the flight path.
    if (settings.assist && idleLook > 1.1 && !a.ground && Math.hypot(a.v.x, a.v.z) > 14 && !keys.fire) {
      const course = Math.atan2(a.v.x, -a.v.z)
      const turn = Math.atan2(Math.sin(course - keys.yaw), Math.cos(course - keys.yaw))
      if (Math.abs(turn) < 1.7) keys.yaw += turn * (1 - Math.exp(-real * 0.75))
    }
    view.yaw = keys.yaw
    view.pitch = keys.pitch
    chase(real, eye)
    a.p.copy(eye)
    poseHero(hero, a, keys, elapsed, dt || 1e-4)
    const line = a.rope ?? a.zip?.line
    if (a.zip) a.hand = 1
    const from = wrist(hero, a.hand)
    cord(from, line, elapsed)
    if (line) fx.burst(from, 0xff2346, 3, 1.8, 0.24)
    if (!a.ground && a.v.length() > 26) fx.burst(a.p, 0xf32645, 3, 1, 0.25)
    if (a.slam) fx.burst(a.p, 0xff5030, 10, 3, 0.3)
    // Iron grit jumps where a palm takes hold of the wall.
    if (hero.userData.plant) fx.burst(hero.userData.plant, 0xff2c48, 9, 1.7, 0.2)
    const result = fight.update(a, riding ? {} : keys, hero, camera, dt, elapsed)
    const bar = quests.update(a, started, dt, elapsed, { style: award, threats: result.threats, keys })
    if (settings.calm) mood.flash.value = Math.min(0.15, mood.flash.value)
    const { race } = quests
    if (race?.ghost) spectre.show(race.ghost, race.time, camera, dt)
    else spectre.hide()
    slash(hero.j.sword, elapsed)
    breeze(dt, eye)
    shield.tick(hero, a, elapsed, dt)
    bolts.calm = settings.calm
    bolts.tick(dt)
    fx.tick(dt)
    ring.tick(dt)
    impact.tick(dt)
    if (post) {
      const { value } = post.params.ripple
      value.z += real * 1.7
      value.w = value.w > 0.0004 ? value.w * Math.exp(-real * 5.5) : 0
    }

    const below = ray(boxes, a.p, new V(0, -1, 0), 16)
    const floor = below?.point.y || 0
    const bounds = below?.box
    // A car roof is too small to catch a shadow without some of it hanging over.
    cast.visible = hero.visible && a.p.y - floor < 5 && !bounds?.street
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
      blade ? hero.j.sword.localToWorld(new V(0, 0, -0.59)) : a.fire ? wrist(hero, a.arm ?? 1) : from
    )
    glint.intensity = blade ? 1.6 : a.fire ? (2.25 * a.fire) / 0.126 : line ? 0.18 : 0
    flare.life -= dt
    const burning = flare.life > 0
    glint.distance = burning ? flare.reach : 3.8
    glint.color.setHex(burning ? 0xff9440 : 0xff0f32)
    if (burning) {
      glint.position.copy(flare.p)
      glint.intensity =
        flare.reach ** 2 * 0.5 * (flare.life / flare.span) ** 1.6 * (0.8 + 0.2 * Math.sin(elapsed * 47))
    }
    shadow.position.set(a.p.x, floor + 0.035, a.p.z)
    shadow.material.opacity = clamp(0.61 - (a.p.y - floor) * 0.046, 0, 0.6)

    // Style: speed feeds it slowly, risk and variety feed it fast.
    const speed = a.v.length()
    for (const k of ['miss', 'dodge']) near[k] = Math.max(0, near[k] - dt)
    if (!a.ground && !a.wall && !a.zip && speed > 25 && !near.miss) {
      const brush = [...around(boxes, solid.x, solid.z)].some(
        (b) => !b.passage && solid.y + 1 > b.lo[1] && solid.y - 1 < b.hi[1] && press(b, solid, 1.55).depth > 0
      )
      if (brush) {
        near.miss = 2.2
        award('Close shave', 50)
        audio.sound('whiz')
      }
    }
    const route = a.ground ? null : promenade(city, solid)
    if (route?.label === 'PASSAGE' && speed > 17) {
      if (!tunnel) award('Threaded the tower', 120)
      tunnel = true
    } else if (!route) tunnel = null
    style.idle -= dt
    if (style.idle < 0) {
      style.chain = 0
      style.mult = 1
      style.heat = Math.max(0, style.heat - dt * (180 + style.heat * 0.16))
    }
    if (style.score > store.data.best) store.data.best = style.score

    // How tense things are drives the score and the city mix.
    const engaged = fight.foes.some((e) => e.hp > 0 && e.alert > 0) || giant()
    quiet = engaged ? 0 : quiet + dt
    if (
      quiet > 1.5 &&
      a.ground &&
      !a.wade &&
      !riding &&
      below?.box &&
      !below.box.velocity &&
      !below.box.climb
    ) {
      haven.p.copy(solid)
      haven.yaw = keys.yaw
    }
    city.alert = giant()
    audio.mix({
      speed,
      height: a.p.y,
      combat: giant() ? 1 : quiet < 4 && (engaged || quiet > 0) && fight.foes.length ? 0.7 : 0,
      night: mood.night.value,
      storm: quests.storm,
      slow: slow > 0 && !savour,
      hit: stop > 0.03,
      inside: route?.label === 'PASSAGE',
      run: a.ground || a.wall ? speed : 0,
    })
    if (post) {
      const { sense, hurt } = post.params
      sense.value = T.MathUtils.damp(sense.value, slow > 0 && !savour ? 1 : 0, 9, real)
      hurt.value = T.MathUtils.damp(hurt.value, clamp(1 - a.hp / 38, 0, 1), 4, real)
    }

    const target = result.target
    const reachable = target && target.point.distanceTo(a.p) < 48
    const ledge = !reachable && !a.zip && !riding ? perch(boxes, solid, keys.yaw, keys.pitch) : null
    const preview = a.rope || a.zip ? null : anchor(boxes, solid, keys.yaw, keys.pitch, -a.hand)
    hud.draw({
      camera,
      a,
      result,
      preview,
      ledge,
      hook: reachable ? target : null,
      marks: quests.targets(a),
      threats: result.threats,
      style: {
        ...style,
        rank: ranks.findLast(([n]) => style.heat >= n)[1],
        progress: rankProgress(style.heat),
      },
      bar,
      gap: quests.gap,
      calm: settings.calm,
      speed,
      dt: real,
      state:
        Math.max(Math.abs(a.p.x), Math.abs(a.p.z)) > EDGE - 24
          ? 'DISTRICT EDGE'
          : a.zip
            ? 'REELING'
            : a.rope
              ? 'LINKED'
              : a.wall
                ? a.wallRun === 'up'
                  ? 'CLIMBING'
                  : 'WALL RUN'
                : a.slam
                  ? 'SLAM'
                  : preview
                    ? 'IN RANGE'
                    : 'NO ANCHOR',
    })
    a.p.copy(solid)
    if ((!a.hp || quests.failed) && !over) {
      over = true
      const n = quests.chapter,
        now = quests.standing()
      outcome = now && { ...now, failed: quests.failed, best: store.data.reach[n] ?? 0 }
      if (now) store.data.reach[n] = Math.max(outcome.best, now.value)
      store.save()
      end('lost')
    }
  }
  // Motes the suit flies past. They hang still, and only speed draws them out.
  function breeze(dt, eye) {
    const speed = a.v.length()
    if (settings.calm || speed < 22) return
    drift += dt * Math.min(70, (speed - 22) * 3.2)
    const ahead = a.v.clone().divideScalar(speed)
    for (; drift > 1; drift--) {
      const at = new V().randomDirection()
      at.addScaledVector(ahead, -at.dot(ahead)).normalize()
      // A ring around the flight path leaves the view ahead clear.
      impact.mote(
        at
          .multiplyScalar(3.2 + Math.random() * 6)
          .add(eye)
          .addScaledVector(ahead, 6 + Math.random() * 14),
        a.v
      )
    }
  }
  const rankProgress = (heat) => {
    const i = ranks.findLastIndex(([n]) => heat >= n)
    return i === ranks.length - 1 ? 1 : (heat - ranks[i][0]) / (ranks[i + 1][0] - ranks[i][0])
  }
  return {
    keys,
    selectFloor(tier) {
      lift.request(a, tier)
    },
    tick,
    reset,
    // Retry picks up in the contract that went wrong and keeps what was won.
    resume: () => reset(quests.chapter ?? 0, true),
    // Back to the first ring of the latest trial.
    again() {
      if (!a?.hp || lift.gate(a)) return false
      const yaw = quests.restart(a)
      if (yaw === false) return false
      Object.assign(keys, { yaw, pitch: 0 })
      before.copy(a.p)
      swayed.set(0, 0, 0)
      acc = 0
      spectre.hide()
      hud.dismiss()
      audio.sound('leap')
      return true
    },
    // How the last attempt ended, for the defeat screen.
    get outcome() {
      return outcome
    },
    // Put one of everything in the scene, so its shaders, meshes and textures
    // are on the graphics card before the first fight needs them.
    prime() {
      reset(0)
      fight.tracer(a.p, a.p.clone().setZ(a.p.z - 9))
      impact.prime(a.p)
      // What only turns up in later contracts.
      fight.spawn('eye', a.p.x, a.p.y + 3, a.p.z - 12)
      bolts.bolt(a.p, a.p.clone().setZ(a.p.z - 9), { life: 1, forks: 2 })
      bolts.tick(0)
      const was = []
      scene.traverse((o) => {
        was.push([o, o.visible, o.frustumCulled, o.autoUpdate])
        o.visible = true
        o.frustumCulled = false
        if (o.isLOD) o.autoUpdate = false
      })
      return () => {
        for (const [o, visible, culled, auto] of was) {
          o.visible = visible
          o.frustumCulled = culled
          if (o.isLOD) o.autoUpdate = auto
        }
        fight.clear()
        impact.clear()
        bolts.clear()
        hud.reset()
        scene.visible = false
      }
    },
    // One press brings the shield up, the next puts it away.
    toggleShield() {
      if (!a?.hp) return
      if (a.shattered) return void audio.sound('deny')
      keys.shield = !keys.shield
    },
    toggleHour: () => quests.toggleHour(),
    get chapter() {
      return quests.chapter
    },
    get score() {
      return style.score
    },
    get position() {
      return a?.p
    },
    get speed() {
      return a?.v.length() || 0
    },
    get player() {
      return a
    },
    fight,
    boss,
    mech,
    ward,
    quests,
    hide() {
      scene.visible = false
      mood.night.value = 0
      mood.flash.value = 0
      store.save()
    },
  }
}
