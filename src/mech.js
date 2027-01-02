import * as T from 'three'
import { around, clamp, press, ray, turned } from './motion.js'
import { movers } from './movers.js'
import { centre, lane, street } from './plan.js'
import { reach } from './limbs.js'

// SOLDIER: a walking gun platform that hunts Magna-Man through the streets. It
// steps on low cars, jumps over vans and trucks, and wears its core on its chest.
const V = T.Vector3
export const HP = 140
const PITCH = 52,
  EDGE = 260,
  // What it needs to get through: metres to each side, and above the road.
  WIDE = 2.3,
  TALL = 11,
  // A roof lower than this is a step. Anything taller has to be jumped.
  STEP = 1.9,
  ANKLE = 0.38,
  WALK = 6,
  RUN = 11.5,
  GRAVITY = 30
const BLAST = 6.5,
  NEAR = 3,
  FLIGHT = 15
const DOWN = new V(0, -1, 0)
const turnBy = (from, to) => Math.atan2(Math.sin(to - from), Math.cos(to - from))

// Every stretch of street it fits through, as a graph. Places lie at the junctions
// and halfway between them. Only the largest connected part counts.
export function patrol(boxes) {
  const places = [],
    at = new Map()
  const place = (u, v, x, z) => {
    const key = u + ',' + v
    if (!at.has(key)) {
      at.set(key, places.length)
      places.push({ x, z, ways: [] })
    }
    return at.get(key)
  }
  const spot = { x: 0, y: 0, z: 0 },
    p = {}
  const open = (x, z) => {
    spot.x = x
    spot.z = z
    for (const b of around(boxes, x, z, WIDE)) {
      if (b.velocity || b.hi[1] < 0.6 || b.lo[1] > TALL) continue
      spot.y = clamp(b.y, b.lo[1] + 0.05, Math.min(b.hi[1], TALL) - 0.05)
      if (press(b, spot, WIDE).depth > 0) return false
    }
    return true
  }
  for (const across of [true, false])
    for (let line = -EDGE; line <= EDGE; line += PITCH) {
      if (street(across, line) !== 'road') continue
      const path = centre(across, line)
      for (let from = -EDGE; from < EDGE; from += PITCH / 2) {
        const points = []
        let free = true
        for (let k = 0; k <= 13 && free; k++) {
          lane(path, from + 2 * k, 0, p)
          free = open(p.x, p.z)
          points.push([p.x, p.z])
        }
        if (!free) continue
        const key = (t) => (across ? [t, line] : [line, t])
        const a = place(...key(from), ...points[0]),
          b = place(...key(from + PITCH / 2), ...points.at(-1))
        const length = points
          .slice(1)
          .reduce((n, q, i) => n + Math.hypot(q[0] - points[i][0], q[1] - points[i][1]), 0)
        places[a].ways.push({ to: b, points, length })
        places[b].ways.push({ to: a, points: [...points].reverse(), length })
      }
    }
  // Flood from every place, and keep the biggest island.
  const seen = new Map()
  let best = 0,
    most = 0
  places.forEach((_, i) => {
    if (seen.has(i)) return
    const list = [i]
    seen.set(i, i)
    for (let n = 0; n < list.length; n++)
      for (const { to } of places[list[n]].ways)
        if (!seen.has(to)) {
          seen.set(to, i)
          list.push(to)
        }
    if (list.length > most) {
      most = list.length
      best = i
    }
  })
  places.forEach((q, i) => (q.main = seen.get(i) === best))
  return places
}
// Shortest way between two places, as points to walk through.
export function way(places, from, to) {
  const cost = new Map([[from, 0]]),
    back = new Map(),
    todo = new Set([from])
  while (todo.size) {
    let now = null
    for (const i of todo) if (now === null || cost.get(i) < cost.get(now)) now = i
    todo.delete(now)
    if (now === to) break
    for (const w of places[now].ways) {
      const c = cost.get(now) + w.length
      if (c >= (cost.get(w.to) ?? Infinity)) continue
      cost.set(w.to, c)
      back.set(w.to, [now, w])
      todo.add(w.to)
    }
  }
  if (!cost.has(to)) return null
  const points = []
  for (let i = to; i !== from; i = back.get(i)[0]) points.unshift(...back.get(i)[1].points.slice(1))
  return { points, length: cost.get(to) }
}

