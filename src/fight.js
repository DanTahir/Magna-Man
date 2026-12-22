import * as T from 'three'
import { ray, clamp, forward } from './motion.js'
import { walk, wrist } from './actors.js'
import { stretch } from './effects.js'

const V = T.Vector3
const sites = [
  [0, 21, -78],
  [-52, 0, -52],
  [130, 34, -78],
]
const palette = [0xff3457, 0xffc65b]
export function combat(scene, models, boxes, fx, sound, notify) {
  const foes = [],
    tracers = []
  const shape = new T.CylinderGeometry(1, 1, 1, 6)
  const mats = palette.map((color) => new T.MeshBasicMaterial({ color }))
  function tracer(from, to, enemy = false) {
    let entry = tracers.find((t) => t.life <= 0)
    if (!entry) {
      const mesh = new T.Mesh(shape, mats[0])
      scene.add(mesh)
      entry = { mesh }
      tracers.push(entry)
    }
    entry.mesh.visible = true
    entry.mesh.material = mats[+enemy]
    entry.life = enemy ? 1.95 : 0.083
    entry.enemy = enemy
    entry.dir = to.clone().sub(from).normalize()
    entry.p = from.clone()
    if (!enemy) stretch(entry.mesh, from, to, 0.028)
    else stretch(entry.mesh, from, from.clone().add(entry.dir), 0.084)
  }
  for (const [team, site] of sites.entries())
    for (let i = 0; i < 4; i++) {
      const obj = models.actor('merc', [0xfff0d8, 0x98c9ff, 0xff7367][team])
      const home = new V(...site).add(new V((i - 1.5) * 3, 1, i % 2 ? 1.5 : -1.5))
      scene.add(obj)
      foes.push({ obj, home, team, i, point: new V() })
    }
  let target = null,
    teams,
    finished
  function reset() {
    for (const e of foes) {
      e.point.copy(e.home)
      e.obj.visible = true
      e.hp = 3
      e.cool = 0.9 + 0.37 * e.i
      e.flash = 0
      e.alert = 0
      e.obj.position.copy(e.point).y--
    }
    for (const e of tracers) {
      e.life = 0
      e.mesh.visible = false
    }
    teams = [4, 4, 4]
    finished = false
    target = null
  }
  function hit(e, n) {
    e.hp -= n
    e.flash = 0.14
    fx.burst(e.point, 0xff8438, 16, 7, 0.28)
    if (e.hp > 0) return
    e.obj.visible = false
    fx.burst(e.point, 0xf9c070, 54, 10, 0.46)
    teams[e.team]--
    if (!teams[e.team]) {
      if (!teams.some(Boolean)) finished = true
      else notify('Team 0' + (e.team + 1) + ' eliminated')
    }
    sound('down')
  }
  function update(a, k, hero, camera, dt, t) {
    const dir = camera.getWorldDirection(new V())
    const from = camera.position
    let error = 0.072
    target = null
    for (const e of foes) {
      if (e.hp <= 0) continue
      const delta = a.p.clone().sub(e.point),
        dist = delta.length()
      const s = e.point.clone().sub(from)
      const range = s.length(),
        along = s.dot(dir)
      const aimError = (s.addScaledVector(dir, -along).length() - 0.61) / Math.max(1, range)
      if (
        along > 0 &&
        range < 120 &&
        aimError < error &&
        !ray(boxes, from, e.point.clone().sub(from).normalize(), range - 0.05)
      ) {
        target = e
        error = aimError
      }
      e.flash = Math.max(0, e.flash - dt)
      e.cool -= dt
      const visible = dist < 59 && !ray(boxes, e.point, delta.clone().normalize(), dist - 0.05)
      e.alert = visible ? 3 : Math.max(0, e.alert - dt)
      const desired = e.home.clone()
      if (e.alert) {
        desired.lerp(a.p, 0.77)
        desired.x += Math.sin(t * 1.2 + e.i) * 2 + (e.i - 1.5) * 2.1
        desired.z += Math.cos(t + e.i) * 1.2
      } else desired.x += Math.sin(t * 0.86 + e.i) * 1.65
      const [x, , z] = sites[e.team]
      const half = [8.3, 6, 10][e.team],
        depth = [2.65, 6, 10][e.team]
      desired.set(clamp(desired.x, x - half, x + half), e.home.y, clamp(desired.z, z - depth, z + depth))
      const move = desired.sub(e.point).clampLength(0, (e.alert ? 3.1 : 1.4) * dt)
      e.point.add(move)
      e.obj.position.copy(e.point).y--
      e.obj.rotation.y = Math.atan2(-delta.x, -delta.z)
      e.obj.rotation.x = e.flash * 1.8
      walk(e.obj, t * 9 + e.i, Math.min(0.6, (move.length() / (dt || 1)) * 0.32))
      if (e.obj.j?.aim)
        e.obj.j.aim.rotation.x = clamp(Math.atan2(delta.y - 0.42, Math.hypot(delta.x, delta.z)), -0.58, 0.64)
      if (visible && e.cool <= 0) {
        const start = e.obj.j?.muzzle?.getWorldPosition(new V()) ?? e.point.clone().add(new V(0, 0.35, 0))
        const dest = a.p.clone().addScaledVector(a.v, Math.min(0.32, dist / 83))
        dest.x += Math.sin(3 * t + e.i) * 0.4
        dest.y += Math.cos(1.5 * t + e.i) * 0.47
        tracer(start, dest, true)
        fx.burst(start, 0xffbe23, 9, 4, 0.22)
        e.cool = 1.65 + 0.13 * e.i
      }
    }
    if (k.blade && !a.blade) {
      // The right arm is needed for the sword. Release a right-hand grip first.
      if (a.rope && a.hand === 1) {
        a.rope = null
        a.delay = 0.38
      }
      a.blade = 0.34
      a.fire = 0
      sound('blade')
      const f = forward(k.yaw)
      for (const e of foes) {
        if (e.hp <= 0) continue
        const v = e.point.clone().sub(a.p),
          d = v.length()
        if (d < 3.95 && v.normalize().dot(f) > -0.28 && !ray(boxes, a.p, v, d - 0.02)) hit(e, 3)
      }
    }
    if (a.blade > 0) fx.burst(hero.j.sword.localToWorld(new V(0, 0, -1.15)), 0xff3855, 5, 2, 0.15)
    if (k.fire && !a.blade && !a.fire) {
      a.fire = 0.126
      const start = wrist(hero, a.rope ? -a.hand : 1)
      const dest = target
        ? target.point
        : ray(boxes, from, dir, 124)?.point || from.clone().addScaledVector(dir, 124)
      const off = dest.clone().sub(start),
        distance = off.length()
      const obstruction = ray(boxes, start, off.normalize(), distance - 0.04)
      const end = obstruction?.point || dest
      tracer(start, end)
      sound('fire')
      fx.burst(start, 0xff375d, 6, 4, 0.14)
      if (target && !obstruction) hit(target, 1)
      else fx.burst(end, 0xffaf64, 9, 5, 0.4)
    }
    for (const shot of tracers) {
      if (shot.life <= 0) continue
      shot.life -= dt
      if (shot.enemy) {
        const length = 36 * dt
        const block = ray(boxes, shot.p, shot.dir, length)
        const rel = a.p.clone().sub(shot.p)
        const travel = clamp(rel.dot(shot.dir), 0, length)
        rel.addScaledVector(shot.dir, -travel)
        if (rel.length() < 0.84 && (!block || block.dist > travel)) {
          shot.life = 0
          // The suit cushions the hit, but the transmitted impulse still hurts.
          a.hp = Math.max(0, a.hp - 7)
          a.hit = 0.32
          a.grace = 5
          a.v.addScaledVector(shot.dir, 3.1)
          fx.burst(a.p, 0xff4830, 27, 9, 0.28)
          sound('hurt')
        }
        if (block) shot.life = 0
        shot.p.addScaledVector(shot.dir, length)
        stretch(shot.mesh, shot.p, shot.p.clone().addScaledVector(shot.dir, -1.12), 0.068)
      }
      if (shot.life <= 0) shot.mesh.visible = false
    }
    return { foes, target, teams, finished, sites }
  }
  return { reset, update }
}
