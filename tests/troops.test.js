import test from 'node:test'
import assert from 'node:assert/strict'
import { Group, Vector3 } from 'three'
import { combat } from '../src/fight.js'
import { layout } from '../src/city.js'

// The joints of the mercenary rig, where the Blender script puts them.
function rig() {
  const obj = new Group(),
    j = (obj.j = {})
  const joint = (name, parent, x, y, z) => {
    j[name] = new Group()
    j[name].position.set(x, y, z)
    parent.add(j[name])
  }
  joint('body', obj, 0, 0.97, 0)
  joint('head', j.body, 0, 0.62, 0)
  joint('aim', j.body, 0, 0.45, 0)
  joint('gun', j.aim, 0.1, 0, -0.35)
  for (const [side, s] of [
    ['L', -1],
    ['R', 1],
  ]) {
    joint('arm' + side, j.aim, s * 0.2, 0, 0)
    joint('fore' + side, j['arm' + side], s * 0.05, -0.27, -0.05)
    joint('leg' + side, j.body, s * 0.1, -0.05, 0)
    joint('shin' + side, j['leg' + side], 0, -0.43, 0)
    joint('ankle' + side, j['shin' + side], 0, -0.4, 0)
  }
  return obj
}

test('every kind of fall ends on the floor, clears up, and hands back a clean rig', () => {
  const quiet = () => {}
  const fight = combat(new Group(), { actor: rig }, layout().boxes, { burst: quiet }, quiet, quiet)
  const a = { p: new Vector3(0, 140, 30), v: new Vector3(), hp: 100, blade: 0, fire: 0, grace: 0 },
    camera = { getWorldDirection: (v) => v.set(0, 0, -1), position: a.p }
  const step = (t) => fight.update(a, { yaw: 0 }, rig(), camera, 1 / 60, t)
  const spots = (obj) => Object.values(obj.j).flatMap((o) => [...o.position, ...o.quaternion])
  fight.reset()
  fight.clear()
  const clean = spots(rig())
  for (const [how, push] of [
    ['dust', [0, 0, -1]],
    ['dust', [0.4, 0, 1]],
    ['blade', [3.4, 1.6, 0]],
    ['finisher', [0, 7.5, -11]],
    ['slam', [4, 9, 4]],
  ]) {
    // On the wide bridge over the opening avenue.
    const e = fight.spawn('rifle', 0, 21, -78, { area: { x: 0, z: -78, half: 0, depth: 0 } })
    const { obj } = e
    step(0)
    fight.hit(e, e.max, new Vector3(...push), how)
    assert.ok(e.hp <= 0)
    let time = 0,
      moved = false
    for (; fight.foes.includes(e) && obj.visible && time < 9; time += 1 / 60) {
      step(time)
      obj.updateMatrixWorld(true)
      moved ||= obj.j.legL.rotation.x !== 0
      assert.ok([...e.point].every(Number.isFinite), how)
      // He may get thrown off the bridge, but he never sinks into the street below.
      assert.ok(e.point.y > 0, how + ' sank to ' + e.point.y)
    }
    assert.ok(moved && time > 0.8 && time < 9, how + ' took ' + time)
    fight.clear()
    // The next one of his kind borrows the same body, standing upright.
    const next = fight.spawn('rifle', 0, 21, -78, { area: { x: 0, z: -78, half: 0, depth: 0 } })
    assert.ok(next.obj.visible && Math.abs(next.obj.rotation.x) + Math.abs(next.obj.rotation.z) < 1e-9)
    spots(next.obj).forEach((v, i) => assert.ok(Math.abs(v - clean[i]) < 1e-9, how + ' left a joint bent'))
    fight.clear()
  }
})
