import * as T from 'three'
import { around, ray, clamp, forward, press } from './motion.js'
import { warp } from './plan.js'
import { walk, wrist } from './actors.js'
import { bladeTrace, stretch } from './effects.js'
import { CONTACT, cuts, muzzle } from './limbs.js'
import { absorb, brace, covers } from './shield.js'
import { bear, coats, collapse, equip, jolt, jointed, perish, revive } from './troops.js'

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
  // White sword, no gun. Turns aside some of the dust that comes at him from the front.
  duelist: { hp: 9, pace: 7.4, sight: 50, damage: 13, rest: 1.15, tell: 0.62, points: 240 },
  drone: { hp: 3, pace: 11, sight: 70, damage: 6, rest: 1.65, tell: 0.45, points: 90, flying: true },
  // Floats, and needs no line of sight: its lightning goes through buildings. It has
  // to hang still while it charges, and `lock` is when it stops following the suit.
  eye: {
    hp: 12,
    pace: 8,
    sight: 78,
    damage: 20,
    rest: 3.1,
    tell: 1.35,
    lock: 0.42,
    points: 350,
    flying: true,
    tall: 1.5,
    girth: 1.25,
  },
  core: { hp: 12, pace: 0, sight: 0, damage: 0, rest: 9, points: 400, fixed: true },
  // Fired by SOLDIER. One good hit sets it off early.
  missile: { hp: 2, pace: 0, sight: 0, damage: 0, rest: 9, points: 40, fixed: true },
}
// Someone who has just noticed the suit needs a moment before shooting at it.
const reaction = 0.34,
  // Sight is checked about 15 times a second, a few people per frame.
  glance = 0.066
