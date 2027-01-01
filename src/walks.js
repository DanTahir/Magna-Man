import { inside, spot } from './lots.js'
import { around, drum, press } from './motion.js'
import { centre, circus, ease, lane, mix } from './plan.js'
import { between, ribbon, through } from './ribbons.js'
import { Vector3 as V } from 'three'

export const TAU = Math.PI * 2
// Pass smoothly through one value at each angle round a ring.
export function wave(angles, values, a) {
  const n = angles.length
  if (n === 1) return values[0]
  a = ((((a - angles[0]) % TAU) + TAU) % TAU) + angles[0]
  let i = 0
  while (i < n - 1 && angles[i + 1] <= a) i++
  const from = angles[i],
    to = i < n - 1 ? angles[i + 1] : angles[0] + TAU
  return mix(values[i], values[(i + 1) % n], ease((a - from) / (to - from)))
}

// A ramp that winds round a centre and levels out at the top. Angles run the
// same way as the sides of a block: zero faces +z and a quarter turn faces +x.
export function coil({ x, z, from, to, y0, y1, r0, r1 = r0, flat = 0, step = 1.8 }) {
  const sweep = Math.abs(to - from),
    climb = sweep - flat
  const count = Math.ceil((sweep * Math.max(r0, r1)) / step)
  return Array.from({ length: count + 1 }, (_, i) => {
    const s = (i / count) * sweep,
      a = from + Math.sign(to - from) * s
    // Ease in and out over a fifth of a turn so the ends meet level ground.
    const t = Math.min(1, s / climb),
      soft = 0.06
    const lift =
      t < soft ? (t * t) / (2 * soft) : t > 1 - soft ? 1 - soft - (1 - t) ** 2 / (2 * soft) : t - soft / 2
    const r = mix(r0, r1, ease(t))
    return { x: x + Math.sin(a) * r, y: mix(y0, y1, lift / (1 - soft)), z: z + Math.cos(a) * r }
  })
}

// Both transit lines follow a street, so they swing round the Halo with it.
export function rails() {
  return [
    [false, 14.7],
    [true, 18.7],
  ].map(([across, y]) => {
    const line = centre(across, -156),
      points = []
    for (let i = 1; i < line.count; i += 3) {
      // The cross-town line climbs over the other one where they meet.
      const u = i * line.step - 340,
        rise = across ? 5.6 * ease(1 - Math.max(0, Math.abs(u + 156) - 14) / 96) : 0
      points.push({ x: line.x[i], y: y + rise, z: line.z[i] })
    }
    const r = ribbon(points, { width: 5.5, thick: 1.7, kind: 'rail', tier: across ? 1 : 0 })
    return { ...r, label: 'TRANSIT', across }
  })
}

// Columns stand on the median under the transit lines, between the crossings
// and clear of anything that was built over the street first.
export function pylons(city) {
  for (const r of city.rails) {
    const street = centre(r.across, -156)
    r.posts = []
    for (let u = -312; u <= 312; u += 17.333) {
      if (Math.abs(((((u + 26) % 52) + 52) % 52) - 26) < 8) continue
      const p = lane(street, u, 0),
        top = r.near(p.x, p.z).y - r.thick
      const at = new V(p.x, 0, p.z)
      const busy = [...around(city.boxes, p.x, p.z, 1)].some((b) => {
        if (b.velocity || r.boxes.includes(b) || b.lo[1] > top) return false
        at.y = Math.max(b.lo[1], Math.min(b.hi[1], top / 2))
        return press(b, at, 1).depth > 0
      })
      if (busy) continue
      city.boxes.push(drum(p.x, top / 2, p.z, 0.56, top, false))
      r.posts.push({ x: p.x, y: top + r.thick, z: p.z })
    }
  }
}

