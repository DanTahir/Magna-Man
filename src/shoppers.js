import * as T from 'three'
import { rng } from './city.js'
import { walk } from './actors.js'
import { ray } from './motion.js'
import { outline } from './lots.js'
import { path, through } from './ribbons.js'
import { across, verge } from './ground.js'
import { PITCH, centre, circus, unwarp } from './plan.js'

const coats = [
  0x1d3948, 0xbc4936, 0xe6bc87, 0x8b964f, 0x3f7189, 0x68547b, 0x532637, 0xde6a37, 0x407f72, 0xd7cfd1,
  0x293047, 0xc68f2c, 0x74736e, 0xbe3866, 0x354977, 0x128e9a,
]
// Who walks the city, and the share of each. Below its own number starts the next kind.
const people = { engineer: 0.22, courier: 0.5, executive: 0.72, local: 1 }
const kinds = Object.keys(people)
const perKind = 14
export const maxWalkers = kinds.length * perKind
const range = 88

const smooth = (p) => p * p * (3 - 2 * p)

// The same path traces a rounded block (four sides) or a promenade with
// semicircular ends (two sides). Distance is measured along the curve, so
// both position and heading meet smoothly and the gait never resets at a turn.
function circuit(spawn, rnd, sides, halfRun, radius, count, { u = 0, v = 0, pairs = true } = {}) {
  const turn = (2 * Math.PI) / sides
  const length = 2 * halfRun + radius * turn
  const depth = (sides === 4 ? halfRun : 0) + radius
  const start = rnd() * length * sides
  const direction = start > (length * sides) / 2 ? -1 : 1
  const speed = 1.03 + rnd() * 0.61
  const paired = pairs && rnd() < (sides === 2 ? 0.79 : 0.19)
  const spacing = (length * sides) / (paired ? count - 1 : count)
  for (let i = 0; i < count; i++) {
    // A companion follows a step behind. Pair members occasionally turn
    // toward each other and retain their spacing through the bends.
    const companion = paired && i < 2
    const offset = start + (companion ? 1.05 * i : (paired ? i - 1 : i) * spacing)
    const rhythm = companion ? start : offset
    spawn((p, t) => {
      const beat = t * 0.72 + rhythm
      const distance = offset + t * speed + 0.4 * Math.sin(beat)
      const section = Math.floor(distance / length)
      const along = distance - section * length
      const a = (section % sides) * turn
      const bend = Math.max(0, along - 2 * halfRun) / radius
      const x = Math.min(along - halfRun, halfRun) + radius * Math.sin(bend)
      const z = -depth + radius * (1 - Math.cos(bend))
      const s = Math.sin(a),
        c = Math.cos(a)
      p.u = u + (x * c - z * s) * direction
      p.v = v + x * s + z * c
      p.yaw = direction * (-Math.PI / 2 - a - bend)
      p.pace = speed + 0.4 * 0.72 * Math.cos(beat)
      p.travel = distance
      p.glance = companion ? (i ? -0.47 : 0.34) * Math.max(0, Math.sin(t * 0.89 + start)) : 0
      p.idle = 0
    })
  }
}

// Browse two neighboring displays, with the turn into the window happening
// as the feet slow to a stop. The motion is analytic so shoppers can resume
// at any point after the camera has been away.
function windowShop(spawn, rnd, midpoint, span, lane, paired) {
  const duration = span / (0.76 + rnd() * 0.39)
  const cycle = duration + 3.1 + rnd() * 5
  const phase = rnd() * 2 * cycle
  for (const side of paired ? [-1, 1] : [0]) {
    spawn((p, t) => {
      const time = t + phase
      const half = Math.floor(time / cycle)
      const direction = half % 2 ? -1 : 1
      const f = Math.min(1, (time - half * cycle) / duration)
      const move = smooth(f)
      const turn = smooth(Math.min(1, 4 * f, 4 * (1 - f)))
      p.u = midpoint + side * 0.48 + direction * span * (move - 0.5)
      p.v = lane + 0.09 * turn
      p.yaw = (-direction * turn * Math.PI) / 2 + side * 0.42 * (1 - turn)
      p.pace = (span / duration) * 6 * f * (1 - f)
      p.travel = (half + move) * span
      p.idle = 1 - turn
      p.glance = p.idle * (0.33 * Math.sin(t * 1.5 + phase) + side * 0.37)
    })
  }
}

