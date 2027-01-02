import * as T from 'three'
import { forward, clamp } from './motion.js'
import { aimed, climb, gunplay, lunge, swordplay, wield } from './limbs.js'
import { present } from './shield.js'

const V = T.Vector3
const identity = new T.Quaternion()
const down = new V(0, -1, 0)
const wrap = (angle) => Math.atan2(Math.sin(angle), Math.cos(angle))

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
  const line = a.rope || a.zip?.line
  const skim = a.wall && a.wallRun === 'side'
  const scale = a.wall && !skim && !line
  const move = swordplay(hero, a, dt),
    aim = gunplay(hero, a, dt),
    aiming = Math.max(...aim.up)
  const cling = (hero.userData.cling = T.MathUtils.damp(
    hero.userData.cling || 0,
    scale ? 1 : 0,
    scale ? 18 : 9,
    dt
  ))
  // Keep the world heading separate from Euler decomposition of the flight pose.
  // Local forward is -Z. At a vertical apex retain the last horizontal bearing.
  const flight = line || (!a.ground && !a.wall)
  const previous = hero.userData.heading ?? -keys.yaw
  const velocityYaw = Math.atan2(-a.v.x, -a.v.z)
  let heading,
    backwards = false
  if (flight) heading = speed > 0.05 ? velocityYaw : previous
  else {
    const target = skim
      ? velocityYaw
      : a.wall
        ? Math.atan2(a.wall.x, a.wall.z)
        : a.blade || speed < 2
          ? -keys.yaw
          : aiming > 0.3
            ? strafe()
            : velocityYaw
    heading = previous + wrap(target - previous) * (1 - Math.exp(-dt * 19))
  }
  // While shooting, the legs run where he is going and the chest turns to the
  // target. Past a right angle he runs backwards instead of twisting any further.
  function strafe() {
    let off = wrap(velocityYaw + keys.yaw)
    backwards = Math.abs(off) > Math.PI / 2
    if (backwards) off = wrap(off + Math.PI)
    return -keys.yaw + clamp(off, -1, 1)
  }
  hero.userData.heading = heading
  const running = a.ground || a.wall
  const amount = running ? clamp((a.wall ? 16 : speed) / 10, 0, 1) : 0
  const phase = (hero.userData.phase = (hero.userData.phase || 0) + (backwards ? -dt : dt) * (6 + 8 * amount))
  const stride = Math.sin(phase) * amount
  const breath = Math.sin(t * 2.45) * (1 - amount)
  const pull = line ? Math.sin(clamp(line.age * 6, 0, 1) * Math.PI) : 0
  const crouch = a.ground ? (1 - amount) * 0.12 + a.land * 0.48 : 0
  hero.position.copy(a.p)
  const attack = move?.weight ?? 0
  let tilt = a.slam
    ? 0.42
    : a.zip
      ? -1.12
      : a.dash > 0.24
        ? -0.62
        : a.wall && !a.rope
          ? skim
            ? -0.3
            : -0.19 + 0.12 * cling
          : a.ground
            ? (-0.14 * speed) / 14
            : a.rope
              ? clamp(a.v.y / 49, -0.52, 0.51)
              : keys.dive
                ? -1.25
                : -0.31
  // Cuts and shots in the air come from an upright body.
  if (flight && !a.zip && !a.slam) tilt = T.MathUtils.lerp(tilt, -0.1, Math.max(attack, aiming * 0.45))
  const bank = skim
    ? 0.62 * Math.sign(a.wall.x * -a.v.z + a.wall.z * a.v.x || 1) * -1
    : a.rope
      ? -a.hand * (0.19 + 0.08 * pull)
      : running
        ? 0.034 * stride * (1 - cling)
        : 0
  const lean = T.MathUtils.damp(hero.userData.bank || 0, bank, 11, dt)
  hero.userData.bank = lean
  // Launches roll into a somersault, and the third cut turns full circle.
  const somersault = a.flip > 0 ? -Math.PI * 2 * (1 - (a.flip / 0.66) ** 1.35) : 0
  // The hips follow the chest into a cut. In flight they keep to the flight path.
  const hips = (move?.turn ?? 0) + (move && !flight ? move.twist * 0.22 * attack : 0)
  hero.rotation.set(tilt + somersault, heading + hips, lean, 'YXZ')
  hero.position.add(new V(0, -0.98, 0).applyQuaternion(hero.quaternion))
  const pull2 = Math.PI * 2 * (hero.userData.climb?.phase ?? 0)
  hero.position.y += (running ? 0.055 * Math.abs(stride) * (1 - cling) : 0) - a.land * 0.15
  if (scale) {
    // Every pull lifts the body, and the weight hangs from the hand that holds.
    hero.position.y += 0.05 * cling * Math.sin(pull2 * 2)
    hero.position.addScaledVector(new V(a.wall.z, 0, -a.wall.x).normalize(), 0.04 * cling * Math.sin(pull2))
  }
  const smooth = (x, to) => T.MathUtils.damp(x, to, 15, dt)
  // The eyes follow the throw, the pelvis follows the actual velocity.
  const yawDelta = wrap(-keys.yaw - heading)
  let twist = a.rope ? a.hand * (0.25 + 0.2 * pull) : -stride * 0.23 * (1 - cling)
  twist = T.MathUtils.lerp(
    twist,
    clamp(yawDelta, -1.1, 1.1) * 0.8 + 0.09 * (aim.kick[0] - aim.kick[1]),
    aiming
  )
  j.body.rotation.set(
    smooth(
      j.body.rotation.x,
      (running ? -crouch - 0.05 + 0.019 * breath : -0.11 + 0.1 * pull) - 0.1 * attack + 0.06 * cling
    ),
    smooth(j.body.rotation.y, twist + 0.16 * cling * Math.cos(pull2)),
    smooth(j.body.rotation.z, a.rope ? a.hand * 0.11 : stride * 0.037 + 0.17 * cling * Math.cos(pull2))
  )
  // A cut starts in the waist, so the chest keeps exactly to its timing.
  if (move)
    j.body.rotation.y = T.MathUtils.lerp(
      j.body.rotation.y,
      move.twist + (flight ? clamp(yawDelta, -0.9, 0.9) * 0.6 : 0),
      attack
    )
  j.head.rotation.set(
    -tilt * 0.53 + keys.pitch * 0.35 - j.body.rotation.x * 0.66 + 0.34 * cling,
    smooth(j.head.rotation.y, clamp(yawDelta, -0.57, 0.57) - clamp(j.body.rotation.y * 0.79, -1, 1)),
    -lean * 0.37
  )
  hero.updateMatrixWorld()
  const blend = 1 - Math.exp(-dt * 21)
  for (const s of [-1, 1]) {
    const l = s === 1 ? 'R' : 'L',
      arm = j['arm' + l],
      fore = j['fore' + l]
    const attached = line && a.hand === s
    // The free arm swings against the blade to keep the balance.
    const counter = attack > 0.3 && s === -1,
      wound = counter ? clamp(move.twist / 1.6 + 0.5, 0, 1) : 0
    const q = new T.Quaternion()
    if (attached) {
      const dst = line.point.clone().sub(arm.getWorldPosition(new V())).normalize()
      q.setFromUnitVectors(
        down,
        dst.applyQuaternion(arm.parent.getWorldQuaternion(new T.Quaternion()).invert())
      )
    } else if (counter) {
      q.setFromEuler(new T.Euler(1.05 - 1.65 * wound, 0, -0.34 - 0.42 * wound))
    } else if (a.slam) {
      q.setFromEuler(new T.Euler(s === 1 ? 2.75 : -0.5, 0, s * 0.42))
    } else if (a.flip > 0.08) {
      q.setFromEuler(new T.Euler(0.9, 0, s * 0.5))
    } else {
      q.setFromEuler(
        new T.Euler(
          running ? -0.13 - s * stride * 0.97 : keys.dive ? -0.36 : -0.81 + 0.28 * Math.sin(t * 2 + s),
          0,
          s * (running ? 0.21 + breath * 0.015 : a.rope ? 0.74 + 0.29 * pull : keys.dive ? 0.26 : 1.35)
        )
      )
    }
    arm.quaternion.slerp(q, attached ? 1 : blend)
    fore.quaternion.slerp(
      attached
        ? identity
        : new T.Quaternion().setFromAxisAngle(
            new V(1, 0, 0),
            counter ? 1.1 - 0.5 * wound : running ? 0.43 + amount * 0.82 + breath * 0.036 : 0.29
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
          : a.flip > 0.08 || a.slam
            ? 1.55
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
          : a.flip > 0.08 || a.slam
            ? -1.9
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
  // Whole limbs next: the lunge of a cut, hand over hand up a wall, the blade
  // and the fists. Each one lays itself over the pose so far by its own weight.
  hero.updateMatrixWorld()
  const planted =
    move && a.ground ? lunge(hero, move, attack * (1 - 0.55 * amount * (speed < 15 ? 1 : 0))) : 0
  if (planted)
    for (const l of ['L', 'R'])
      if (j['foot' + l])
        j['foot' + l].rotation.x = clamp(
          -j['leg' + l].rotation.x - j['shin' + l].rotation.x - tilt,
          -0.7,
          0.7
        )
  hero.userData.plant =
    scale && cling > 0.02
      ? climb(hero, a, dt, cling, { [-1]: aim.up[0] > 0.3, 1: aim.up[1] > 0.3 || attack > 0.1 })
      : null
  if (aiming) {
    const chest = a.p.clone().setY(a.p.y + 0.5)
    const way = forward(keys.yaw).multiplyScalar(Math.cos(keys.pitch)).setY(Math.sin(keys.pitch))
    // Close targets need the real direction. Behind him, trust the view instead.
    if (a.aim && a.fire) {
      const to = a.aim.clone().sub(chest)
      if (to.length() > 1.5 && to.normalize().dot(way) > 0.6) way.copy(to)
      aim.way = way.clone()
    } else if (aim.way && aim.way.dot(way) > 0.97) way.copy(aim.way)
    aimed(hero, aim, way)
  }
  present(hero, a, keys, dt)
  if (move) wield(hero, move, heading + clamp(yawDelta, -1, 1) + move.turn)
  if (a.ground && !a.wall && j.footL && j.footR) {
    // Lower the pelvis as the knees flex. Measure the nearer boot sole after
    // posing rather than sliding the rigid rig through the pavement.
    const left = j.footL.getWorldPosition(new V()).y
    const right = j.footR.getWorldPosition(new V()).y
    const gap = Math.min(left, right) - 0.106 - (a.p.y - 1)
    hero.position.y -= clamp(gap, -0.07, 0.11 + 0.2 * planted) * (1 - amount * 0.76 * (1 - planted))
  }
  // The blade grows out of the fist as he winds up and crumbles after the cut.
  j.sword.visible = !!move && move.length > 0.03
  j.sword.userData.edge = !!move?.edge
  if (move) j.sword.scale.z = Math.max(0.03, move.length)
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
