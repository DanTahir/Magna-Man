import { Vector3 as V } from 'three'
import { canal } from './canal.js'
import { rng } from './city.js'
import { across, quay, verge } from './ground.js'
import { inside, margin, spot } from './lots.js'
import { around, drum, press, ray, turned } from './motion.js'
import { PITCH, centre, circus, lane, warp } from './plan.js'
import { path } from './ribbons.js'

// What a district collects once people live in it: street trees and café tables,
// lanterns and washing over the lanes, fire escapes, greenhouses and cranes.
// Positions come from the same plan as the paving, so trees stand in the pits
// that the ground shader paints for them.
const TAU = Math.PI * 2
// Plan metres from a point on a street to its closest crossing.
const crossing = (t) => Math.abs(((((t + 26) % PITCH) + PITCH) % PITCH) - 26)

export function furnish(city, place, sheet = () => {}) {
  const random = rng(4111),
    moving = [],
    solids = []
  const chance = (p) => random() < p
  const pickOne = (list) => list[Math.floor(random() * list.length)]
  const even = (name, x, y, z, yaw = 0, k = 1) => place(name, x, y, z, yaw, k, k, k)
  const roomy = (ring, x, z, r) => inside(ring, x, z) && margin(ring, x, z) > r
  const at = new V(),
    way = new V(),
    here = {}

  // Is there room for something of radius r between two heights? New solids are
  // kept apart until the end, because every push would rebuild the city's index.
  function vacant(x, z, y0, y1, r) {
    const free = (b) => {
      if (b.velocity || b.lo[1] > y1 || b.hi[1] < y0) return true
      at.set(x, Math.max(b.lo[1] + 0.05, Math.min(b.hi[1] - 0.05, (y0 + y1) / 2)), z)
      return press(b, at, r).depth <= 0
    }
    for (const b of around(city.boxes, x, z, r + 0.5)) if (!free(b)) return false
    return solids.every(free)
  }
  // The same for a turned rectangle, checked at points across it.
  function level(b, u, v, y, w, d, h) {
    for (const a of [-0.5, 0, 0.5])
      for (const c of [-0.5, 0, 0.5])
        if (!vacant(...spot(b, u + a * w, v + c * d), y + 0.3, y + h, 0.6)) return false
    return true
  }

  // A point beside a street, s along and o out. `inward` turns a module to face
  // the middle of the street and `along` lines its X axis up with it.
  function beside(street, s, o) {
    lane(street, s, o, here)
    const { x, z, tx, tz } = here,
      k = (street.across ? 1 : -1) * Math.sign(o)
    return { x, z, inward: Math.atan2(-tz * k, tx * k), along: Math.atan2(-tz, tx) }
  }
  const round = ({ x, z }) => Math.hypot(x - circus.u, z - circus.v)
  // Metres from a point on a street to the middle of the closest one that crosses it.
  const corner = (street, s, { x, z }) =>
    Math.abs(across(centre(!street.across, Math.round(s / PITCH) * PITCH), street.line, x, z)[0])

  // Streets for walking.
  for (const across of [false, true])
    for (const line of [-208, 208]) {
      const street = centre(across, line)
      for (let k = -36; k < 36; k++) {
        const s = (k + 0.5) * 8.66667
        if (crossing(s) < 8) continue
        for (const side of [-1, 1]) {
          const p = beside(street, s, side * 5.15)
          if (round(p) < 51 || corner(street, s, p) < 8.6 || !vacant(p.x, p.z, 0.4, 6.6, 1.2)) continue
          even(across ? 'Ginkgo' : 'Elm', p.x, 0, p.z, random() * TAU, 0.86 + random() * 0.26)
        }
      }
      for (let i = -6; i < 6; i++) {
        const mid = i * PITCH + 26
        for (const side of [-1, 1]) {
          for (const s of [mid - 8.67, mid + 8.67]) {
            const p = beside(street, s, side * 5)
            if (round(p) > 51 && vacant(p.x, p.z, 0.3, 2, 0.8)) even('Bench', p.x, 0, p.z, p.inward)
          }
          const stall = (i * 2 + (side > 0 ? 1 : 0) + (across ? 1 : 0) + 24) % 4
          for (const [n, o] of [-2.1, 2.1].entries()) {
            const p = beside(street, mid + o, side * 4.4)
            if (round(p) < 52 || !vacant(p.x, p.z, 0.3, 3, 1.4)) continue
            if (stall === 1) {
              if (n) continue
              const q = beside(street, mid, side * 4.5)
              even('Kiosk', q.x, 0, q.z, q.inward)
              solids.push(drum(q.x, 1.4, q.z, 1.1, 2.8, false))
            } else if (stall === 3) even('Meadow', p.x, 0.02, p.z, p.along, 1.15)
            else even('Cafe', p.x, 0, p.z, random() * TAU)
          }
        }
        // Posts keep the traffic out, and red gates mark the way to the old town.
        for (const s of [i * PITCH + 10.2, (i + 1) * PITCH - 10.2])
          for (const o of [-6.2, -4.7, -3.2, -1.6, 1.6, 3.2, 4.7, 6.2]) {
            const p = beside(street, s, o)
            if (round(p) > 55 && corner(street, s, p) > 8) even('Bollard', p.x, 0, p.z)
          }
        if (line > 0 && i >= 1)
          for (const s of [i * PITCH + 9, (i + 1) * PITCH - 9]) {
            const p = beside(street, s, 1),
              q = beside(street, s, -1)
            const x = (p.x + q.x) / 2,
              z = (p.z + q.z) / 2
            if (vacant(x, z, 0.4, 8, 5)) place('Torii', x, 0, z, p.along + Math.PI / 2, 0.98, 1, 1)
          }
      }
    }

  // Quays along the canal: trees that lean over the water, seats and low lights.
  const water = centre(true, canal.v)
  for (let i = -48; i < 48; i++) {
    const u = (i + 0.5) * 6.5
    if (crossing(u) < canal.bridge + 2) continue
    for (const side of [-1, 1]) {
      const p = beside(water, u, side * 6.05),
        turn = ((i + 48) * 2 + (side > 0 ? 3 : 0)) % 8
      if (corner(water, u, p) < canal.bridge || !vacant(p.x, p.z, 0.4, 5, 0.9)) continue
      if (turn === 0) even('Elm', p.x, 0, p.z, random() * TAU, 0.8 + random() * 0.2)
      else if (turn === 4) even('Sakura', p.x, 0, p.z, random() * TAU, 0.86)
      else if (turn === 7 || turn === 2) even('Bench', p.x, 0, p.z, p.inward)
      else if (turn === 5) even('Bamboo', p.x, 0, p.z, p.along, 0.8)
      else even('Meadow', p.x, 0, p.z, p.along)
    }
  }

  // The boardwalk looks out over the bay.
  for (const [i, p] of quay(6.5, 322.1).entries()) {
    const step = i % 100
    if (step < 2 || step > 96 || verge(p.x, p.z) < 9 || !vacant(p.x, p.z, 0.4, 3, 1.3)) continue
    const back = (by) => [p.x + Math.sin(p.turn) * by, p.z + Math.cos(p.turn) * by]
    const [x, z] = back(1.4)
    if (step % 4 === 0) even('Bench', p.x, 0, p.z, p.turn)
    else if (step % 4 === 2)
      even(p.side % 2 ? 'Elm' : 'Ginkgo', x, 0, z, random() * TAU, 0.8 + random() * 0.2)
    if (step % 2) even('Bollard', x, 0, z)
    if (step % 24 === 11) {
      const [a, b] = back(1.9)
      even('Shelter', a, 0, b, p.turn + Math.PI)
      solids.push(turned(a, 1.5, b, 5.6, 3, 1.7, p.turn, false))
    }
  }

  // An orrery turns in the middle of the circus, inside a ring of planting.
  {
    const { u: x, v: z } = circus,
      y = 14
    place('OrreryBase', x, 0, z, 0, 1, 1.28, 1)
    moving.push({ matrix: place('OrreryCore', x, y, z), x, y, z, spin: [0, 0.11, 0] })
    for (const [i, spin] of [
      [0.13, 0.07, 0],
      [-0.09, 0.16, 0],
      [0.21, -0.12, 0],
    ].entries())
      moving.push({ matrix: place('Orrery' + i, x, y, z), x, y, z, spin })
    solids.push(drum(x, 0.55, z, 6.3, 1.1, false), drum(x, 6.4, z, 1.1, 12.8, false))
    solids.push(drum(x, y, z, 2.2, 4.2, false))
    for (let i = 0; i < 24; i++) {
      const a = ((i + 0.5) / 24) * TAU,
        [s, c] = [Math.sin(a), Math.cos(a)]
      even('Meadow', x + s * 8.4, 0, z + c * 8.4, a, 0.72)
      if (i % 3 === 1) even('Ginkgo', x + s * 14.6, 0, z + c * 14.6, a * 5, 0.92)
      else if (i % 3 === 2) even('Bench', x + s * 14.8, 0, z + c * 14.8, a)
    }
  }

  // Lines run from a wall to whatever wall faces it.
  const walls = new Set(city.walls)
  function gap(x, y, z, angle, reach) {
    at.set(x, y, z)
    way.set(Math.sin(angle), 0, Math.cos(angle))
    const hit = ray(city.boxes, at, way, reach)
    return hit && walls.has(hit.box) ? hit.dist : 0
  }
  // Hang a cord across a gap, with or without lanterns.
  function string(x, y, z, angle, length, sag, every) {
    const yaw = angle - Math.PI / 2,
      s = Math.sin(angle),
      c = Math.cos(angle)
    place('Cable', x + (s * length) / 2, y, z + (c * length) / 2, yaw, length / 10, sag, 1)
    const n = Math.max(2, Math.round(length / every))
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n,
        d = t * length
      even('Lantern' + (i % 2), x + s * d, y - sag * (1 - (2 * t - 1) ** 2), z + c * d, yaw, 0.92)
    }
  }
  // Part of a wall that nothing else has claimed.
  const free = (face, u, half) =>
    Math.abs(u) + half < face.length / 2 && !face.busy?.some(([a, b]) => u + half > a && u - half < b)

  for (const [n, b] of city.towers.entries()) {
    if (b.lo[1] > 1) continue
    const top = b.hi[1],
      old = b.u > 0 && b.v > 100
    for (const [m, face] of b.faces.entries()) {
      const { length } = face
      if (length < 3.6) continue
      // Lanes inside a block: lanterns low down, washing and wires above.
      let narrow = false
      if (b.cluster)
        for (let u = -length / 2 + 1.8; u < length / 2 - 1.4; u += 4.4)
          for (let y = 5.4; y < top - 1; y += 3.3) {
            const [x, z, angle] = face.at(u, 0.12)
            const span = gap(x, y, z, angle, 6.6)
            if (span < 2.2) continue
            narrow = true
            if (y < 9 && chance(0.62)) string(x, y, z, angle, span, 0.45, 1.5)
            else if (y > 7 && span > 2.9 && chance(0.4))
              place(
                'Laundry' + Number(chance(0.5)),
                x + (Math.sin(angle) * span) / 2,
                y,
                z + (Math.cos(angle) * span) / 2,
                angle - Math.PI / 2,
                span / 4,
                1,
                1
              )
            else if (chance(0.22))
              place(
                'Wires',
                x + (Math.sin(angle) * span) / 2,
                y,
                z + (Math.cos(angle) * span) / 2,
                angle - Math.PI / 2,
                span / 10,
                0.5,
                1
              )
          }
      if (narrow) {
        for (let u = -length / 2 + 1.6; u < length / 2 - 1.5; u += 3.1) {
          if (chance(0.55)) continue
          const [x, z, angle] = face.at(u, 0.95)
          if (!vacant(x, z, 0.3, 1, 0.5)) continue
          if (chance(0.45)) even('Clutter', x, 0, z, angle + Math.PI, 0.8)
          else even('Scooter', x, 0, z, angle + 0.5 + random() * 0.5)
        }
      }
      // Over the old town's streets, two walls share one long string.
      if (old && (face.side === 0 || face.side === 1))
        for (let u = -length / 2 + 4; u < length / 2 - 3; u += 7.5) {
          const y = 7 + random() * 2.2
          if (y > top - 0.5 || chance(0.3)) continue
          const [x, z, angle] = face.at(u, 0.3)
          const span = gap(x, y, z, angle, 24)
          if (span < 13 || Math.abs(gap(x, y - 2, z, angle, 24) - span) > 1.2) continue
          string(x, y, z, angle, span, 1.2 + random() * 0.6, 2.2)
          if (chance(0.5))
            place(
              'Wires',
              x + (Math.sin(angle) * span) / 2,
              y + 1.3,
              z + (Math.cos(angle) * span) / 2,
              angle - Math.PI / 2,
              span / 10,
              0.8,
              1
            )
        }
      if (!b.cluster || length < 5) continue
      // Some walls are nothing but homes. The rest have stairs and machinery.
      if ((n + m) % 5 === 0 && top > 13 && length < 17) {
        const cols = Math.floor((length - 0.8) / 2.75)
        for (let i = 0; i < cols; i++)
          for (let y = 7.4; y < top - 1.6; y += 2.62)
            if (chance(0.66)) {
              const [x, z, angle] = face.at((i - (cols - 1) / 2) * 2.75, -0.25 - random() * 0.5)
              place('Capsule', x, y, z, angle)
            }
        continue
      }
      const stair = (chance(0.5) ? 1 : -1) * Math.max(0, length / 2 - 3.6)
      if (top > 12 && free(face, stair, 2.6) && chance(0.75)) {
        ;(face.busy ??= []).push([stair - 2.6, stair + 2.6])
        const [x, z, angle] = face.at(stair, 0.04)
        for (let y = 6.2; y < top - 2.2; y += 3.3) place('Escape', x, y, z, angle)
      }
      for (let u = -length / 2 + 1; u < length / 2 - 0.9; u += 1.9)
        for (let y = 7.6; y < top - 0.8; y += 3.3)
          if (free(face, u, 0.6) && chance(0.27)) {
            const [x, z, angle] = face.at(u, 0.03)
            place('Aircon', x, y, z, angle)
          }
    }
  }

  // Homes with a tree each climb the three pillars of the Skypark.
  for (const f of city.forms) {
    if (f.name !== 'slab') continue
    const [p] = f.plates,
      wide = Math.max(p.w, p.d),
      side = p.w > p.d ? 0 : 1
    const b = { x: p.x, z: p.z, c: Math.cos(p.turn), s: Math.sin(p.turn) }
    const half = Math.min(p.w, p.d) / 2 - 0.05
    for (let n = 0, y = p.y0 + 3.5; y < p.y1 - 6; y += 3.5, n++)
      for (const s of [-1, 1])
        for (let j = -1; j <= 1; j++) {
          if ((n + j + (s > 0 ? 1 : 0)) % 2) continue
          const t = (j * wide) / 3.25
          const [x, z] = spot(b, side ? s * half : t, side ? t : s * half)
          const angle = p.turn + (side ? (s * Math.PI) / 2 : s > 0 ? 0 : Math.PI)
          place('Bower', x, y, z, angle, 1.05, 1, 1)
        }
  }

  // Roofs. Whatever fits between the plant that is already up there.
  let screens = 0
  for (const [n, b] of city.towers.entries()) {
    const top = b.hi[1]
    if (b.capped || b.podium || top > 100 || b.slot === '-26,26' || b.slot === '130,-78') continue
    const yaw = b.turn ?? 0
    // Lit hoardings face the street from the parapet.
    if (!b.cluster && Math.min(b.lw, b.ld) > 16 && screens < 26)
      for (const side of [0, 1, 2, 3].map((k) => (k + n) % 4)) {
        const a = (side * Math.PI) / 2,
          deep = (side % 2 ? b.lw : b.ld) / 2 - 1.1
        const [u, v] = [Math.round(Math.sin(a)) * deep, Math.round(Math.cos(a)) * deep]
        const frame = side % 2 ? [3.4, 12.8] : [12.8, 3.4]
        const [cu, cv] = [Math.round(Math.sin(a)) * (deep - 1.1), Math.round(Math.cos(a)) * (deep - 1.1)]
        if ((side % 2 ? b.ld : b.lw) < 15 || !level(b, cu, cv, top, ...frame, 8)) continue
        const [x, z] = spot(b, u, v),
          turn = yaw + a + Math.PI
        place('Hoarding', x, top, z, turn)
        const s = Math.sin(turn),
          c = Math.cos(turn)
        const point = (k) => [x + k * c - 0.3 * s, z - k * s - 0.3 * c]
        sheet([point(6), point(-6)], top + 2.8, top + 8.8, n % 3 ? -1 : n, 4)
        solids.push(turned(...spotted(b, cu, cv, top + 4.7), 12.6, 9.4, 2.6, turn, false))
        screens++
        break
      }
    for (const [u, v] of [
      [0, 0],
      [3, -2],
      [-3, 1],
      [4, 3],
    ]) {
      const small = b.cluster || Math.min(b.lw, b.ld) < 13
      const pick = (n * 7 + Math.floor(top)) % 5
      const k = small ? 0.62 : 1
      if (Math.min(b.lw, b.ld) < 6) break
      if (pick < 2 && level(b, u, v, top, 8.6 * k, 5.8 * k, 4)) {
        const [x, z] = spot(b, u, v)
        even('Greenhouse', x, top, z, yaw, k)
        solids.push(turned(x, top + 1.7 * k, z, 8.2 * k, 3.4 * k, 5.4 * k, yaw, false))
        break
      }
      if (pick > 2 && level(b, u, v, top, 3.4, 3.4, 9)) {
        const [x, z] = spot(b, u, v)
        turbine(x, top, z, 0.9)
        break
      }
    }
  }
  function spotted(b, u, v, y) {
    const [x, z] = spot(b, u, v)
    return [x, y, z]
  }
  function turbine(x, y, z, k) {
    even('TurbineMast', x, y, z, 0, k)
    const spin = (1.1 + random() * 0.7) * (chance(0.5) ? 1 : -1)
    moving.push({
      matrix: even('TurbineRotor', x, y + 3.7 * k, z, 0, k),
      x,
      y: y + 3.7 * k,
      z,
      k,
      spin: [0, spin, 0],
    })
    solids.push(drum(x, y + 4.6 * k, z, 0.5, 9.2 * k, false))
  }
  // Tanks, dishes and pots fill the small roofs of the old town.
  for (const b of city.towers) {
    if (!b.cluster || b.capped) continue
    const top = b.hi[1],
      count = 2 + Math.floor(random() * 4)
    for (let i = 0, tries = 0; i < count && tries < 14; tries++) {
      const x = b.lo[0] + random() * (b.hi[0] - b.lo[0]),
        z = b.lo[2] + random() * (b.hi[2] - b.lo[2])
      const [name, k, r, h] = pickOne([
        ['Tank', 0.5, 1.1, 2.9],
        ['Dish', 0.55, 0.9, 2],
        ['Hedge', 0.55, 1.5, 0.8],
        ['Bamboo', 0.5, 0.8, 1],
        ['Pipes', 0.42, 1.7, 0.6],
        ['Mast', 0.55, 0.7, 7],
      ])
      if (!roomy(b.ring, x, z, r + 0.3) || !vacant(x, z, top + 0.3, top + h, r)) continue
      const yaw = (b.turn ?? 0) + (Math.floor(random() * 4) * Math.PI) / 2
      even(name, x, top, z, yaw, k)
      solids.push(turned(x, top + h / 2, z, r * 1.3, h, r * 1.3, yaw, false))
      i++
    }
  }

  // Two towers are still going up.
  for (const f of city.forms) {
    if (f.name !== 'crates') continue
    const last = f.plates.at(-1)
    // Park the jib where it keeps the farthest from the lanes above the streets.
    let yaw = 0,
      best = -1
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * TAU
      let room = Infinity
      for (let d = -9; d <= 27; d += 4)
        room = Math.min(room, verge(last.x - Math.sin(a) * d, last.z - Math.cos(a) * d))
      if (room > best) [best, yaw] = [room, a]
    }
    even('Crane', last.x, f.top, last.z, yaw)
    const s = Math.sin(yaw),
      c = Math.cos(yaw)
    solids.push(turned(last.x, f.top + 11, last.z, 1.7, 22, 1.7, yaw, true))
    solids.push(turned(last.x - s * 8.8, f.top + 22.3, last.z - c * 8.8, 1.2, 1.2, 36.4, yaw, true))
  }
  for (const f of city.forms)
    if (['lily', 'saucer', 'petals'].includes(f.name) && vacant(f.x, f.z, f.top + 0.4, f.top + 8, 2))
      for (let i = 0; i < 3; i++) {
        const a = f.seed * 9 + (i * TAU) / 3
        turbine(f.x + Math.sin(a) * 3.4, f.top, f.z + Math.cos(a) * 3.4, 1.1)
      }

  // A red gate stands out in the bay, where the avenue meets the sunset.
  const [gx, gz] = warp(0, -392)
  place('Torii', gx, -1.4, gz, 0, 4.3, 4.3, 4.3)

  // Ferries go round the district, always in sight of the boardwalk.
  const loop = path(
    quay(9, 356).map(({ x, z }) => ({ x, y: -0.55, z })),
    true
  )
  for (let i = 0; i < 4; i++)
    moving.push({ matrix: place('Ferry', 0, 0, 0), route: loop, start: (i / 4) * loop.length, pace: 6.4 })

  city.boxes.push(...solids)

  const point = {}
  return (t, pose) => {
    for (const m of moving) {
      if (m.route) {
        m.route.at(m.start + t * m.pace, 0, point)
        pose(
          m.matrix,
          point.x,
          point.y + 0.09 * Math.sin(t * 0.9 + m.start),
          point.z,
          0,
          Math.atan2(-point.tx, -point.tz),
          0,
          1
        )
      } else pose(m.matrix, m.x, m.y, m.z, m.spin[0] * t, m.spin[1] * t, m.spin[2] * t, m.k ?? 1)
    }
  }
}