// Walk along a curve and back in two lanes, or round and round if it closes.
// Heights come from the curve, so a crowd climbs with its walkway.
function stroll(spawn, rnd, line, count, { side = 1.5, inset = 1, both = true } = {}) {
  const at = {}
  const lengths = line.closed ? line.length : 2 * (line.length - 2 * inset - 2 * side) + 2 * Math.PI * side
  const start = rnd() * lengths
  for (let i = 0; i < count; i++) {
    const speed = 1.02 + rnd() * 0.12,
      offset = start + (i * lengths) / count,
      way = line.closed && both && i % 2 ? -1 : 1
    const beat = rnd() * 6
    spawn((p, t) => {
      const d = offset + t * (line.closed ? 1.18 : 1.1) + 0.3 * Math.sin(t * 0.7 + beat)
      let along,
        out,
        bend = 0
      if (line.closed) {
        along = d * way
        out = side * way
      } else {
        // Out on one side, a tight turn, and home again on the other.
        const straight = line.length - 2 * inset - 2 * side,
          half = straight + Math.PI * side
        const lap = ((d % (2 * half)) + 2 * half) % (2 * half),
          back = lap >= half,
          s = back ? lap - half : lap
        bend = Math.max(0, s - straight) / side
        const forward = inset + side + Math.min(s, straight) + side * Math.sin(bend)
        along = back ? line.length - forward : forward
        out = side * Math.cos(bend) * (back ? -1 : 1)
        if (back) bend += Math.PI
      }
      line.at(along, out, at)
      p.position.set(at.x, at.y, at.z)
      p.yaw = Math.atan2(-at.tx * way, -at.tz * way) + bend
      p.pace = speed
      p.travel = d
      p.glance = 0.3 * Math.max(0, Math.sin(t * 0.31 + beat))
      p.idle = 0
    })
  }
}

