import { Vector3 as V, MathUtils } from 'three'

export const clamp = MathUtils.clamp
export const forward = (yaw) => new V(Math.sin(yaw), 0, -Math.cos(yaw))
export const right = (yaw) => new V(Math.cos(yaw), 0, Math.sin(yaw))
export const UP = new V(0, 1, 0)
export const STEP = 1 / 120
export const REACH = 96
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

// Slab intersection. Return the first surface along the ray, including non-grippable obstacles.
export function ray(boxes, p, d, limit = Infinity, margin = 0) {
  let box = null,
    dist = limit
  const origin = [p.x, p.y, p.z],
    dir = [d.x, d.y, d.z]
  outer: for (const b of boxes) {
    let near = 0,
      far = dist
    for (let i = 0; i < 3; i++) {
      const o = origin[i],
        s = dir[i],
        min = b.lo[i] - margin,
        max = b.hi[i] + margin
      if (Math.abs(s) < 1e-8) {
        if (o < min || o > max) continue outer
      } else {
        let a = (min - o) / s,
          c = (max - o) / s
        near = Math.max(near, Math.min(a, c))
        far = Math.min(far, Math.max(a, c))
        if (near > far) continue outer
      }
    }
    if (near < dist) {
      box = b
      dist = near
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
    const v = new V(
      clamp(target.x, b.lo[0] + 0.25, b.hi[0] - 0.25),
      Math.min(b.hi[1] - 0.25, p.y + clamp(31 + pitch * 21, 19, 55)),
      clamp(target.z, b.lo[2] + 0.25, b.hi[2] - 0.25)
    ).sub(p)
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
  }
}

export function detach(a, leap = false) {
  if (!a.rope) return
  a.rope = null
  // Mechanical impulse comes from the tensioned filament while it is still attached.
  a.v.y = Math.min(32, Math.max(a.v.y, leap ? 8 : -12) + (leap ? 10 : 3.4))
  a.delay = leap ? 0.18 : 0.04
}

function collide(a, boxes, wish, dt) {
  const { p, v } = a
  a.ground = false
  a.wall = null
  const radius = 0.39,
    half = 1
  function land(y) {
    if (v.y < -21) a.land = Math.min(1, -v.y / 43)
    if (v.y < -38) {
      a.hp = Math.max(0, a.hp - Math.min(22, (-v.y - 38) * 1.5))
      a.hit = 0.32
      a.grace = 4
    }
    p.y = y + half
    v.y = 0
    a.ground = true
  }
  if (p.y < half) land(0)
  for (const b of boxes) {
    const dx = p.x - b.x,
      dz = p.z - b.z
    const px = b.w * 0.5 + radius - Math.abs(dx),
      pz = b.d * 0.5 + radius - Math.abs(dz)
    if (px <= 0 || pz <= 0 || p.y - half >= b.hi[1] || p.y + half <= b.lo[1]) continue
    if (p.y - half - v.y * dt >= b.hi[1] - 0.07 && v.y <= 0) {
      land(b.hi[1])
      continue
    }
    if (p.y + half - v.y * dt <= b.lo[1] + 0.02 && v.y > 0) {
      p.y = b.lo[1] - half
      v.y = 0
      continue
    }
    const n = px < pz ? new V(Math.sign(dx) || 1, 0, 0) : new V(0, 0, Math.sign(dz) || 1)
    p.addScaledVector(n, Math.min(px, pz))
    const speed = Math.max(0, -v.dot(n))
    v.addScaledVector(n, speed)
    if (b.attach && wish.dot(n) < -0.32) {
      a.wall = n
      v.y = Math.max(v.y, Math.min(25, 12 + speed * 0.62))
      if (p.y > b.hi[1] - 0.55) v.addScaledVector(n, -6)
      a.ground = false
    }
  }
}

export function advance(a, keys, boxes, dt, event = () => {}) {
  const { p, v } = a,
    f = forward(keys.yaw),
    r = right(keys.yaw)
  const wish = f.clone().multiplyScalar(keys.z).addScaledVector(r, keys.x).normalize()
  for (const prop of ['hit', 'grace', 'delay', 'blade', 'fire', 'land']) a[prop] = Math.max(0, a[prop] - dt)
  if (!a.grace) a.hp = Math.min(100, a.hp + dt * 6)
  a.coyote = a.ground ? 0.115 : Math.max(0, a.coyote - dt)
  if (!keys.swing) detach(a)
  if (keys.jump) {
    if (a.rope) {
      detach(a, true)
      v.addScaledVector(f, 5)
      event('leap')
    } else if (a.wall) {
      v.addScaledVector(a.wall, 15)
      v.y = 19
      event('leap')
    } else if (a.coyote) {
      v.y = 16
      a.ground = false
      a.coyote = 0
      event('leap')
    }
    keys.jump = false
  }
  if (!a.rope && keys.swing && !a.delay) {
    const hit = anchor(boxes, p, keys.yaw, keys.pitch, -a.hand)
    if (hit) {
      a.hand = -a.hand
      a.rope = { ...hit, length: hit.dist, age: 0 }
      if (a.ground || a.wall) {
        v.y = Math.max(v.y, 13)
        v.addScaledVector(r, clamp(hit.point.clone().sub(p).dot(r) * 0.42, -9, 9))
      }
      if (v.dot(f) < 17) v.addScaledVector(f, Math.min(13, 17 - v.dot(f)))
      a.ground = false
      a.coyote = 0
      event('catch')
    } else a.delay = 0.075
  }
  const line = a.rope
  if (line) {
    line.age += dt
    const radial = p.clone().sub(line.point)
    const dist = radial.length()
    radial.normalize()
    // A rope transmits tension only. Reel smoothly for street clearance.
    const reel = clamp(3.4 + (13 - p.y) * 0.74, 3.4, 14)
    line.length = Math.max(5, Math.min(line.length, dist + 0.65) - reel * dt)
    v.y -= 26 * dt
    const pump = wish.lengthSq() ? wish : f
    v.addScaledVector(pump, dt * (v.dot(pump) < 31 ? 22 : 8))
    v.addScaledVector(r, -v.dot(r) * dt * 2.1)
    if (dist >= line.length - 0.1) {
      const radialSpeed = v.dot(radial)
      if (radialSpeed > -reel) {
        v.addScaledVector(radial, -reel - radialSpeed)
        // Shoulder steering redirects part of the sideways pull up the arc.
        const lateral = v.dot(r)
        const steer = clamp(lateral, -9, 9) - lateral
        if (Math.abs(steer) > 0 && radial.y < -0.18) {
          v.addScaledVector(r, steer)
          v.y -= (steer * r.dot(radial)) / radial.y
        }
      }
    }
    if (p.y < 5 && v.y < 2) v.y += dt * 48
  } else if (a.ground) {
    const speed = Math.hypot(v.x, v.z)
    const goal = wish.multiplyScalar(Math.max(12, speed - 19 * dt))
    v.x = MathUtils.damp(v.x, goal.x, 12, dt)
    v.z = MathUtils.damp(v.z, goal.z, 12, dt)
    v.y -= 32 * dt
  } else {
    v.y -= (keys.dive ? 73 : 28) * dt
    if (wish.lengthSq()) {
      v.addScaledVector(wish, dt * (v.dot(wish) < 14 ? 23 : 4))
      const lateral = wish.clone().cross(UP)
      v.addScaledVector(lateral, -v.dot(lateral) * dt * 1.6)
    }
  }
  v.clampLength(0, keys.dive ? 52 : 43)
  p.addScaledVector(v, dt)
  if (line) {
    const delta = p.clone().sub(line.point),
      d = delta.length()
    if (d > line.length) p.addScaledVector(delta, (line.length - d) / d)
  }
  collide(a, boxes, wish, dt)
  if (line) {
    const offset = line.point.clone().sub(p),
      d = offset.length()
    const blocked = ray(boxes, p, offset.clone().normalize(), d - 0.08)
    if (
      (line.overhead && offset.dot(f) < 4.5) ||
      blocked ||
      d < 4 ||
      line.age > 2.25 ||
      offset.y < 1 ||
      (line.age > 0.26 && offset.dot(f) < -6 && v.y > 0)
    )
      detach(a)
  }
  if (Math.abs(p.x) > 334 || Math.abs(p.z) > 334) {
    for (const axis of ['x', 'z'])
      if (Math.abs(p[axis]) > 334) {
        p[axis] = Math.sign(p[axis]) * 334
        v[axis] *= -0.25
      }
  }
}
