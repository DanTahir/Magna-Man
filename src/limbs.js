import * as T from 'three'
import { clamp } from './motion.js'

// Whole-arm and whole-leg poses for the suit: where a hand or boot should be,
// worked back to the shoulder or hip. Everything here runs after the basic pose
// in actors.js and lays itself over it by weight.
const V = T.Vector3
const TAU = Math.PI * 2
export const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t))
const quat = () => new T.Quaternion()
const basis = new T.Matrix4()
const frameOf = (x, y, z, out) => out.setFromRotationMatrix(basis.makeBasis(x, y, z))

// Bend an arm (or a leg, with `knee`) so that its end comes to `target`. The joint
// in the middle points towards `pole`. Limbs hang down their own -y axis, elbows
// fold towards -z and knees towards +z. Returns false on a rig without bones.
export function reach(upper, lower, length, target, pole, weight = 1, knee = false) {
  const first = lower.position.length()
  if (first < 0.05 || weight <= 0) return false
  const from = upper.getWorldPosition(new V()),
    along = target.clone().sub(from)
  const d = clamp(along.length(), Math.abs(first - length) + 0.02, first + length - 0.004)
  along.normalize()
  const open = Math.acos(clamp((d * d + first * first - length * length) / (2 * d * first), -1, 1))
  const fold = Math.acos(clamp((d * d - first * first - length * length) / (2 * first * length), -1, 1))
  const side = pole.clone().addScaledVector(along, -pole.dot(along))
  if (side.lengthSq() < 1e-6) side.set(along.y, -along.x, 0)
  side.normalize()
  const bone = along.multiplyScalar(Math.cos(open)).addScaledVector(side, Math.sin(open))
  const z = side.addScaledVector(bone, -side.dot(bone)).normalize()
  if (knee) z.negate()
  const y = bone.negate()
  const q = frameOf(new V().crossVectors(y, z), y, z, quat())
  q.premultiply(upper.parent.getWorldQuaternion(quat()).invert())
  upper.quaternion.slerp(q, weight)
  lower.quaternion.slerp(quat().setFromAxisAngle(new V(1, 0, 0), knee ? -fold : fold), weight)
  upper.updateWorldMatrix(false, true)
  return true
}
// Give a bone an orientation in the world, whatever its parents are doing.
function orient(bone, q, weight = 1) {
  bone.quaternion.slerp(q.premultiply(bone.parent.getWorldQuaternion(quat()).invert()), weight)
  bone.updateWorldMatrix(false, true)
}

