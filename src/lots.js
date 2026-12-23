import { prism, solid, turned } from './motion.js'
import { PITCH, frame, girth, warp } from './plan.js'

// A lot is one block of the plan. Its walls stand a fixed distance back from
// the middle of each street, so they follow every curve. Sides are numbered as
// on the shop fronts: 0 faces +v, 1 faces +u, 2 faces -v and 3 faces -u.
const HALF = PITCH / 2
const normals = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
]
// Distance in plan units from the street line to a wall \`back\` metres away.
function setback(u, v, side, t, back) {
  const [nu, nv] = normals[side],
    k = side % 2 ? 0 : 1
  let d = back
  for (let i = 0; i < 3; i++) {
    const r = HALF - d / 2
    d = back / Math.max(0.3, girth(u + nu * r + (nu ? 0 : t), v + nv * r + (nv ? 0 : t))[k])
  }
  return Math.min(HALF - 2, d)
}

// The outline in the world, running round the block in order of side 0, 1, 2, 3.
// Each entry keeps the side it belongs to. Corners can be cut off for doorways.
export function outline(u, v, back = 9.2, { step = 3, chamfer = 0, keep } = {}) {
  const at = (side, t) => HALF - setback(u, v, side, t, typeof back === 'number' ? back : back[side])
  const corners = normals.map((_, i) => {
    // Where wall i meets wall i + 1, found by walking along both in turn.
    const next = (i + 1) % 4
    let a = 16,
      b = 16
    const pos = () => [normals[i][0] * a + normals[next][0] * b, normals[i][1] * a + normals[next][1] * b]
    for (let k = 0; k < 4; k++) {
      const [du, dv] = pos()
      a = at(i, i % 2 ? dv : du)
      b = at(next, next % 2 ? dv : du)
    }
    return pos()
  })
  const plan = []
  for (let side = 0; side < 4; side++) {
    const from = corners[(side + 3) % 4],
      to = corners[side]
    const axis = side % 2,
      a = from[axis],
      b = to[axis]
    const count = Math.max(2, Math.ceil(Math.abs(b - a) / step))
    const cut = Math.min(chamfer, Math.abs(b - a) / 4) * Math.sign(b - a)
    for (let i = 0; i <= count; i++) {
      const t = a + cut + ((b - a - 2 * cut) * i) / count
      const r = at(side, t)
      plan.push({ du: axis ? normals[side][0] * r : t, dv: axis ? t : normals[side][1] * r, side })
    }
  }
  const points = (keep ? clip(plan, keep) : plan).map((p) => {
    const [x, z] = warp(u + p.du, v + p.dv)
    return { x, z, side: p.side }
  })
  // Drop doubled corner points, and leave the marker of the wall that follows.
  return points.filter((p, i) => {
    const q = points[(i + 1) % points.length]
    return Math.hypot(p.x - q.x, p.z - q.z) > 0.05
  })
}
// Keep the part of an outline where a * du + b * dv > c. The new wall is side 4.
function clip(points, [a, b, c]) {
  const out = [],
    value = (p) => a * p.du + b * p.dv - c
  points.forEach((p, i) => {
    const q = points[(i + 1) % points.length],
      s = value(p),
      t = value(q)
    if (s >= 0) out.push(p)
    if (s >= 0 !== t >= 0) {
      const k = s / (s - t)
      out.push({ du: p.du + (q.du - p.du) * k, dv: p.dv + (q.dv - p.dv) * k, side: s >= 0 ? 4 : p.side })
    }
  })
  return out
}

// The same cut for a finished outline: keep the side where nx * x + nz * z > c.
export function slice(ring, nx, nz, c, side = 4) {
  const out = [],
    value = (p) => nx * p.x + nz * p.z - c
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length],
      s = value(p),
      t = value(q)
    if (s >= 0) out.push(p)
    if (s >= 0 !== t >= 0) {
      const k = s / (s - t)
      out.push({ x: p.x + (q.x - p.x) * k, z: p.z + (q.z - p.z) * k, side: s >= 0 ? side : p.side })
    }
  })
  return out.filter((p, i) => {
    const q = out[(i + 1) % out.length]
    return Math.hypot(p.x - q.x, p.z - q.z) > 0.05
  })
}

