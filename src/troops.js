import * as T from 'three'
import { clamp, ray } from './motion.js'
import { walk } from './actors.js'
import { ease, sample } from './limbs.js'

// How a mercenary carries himself: holding a rifle or a sword, taking a hit,
// going down and letting go of whatever was in his hands. Nothing in here decides
// anything. It runs after the gait and lays itself over it.
const V = T.Vector3
const DOWN = new V(0, -1, 0)
const quat = () => new T.Quaternion()
const { damp, lerp } = T.MathUtils
// Joints of the Blender rig, in metres from the aiming joint between the shoulders.
const GUN = new V(0.117, -0.098, -0.366)
const ELBOW = { R: new V(0.329, -0.229, -0.226), L: new V(-0.231, -0.245, -0.293) }
const PALM = { R: new V(0.117, -0.098, -0.366), L: new V(0.064, -0.079, -0.541) }
const sides = [
  [-1, 'L'],
  [1, 'R'],
]
export const coats = {
  rifle: 0xfff0d8,
  lancer: 0x98c9ff,
  heavy: 0xb9b28a,
  sniper: 0x7c6f94,
  duelist: 0x39404f,
}

// Kit-built gear turns one mercenary rig into five recognizable threats.
export function equip(obj, type, kit) {
  const { j } = obj
  if (!j?.body) return
  const add = (name, parent, x, y, z, k = 1, rx = 0, ry = 0, rz = 0) => {
    if (!parent || !kit?.[name]) return null
    const m = kit[name]()
    m.position.set(x, y, z)
    m.rotation.set(rx, ry, rz)
    m.scale.setScalar(k)
    parent.add(m)
    obj.kit.push(m)
    return m
  }
  // Weapons sit on the rifle's own joint, so they fall with it.
  const held = (name, x, y, z, k, rx) => add(name, j.gun, x - GUN.x, y - GUN.y, z - GUN.z, k, rx)
  obj.kit = []
  obj.loose = [j.gun]
  if (type === 'heavy') {
    obj.shield = add('Shield', j.aim, -0.2, -0.42, -0.6, 0.92)
    held('Minigun', 0.2, -0.06, -0.2, 1.05)
    add('Pack', j.body, 0, 0.36, 0.24)
    for (const s of [-1, 1]) add('Pauldron', j.body, s * 0.27, 0.5, 0, 1, 0, s < 0 ? Math.PI : 0)
    if (obj.shield) obj.loose.push(obj.shield)
  }
  if (type === 'sniper') held('Longrifle', 0.11, 0.02, -0.3, 1.1)
  if (type === 'lancer') {
    held('Baton', 0.16, -0.02, -0.42, 1, -1.05)
    add('Pack', j.body, 0, 0.38, 0.2, 0.62)
  }
  if (type === 'duelist') {
    obj.saber = add('Saber', j.aim, 0.1, -0.3, -0.4)
    add('Mask', j.head, 0, 0.075, -0.045)
    add('Mantle', j.armR, 0.03, 0.06, 0.0, 1, 0, 0, -0.16)
    add('Mantle', j.armL, -0.03, 0.06, 0.0, 1, 0, Math.PI, 0.16)
    add('Tasset', j.body, 0, 0.0, 0)
    add('Scabbard', j.body, -0.235, 0.0, -0.05, 1, -0.32, 0.12)
    obj.loose = obj.saber ? [obj.saber] : []
    // The rifle modelled into the rig stays at home.
    if (j.gun) j.gun.scale.setScalar(1e-4)
  }
  obj.rest = [...Object.values(j), ...obj.kit].map((o) => [o, o.position.clone(), o.quaternion.clone()])
}
// Rigs are reused, so the next man starts from a clean pose.
export function revive(obj) {
  for (const [o, p, q] of obj.rest ?? []) {
    o.position.copy(p)
    o.quaternion.copy(q)
  }
  for (const o of obj.kit ?? []) o.visible = true
  obj.userData.burn?.(0)
}

