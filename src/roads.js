import { CubicBezierCurve3, Vector3 as V } from 'three'
import { around, deck, drum, press } from './motion.js'
import { centre, lane } from './plan.js'
import { path, ribbon } from './ribbons.js'

// Raised roads. Each one is a closed circuit for cars in both directions. It runs
// at street level across two junctions, climbs to the height of the first
// walkways, climbs again to the height of the upper ones, and comes back down.
// The heights were fitted between the footbridges, rails and terraces that were
// there first, and tests/roads.test.js holds every metre of that clearance.
export const HALF = 3.45
export const SIDE = 1.85
const thick = 0.9,
  // Plan metres before a crossing where a corner begins.
  bend = 18,
  // Below this there is no room to walk or drive under a ramp, so it is solid.
  solid = 2.5

// `start` is the middle of the stretch at street level, between two junctions.
// `rise` lists [metres from there, height]. Negative distances count from the end.
export const circuits = [
  {
    label: 'WEST LOOP',
    start: [-130, 52],
    turns: [
      [-52, 52],
      [-52, -104],
      [-260, -104],
      [-260, 52],
    ],
    rise: [
      [39, 0],
      [96, 8.2],
      [109, 8.2],
      [246, 29.6],
      [394, 29.6],
      [532, 8.6],
      [-104, 8.6],
      [-39, 0],
    ],
  },
  {
    label: 'EAST LOOP',
    start: [130, 52],
    turns: [
      [52, 52],
      [52, -104],
      [260, -104],
      [260, 52],
    ],
    rise: [
      [39, 0],
      [97, 8.4],
      [140, 8.4],
      [272, 27],
      [408, 27],
      [528, 14],
      [560, 14],
      [-39, 0],
    ],
  },
  {
    label: 'SOUTH LOOP',
    start: [26, 260],
    turns: [
      [-104, 260],
      [-104, 52],
      [104, 52],
      [104, 260],
    ],
    rise: [
      [39, 0],
      [97, 8.4],
      [165, 8.4],
      [300, 27.5],
      [540, 27.5],
      [652, 11.5],
      [668, 11.5],
      [-64, 3.6],
      [-39, 0],
    ],
  },
]
// Streets whose middle lanes give way to a ramp, or to the foot of the High Line.
export const taken = (across, line) => across && [52, 156, 260].includes(line)

// Straight grades between the levels, rounded off over `soft` metres each way.
const soft = 4
function climb(rise, s) {
  const level = (s) => {
    let i = 0
    while (i < rise.length - 2 && rise[i + 1][0] <= s) i++
    const [s0, y0] = rise[i],
      [s1, y1] = rise[i + 1]
    return y0 + (y1 - y0) * Math.max(0, Math.min(1, (s - s0) / (s1 - s0)))
  }
  let sum = 0
  for (let k = -3.5; k <= 3.5; k++) sum += level(s + (k * soft) / 3.5) / 8
  return sum
}

function survey({ start, turns, rise }) {
  const points = [],
    nodes = [start, ...turns, start]
  // Which street joins two corners, and the point a given way along it.
  const legs = nodes.slice(1).map((to, i) => {
    const from = nodes[i],
      across = from[1] === to[1]
    const a = from[across ? 0 : 1],
      b = to[across ? 0 : 1]
    return { across, line: from[across ? 1 : 0], a, b, way: Math.sign(b - a) }
  })
  const on = (leg, t) => {
    const p = lane(centre(leg.across, leg.line), t, 0, {})
    return { x: p.x, z: p.z, tx: p.tx * leg.way, tz: p.tz * leg.way }
  }
  for (const [i, leg] of legs.entries()) {
    const from = leg.a + (i ? bend * leg.way : 0),
      to = leg.b - (i < legs.length - 1 ? bend * leg.way : 0)
    const count = Math.round(Math.abs(to - from) / 2.2)
    for (let k = 0; k <= count; k++) points.push(on(leg, from + ((to - from) * k) / count))
    const next = legs[i + 1]
    if (!next) continue
    const p = on(leg, to),
      q = on(next, next.a + bend * next.way)
    const k = (Math.hypot(q.x - p.x, q.z - p.z) / Math.SQRT2) * 0.5523
    const arc = new CubicBezierCurve3(
      new V(p.x, 0, p.z),
      new V(p.x + p.tx * k, 0, p.z + p.tz * k),
      new V(q.x - q.tx * k, 0, q.z - q.tz * k),
      new V(q.x, 0, q.z)
    ).getSpacedPoints(14)
    for (const c of arc.slice(1, -1)) points.push({ x: c.x, z: c.z, corner: true })
  }
  const flat = path(
    points.map((p) => ({ ...p, y: 0 })),
    true
  )
  const { length } = flat,
    levels = rise.map(([s, y]) => [s < 0 ? length + s : s, y])
  const list = flat.list.map(({ x, z, tx, tz, s }, i) => ({
    x,
    y: climb(levels, s),
    z,
    tx,
    tz,
    corner: !!points[i].corner,
  }))
  return { loop: path(list, true), list, foot: levels[0][0] - soft, end: levels.at(-1)[0] + soft }
}