export function shopperRoutes(city) {
  const rnd = rng(812)
  const routes = []
  // Pedestrians on a curve set their own position. The rest are placed by a frame.
  function crowd(line, draw = rnd) {
    const [x0, z0, x1, z1] = line.box
    return route(
      line.center.x,
      line.center.z,
      line.center.y,
      0,
      Math.hypot(x1 - x0, z1 - z0) / 2 + 2,
      draw,
      true
    )
  }
  function route(x, z, y, angle, radius, draw = rnd, free = false) {
    const s = Math.sin(angle),
      c = Math.cos(angle)
    const bounds = new T.Sphere(new T.Vector3(x, y + 0.94, z), radius)
    const walkers = []
    routes.push({ bounds, walkers })
    return (sample) => {
      const coat = coats[Math.floor(draw() * coats.length)]
      const variant = Math.floor(draw() * 6)
      const lot = draw(),
        kind = kinds.find((k) => lot <= people[k])
      const height = 0.937 + draw() * 0.119
      const phase = draw() * 2 * Math.PI
      walkers.push({
        coat,
        variant,
        kind,
        height,
        phase,
        position: new T.Vector3(),
        sample(t) {
          sample(this, t)
          if (free) return
          this.position.set(x + this.u * c + this.v * s, y, z - this.u * s + this.v * c)
          this.yaw += angle
        },
      })
    }
  }
  // The outer sidewalk lane stays on the curb side of the stalls. Corners
  // turn around the block without sending a pedestrian through moving cars.
  for (let i = -6; i < 6; i++) {
    for (let j = -6; j < 6; j++) {
      const count = 2 + Math.floor(rnd() * 3),
        u = 52 * i + 26,
        v = 52 * j + 26
      const round = Math.max(Math.abs(u - circus.u), Math.abs(v - circus.v)) < 52
      if (round) continue
      const kerb = outline(u, v, 7.5, { step: 4, chamfer: 1.7 })
      // Where the plan is squeezed, step back from the kerb towards the wall.
      for (let pass = 0; pass < 3; pass++)
        kerb.forEach((p, i) => {
          const short = 7.3 - verge(p.x, p.z)
          if (short < 0.02) return
          const a = kerb.at(i - 1),
            b = kerb[(i + 1) % kerb.length],
            n = Math.hypot(b.x - a.x, b.z - a.z) || 1
          p.x += (Math.min(short, 0.5) * (b.z - a.z)) / n
          p.z -= (Math.min(short, 0.5) * (b.x - a.x)) / n
        })
      const line = path(
        through(
          kerb.map((p) => [p.x, 0, p.z]),
          { closed: true, step: 1.3 }
        ),
        true
      )
      stroll(crowd(line), rnd, line, count, { side: 0, both: false })
    }
  }
  // Two circles of strollers share the round square under the Halo.
  if (city?.forms)
    for (const [reach, sway, count, side] of [
      [21.5, 0, 10, 0.7],
      [41, 1.1, 12, 0.3],
    ]) {
      const line = path(
        Array.from({ length: 65 }, (_, i) => {
          const a = ((i % 64) / 64) * Math.PI * 2,
            // The outer circle passes on the inside of each of the four legs.
            r = reach + sway * Math.cos(4 * a)
          return { x: circus.u + Math.sin(a) * r, y: 0, z: circus.v + Math.cos(a) * r }
        }),
        true
      )
      stroll(crowd(line), rnd, line, count, { side })
    }
  for (const { x, z, y, angle, width, tier } of city?.markets ?? []) {
    const elevated = tier > 0
    // A street-level facade can sit just 2.5 m from the edge of traffic.
    // Reserve space for the through lane before adding a second row.
    const road = roomOutside({ x, z, angle })
    if (!elevated && road < 10 - 1e-5) continue
    const spawn = route(x, z, y, angle, width / 2 + 1)
    const lane = elevated ? 2.51 : Math.min(2.83, road - 7.54)
    for (const sign of [-1, 1]) {
      if (!elevated && road < 13 && sign > 0 && rnd() < 0.44) continue
      const center = sign * width * (0.185 + rnd() * 0.08)
      windowShop(spawn, rnd, center, 2.9 + rnd() * 2.1, lane, rnd() < 0.28)
    }
    // The wide sidewalk at the first lift has room for passing foot traffic.
    if (!elevated && road >= 13) circuit(spawn, rnd, 2, width / 2 - 4.9, 0.51, 5, { u: -0.9, v: 4.27 })
    // Turn early at the right-hand end to leave the lift landing clear.
    if (elevated)
      circuit(spawn, rnd, 2, width / 2 - 3.06, 0.55, 4 + Math.floor(rnd() * 3), { u: -0.7, v: 4.04 })
  }
  for (const { x, z } of city?.plazas ?? []) {
    // Two paths around the central tree let people pass at different speeds.
    const spawn = route(x, z, 0, rnd() * Math.PI, 11)
    circuit(spawn, rnd, 4, 1.45, 5.5, 3)
    circuit(spawn, rnd, 4, 1.45, 7.4, 4)
  }
  // Keep the bridge and street populations stable when corridors change.
  const passage = rng(1703)
  for (const line of city?.routes ?? []) {
    // A lane 1.5 m to either side leaves the center open for running.
    // Space individuals evenly and finish each U-turn 1 m inside the ends.
    stroll(crowd(line, passage), passage, line, Math.max(2, Math.round(line.length / 14)))
  }
  for (const { bridge } of city?.crossings ?? []) {
    // Keep to one side on the bridge, then turn on the far promenade.
    const a = bridge.list[0],
      b = bridge.list.at(-1)
    const line = path([
      { x: a.x - a.tx * 2.9, y: a.y, z: a.z - a.tz * 2.9 },
      ...bridge.list.map(({ x, y, z }) => ({ x, y, z })),
      { x: b.x + b.tx * 2.9, y: b.y, z: b.z + b.tz * 2.9 },
    ])
    stroll(crowd(line), rnd, line, 3, { side: 0.67, inset: 0.2 })
  }
  // The first squad holds the bridge over the avenue, so nobody strolls there.
  for (const line of [
    ...(city?.promenades ?? []),
    ...(city?.bridges ?? []).slice(1),
    ...(city?.park ? [city.park] : []),
  ]) {
    const narrow = line.kind === 'timber' || line.kind === 'bridge'
    stroll(crowd(line), rnd, line, Math.max(2, Math.round(line.length / 13)), {
      side: narrow ? 0.72 : 1.3,
      inset: line.kind === 'park' ? 14 : 0.8,
    })
  }
  for (const hub of city?.hubs ?? []) stroll(crowd(hub.ring), rnd, hub.ring, 6, { side: 1.1, inset: 1 })
  return routes
}
// Metres from a shopfront straight out to the middle of the street it faces.
function roomOutside({ x, z, angle }) {
  const [u, v] = unwarp(x + Math.sin(angle) * 14, z + Math.cos(angle) * 14)
  const i = Math.round(u / PITCH) * PITCH,
    j = Math.round(v / PITCH) * PITCH
  const over = Math.abs(v - j) < Math.abs(u - i)
  const street = centre(over, over ? j : i)
  return Math.abs(across(street, over ? u : v, x, z)[0])
}