// Does a walkway keep clear of everything it doesn't belong to?
export function open(boxes, r, own = [], above = 4.6, below = 3.4) {
  const at = new V()
  for (let s = 0; s <= r.length; s += 1.5)
    for (const k of [-1, 0, 1]) {
      const p = r.at(s, k * r.reach(s))
      for (const b of around(boxes, p.x, p.z, 1)) {
        if (own.includes(b) || b.velocity) continue
        if (b.lo[1] > p.y + above || b.hi[1] < p.y - below) continue
        at.set(p.x, Math.max(b.lo[1], Math.min(b.hi[1], p.y)), p.z)
        if (press(b, at, 0.8).depth > 0) return false
      }
    }
  return true
}

// Footbridges leap from tower to tower wherever there is room, each with its
// own height, slope and bend. No two streets end up with the same skyline.
export function bridges(city, random) {
  const { boxes, towers } = city
  const list = []
  const homes = new Map()
  for (const b of towers) if (!b.lo[1] && !b.cluster) homes.set(b.slot, b)
  const door = (b, side, t, y) => {
    const [x, z, angle] = b.faces[side].at(t, 0)
    return { x, y, z, nx: Math.sin(angle), nz: Math.cos(angle) }
  }
  const pieces = (b) => b.parts ?? [b]
  function add(a, b, side, t0, t1, y0, y1, options) {
    const r = ribbon(between(door(a, side, t0, y0), door(b, (side + 2) % 4, t1, y1), { step: 1.6 }), {
      width: 5.2,
      kind: 'bridge',
      tier: y0 > 30 ? 2 : 1,
      thick: 0.96,
      ...options,
    })
    return open(boxes, r, [...pieces(a), ...pieces(b)]) ? r : null
  }
  const keep = (r) => {
    list.push({ ...r, label: 'FOOTBRIDGE' })
    boxes.push(...r.boxes)
  }
  // The first bridge over the avenue swells into a square in mid-air.
  keep(
    add(homes.get('-26,-78'), homes.get('26,-78'), 1, 0, 0, 21, 21, {
      half: (s, n) => 3.4 + 2.9 * Math.sin((Math.PI * s) / n) ** 2,
    })
  )
  const pairs = []
  for (const b of homes.values())
    for (const [side, du, dv] of [
      [0, 0, 52],
      [1, 52, 0],
    ]) {
      const o = homes.get(b.u + du + ',' + (b.v + dv))
      // Leave the opening view up the avenue alone.
      if (!o || (b.u === -26 && side === 1 && b.v < 0)) continue
      pairs.push([b, o, side, random()])
    }
  pairs.sort((a, b) => a[3] - b[3])
  const used = new Map()
  for (const [a, b, side] of pairs) {
    if (list.length > 27) break
    if ((used.get(a) ?? 0) > 1 || (used.get(b) ?? 0) > 1) continue
    const low = Math.min(a.hi[1], b.hi[1])
    for (let k = 0; k < 7; k++) {
      const reach = (o) => Math.max(0, o.faces[side].length / 2 - 4.4)
      const t0 = (random() * 2 - 1) * reach(a),
        t1 = (random() * 2 - 1) * reach(b)
      // Short blocks are crossed from roof to roof, tall ones from door to door.
      const roof = (o) => (o.podium || o.hi[1] < 46) && o.hi[1] > 8
      let y0 = 8 + random() * 34,
        y1 = y0 + (random() * 2 - 1) * 4.4
      if (roof(a)) y0 = a.hi[1]
      if (roof(b)) y1 = b.hi[1]
      if (roof(a) && !roof(b)) y1 = y0 + (random() * 2 - 1) * 3
      if (!roof(a) && roof(b)) y0 = y1 + (random() * 2 - 1) * 3
      if (Math.abs(y0 - y1) > 4.6 || Math.min(y0, y1) < 7.4 || Math.max(y0, y1) > Math.max(low - 6, 12))
        continue
      if (!roof(a) && y0 > a.hi[1] - 6) continue
      if (!roof(b) && y1 > b.hi[1] - 6) continue
      const r = add(a, b, side, t0, t1, y0, y1)
      if (!r) continue
      keep(r)
      used.set(a, (used.get(a) ?? 0) + 1)
      used.set(b, (used.get(b) ?? 0) + 1)
      break
    }
  }
  return list
}

