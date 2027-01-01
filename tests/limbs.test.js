import test from 'node:test'
import assert from 'node:assert/strict'
import { Group, Vector3 } from 'three'
import { poseHero } from '../src/actors.js'
import { cuts } from '../src/limbs.js'
import { forward, newPlayer } from '../src/motion.js'

// The bones of hero.glb at rest, without its skin.
function rig() {
  const hero = new Group(),
    j = (hero.j = {})
  const bone = (name, parent, x, y, z) => {
    j[name] = new Group()
    j[name].position.set(x, y, z)
    parent.add(j[name])
  }
  bone('hips', hero, 0, 0.95, 0)
  bone('body', j.hips, 0, 0.05, 0)
  bone('head', j.body, 0, 0.62, 0)
  for (const [l, s] of [
    ['L', -1],
    ['R', 1],
  ]) {
    bone('arm' + l, j.body, s * 0.24, 0.48, 0)
    bone('fore' + l, j['arm' + l], 0, -0.32, 0)
    bone('leg' + l, j.hips, s * 0.097, 0, 0)
    bone('shin' + l, j['leg' + l], 0, -0.43, 0)
    bone('foot' + l, j['shin' + l], 0, -0.414, 0)
  }
  bone('sword', j.foreR, 0, -0.39, 0)
  return hero
}
const dt = 1 / 120
const fist = (hero, l) => hero.j['fore' + l].localToWorld(new Vector3(0, -0.39, 0))
function stage(set) {
  const hero = rig(),
    a = newPlayer(),
    keys = { yaw: 0, pitch: 0 }
  a.p.set(0, 1, 0)
  a.ground = true
  Object.assign(a, set)
  let t = 0
  const run = (seconds, each) => {
    for (let i = 0; i < Math.round(seconds / dt); i++) {
      a.blade = Math.max(0, (a.blade || 0) - dt)
      a.fire = Math.max(0, (a.fire || 0) - dt)
      poseHero(hero, a, keys, (t += dt), dt)
      hero.updateMatrixWorld(true)
      each?.(i * dt)
    }
  }
  run(0.5)
  return { hero, a, keys, run }
}

test('every sword cut is level and sweeps round in front of him', () => {
  for (const flying of [false, true])
    for (const [n, cut] of cuts.entries()) {
      const { hero, a, run } = stage(flying ? { ground: false, v: new Vector3(0, 9, -24) } : {})
      a.swing = n
      a.blade = cut.lock
      let swept = 0,
        before = null,
        seen = 0
      run(cut.lock, () => {
        const { sword } = hero.j
        if (!sword.visible || !sword.userData.edge) return
        const hilt = sword.getWorldPosition(new Vector3())
        const d = sword
          .localToWorld(new Vector3(0, 0, -1))
          .sub(hilt)
          .normalize()
        // Within twelve degrees of the horizon, between the belt and the shoulders.
        assert.ok(Math.abs(d.y) < 0.21, `cut ${n} tilts by ${((Math.asin(d.y) * 180) / Math.PI).toFixed(0)}°`)
        assert.ok(
          hilt.y > a.p.y - 0.15 && hilt.y < a.p.y + 0.75,
          `cut ${n} at ${(hilt.y - a.p.y).toFixed(2)}`
        )
        const bearing = Math.atan2(d.x, -d.z)
        if (before !== null) swept += Math.atan2(Math.sin(bearing - before), Math.cos(bearing - before))
        before = bearing
        if (Math.abs(bearing) < 0.5) seen++
      })
      const turn = (swept * 180) / Math.PI
      // To the left, back to the right, then once all the way round.
      if (n === 0) assert.ok(turn < -170, 'forehand sweeps ' + turn)
      if (n === 1) assert.ok(turn > 170, 'backhand sweeps ' + turn)
      if (n === 2) assert.ok(turn < -330, 'full turn sweeps ' + turn)
      assert.ok(seen > 0, 'never points ahead')
      // Afterwards he puts it away.
      run(0.5)
      assert.equal(hero.j.sword.visible, false)
    }
})