// Bend one arm so that its palm comes to `target`, all measured from the aiming
// joint. The rest pose holds a rifle, so bones turn from there.
const from = new V(),
  along = new V(),
  side = new V(),
  bone = new V()
function grasp(j, l, target, pole, weight = 1) {
  const upper = j['arm' + l],
    lower = j['fore' + l]
  if (!upper || weight <= 0) return
  const first = ELBOW[l].distanceTo(from.copy(upper.position)),
    second = PALM[l].distanceTo(ELBOW[l])
  along.copy(target).sub(upper.position)
  const d = clamp(along.length(), Math.abs(first - second) + 0.02, first + second - 0.004)
  along.normalize()
  const open = Math.acos(clamp((d * d + first * first - second * second) / (2 * d * first), -1, 1))
  side.copy(pole).addScaledVector(along, -pole.dot(along))
  if (side.lengthSq() < 1e-6) side.set(0, -1, 0)
  bone.copy(along).multiplyScalar(Math.cos(open)).addScaledVector(side.normalize(), Math.sin(open))
  const q = quat().setFromUnitVectors(from.copy(ELBOW[l]).sub(upper.position).normalize(), bone)
  // The forearm runs from the new elbow to the palm, seen from the upper arm.
  const reach = along.multiplyScalar(d).addScaledVector(bone, -first).normalize()
  reach.applyQuaternion(q.clone().invert())
  upper.quaternion.slerp(q, weight)
  lower.quaternion.slerp(
    quat().setFromUnitVectors(from.copy(PALM[l]).sub(ELBOW[l]).normalize(), reach),
    weight
  )
}

// --- Sword ---------------------------------------------------------------------
// A pose is the grip (right, up, ahead), the way the blade points and the way its
// edge faces. Two cuts: down from the right shoulder, and back up from the left hip.
const guard = [0.1, -0.33, 0.4, -0.1, 0.8, 0.6, 0, -0.5, 0.85]
const strokes = [
  [
    [0.55, 0.2, 0.2, 0.14, 0.34, 0.72, -0.62, 0.1, 0.8, 0.6],
    [0.88, 0.24, 0.24, 0.1, 0.42, 0.62, -0.68, 0.1, 0.8, 0.6],
    [1, 0.06, 0.02, 0.56, 0.02, 0.5, 0.86, -0.25, -0.85, 0.45],
    [1.12, -0.18, -0.42, 0.46, -0.62, -0.38, 0.68, -0.6, -0.78, 0],
    [1.5, -0.24, -0.46, 0.34, -0.78, -0.3, 0.5, -0.5, -0.85, 0],
  ],
  [
    [0.5, -0.24, -0.34, 0.24, -0.86, -0.28, -0.3, 0.3, -0.5, 0.8],
    [0.86, -0.27, -0.36, 0.2, -0.84, -0.32, -0.42, 0.3, -0.5, 0.8],
    [1, 0.02, -0.16, 0.56, 0.0, 0.1, 1, 0.9, 0.4, 0],
    [1.14, 0.36, 0.06, 0.4, 0.84, 0.42, 0.34, 0.6, 0.8, 0],
    [1.5, 0.4, 0.04, 0.3, 0.86, 0.44, 0.1, 0.4, 0.9, 0],
  ],
]
// Where the blade goes to meet a round: across the chest either way, or upright.
const blocks = [
  [0.12, -0.16, 0.44, -0.86, 0.46, 0.2, 0, 0.3, 1],
  [-0.1, -0.2, 0.44, 0.84, 0.5, 0.2, 0, 0.3, 1],
  [0.04, -0.3, 0.46, -0.16, 0.98, 0.08, 0, 0, 1],
  [0.16, -0.06, 0.42, -0.62, -0.74, 0.3, 0, 0, 1],
]
const basis = new T.Matrix4(),
  point = new V(),
  edge = new V(),
  across = new V()