// --- Sword -------------------------------------------------------------------
// Three cuts, all of them level: a forehand from right to left, the backhand on
// its way back, and a full turn on the heel. Each row gives the time in seconds,
// where the grip is (right, up and ahead of the point between the shoulders, in
// metres), which way the blade points (degrees to the right of straight ahead),
// and how far the chest is wound to the left. Chest first, then arm, then wrist.
export const CONTACT = 0.11
export const cuts = [
  {
    lock: 0.3,
    way: 1,
    pole: [0.55, -0.8, -0.1],
    lead: 1,
    keys: [
      [0.07, 0.5, -0.02, -0.2, 142, -0.78],
      [0.115, 0.3, -0.11, 0.54, 22, -0.1],
      [0.17, -0.27, -0.13, 0.52, -68, 0.58],
      [0.25, -0.46, -0.1, 0.24, -122, 0.84],
      [0.34, -0.45, -0.12, 0.12, -142, 0.78],
      [0.56, -0.2, -0.42, 0.24, -118, 0.2],
    ],
  },
  {
    lock: 0.3,
    way: -1,
    pole: [0.42, -0.34, 0.84],
    lead: -1,
    keys: [
      [0.07, -0.42, -0.06, 0.2, -138, 0.82],
      [0.115, 0.05, -0.08, 0.58, -20, 0.2],
      [0.17, 0.52, -0.05, 0.4, 68, -0.44],
      [0.25, 0.68, -0.05, 0.04, 116, -0.72],
      [0.34, 0.66, -0.08, -0.06, 132, -0.68],
      [0.56, 0.4, -0.5, 0.06, 104, -0.15],
    ],
  },
  {
    lock: 0.4,
    way: 1,
    pole: [0.5, -0.84, -0.1],
    lead: 1,
    turn: [0.05, 0.38],
    keys: [
      [0.07, 0.54, -0.04, -0.14, 138, -0.66],
      [0.13, 0.46, -0.12, 0.44, 42, -0.16],
      [0.3, 0.3, -0.14, 0.56, 6, 0.24],
      [0.38, -0.2, -0.14, 0.54, -58, 0.6],
      [0.46, -0.42, -0.12, 0.28, -112, 0.78],
      [0.66, -0.2, -0.42, 0.24, -112, 0.2],
    ],
  },
]
// A smooth curve through rows of [time, ...values].
export function sample(keys, t) {
  const n = keys.length - 1
  if (t <= keys[0][0]) return keys[0].slice(1)
  if (t >= keys[n][0]) return keys[n].slice(1)
  let i = 0
  while (keys[i + 1][0] < t) i++
  const a = keys[Math.max(0, i - 1)],
    b = keys[i],
    c = keys[i + 1],
    d = keys[Math.min(n, i + 2)]
  const h = c[0] - b[0],
    u = (t - b[0]) / h
  return b.slice(1).map((from, k) => {
    k++
    const m0 = i ? ((c[k] - a[k]) / (c[0] - a[0])) * h : 0,
      m1 = i < n - 1 ? ((d[k] - b[k]) / (d[0] - b[0])) * h : 0
    const u2 = u * u,
      u3 = u2 * u
    return from * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + c[k] * (3 * u2 - 2 * u3) + m1 * (u3 - u2)
  })
}