export function soldier(scene, models, city, fight, fx, sound, react) {
  const { boxes } = city
  const obj = models.gear?.Soldier?.() ?? new T.Group()
  obj.visible = false
  obj.rotation.order = 'YXZ'
  scene.add(obj)
  const part = (name) => obj.getObjectByName?.(name)
  const torso = part('SoldierTorso'),
    hips = part('SoldierHips'),
    heart = part('SoldierCore')
  const guns = ['L', 'R'].map((s) => part('SoldierGun' + s)),
    pods = ['L', 'R'].map((s) => part('SoldierPod' + s))
  const rest = {
    torso: torso?.position.clone(),
    hips: hips?.position.clone(),
    guns: guns.map((g) => g?.position.clone()),
  }
  const feet = ['L', 'R'].map((s, i) => ({
    side: i ? 1 : -1,
    thigh: part('SoldierThigh' + s),
    shin: part('SoldierShin' + s),
    foot: part('SoldierFoot' + s),
    at: new V(),
    from: new V(),
    to: new V(),
    yaw: 0,
    t: 1,
  }))
  const [legs, chest] = movers(boxes, 2)
  for (const b of [legs, chest]) b.attach = false
  const places = patrol(boxes)
  const darts = Array.from({ length: 8 }, () => {
    const mesh = models.gear?.Missile?.() ?? new T.Group()
    mesh.visible = false
    scene.add(mesh)
    return { mesh, p: new V(), v: new V(), life: 0, age: 0, foe: null }
  })
  const p = new V(),
    v = new V()
  let on = false,
    mode,
    clock,
    next,
    order,
    yaw,
    look,
    lift,
    sink,
    core,
    thirds,
    hop,
    path,
    plan,
    goal,
    idle,
    away,
    barrel,
    salvo,
    kick,
    gait

  const ahead = (angle) => new V(-Math.sin(angle), 0, -Math.cos(angle))
  const nearest = (x, z) => {
    let best = 0,
      d = Infinity
    places.forEach((q, i) => {
      const n = (q.x - x) ** 2 + (q.z - z) ** 2
      if (q.main && n < d) {
        d = n
        best = i
      }
    })
    return best
  }
  const sees = (x, z, a, y = 6) => {
    const eye = new V(x, y, z),
      to = a.p.clone().sub(eye),
      far = to.length()
    return !ray(boxes, eye, to.divideScalar(far || 1), far - 0.6, 0, chest)
  }
  // The best place to fight from: a clear view, and some twenty metres of air.
  function choose(a, from, avoid = 0, tired = false) {
    let best = from,
      score = Infinity
    places.forEach((q, i) => {
      if (!q.main) return
      const d = Math.hypot(q.x - a.p.x, q.z - a.p.z),
        walk = Math.hypot(q.x - p.x, q.z - p.z)
      if (d > 110 || walk < avoid) return
      const s = Math.abs(d - 21) + walk * 0.3 + (d < 9 ? 25 : 0) + (tired && walk < 18 ? 60 : 0)
      if (s >= score || s + 34 < 0) return
      const n = s + (sees(q.x, q.z, a) ? 0 : 34)
      if (n < score) {
        score = n
        best = i
      }
    })
    return best
  }

  // --- Cars -----------------------------------------------------------------
  const cars = () => city.traffic?.cars ?? []
  // Top of whatever car is under a point. Only low roofs hold a foot.
  function footing(x, z) {
    let top = 0
    for (const car of cars()) {
      const dx = x - car.x,
        dz = z - car.z
      if (dx * dx + dz * dz > 40 || car.y > 1.5) continue
      const along = dx * car.tx + dz * car.tz,
        beside = Math.abs(dx * car.tz - dz * car.tx)
      if (car.ride.roof > STEP) continue
      for (const [from, to, wide, high] of car.ride.boxes)
        if (along > from - 0.35 && along < to + 0.35 && beside < wide / 2 + 0.3)
          top = Math.max(top, car.y + high)
    }
    return top
  }
  // Distance from the middle of a tall vehicle's outline to a point, or Infinity.
  function tall(x, z, room) {
    for (const car of cars()) {
      if (car.ride.roof <= STEP || car.y > 4) continue
      const dx = x - car.x,
        dz = z - car.z
      if (
        Math.abs(dx * car.tx + dz * car.tz) < car.ride.half + room &&
        Math.abs(dx * car.tz - dz * car.tx) < car.ride.width / 2 + room
      )
        return car
    }
    return null
  }
  // Walk the coming stretch of the route in the mind's eye.
  function scout(far, visit) {
    let x = p.x,
      z = p.z,
      left = far
    for (const q of path) {
      const d = Math.hypot(q[0] - x, q[1] - z)
      for (let k = 0.8; k < d && left > 0; k += 0.8) {
        left -= 0.8
        if (visit(x + ((q[0] - x) * k) / d, z + ((q[1] - z) * k) / d, far - left)) return true
      }
      if (left <= 0) return false
      ;[x, z] = q
    }
    return visit(x, z, far - left)
  }

  function leap(to, high, time) {
    hop = { from: p.clone(), to: to.clone().setY(0), high, time, t: 0 }
    const d = hop.to.clone().sub(p).setY(0)
    if (d.lengthSq() > 1) hop.yaw = Math.atan2(-d.x, -d.z)
    sound('thrust', p)
    for (const f of feet)
      fx.impact?.puff?.(f.at, 5, { size: 1.4, speed: 7, life: 0.9, tone: 0xa79a8e, alpha: 0.3 })
  }
  function touch() {
    hop = null
    lift = 0
    sink = 1
    for (const f of feet) plant(f, 1)
    for (const f of feet) {
      fx.impact?.puff?.(f.at, 7, { size: 1.7, speed: 11, life: 1, tone: 0xa79a8e, alpha: 0.32 })
      fx.impact?.spark?.(f.at, 10, 9, 0.4, 0xffb060, { girth: 0.03, lift: 3 })
    }
    sound('stomp', p)
    react('stomp', { at: p.clone(), strength: 1 })
  }
  const home = (f, lead = 0) => {
    const side = new V(Math.cos(yaw), 0, -Math.sin(yaw))
    return p
      .clone()
      .setY(0)
      .addScaledVector(side, f.side * 1.02)
      .addScaledVector(v, lead)
  }
  function plant(f, t) {
    f.to.copy(home(f, t ? 0 : 0.34))
    f.to.y = footing(f.to.x, f.to.z)
    f.yaw = yaw
    f.t = t
    if (t) f.at.copy(f.to)
    else f.from.copy(f.at)
  }

  function start(a) {
    on = true
    const from = nearest(a.p.x, a.p.z)
    p.set(places[from].x, 0, places[from].z)
    const q = places[choose(a, from, 0)]
    p.set(q.x, 150, q.z)
    yaw = look = Math.atan2(p.x - a.p.x, p.z - a.p.z)
    v.set(0, 0, 0)
    path = []
    plan = clock = idle = away = order = barrel = salvo = kick = gait = thirds = 0
    goal = nearest(q.x, q.z)
    sink = 0
    next = 1.6
    mode = 'hold'
    hop = { from: p.clone(), to: p.clone().setY(0), high: 0, time: 2.3, t: 0, drop: true }
    obj.visible = true
    if (heart) heart.visible = true
    core = fight.spawn('core', p.x, 155, p.z, { team: 9, i: 0, hp: HP, hidden: true, follow: () => weak() })
  }
  function stop() {
    on = false
    obj.visible = false
    for (const b of [legs, chest]) b.move(0, -500, 0, 1, 1, 1)
    for (const d of darts) {
      if (d.foe) fight.retire(d.foe)
      d.foe = null
      d.life = 0
      d.mesh.visible = false
    }
  }
  const weak = () =>
    torso && heart
      ? heart.getWorldPosition(new V()).addScaledVector(ahead(look), 0.15)
      : p
          .clone()
          .addScaledVector(ahead(look), 1.45)
          .setY(p.y + 5.1)

  // --- Missiles ---------------------------------------------------------------
  function launch(a, k) {
    const d = darts.find((o) => o.life <= 0)
    if (!d) return
    const pod = pods[k % 2],
      tube = [
        [-0.25, 0.25],
        [0.25, 0.25],
        [-0.25, -0.13],
        [0.25, -0.13],
      ][Math.floor(k / 2) % 4]
    d.p.copy(
      pod
        ? pod.localToWorld(new V(...tube, -1.1))
        : p
            .clone()
            .addScaledVector(ahead(look), 1)
            .setY(p.y + 7)
    )
    d.v
      .copy(ahead(look))
      .addScaledVector(new V(Math.cos(look), 0, -Math.sin(look)), (k % 2 ? 1 : -1) * 0.35)
      .setY(0.42)
      .normalize()
      .multiplyScalar(FLIGHT * 0.7)
    d.life = 8.5
    d.age = 0
    d.mesh.visible = true
    d.mesh.position.copy(d.p)
    d.foe = fight.spawn('missile', d.p.x, d.p.y, d.p.z, { team: 8, i: k, hidden: true, follow: () => d.p })
    fx.impact?.flash(d.p, 1.8, 0xffb45a)
    fx.impact?.puff?.(d.p, 4, { size: 0.8, speed: 4, life: 0.8, tone: 0xd6cfc6, alpha: 0.3, flat: false })
    sound('missile', d.p)
  }
  function detonate(d, a) {
    d.life = 0
    d.mesh.visible = false
    if (d.foe) fight.retire(d.foe)
    d.foe = null
    if (fx.impact?.explode) fx.impact.explode(d.p, 1.7, ray(boxes, d.p, DOWN, 30)?.point.y ?? 0)
    else fx.burst(d.p, 0xff9a45, 60, 12, 0.5)
    sound('burst', d.p)
    react('blast', { at: d.p.clone() })
    const to = a.p.clone().sub(d.p),
      range = to.length()
    if (range > BLAST || a.hp <= 0) return
    // Anything solid in between takes it instead.
    if (
      range > 1 &&
      ray(
        boxes,
        d.p.clone().addScaledVector(d.v.clone().normalize(), -0.4),
        to.clone().normalize(),
        range - 0.9
      )
    )
      return
    fight.hurt(a, Math.round(20 * (1 - 0.6 * (range / BLAST))), to.normalize(), null, true)
  }
  function fly(a, dt, threats) {
    for (const d of darts) {
      if (d.life <= 0) continue
      d.life -= dt
      d.age += dt
      const to = a.p.clone().sub(d.p),
        range = to.length()
      const now = d.v.clone().normalize(),
        speed = Math.min(FLIGHT, d.v.length() + 9 * dt)
      if (d.age > 0.35 && a.hp > 0) {
        const want = to.clone().divideScalar(range || 1),
          angle = now.angleTo(want)
        now.lerp(want, Math.min(1, (1.35 * dt) / Math.max(0.001, angle))).normalize()
      }
      d.v.copy(now).multiplyScalar(speed)
      const wall = d.age > 0.25 && ray(boxes, d.p, now, speed * dt + 0.6)
      d.p.addScaledVector(d.v, dt)
      d.mesh.position.copy(d.p)
      d.mesh.lookAt(d.p.x - d.v.x, d.p.y - d.v.y, d.p.z - d.v.z)
      const tail = d.p.clone().addScaledVector(now, -0.7)
      fx.burst(tail, 0xffa050, 3, 1.2, 0.3)
      if (Math.random() < dt * 30)
        fx.impact?.puff?.(tail, 1, {
          size: 0.55,
          speed: 0.5,
          life: 1.3,
          tone: 0xcfc8c2,
          alpha: 0.24,
          flat: false,
        })
      if (range < 22) threats.push({ point: d.p, urgency: clamp(1 - (range - NEAR) / 19, 0, 1) })
      if (wall || d.life <= 0 || d.foe.hp <= 0 || (range < NEAR && a.hp > 0)) detonate(d, a)
    }
  }

  // --- Walking ------------------------------------------------------------------
  function route(a) {
    const from = nearest(p.x, p.z)
    goal = choose(a, goal, 0, idle > 1.6)
    const trip = way(places, from, goal)
    path = trip?.points ?? []
    // Do not go back to the place it has just passed.
    if (path.length > 1) {
      const q = places[from],
        [x, z] = path[0]
      if ((x - q.x) * (p.x - q.x) + (z - q.z) * (p.z - q.z) < 0) path.unshift([q.x, q.z])
    }
  }
  function drive(a, dt) {
    plan -= dt
    if (plan <= 0) {
      plan = 1.1
      route(a)
    }
    while (path.length && Math.hypot(path[0][0] - p.x, path[0][1] - p.z) < 1.3) path.shift()
    const far = Math.hypot(a.p.x - p.x, a.p.z - p.z)
    let pace = 0
    // It never stands in one place for long.
    idle = path.length ? 0 : idle + dt
    if (path.length) {
      const [x, z] = path[0]
      const want = Math.atan2(p.x - x, p.z - z),
        turn = turnBy(yaw, want)
      yaw += clamp(turn, -1.9 * dt, 1.9 * dt)
      pace = (far > 55 ? RUN : WALK) * clamp(1.25 - Math.abs(turn), 0, 1)
      // A van or a truck in the way: over it in one jump, if there is room to land.
      let first = 0,
        land = null
      scout(34, (x, z, d) => {
        const car = tall(x, z, 2)
        if (car && !land) first ||= d
        if (first && !car && !tall(x, z, 3.4)) land ??= { x, z, d }
        return !!land || (!first && d > 9)
      })
      if (first && first < 5.5) {
        if (land && land.d < 27 && Math.abs(turn) < 0.5)
          leap(new V(land.x, 0, land.z), 4.6, clamp(land.d / 13, 1, 1.9))
        else pace = 0
      }
    } else {
      // Nowhere to go, so square up to him.
      const turn = turnBy(yaw, look)
      if (Math.abs(turn) > 0.5) yaw += clamp(turn, -0.9 * dt, 0.9 * dt)
    }
    v.lerp(ahead(yaw).multiplyScalar(pace), 1 - Math.exp(-dt * 4))
    p.x += v.x * dt
    p.z += v.z * dt
    // Lost him for a while: fire the jets and come down where he is now.
    const lost = far > 75 || (far > 30 && !sees(p.x, p.z, a))
    away = lost ? away + dt : Math.max(0, away - 2 * dt)
    if (!hop && away > 5.5) bound(a)
  }
  function bound(a, avoid = 0) {
    away = 0
    const i = choose(a, nearest(a.p.x, a.p.z), avoid)
    const q = places[i]
    goal = i
    path = []
    plan = 0
    const d = Math.hypot(q.x - p.x, q.z - p.z)
    if (d > 14) leap(new V(q.x, 0, q.z), d > 60 ? 95 : 24, d > 60 ? 3.6 : 2.1)
  }
  function soar(dt) {
    const h = hop
    h.t += dt
    const k = Math.min(1, h.t / h.time)
    const was = p.clone()
    p.lerpVectors(h.from, h.to, k)
    p.y = h.drop ? h.from.y * (1 - k * k) : 4 * h.high * k * (1 - k) + h.from.y * (1 - k)
    if (dt > 0) v.copy(p).sub(was).divideScalar(dt).setY(0).clampLength(0, 14)
    if (h.yaw !== undefined) yaw += clamp(turnBy(yaw, h.yaw), -2.4 * dt, 2.4 * dt)
    // Jets on its back and heels slow the last metres.
    if (h.high > 10 || h.drop)
      for (const s of [-1, 1]) {
        const at = p
          .clone()
          .add(new V(Math.cos(yaw) * s * 1.1, 2.6, -Math.sin(yaw) * s * 1.1))
          .addScaledVector(ahead(yaw), -0.9)
        fx.burst(at, 0xffa04a, 5, 3, 0.35, new V(0, -14, 0))
      }
    if (k < 1) return
    touch()
  }
  function step(dt) {
    const speed = v.length()
    if (hop) {
      // In the air both legs are drawn up, and reach for the ground again.
      const k = hop.t / hop.time,
        tuck = Math.sin(Math.PI * clamp(k, 0, 1)) * 0.9 * (hop.drop ? 0.5 : 1)
      for (const f of feet) {
        f.at.copy(home(f)).addScaledVector(ahead(yaw), f.side * 0.45 * tuck)
        f.at.y = p.y + tuck * 0.8
        f.yaw = yaw
        f.t = 1
      }
      return
    }
    const time = clamp(0.52 - speed * 0.02, 0.28, 0.52)
    for (const [i, f] of feet.entries()) {
      if (f.t < 1) {
        f.t = Math.min(1, f.t + dt / time)
        const k = f.t * f.t * (3 - 2 * f.t)
        // Keep aiming at where the body will be, until just before it lands.
        if (f.t < 0.7) {
          const q = home(f, 0.2 + 0.14 * (1 - f.t))
          f.to.set(q.x, footing(q.x, q.z), q.z)
          f.yaw = yaw
        }
        f.at.lerpVectors(f.from, f.to, k)
        f.at.y += Math.sin(Math.PI * f.t) * (0.75 + 0.35 * Math.abs(f.to.y - f.from.y))
        if (f.t === 1) {
          const roof = f.to.y > 0.4
          sound(roof ? 'crunch' : 'tread', f.at)
          react('stomp', { at: f.at.clone(), strength: roof ? 0.45 : 0.3 })
          if (roof) fx.impact?.spark?.(f.at, 12, 8, 0.4, 0xffc070, { girth: 0.02, lift: 3 })
          else fx.impact?.puff?.(f.at, 2, { size: 0.8, speed: 4, life: 0.6, tone: 0xa79a8e, alpha: 0.22 })
        }
        continue
      }
      // A parked foot follows a car that settles or rolls off under it.
      const under = footing(f.at.x, f.at.z)
      f.at.y = T.MathUtils.damp(f.at.y, under, 14, dt)
      const other = feet[1 - i]
      const off = f.at.clone().sub(home(f)).setY(0)
      const drag = speed > 0.3 ? -off.dot(v) / speed : 0
      if (other.t < 1) continue
      // The foot that is further behind goes first.
      const need =
        Math.max(drag, off.length() * (speed < 0.5 ? 1.8 : 0.9)) + Math.abs(turnBy(f.yaw, yaw)) * 1.1
      if (need > 0.55 && (gait !== i || need > 1.3)) {
        gait = i
        plant(f, 0)
      }
    }
  }
  function pose(a, dt, t) {
    // The body rides on the average of its feet and dips with every step.
    const ground = hop
      ? p.y
      : (feet[0].at.y + feet[1].at.y) / 2 - 0.35 * feet.reduce((n, f) => n + Math.sin(Math.PI * f.t), 0)
    lift = hop ? ground : T.MathUtils.damp(lift, Math.max(0, ground), 9, dt)
    sink = Math.max(0, sink - dt * 2.2)
    const dip = 0.75 * sink * sink + (mode === 'die' ? 1.25 * clamp(clock / 1.6, 0, 1) : 0) + (hop ? 0 : 0.1)
    if (!hop) p.y = lift
    obj.position.set(p.x, lift - dip, p.z)
    obj.rotation.y = yaw
    const sway = feet[0].t < 1 ? 1 : feet[1].t < 1 ? -1 : 0
    if (hips) {
      hips.rotation.z = T.MathUtils.damp(hips.rotation.z, sway * 0.05, 7, dt)
    }
    if (torso) {
      const shiver = mode === 'reel' || mode === 'die' ? Math.sin(t * 31) * 0.035 : 0
      torso.rotation.order = 'YXZ'
      torso.rotation.y = turnBy(yaw, look)
      torso.rotation.z = T.MathUtils.damp(torso.rotation.z, sway * -0.035, 6, dt) + shiver
      const lean =
        mode === 'die'
          ? 0.34 * clamp(clock / 2, 0, 1)
          : mode === 'reel'
            ? -0.16 * Math.sin(Math.PI * clamp(clock / 1.5, 0, 1))
            : 0
      torso.rotation.x = T.MathUtils.damp(torso.rotation.x, -lean + 0.05 * sink, 8, dt)
      obj.updateMatrixWorld?.(true)
      kick = Math.max(0, kick - dt * 9)
      guns.forEach((g, i) => {
        if (!g) return
        const local = torso.worldToLocal(a.p.clone()).sub(rest.guns[i])
        const up =
          mode === 'die' || mode === 'reel'
            ? -0.5
            : clamp(Math.atan2(local.y, Math.hypot(local.x, local.z)), -0.9, 1.25)
        g.rotation.order = 'YXZ'
        g.rotation.x = T.MathUtils.damp(g.rotation.x, up, 7, dt)
        g.rotation.y = T.MathUtils.damp(
          g.rotation.y,
          clamp(Math.atan2(-local.x, -local.z), -0.35, 0.35),
          7,
          dt
        )
        g.position.copy(rest.guns[i])
        if (barrel % 2 === i) g.position.z += 0.16 * kick
      })
      if (heart) heart.scale.setScalar(1 + 0.05 * Math.sin(t * 6) + 0.25 * (core?.flash ?? 0))
    }
    obj.updateMatrixWorld?.(true)
    for (const f of feet) {
      if (!f.thigh || !f.shin) continue
      const front = ahead(yaw)
      reach(f.thigh, f.shin, 1.75, f.at.clone().setY(f.at.y + ANKLE), front, 1, true)
      if (!f.foot) continue
      const level = new T.Quaternion().setFromAxisAngle(new V(0, 1, 0), f.yaw)
      const tip = f.t < 1 ? Math.sin(Math.PI * f.t) * -0.35 : hop ? -0.25 : 0
      level.multiply(new T.Quaternion().setFromAxisAngle(new V(1, 0, 0), tip))
      f.foot.quaternion.copy(f.shin.getWorldQuaternion(new T.Quaternion()).invert().multiply(level))
    }
    const box = (b, w, h, d, y, angle, push) => {
      const at = ahead(angle).multiplyScalar(push)
      const { velocity, move } = b
      for (const key of ['turn', 'c', 's', 'lw', 'ld']) b[key] = undefined
      Object.assign(b, turned(p.x + at.x, lift - dip + y, p.z + at.z, w, h, d, angle, false), {
        velocity,
        move,
      })
      b.velocity.copy(v)
    }
    box(legs, 2.9, 3.2, 1.7, 1.7, yaw, 0)
    box(chest, 3.3, 3.5, 2, 5.1, look, -0.1)
  }

  function muzzle(i) {
    const g = guns[i % 2],
      s = i % 4 < 2 ? 1 : -1
    return g
      ? g.localToWorld(new V(s * 0.15, -0.28, -3))
      : p
          .clone()
          .addScaledVector(ahead(look), 3)
          .setY(p.y + 5.5)
  }

  function update(a, dt, t, threats) {
    if (!on) return null
    clock += dt
    // Each third of its armour that goes makes it stagger and find another street.
    if (mode !== 'die' && core.hp <= 0) {
      mode = 'die'
      clock = 0
      next = 0
      v.set(0, 0, 0)
      if (heart) heart.visible = false
      for (const d of darts) if (d.life > 0) d.life = Math.min(d.life, 0.2 + Math.random())
      const at = weak()
      fx.impact?.explode?.(at, 2.6, 0)
      sound('burst', at)
      react('bossdown', { name: 'SOLDIER', at })
    } else if (mode !== 'die' && core.hp <= HP * (1 - (thirds + 1) / 3)) {
      thirds++
      mode = 'reel'
      clock = 0
      next = 1.5
      const at = weak()
      fx.impact?.explode?.(at, 1.4, 0)
      sound('burst', at)
      react('stage', { left: 3 - thirds, at })
    }

    if (mode === 'die') {
      if (hop) soar(dt)
      v.multiplyScalar(Math.exp(-dt * 5))
      if (clock > next) {
        next = clock + 0.16 + Math.random() * 0.22
        const at = p
          .clone()
          .add(new V((Math.random() - 0.5) * 3.6, 2 + Math.random() * 5, (Math.random() - 0.5) * 3.2))
        fx.impact?.explode?.(at, 1 + Math.random() * 0.8, 0)
        sound('burst', at)
      }
      if (clock > 2.5 && !hop) {
        const at = p.clone().setY(p.y + 3.4)
        const slab = { radius: 10, box: { lo: [-1e4, 0, -1e4], hi: [1e4, 0, 1e4] } }
        if (fx.impact?.havoc) fx.impact.havoc(at, 0, sound, slab)
        else sound('boom', at)
        const off = a.p.clone().sub(at),
          range = off.length()
        // The air shoves him. A beaten machine never costs any health.
        if (range < 32 && a.hp > 0) a.v.addScaledVector(off.normalize().setY(0.45), 14 * (1 - range / 32))
        for (const d of darts) if (d.foe) fight.retire(d.foe)
        stop()
        react('wreck', { at })
        return null
      }
    } else {
      if (hop) soar(dt)
      else if (mode === 'reel') v.multiplyScalar(Math.exp(-dt * 6))
      else drive(a, dt)
      // The chest turns on its own, slower than a good swing goes round it.
      const want = Math.atan2(p.x - a.p.x, p.z - a.p.z)
      look += clamp(turnBy(look, want), -1.15 * dt, 1.15 * dt) * (mode === 'reel' ? 0.2 : 1)
      if (!hop && a.hp > 0) attack(a, dt, t, threats)
    }
    step(dt)
    pose(a, dt, t)
    fly(a, dt, threats)
    return {
      name: 'SOLDIER',
      health: Math.max(0, core.hp) / HP,
      note:
        mode === 'die' ? 'Core breached' : mode === 'reel' ? 'Armour failing' : 'Hit the core in its chest',
    }
  }
  function attack(a, dt, t, threats) {
    if (mode === 'reel') {
      if (clock > next) {
        mode = 'hold'
        clock = 0
        next = 0.8
        bound(a, 24)
      }
      return
    }
    const facing = Math.abs(turnBy(look, Math.atan2(p.x - a.p.x, p.z - a.p.z))) < 0.5
    if (mode === 'hold' && clock > next) {
      const clear = sees(p.x, p.z, a, p.y + 6)
      // Out of sight it saves the guns. Missiles can find their own way round.
      if (clear && facing) mode = order++ % 3 === 1 ? 'lock' : 'guns'
      else if (clock > next + 2.5 && a.p.distanceTo(p) < 70) mode = 'lock'
      else return
      clock = 0
      salvo = 0
      if (mode === 'lock') sound('lock', p)
    }
    if (mode === 'guns') {
      if (clock < 0.7) {
        threats.push({ point: weak(), urgency: clock / 0.7 })
        for (const i of [0, 1]) fx.impact?.warn(muzzle(i), clock / 0.7, 0.8)
      } else if (Math.floor(clock * 11) !== Math.floor((clock - dt) * 11)) {
        barrel++
        const from = muzzle(barrel),
          to = a.p.clone().sub(from),
          far = to.length()
        if (facing && !ray(boxes, from, to.divideScalar(far), far - 0.6)) {
          const aim = a.p.clone().addScaledVector(a.v, Math.min(0.4, far / 62) * 0.75)
          aim.add(new V(Math.sin(t * 7), Math.cos(t * 5), Math.sin(t * 6)).multiplyScalar(1.3))
          fight.tracer(from, aim, { enemy: true, speed: 62, damage: 5, size: 1.6, owner: core })
          fx.burst(from, 0xffc060, 8, 6, 0.16)
          fx.impact?.flash(from, 1.5, 0xffb45a)
          sound('shot', from)
          kick = 1
        }
      }
      if (clock > 2.9) pause(1.3)
    }
    if (mode === 'lock') {
      const count = thirds ? 4 : 2
      if (clock < 0.95) {
        threats.push({ point: weak(), urgency: clock / 0.95 })
        for (const pod of pods)
          if (pod) fx.impact?.warn(pod.localToWorld(new V(0, 0.06, -1.1)), clock / 0.95, 1)
      } else if (salvo < count && clock > 0.95 + salvo * 0.22) launch(a, salvo++)
      else if (salvo >= count) pause(1.9)
    }
  }
  function pause(time) {
    mode = 'hold'
    clock = 0
    next = time
  }

  return {
    start,
    stop,
    update,
    places,
    darts,
    feet,
    // What drivers have to stop for: the machine, and the spot it will land on.
    get crowd() {
      if (!on) return []
      if (!hop) return [{ p: new V(p.x, 1, p.z), v, r: 1.9, heavy: true }]
      return hop.drop && hop.t < 0.8 ? [] : [{ p: new V(hop.to.x, 1, hop.to.z), r: 1.9, heavy: true }]
    },
    get active() {
      return on
    },
    get position() {
      return p
    },
    get hopping() {
      return !!hop
    },
    get core() {
      return core
    },
    get facing() {
      return look
    },
  }
}
