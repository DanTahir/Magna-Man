import * as T from 'three'
import { around, ray, clamp, forward, press } from './motion.js'
import { warp } from './plan.js'
import { walk, wrist } from './actors.js'
import { stretch } from './effects.js'
import { CONTACT, cuts, muzzle } from './limbs.js'

const V = T.Vector3
const UP = new V(0, 1, 0)
// The bridge over the avenue, a street corner and a low roof, with the room
// each squad has to move about in.
export const sites = [
  [0, 21, -78],
  [-52, 0, -52],
  [130, 34, -78],
].map(([u, y, v], i) => {
  const [x, z] = warp(u, v)
  return Object.assign([x, y, z], { area: { x, z, half: [8.3, 6, 9][i], depth: [3.6, 6, 9][i] } })
})
const palette = [0xff3457, 0xffc65b, 0x6fe9ff]
// Rules for each opponent. Ranges are metres and times are seconds. `tell` is the
// warning before every attack, and `rest` the pause after it.
export const roster = {
  rifle: { hp: 6, pace: 3.1, sight: 59, damage: 7, rest: 1.5, tell: 0.4, points: 100 },
  lancer: { hp: 6, pace: 9.2, sight: 46, damage: 15, rest: 1.5, tell: 0.52, points: 140 },
  heavy: { hp: 22, pace: 1.9, sight: 52, damage: 5, rest: 3.2, tell: 0.85, scale: 1.24, points: 320 },
  sniper: { hp: 4, pace: 1.2, sight: 118, damage: 24, rest: 2.6, tell: 1.5, points: 180 },
  drone: { hp: 3, pace: 11, sight: 70, damage: 6, rest: 1.65, tell: 0.45, points: 90, flying: true },
  core: { hp: 12, pace: 0, sight: 0, damage: 0, rest: 9, points: 400, fixed: true },
}
// Someone who has just noticed the suit needs a moment before shooting at it.
const reaction = 0.34,
  // Sight is checked about 15 times a second, a few people per frame.
  glance = 0.066
const coats = { rifle: 0xfff0d8, lancer: 0x98c9ff, heavy: 0xb9b28a, sniper: 0x7c6f94 }

