import * as T from 'three'
import { across } from './ground.js'
import { centre, lane } from './plan.js'
import { pose } from './shoppers.js'

// The researcher of Smoking Gun. He walks one long pavement from the meeting point
// to the newsroom, steps round cars that block a crossing, and can be hurt.
const V = T.Vector3
export const COAT = 0x19ff9c
// East of Koi Court, then west along the street south of it.
const STREET = -156,
  FROM = 208,
  TO = -30,
  SIDE = 8.3,
  // Squads stay between the two rows of facades.
  ROOM = 8.2
export const HEALTH = 420
const PACE = 2

// A street as a walk: `s` metres along it, `d` metres to one side.
export function pavement() {
  const line = centre(true, STREET),
    marks = [],
    at = {}
  let length = 0
  for (let u = FROM; u >= TO; u -= 1) {
    lane(line, u, 0, at)
    const last = marks.at(-1)
    if (last) length += Math.hypot(at.x - last.x, at.z - last.z)
    marks.push({ u, s: length, x: at.x, z: at.z })
  }
  const plan = (s) => {
    const k = T.MathUtils.clamp(s, 0, length)
    let i = 1
    while (i < marks.length - 1 && marks[i].s < k) i++
    const a = marks[i - 1],
      b = marks[i]
    return a.u + ((b.u - a.u) * (k - a.s)) / (b.s - a.s) - (s - k)
  }
  return {
    length,
    at(s, d, out = {}) {
      lane(line, plan(s), d, out)
      // He walks towards -u, so turn the direction of travel round.
      out.tx *= -1
      out.tz *= -1
      return out
    },
    // Keep a point on the street between the facades.
    hold(p) {
      const [d, u] = across(line, p.u ?? p.x, p.x, p.z)
      const q = lane(line, u, T.MathUtils.clamp(d, -ROOM, ROOM), {})
      p.x = q.x
      p.z = q.z
      return p
    },
  }
}

// The man himself: a coat nobody else in the city wears, and a case full of evidence.
export function researcher(models) {
  const obj = models.actor('local', COAT)
  const hand = obj.j?.foreL
  if (!hand) return obj
  const kit = new T.Group(),
    shell = new T.MeshStandardMaterial({ color: 0x15181f, metalness: 0.5, roughness: 0.4 }),
    glow = new T.MeshBasicMaterial({ color: new T.Color(0.3, 3.2, 1.6) })
  const add = (w, h, d, x, y, z, material) => {
    const part = new T.Mesh(new T.BoxGeometry(w, h, d), material)
    part.position.set(x, y, z)
    kit.add(part)
  }
  add(0.1, 0.29, 0.42, 0, -0.2, 0, shell)
  add(0.106, 0.018, 0.424, 0, -0.14, 0, glow)
  add(0.02, 0.022, 0.13, 0, 0, 0, shell)
  for (const z of [-0.06, 0.06]) add(0.02, 0.06, 0.02, 0, -0.03, z, shell)
  kit.position.set(0, -0.35, 0)
  hand.add(kit)
  obj.kit = kit
  return obj
}

export function witness(scene, models, city, { fx, sound = () => {} } = {}) {
  const walk = pavement()
  const obj = researcher(models)
  obj.visible = false
  scene.add(obj)
  const at = {}
  const figure = { position: new V(), height: 1, yaw: 0, phase: 0, travel: 0, pace: 0, glance: 0, idle: 1 }
  const api = {
    ward: true,
    p: new V(),
    v: new V(),
    hp: HEALTH,
    max: HEALTH,
    s: 0,
    side: SIDE,
    walking: false,
    flinch: 0,
    walk,
    get share() {
      return api.s / walk.length
    },
    get arrived() {
      return api.s >= walk.length
    },
    get goal() {
      const q = walk.at(walk.length, SIDE)
      return new V(q.x, 1, q.z)
    },
    place(share = 0) {
      Object.assign(api, { s: share * walk.length, side: SIDE, hp: HEALTH, walking: false, flinch: 0 })
      api.v.set(0, 0, 0)
      obj.visible = true
      settle(0)
    },
    hide() {
      obj.visible = api.walking = false
    },
    hurt(damage, dir) {
      if (api.hp <= 0) return false
      api.hp = Math.max(0, api.hp - damage)
      api.flinch = 1
      api.back = dir.x * at.tx + dir.z * at.tz
      fx?.burst(api.p, 0xff6a50, 16, 5, 0.25)
      sound('thud', api.p)
      return true
    },
    update(dt, t) {
      api.flinch = Math.max(0, api.flinch - dt * 2.6)
      const moving = api.walking && !api.arrived && api.hp > 0
      let pace = moving ? PACE : 0,
        side = SIDE
      if (moving) {
        // A car across the pavement: go round whichever end is closer.
        for (const car of city.traffic?.cars ?? []) {
          const dx = api.p.x - car.x,
            dz = api.p.z - car.z
          if (dx * dx + dz * dz > 130 || car.y > 2) continue
          const length = car.ride.half + 0.55,
            width = car.ride.width / 2 + 0.5
          const along = dx * car.tx + dz * car.tz,
            beside = dx * car.tz - dz * car.tx
          // Seen along his own way: is it ahead, and is it in his path?
          const ahead = -(dx * at.tx + dz * at.tz)
          if (Math.abs(along) > length || Math.abs(beside) > width + 1.7 || ahead < -0.4) continue
          // Only cars of the crossing street can stand in his way.
          const cross = car.tx * -at.tz + car.tz * at.tx
          if (Math.abs(cross) < 0.6) continue
          const end = along > 0 ? length - along : -length - along
          // `cross` turns the car's own direction into his left or right.
          side = api.side - (end + Math.sign(end) * 0.5) * cross
          side = T.MathUtils.clamp(side, 1, 9.2)
          if (Math.abs(beside) < width + 0.35) pace = 0.25
        }
      }
      const shift = T.MathUtils.clamp(side - api.side, -2.1 * dt, 2.1 * dt)
      api.side += shift
      api.s = Math.min(walk.length, api.s + pace * dt)
      const was = api.p.clone()
      settle(t)
      if (dt > 0) api.v.copy(api.p).sub(was).divideScalar(dt)
      const speed = Math.min(3, api.v.length())
      figure.travel += speed * dt
      figure.pace = speed
      figure.idle = moving ? 0 : 1
      figure.yaw = Math.atan2(-at.tx, -at.tz)
      figure.glance = moving ? 0.5 * Math.sin(t * 1.7) * Math.max(0, Math.sin(t * 0.6)) : 0
      if (obj.j?.ankleL) {
        pose(obj, figure, t)
        if (obj.kit) obj.kit.rotation.x = -obj.j.armL.rotation.x - obj.j.foreL.rotation.x
        // He ducks under fire, and the case stays close to him.
        const k = api.flinch * api.flinch
        obj.j.body.rotation.x = -0.05 - 0.42 * k
        obj.j.head.rotation.x -= 0.3 * k
      }
    },
  }
  function settle() {
    walk.at(api.s, api.side, at)
    api.p.set(at.x, 1, at.z)
    figure.position.set(at.x, 0, at.z)
    obj.position.copy(figure.position)
    obj.rotation.y = Math.atan2(-at.tx, -at.tz)
  }
  return api
}
