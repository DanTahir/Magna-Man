import { skyways } from './skyways.js'
import { solid } from './motion.js'

// Shops, pedestrians, lift stops and physical landing surfaces use the same local
// frame. U follows the facade to the right, V measures distance out from it.
export const levels = [
  { name: 'Lantern Row', y: 0, tint: '#ff894f' },
  { name: 'Circuit Walk', y: 18, tint: '#5ce5ff' },
  { name: 'Canopy Gardens', y: 38, tint: '#91ffd0' },
]
export const depth = 7.3
export function at(m, u, v) {
  return [m.x + u * m.c + v * m.s, m.z - u * m.s + v * m.c]
}
export function footprint(m, u, v, y, w, d, h) {
  const [x, z] = at(m, u, v)
  return solid(x, y, z, m.s ? d : w, h, m.s ? w : d, false)
}
export function locate(markets, p) {
  for (const m of markets) {
    if (Math.abs(p.y - m.y - 1) > 0.16) continue
    const x = p.x - m.x,
      z = p.z - m.z
    const u = x * m.c - z * m.s,
      v = x * m.s + z * m.c
    if (Math.abs(u) <= m.width / 2 + 0.2 && v >= 0 && v <= (m.tier ? depth + 0.15 : 5.3))
      return { m, lift: Math.abs(u - m.lift) < 4.5 }
  }
  return null
}
// An optional same-floor lift exit lines up with the through route.
export function entrance(m) {
  if (!m.gate) return null
  const [x, z] = at(m, 0, m.tier ? depth - 0.22 : 3.32)
  return { x, z, y: m.y + 1, yaw: -m.angle, passage: true }
}

export function stop(m, tier) {
  const [x, z] = at(m, m.lift, 3.32)
  return { x, z, y: levels[tier].y + 1, yaw: -m.angle - Math.PI / 2 }
}

export function commerce(towers, boxes, plazas) {
  const markets = [],
    crossings = []
  const lots = new Map(towers.filter((b) => !b.lo[1]).map((b) => [[b.x, b.z].join(), b]))
  function stack(x, z, side) {
    const b = lots.get([x, z].join())
    if (!b || b.h < 45 || b.marketSide !== undefined) throw Error('Invalid market lot ' + [x, z])
    const angle = (side * Math.PI) / 2
    const c = Math.round(Math.cos(angle)),
      s = Math.round(Math.sin(angle))
    const width = s ? b.d : b.w
    b.marketSide = side
    b.marketId = markets.length / levels.length
    const front = {
      x: x + (s * b.w) / 2,
      z: z + (c * b.d) / 2,
      width,
      angle,
      s,
      c,
      lift: width / 2 - 1.88,
      id: b.marketId,
    }
    for (const [tier, { y }] of levels.entries()) {
      const m = { ...front, y, tier }

      if (tier) {
        m.deck = footprint(m, 0, depth / 2, y - 0.54, width, depth, 1.08)
        boxes.push(m.deck)
      }
      markets.push(m)
    }
    return front
  }

  // Two facing arcades share a bridge at one of their upper levels.
  // Leave gaps at the other heights for gliding between the terraces.
  function pair(x, z, side, tier) {
    const a = stack(x, z, side)
    const b = stack(x + a.s * 52, z + a.c * 52, (side + 2) % 4)
    const span = Math.hypot(b.x - a.x, b.z - a.z) - depth * 2
    const y = levels[tier].y
    const box = footprint(a, 0, depth + span / 2, y - 0.37, 5.6, span, 0.74)
    boxes.push(box)
    crossings.push({ a: a.id, b: b.id, tier, box, span })
  }
  // Keep the launch corridor and the three encounters unobstructed.
  pair(-26, 26, 1, 2)
  stack(26, -26, 3)
  stack(-26, -78, 2)
  stack(26, -78, 2)
  pair(78, -26, 1, 1)
  stack(-78, 26, 2)
  stack(-26, 78, 1)
  stack(130, 78, 3)
  stack(78, 130, 2)
  pair(26, -182, 1, 1)
  pair(26, -234, 2, 2)
  pair(182, -130, 0, 2)
  pair(234, 26, 3, 1)
  pair(234, 78, 0, 2)
  pair(26, 182, 1, 1)
  pair(-26, 182, 0, 2)
  pair(-130, 130, 0, 1)
  pair(-234, -78, 3, 2)
  pair(-234, 234, 1, 1)
  pair(-78, -234, 0, 2)
  stack(182, 234, 2)
  stack(286, -234, 3)
  stack(-286, 78, 1)
  stack(-78, 286, 2)
  stack(-130, 26, 1)
  stack(182, -26, 3)
  stack(78, 26, 0)
  stack(234, 234, 2)
  stack(-26, 130, 0)
  stack(-26, 286, 2)
  stack(182, 182, 3)
  const network = skyways(towers, boxes, markets, crossings, levels, depth)
  for (const m of markets) {
    // Don't leave invisible glass or awnings across an arcade.
    const edge = m.width / 2
    const spans = m.gate
      ? [
          [-edge, -7],
          [7, edge - 3.76],
        ]
      : [[-edge, edge - 3.76]]
    m.shopSpans = spans
    for (const [a, b] of spans) boxes.push(footprint(m, (a + b) / 2, 0.75, m.y + 4.74, b - a, 1.5, 0.54))
  }
  const props = []
  function prop(m, name, u, v, w, d, h, turn = 0, k = 1) {
    const [x, z] = at(m, u, v)
    props.push({ name, x, z, y: m.y, angle: m.angle + turn, k })
    boxes.push(footprint(m, u, v, m.y + h / 2, w, d, h))
  }
  function plant(m, u, v, k) {
    prop(m, 'Sakura', u, v, 1.34 * k, 1.34 * k, 1.32 * k, k * 71, k)
  }
  function stand(m, u, v, index, turn = Math.PI) {
    prop(m, 'Stand' + index, u, v, 2.68, 1.46, [2.82, 2.31, 2.83][index], turn)
  }

  // Leave the central 2.3..4.8 m pedestrian strip and both bridge
  // approaches free. These contacts also work in headless physics tests.
  for (const m of markets) {
    const { id, tier } = m,
      edge = m.width / 2
    if (tier === 0) stand(m, -edge + 1.84, 0.95, 0, 0)
    else if (tier === 1) {
      stand(m, -edge + 4, 5.96, 1)
      if (id % 2) stand(m, edge - 4.7, 5.96, 1)
    } else {
      plant(m, -edge + 3.1, 6, 0.83 + (id % 4) * 0.046)
      if (id !== 0 && id % 3 !== 1) plant(m, edge - 4.5, 6, 0.72)
      else if (id !== 0) stand(m, edge - 5, 6, 2)
    }
  }
  for (const [i, p] of plazas.entries()) {
    const m = { ...p, y: 0, tier: i, angle: 0, s: 0, c: 1 }
    plant(m, 0, 0, 1.8)
    for (let j = 0; j < 4; j++) {
      m.angle = (j * Math.PI) / 2
      m.s = Math.round(Math.sin(m.angle))
      m.c = Math.round(Math.cos(m.angle))
      plant(m, 13, 13, 1.06)
      boxes.push(footprint(m, 0, 4.82, 0.27, 3.8, 0.82, 0.54))
      for (const s of [-1, 1]) stand(m, s * 5, 13.36, (i + j + Number(s > 0)) % 3)
    }
  }
  return { markets, crossings, props, ...network }
}