export function centroid(ring) {
  let area = 0,
    x = 0,
    z = 0
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length],
      k = p.x * q.z - q.x * p.z
    area += k
    x += (p.x + q.x) * k
    z += (p.z + q.z) * k
  })
  return [x / (3 * area), z / (3 * area), Math.abs(area) / 2]
}
// A point that can see every wall, so a fan of triangles from it never spills out
// of a hollow corner. Starts from [x, z] and backs away from any wall it is behind.
export function heart(ring, x, z, room = 0.4) {
  const n = ring.length
  const turn = Math.sign(
    ring.reduce((a, p, i) => a + p.x * ring[(i + 1) % n].z - ring[(i + 1) % n].x * p.z, 0)
  )
  let a = x,
    b = z
  for (let pass = 0; pass < 80; pass++) {
    let moved = false
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % n],
        l = Math.hypot(q.x - p.x, q.z - p.z)
      if (l < 0.01) return
      const nx = (turn * (q.z - p.z)) / l,
        nz = (-turn * (q.x - p.x)) / l
      const over = nx * (a - p.x) + nz * (b - p.z) + room
      if (over < 1e-4) return
      a -= nx * over
      b -= nz * over
      moved = true
    })
    if (!moved) return [a, b]
  }
  return null
}
// Cut an outline into pieces that each have such a point. Nearly every block is
// one piece already. A few wrap so far round the circus that they need two. The
// cuts are marked as seams, because nobody ever touches or sees them.
export const SEAM = 'seam'
export function stars(ring, x, z, depth = 0) {
  const middle = heart(ring, x, z) ?? heart(ring, x, z, 0.05)
  if (middle || depth > 4) return [{ ring, middle: middle ?? [x, z] }]
  const n = ring.length
  const turn = Math.sign(
    ring.reduce((a, p, i) => a + p.x * ring[(i + 1) % n].z - ring[(i + 1) % n].x * p.z, 0)
  )
  // Start from the hollowest corner and split its angle in half.
  let least = 0,
    cut = null
  ring.forEach((p, i) => {
    const a = ring[(i + n - 1) % n],
      b = ring[(i + 1) % n]
    const e = Math.hypot(a.x - p.x, a.z - p.z) || 1,
      f = Math.hypot(b.x - p.x, b.z - p.z) || 1
    const ax = (a.x - p.x) / e,
      az = (a.z - p.z) / e,
      bx = (b.x - p.x) / f,
      bz = (b.z - p.z) / f
    const bend = turn * (az * bx - ax * bz)
    if (bend >= least) return
    least = bend
    const dx = ax + bx,
      dz = az + bz,
      l = Math.hypot(dx, dz)
    // The line's own normal, or along the wall where the corner is almost flat.
    const [nx, nz] = l > 1e-3 ? [-dz / l, dx / l] : [bx, bz]
    cut = [nx, nz, nx * p.x + nz * p.z]
  })
  if (!cut) return [{ ring, middle: [x, z] }]
  const [nx, nz, c] = cut
  return [slice(ring, nx, nz, c, SEAM), slice(ring, -nx, -nz, -c, SEAM)]
    .filter((half) => half.length > 2)
    .flatMap((half) => {
      const [a, b] = centroid(half)
      return stars(half, a, b, depth + 1)
    })
}
export function inside(ring, x, z) {
  let hit = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i],
      b = ring[j]
    if (a.z > z !== b.z > z && x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) hit = !hit
  }
  return hit
}
// Shortest distance from a point to the outline.
export function margin(ring, x, z) {
  let best = Infinity
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length],
      dx = b.x - a.x,
      dz = b.z - a.z
    const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1)))
    best = Math.min(best, Math.hypot(a.x + dx * t - x, a.z + dz * t - z))
  })
  return best
}