export function combat(scene, models, boxes, fx, sound, notify, react = () => {}) {
  const foes = [],
    tracers = [],
    spare = {}
  const shape = new T.CylinderGeometry(1, 1, 1, 6)
  const mats = palette.map(
    (color) => new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(2.4) })
  )
  const sightline = new T.MeshBasicMaterial({
    color: 0xff2030,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
  })

  function tracer(
    from,
    to,
    { enemy = false, speed = 36, damage = 7, owner = null, size = 1, returned = false } = {}
  ) {
    let entry = tracers.find((t) => t.life <= 0)
    if (!entry) {
      const mesh = new T.Mesh(shape, mats[0])
      mesh.frustumCulled = false
      scene.add(mesh)
      entry = { mesh }
      tracers.push(entry)
    }
    entry.mesh.visible = true
    entry.mesh.material = returned ? mats[2] : mats[+enemy]
    entry.life = enemy || returned ? 120 / speed : 0.083
    Object.assign(entry, { enemy, speed, damage, owner, size, returned, passed: false })
    entry.dir = to.clone().sub(from).normalize()
    entry.p = from.clone()
    if (!enemy && !returned) stretch(entry.mesh, from, to, 0.028)
    else stretch(entry.mesh, from, from.clone().add(entry.dir), 0.084)
  }

  // Kit-built gear turns one mercenary rig into four recognizable threats.
  function gear(obj, type) {
    const kit = models.gear
    const j = obj.j
    if (!kit || !j) return
    const add = (name, parent, x, y, z, k = 1, rx = 0, ry = 0) => {
      if (!parent || !kit[name]) return null
      const m = kit[name]()
      m.position.set(x, y, z)
      m.rotation.set(rx, ry, 0)
      m.scale.setScalar(k)
      parent.add(m)
      return m
    }
    if (type === 'heavy') {
      obj.shield = add('Shield', j.aim, -0.2, -0.42, -0.6, 0.92)
      add('Minigun', j.aim, 0.2, -0.06, -0.2, 1.05)
      add('Pack', j.body, 0, 0.36, 0.24)
      for (const s of [-1, 1]) add('Pauldron', j.body, s * 0.27, 0.5, 0, 1, 0, s < 0 ? Math.PI : 0)
    }
    if (type === 'sniper') add('Longrifle', j.aim, 0.11, 0.02, -0.3, 1.1)
    if (type === 'lancer') {
      add('Baton', j.aim, 0.16, -0.02, -0.42, 1, -1.05)
      add('Pack', j.body, 0, 0.38, 0.2, 0.62)
    }
  }
  function body(type) {
    const stack = (spare[type] ??= [])
    if (stack.length) return stack.pop()
    let obj
    if (type === 'drone' && models.drone) obj = models.drone()
    else if (type === 'core') obj = models.core?.() ?? new T.Group()
    else {
      obj = models.actor('merc', coats[type] ?? coats.rifle)
      gear(obj, type)
    }
    scene.add(obj)
    return obj
  }

  const lock = new T.Mesh(shape, sightline)
  lock.visible = false
  scene.add(lock)

  let target = null,
    teams,
    finished,
    combo = 0,
    lastSwing = -9,
    // A cut under way that has yet to reach anybody.
    cut = null,
    now = 0,
    from = null

  // Stand on the piece of city below, and stay a stride inside its edges.
  function footing(p) {
    let best = null
    for (const b of around(boxes, p.x, p.z)) {
      if (b.velocity || b.climb || Math.abs(b.hi[1] - (p.y - 1)) > 0.6) continue
      if (press(b, p, 0).depth > 0 && (!best || b.w * b.d > best.w * best.d)) best = b
    }
    if (!best) return { x: p.x, z: p.z, half: 9, depth: 9 }
    // The room to walk is square to the compass, so shrink it inside a turned roof.
    let half = best.w / 2,
      depth = best.d / 2
    if (best.r) half = depth = best.r * 0.68
    else if (best.sides) {
      const room = best.sides.map(
        ([nx, nz, lean, reach]) => reach - lean * best.hi[1] - nx * best.x - nz * best.z
      )
      half = depth = Math.max(0, Math.min(...room)) * 0.7
    } else if (best.turn) {
      const c = Math.abs(best.c),
        s = Math.abs(best.s),
        w = best.lw / 2,
        d = best.ld / 2
      const k = Math.min(w / (w * c + d * s), d / (w * s + d * c))
      half = w * k
      depth = d * k
    }
    return { x: best.x, z: best.z, half: Math.max(0.6, half - 1), depth: Math.max(0.6, depth - 1) }
  }
  function spawn(type, x, y, z, { team = 3, i = foes.length, area, hidden = false, hp, follow } = {}) {
    const rules = roster[type]
    const obj = body(type)
    const home = new V(x, y + (rules.flying || rules.fixed ? 0 : 1), z)
    const e = {
      type,
      rules,
      obj,
      home,
      team,
      i,
      follow,
      area: area ?? (rules.flying || rules.fixed ? null : footing(home)),
      point: home.clone(),
      v: new V(),
      hp: hp ?? rules.hp,
      cool: 0.9 + 0.37 * (i % 4),
      flash: 0,
      alert: 0,
      stagger: 0,
      windup: 0,
      burst: 0,
      down: 0,
      spin: new V(),
      guard: type === 'heavy',
      aim: new V(),
      // Where the suit was last seen. Nobody knows more than that through a wall.
      last: home.clone(),
      sees: false,
      look: (i % 4) * 0.017,
      heading: 0,
    }
    e.max = e.hp
    obj.visible = !hidden
    obj.scale?.setScalar(rules.scale ?? 1)
    obj.rotation.set(0, 0, 0)
    if (obj.shield) obj.shield.visible = true
    obj.position.copy(e.point)
    if (!rules.flying && !rules.fixed) obj.position.y--
    foes.push(e)
    return e
  }
  function retire(e) {
    e.obj.visible = false
    const at = foes.indexOf(e)
    if (at >= 0) foes.splice(at, 1)
    if (e.type !== 'core' || !e.follow) (spare[e.type] ??= []).push(e.obj)
  }
  function clear() {
    for (const e of [...foes]) retire(e)
    for (const t of tracers) {
      t.life = 0
      t.mesh.visible = false
    }
    lock.visible = false
    target = null
  }
  // The opening contract. Later chapters bring their own squads, and a retry
  // leaves out the squads that are already beaten.
  function reset(opening = true, beaten = []) {
    clear()
    combo = 0
    lastSwing = -9
    cut = null
    teams = [0, 1, 2].map((i) => (opening && !beaten.includes(i) ? 4 : 0))
    finished = !teams.some(Boolean)
    if (!opening) return
    const squads = [
      ['rifle', 'rifle', 'rifle', 'lancer'],
      ['rifle', 'lancer', 'rifle', 'drone'],
      ['rifle', 'sniper', 'heavy', 'rifle'],
    ]
    for (const [team, site] of sites.entries())
      (teams[team] ? squads[team] : []).forEach((type, i) =>
        spawn(
          type,
          site[0] + (i - 1.5) * 3,
          site[1] + (type === 'drone' ? 6 : 0),
          site[2] + (i % 2 ? 1.5 : -1.5),
          {
            team,
            i,
            area: site.area,
          }
        )
      )
  }

  function fall(e, push, spin = 1) {
    e.down = 0.001
    e.v.copy(push)
    e.spin.set((Math.random() - 0.4) * 9 * spin, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 6 * spin)
  }
  function hit(e, n, push = new V(), how = 'dust') {
    if (e.hp <= 0) return false
    if (e.guard && how === 'dust') {
      // Rounds spark off the riot shield unless they come from the side.
      const face = new V(-Math.sin(e.obj.rotation.y), 0, -Math.cos(e.obj.rotation.y))
      if (push.lengthSq() && face.dot(push.clone().normalize()) < -0.3) {
        fx.burst(e.point.clone().addScaledVector(face, 0.8), 0xffe0a0, 7, 5, 0.18)
        sound('ping')
        return false
      }
    }
    e.hp -= n
    e.flash = 0.14
    // Being hit gives the attacker away, seen or not.
    e.alert = 4
    if (from) e.last.copy(from)
    if (how !== 'dust' && !e.rules.fixed) {
      e.stagger = Math.max(e.stagger, e.type === 'heavy' ? 0.35 : 0.7)
      e.windup = e.burst = 0
      e.v.add(push)
    }
    fx.burst(e.point, 0xff8438, how === 'dust' ? 12 : 26, 7, 0.28)
    if (how !== 'dust' && how !== 'fall')
      fx.impact?.strike(e.point, push, how === 'blade' ? 0.35 : how === 'parry' ? 0.5 : 1)
    react('hit', { e, n, how })
    if (e.hp > 0) return false
    e.hp = 0
    if (e.type === 'core') {
      fx.burst(e.point, 0xff5a4a, 90, 16, 0.8)
      e.obj.visible = false
      e.down = 3
    } else fall(e, push.lengthSq() > 4 ? push.clone().setY(Math.max(3.5, push.y)) : new V(0, 4, 0))
    if (e.type === 'drone') {
      fx.burst(e.point, 0x7fe0ff, 40, 9, 0.5)
      fx.impact?.blast(e.point, 0.7)
    }
    if (e.team < 3) {
      teams[e.team]--
      if (!teams[e.team]) {
        if (!teams.some(Boolean)) finished = true
        else notify('Team 0' + (e.team + 1) + ' eliminated')
      }
    }
    sound('down')
    react('kill', { e, how })
    return true
  }
  // The landing itself moves the iron: everything in contact with it jumps.
  function shock(center, radius = 8.5, power = 7) {
    let count = 0
    for (const e of [...foes]) {
      if (e.hp <= 0) continue
      const d = e.point.clone().sub(center)
      const range = d.length()
      if (range > radius || Math.abs(d.y) > 4) continue
      if (e.guard) unshield(e)
      hit(e, power * (1 - range / (radius * 1.7)), d.setY(0).normalize().multiplyScalar(6).setY(9), 'slam')
      count++
    }
    return count
  }
  function unshield(e) {
    if (!e.guard) return
    e.guard = false
    e.stagger = 1.8
    if (e.obj.shield) e.obj.shield.visible = false
    fx.burst(e.point, 0xc8c090, 40, 9, 0.6)
    react('disarm', { e })
  }
  // A line fixed to armour pulls both ways. Heavier targets lose the shield.
  function strike(a, e) {
    if (e.hp <= 0) return
    const away = e.point
      .clone()
      .sub(a.zip?.from ?? a.p)
      .setY(0)
      .normalize()
    // He arrives with the blade already coming round.
    a.blade = cuts[2].lock - CONTACT
    a.swing = 2
    lastSwing = now
    combo = 2
    sound('blade')
    if (e.guard) unshield(e)
    hit(e, e.type === 'core' ? 6 : 5, away.multiplyScalar(9).setY(8.5), 'strike')
  }

  function hurt(a, damage, dir, source) {
    if (a.evade > 0) {
      if (a.evade > 0.1) react('dodge', { source })
      return false
    }
    if (a.zip) return false
    // The suit cushions the hit, but the transmitted impulse still hurts.
    a.hp = Math.max(0, a.hp - damage)
    a.hit = 0.32
    a.grace = 5
    a.v.addScaledVector(dir, 2 + damage * 0.16)
    fx.burst(a.p, 0xff4830, 27, 9, 0.28)
    sound('hurt')
    react('hurt', { damage, dir })
    return true
  }

  const turned = (e, delta) => {
    const want = Math.atan2(-delta.x, -delta.z)
    return Math.atan2(Math.sin(want - e.obj.rotation.y), Math.cos(want - e.obj.rotation.y))
  }
  // An easy turn for anyone who is not fighting.
  const turnTo = (e, delta, dt) => (e.obj.rotation.y += turned(e, delta) * (1 - Math.exp(-dt * 3.2)))
  const face = (e, delta, dt) => {
    const turn = turned(e, delta)
    // The breacher turns slowly enough to be flanked.
    e.obj.rotation.y += e.type === 'heavy' ? clamp(turn, -1.5 * dt, 1.5 * dt) : turn
  }
  function floorBelow(p) {
    const hit = ray(boxes, p, new V(0, -1, 0), 60)
    return hit ? hit.point.y : 0
  }
  function ragdoll(e, dt) {
    e.down += dt
    if (e.type === 'core') {
      if (e.down > 3.2) retire(e)
      return
    }
    e.v.y -= 24 * dt
    e.point.addScaledVector(e.v, dt)
    const floor = floorBelow(e.point.clone().setY(e.point.y + 0.6))
    const rest = e.type === 'drone' ? 0.2 : 0.42
    if (e.point.y < floor + rest) {
      e.point.y = floor + rest
      if (e.v.y < -6) fx.burst(e.point, 0x9a938c, 10, 3, 0.4)
      e.v.set(e.v.x * 0.55, Math.max(0, -e.v.y * 0.24), e.v.z * 0.55)
      e.spin.multiplyScalar(0.42)
      // Settle flat on the back or chest.
      const flat = Math.round((e.obj.rotation.x - Math.PI / 2) / Math.PI) * Math.PI + Math.PI / 2
      e.obj.rotation.x = T.MathUtils.damp(e.obj.rotation.x, flat, 9, dt)
      e.obj.rotation.z = T.MathUtils.damp(e.obj.rotation.z, 0, 7, dt)
    } else {
      e.obj.rotation.x += e.spin.x * dt
      e.obj.rotation.z += e.spin.z * dt
    }
    e.obj.rotation.y += e.spin.y * dt * 0.4
    const pelvis = e.type === 'drone' ? 0 : 0.95
    e.obj.position.copy(e.point).sub(new V(0, pelvis, 0).applyQuaternion(e.obj.quaternion))
    if (e.obj.j) walk(e.obj, now * 14 + e.i, clamp(e.v.length() * 0.05, 0.02, 0.5))
    if (e.down > 2.1) {
      const k = clamp((e.down - 2.1) / 0.5, 0, 1)
      if (Math.random() < 0.7) fx.burst(e.point, 0xd2503c, 5, 2.2, 0.7)
      e.obj.scale?.setScalar((e.rules.scale ?? 1) * (1 - k * 0.98))
      if (k === 1) retire(e)
    }
  }

  // Head or chest in the open is enough, so a thin rail hides nobody.
  const head = new V(),
    sight = new V()
  function spot(e, a, dist) {
    if (dist >= e.rules.sight) return false
    for (const y of [0, 0.62]) {
      head.copy(a.p).y += y
      const far = sight.copy(head).sub(e.point).length()
      if (!ray(boxes, e.point, sight.divideScalar(far || 1), far - 0.05)) return true
    }
    return false
  }
  function think(e, a, dt, t, threats) {
    const { rules } = e
    const delta = a.p.clone().sub(e.point),
      dist = delta.length()
    e.flash = Math.max(0, e.flash - dt)
    if (rules.fixed) {
      if (e.follow) e.point.copy(e.follow())
      e.obj.position?.copy(e.point)
      e.obj.scale?.setScalar(1 + 0.5 * e.flash + 0.05 * Math.sin(t * 5 + e.i))
      return
    }
    const busy = e.stagger > 0
    e.stagger = Math.max(0, e.stagger - dt)
    e.cool -= dt
    e.look -= dt
    if (e.look <= 0) {
      e.look = glance
      const sees = spot(e, a, dist)
      // A fresh sighting takes longer to act on than one that was just lost.
      if (sees && !e.sees) e.cool = Math.max(e.cool, e.alert ? 0.14 : reaction + 0.07 * (e.i % 4))
      e.sees = sees
    }
    const { sees } = e
    e.alert = sees ? 3 : Math.max(0, e.alert - dt)
    if (sees) e.last.copy(a.p)
    // Past this point a hidden player is only a memory.
    if (!sees) delta.copy(e.last).sub(e.point)
    const known = e.last
    const ready = sees && !busy && a.hp > 0

    if (rules.flying) {
      const orbit = t * 0.5 + e.i * 1.57
      const goal = e.alert
        ? known
            .clone()
            .add(new V(Math.cos(orbit) * 12, 4.5 + Math.sin(t * 1.3 + e.i) * 1.6, Math.sin(orbit) * 12))
        : e.home
            .clone()
            .add(new V(Math.sin(t * 0.5 + e.i) * 4, Math.sin(t + e.i), Math.cos(t * 0.4 + e.i) * 4))
      const wanted = goal.sub(e.point).clampLength(0, rules.pace)
      e.v.lerp(wanted, 1 - Math.exp(-dt * (busy ? 0.6 : 2.4)))
      const step = e.v.length() * dt
      if (step > 1e-4 && ray(boxes, e.point, e.v.clone().normalize(), step + 0.7))
        e.v.multiplyScalar(-0.4).add(new V(0, 2, 0))
      e.point.addScaledVector(e.v, dt)
      e.obj.position.copy(e.point)
      // On patrol a drone looks where it flies.
      if (e.alert) face(e, delta, dt)
      else if (e.v.lengthSq() > 0.2) turnTo(e, e.v, dt)
      e.obj.rotation.x = clamp(-e.v.dot(delta.clone().normalize()) * 0.03, -0.35, 0.35) + e.flash * 1.6
      e.obj.spin?.(dt)
    } else {
      const { area } = e
      const goal = e.home.clone()
      if (e.type === 'lancer' && e.alert && Math.abs(delta.y) < 4) goal.copy(known)
      else if (e.alert && e.type !== 'sniper') {
        goal.lerp(known, 0.77)
        goal.x += Math.sin(t * 1.2 + e.i) * 2 + ((e.i % 4) - 1.5) * 2.1
        goal.z += Math.cos(t + e.i) * 1.2
      } else goal.x += Math.sin(t * 0.86 + e.i) * 1.65
      goal.set(
        clamp(goal.x, area.x - area.half, area.x + area.half),
        e.home.y,
        clamp(goal.z, area.z - area.depth, area.z + area.depth)
      )
      // Squad mates keep an arm's length apart instead of sharing a corner.
      for (const o of foes) {
        if (o === e || o.hp <= 0 || o.rules.flying || o.rules.fixed) continue
        const gap = e.point.clone().sub(o.point).setY(0)
        if (gap.lengthSq() < 2.9)
          goal.addScaledVector(
            gap.lengthSq() < 0.01 ? gap.set(e.i % 2 ? 1 : -1, 0, 0.3) : gap.normalize(),
            2.4
          )
      }
      const move = goal.sub(e.point).setY(0)
      const gap = move.length()
      if (e.type === 'lancer' && dist < 2.1) move.setScalar(0)
      const pace = busy || e.windup > 0 ? 0 : e.alert ? rules.pace : 1.4
      move.clampLength(0, pace * dt)
      // Knockback is real velocity. A hard enough hit clears the roof edge.
      e.v.y -= 24 * dt
      e.point.add(move).addScaledVector(e.v, dt)
      e.v.x *= Math.exp(-dt * 3.4)
      e.v.z *= Math.exp(-dt * 3.4)
      const floor =
        e.v.lengthSq() > 0.6 || e.air ? floorBelow(e.point.clone().setY(e.point.y + 0.3)) : e.home.y - 1
      e.air = e.point.y > floor + 1.02
      if (!e.air) {
        e.point.y = floor + 1
        e.v.y = Math.max(0, e.v.y)
      }
      if (e.point.y < e.home.y - 9) {
        react('ringout', { e })
        hit(e, 99, e.v.clone(), 'fall')
        return
      }
      e.obj.position.copy(e.point)
      e.obj.position.y -= 1
      if (!busy) {
        if (e.alert) face(e, delta, dt)
        else {
          // A guard who has seen nothing scans the roof instead of staring at the suit.
          if (move.lengthSq() > 1e-7) e.heading = Math.atan2(-move.x, -move.z)
          const scan = e.heading + Math.sin(t * 0.55 + e.i * 1.7) * 0.8
          turnTo(e, sight.set(-Math.sin(scan), 0, -Math.cos(scan)), dt)
        }
      }
      e.obj.rotation.x = T.MathUtils.damp(e.obj.rotation.x, busy ? 0.42 : e.flash * 1.8, 14, dt)
      walk(
        e.obj,
        t * (e.type === 'lancer' ? 13 : 9) + e.i,
        Math.min(e.type === 'lancer' ? 0.95 : 0.6, (move.length() / (dt || 1)) * 0.32)
      )
      // Rifles hang low until there is something to aim at, then come up.
      if (e.obj.j?.aim)
        e.obj.j.aim.rotation.x = e.alert
          ? clamp(Math.atan2(delta.y - 0.42, Math.hypot(delta.x, delta.z)), -0.58, 0.64)
          : T.MathUtils.damp(e.obj.j.aim.rotation.x, -0.42, 5, dt)
      if (gap > 0.1) e.gap = gap
    }

    const muzzle = () =>
      e.obj.j?.muzzle?.getWorldPosition(new V()) ??
      e.point.clone().add(new V(0, rules.flying ? -0.3 : 0.35, 0))
    const lead = (speed, spread) => {
      const p = a.p.clone().addScaledVector(a.v, Math.min(0.42, dist / speed) * 0.8)
      p.x += Math.sin(3 * t + e.i) * spread
      p.y += Math.cos(1.5 * t + e.i) * spread
      return p
    }
    const shoot = (aim, opts) => {
      const start = muzzle()
      tracer(start, aim, { enemy: true, owner: e, damage: rules.damage, ...opts })
      fx.burst(start, 0xffbe23, 9, 4, 0.22)
      fx.impact?.flash(start, e.type === 'sniper' ? 1.5 : 0.75, rules.flying ? 0x9fe8ff : 0xffc46a)
      sound('shot', e.point)
    }
    if (e.windup > 0) {
      e.windup -= dt
      const k = clamp(1 - e.windup / rules.tell, 0, 1)
      threats.push({ point: e.point, urgency: clamp(0.25 + 0.75 * k, 0, 1) })
      // The glint sits on the weapon itself, so the warning and its source are one.
      if (e.type !== 'lancer') fx.impact?.warn(muzzle(), k, e.type === 'heavy' ? 0.75 : 0.5)
      else fx.impact?.warn(muzzle(), k, 0.6)
      if (!ready && e.type !== 'sniper') e.windup = 0
      if (e.type === 'sniper') {
        if (e.windup > 0.28 && sees) e.aim.lerp(lead(150, 0), 1 - Math.exp(-dt * 7))
        lock.visible = true
        const start = muzzle()
        const path = e.aim.clone().sub(start),
          stop = ray(boxes, start, path.clone().normalize(), 130)
        stretch(
          lock,
          start,
          start.clone().addScaledVector(path.normalize(), stop?.dist ?? 130),
          e.windup > 0.28 ? 0.012 : 0.035
        )
      }
      if (e.windup <= 0) {
        if (e.type === 'lancer' && dist < 3.5) hurt(a, rules.damage, delta.clone().normalize(), e)
        if (e.type === 'lancer')
          fx.burst(e.point.clone().addScaledVector(delta.normalize(), 1.2), 0x7fdcff, 24, 7, 0.25)
        if (e.type === 'heavy') e.burst = 16
        if (e.type === 'rifle') e.burst = 3
        if (e.type === 'drone') shoot(lead(26, 0.3), { speed: 26, size: 1.8 })
        if (e.type === 'sniper') {
          shoot(e.aim.clone(), { speed: 150, size: 1.7 })
          sound('crack', e.point)
        }
        e.cool = rules.rest + 0.13 * (e.i % 4)
      }
    } else if (e.burst > 0) {
      e.tick = (e.tick ?? 0) - dt
      if (e.tick <= 0) {
        e.burst--
        e.tick = e.type === 'heavy' ? 0.085 : 0.12
        if (ready)
          shoot(lead(e.type === 'heavy' ? 46 : 40, e.type === 'heavy' ? 0.9 : 0.45), {
            speed: e.type === 'heavy' ? 46 : 40,
            damage: e.type === 'heavy' ? 4 : 5,
          })
        if (!e.burst) e.cool = rules.rest + 0.13 * (e.i % 4)
      }
    } else if (ready && e.cool <= 0 && (e.type !== 'lancer' || dist < 3)) {
      e.windup = rules.tell
      if (e.type === 'sniper') e.aim.copy(a.p)
      // Close and heavy attacks whine. A rifle or drone only clicks as it locks on.
      else sound(e.type === 'lancer' || e.type === 'heavy' ? 'charge' : 'aim', e.point)
    }
  }

  // The edge comes round to the front. Everything within its sweep is hit at once.
  function land(a) {
    const { combo, prey, yaw } = cut,
      f = forward(yaw),
      reach = prey ? 5.2 : 3.95
    cut = null
    if (a.zip) return
    let struck = 0
    for (const e of [...foes]) {
      if (e.hp <= 0) continue
      const v = e.point.clone().sub(a.p),
        d = v.length()
      if (
        d >= (e === prey ? Math.max(reach, 8) : reach) ||
        v.normalize().dot(f) <= -0.28 ||
        ray(boxes, a.p, v, d - 0.4)
      )
        continue
      const last = combo === 2
      if (e.guard && last) unshield(e)
      hit(
        e,
        last ? 6 : 3,
        v
          .setY(0)
          .normalize()
          .multiplyScalar(last ? 11 : 3.4)
          .setY(last ? 7.5 : a.ground ? 1.6 : 4.2),
        last ? 'finisher' : 'blade'
      )
      struck++
    }
    if (struck) react('cut', { combo, struck })
  }

  function update(a, k, hero, camera, dt, t) {
    now = t
    const dir = camera.getWorldDirection(new V())
    const eye = camera.position
    const threats = []
    from = a.p
    let error = 0.078
    target = null
    lock.visible = false
    for (const e of [...foes]) {
      if (e.down) {
        ragdoll(e, dt)
        continue
      }
      think(e, a, dt, t, threats)
      if (e.hp <= 0) continue
      const s = e.point.clone().sub(eye)
      const range = s.length(),
        along = s.dot(dir)
      const aimError = (s.addScaledVector(dir, -along).length() - 0.61) / Math.max(1, range)
      if (
        along > 0 &&
        range < 120 &&
        aimError < error &&
        !ray(boxes, eye, e.point.clone().sub(eye).normalize(), range - (e.rules.fixed ? 1.4 : 0.05))
      ) {
        target = e
        error = aimError
      }
    }

    // The edge arrives a moment after the swing starts, so that is when it lands.
    if (cut && a.blade <= cut.lock - CONTACT) land(a)
    if (k.blade && !a.blade && !a.zip) {
      // The right arm is needed for the sword. Release a right-hand grip first.
      if (a.rope && a.hand === 1) {
        a.rope = null
        a.delay = 0.38
      }
      combo = t - lastSwing < 0.85 ? (combo + 1) % 3 : 0
      lastSwing = t
      a.swing = combo
      a.blade = cuts[combo].lock
      a.fire = 0
      sound('blade')
      const f = forward(k.yaw)
      // Step into the nearest opponent ahead, so each cut starts in reach.
      let prey = null,
        best = 8
      for (const e of foes) {
        if (e.hp <= 0) continue
        const v = e.point.clone().sub(a.p),
          d = v.length()
        const score = d - v.normalize().dot(f) * 3
        if (d < 8 && v.dot(f) > 0.1 && score < best && !ray(boxes, a.p, v, d - 0.4)) {
          best = score
          prey = e
        }
      }
      if (prey) {
        const v = prey.point.clone().sub(a.p),
          d = v.length()
        if (d > 2.3) a.v.copy(v.normalize().multiplyScalar(Math.min(36, (d - 1.5) / 0.15)))
        else a.v.multiplyScalar(0.25)
        if (!a.ground) a.v.y = Math.max(a.v.y, 2.4)
        a.chase = 0.15
      }
      cut = { combo, prey, lock: a.blade, yaw: k.yaw }
    }
    if (a.blade > 0) {
      const tip = hero.j.sword.localToWorld(new V(0, 0, -1.15))
      if (hero.j.sword.userData.edge !== false) fx.burst(tip, 0xff3855, 5, 2, 0.15)
      // Rounds that touch the moving blade are caught and sent back.
      if (a.blade > 0.12)
        for (const shot of tracers) {
          if (shot.life <= 0 || !shot.enemy || shot.p.distanceTo(a.p) > 2.9) continue
          shot.life = 0
          const back = shot.owner?.hp > 0 ? shot.owner.point : shot.p.clone().addScaledVector(shot.dir, -40)
          tracer(shot.p, back, { speed: 90, damage: 3, returned: true, owner: shot.owner })
          fx.burst(shot.p, 0x8ff2ff, 14, 6, 0.24)
          sound('parry')
          react('parry', {})
        }
    }

    if (k.fire && !a.blade && !a.fire && !a.zip) {
      a.fire = 0.126
      a.arm = a.rope ? -a.hand : -(a.arm || -1)
      const dest = target
        ? target.point
        : ray(boxes, eye, dir, 124)?.point || eye.clone().addScaledVector(dir, 124)
      a.aim = dest.clone()
      const start = muzzle(hero, a.arm, dest) ?? wrist(hero, a.arm)
      const off = dest.clone().sub(start),
        distance = off.length()
      const obstruction = ray(boxes, start, off.normalize(), distance - (target?.rules.fixed ? 1.4 : 0.04))
      const end = obstruction?.point || dest
      tracer(start, end)
      sound('fire')
      fx.burst(start, 0xff375d, 6, 4, 0.14)
      if (target && !obstruction) hit(target, 1, off.clone().multiplyScalar(2), 'dust')
      else fx.burst(end, 0xffaf64, 9, 5, 0.4)
    }

    for (const shot of tracers) {
      if (shot.life <= 0) {
        shot.mesh.visible = false
        continue
      }
      shot.life -= dt
      if (shot.enemy || shot.returned) {
        const length = shot.speed * dt
        const block = ray(boxes, shot.p, shot.dir, length)
        if (shot.enemy) {
          const rel = a.p.clone().sub(shot.p)
          const ahead = rel.dot(shot.dir)
          const miss = rel.clone().addScaledVector(shot.dir, -ahead).length()
          if (ahead > 0 && miss < 1.6)
            threats.push({ point: shot.p, urgency: clamp(1 - ahead / shot.speed / 0.6, 0, 1), shot: true })
          const travel = clamp(ahead, 0, length)
          rel.addScaledVector(shot.dir, -travel)
          const near = rel.length()
          if (near < 0.84 && (!block || block.dist > travel)) {
            shot.life = 0
            hurt(a, shot.damage, shot.dir, shot.owner)
          } else if (near < 1.9 && ahead > 0 && ahead < length && !shot.passed) {
            shot.passed = true
            sound('whiz')
          }
        } else {
          for (const e of foes) {
            if (e.hp <= 0) continue
            const rel = e.point.clone().sub(shot.p)
            rel.addScaledVector(shot.dir, -clamp(rel.dot(shot.dir), 0, length))
            if (rel.length() < 1.2) {
              shot.life = 0
              hit(e, shot.damage, shot.dir.clone().multiplyScalar(5), 'parry')
              break
            }
          }
        }
        if (block) shot.life = 0
        shot.p.addScaledVector(shot.dir, length)
        stretch(
          shot.mesh,
          shot.p,
          shot.p.clone().addScaledVector(shot.dir, -1.12 * shot.size),
          0.068 * shot.size
        )
      }
      if (shot.life <= 0) shot.mesh.visible = false
    }
    return { foes, target, teams, finished, sites, threats, combo: t - lastSwing < 0.85 ? combo + 1 : 0 }
  }
  return {
    reset,
    update,
    spawn,
    clear,
    shock,
    strike,
    hit,
    tracer,
    hurt,
    foes,
    get target() {
      return target
    },
  }
}