function wield(obj, pose) {
  const { j, saber } = obj
  point.set(pose[3], pose[4], -pose[5]).normalize()
  edge.set(pose[6], pose[7], -pose[8])
  edge.addScaledVector(point, -edge.dot(point)).normalize()
  const z = point.clone().negate(),
    y = edge.clone().negate()
  saber.quaternion.setFromRotationMatrix(basis.makeBasis(across.crossVectors(y, z), y, z))
  saber.position.set(pose[0], pose[1], -pose[2])
  // Right hand under the guard, left hand at the end of the grip.
  for (const [s, l] of sides)
    grasp(
      j,
      l,
      z
        .clone()
        .multiplyScalar(s > 0 ? -0.03 : 0.115)
        .add(saber.position),
      new V(s * 0.75, -0.7, 0.25)
    )
}
// Follow what the fencer is doing: guard, cut or block.
function fence(e, dt) {
  const { obj } = e
  if (!obj.saber) return 0
  const state = (e.blade ??= { pose: guard.slice(), turn: 0 })
  const swing = e.windup > 0 || e.after > 0
  let goal = guard,
    rate = 9
  if (swing) {
    const keys = strokes[e.stroke ?? 0]
    // Time runs to 1 at contact, and on from there.
    const u = e.windup > 0 ? 1 - e.windup / e.tell : 1 + (0.34 - e.after) / 0.68
    if (u < 0.5) goal = keys[0].slice(1)
    else goal = sample(keys, u)
    rate = u < 0.5 ? 13 : 60
    state.turn = damp(state.turn, (e.stroke ? 1 : -1) * (u < 0.94 ? 0.42 : -0.5), u < 0.94 ? 8 : 26, dt)
  } else {
    if (e.block > 0) {
      goal = blocks[e.parried ?? 0]
      rate = 46
    } else if (e.stagger > 0) {
      goal = [0.34, -0.42, 0.22, 0.72, -0.42, 0.3, 0, -1, 0]
      rate = 12
    } else if (!e.alert) goal = [0.26, -0.5, 0.2, 0.3, -0.7, 0.55, 0, -0.6, -0.5]
    state.turn = damp(state.turn, 0, 7, dt)
  }
  const k = 1 - Math.exp(-dt * rate)
  state.pose = state.pose.map((v, i) => v + (goal[i] - v) * k)
  wield(obj, state.pose)
  return state.turn
}

