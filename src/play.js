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
} from './motion.js'
import { EDGE } from './plan.js'
import { poseHero, wrist } from './actors.js'
import { dust, filament, bladeTrace, shockwave } from './effects.js'
import { combat } from './fight.js'
import { warden } from './boss.js'
import { missions } from './missions.js'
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

export function game(world, camera, city, models, audio, end, { hud, store, settings, post }) {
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
    ring = shockwave(scene)
  const style = { score: 0, chain: 0, heat: 0, mult: 1, idle: 0 }
  let a, elapsed, acc, zoom, bank, shake, slow, stop, over, prior, near, tunnel, kick, idleLook, quiet
  const before = new V(),
    swayed = new V()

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
    if (name === 'hit' && (info.how !== 'dust' || Math.random() < 0.6))
      audio.sound('hit', info.how === 'dust' ? 0.35 : 0.9)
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
      award(a.ground ? label : 'Air ' + label.toLowerCase(), e.rules.points)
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
      audio.sound('sense')
      award('Perfect dodge', 120)
    }
    if (name === 'parry') {
      stop = Math.max(stop, 0.05)
      shake = Math.max(shake, 0.3)
      award('Parry', 90)
    }
    if (name === 'hurt') {
      shake = Math.max(shake, 0.35 + info.damage * 0.022)
      style.chain = Math.floor(style.chain / 2)
      style.heat *= 0.75
      hud.wound(info.dir, view.yaw)
    }
    if (name === 'ringout') award('Off the edge', 60)
    if (name === 'core' || name === 'bossdown') {
      slow = 1
      shake = 1
      award(name === 'core' ? 'Reactor torn out' : 'WARDEN down', name === 'core' ? 700 : 2500)
    }
    if (name === 'wreck') shake = 1.4
    quests.event(name, info)
  }
  const fight = combat(scene, models, boxes, fx, spatial, (text) => hud.notify(text), react)
  const boss = warden(scene, models.gear?.Warden, boxes, fight, fx, spatial, react)
  const quests = missions({ scene, city, models, fight, boss, audio, hud, store, end })
  const view = (hud.view = { yaw: 0, pitch: 0 })
  const keys = {}
  const lift = lifts(city, audio)

  function spatial(key, at) {
    if (!at || !a) return audio.sound(key)
    const d = at.clone().sub(a.p)
    audio.sound(key, 1 / (1 + (d.length() / 22) ** 1.6), clamp(d.dot(right(view.yaw)) / 25, -0.8, 0.8))
  }
  function reset(chapter = 0) {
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
    })
    elapsed = acc = bank = shake = slow = stop = kick = idleLook = quiet = 0
    over = false
    prior = 'ground'
    near = { miss: 0, dodge: 0 }
    tunnel = null
    zoom = 61
    before.copy(a.p)
    swayed.set(0, 0, 0)
    Object.assign(style, { score: 0, chain: 0, heat: 0, mult: 1, idle: 0 })
    hero.rotation.set(0, 0, 0)
    hero.userData.heading = hero.userData.bank = 0
    hero.userData.flip = 0
    lift.reset()
    hud.reset()
    quests.begin(chapter)
    quests.apply(a)
  }

  function emit(name) {
    if (name === 'perfect') {
      audio.sound('perfect')
      ring(a.p, 0xff5a4a, 3.4, 0.4, a.v)
      award('Perfect release', 80)
      kick = 1
    } else if (name === 'slam') {
      audio.sound('slam')
      const reach = 8.5 * (a.reach ?? 1)
      ring(a.p.clone().add(new V(0, -0.92, 0)), 0xff6040, reach, 0.5)
      fx.burst(a.p.clone().add(new V(0, -0.8, 0)), 0xd6b8a0, 120, 15, 0.7)
      fx.burst(a.p.clone().add(new V(0, -0.8, 0)), 0xff3a3a, 90, 19, 0.55)
      shake = 1.1
      stop = 0.06
      if (fight.shock(a.p, reach)) award('Ground slam', 60)
    } else if (name === 'dash') {
      audio.sound('dash')
      const back = a.v.clone().setY(0).normalize().multiplyScalar(-9)
      fx.burst(a.p, 0xff3048, 46, 4, 0.4, back)
      fx.burst(a.p, 0x2c2338, 30, 3, 0.6, back)
    } else if (name === 'splash') {
      audio.sound('splash')
      fx.burst(a.p.clone().add(new V(0, -0.5, 0)), 0x9adfe8, 70, 7, 0.6, new V(0, 5, 0))
    } else if (name === 'catch') {
      audio.sound('catch')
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
    const dist = 3.35 + Math.min(speed, 56) * 0.043 + (boss.active ? 0.8 : 0)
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
    const s = shake * shake * settings.shake
    const jolt = (n) => Math.sin(elapsed * (37 + n * 11) + n * 2) * Math.sin(elapsed * (23 + n * 7))
    const roll = clamp(a.v.dot(right(yaw)) * 0.0046 + (a.rope ? -a.hand * 0.022 : 0), -0.11, 0.11)
    bank = T.MathUtils.damp(bank, roll * settings.shake, 4.2, dt)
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
    prior = a.ground ? 'ground' : a.wall ? 'wall' : 'air'
    acc += dt
    while (acc >= STEP) {
      before.copy(a.p)
      if (a.zip) a.zip.line.age += STEP
      advance(a, keys, boxes, STEP, emit)
      // Vehicles and airships carry anyone standing on them.
      if (a.ground)
        for (const b of around(boxes, a.p.x, a.p.z))
          if (
            b.velocity &&
            Math.abs(a.p.y - 1 - b.hi[1]) < 0.3 &&
            Math.abs(a.p.x - b.x) < b.w / 2 + 0.3 &&
            Math.abs(a.p.z - b.z) < b.d / 2 + 0.3
          ) {
            a.p.addScaledVector(b.velocity, STEP).setY(b.hi[1] + 1)
            before.addScaledVector(b.velocity, STEP)
          }
      acc -= STEP
    }
    lift.update(a)
    if (a.land > wasLand + 0.1) {
      audio.sound('land', 0.5 + a.land)
      shake = Math.max(shake, a.land * 0.6)
      fx.burst(a.p.clone().add(new V(0, -0.91, 0)), 0xd6c0ba, 46, 5, 0.41)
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
    const result = fight.update(a, riding ? {} : keys, hero, camera, dt, elapsed)
    const bar = quests.update(a, started, dt, elapsed, { style: award, threats: result.threats })
    slash(hero.j.sword, elapsed)
    fx.tick(dt)
    ring.tick(dt)

    const below = ray(boxes, a.p, new V(0, -1, 0), 16)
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
      blade ? hero.j.sword.localToWorld(new V(0, 0, -0.59)) : a.fire ? wrist(hero, a.arm ?? 1) : from
    )
    glint.intensity = blade ? 1.6 : a.fire ? (2.25 * a.fire) / 0.126 : line ? 0.18 : 0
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
    const engaged = fight.foes.some((e) => e.hp > 0 && e.alert > 0) || boss.active
    quiet = engaged ? 0 : quiet + dt
    city.alert = boss.active
    audio.mix({
      speed,
      height: a.p.y,
      combat: boss.active ? 1 : quiet < 4 && (engaged || quiet > 0) && fight.foes.length ? 0.7 : 0,
      night: mood.night.value,
      storm: quests.storm,
      slow: slow > 0,
      inside: route?.label === 'PASSAGE',
      run: a.ground || a.wall ? speed : 0,
    })
    if (post) {
      const { sense, hurt } = post.params
      sense.value = T.MathUtils.damp(sense.value, slow > 0 ? 1 : 0, 9, real)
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
                ? 'WALL RUN'
                : a.slam
                  ? 'SLAM'
                  : preview
                    ? 'IN RANGE'
                    : 'NO ANCHOR',
    })
    a.p.copy(solid)
    if (!a.hp && !over) {
      over = true
      store.save()
      end('lost')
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
    resume() {
      // Retry picks up at the chapter that went wrong.
      const n = quests.chapter ?? 0
      reset(n)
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
    quests,
    hide() {
      scene.visible = false
      mood.night.value = 0
      mood.flash.value = 0
      store.save()
    },
  }
}