// Long walks with a character of their own.
export function promenades(city, random) {
  const { boxes } = city,
    list = []
  const add = (points, options) => {
    const r = ribbon(points, options)
    list.push({ posts: [], ...r, label: options.label })
    boxes.push(...r.boxes)
    return list.at(-1)
  }
  // Slim columns wherever a long deck would otherwise float.
  function prop(r, every, lean = 0) {
    for (let s = every * 0.5; s < r.length; s += every) {
      const p = r.at(s, lean)
      if (p.y < 4.4) continue
      const under = [...around(boxes, p.x, p.z, 1)].some(
        (b) =>
          b.lo[1] < p.y - r.thick - 0.2 &&
          b.hi[1] > 0.3 &&
          press(b, new V(p.x, Math.min(b.hi[1], p.y - r.thick) - 0.1, p.z), 1.1).depth > 0
      )
      if (under) continue
      r.posts.push(p)
      boxes.push(drum(p.x, (p.y - r.thick) / 2, p.z, 0.4, p.y - r.thick, false))
    }
  }

  // The Halo spiral climbs a turn and three quarters round the circus.
  const halo = add(
    coil({
      x: circus.u,
      z: circus.v,
      from: 0.35,
      to: 0.35 + TAU * 1.85,
      y0: 0,
      y1: 25,
      r0: 36.5,
      r1: 27,
      flat: 1.7,
      step: 2.4,
    }),
    { width: 5.8, kind: 'garden', tier: 2, label: 'HALO SPIRAL' }
  )
  prop(halo, 14.5)

  // The High Line wanders down one street, over the avenue and the traffic. Both
  // ramps land between two junctions and leave the outer lanes free.
  const street = centre(true, 156)
  const stops = [],
    west = -93,
    east = 297
  for (let u = west; u <= east; u += 13) {
    const k = (u + 122) / 13
    const y = 8.6 + 2.6 * Math.sin(k * 0.61) + 1.4 * Math.sin(k * 0.27 + 2)
    const end = ease(Math.min(u - west, east - u) / 58)
    const p = lane(street, u, 3.1 * Math.sin(k * 0.83) * end * end)
    stops.push([p.x, y * end, p.z])
  }
  const line = add(through(stops, { step: 2.3 }), {
    kind: 'garden',
    tier: 2,
    label: 'HIGH LINE',
    half: (s, length) =>
      Math.min(
        3.3 + 1.1 * Math.sin(s * 0.071) + 0.6 * Math.sin(s * 0.029 + 1),
        3 + 2 * ease((Math.min(s, length - s) - 16) / 30)
      ),
  })
  for (let u = -96; u <= 282; u += 8.6) {
    const cross = Math.abs(((((u + 26) % 52) + 52) % 52) - 26)
    const p = lane(street, u, 0),
      under = line.near(p.x, p.z)
    if (cross < 11 || under.y < 5.2 || under.d > line.reach(under.s) - 0.5) continue
    line.posts.push({ x: p.x, y: under.y, z: p.z })
    boxes.push(drum(p.x, (under.y - 1) / 2, p.z, 0.4, under.y - 1, false))
  }

  // Timber footbridges arch over the water from one quay to the other.
  const canal = centre(true, 104)
  for (const [i, u] of [-234, -130, -78, 26, 130, 234].entries()) {
    const flip = i % 2 ? 1 : -1
    const shape = [
      [-12.6, -7.4, 0],
      [-8.6, -6.2, 0.25],
      [-3.4, -2.6, 1.5],
      [3.4, 2.6, 1.5],
      [8.6, 6.2, 0.25],
      [12.6, 7.4, 0],
    ].map(([along, side, y]) => {
      const p = lane(canal, u + along, side * flip)
      return [p.x, y, p.z]
    })
    add(through(shape, { step: 1.3 }), {
      width: 3.1,
      kind: 'timber',
      tier: 0,
      thick: 0.42,
      label: 'CANAL WALK',
    })
  }
  return list
}

// A pair of clear flanks either side of a lot's middle, for things that stand on it.
export const stands = (b, x, z) => inside(b.ring, ...spot(b, x, z))