// --- Taking a hit -----------------------------------------------------------------
// Each hit kicks a damped spring, so blows add up and always settle again.
export function jolt(e, push, force) {
  const s = (e.sway ??= { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 })
  const yaw = e.obj.rotation?.y ?? 0,
    n = Math.hypot(push.x, push.z)
  // Which way the blow goes, seen by the man himself. Ahead is -z.
  const c = Math.cos(yaw),
    k = Math.sin(yaw)
  const x = n > 0.01 ? (push.x * c - push.z * k) / n : 0,
    z = n > 0.01 ? (push.x * k + push.z * c) / n : 0.6
  s.vx += z * force * 7
  s.vz -= x * force * 7
  // Rounds rarely hit dead centre, so the chest turns as well.
  s.vy += (Math.random() - 0.5) * force * 11
  s.back = z > -0.2
  s.arm = Math.random() < 0.5 ? 'L' : 'R'
}
function settle(s, dt) {
  const n = Math.max(1, Math.ceil(dt / 0.02))
  for (let i = 0; i < n; i++)
    for (const a of ['x', 'y', 'z']) {
      s['v' + a] += (-150 * s[a] - 13 * s['v' + a]) * (dt / n)
      s[a] = clamp(s[a] + s['v' + a] * (dt / n), -0.75, 0.75)
    }
}
// Everything a living mercenary does on top of his walk.
export function bear(e, dt, t) {
  const { obj } = e,
    { j } = obj
  if (!j?.body) return
  const s = (e.sway ??= { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 })
  settle(s, dt)
  const turn = e.type === 'duelist' ? fence(e, dt) : 0
  // Doubled up after a heavy blow, and never quite upright again once badly hurt.
  e.reel = damp(e.reel ?? 0, e.stagger > 0 ? 1 : 0, e.stagger > 0 ? 16 : 6, dt)
  const reel = e.reel,
    hurt = e.hp < e.max * 0.45 && !e.rules.flying ? 1 : 0
  e.limp = damp(e.limp ?? 0, hurt, 3, dt)
  const sway = Math.sin(t * 11 + e.i) * reel
  const pitch = s.x * 0.62 + (s.back ? 0.34 : -0.5) * reel - 0.15 * e.limp
  j.body.rotation.x = pitch
  j.body.rotation.y += s.y * 0.8 + turn
  j.body.rotation.z += s.z * 0.6 + 0.1 * sway + 0.05 * e.limp * Math.sin(t * 9 + e.i)
  j.body.position.y -= 0.11 * reel + 0.03 * e.limp
  // The head is whipped round after the chest and looks down while he reels.
  j.head.rotation.x += s.x * 0.9 - 0.34 * reel
  j.head.rotation.y -= s.y * 0.9 + turn * 0.8
  j.head.rotation.z = s.z * 0.8
  // Feet stay where they are while everything above them gives.
  const lunge = e.type === 'duelist' && e.windup <= 0 ? clamp((e.after ?? 0) / 0.2, 0, 1) : 0
  for (const [i, l] of sides) {
    const front = i > 0 === !e.stroke
    j['leg' + l].rotation.x += -pitch * 0.85 + reel * (i > 0 ? 0.52 : -0.18) + lunge * (front ? 0.72 : -0.5)
    j['leg' + l].rotation.z += i * 0.1 * reel - j.body.rotation.z * 0.7
    j['shin' + l].rotation.x -= reel * (i > 0 ? 0.74 : 0.46) + 0.1 * e.limp + lunge * (front ? 0.66 : 0.24)
    j['ankle' + l].rotation.x += reel * 0.2
  }
  j.body.position.y -= 0.11 * lunge
  if (e.type === 'duelist') return
  // The muzzle is knocked off line, and one hand lets go to clutch the wound.
  j.aim.rotation.x += s.x * 0.5 - 0.5 * reel
  j.aim.rotation.y = s.y * 0.7 + (s.arm === 'L' ? -0.5 : 0.16) * reel
  j.aim.rotation.z = s.z * 0.4
  const free = s.arm ?? 'L'
  for (const [i, l] of sides) {
    const rest = PALM[l]
    const w = l === free && e.type !== 'heavy' ? reel : 0
    // At rest this is exactly the grip the rig was modelled with.
    const elbow = ELBOW[l].clone().sub(j['arm' + l]?.position ?? across.set(0, 0, 0))
    grasp(
      j,
      l,
      new V(lerp(rest.x, -i * 0.03, w), lerp(rest.y, -0.27, w), lerp(rest.z, -0.27, w)),
      elbow.lerp(across.set(i * 0.3, -0.5, 0.05), w)
    )
  }
}

// --- Going down --------------------------------------------------------------------
// Three ways: the knees give and he topples, a cut spins him round on the way, or
// the blow takes him off his feet. Every one of them ends flat on the floor.
const LIE = { back: 1.26, front: -1.49 }
export function perish(e, push, how) {
  const { obj } = e
  const yaw = obj.rotation?.y ?? 0
  const flat = Math.hypot(push.x, push.z)
  const local = flat > 0.1 ? (push.x * Math.sin(yaw) + push.z * Math.cos(yaw)) / flat : 0.4
  const thrown = ['finisher', 'slam', 'strike', 'fall'].includes(how) || (how === 'parry' && flat > 4)
  const s = Math.random() < 0.5 ? -1 : 1
  e.fate = {
    kind: thrown ? 'thrown' : how === 'blade' ? 'spun' : 'dropped',
    // A man hit from the front falls back half of the time, and on his face otherwise.
    back: thrown ? local > -0.2 : local > 0.1 && Math.random() < 0.55,
    side: s,
    seed: Math.random() * 6,
    pitch: obj.rotation?.x ?? 0,
    roll: 0,
    landed: 0,
    lean: e.sway?.x ?? 0,
    drops: [],
  }
  if (thrown) {
    e.spin.set((e.fate.back ? 1 : -1) * (3.6 + Math.random() * 3.4), (Math.random() - 0.5) * 3.4, s * 1.1)
  } else {
    e.v.multiplyScalar(0.4).setY(0)
    e.spin.set(0, how === 'blade' ? s * 6.5 : s * 0.9, 0)
  }
}
const world = new T.Matrix4(),
  inverse = new T.Matrix4(),
  scale = new V()
