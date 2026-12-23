import { drum, solid, turned } from './motion.js'
import { spot } from './lots.js'
import { arcades, runs } from './network.js'
import { at, depth, facing, levels } from './levels.js'
import { between, chain, path, ribbon } from './ribbons.js'
import { TAU, coil, wave } from './walks.js'

export const opening = 12
export const clearance = 9

// A solid measured in a block's own frame, exact where the block is unturned.
function piece(b, lx, y, lz, w, h, d, attach = true) {
  const [x, z] = spot(b, lx, lz)
  return b.turn ? turned(x, y, z, w, h, d, b.turn, attach) : solid(x, y, z, w, h, d, attach)
}
// Subdivide each pierced tower into solid structural pieces. Gameplay rays,
// wall runs, crowd occlusion, camera and visible facade all share these pieces.
// Keeping the original envelope separately preserves its roof and window grid.
function carve(b) {
  const parts = []
  function slab(y, top, w = b.lw, d = b.ld, x = 0, z = 0) {
    if (top <= y) return
    const part = piece(b, x, (y + top) / 2, z, w, top - y, d)
    parts.push(Object.assign(part, { lw: w, ld: d, lx: x, lz: z }))
  }
  let floor = b.lo[1]
  for (const p of b.passages.sort((a, b) => a.y - b.y)) {
    if (p.y < floor || p.y + clearance > b.hi[1] - 1)
      throw Error('Passage out of bounds at ' + [b.slot, p.y, b.hi[1]])
    slab(floor, p.y)
    const across = p.axis ? b.ld : b.lw
    const side = (across - opening) * 0.5
    floor = p.y + clearance
    for (const s of [-1, 1]) {
      const offset = s * (opening + side) * 0.5
      slab(p.y, floor, p.axis ? b.lw : side, p.axis ? side : b.ld, p.axis ? 0 : offset, p.axis ? offset : 0)
    }
  }
  slab(floor, b.hi[1])
  // Only the underside directly over a cutout is a short ceiling anchor.
  for (const p of b.passages) parts.find((part) => Math.abs(part.lo[1] - p.y - clearance) < 1e-6).passage = p
  b.parts = parts
}