// A lot with the rigid frame that suits it best.
export function lot(u, v) {
  const f = frame(u, v)
  const ring = outline(u, v),
    [x, z, area] = centroid(ring)
  const c = Math.cos(f.turn),
    s = Math.sin(f.turn)
  return { slot: u + ',' + v, u, v, x, z, turn: f.turn, c, s, ring, area, room: margin(ring, x, z) }
}
export const spot = (b, x, z) => [b.x + x * b.c + z * b.s, b.z - x * b.s + z * b.c]
export const local = (b, x, z) => [(x - b.x) * b.c - (z - b.z) * b.s, (x - b.x) * b.s + (z - b.z) * b.c]

// The largest rectangle up to w by d that stays behind the pavement.
export function fit(b, w, d, least = 22) {
  const fits = (w, d) =>
    [-1, -0.5, 0, 0.5, 1].every((k) =>
      [
        [(k * w) / 2, d / 2],
        [(k * w) / 2, -d / 2],
        [w / 2, (k * d) / 2],
        [-w / 2, (k * d) / 2],
      ].every(([x, z]) => inside(b.ring, ...spot(b, x, z)))
    )
  while (!fits(w, d) && Math.max(w, d) > least) {
    if (w > d && fits(w - 1, d)) w -= 1
    else if (d >= w && fits(w, d - 1)) d -= 1
    else {
      w = Math.max(least, w - 0.5)
      d = Math.max(least, d - 0.5)
    }
  }
  return [w, d]
}

// Straight and curved walls answer the same question: where is the point \`t\`
// metres right of the middle and \`out\` metres in front, and which way does it face?
function straight(b, side) {
  const a = (side * Math.PI) / 2,
    ns = Math.round(Math.sin(a)),
    nc = Math.round(Math.cos(a))
  const length = side % 2 ? b.ld : b.lw,
    half = (side % 2 ? b.lw : b.ld) / 2
  const angle = a + (b.turn ?? 0)
  return {
    side,
    length,
    angle,
    straight: true,
    at: (t, out = 0) => {
      const [x, z] = spot(b, ns * (half + out) + nc * t, nc * (half + out) - ns * t)
      return [x, z, angle]
    },
  }
}
export function curve(points, side) {
  const s = [0]
  for (let i = 1; i < points.length; i++)
    s.push(s[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z))
  const length = s.at(-1)
  const at = (t, out = 0) => {
    const d = Math.max(0, Math.min(length, t + length / 2))
    let i = 0
    while (i < s.length - 2 && s[i + 1] < d) i++
    const p = points[i],
      q = points[i + 1],
      n = Math.hypot(q.x - p.x, q.z - p.z) || 1
    const tx = (q.x - p.x) / n,
      tz = (q.z - p.z) / n,
      k = t + length / 2 - s[i]
    return [p.x + tx * k - tz * out, p.z + tz * k + tx * out, Math.atan2(-tz, tx)]
  }
  const first = points[0],
    last = points.at(-1)
  return { side, length, points, at, angle: Math.atan2(first.z - last.z, last.x - first.x) }
}

// A rigid block turned to face its streets.
export function block(b, w, d, y0, y1, { x = 0, z = 0, attach = true } = {}) {
  const [px, pz] = spot(b, x, z)
  const mass = b.turn
    ? turned(px, (y0 + y1) / 2, pz, w, y1 - y0, d, b.turn, attach)
    : solid(px, (y0 + y1) / 2, pz, w, y1 - y0, d, attach)
  Object.assign(mass, { slot: b.slot, u: b.u, v: b.v, c: b.c, s: b.s, lw: w, ld: d })
  mass.faces = [0, 1, 2, 3].map((side) => straight(mass, side))
  return mass
}