// Let go of what he was holding. It keeps its place in the world from then on.
function release(e) {
  const { obj, fate } = e
  for (const node of obj.loose ?? []) {
    if (!node?.visible || node.scale.x < 0.01) continue
    node.updateWorldMatrix(true, false)
    const p = new V(),
      q = quat()
    node.matrixWorld.decompose(p, q, scale)
    fate.drops.push({
      node,
      p,
      q,
      size: scale.clone(),
      v: e.v
        .clone()
        .multiplyScalar(0.55)
        .add(new V((Math.random() - 0.5) * 2.4, 1.4 + Math.random() * 1.6, (Math.random() - 0.5) * 2.4)),
      w: new V().randomDirection().multiplyScalar(4 + Math.random() * 5),
      still: false,
    })
  }
}
const turning = quat(),
  long = new V()
function tumble(e, dt, boxes, clatter) {
  for (const d of e.fate.drops) {
    if (!d.still) {
      d.v.y -= 19 * dt
      const reach = Math.max(0.3, -d.v.y * dt + 0.3)
      const hit = d.v.y < 0 ? ray(boxes, point.copy(d.p).setY(d.p.y + 0.25), DOWN, reach + 0.25) : null
      d.p.addScaledVector(d.v, dt)
      const angle = d.w.length() * dt
      if (angle > 1e-5) d.q.premultiply(turning.setFromAxisAngle(long.copy(d.w).normalize(), angle))
      if (hit && d.p.y < hit.point.y + 0.06) {
        d.p.y = hit.point.y + 0.06
        if (d.v.y < -2.2) clatter(d.p)
        d.v.set(d.v.x * 0.5, d.v.y < -1.6 ? -d.v.y * 0.3 : 0, d.v.z * 0.5)
        d.w.multiplyScalar(0.5)
      }
      if (hit && Math.abs(d.v.y) < 1) {
        // Long things come to rest along the floor.
        long.set(0, 0, -1).applyQuaternion(d.q)
        const level = across.copy(long).setY(0)
        if (level.lengthSq() > 0.001)
          d.q.premultiply(
            turning
              .identity()
              .slerp(quat().setFromUnitVectors(long, level.normalize()), 1 - Math.exp(-dt * 14))
          )
        if (d.v.length() < 0.12 && d.w.length() < 0.3 && Math.abs(long.y) < 0.03) d.still = true
      }
    }
    const { node } = d
    node.parent.updateWorldMatrix(true, false)
    world.compose(d.p, d.q, d.size)
    inverse
      .copy(node.parent.matrixWorld)
      .invert()
      .multiply(world)
      .decompose(node.position, node.quaternion, scale)
  }
}