export function roads(city) {
  const { boxes } = city
  const built = circuits.map((circuit, id) => {
    const { loop, list, foot, end } = survey(circuit)
    const raised = list.filter((_, i) => loop.list[i].s > foot - 2.3 && loop.list[i].s < end + 2.3)
    const r = ribbon(raised, { width: HALF * 2, tier: id, kind: 'road', thick })
    // Under the low end of a ramp the deck reaches down to the street.
    r.boxes = []
    for (let i = 1; i < r.list.length; i++) {
      const y0 = r.list[i - 1].y,
        y1 = r.list[i].y
      if (!y0 && !y1) continue
      r.boxes.push(
        deck(r.edges[i - 1], r.edges[i], y0, y1, Math.min(y0, y1) < solid ? Math.max(y0, y1) + 0.1 : thick)
      )
    }
    const [u, v] = circuit.start
    return {
      ...r,
      id,
      label: circuit.label,
      loop,
      posts: [],
      solid,
      junctions: [-26, 26].map((d) => [u + d, v]),
    }
  })
  for (const r of built) boxes.push(...r.boxes)

  // Columns stand on the median of the street below, clear of the crossings, the
  // lanes of any road underneath and everything else that was there first.
  const at = new V(),
    posts = []
  const crossing = (t) => Math.abs(((((t + 26) % 52) + 52) % 52) - 26)
  for (const [n, r] of built.entries()) {
    const { turns, start } = circuits[n]
    const nodes = [start, ...turns, start]
    for (let i = 1; i < nodes.length; i++) {
      const [a, b] = [nodes[i - 1], nodes[i]],
        across = a[1] === b[1]
      const street = centre(across, a[across ? 1 : 0])
      const [from, to] = [a[across ? 0 : 1], b[across ? 0 : 1]].sort((p, q) => p - q)
      for (let t = Math.ceil(from / 17.333) * 17.333; t <= to; t += 17.333) {
        if (crossing(t) < 8.6) continue
        const p = lane(street, t, 0, {}),
          over = r.near(p.x, p.z),
          top = over.y - thick
        if (over.d > 0.4 || top < solid) continue
        const lanes = built.some((o) => {
          if (o === r) return false
          const d = o.near(p.x, p.z)
          // On the middle line of a street a column harms nobody. On a ramp it would.
          return d.d < HALF + 0.6 && d.y < top && (d.d > 0.2 || d.y > 0.2)
        })
        at.set(p.x, 0, p.z)
        const busy = [...around(boxes, p.x, p.z, 1)].some((b) => {
          if (b.velocity || b.lo[1] > top || built.some((o) => o.boxes.includes(b))) return false
          at.y = Math.max(b.lo[1], Math.min(b.hi[1], top / 2))
          return press(b, at, 0.9).depth > 0
        })
        if (lanes || busy) continue
        posts.push(drum(p.x, top / 2, p.z, 0.45, top, false))
        r.posts.push({ x: p.x, y: over.y, z: p.z })
      }
    }
  }
  boxes.push(...posts)
  return built
}