export function skyways(city, markets, crossings) {
  const { towers, boxes, plazas } = city
  const lots = new Map(towers.filter((b) => !b.lo[1]).map((b) => [b.slot, b]))
  const passages = [],
    links = [],
    routes = []
  // Axis 1 runs along the block's own x, axis 0 along its z.
  function bore(b, axis, tier) {
    const old = b.passages?.find((p) => p.tier === tier && p.axis === axis)
    if (old) return old
    const f = facing(b, axis ? 1 : 0)
    const p = {
      x: b.x,
      z: b.z,
      dx: f.s,
      dz: f.c,
      axis,
      y: b.floors[tier],
      tier,
      length: axis ? b.lw : b.ld,
      id: passages.length,
      slot: b.slot,
    }
    ;(b.passages ??= []).push(p)
    passages.push(p)
    if (b.marketId !== undefined && b.marketSide % 2 === axis)
      markets[b.marketId * levels.length + tier].gate = p
    return p
  }
  // Where a route leaves one side of a block: the terrace edge, or the doorway.
  function door(b, side, tier) {
    const f = facing(b, side)
    if (b.marketSide === side) {
      const m = markets[b.marketId * levels.length + tier]
      m.connected = true
      const [x, z] = at(m, 0, depth)
      return { x, z, y: b.floors[tier], nx: f.s, nz: f.c, terrace: true }
    }
    const [x, z] = spot(b, (f.ns * b.lw) / 2, (f.nc * b.ld) / 2)
    return { x, z, y: b.floors[tier], nx: f.s, nz: f.c }
  }
  const inner = (d, by) => ({ x: d.x - d.nx * by, y: d.y, z: d.z - d.nz * by })
  function link(points, tier, options = {}) {
    const r = ribbon(points, { width: 7.6, tier, thick: 1.06, ...options })
    links.push(r)
    boxes.push(...r.boxes)
    return r
  }

  // Paths across a square meet on a ring around its tree, each at its own
  // height. In the second square that ring is the last turn of a ramp that
  // winds all the way up from the pavement.
  const hubs = plazas
    .slice(0, 2)
    .map((p, i) => ({ ...p, tier: i + 1, reach: i ? 11.4 : p.half - 3.4, docks: new Map() }))
  const angle = (hub, d) => Math.atan2(d.x - hub.x, d.z - hub.z)
  const joints = []

  // Build a thoroughfare from block to block. Only bridge the unoccupied
  // parts of each street, including the gaps between decks.
  for (const [tier, u, v, eu, ev] of runs) {
    const axis = Number(u !== eu),
      side = axis ? 1 : 0
    const nodes = []
    for (let k = 0; k <= Math.abs(eu - u) + Math.abs(ev - v); k += 52) {
      const b = lots.get([u + (axis ? k : 0), v + (axis ? 0 : k)].join())
      if (b?.floors) nodes.push(b)
    }
    const legs = []
    for (const [i, b] of nodes.entries()) {
      const first = !i && b.marketSide === side,
        last = i === nodes.length - 1 && b.marketSide === side + 2
      if (!first && !last) bore(b, axis, tier)
      const back = door(b, side + 2, tier),
        front = door(b, side, tier)
      if (i) {
        const from = legs.at(-1).front
        const shared = crossings.find(
          (c) => c.tier === tier && c.a === nodes[i - 1].marketId && c.b === b.marketId
        )
        const far = nodes[i - 1]
        const hub = hubs.find((h) => Math.abs(far.u + b.u - 2 * h.u) + Math.abs(far.v + b.v - 2 * h.v) < 1)
        if (shared) legs.push({ points: shared.bridge.list })
        else if (hub) {
          if (hub.tier !== tier) throw Error('No ring for this route at ' + hub.slot)
          for (const d of [from, back]) hub.docks.set(angle(hub, d), d)
          legs.push({ from, to: back, tier, hub })
        } else legs.push({ points: link(between(from, back), tier).list })
      }
      const start = first || (!i && back.terrace) ? inner(first ? front : back, 3.2) : null
      legs.push({ b, front, back, first, last, start })
    }
    joints.push({ tier, legs })
  }
  // Lay out each ring once every path that joins it is known.
  for (const hub of hubs) {
    const angles = [...hub.docks.keys()].sort((a, b) => a - b)
    const mean = [...hub.docks.values()].reduce((n, d) => n + d.y, 0) / angles.length
    const { x, z, reach } = hub
    if (hub.tier === 1) {
      const heights = angles.map((k) => (hub.docks.get(k).y + mean) / 2)
      hub.height = (a) => wave(angles, heights, a)
      const points = Array.from({ length: 41 }, (_, i) => {
        const a = ((i % 40) / 40) * TAU
        return { x: x + Math.sin(a) * reach, y: hub.height(a), z: z + Math.cos(a) * reach }
      })
      hub.ring = link(points, 1, { width: 5.4, closed: true, kind: 'plaza' })
    } else {
      // Level for just over half a turn, on the side that faces the avenue.
      hub.height = () => mean
      const top = Math.min(...angles) - 0.42,
        flat = Math.max(...angles) + 0.42 - top
      const turns = 3.75 * TAU
      hub.ring = link(
        coil({ x, z, from: top + flat + turns, to: top, y0: 0, y1: mean, r0: reach, flat }),
        2,
        { width: 4.6, kind: 'coil', thick: 0.62, label: 'CORKSCREW' }
      )
      // Six columns stand just clear of the outer edge and carry every turn.
      hub.ring.posts = Array.from({ length: 6 }, (_, i) => {
        const a = ((i + 0.5) / 6) * TAU,
          r = reach + 2.76
        const post = { x: x + Math.sin(a) * r, y: mean - 0.6, z: z + Math.cos(a) * r, tall: true }
        boxes.push(drum(post.x, post.y / 2, post.z, 0.36, post.y, false))
        return post
      })
    }
  }
  const spoke = (hub, d) => {
    const a = angle(hub, d),
      r = hub.reach + hub.ring.width / 2 - 0.6
    const end = { x: hub.x + Math.sin(a) * r, y: hub.height(a), z: hub.z + Math.cos(a) * r }
    return { a, r: link(between(d, { ...end, nx: Math.sin(a), nz: Math.cos(a) }), hub.tier) }
  }
  for (const { tier, legs } of joints) {
    const parts = []
    for (const [i, leg] of legs.entries()) {
      if (leg.hub) {
        const { hub } = leg
        const one = spoke(hub, leg.from),
          two = spoke(hub, leg.to)
        // Walk the shorter way round, or the level side of the ramp.
        let turn = Math.atan2(Math.sin(two.a - one.a), Math.cos(two.a - one.a))
        if (hub.tier === 2) turn = two.a - one.a
        // Leave out the corners at both ends, so the crowd rounds them.
        const arc = Array.from({ length: 13 }, (_, k) => {
          const a = one.a + (turn * (k + 1)) / 14
          return { x: hub.x + Math.sin(a) * hub.reach, y: hub.height(a), z: hub.z + Math.cos(a) * hub.reach }
        })
        parts.push(one.r.list.slice(0, -1), arc, two.r.list.slice(0, -1).reverse())
      } else if (leg.points) parts.push(leg.points)
      else {
        const a = leg.start ?? (i ? leg.back : inner(leg.back, 3.2))
        const b = leg.last ? inner(leg.back, 3.2) : i === legs.length - 1 ? inner(leg.front, 3.2) : leg.front
        parts.push(leg.first ? [a, b] : leg.last ? [a, b] : [a, { x: leg.b.x, y: a.y, z: leg.b.z }, b])
      }
    }
    routes.push({ ...chain(...parts), tier })
  }

  // Street arcades stay inside their lot, keeping pedestrians off the roadway.
  for (const [u, v, axis] of arcades) {
    const p = bore(lots.get([u, v].join()), axis, 0)
    const d = p.length / 2 - 1
    routes.push({
      ...path([-1, 0, 1].map((k) => ({ x: p.x + k * d * p.dx, y: 0, z: p.z + k * d * p.dz }))),
      tier: 0,
    })
  }
  for (const b of towers) {
    if (!b.passages) continue
    carve(b)
    boxes.splice(boxes.indexOf(b), 1, ...b.parts)
  }
  const walls = towers.flatMap((b) => b.parts ?? [b])
  return { passages, links, routes, walls, hubs }
}