const hips = 0.97
// One frame of a fall. Returns true once there is nothing left to see.
export function collapse(e, dt, t, boxes, { floor, burst, thud, clatter }) {
  const { obj, fate } = e,
    { j } = obj,
    size = e.rules.scale ?? 1
  const time = (e.down += dt)
  const back = fate.back ? 1 : 0
  let flail = 0,
    drop,
    lie
  // Free fall, or a slide that runs out.
  e.v.y -= 24 * dt
  e.point.addScaledVector(e.v, dt)
  const ground = floor(e.point)
  if (fate.kind === 'thrown') {
    // The closer he is to upright, the further the hips stay off the floor.
    const upright = Math.abs(Math.cos(fate.pitch)) * (fate.landed ? Math.exp(-fate.landed * 7) : 1)
    const rest = ground + (0.22 + 0.5 * upright) * size
    if (e.point.y <= rest) {
      const speed = -e.v.y
      e.point.y = rest
      if (!fate.landed) {
        fate.landed = 1e-3
        // Whichever way he is facing when he comes down is how he stays.
        const near = (lay) => lay + Math.round((fate.pitch - lay) / (Math.PI * 2)) * Math.PI * 2
        const [a, b] = [near(LIE.back), near(LIE.front)]
        fate.back = Math.abs(a - fate.pitch) < Math.abs(b - fate.pitch)
        fate.flat = fate.back ? a : b
      }
      if (speed > 4) thud(e.point, clamp(speed / 14, 0.3, 1))
      e.v.set(e.v.x * Math.exp(-dt * 30), speed > 5 ? speed * 0.24 : 0, e.v.z * Math.exp(-dt * 30))
      if (Math.hypot(e.v.x, e.v.z) > 2 && Math.random() < dt * 30) burst(e.point, 2)
    }
    if (fate.landed) {
      fate.landed += dt
      e.v.x *= Math.exp(-dt * 3.2)
      e.v.z *= Math.exp(-dt * 3.2)
      fate.pitch = damp(fate.pitch, fate.flat, 10, dt)
      fate.roll = damp(fate.roll, 0.1 * fate.side, 8, dt)
      e.spin.multiplyScalar(Math.exp(-dt * 6))
      flail = Math.exp(-fate.landed * 5)
    } else {
      fate.pitch += e.spin.x * dt
      fate.roll = damp(fate.roll, 0.5 * fate.side, 2, dt)
      flail = 1
    }
    obj.rotation.y += e.spin.y * dt
    lie = fate.landed ? ease(fate.landed / 0.45) : 0
    drop = 1
  } else {
    // The knees give way first. Then the weight above them does the rest.
    drop = ease(time / 0.4)
    const over = clamp((time - 0.3) / 0.56, 0, 1)
    lie = over * over * (fate.kind === 'spun' ? 1 : 0.9 + 0.1 * over)
    const lay = fate.back ? LIE.back : LIE.front
    const buckle = fate.back ? 0.18 : -0.22
    const knock = 0.5 * fate.lean * Math.exp(-time * 6)
    // A small bounce when the plates meet the floor.
    const since = time - 0.86
    const bounce = since > 0 ? Math.exp(-since * 11) * Math.abs(Math.sin(since * 17)) * 0.13 : 0
    fate.pitch = lerp(buckle * drop, lay, lie) + knock - Math.sign(lay) * bounce
    fate.roll = fate.side * (0.14 * drop * (1 - lie) + 0.16 * lie)
    if (since > 0 && !fate.landed) {
      fate.landed = 1
      thud(e.point, 0.55)
    }
    obj.rotation.y += e.spin.y * dt
    e.spin.y *= Math.exp(-dt * (lie > 0.4 ? 7 : 2.6))
    const height = lerp(lerp(hips, fate.back ? 0.5 : 0.56, drop), 0.22, Math.sqrt(lie)) * size
    if (e.point.y < ground + height) {
      e.point.y = ground + height
      e.v.y = Math.max(0, e.v.y)
    } else if (e.point.y < ground + height + 0.5) {
      e.point.y = ground + height
      e.v.y = 0
    } else if (!fate.falling) {
      // Over the edge after all.
      fate.falling = true
      fate.kind = 'thrown'
      fate.landed = 0
      e.spin.set((fate.back ? 1 : -1) * 2.5, e.spin.y, 0)
    }
    e.v.x *= Math.exp(-dt * 5)
    e.v.z *= Math.exp(-dt * 5)
    flail = 0.3 * (1 - lie) * drop
  }
  obj.rotation.x = fate.pitch
  obj.rotation.z = fate.roll

  // Limbs: thrown about in the air, then wherever they come to rest.
  const wild = (n) => Math.sin(time * (9 + n * 1.7) + fate.seed + n * 2.1)
  j.body.rotation.set(
    0.1 * wild(1) * flail - (back ? 0.05 : 0) * lie,
    0.3 * wild(2) * flail,
    0.12 * fate.side * lie
  )
  j.body.position.y = hips
  j.head.rotation.set(
    lerp(0.5 * wild(3) * flail - 0.4 * drop * (1 - lie), back ? 0.16 : 0.12, lie),
    lerp(0.4 * wild(4) * flail, fate.side * (back ? 0.5 : 0.95), lie),
    0.3 * wild(5) * flail
  )
  for (const [i, l] of sides) {
    const bent = i === fate.side
    // On his back one knee stays up. On his front the toes point away.
    const end = back
      ? [bent ? 0.98 : 0.3, bent ? -1.18 : -0.06, bent ? 0.2 : -0.5]
      : [bent ? 0.34 : 0.02, bent ? -0.7 : -0.1, -1.12]
    const mid = fate.kind === 'thrown' ? [0.45, -0.7, -0.3] : back ? [1.0, -1.3, 0.2] : [0.14, -1.58, -0.9]
    const pose = (n) => lerp(mid[n] * drop + (n < 2 ? 0.55 : 0.2) * wild(6 + n + i) * flail, end[n], lie)
    j['leg' + l].rotation.set(pose(0), 0, i * lerp(0.11, bent ? 0.34 : 0.17, lie))
    j['shin' + l].rotation.set(Math.min(0.02, pose(1)), 0, 0)
    j['ankle' + l].rotation.set(pose(2), 0, 0)
  }
  const { aim } = j
  const loose = ease((time - (fate.kind === 'thrown' ? 0.04 : 0.14)) / 0.3)
  aim.rotation.set(
    lerp(aim.rotation.x, 0, Math.min(1, dt * 7)),
    lerp(aim.rotation.y, 0, Math.min(1, dt * 7)),
    0
  )
  if (loose > 0 && !fate.freed) {
    fate.freed = true
    release(e)
  }
  for (const [i, l] of sides) {
    const high = i === fate.side
    // Palms end on the floor: behind the chest on his back, in front of it otherwise.
    const end = back
      ? [i * (high ? 0.56 : 0.5), high ? 0.16 : -0.34, 0.13]
      : [i * (high ? 0.4 : 0.47), high ? 0.34 : -0.36, -0.15]
    const limp = [i * 0.36, -0.52, -0.12]
    const air = [i * (0.5 + 0.16 * wild(11 + i)), 0.18 * wild(12 + i) + 0.1, -0.2 + 0.3 * wild(13 + i)]
    const way = limp.map((v, n) =>
      lerp(lerp(v, air[n], fate.kind === 'thrown' ? flail : 0.25 * flail), end[n], lie)
    )
    const rest = PALM[l].toArray()
    grasp(
      j,
      l,
      new V(...rest.map((v, n) => lerp(v, way[n], loose))),
      new V(i, -0.5 + 0.4 * lie, back ? 0.3 : lerp(0.5, -0.1, lie))
    )
  }
  obj.position.copy(e.point).sub(across.set(0, hips * size, 0).applyQuaternion(obj.quaternion))
  tumble(e, dt, boxes, clatter)

  // What is left burns away into the same dust that killed him.
  const gone = clamp((time - 3.1) / 1.15, 0, 1)
  if (gone > 0) {
    obj.userData.burn?.(gone)
    for (const o of obj.kit ?? []) o.visible = gone < 0.32
    if (Math.random() < dt * 40 * (1 - gone)) burst(e.point, 1)
  }
  return gone >= 1
}

// For rigs without bones, such as the stand-ins used in tests.
export const jointed = (obj) => !!obj.j?.body && !!obj.j?.aim
// A picture of the stance for the showroom.
export function pose(obj, type, t) {
  const e = (obj.userData.model ??= {
    obj,
    type,
    i: 0,
    hp: 1,
    max: 1,
    alert: 1,
    windup: 0,
    after: 0,
    stagger: 0,
    rules: {},
  })
  walk(obj, t, 0.04)
  bear(e, 0.016, t)
}