test('he climbs hand over hand, and only when he goes up', () => {
  const wall = new Vector3(0, 0, 1)
  const { hero, a, run } = stage({ ground: false, wall, wallRun: 'up', v: new Vector3(0, 12, 0) })
  const grips = { L: 0, R: 0 },
    high = { L: false, R: false }
  let both = 0,
    frames = 0
  run(2, () => {
    a.p.y += 12 * dt
    const gap = {}
    for (const l of ['L', 'R']) {
      const p = fist(hero, l)
      gap[l] = p.z - (a.p.z - 0.39)
      assert.ok(gap[l] > -0.06, 'a hand goes into the wall: ' + gap[l])
      const up = p.y - a.p.y > 0.85
      if (up && !high[l]) grips[l]++
      high[l] = up || (high[l] && p.y - a.p.y > 0.6)
      // Knees and boots stay out of the wall as well.
      for (const part of ['shin', 'foot'])
        assert.ok(hero.j[part + l].getWorldPosition(new Vector3()).z > a.p.z - 0.39, part + l)
    }
    frames++
    if (gap.L < 0.13 || gap.R < 0.13) both++
  })
  assert.ok(grips.L >= 3 && grips.L <= 7 && Math.abs(grips.L - grips.R) <= 1, JSON.stringify(grips))
  assert.ok(both / frames > 0.95, 'at times no hand holds on')

  // Along a wall he still runs.
  const side = stage({ ground: false, wall, wallRun: 'side', v: new Vector3(14, 2, 0) })
  assert.ok(side.hero.userData.cling < 0.01)
})

test('a shot comes from a raised fist that points at the target', () => {
  const { hero, a, keys, run } = stage({})
  a.aim = new Vector3(3, 3.5, -14)
  const shoot = (s) => {
    a.arm = s
    a.fire = 0.126
    run(0.126)
  }
  const off = (l) => {
    const shoulder = hero.j['arm' + l].getWorldPosition(new Vector3())
    return fist(hero, l).sub(shoulder).normalize().angleTo(a.aim.clone().sub(shoulder))
  }
  for (const s of [1, -1, 1, -1]) shoot(s)
  // Both arms are up, slightly bent, and the fists close in on the line of fire.
  for (const l of ['L', 'R']) {
    assert.ok(off(l) < 0.22, `${l} is ${off(l).toFixed(2)} off`)
    const reach = fist(hero, l).distanceTo(hero.j['arm' + l].getWorldPosition(new Vector3()))
    assert.ok(reach > 0.5 && reach < 0.7, 'elbow: ' + reach)
  }
  // A shot pushes its own arm back.
  const before = fist(hero, 'R').dot(forward(keys.yaw))
  a.arm = 1
  a.fire = 0.126
  run(dt)
  assert.ok(before - fist(hero, 'R').dot(forward(keys.yaw)) > 0.05)
  // Then he lowers them.
  run(1.2)
  for (const l of ['L', 'R']) assert.ok(fist(hero, l).y < a.p.y + 0.3)
})

test('on a line only the free hand shoots, and the other holds on', () => {
  const { hero, a, run } = stage({
    ground: false,
    v: new Vector3(0, 0, -20),
    hand: 1,
    rope: { point: new Vector3(6, 30, -20), age: 1 },
  })
  a.aim = new Vector3(0, 0, -40)
  a.fire = 0.126
  a.arm = -1
  run(0.12)
  const { up } = hero.userData.aim
  assert.ok(up[0] > 0.9 && up[1] === 0)
  const shoulder = hero.j.armR.getWorldPosition(new Vector3())
  assert.ok(fist(hero, 'R').sub(shoulder).angleTo(a.rope.point.clone().sub(shoulder)) < 0.05)
})