// Thin out points that barely leave the line between their neighbours.
export function simplify(ring, error = 0.1) {
  const keep = ring.map((p, i) => p.side !== ring[(i + ring.length - 1) % ring.length].side)
  const walk = (a, b) => {
    const p = ring[a % ring.length],
      q = ring[b % ring.length],
      n = Math.hypot(q.x - p.x, q.z - p.z) || 1
    let far = 0,
      at = -1
    for (let i = a + 1; i < b; i++) {
      const o = ring[i % ring.length],
        d = Math.abs((o.x - p.x) * (q.z - p.z) - (o.z - p.z) * (q.x - p.x)) / n
      if (d > far) {
        far = d
        at = i
      }
    }
    if (at < 0 || far <= error) return
    keep[at % ring.length] = true
    walk(a, at)
    walk(at, b)
  }
  const marks = keep.flatMap((k, i) => (k ? [i] : []))
  if (marks.length < 2) return ring
  marks.forEach((a, i) => walk(a, i + 1 < marks.length ? marks[i + 1] : marks[0] + ring.length))
  return ring.filter((_, i) => keep[i])
}
// Collision for any outline that its own centre can see: a fan of wedges.
export function wedges(ring, y0, y1, center, attach = true, error = 0.1) {
  const points = simplify(ring, error),
    [x, z] = center ?? centroid(points)
  return stars(points, x, z).flatMap(({ ring, middle }) =>
    ring.map((p, i) => {
      const q = ring[(i + 1) % ring.length]
      const corners = [middle, [p.x, p.z], [q.x, q.z]]
      return prism(corners, y0, y1, attach, undefined, p.side === SEAM ? [0, 1, 2] : [0, 2])
    })
  )
}
// A block whose walls follow the streets around it.
export function moulded(b, ring, y0, y1) {
  ring = simplify(ring, 0.07)
  const [x, z] = centroid(ring)
  const parts = wedges(ring, y0, y1, [x, z], true, 0)
  const lo = [Infinity, y0, Infinity],
    hi = [-Infinity, y1, -Infinity]
  for (const p of ring) {
    lo[0] = Math.min(lo[0], p.x)
    lo[2] = Math.min(lo[2], p.z)
    hi[0] = Math.max(hi[0], p.x)
    hi[2] = Math.max(hi[2], p.z)
  }
  const mass = {
    slot: b.slot,
    u: b.u,
    v: b.v,
    x,
    z,
    turn: b.turn,
    c: b.c,
    s: b.s,
    lo,
    hi,
    parts,
    ring,
    attach: true,
  }
  Object.assign(mass, { y: (y0 + y1) / 2, h: y1 - y0, w: hi[0] - lo[0], d: hi[2] - lo[2] })
  const [w, d] = fit({ ...mass, ring }, 40, 40, 6)
  mass.lw = w
  mass.ld = d
  mass.faces = walls(ring)
  return mass
}
// Split an outline into its sides, each as one continuous wall.
export function walls(ring) {
  const n = ring.length
  const start = ring.findIndex((p, i) => p.side !== ring[(i + n - 1) % n].side)
  const runs = []
  for (let k = 0; k < n; k++) {
    const p = ring[(start + k) % n]
    if (!runs.length || runs.at(-1).side !== p.side) runs.push({ side: p.side, points: [] })
    runs.at(-1).points.push(p)
  }
  return runs.map((r, i) => curve([...r.points, runs[(i + 1) % runs.length].points[0]], r.side))
}
// The same outline, pulled in by a distance on every side.
export function shrink(ring, by) {
  const n = ring.length,
    sign = ring.reduce((a, p, i) => a + p.x * ring[(i + 1) % n].z - ring[(i + 1) % n].x * p.z, 0) > 0 ? 1 : -1
  const moved = ring.map((p, i) => {
    const a = ring[(i + n - 1) % n],
      b = ring[(i + 1) % n]
    const e = Math.hypot(p.x - a.x, p.z - a.z) || 1,
      f = Math.hypot(b.x - p.x, b.z - p.z) || 1
    const n1 = [(-(p.z - a.z) / e) * sign, ((p.x - a.x) / e) * sign],
      n2 = [(-(b.z - p.z) / f) * sign, ((b.x - p.x) / f) * sign]
    const k = by / Math.max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1])
    return { x: p.x + (n1[0] + n2[0]) * k, z: p.z + (n1[1] + n2[1]) * k, side: p.side }
  })
  // Short edges turn inside out at a corner. Drop whatever came out too close.
  const kept = moved.filter((p) => by <= 0 || (inside(ring, p.x, p.z) && margin(ring, p.x, p.z) > by - 0.08))
  return kept.length > 3 ? kept : moved
}
