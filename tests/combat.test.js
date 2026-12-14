import test from 'node:test'
import assert from 'node:assert/strict'
import { Group, PerspectiveCamera, Vector3 } from 'three'
import { combat } from '../src/fight.js'
import { newPlayer } from '../src/motion.js'
import { layout } from '../src/city.js'

function arena() {
  const actor = () => {
    const o = new Group()
    o.j = { legL: new Group(), legR: new Group(), foreR: new Group(), sword: new Group() }
    o.add(...Object.values(o.j))
    return o
  }
  const quiet = () => {}
  const fight = combat(new Group(), { actor }, layout().boxes, { burst: quiet }, quiet, quiet)
  const a = newPlayer(),
    k = { yaw: 0, fire: false, blade: false },
    hero = actor()
  const cam = new PerspectiveCamera()
  let time = 0
  function frame() {
    hero.position.copy(a.p)
    cam.position.copy(a.p).add(new Vector3(0, 0.4, 3))
    cam.lookAt(a.p.clone().add(new Vector3(0, 0, -3)))
    time += 1 / 60
    return fight.update(a, k, hero, cam, 1 / 60, time)
  }
  fight.reset()
  return { a, k, frame, fight }
}

test('all squads can be defeated with close slashes, then reset', () => {
  const { a, k, frame, fight } = arena()
  let status = frame()
  for (const foe of status.foes) {
    if (foe.hp <= 0) continue
    a.p.copy(foe.point)
    a.p.z += 1.1
    k.blade = true
    a.blade = 0
    status = frame()
    assert.ok(foe.hp <= 0)
  }
  assert.equal(status.finished, true)
  assert.deepEqual(status.teams, [0, 0, 0])
  fight.reset()
  k.blade = false
  assert.deepEqual(frame().teams, [4, 4, 4])
})

test('a burst can clear a rooftop target without using a finite ammo counter', () => {
  const { a, k, frame } = arena()
  const foe = frame().foes.find((e) => e.team === 2)
  a.p.copy(foe.point)
  a.p.z += 5
  k.fire = true
  for (let i = 0; i < 3; i++) {
    a.fire = 0
    frame()
  }
  assert.equal(foe.hp, 0)
})

test('mercenary hits inflict a residual impulse and suit damage', () => {
  const { a, frame } = arena()
  a.p.set(-52, 1, -49)
  for (let i = 0; i < 180 && a.hp === 100; i++) frame()
  assert.ok(a.hp < 100 && a.hp > 0)
  assert.ok(a.v.length() > 0)
  assert.ok(a.grace > 0)
})
