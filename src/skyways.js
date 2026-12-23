import { solid } from './motion.js'

export const opening = 12
export const clearance = 9

// Subdivide each pierced tower into solid structural pieces. Gameplay rays,
// wall runs, crowd occlusion, camera and visible facade all share these pieces.
// Keeping the original envelope separately preserves its roof and window grid.
function carve(b) {
  const parts = []
  function slab(y, top, w = b.w, d = b.d, x = b.x, z = b.z) {
    if (top > y) parts.push(solid(x, (y + top) / 2, z, w, top - y, d))
  }
  let floor = b.lo[1]
  for (const p of b.passages.sort((a, b) => a.y - b.y)) {
    if (p.y < floor || p.y + clearance > b.hi[1] - 1)
      throw Error('Passage out of bounds at ' + [b.x, b.z, p.y])
    slab(floor, p.y)
    const across = p.dx ? b.d : b.w
    const side = (across - opening) * 0.5
    floor = p.y + clearance
    for (const s of [-1, 1]) {
      const offset = s * (opening + side) * 0.5
      slab(p.y, floor, p.dx ? b.w : side, p.dx ? side : b.d, b.x + p.dz * offset, b.z - p.dx * offset)
    }
  }
  slab(floor, b.hi[1])
  // Only the underside directly over a cutout is a short ceiling anchor.
  for (const p of b.passages) parts.find((part) => part.lo[1] === p.y + clearance).passage = p
  b.parts = parts
}

export function skyways(towers, boxes, markets, crossings, levels, depth) {
  const lots = new Map(towers.filter((b) => !b.lo[1]).map((b) => [[b.x, b.z].join(), b]))
  const passages = [],
    links = [],
    routes = []
  function bore(b, dx, dz, tier) {
    const p = { x: b.x, z: b.z, dx, dz, y: levels[tier].y, tier, length: dx ? b.w : b.d, id: passages.length }
    ;(b.passages ??= []).push(p)
    passages.push(p)
    if (b.marketId !== undefined && b.marketSide % 2 === dx) {
      markets[b.marketId * levels.length + tier].gate = p
    }
    return p
  }
  function segment(x, z, dx, dz, length, tier, width = 7.6, junction = false) {
    const y = levels[tier].y
    const box = solid(x, y - 0.53, z, dx ? length : width, 1.06, dx ? width : length, false)
    links.push({ x, z, dx, dz, length, tier, y, width, junction, box })
    boxes.push(box)
    if (junction)
      for (const s of [-1, 1])
        for (const t of [-1, 1])
          boxes.push(solid(x + s * 5.37, y + 1.11, z + t * 5.37, 2.46, 2.22, 2.46, false))
  }
  // Build a straight thoroughfare, measured along +X or +Z. Only bridge
  // the unoccupied parts of each street, including the gaps between decks.
  function run(tier, x, z, endX, endZ) {
    const dx = Number(x !== endX),
      dz = 1 - dx
    const size = endX - x + (endZ - z)
    const side = dx ? 1 : 0
    const y = levels[tier].y
    const nodes = []
    for (let u = 0; u <= size; u += 52) {
      const b = lots.get([x + dx * u, z + dz * u].join())
      if (!b) continue // Open plaza
      const half = (dx ? b.w : b.d) * 0.5
      const front = b.marketSide === side,
        back = b.marketSide === side + 2
      const entry = u === 0 && front,
        exit = u === size && back
      if (!entry && !exit) bore(b, dx, dz, tier)
      if (front || back) markets[b.marketId * levels.length + tier].connected = true
      nodes.push({ u, lo: u - half - (back ? depth : 0), hi: u + half + (front ? depth : 0), b })
    }
    const first = nodes[0],
      last = nodes.at(-1)
    const start = first.b.marketSide === side ? first.hi - 3.2 : first.lo + 3.2
    const end = last.b.marketSide === side + 2 ? last.lo + 3.2 : last.hi - 3.2
    routes.push({ x: x + dx * start, z: z + dz * start, dx, dz, length: end - start, tier, y })
    for (let i = 1; i < nodes.length; i++) {
      const left = nodes[i - 1],
        right = nodes[i]
      if (crossings.some((c) => c.tier === tier && c.a === left.b.marketId && c.b === right.b.marketId))
        continue
      const a = left.hi,
        b = right.lo
      function gap(from, to) {
        const u = (from + to) * 0.5
        segment(x + dx * u, z + dz * u, dx, dz, to - from, tier)
      }
      // East and south footpaths meet at an open four-way plaza above the trees.
      const center = dx ? 78 - x : 78 - z
      if (tier === 1 && (dx ? z : x) === 78 && center > a && center < b) {
        gap(a, center - 7)
        if (dx) segment(78, 78, 1, 0, 14, tier, 14, true)
        gap(center + 7, b)
      } else gap(a, b)
    }
  }
  // The two main routes share the starting lift and split at the central avenue.
  run(2, -130, 26, 234, 26)
  run(1, -130, 26, 26, 26)
  run(1, 26, -26, 182, -26)
  run(1, -26, 78, 130, 78)
  run(1, 78, 26, 78, 130)
  run(2, -78, -182, -78, 26)
  run(2, 234, 78, 234, 234)
  run(2, -26, 130, -26, 286)
  run(1, 26, 182, 182, 182)

  // Street arcades stay inside their lot, keeping pedestrians off the roadway.
  for (const [x, z, dx] of [
    [-26, 26, 1],
    [26, 26, 1],
    [78, -26, 1],
    [-78, -78, 0],
    [234, 130, 0],
  ]) {
    const p = bore(lots.get([x, z].join()), dx, 1 - dx, 0)
    const d = p.length / 2 - 1
    routes.push({ ...p, x: x - d * p.dx, z: z - d * p.dz, length: 2 * d })
  }
  for (const b of towers) {
    if (!b.passages) continue
    carve(b)
    boxes.splice(boxes.indexOf(b), 1, ...b.parts)
  }
  const walls = towers.flatMap((b) => b.parts ?? [b])
  return { passages, links, routes, walls }
}

export function promenade(city, p) {
  for (const b of city.passages) {
    if (p.y < b.y || p.y > b.y + clearance) continue
    const dx = p.x - b.x,
      dz = p.z - b.z
    if (Math.abs(dx * b.dx + dz * b.dz) <= b.length * 0.5 && Math.abs(dx * b.dz - dz * b.dx) <= opening * 0.5)
      return { tier: b.tier, label: 'PASSAGE' }
  }
  for (const spans of [city.links, city.crossings]) {
    for (const { tier, box, junction } of spans) {
      // Carry the route label through an airborne crossing at passage height.
      if (p.y < box.hi[1] || p.y > box.hi[1] + clearance) continue
      if (Math.abs(p.x - box.x) <= box.w * 0.5 && Math.abs(p.z - box.z) <= box.d * 0.5)
        return { tier, label: junction ? 'PLAZA' : 'BRIDGE' }
    }
  }
  return null
}
