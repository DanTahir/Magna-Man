import { solid, turned } from './motion.js'
import { spot } from './lots.js'
import { pairs, stacks, steps } from './network.js'
import { skyways } from './skyways.js'
import { between, ribbon } from './ribbons.js'
import { verge } from './ground.js'

// Shops, pedestrians, lift stops and physical landing surfaces use the same local
// frame. U follows the facade to the right, V measures distance out from it.
// The heights here are typical. Every block sets its own.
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
  // Blocks that never turned keep exact axis-aligned solids.
  if (Number.isInteger(m.s) && Number.isInteger(m.c))
    return solid(x, y, z, m.s ? d : w, h, m.s ? w : d, false)
  return turned(x, y, z, w, h, d, m.angle, false)
}
export function locate(markets, p) {
  for (const m of markets) {
    if (Math.abs(p.y - m.y - 1) > 0.16) continue
    const x = p.x - m.x,
      z = p.z - m.z
    if (Math.abs(x) + Math.abs(z) > 40) continue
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
  return { x, z, y: m.floors[tier] + 1, yaw: -m.angle - Math.PI / 2 }
}
// A frame facing out of one side of a block, exact where the block is unturned.
export function facing(b, side) {
  const a = (side * Math.PI) / 2,
    s = Math.round(Math.sin(a)),
    c = Math.round(Math.cos(a))
  const turned = !!b.turn
  return {
    angle: a + (b.turn ?? 0),
    s: turned ? Math.sin(a + b.turn) : s,
    c: turned ? Math.cos(a + b.turn) : c,
    ns: s,
    nc: c,
  }
}

export function commerce(city) {
  const { towers, boxes, plazas, lots } = city
  const markets = [],
    crossings = []
  const homes = new Map(towers.filter((b) => !b.lo[1]).map((b) => [b.slot, b]))
  function stack(u, v, side) {
    const b = homes.get(u + ',' + v)
    if (!b?.floors || b.marketSide !== undefined) throw Error('Invalid market lot ' + [u, v])
    const f = facing(b, side)
    const width = side % 2 ? b.ld : b.lw
    const [x, z] = spot(b, (f.ns * b.lw) / 2, (f.nc * b.ld) / 2)
    b.marketSide = side
    b.marketId = markets.length / levels.length
    const front = {
      x,
      z,
      width,
      angle: f.angle,
      s: f.s,
      c: f.c,
      lift: width / 2 - 1.88,
      id: b.marketId,
      floors: b.floors,
      side,
      slot: b.slot,
    }
    for (const tier of levels.keys()) {
      const m = { ...front, y: b.floors[tier], tier }
      if (tier) {
        m.deck = footprint(m, 0, depth / 2, m.y - 0.54, width, depth, 1.08)
        boxes.push(m.deck)
      }
      markets.push(m)
    }
    return front
  }

  // Two facing arcades share a bridge at one of their upper levels.
  // Leave gaps at the other heights for gliding between the terraces.
  const lip = (m, tier) => {
    const [x, z] = at(m, 0, depth)
    return { x, z, y: m.floors[tier], nx: m.s, nz: m.c }
  }
  function pair(u, v, side, tier) {
    const a = stack(u, v, side)
    const b = stack(u + steps[side][0] * 52, v + steps[side][1] * 52, (side + 2) % 4)
    const bridge = ribbon(between(lip(a, tier), lip(b, tier), { step: 1.2 }), {
      width: 5.6,
      tier,
      kind: 'crossing',
      thick: 0.74,
    })
    boxes.push(...bridge.boxes)
    crossings.push({ a: a.id, b: b.id, tier, bridge, span: bridge.length })
  }
  for (const [i, p] of pairs.entries()) if (!i) pair(...p)
  for (const s of stacks) stack(...s)
  for (const [i, p] of pairs.entries()) if (i) pair(...p)
  const network = skyways(city, markets, crossings)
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
    // Thin enough to stand on a kiosk below without being shoved through the window.
    for (const [a, b] of spans) boxes.push(footprint(m, (a + b) / 2, 0.75, m.y + 4.92, b - a, 1.5, 0.18))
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
    if (tier === 0) {
      // Only where the pavement leaves room to walk past.
      if ([0.5, 3.2].every((u) => verge(...at(m, -edge + u, 1.7)) > 8.1)) stand(m, -edge + 1.84, 0.95, 0, 0)
    } else if (tier === 1) {
      stand(m, -edge + 4, 5.96, 1)
      if (id % 2) stand(m, edge - 4.7, 5.96, 1)
    } else {
      plant(m, -edge + 3.1, 6, 0.83 + (id % 4) * 0.046)
      if (id !== 0 && id % 3 !== 1) plant(m, edge - 4.5, 6, 0.72)
      else if (id !== 0) stand(m, edge - 5, 6, 2)
    }
  }
  for (const [i, p] of plazas.entries()) {
    const rim = Math.min(13, p.half - 2)
    for (let j = 0; j < 4; j++) {
      const m = { ...facing(p, j), x: p.x, z: p.z, y: 0, tier: i }
      if (!j) plant(m, 0, 0, 1.8)
      if (p.open) continue
      plant(m, rim, rim, 1.06)
      boxes.push(footprint(m, 0, 4.82, 0.27, 3.8, 0.82, 0.54))
      for (const s of [-1, 1]) stand(m, s * 5, rim + 0.36, (i + j + Number(s > 0)) % 3)
    }
  }
  return { markets, crossings, props, lots, ...network }
}
