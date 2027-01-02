import { Vector3 as V, MathUtils } from 'three'
import { groundAt } from './canal.js'
import { EDGE } from './plan.js'

// What the iron shield can take before it shatters.
export const PLATE = 60

export const clamp = MathUtils.clamp
export const forward = (yaw) => new V(Math.sin(yaw), 0, -Math.cos(yaw))
export const right = (yaw) => new V(Math.cos(yaw), 0, Math.sin(yaw))
export const UP = new V(0, 1, 0)
export const STEP = 1 / 120
export const REACH = 96
// How fast the tether is wound in or paid out on request, in metres per second.
const WIND = 13,
  PAY = 15
export const SPAWN = new V(-9.7, 39, 10.5)
export const solid = (x, y, z, w, h, d, attach = true) => ({
  x,
  y,
  z,
  w,
  h,
  d,
  lo: [x - w / 2, y - h / 2, z - d / 2],
  hi: [x + w / 2, y + h / 2, z + d / 2],
  attach,
})

// Round and rotated towers carry their exact plan inside an axis-aligned
// envelope. The envelope stays the broad phase for every query.
export function drum(x, y, z, r, h, attach = true) {
  return { ...solid(x, y, z, r * 2, h, r * 2, attach), r }
}
export function turned(x, y, z, w, h, d, turn, attach = true) {
  const c = Math.cos(turn),
    s = Math.sin(turn)
  const ax = Math.abs(c) * w + Math.abs(s) * d,
    az = Math.abs(s) * w + Math.abs(c) * d
  return { ...solid(x, y, z, ax, h, az, attach), turn, c, s, lw: w, ld: d }
}
// Any convex plan, extruded. A second set of corners for the top lets the walls
// lean. Each side is [nx, nz, lean, reach]: inside where the sum stays under reach.
// Sides listed in `seams` touch a neighbouring piece, so nothing is pushed out of them.
export function prism(points, y0, y1, attach = true, crown = points, seams = null) {
  const lo = [Infinity, y0, Infinity],
    hi = [-Infinity, y1, -Infinity]
  for (const [x, z] of crown === points ? points : points.concat(crown)) {
    lo[0] = Math.min(lo[0], x)
    lo[2] = Math.min(lo[2], z)
    hi[0] = Math.max(hi[0], x)
    hi[2] = Math.max(hi[2], z)
  }
  const n = points.length
  let area = 0
  for (const ring of [points, crown])
    ring.forEach(([ax, az], i) => {
      const [bx, bz] = ring[(i + 1) % n]
      area += ax * bz - bx * az
    })
  const sides = []
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const low = [points[j][0] - points[i][0], points[j][1] - points[i][1]],
      high = [crown[j][0] - crown[i][0], crown[j][1] - crown[i][1]]
    const [ex, ez] = Math.hypot(...low) >= Math.hypot(...high) ? low : high
    const length = Math.hypot(ex, ez) * (Math.sign(area) || 1)
    if (Math.abs(length) < 1e-4) continue
    const nx = ez / length,
      nz = -ex / length
    const reach = (ring) => Math.max(nx * ring[i][0] + nz * ring[i][1], nx * ring[j][0] + nz * ring[j][1])
    const a = reach(points),
      lean = crown === points ? 0 : (a - reach(crown)) / (y1 - y0)
    sides.push([
      nx,
      nz,
      lean,
      a + lean * y0,
      !!seams?.includes(i),
      ...points[i],
      ...points[j],
      ...crown[i],
      ...crown[j],
    ])
  }
  return {
    x: (lo[0] + hi[0]) / 2,
    y: (y0 + y1) / 2,
    z: (lo[2] + hi[2]) / 2,
    w: hi[0] - lo[0],
    h: y1 - y0,
    d: hi[2] - lo[2],
    lo,
    hi,
    attach,
    sides,
  }
}
// One piece of a walkway. The top climbs from edge a to edge b, each given as
// its [left, right] corners, and stays continuous with the pieces either side.
export function deck(a, b, y0, y1, thick = 0.9) {
  const box = prism([a[0], a[1], b[1], b[0]], Math.min(y0, y1) - thick, Math.max(y0, y1), false)
  if (Math.abs(y1 - y0) < 1e-5) return box
  const middle = ([p, q]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  const from = middle(a),
    to = middle(b)
  // Signed distance from each end, growing towards the other.
  const line = ([p, q], [tx, tz]) => {
    const length = Math.hypot(q[0] - p[0], q[1] - p[1])
    let nx = (q[1] - p[1]) / length,
      nz = (p[0] - q[0]) / length
    const side = Math.sign(nx * (tx - p[0]) + nz * (tz - p[1])) || 1
    nx *= side
    nz *= side
    return [nx, nz, nx * p[0] + nz * p[1]]
  }
  const run = Math.hypot(to[0] - from[0], to[1] - from[1])
  const gx = ((y1 - y0) * (to[0] - from[0])) / run ** 2,
    gz = ((y1 - y0) * (to[1] - from[1])) / run ** 2
  const level = y0 - gx * from[0] - gz * from[1]
  box.climb = { start: line(a, to), end: line(b, from), y0, y1, thick }
  box.caps = [
    [-gx, -gz, 1, level],
    [gx, gz, -1, thick - level],
  ]
  return box
}
export function topAt(b, x, z) {
  const c = b.climb
  if (!c) return b.hi[1]
  const from = Math.max(0, c.start[0] * x + c.start[1] * z - c.start[2]),
    to = Math.max(0, c.end[0] * x + c.end[1] * z - c.end[2])
  return c.y0 + ((c.y1 - c.y0) * from) / (from + to || 1)
}

// Most queries only concern a few solids, so sort the fixed ones into cells once.
// Vehicles move, and are kept in every list. Small test scenes skip the index.
const CELL = 13,
  PAD = 1.8,
  indexes = new WeakMap()
const slot = (i, k) => (i + 512) * 1024 + k + 512
function index(boxes) {
  let g = indexes.get(boxes)
  if (g?.size === boxes.length) return g
  g = { size: boxes.length, cells: new Map(), moving: boxes.filter((b) => b.velocity), min: 0, max: 0 }
  const span = (b, axis) =>
    [b.lo[axis] - PAD, b.hi[axis] + PAD].map((v) => Math.max(-500, Math.min(500, Math.floor(v / CELL))))
  for (const b of boxes) {
    if (b.velocity) continue
    const [i0, i1] = span(b, 0),
      [k0, k1] = span(b, 2)
    g.min = Math.min(g.min, i0, k0)
    g.max = Math.max(g.max, i1, k1)
    for (let i = i0; i <= i1; i++)
      for (let k = k0; k <= k1; k++) {
        const key = slot(i, k),
          list = g.cells.get(key)
        if (list) list.push(b)
        else g.cells.set(key, [b])
      }
  }
  for (const list of g.cells.values()) list.push(...g.moving)
  indexes.set(boxes, g)
  return g
}
// Solids that could touch something within reach of a point, in their usual order.
export function around(boxes, x, z, reach = 0) {
  if (boxes.length < 48) return boxes
  const g = index(boxes)
  if (reach <= PAD) return g.cells.get(slot(Math.floor(x / CELL), Math.floor(z / CELL))) ?? g.moving
  const found = new Set()
  for (let i = Math.floor((x - reach) / CELL); i <= Math.floor((x + reach) / CELL); i++)
    for (let k = Math.floor((z - reach) / CELL); k <= Math.floor((z + reach) / CELL); k++)
      for (const b of g.cells.get(slot(i, k)) ?? []) found.add(b)
  for (const b of g.moving) found.add(b)
  return found
}

// Entry distance into the true plan, once the envelope has been crossed.
function plan(b, p, d, near, far, margin) {
  if (b.sides) {
    for (const list of [b.sides, b.caps])
      for (const [nx, nz, lean, reach] of list ?? []) {
        const o = nx * p.x + nz * p.z + lean * p.y - reach - margin,
          s = nx * d.x + nz * d.z + lean * d.y
        if (Math.abs(s) < 1e-9) {
          if (o > 0) return null
          continue
        }
        if (s < 0) near = Math.max(near, -o / s)
        else far = Math.min(far, -o / s)
        if (near > far) return null
      }
    return near
  }
  let ox = p.x - b.x,
    oz = p.z - b.z,
    dx = d.x,
    dz = d.z
  if (b.r) {
    const r = b.r + margin,
      A = dx * dx + dz * dz,
      B = ox * dx + oz * dz,
      C = ox * ox + oz * oz - r * r
    if (A < 1e-9) return C < 0 ? near : null
    const disc = B * B - A * C
    if (disc < 0) return null
    const root = Math.sqrt(disc)
    near = Math.max(near, (-B - root) / A)
    return near <= Math.min(far, (-B + root) / A) ? near : null
  }
  ;[ox, oz] = [ox * b.c - oz * b.s, ox * b.s + oz * b.c]
  ;[dx, dz] = [dx * b.c - dz * b.s, dx * b.s + dz * b.c]
  for (const [o, s, half] of [
    [ox, dx, b.lw / 2 + margin],
    [oz, dz, b.ld / 2 + margin],
  ]) {
    if (Math.abs(s) < 1e-8) {
      if (Math.abs(o) > half) return null
      continue
    }
    const a = (-half - o) / s,
      c = (half - o) / s
    near = Math.max(near, Math.min(a, c))
    far = Math.min(far, Math.max(a, c))
    if (near > far) return null
  }
  return near
}
// Depth and outward normal of a vertical capsule pressed against a wall.
export function press(b, p, radius) {
  if (b.sides) {
    // Test a leaning wall at whichever end of the body it reaches first.
    const level = (side) => clamp(p.y - Math.sign(side[2]) * 0.9, b.lo[1], b.hi[1])
    const reach = (side) => side[3] - side[0] * p.x - side[1] * p.z - side[2] * level(side)
    let depth = Infinity,
      best = null,
      outside = false
    for (const side of b.sides) {
      const gap = reach(side)
      if (gap <= -radius) return { depth: 0 }
      outside ||= gap < 0
      if (gap < depth && !side[4]) {
        depth = gap
        best = side
      }
    }
    // The core of a block that is all seams can be stood on, but pushes nobody.
    if (!best) return outside ? { depth: 0 } : { depth: radius, n: new V() }
    if (!outside) return { depth: depth + radius, n: new V(best[0], 0, best[1]) }
    // Outside, measure to the nearest wall in front of the body. That rounds the
    // corners off, so a sharp one doesn't push from thin air beyond its tip.
    let near = radius,
      n = null
    for (const side of b.sides) {
      if (side[4] || reach(side) > 0) continue
      const t = side[2] ? (level(side) - b.lo[1]) / b.h : 0
      const ax = side[5] + (side[9] - side[5]) * t,
        az = side[6] + (side[10] - side[6]) * t
      const ex = side[7] + (side[11] - side[7]) * t - ax,
        ez = side[8] + (side[12] - side[8]) * t - az
      const k = clamp(((p.x - ax) * ex + (p.z - az) * ez) / (ex * ex + ez * ez || 1), 0, 1)
      const dx = p.x - ax - ex * k,
        dz = p.z - az - ez * k,
        d = Math.hypot(dx, dz)
      if (d >= near) continue
      near = d
      n = d > 1e-6 ? new V(dx / d, 0, dz / d) : new V(side[0], 0, side[1])
    }
    return n ? { depth: radius - near, n } : { depth: 0 }
  }
  const dx = p.x - b.x,
    dz = p.z - b.z
  if (b.r) {
    const d = Math.hypot(dx, dz)
    return { depth: b.r + radius - d, n: d > 1e-6 ? new V(dx / d, 0, dz / d) : new V(1, 0, 0) }
  }
  const c = b.c ?? 1,
    s = b.s ?? 0
  const lx = dx * c - dz * s,
    lz = dx * s + dz * c
  const px = (b.lw ?? b.w) * 0.5 + radius - Math.abs(lx),
    pz = (b.ld ?? b.d) * 0.5 + radius - Math.abs(lz)
  if (px <= 0 || pz <= 0) return { depth: 0 }
  if (px < pz) {
    const k = Math.sign(lx) || 1
    return { depth: px, n: new V(k * c, 0, -k * s) }
  }
  const k = Math.sign(lz) || 1
  return { depth: pz, n: new V(k * s, 0, k * c) }
}
// Closest useful grip inside the plan to a wanted point.
function within(b, x, z, inset, y) {
  if (b.sides) {
    for (let pass = 0; pass < 8; pass++) {
      let out = false
      for (const [nx, nz, lean, reach] of b.sides) {
        const over = nx * x + nz * z + lean * y - reach + inset
        if (over < 1e-4) continue
        x -= nx * over
        z -= nz * over
        out = true
      }
      if (!out) break
    }
    return [x, z]
  }
  if (b.r) {
    const dx = x - b.x,
      dz = z - b.z,
      k = Math.min(1, (b.r - inset) / (Math.hypot(dx, dz) || 1))
    return [b.x + dx * k, b.z + dz * k]
  }
  if (b.turn === undefined)
    return [clamp(x, b.lo[0] + inset, b.hi[0] - inset), clamp(z, b.lo[2] + inset, b.hi[2] - inset)]
  const dx = x - b.x,
    dz = z - b.z
  const lx = clamp(dx * b.c - dz * b.s, inset - b.lw / 2, b.lw / 2 - inset),
    lz = clamp(dx * b.s + dz * b.c, inset - b.ld / 2, b.ld / 2 - inset)
  return [b.x + lx * b.c + lz * b.s, b.z - lx * b.s + lz * b.c]
}

// Distance along the ray to one solid, or -1.
function entry(b, p, d, far, margin) {
  let near = 0
  for (let i = 0; i < 3; i++) {
    const o = i ? (i > 1 ? p.z : p.y) : p.x,
      s = i ? (i > 1 ? d.z : d.y) : d.x,
      min = b.lo[i] - margin,
      max = b.hi[i] + margin
    if (Math.abs(s) < 1e-8) {
      if (o < min || o > max) return -1
    } else {
      const a = (min - o) / s,
        c = (max - o) / s
      near = Math.max(near, Math.min(a, c))
      far = Math.min(far, Math.max(a, c))
      if (near > far) return -1
    }
  }
  return b.r || b.sides || b.turn !== undefined ? (plan(b, p, d, near, far, margin) ?? -1) : near
}
// Return the first surface along the ray, including non-grippable obstacles.
export function ray(boxes, p, d, limit = Infinity, margin = 0, skip = null) {
  let box = null,
    dist = limit
  const scan = (list) => {
    for (const b of list) {
      if (b === skip) continue
      const near = entry(b, p, d, dist, margin)
      if (near >= 0 && near < dist) {
        box = b
        dist = near
      }
    }
  }
  if (boxes.length < 48 || margin > PAD) scan(boxes)
  else {
    // Walk the cells under the ray, and stop once the nearest hit is behind.
    const g = index(boxes)
    let i = Math.floor(p.x / CELL),
      k = Math.floor(p.z / CELL)
    if (i < g.min || i > g.max || k < g.min || k > g.max) scan(boxes)
    else {
      const si = Math.sign(d.x),
        sk = Math.sign(d.z)
      const stepX = Math.abs(CELL / d.x),
        stepZ = Math.abs(CELL / d.z)
      let nextX = si ? ((i + (si > 0)) * CELL - p.x) / d.x : Infinity,
        nextZ = sk ? ((k + (sk > 0)) * CELL - p.z) / d.z : Infinity
      scan(g.moving)
      for (;;) {
        const list = g.cells.get(slot(i, k))
        if (list) scan(list)
        const t = Math.min(nextX, nextZ)
        if (!(t < dist)) break
        if (nextX < nextZ) {
          i += si
          nextX += stepX
        } else {
          k += sk
          nextZ += stepZ
        }
        if (i < g.min || i > g.max || k < g.min || k > g.max) break
      }
    }
  }
  if (!box) return null
  return { box, dist, point: p.clone().addScaledVector(d, dist) }
}

export function anchor(boxes, p, yaw, pitch, hand = 1) {
  const f = forward(yaw),
    r = right(yaw)
  const aim = f.clone().multiplyScalar(Math.cos(pitch)).setY(Math.sin(pitch))
  // Precise high aim takes precedence over the hand-off assist.
  if (pitch > 0.29) {
    const hit = ray(boxes, p, aim, REACH)
    if (hit?.box.attach && hit.dist > 7 && hit.point.y > p.y + 5) return hit
  }
  // In a low passage, pick an overhead contact further along the lane.
  // The normal city aim would catch the lintel, often just above the player.
  // Honour high manual aim first, and require an unobstructed physical hit.
  for (const roof of boxes) {
    const tunnel = roof.passage
    if (!tunnel || p.y < tunnel.y || roof.lo[1] - p.y <= 5) continue
    const along = f.x * tunnel.dx + f.z * tunnel.dz
    if (Math.abs(along) < 0.925) continue
    const x = p.x - tunnel.x,
      z = p.z - tunnel.z
    if (Math.abs(x * tunnel.dz - z * tunnel.dx) > 4.8) continue
    const center = -(x * tunnel.dx + z * tunnel.dz) / along
    const half = (tunnel.length * 0.5) / Math.abs(along)
    const reach = Math.min(21, center + half - 1)
    if (reach < 9 || reach < center - half + 1) continue
    const dir = f
      .clone()
      .multiplyScalar(reach)
      .setY(roof.lo[1] - p.y)
      .normalize()
    const hit = ray(boxes, p, dir, REACH)
    if (hit?.box === roof) return { ...hit, overhead: true }
  }
  const candidates = []
  const target = p
    .clone()
    .addScaledVector(f, 34)
    .addScaledVector(r, hand * 8)
  for (const b of boxes) {
    if (!b.attach || b.hi[1] < p.y + 6) continue
    if (b.lo[1] > p.y + 60) continue
    if (Math.max(b.lo[0] - p.x, p.x - b.hi[0], b.lo[2] - p.z, p.z - b.hi[2]) > REACH + 8) continue
    const gy = Math.max(b.lo[1] + 0.25, Math.min(b.hi[1] - 0.25, p.y + clamp(31 + pitch * 21, 19, 55)))
    const [gx, gz] = within(b, target.x, target.z, 0.25, gy)
    const v = new V(gx, gy, gz)
    v.sub(p)
    const len = v.length(),
      ahead = v.dot(f),
      across = v.dot(r)
    if (ahead < 1 || len > REACH + 8 || Math.abs(across) > ahead * 2 + 7) continue
    const cost =
      Math.abs(ahead - 33) * 0.8 +
      Math.abs(across - hand * 9) * 0.74 +
      Math.abs(v.y - 33) * 0.48 +
      Math.max(0, 16 - v.y) * 2
    candidates.push({ cost, v: v.normalize() })
  }
  candidates.sort((a, b) => a.cost - b.cost)
  for (const { v } of candidates) {
    const hit = ray(boxes, p, v, REACH)
    if (hit?.box.attach && hit.point.y > p.y + 5 && hit.dist > 7) return hit
  }
  return null
}

// A rooftop, ledge or deck edge he can pull straight to. The tether has to
// land on a building he can see, just like a swing line.
export function perch(boxes, p, yaw, pitch, limit = 72) {
  const aim = forward(yaw).multiplyScalar(Math.cos(pitch)).setY(Math.sin(pitch))
  let best = null
  for (const [dy, dx] of [
    [0, 0],
    [0.05, 0],
    [-0.05, 0],
    [0, 0.05],
    [0, -0.05],
    [0.11, 0],
    [-0.1, 0.05],
    [-0.1, -0.05],
  ]) {
    const d = aim.clone().addScaledVector(right(yaw), dx).addScaledVector(UP, dy).normalize()
    const hit = ray(boxes, p, d, limit)
    // Street cars have driven on before the line gets there.
    if (!hit || hit.dist < 6 || hit.box.street) continue
    const top = topAt(hit.box, hit.point.x, hit.point.z)
    const onTop = Math.abs(hit.point.y - top) < 0.05
    if (!onTop && top - hit.point.y > 9) continue
    const inward = d.clone().setY(0).normalize()
    const spot = hit.point.clone().addScaledVector(inward, onTop ? 0 : 0.75)
    spot.y = top + 1.02
    // Headroom at the landing, and a clear line to the edge itself.
    if (
      [...around(boxes, spot.x, spot.z)].some(
        (b) =>
          spot.y - 0.95 < topAt(b, spot.x, spot.z) &&
          spot.y + 0.95 > b.lo[1] &&
          press(b, spot, 0.42).depth > 0.02
      )
    )
      continue
    const lip = hit.point.clone().setY(top + 0.6)
    const path = lip.clone().sub(p),
      dist = path.length()
    if (dist > limit || ray(boxes, p, path.normalize(), dist - 1.2)) continue
    const score = Math.hypot(dx, dy) + dist * 0.0012 + (onTop ? 0.05 : 0)
    if (!best || score < best.score) best = { spot, lip, box: hit.box, dist, score }
  }
  return best
}

export function newPlayer() {
  return {
    p: SPAWN.clone(),
    v: new V(),
    ground: true,
    rope: null,
    hand: -1,
    delay: 0,
    coyote: 0.12,
    wall: null,
    hp: 100,
    hit: 0,
    grace: 0,
    blade: 0,
    fire: 0,
    land: 0,
    // Buffered inputs and short-lived movement states, in seconds.
    leap: 0,
    dash: 0,
    dashes: 1,
    evade: 0,
    zip: null,
    slam: 0,
    flip: 0,
    launch: 0,
    air: 0,
    peak: 0,
    wade: false,
    regen: 6,
    // The iron shield: what is left of it, and whether it is up.
    plate: PLATE,
    guard: false,
    spare: 1,
  }
}

export function detach(a, leap = false) {
  if (!a.rope) return
  a.rope = null
  // Mechanical impulse comes from the tensioned filament while it is still attached.
  a.v.y = Math.min(32, Math.max(a.v.y, leap ? 8 : -12) + (leap ? 10 : 3.4))
  a.delay = leap ? 0.18 : 0.04
}

function collide(a, boxes, wish, dt, event) {
  const { p, v } = a
  const stood = a.ground
  a.ground = false
  const before = a.wall
  a.wall = null
  const radius = 0.39,
    half = 1
  function land(y) {
    if (a.slam) {
      event('slam')
      a.land = 1
      a.slam = 0
      v.x *= 0.2
      v.z *= 0.2
    } else {
      if (v.y < -21) a.land = Math.min(1, -v.y / 43)
      if (v.y < -38) {
        a.hp = Math.max(0, a.hp - Math.min(22, (-v.y - 38) * 1.5))
        a.hit = 0.32
        a.grace = 4
      }
    }
    p.y = y + half
    v.y = 0
    a.ground = true
    a.flip = 0
    a.dashes = a.spare
  }
  const floor = groundAt(p.x, p.z)
  a.wade = floor < 0 && p.y < 0.6
  if (p.y < half + floor) {
    // Vault out over the quay rather than snapping up to street height.
    if (floor === 0 && p.y < half - 0.4) {
      p.y = half
      v.y = 8.4
      event('splash')
    } else {
      if (floor < 0 && v.y < -3) event('splash')
      land(floor)
    }
  }
  for (const b of around(boxes, p.x, p.z)) {
    if (b.climb) {
      // Boots follow a ramp both ways, so a run downhill never leaves the deck.
      if (p.y - half >= b.hi[1] + 0.3 || p.y + half <= b.lo[1]) continue
      if (press(b, p, radius).depth <= 0) continue
      const top = topAt(b, p.x, p.z),
        gap = p.y - half - top
      if (gap >= (stood && v.y <= 0 ? 0.3 : 0)) continue
      if (v.y <= 0 && gap > -Math.max(0.6, 0.1 - v.y * dt)) {
        land(top)
        continue
      }
      const under = top - b.climb.thick
      if (p.y + half <= under) continue
      if (v.y > 0 && p.y + half - v.y * dt <= under + 0.3) {
        p.y = under - half
        v.y = 0
        continue
      }
    }
    if (p.y - half >= b.hi[1] || p.y + half <= b.lo[1]) continue
    // A rotated plan pushes out along its own axes, so its corners reach further.
    const reach = b.turn === undefined ? radius : radius * 1.42
    if (Math.abs(p.x - b.x) >= b.w * 0.5 + reach || Math.abs(p.z - b.z) >= b.d * 0.5 + reach) continue
    const { depth, n } = press(b, p, radius)
    if (depth <= 0) continue
    // A runner steps up over kerbs and lips instead of stopping dead.
    if (p.y - half - v.y * dt >= b.hi[1] - (stood ? 0.3 : 0.07) && v.y <= 0) {
      land(b.hi[1])
      continue
    }
    if (p.y + half - v.y * dt <= b.lo[1] + 0.02 && v.y > 0) {
      p.y = b.lo[1] - half
      v.y = 0
      continue
    }
    p.addScaledVector(n, depth)
    const speed = Math.max(0, -v.dot(n))
    v.addScaledVector(n, speed)
    const push = -wish.dot(n)
    if (!b.attach || a.slam) continue
    const along = wish.clone().addScaledVector(n, push)
    const glide = Math.hypot(v.x, v.z)
    if (along.lengthSq() > 0.36 && push > -0.2 && glide > 7 && !a.ground) {
      // Glancing contact: carry the speed sideways along the facade.
      a.wall = n
      a.wallRun = 'side'
      along.normalize()
      const pace = v.dot(along)
      v.addScaledVector(along, Math.max(0, Math.min(27 - pace, 26 * dt)))
      v.y = MathUtils.damp(Math.max(v.y, -3), 3.2 + push * 9, 5, dt)
      v.addScaledVector(n, -0.6)
      a.dashes = a.spare
    } else if (push > 0.32) {
      a.wall = n
      a.wallRun = 'up'
      v.y = Math.max(v.y, Math.min(25, 12 + speed * 0.62))
      // Hop the parapet with enough speed to clear it.
      if (p.y > b.hi[1] - 0.55) v.addScaledVector(n, -6)
      a.ground = false
      a.dashes = a.spare
    }
  }
  if (a.wall && !before) event('wall')
}

function swing(a, f, r) {
  // Reward letting go on the way up, past the bottom of the arc.
  const { rope, v, p } = a
  const over = p.clone().sub(rope.point)
  const passed = over.dot(f) / Math.max(1, -over.y)
  return rope.age > 0.34 && !rope.overhead && v.y > 2 && v.y < 24 && passed > -0.42 && v.dot(f) > 15
}

// Vehicles and airships carry anyone standing on them, round bends as well.
// Whoever jumps off keeps the speed of the ride.
export function carry(a, boxes, dt) {
  const was = a.ride
  if (was && !a.ground && !a.zip) {
    a.v.x += was.x
    a.v.z += was.z
  }
  a.ride = null
  if (!a.ground) return
  for (const b of around(boxes, a.p.x, a.p.z)) {
    if (!b.velocity || Math.abs(a.p.y - 1 - topAt(b, a.p.x, a.p.z)) > 0.3) continue
    if (press(b, a.p, 0.3).depth <= 0) continue
    const spin = b.spin ?? 0
    a.ride = new V(b.velocity.x + spin * (a.p.z - b.z), b.velocity.y, b.velocity.z - spin * (a.p.x - b.x))
    // From here on his speed counts from the roof. Iron soles grip it on landing.
    if (!was) {
      a.v.x = (a.v.x - a.ride.x) * 0.35
      a.v.z = (a.v.z - a.ride.z) * 0.35
    }
    a.p.addScaledVector(a.ride, dt).setY(topAt(b, a.p.x, a.p.z) + 1)
    return
  }
}

export function advance(a, keys, boxes, dt, event = () => {}) {
  const { p, v } = a,
    f = forward(keys.yaw),
    r = right(keys.yaw)
  const wish = f.clone().multiplyScalar(keys.z).addScaledVector(r, keys.x)
  if (wish.lengthSq() > 1) wish.normalize()
  for (const prop of [
    'hit',
    'grace',
    'delay',
    'blade',
    'fire',
    'land',
    'leap',
    'dash',
    'evade',
    'flip',
    'launch',
  ])
    a[prop] = Math.max(0, a[prop] - dt)
  if (!a.grace && a.hp > 0) a.hp = Math.min(100, a.hp + dt * a.regen)
  a.coyote = a.ground ? 0.115 : Math.max(0, a.coyote - dt)
  a.air = a.ground ? 0 : a.air + dt
  a.peak = a.ground || a.rope || a.wall ? p.y : Math.max(a.peak, p.y)
  if (keys.jump) {
    // Remember an early press for a moment, so landings and catches feel fair.
    a.leap = 0.13
    keys.jump = false
  }

  if (a.zip) {
    const { zip } = a
    zip.t += dt
    if (a.leap) {
      zip.boost = true
      a.leap = 0
    }
    if (zip.track) zip.to.copy(zip.track())
    const u = Math.min(1, zip.t / zip.time),
      k = u * u * (3 - 2 * u)
    const next = zip.from.clone().lerp(zip.to, k)
    next.y += Math.sin(u * Math.PI) * zip.arc
    v.copy(next).sub(p).divideScalar(dt).clampLength(0, 58)
    p.copy(next)
    a.ground = false
    a.wall = null
    if (u === 1) {
      const heading = zip.to.clone().sub(zip.from).setY(0).normalize()
      if (zip.strike) v.copy(heading).multiplyScalar(4).setY(5)
      else if (zip.boost) {
        // Push off the ledge as the line goes slack.
        v.copy(heading).multiplyScalar(27).setY(15.5)
        a.flip = 0.62
        event('perfect')
      } else v.set(0, -1, 0)
      const done = zip.done
      a.zip = null
      a.delay = 0.08
      a.dashes = a.spare
      done?.()
    }
    return
  }

  const good = a.rope && swing(a, f, r)
  if (!keys.swing && a.rope) {
    detach(a)
    if (good) {
      v.addScaledVector(f, 5.5)
      v.y += 3.2
      a.launch = 0.5
      event('perfect')
    }
  }
  if (a.leap) {
    if (a.rope) {
      detach(a, true)
      v.addScaledVector(f, good ? 9 : 5)
      a.flip = 0.66
      a.leap = 0
      if (good) a.launch = 0.5
      event(good ? 'perfect' : 'leap')
    } else if (a.wall) {
      v.addScaledVector(a.wall, 13)
      if (a.wallRun === 'side') v.addScaledVector(f, 4)
      v.y = 19
      a.leap = 0
      a.flip = 0.5
      event('leap')
    } else if (a.coyote) {
      v.y = a.wade ? 12 : 16
      a.ground = false
      a.coyote = a.leap = 0
      event('leap')
    }
  }
  if (keys.dash) {
    keys.dash = false
    if (!a.dash && (a.ground || a.dashes > 0) && !a.slam) {
      // Both dispensers vent at once. The reaction shoves the suit sideways.
      const d = wish.lengthSq() > 0.01 ? wish.clone().normalize() : f.clone()
      const pace = Math.max(0, v.dot(d))
      if (!a.ground) a.dashes--
      if (a.rope) a.rope = null
      v.copy(d.multiplyScalar(Math.max(a.ground ? 25 : 30, pace + 8))).setY(
        a.ground ? 1.5 : Math.max(4.5, v.y * 0.35)
      )
      a.dash = 0.52
      a.evade = 0.3
      event('dash')
    }
  }
  if (keys.slam) {
    keys.slam = false
    if (!a.ground && !a.slam && !a.wade && p.y > groundAt(p.x, p.z) + 3) {
      a.rope = null
      a.slam = 1
      v.set(v.x * 0.35, -30, v.z * 0.35)
      event('dive')
    }
  }
  if (!a.rope && keys.swing && !a.delay && !a.slam) {
    const hit = anchor(boxes, p, keys.yaw, keys.pitch, -a.hand)
    if (hit) {
      a.hand = -a.hand
      a.rope = { ...hit, length: hit.dist, age: 0 }
      if (a.ground || a.wall) {
        v.y = Math.max(v.y, 13)
        v.addScaledVector(r, clamp(hit.point.clone().sub(p).dot(r) * 0.42, -9, 9))
      }
      if (v.dot(f) < 17) v.addScaledVector(f, Math.min(13, 17 - v.dot(f)))
      // A dive turns into forward speed as the line comes taut.
      if (v.y < -16) v.addScaledVector(f, Math.min(9, (-v.y - 16) * 0.42))
      a.ground = false
      a.coyote = 0
      a.flip = 0
      a.dashes = a.spare
      event('catch')
    } else a.delay = 0.075
  }
  const line = a.rope
  if (line) {
    line.age += dt
    const radial = p.clone().sub(line.point)
    const dist = radial.length()
    radial.normalize()
    // A rope transmits tension only. It always takes in a little, and more near the
    // street. Forward winds it in on top of that, and back pays it out.
    // Nobody lets himself down into the traffic: the bottom of the arc stays clear.
    const room = line.point.y - line.length - groundAt(p.x, p.z)
    const low = Math.max(
      clamp(3.4 + (13 - p.y) * 0.74, 3.4, 14),
      keys.z < 0 ? Math.min(26, (4 - room) * 2.4) : 0
    )
    const pay = clamp(-keys.z, 0, 1) * MathUtils.smoothstep(p.y, 7, 22) * MathUtils.smoothstep(room, 1.5, 6)
    const wind = Math.max(
      low,
      3.4 + clamp(keys.z, 0, 1) * (WIND - 3.4) * MathUtils.smoothstep(line.length, 6, 32)
    )
    const goal = pay > 0 ? MathUtils.lerp(low, -PAY, pay) : wind
    // The winch in the dispenser takes a moment to change direction.
    line.reel = MathUtils.damp(line.reel ?? 3.4, goal, 12, dt)
    const { reel } = line
    line.length = clamp(Math.min(line.length, dist + 0.65) - reel * dt, 5, REACH)
    // A line that is still running out has not had its swing yet.
    if (reel < 0) line.extra = Math.min(1.1, (line.extra ?? 0) + dt)
    v.y -= 27 * dt
    const pump = keys.x ? f.clone().addScaledVector(r, keys.x).normalize() : f
    v.addScaledVector(pump, dt * (v.dot(pump) < 33 ? 23 : 9))
    v.addScaledVector(r, -v.dot(r) * dt * 2.1)
    // Lean into a corner. The view leads and the arc follows.
    v.addScaledVector(r, keys.x * dt * 15)
    if (dist >= line.length - 0.1) {
      const radialSpeed = v.dot(radial)
      if (radialSpeed > -reel) {
        v.addScaledVector(radial, -reel - radialSpeed)
        // Shoulder steering redirects part of the sideways pull up the arc.
        const lateral = v.dot(r)
        const reach = 9 + 7 * Math.abs(keys.x)
        const steer = clamp(lateral, -reach, reach) - lateral
        if (Math.abs(steer) > 0 && radial.y < -0.18) {
          v.addScaledVector(r, steer)
          v.y -= (steer * r.dot(radial)) / radial.y
        }
      }
    }
    if (p.y < 5 && v.y < 2) v.y += dt * 48
  } else if (a.slam) {
    v.x *= 1 - 3 * dt
    v.z *= 1 - 3 * dt
    v.y = Math.max(-66, v.y - 150 * dt)
  } else if (a.ground) {
    const speed = Math.hypot(v.x, v.z)
    const top = a.wade ? 5.5 : keys.dive ? 20 : 12
    const goal = wish.multiplyScalar(Math.max(top, speed - (a.wade ? 60 : 19) * dt))
    v.x = MathUtils.damp(v.x, goal.x, 12, dt)
    v.z = MathUtils.damp(v.z, goal.z, 12, dt)
    v.y -= 32 * dt
  } else {
    const floaty = a.launch && !keys.dive ? 0.62 : 1
    v.y -= (keys.dive ? 73 : 28) * floaty * dt
    if (wish.lengthSq()) {
      v.addScaledVector(wish, dt * (v.dot(wish) < 14 ? 23 : 4))
      const lateral = wish.clone().cross(UP)
      v.addScaledVector(lateral, -v.dot(lateral) * dt * 1.6)
      // Bank the flight path towards the view without losing any speed.
      const flat = Math.hypot(v.x, v.z)
      if (keys.z > 0 && flat > 12) {
        const now = Math.atan2(v.x, -v.z)
        const turn = Math.atan2(Math.sin(keys.yaw - now), Math.cos(keys.yaw - now))
        const heading = now + clamp(turn, -1.7 * dt, 1.7 * dt)
        v.x = Math.sin(heading) * flat
        v.z = -Math.cos(heading) * flat
      }
    }
  }
  // Air resistance builds towards terminal speed instead of a hard stop.
  const speed = v.length(),
    cruise = keys.dive || a.slam ? 58 : 45
  if (speed > cruise) v.multiplyScalar(1 - Math.min(0.5, (speed - cruise) * 0.055 * dt * 4))
  v.clampLength(0, a.slam ? 68 : 62)
  p.addScaledVector(v, dt)
  if (line) {
    const delta = p.clone().sub(line.point),
      d = delta.length()
    if (d > line.length) p.addScaledVector(delta, (line.length - d) / d)
  }
  collide(a, boxes, wish, dt, event)
  if (line && a.rope) {
    const offset = line.point.clone().sub(p),
      d = offset.length()
    const blocked = ray(boxes, p, offset.clone().normalize(), d - 0.08)
    if (
      (line.overhead && offset.dot(f) < 4.5) ||
      blocked ||
      d < 4 ||
      line.age > 2.25 + (line.extra ?? 0) ||
      offset.y < 1 ||
      (line.age > 0.26 && offset.dot(f) < -6 && v.y > 0)
    )
      detach(a)
  }
  if (Math.abs(p.x) > EDGE || Math.abs(p.z) > EDGE) {
    for (const axis of ['x', 'z'])
      if (Math.abs(p[axis]) > EDGE) {
        p[axis] = Math.sign(p[axis]) * EDGE
        v[axis] *= -0.25
      }
  }
}