export function promenade(city, p) {
  for (const b of city.passages) {
    if (p.y < b.y || p.y > b.y + clearance) continue
    const dx = p.x - b.x,
      dz = p.z - b.z
    if (Math.abs(dx * b.dx + dz * b.dz) <= b.length * 0.5 && Math.abs(dx * b.dz - dz * b.dx) <= opening * 0.5)
      return { tier: b.tier, label: 'PASSAGE', y: b.y }
  }
  for (const r of city.ribbons) {
    const [x0, z0, x1, z1] = r.box
    if (p.x < x0 - 6 || p.x > x1 + 6 || p.z < z0 - 6 || p.z > z1 + 6) continue
    const at = r.near(p.x, p.z, p.y - 1)
    // A walkway stops at its ends, where a terrace or a doorway takes over.
    if (!r.closed && (at.s < 0.01 || at.s > r.length - 0.01)) {
      const end = r.list.at(at.s < 0.01 ? 0 : -1)
      if (Math.abs((p.x - end.x) * end.tx + (p.z - end.z) * end.tz) > 0.1) continue
    }
    // Carry the route label through an airborne crossing at passage height.
    if (at.d <= r.reach(at.s) && p.y > at.y && p.y < at.y + clearance)
      return { tier: r.tier, label: r.label ?? 'BRIDGE', y: at.y, own: !!r.label }
  }
  return null
}