// Follow the cut that is under way. The arm carries on through after `a.blade`
// has run out, so a single cut still ends properly and a second one flows on.
export function swordplay(hero, a, dt) {
  const state = (hero.userData.cut ??= { t: 9, blade: 0, n: 0 })
  const blade = a.blade || 0,
    n = a.swing ?? 0
  if (blade > state.blade + 0.02) {
    state.chained = state.pose
    state.n = cuts[n] ? n : 0
    state.fresh = true
  }
  const cut = cuts[state.n]
  state.t = blade > 0 ? cut.lock - blade : state.fresh ? 0 : state.t + dt
  state.fresh = false
  state.blade = blade
  const end = cut.keys.at(-1)[0]
  if (a.fire > 0 || a.zip || state.t > end) state.t = Math.max(state.t, blade > 0 ? 0 : 9)
  const { t } = state
  if (t > end) return (state.pose = null)
  // Start from wherever the last cut left the blade.
  const first = cut.keys[0].slice(1)
  if (state.chained) {
    const from = state.chained.slice()
    // Bring the blade round the short way, behind the back if need be.
    from[3] += 360 * Math.round((first[3] - from[3]) / 360)
    first.splice(0, 5, ...from)
  }
  const keys = [[0, ...first], ...cut.keys]
  const pose = (state.pose = sample(keys, t))
  const turn = cut.turn ? ease((t - cut.turn[0]) / (cut.turn[1] - cut.turn[0])) * TAU : 0
  return {
    cut,
    pose,
    turn,
    t,
    twist: pose[4],
    weight: ease(t / 0.05) * (1 - ease((t - cut.lock) / (end - cut.lock))),
    // The edge only cuts, and only draws its trail, while it is coming round.
    edge: t > 0.06 && t < (cut.turn ? 0.44 : 0.27),
    length: clamp(t / 0.055, 0.03, 1) * (1 - ease((t - cut.lock - 0.02) / (end - cut.lock - 0.04))),
  }
}
// The arm and the blade, in a frame that stays level however the suit leans.
export function wield(hero, move, yaw) {
  const { armL, armR, foreR, sword } = hero.j
  if (!armL || !armR || foreR.position.length() < 0.05) return false
  const { cut, pose, weight } = move,
    [r, u, f, angle] = pose
  const level = quat().setFromAxisAngle(new V(0, 1, 0), yaw)
  const middle = armL.getWorldPosition(new V()).add(armR.getWorldPosition(new V())).multiplyScalar(0.5)
  const grip = new V(r, u, -f).applyQuaternion(level).add(middle)
  const pole = new V(cut.pole[0], cut.pole[1], -cut.pole[2]).applyQuaternion(level)
  reach(armR, foreR, 0.39, grip, pole, weight)
  const a = (angle * Math.PI) / 180,
    pitch = 0.05 * Math.sin(a)
  const along = new V(Math.sin(a) * Math.cos(pitch), pitch, -Math.cos(a) * Math.cos(pitch)).applyQuaternion(
    level
  )
  // The edge leads. Palm up on the forehand, palm down on the way back.
  const edge = new V(0, cut.way, 0).cross(along).normalize()
  const z = along.clone().negate(),
    y = edge.clone().negate(),
    x = new V().crossVectors(y, z)
  // Roll the forearm with the blade, as far as a wrist would need it to.
  const bone = foreR
    .localToWorld(new V(0, -1, 0))
    .sub(foreR.getWorldPosition(new V()))
    .normalize()
  const wx = x.clone().addScaledVector(bone, -x.dot(bone))
  if (wx.lengthSq() > 0.02) {
    wx.normalize()
    const wy = bone.clone().negate()
    orient(foreR, frameOf(wx, wy, new V().crossVectors(wx, wy), quat()), weight)
  }
  const held = frameOf(x, y, z, quat())
  sword.quaternion.copy(held.premultiply(foreR.getWorldQuaternion(quat()).invert()))
  return true
}
// Step into the cut: the front knee bends, the back leg drives.
export function lunge(hero, move, weight) {
  const { cut, t } = move
  const w = weight * ease(t / 0.09) * (1 - ease((t - cut.lock + 0.02) / 0.22))
  if (w <= 0) return 0
  const spin = cut.turn ? Math.sin(Math.PI * clamp((t - 0.04) / 0.3, 0, 1)) : 0
  for (const s of [-1, 1]) {
    const l = s === 1 ? 'R' : 'L',
      leg = hero.j['leg' + l],
      shin = hero.j['shin' + l],
      front = s === cut.lead
    const set = (bone, x, z) => bone.quaternion.slerp(quat().setFromEuler(new T.Euler(x, 0, z)), w)
    // On the turn one foot stays down and the other tucks in behind it.
    set(leg, T.MathUtils.lerp(front ? 0.86 : -0.5, front ? 0.75 : 0.02, spin), s * 0.16)
    set(shin, T.MathUtils.lerp(front ? -0.9 : -0.34, front ? -1.5 : -0.2, spin), 0)
  }
  return w
}