// A duelist who is ready catches most rounds, but needs a moment to bring the sword
// back. Against steady fire that comes to a little under half of them.
const PARRY = 0.74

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

  // White arcs behind the duelists' swords. Three at once is as many as ever swing.
  const arcs = Array.from({ length: 3 }, () =>
    bladeTrace(scene, [
      [0.62, 0.78, 1.05],
      [0.5, 0.5, 0.5],
      [0.14, 0.6],
    ])
  )
  const sheathed = { visible: false }
  function body(type) {
    const stack = (spare[type] ??= [])
    if (stack.length) return stack.pop()
    let obj
    if (type === 'drone' && models.drone) obj = models.drone()
    else if (type === 'eye' && models.gear?.Eye) {
      obj = models.gear.Eye()
      obj.iris = obj.getObjectByName?.('EyeIris')
    } else if (roster[type].fixed) obj = models.core?.() ?? new T.Group()
    else {
      obj = models.actor('merc', coats[type] ?? coats.rifle)
      equip(obj, type, models.gear)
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
    // Somebody else the enemy may be after, and who stray rounds can hit.
    wards = [],
    now = 0,
    gaze = 0,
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
  function spawn(
    type,
    x,
    y,
    z,
    { team = 3, i = foes.length, area, hidden = false, hp, follow, quarry, hold } = {}
  ) {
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
      // Hunts this one first, unless the suit gets in the way. `hold` keeps him on a street.
      quarry,
      hold,
      anger: 0,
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
    revive(obj)
    obj.position.copy(e.point)
    if (!rules.flying && !rules.fixed) obj.position.y--
    foes.push(e)
    return e
  }
  function retire(e) {
    e.obj.visible = false
    const at = foes.indexOf(e)
    if (at >= 0) foes.splice(at, 1)
    if (!e.rules.fixed || !e.follow) (spare[e.type] ??= []).push(e.obj)
    else scene.remove(e.obj)
  }
  function clear() {
    for (const e of [...foes]) retire(e)
    for (const t of tracers) {
      t.life = 0
      t.mesh.visible = false
    }
    lock.visible = false
    fx.bolts?.clear()
    wards = []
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
      ['rifle', 'duelist', 'rifle', 'drone'],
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

  function fall(e, push, how, spin = 1) {
    e.down = 0.001
    e.v.copy(push)
    if (jointed(e.obj)) return perish(e, push, how)
    e.spin.set((Math.random() - 0.4) * 9 * spin, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 6 * spin)
  }
  // A white edge turns a round aside if he sees it coming, his sword is free and the
  // last one is not still ringing in his hands.
  function deflects(e, push) {
    if (e.alert <= 0 || e.stagger > 0 || e.windup > 0 || e.after > 0 || e.recover > 0) return false
    const ahead = new V(-Math.sin(e.obj.rotation.y), 0, -Math.cos(e.obj.rotation.y))
    if (ahead.dot(head.copy(push).normalize()) > -0.45 || Math.random() > PARRY) return false
    e.block = 0.17
    e.recover = 0.15 + Math.random() * 0.15
    e.parried = ((e.parried ?? 0) + 1 + Math.floor(Math.random() * 3)) % 4
    const at = e.point.clone().addScaledVector(ahead, 0.62)
    at.y += 0.18 + Math.random() * 0.34
    const away = new V().randomDirection().addScaledVector(ahead, 0.9)
    away.y = Math.abs(away.y) * 0.8
    tracer(at, at.clone().addScaledVector(away.normalize(), 5 + Math.random() * 6))
    fx.burst(at, 0xf2f6ff, 9, 7, 0.2)
    fx.impact?.spark?.(at, 12, 15, 0.26, 0xf4f8ff, { dir: away, aim: 0.55, girth: 0.02 })
    fx.impact?.flash(at, 0.55, 0xeaf2ff)
    sound('glance', e.point)
    react('deflect', { e })
    return true
  }
  // Blade on blade. His sword is thrown wide and leaves him open.
  function clash(a, e) {
    const at = e.point.clone().lerp(a.p, 0.45)
    at.y += 0.35
    const back = e.point.clone().sub(a.p).setY(0).normalize()
    e.windup = e.after = 0
    e.again = false
    e.stagger = 1.05
    e.cool = 1.5
    e.v.addScaledVector(back, 5)
    jolt(e, back, 1.1)
    fx.burst(at, 0xffffff, 22, 9, 0.25)
    fx.impact?.strike(at, back.clone().multiplyScalar(6).setY(3), 0.9)
    fx.impact?.flash(at, 1.3, 0xeaf4ff)
    sound('parry')
    react('parry', { e })
  }
  function hit(e, n, push = new V(), how = 'dust') {
    if (e.hp <= 0) return false
    if (e.type === 'duelist' && how === 'dust' && deflects(e, push)) return false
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
    if (!e.rules.fixed && !e.rules.flying) jolt(e, push, { dust: 0.34, blade: 0.85, parry: 0.9 }[how] ?? 1.3)
    // Being hit gives the attacker away, seen or not.
    e.alert = 4
    e.anger = 5
    if (from) e.last.copy(from)
    if (how !== 'dust' && !e.rules.fixed) {
      e.stagger = Math.max(e.stagger, e.type === 'heavy' ? 0.35 : 0.7)
      e.windup = e.burst = 0
      e.after = 0
      e.again = false
      e.v.add(push)
    }
    fx.burst(e.point, 0xff8438, how === 'dust' ? 12 : 26, 7, 0.28)
    if (how !== 'dust' && how !== 'fall')
      fx.impact?.strike(e.point, push, how === 'blade' ? 0.35 : how === 'parry' ? 0.5 : 1)
    react('hit', { e, n, how })
    if (e.hp > 0) return false
    e.hp = 0
    if (e.type === 'missile') e.down = 3
    else if (e.type === 'core') {
      fx.burst(e.point, 0xff5a4a, 90, 16, 0.8)
      e.obj.visible = false
      e.down = 3
    } else if (e.rules.flying) {
      // Batteries and rotors go up together. Nothing is left to fall.
      e.obj.visible = false
      e.down = 3
      fx.burst(e.point, e.type === 'eye' ? 0x9fb0ff : 0x7fe0ff, 50, 12, 0.5)
      if (fx.impact?.explode) fx.impact.explode(e.point, e.type === 'eye' ? 2.1 : 1.35, floorBelow(e.point))
      else fx.impact?.blast(e.point, 0.7)
      sound('burst', e.point)
    } else fall(e, push.lengthSq() > 4 ? push.clone().setY(Math.max(3.5, push.y)) : new V(0, 4, 0), how)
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
    hit(e, e.rules.fixed ? 6 : 5, away.multiplyScalar(9).setY(8.5), 'strike')
  }

  // `pierce` is for blasts that no shield keeps out.
  function hurt(a, damage, dir, source, pierce = false) {
    if (a.ward) return a.hurt(damage, dir)
    if (a.evade > 0) {
      if (a.evade > 0.1) react('dodge', { source })
      return false
    }
    if (a.zip) return false
    if (a.guard && !pierce && covers(gaze, dir)) {
      const broken = absorb(a, damage)
      a.v.addScaledVector(dir, 1 + damage * 0.05)
      sound(broken ? 'shatter' : 'block')
      react(broken ? 'shatter' : 'block', { damage, dir })
      return false
    }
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
  // What a body does to the world around it while it goes down.
  const rubble = {
    floor: (p) => floorBelow(head.copy(p).setY(p.y + 0.6)),
    burst: (p, n) => fx.burst(p, 0xd2503c, n, 2.2, 0.7),
    thud(p, weight) {
      const at = p.clone().setY(p.y - 0.15)
      fx.impact?.puff?.(at, 4 + Math.round(weight * 5), {
        size: 0.5 + weight * 0.5,
        speed: 1.8 + weight * 2.6,
        life: 0.75,
        tone: 0xd8ccc6,
        alpha: 0.3,
      })
      sound('thud', p)
    },
    clatter: (p) => sound('clatter', p),
  }
  function ragdoll(e, dt) {
    if (e.rules.fixed || e.rules.flying) {
      e.down += dt
      if (e.down > 3.2) retire(e)
      return
    }
    if (jointed(e.obj)) {
      if (collapse(e, dt, now, boxes, rubble)) retire(e)
      return
    }
    e.down += dt
    e.v.y -= 24 * dt
    e.point.addScaledVector(e.v, dt)
    const floor = floorBelow(e.point.clone().setY(e.point.y + 0.6))
    const rest = 0.42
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
    e.obj.position.copy(e.point).sub(new V(0, 0.95, 0).applyQuaternion(e.obj.quaternion))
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
    // Walls mean nothing to the eye.
    if (e.type === 'eye') return true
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
    for (const k of ['block', 'recover', 'after']) e[k] = Math.max(0, (e[k] ?? 0) - dt)
    e.cool -= dt
    e.anger = Math.max(0, e.anger - dt)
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
      const watcher = e.type === 'eye',
        ring = watcher ? 23 : 12
      const orbit = t * (watcher ? 0.16 : 0.5) + e.i * (watcher ? 2.6 : 1.57)
      const goal = e.alert
        ? known
            .clone()
            .add(
              new V(
                Math.cos(orbit) * ring,
                (watcher ? 7 : 4.5) + Math.sin(t * 1.3 + e.i) * 1.6,
                Math.sin(orbit) * ring
              )
            )
        : e.home
            .clone()
            .add(new V(Math.sin(t * 0.5 + e.i) * 4, Math.sin(t + e.i), Math.cos(t * 0.4 + e.i) * 4))
      const wanted = goal.sub(e.point).clampLength(0, rules.pace)
      // An eye about to strike hangs dead still. That is the moment to move.
      const still = watcher && (e.windup > 0 || e.after > 0)
      if (still) e.v.multiplyScalar(Math.exp(-dt * 14))
      else e.v.lerp(wanted, 1 - Math.exp(-dt * (busy ? 0.6 : watcher ? 1.5 : 2.4)))
      const step = e.v.length() * dt
      if (step > 1e-4 && ray(boxes, e.point, e.v.clone().normalize(), step + (watcher ? 1.9 : 0.7)))
        e.v.multiplyScalar(-0.4).add(new V(0, 2, 0))
      e.point.addScaledVector(e.v, dt)
      e.obj.position.copy(e.point)
      // On patrol a drone looks where it flies.
      if (e.alert) face(e, delta, dt)
      else if (e.v.lengthSq() > 0.2) turnTo(e, e.v, dt)
      if (watcher) {
        // It looks straight at him, and the iris spins up and opens with the charge.
        const up = e.alert ? Math.atan2(delta.y, Math.hypot(delta.x, delta.z)) : 0
        e.obj.rotation.x = T.MathUtils.damp(e.obj.rotation.x, clamp(up, -1.2, 1.2), 6, dt) + e.flash * 0.25
        const k = e.windup > 0 ? 1 - e.windup / rules.tell : 0
        if (e.obj.iris) {
          e.obj.iris.rotation.z += dt * (0.5 + 16 * k)
          e.obj.iris.scale.setScalar(1 - 0.16 * Math.sin(t * 0.9 + e.i) ** 8 + 0.24 * k)
        }
      } else e.obj.rotation.x = clamp(-e.v.dot(delta.clone().normalize()) * 0.03, -0.35, 0.35) + e.flash * 1.6
      e.obj.spin?.(dt)
    } else {
      const { area } = e
      const goal = e.home.clone()
      const fencer = e.type === 'duelist'
      // How far off he likes to stand: out of reach, until he comes in to cut.
      const level = e.alert && Math.abs(delta.y) < 4
      const lunging = fencer && e.windup > 0 && e.windup < 0.2
      if (e.type === 'lancer' && level) goal.copy(known)
      else if (fencer && level) {
        const bearing = Math.atan2(e.point.x - known.x, e.point.z - known.z)
        const ring = lunging ? 1.5 : e.cool > 0.3 ? 4.7 : 3.3
        const angle = bearing + (lunging || e.windup > 0 ? 0 : e.i % 2 ? 0.5 : -0.5)
        goal.set(known.x + Math.sin(angle) * ring, 0, known.z + Math.cos(angle) * ring)
      } else if (e.alert && e.type !== 'sniper') {
        goal.lerp(known, 0.77)
        goal.x += Math.sin(t * 1.2 + e.i) * 2 + ((e.i % 4) - 1.5) * 2.1
        goal.z += Math.cos(t + e.i) * 1.2
      } else goal.x += Math.sin(t * 0.86 + e.i) * 1.65
      if (e.hold) {
        // On a street he keeps up with whoever he is after, at his own distance.
        if (e.alert && !/lancer|duelist/.test(e.type)) {
          const angle = e.i * 2.4 + t * 0.1,
            away = e.type === 'sniper' ? 24 : 11 + (e.i % 3) * 2.5
          goal.set(known.x + Math.sin(angle) * away, 0, known.z + Math.cos(angle) * away)
        }
        e.hold(goal).y = e.home.y
      } else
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
      let pace = busy || e.windup > 0 ? 0 : e.alert ? rules.pace : 1.4
      if (fencer && !busy) {
        // Measured steps at close quarters, then one long one with the cut.
        if (lunging) pace = dist > 1.7 ? 15 : 0
        else if (e.windup > 0) pace = 1.2
        else if (e.after > 0) pace = 0
        else if (e.alert && dist < 6.5) pace = 2.9
      }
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
        // Once the cut is on its way he cannot follow somebody who steps aside.
        if (fencer && (lunging || e.after > 0)) turnTo(e, delta, dt)
        else if (e.alert) face(e, delta, dt)
        else {
          // A guard who has seen nothing scans the roof instead of staring at the suit.
          if (move.lengthSq() > 1e-7) e.heading = Math.atan2(-move.x, -move.z)
          const scan = e.heading + Math.sin(t * 0.55 + e.i * 1.7) * 0.8
          turnTo(e, sight.set(-Math.sin(scan), 0, -Math.cos(scan)), dt)
        }
      }
      const boned = jointed(e.obj)
      if (!boned) e.obj.rotation.x = T.MathUtils.damp(e.obj.rotation.x, busy ? 0.42 : e.flash * 1.8, 14, dt)
      walk(
        e.obj,
        t * (e.type === 'lancer' ? 13 : fencer ? 10 : 9) + e.i,
        Math.min(e.type === 'lancer' ? 0.95 : 0.6, (move.length() / (dt || 1)) * 0.32)
      )
      // Rifles hang low until there is something to aim at, then come up.
      if (e.obj.j?.aim) {
        const rise = clamp(Math.atan2(delta.y - 0.42, Math.hypot(delta.x, delta.z)), -0.58, 0.64)
        e.level = e.alert
          ? rise * (fencer ? 0.35 : 1)
          : T.MathUtils.damp(e.level ?? 0, fencer ? 0 : -0.42, 5, dt)
        e.obj.j.aim.rotation.x = e.level
      }
      if (boned) {
        bear(e, dt, t)
        // Armour that has taken this much throws sparks of its own.
        if (e.hp < e.max * 0.45 && Math.random() < dt * 5)
          fx.burst(e.point.clone().add(new V(0, 0.3, 0)), 0xffb060, 5, 3, 0.3)
      }
      if (gap > 0.1) e.gap = gap
    }

    const muzzle = () =>
      (e.type === 'eye' ? e.obj.localToWorld?.(new V(0, 0, -1.72)) : null) ??
      e.obj.saber?.localToWorld(new V(0, 0.05, -0.9)) ??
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
      const k = clamp(1 - e.windup / (e.tell ?? rules.tell), 0, 1)
      if (!a.ward) threats.push({ point: e.point, urgency: clamp(0.25 + 0.75 * k, 0, 1) })
      // The glint sits on the weapon itself, so the warning and its source are one.
      if (e.type !== 'lancer') fx.impact?.warn(muzzle(), k, { heavy: 0.75, eye: 1.5 }[e.type] ?? 0.5)
      else fx.impact?.warn(muzzle(), k, 0.6)
      if (!ready && e.type !== 'sniper') e.windup = 0
      if (e.type === 'eye') gather(e, a, muzzle(), k, dt)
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
        if (e.type === 'duelist') cleave(e, a, delta, dist)
        if (e.type === 'eye' && ready) discharge(e, a, muzzle())
      }
    } else if (e.again && e.after <= 0.1 && ready) {
      // The second cut comes back along the first, with less warning.
      e.again = false
      e.stroke = 1
      e.windup = e.tell = 0.44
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
    } else if (ready && e.cool <= 0 && dist < ({ lancer: 3, duelist: 5.2 }[e.type] ?? Infinity)) {
      e.windup = e.tell = rules.tell
      if (e.type === 'duelist') {
        e.stroke = 0
        e.again = Math.random() < 0.5
      }
      if (e.type === 'eye') {
        e.aim.copy(a.p)
        sound('volt', e.point)
      } else if (e.type === 'sniper') e.aim.copy(a.p)
      // Close and heavy attacks whine. A rifle or drone only clicks as it locks on.
      else sound(/lancer|heavy|duelist/.test(e.type) ? 'charge' : 'aim', e.point)
    }
  }

  // Lightning on its way: arcs between the emitters, and a thread to where it will
  // strike. The thread follows him at first and then stays where it is.
  function gather(e, a, tip, k, dt) {
    if (e.windup > e.rules.lock) e.aim.lerp(a.p, 1 - Math.exp(-dt * 12))
    if (!fx.bolts) return
    const spoke = e.i + k * 5
    for (let i = 0; i < 2; i++) {
      const angle = spoke + i * 2.1 + Math.random() * 2
      const prong = e.obj.localToWorld(new V(Math.cos(angle) * 0.72, Math.sin(angle) * 0.72, -1.6))
      fx.bolts.bolt(prong, tip, { girth: 0.012 + 0.022 * k, swing: 0.3 })
    }
    const late = e.windup <= e.rules.lock
    fx.bolts.bolt(tip, e.aim, { girth: late ? 0.011 : 0.004, swing: late ? 0.012 : 0.003, ghost: 1.3 })
    fx.burst(e.aim, 0xa9b8ff, late ? 4 : 1, late ? 3 : 1.4, 0.2)
  }
  // It goes through everything up to the point it was aimed at, and a little past it.
  function discharge(e, a, tip) {
    e.after = 0.3
    const dir = e.aim.clone().sub(tip),
      reach = dir.length() + 1
    dir.normalize()
    const end = tip.clone().addScaledVector(dir, reach)
    const rel = a.p.clone().sub(tip)
    const miss = rel.addScaledVector(dir, -clamp(rel.dot(dir), 0, reach)).length()
    fx.bolts?.bolt(tip, end, { life: 0.3, girth: 0.085, swing: 0.055, forks: 6, ghost: 1.3 })
    fx.bolts?.bolt(tip, e.aim, { life: 0.2, girth: 0.05, swing: 0.1, forks: 3, ghost: 1 })
    fx.impact?.flash(tip, 3.4, 0xb4c2ff)
    fx.impact?.flash(e.aim, 2.6, 0xb4c2ff)
    fx.impact?.spark?.(e.aim, 30, 15, 0.4, 0xbcc8ff, { girth: 0.022 })
    // Where it leaves the wall on his side, the facade spits sparks.
    const wall = ray(boxes, e.aim, dir.clone().negate(), reach)
    if (wall) fx.impact?.spark?.(wall.point, 22, 12, 0.4, 0xbcc8ff, { dir, aim: 0.5, girth: 0.02 })
    sound('arc', e.point)
    sound('arc', e.aim)
    react('lightning', { at: e.aim })
    if (miss < 1.5) hurt(a, e.rules.damage, dir, e)
  }

  // The white sword arrives. Iron in its way stops it, distance or a dash avoids it.
  function cleave(e, a, delta, dist) {
    e.after = 0.34
    sound('blade', e.point)
    if (dist > 3.1 || Math.abs(turned(e, delta)) > 0.95) return
    const toward = delta.clone().setY(0).normalize()
    // Only a blade that is out in front can meet another one.
    if (a.blade > 0 && !a.zip && forward(gaze).dot(toward) < -0.1) return clash(a, e)
    if (hurt(a, e.rules.damage, toward, e)) {
      fx.burst(a.p, 0xf4f8ff, 24, 8, 0.25)
      fx.impact?.strike(a.p, toward.multiplyScalar(5), 0.5)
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
      // Cutting into his attack turns it aside as well.
      if (e.type === 'duelist' && e.windup > 0 && e.windup < 0.36) clash(a, e)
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
    gaze = k.yaw ?? 0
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
      think(e, e.quarry?.hp > 0 && !e.anger ? e.quarry : a, dt, t, threats)
      if (e.hp <= 0) continue
      const s = e.point.clone().sub(eye)
      const range = s.length(),
        along = s.dot(dir)
      const aimError =
        (s.addScaledVector(dir, -along).length() - (e.rules.girth ?? 0.61)) / Math.max(1, range)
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

    // An arc belongs to one sword for as long as the cut lasts.
    const cutting = (e) => !e.down && (e.after > 0.06 || (e.windup > 0 && e.windup < 0.1))
    for (const arc of arcs) {
      if (arc.owner && !cutting(arc.owner)) arc.owner = null
      arc.owner ??= foes.find((e) => e.obj.saber && cutting(e) && !arcs.some((o) => o.owner === e)) ?? null
      arc(arc.owner?.obj.saber ?? sheathed, t)
    }

    // The edge arrives a moment after the swing starts, so that is when it lands.
    if (cut && a.blade <= cut.lock - CONTACT) land(a)
    if (brace(a, k.shield, dt)) sound('raise')
    if (k.blade && !a.blade && !a.zip && !a.guard) {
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

    if (k.fire && !a.blade && !a.fire && !a.zip && !a.guard) {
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
          if (near < (a.guard ? 1.15 : 0.84) && (!block || block.dist > travel)) {
            shot.life = 0
            hurt(a, shot.damage, shot.dir, shot.owner)
          } else if (near < 1.9 && ahead > 0 && ahead < length && !shot.passed) {
            shot.passed = true
            sound('whiz')
          }
          for (const w of wards) {
            if (w.hp <= 0 || shot.life <= 0) continue
            const to = w.p.clone().sub(shot.p),
              way = clamp(to.dot(shot.dir), 0, length)
            if (to.addScaledVector(shot.dir, -way).length() > 0.7 || (block && block.dist < way)) continue
            shot.life = 0
            w.hurt(shot.damage, shot.dir)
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
    retire,
    protect: (...list) => (wards = list),
    foes,
    get target() {
      return target
    },
  }
}