export function pose(obj, p, t) {
  obj.position.copy(p.position)
  obj.scale.setScalar(p.height)
  obj.rotation.y = p.yaw
  const phase = p.phase + (4.13 * p.travel) / p.height
  const pace = Math.min(0.56, 0.36 * p.pace)
  walk(obj, phase, pace)
  const j = obj.j
  j.head.rotation.y += p.glance
  const gesture = p.idle * smooth(Math.max(0, Math.sin(t * 1.8 + p.phase)))
  j.foreR.rotation.x += gesture * 1.24
  j.armR.rotation.x += gesture * 0.37
  j.head.rotation.x -= gesture * 0.29
  j.body.rotation.z += p.idle * Math.sin(t * 1.57 + p.phase) * 0.027
  // Resolve the supporting sole from the Blender rig's femur, tibia and
  // ankle pivots to keep the planted foot on the deck throughout a stride.
  let floor = Infinity
  for (const side of ['L', 'R']) {
    const a = j['leg' + side].rotation.x
    const b = a + j['shin' + side].rotation.x
    const c = b + j['ankle' + side].rotation.x
    const heel =
      j.body.position.y -
      0.05 -
      0.43 * Math.cos(a) +
      0.024 * Math.sin(a) -
      0.399 * Math.cos(b) -
      0.024 * Math.sin(b) -
      0.09 * Math.cos(c)
    floor = Math.min(floor, heel + (c < 0 ? 0.17 : -0.07) * Math.sin(c))
  }
  obj.position.y -= floor * p.height
}

export function shoppers(scene, models, city) {
  const sectors = shopperRoutes(city)
  const walls = city?.walls ?? city?.towers
  const visible = []
  const rigs = {}
  for (const kind of kinds) {
    rigs[kind] = Array.from({ length: perKind }, () => {
      const obj = models.actor(kind)
      obj.visible = false
      scene.add(obj)
      return obj
    })
  }
  const sphere = new T.Sphere(new T.Vector3(), 1.17)
  const matrix = new T.Matrix4()
  const direction = new T.Vector3()
  return (camera, t, frustum, shadows) => {
    visible.length = 0
    for (const { bounds, walkers } of sectors) {
      if (
        bounds.center.distanceToSquared(camera.position) > (range + bounds.radius) ** 2 ||
        !frustum.intersectsSphere(bounds)
      )
        continue
      for (const p of walkers) {
        p.sample(t)
        sphere.center.copy(p.position)
        sphere.center.y += 0.92
        p.dist = sphere.center.distanceToSquared(camera.position)
        if (p.dist >= range ** 2 || !frustum.intersectsSphere(sphere)) continue
        // Avoid spending pool slots on people behind towers. Shrink each
        // occluder by a body radius to keep silhouettes at corners visible.
        direction.subVectors(sphere.center, camera.position)
        if (walls && ray(walls, camera.position, direction, 1, -sphere.radius)) continue
        visible.push(p)
      }
    }
    visible.sort((a, b) => a.dist - b.dist)
    const counts = Object.fromEntries(kinds.map((kind) => [kind, 0]))
    shadows.count = 0
    for (const p of visible) {
      if (counts[p.kind] === perKind) continue
      const obj = rigs[p.kind][counts[p.kind]++]
      obj.visible = true
      obj.userData.outfit(p.coat, p.variant)
      pose(obj, p, t)
      matrix.makeRotationY(p.yaw).setPosition(p.position.x, p.position.y + 0.017, p.position.z)
      shadows.setMatrixAt(shadows.count++, matrix)
    }
    for (const kind of kinds) {
      for (let i = counts[kind]; i < perKind; i++) rigs[kind][i].visible = false
    }
    if (shadows.count) shadows.instanceMatrix.needsUpdate = true
  }
}
