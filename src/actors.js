import * as T from 'three'
import { forward, clamp } from './motion.js'

const V = T.Vector3
const identity = new T.Quaternion()
const down = new V(0, -1, 0)

export function poseTitle(hero, t) {
  const j = hero.j
  hero.rotation.set(0.025, Math.PI - 0.61, 0)
  hero.position.y = 0.004 * Math.sin(t * 1.85)
  j.body.rotation.set(-0.043 + 0.012 * Math.sin(t * 1.85), 0.075 + 0.024 * Math.sin(t * 0.85), 0.016)
  j.head.rotation.set(-0.026 + 0.025 * Math.sin(t * 1.03), -0.135 + 0.065 * Math.sin(t * 0.84), -0.06)
  for (const s of [-1, 1]) {
    const l = s === 1 ? 'R' : 'L'
    j['arm' + l].rotation.set(s === 1 ? -0.24 : 0.02, 0, s * (0.255 + 0.016 * Math.sin(t * 1.85)))
    j['fore' + l].rotation.set(s === 1 ? 0.53 : 0.32, 0, -s * 0.15)
    j['leg' + l].rotation.set(0.24 * s, 0, 0.24 * s)
    j['shin' + l].rotation.x = -0.18
  }
}
export function poseHero(hero, a, keys, t, dt) {
  const j = hero.j
  const speed = Math.hypot(a.v.x, a.v.z)
  // Keep the world heading separate from Euler decomposition of the flight pose.
  // Local forward is -Z. At a vertical apex retain the last horizontal bearing.
  const flight = a.rope || (!a.ground && !a.wall)
  const previous = hero.userData.heading ?? -keys.yaw
  const velocityYaw = Math.atan2(-a.v.x, -a.v.z)
  let heading
  if (flight) heading = speed > 0.05 ? velocityYaw : previous
  else {
    const target = a.wall
      ? Math.atan2(a.wall.x, a.wall.z)
      : !a.fire && !a.blade && speed > 2
        ? velocityYaw
        : -keys.yaw
    const delta = Math.atan2(Math.sin(target - previous), Math.cos(target - previous))
    heading = previous + delta * (1 - Math.exp(-dt * 19))
  }
  hero.userData.heading = heading
  const running = a.ground || a.wall
  const amount = running ? clamp((a.wall ? 16 : speed) / 10, 0, 1) : 0
  const phase = (hero.userData.phase = (hero.userData.phase || 0) + dt * (6 + 8 * amount))
  const stride = Math.sin(phase) * amount
  const breath = Math.sin(t * 2.45) * (1 - amount)
  const pull = a.rope ? Math.sin(clamp(a.rope.age * 6, 0, 1) * Math.PI) : 0
  const crouch = a.ground ? (1 - amount) * 0.12 + a.land * 0.48 : 0
  hero.position.copy(a.p)
  const tilt =
    a.wall && !a.rope
      ? -0.19
      : a.ground
        ? (-0.14 * speed) / 14
        : a.rope
          ? clamp(a.v.y / 49, -0.52, 0.51)
          : keys.dive
            ? -1.25
            : -0.31
  const bank = a.rope ? -a.hand * (0.19 + 0.08 * pull) : running ? 0.034 * stride : 0
  const lean = T.MathUtils.damp(hero.userData.bank || 0, bank, 11, dt)
  hero.userData.bank = lean
  hero.rotation.set(tilt, heading, lean, 'YXZ')
  hero.position.add(new V(0, -0.98, 0).applyQuaternion(hero.quaternion))
  hero.position.y += (running ? 0.055 * Math.abs(stride) : 0) - a.land * 0.15
  const smooth = (x, to) => T.MathUtils.damp(x, to, 15, dt)
  const twist = a.blade
    ? Math.sin(14 * a.blade) * 0.52
    : a.rope
      ? a.hand * (0.25 + 0.2 * pull)
      : -stride * 0.23
  j.body.rotation.set(
    smooth(j.body.rotation.x, running ? -crouch - 0.05 + 0.019 * breath : -0.11 + 0.1 * pull),
    smooth(j.body.rotation.y, twist),
    smooth(j.body.rotation.z, a.rope ? a.hand * 0.11 : stride * 0.037)
  )
  // The eyes follow the throw, the pelvis follows the actual velocity.
  const yawDelta = Math.atan2(Math.sin(-keys.yaw - heading), Math.cos(-keys.yaw - heading))
  j.head.rotation.set(
    -tilt * 0.53 + keys.pitch * 0.35 - j.body.rotation.x * 0.66,
    smooth(j.head.rotation.y, clamp(yawDelta, -0.57, 0.57) - j.body.rotation.y * 0.79),
    -lean * 0.37
  )
  hero.updateMatrixWorld()
  const blend = 1 - Math.exp(-dt * 21)
  for (const s of [-1, 1]) {
    const l = s === 1 ? 'R' : 'L',
      arm = j['arm' + l],
      fore = j['fore' + l]
    const attached = a.rope && a.hand === s
    const aim = a.fire && s === (a.rope ? a.hand * -1 : 1)
    const attack = a.blade && s === 1
    const q = new T.Quaternion()
    if (attached || aim) {
      const dst = attached
        ? a.rope.point.clone().sub(arm.getWorldPosition(new V())).normalize()
        : forward(keys.yaw).multiplyScalar(Math.cos(keys.pitch)).setY(Math.sin(keys.pitch))
      q.setFromUnitVectors(
        down,
        dst.applyQuaternion(arm.parent.getWorldQuaternion(new T.Quaternion()).invert())
      )
    } else if (attack) {
      q.setFromEuler(new T.Euler(1, -1.45 + a.blade * 8, 0.28, 'YXZ'))
    } else {
      q.setFromEuler(
        new T.Euler(
          running ? -0.13 - s * stride * 0.97 : keys.dive ? -0.36 : -0.81 + 0.28 * Math.sin(t * 2 + s),
          0,
          s * (running ? 0.21 + breath * 0.015 : a.rope ? 0.74 + 0.29 * pull : keys.dive ? 0.26 : 1.35)
        )
      )
    }
    arm.quaternion.slerp(q, attached || aim ? 1 : blend)
    fore.quaternion.slerp(
      attached || aim
        ? identity
        : new T.Quaternion().setFromAxisAngle(
            new V(1, 0, 0),
            attack ? 0.31 : running ? 0.43 + amount * 0.82 + breath * 0.036 : 0.29
          ),
      blend
    )
    const leg = j['leg' + l],
      shin = j['shin' + l]
    leg.rotation.z = smooth(
      leg.rotation.z,
      s * (running ? 0.18 - 0.095 * amount : 0.22 + (s === a.hand ? 0.19 : 0.04))
    )
    leg.rotation.x = T.MathUtils.lerp(
      leg.rotation.x,
      running
        ? 0.14 + crouch + s * stride * 0.91 + s * 0.135 * (1 - amount)
        : keys.dive
          ? 0.05
          : s === a.hand
            ? 1.05 + 0.23 * pull + 0.13 * Math.sin(t * 3)
            : -0.21 + 0.1 * Math.cos(t * 3),
      blend
    )
    shin.rotation.x = T.MathUtils.lerp(
      shin.rotation.x,
      running
        ? -0.26 - crouch * 0.68 - Math.max(0, Math.cos(phase) * s) * amount * 1.38
        : keys.dive
          ? -0.24
          : s === a.hand
            ? -1.31 - 0.23 * pull
            : -0.74 - 0.23 * Math.cos(t * 3),
      blend
    )
    const foot = j['foot' + l]
    if (foot) {
      const pitch = running
        ? clamp(-leg.rotation.x - shin.rotation.x - tilt, -0.48, 0.52)
        : keys.dive
          ? -0.82
          : s === a.hand
            ? -0.39
            : -0.66
      foot.rotation.x = smooth(foot.rotation.x, pitch)
      foot.rotation.z = -s * (running ? 0.12 : 0.02)
    }
  }
  if (a.ground && !a.wall && j.footL && j.footR) {
    // Lower the pelvis as the knees flex. Measure the nearer boot sole after
    // posing rather than sliding the rigid rig through the pavement.
    const left = j.footL.getWorldPosition(new V()).y
    const right = j.footR.getWorldPosition(new V()).y
    const gap = Math.min(left, right) - 0.106 - (a.p.y - 1)
    hero.position.y -= clamp(gap, -0.07, 0.11) * (1 - amount * 0.76)
  }
  j.sword.visible = a.blade > 0
  j.sword.scale.z = clamp(a.blade * 16, 0.03, 1)
}
export function wrist(hero, s) {
  return hero.j[s === 1 ? 'foreR' : 'foreL'].localToWorld(new V(0, -0.28, -0.08))
}
export function walk(actor, t, pace) {
  if (actor.userData.walk) return actor.userData.walk(t, pace)
  for (const s of [-1, 1]) {
    const side = s === 1 ? 'R' : 'L'
    const step = s * Math.sin(t)
    actor.j['leg' + side].rotation.x = (0.18 + step) * pace
    const shin = actor.j['shin' + side]
    if (shin) shin.rotation.x = -pace * (0.22 + Math.max(0, -Math.cos(t) * s) * 1.05)
    const arm = actor.j['arm' + side]
    if (arm) {
      arm.rotation.set(-0.13 - step * pace * 0.84, 0, s * 0.12)
      actor.j['fore' + side].rotation.x = 0.29 + pace * 0.27
    }
  }
  if (actor.j.head) actor.j.head.rotation.y = Math.sin(0.35 * t) * 0.16
}