// --- Climbing ----------------------------------------------------------------
// Hands reach, take hold and pull in turn, with the opposite knee driving up.
// `w` fades it in, and `into` points from the chest to the wall.
export function climb(hero, a, dt, w, busy) {
  const { j } = hero
  const state = (hero.userData.climb ??= { phase: 0, held: [true, true] })
  const pace = clamp(1.25 + Math.max(0, a.v.y) * 0.075, 1.5, 3)
  state.phase = (state.phase + dt * pace) % 1
  const into = a.wall.clone().setY(0).normalize().negate(),
    right = new V(-into.z, 0, into.x)
  const spot = (out, up, deep) =>
    a.p
      .clone()
      .addScaledVector(right, out)
      .addScaledVector(into, deep)
      .add(new V(0, up, 0))
  let plant = null
  for (const s of [-1, 1]) {
    const l = s === 1 ? 'R' : 'L'
    // Just over half of each cycle a hand holds on. Then it lets go and reaches.
    const cycle = (at) => {
      const p = (state.phase + at) % 1,
        hold = 0.56
      return p < hold
        ? { on: true, k: p / hold, lift: 0 }
        : {
            on: false,
            k: 1 - ease((p - hold) / (1 - hold)),
            lift: Math.sin((Math.PI * (p - hold)) / (1 - hold)),
          }
    }
    const hand = cycle(s === 1 ? 0 : 0.5)
    if (!busy[s]) {
      // Shoulders are 0.5 m above the middle of the body.
      const at = spot(s * (0.27 + 0.05 * hand.k), 1.09 - 0.76 * hand.k, 0.36 - 0.17 * hand.lift)
      reach(
        j['arm' + l],
        j['fore' + l],
        0.39,
        at,
        right
          .clone()
          .multiplyScalar(s * 0.8)
          .add(new V(0, -0.75, 0))
          .addScaledVector(into, -0.35),
        w
      )
      if (hand.on && !state.held[(s + 1) / 2]) plant = at
      state.held[(s + 1) / 2] = hand.on
    }
    const foot = cycle(s === 1 ? 0.5 : 0)
    const shin = j['shin' + l],
      sole = j['foot' + l]
    const at = spot(s * (0.25 - 0.05 * foot.k), -0.38 - 0.46 * foot.k, 0.2 - 0.13 * foot.lift)
    // Knees splay out to either side of a wall this close.
    const pole = right
      .clone()
      .multiplyScalar(s * 0.95)
      .addScaledVector(into, 0.42)
      .add(new V(0, 0.25, 0))
    if (reach(j['leg' + l], shin, sole?.position.length() ?? 0.41, at, pole, w, true) && sole) {
      // Toes on the wall, heels hanging back.
      const q = quat().setFromAxisAngle(new V(0, 1, 0), Math.atan2(-into.x, -into.z) - s * 0.32)
      orient(sole, q.multiply(quat().setFromAxisAngle(new V(1, 0, 0), 0.42 - 0.3 * foot.lift)), w)
    }
  }
  return plant
}

// --- Shooting ----------------------------------------------------------------
// Both fists come up and stay up between bursts. Each shot kicks its own arm back
// through the elbow, and the shoulder behind it gives a little.
export function gunplay(hero, a, dt) {
  const state = (hero.userData.aim ??= { up: [0, 0], kick: [0, 0], rest: 9, fire: 0 })
  const fire = a.fire || 0
  if (fire > state.fire + 0.01) {
    const s = a.rope ? -a.hand : (a.arm ?? 1)
    state.kick[(s + 1) / 2] = 1
    state.rest = 0
  } else state.rest += dt
  state.fire = fire
  const ready = state.rest < 0.42 && !(a.blade > 0) && !a.zip && !a.slam && !a.guard
  for (const i of [0, 1]) {
    const s = i * 2 - 1
    // One hand may be holding a line, or the wall.
    const free = a.rope ? s !== a.hand : a.wall ? s === (a.arm ?? 1) : true
    const goal = ready && free ? 1 : 0
    state.up[i] += (goal - state.up[i]) * (1 - Math.exp(-dt * (goal ? 34 : 8)))
    if (state.up[i] < 0.004) state.up[i] = 0
    state.kick[i] *= Math.exp(-dt * 15)
  }
  return state
}
export function aimed(hero, aim, direction) {
  const { j } = hero
  const level = direction.clone().setY(0)
  if (level.lengthSq() < 1e-4) return
  level.normalize()
  const right = new V(-level.z, 0, level.x)
  for (const s of [-1, 1]) {
    const i = (s + 1) / 2,
      w = aim.up[i],
      l = s === 1 ? 'R' : 'L'
    if (!w) continue
    const kick = aim.kick[i],
      arm = j['arm' + l]
    // Nearly straight, fists closing in on the middle, elbows low and out.
    const at = arm
      .getWorldPosition(new V())
      .addScaledVector(direction, 0.655 - 0.21 * kick)
      .addScaledVector(right, -s * 0.085)
      .add(new V(0, 0.01 + 0.075 * kick, 0))
    const pole = right
      .clone()
      .multiplyScalar(s * 0.55)
      .add(new V(0, -1, 0))
    reach(arm, j['fore' + l], 0.39, at, pole, w)
  }
}
// Where a round leaves the fist once the arm is up, even if it is still rising.
export function muzzle(hero, s, target) {
  const arm = hero.j[s === 1 ? 'armR' : 'armL']
  if (!arm) return null
  const from = arm.getWorldPosition(new V())
  return from.addScaledVector(target.clone().sub(from).normalize(), 0.72)
}
