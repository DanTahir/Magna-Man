import test from 'node:test'
import assert from 'node:assert/strict'
import { Group, PerspectiveCamera, Vector3 } from 'three'
import { combat } from '../src/fight.js'
import { CONTACT } from '../src/limbs.js'
import { newPlayer } from '../src/motion.js'
import { layout } from '../src/city.js'

function arena(impact) {
  const actor = () => {
    const o = new Group()
    o.j = { legL: new Group(), legR: new Group(), foreR: new Group(), foreL: new Group(), sword: new Group() }
    o.add(...Object.values(o.j))
    return o
  }
  const quiet = () => {}
  const fight = combat(new Group(), { actor }, layout().boxes, { burst: quiet, impact }, quiet, quiet)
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

test('every squad falls to a sword combo, then the opening resets', () => {
  const { a, k, frame, fight } = arena()
  let status = frame()
  assert.equal(status.foes.length, 12)
  assert.ok(new Set(status.foes.map((e) => e.type)).size >= 5)
  for (const foe of [...status.foes]) {
    for (let i = 0; i < 12 && foe.hp > 0; i++) {
      a.hp = 100
      a.p.copy(foe.point)
      a.p.z += 1.4
      k.yaw = 0
      k.blade = true
      a.blade = 0
      frame()
      // A hit counts once the edge has come round, not when the button goes down.
      k.blade = false
      a.blade = 0
      status = frame()
    }
    assert.ok(foe.hp <= 0, foe.type)
  }
  assert.equal(status.finished, true)
  assert.deepEqual(status.teams, [0, 0, 0])
  fight.reset()
  k.blade = false
  assert.deepEqual(frame().teams, [4, 4, 4])
})

test('a cut lands when the blade comes round, and not before', () => {
  const { a, k, frame, fight } = arena()
  frame()
  fight.clear()
  const e = fight.spawn('heavy', 0, 100, -12, { area: { x: 0, z: -12, half: 0, depth: 0 } })
  a.p.copy(e.point).z += 1.6
  k.blade = true
  let frames = 0
  for (; e.hp === e.max && frames < 30; frames++) {
    a.hp = 100
    frame()
    k.blade = false
    a.blade = Math.max(0, a.blade - 1 / 60)
  }
  assert.ok(
    frames / 60 > CONTACT - 0.02 && frames / 60 < CONTACT + 0.05,
    'landed after ' + frames + ' frames'
  )
})

test('sustained dust clears a rooftop target, but not through a riot shield', () => {
  const { a, k, frame } = arena()
  const [foe, heavy] = ['rifle', 'heavy'].map((type) =>
    frame().foes.find((e) => e.team === 2 && e.type === type)
  )
  const shoot = (e, rounds) => {
    k.fire = true
    for (let i = 0; i < rounds; i++) {
      a.hp = 100
      a.p.copy(e.point)
      a.p.z += 5
      a.fire = 0
      frame()
    }
    k.fire = false
  }
  shoot(foe, foe.max)
  assert.equal(foe.hp, 0)
  for (const e of frame().foes) if (e !== heavy) e.point.y += 200
  heavy.obj.rotation.y = Math.PI
  shoot(heavy, 8)
  assert.equal(heavy.hp, heavy.max)
})

test('a slam strips shields, throws nearby squads and leaves distant ones alone', () => {
  const { a, frame, fight } = arena()
  const heavy = frame().foes.find((e) => e.type === 'heavy')
  const far = frame().foes.filter((e) => e.team !== heavy.team)
  a.p.copy(heavy.point)
  assert.ok(fight.shock(a.p, 8.5) >= 1)
  assert.equal(heavy.guard, false)
  assert.ok(heavy.stagger > 1 && heavy.v.y > 5)
  assert.ok(far.every((e) => e.hp === e.max))
})

test('the moving blade returns enemy fire, and a dash slips it', () => {
  const { a, k, frame, fight } = arena()
  const shooter = frame().foes.find((e) => e.type === 'rifle' && e.team === 1)
  fight.clear()
  const e = fight.spawn('rifle', 0, 100, -12, { area: { x: 0, z: -12, half: 0, depth: 0 } })
  assert.ok(shooter)
  a.p.set(0, 101, 0)
  e.cool = 99
  k.blade = true
  frame()
  k.blade = false
  a.blade = 0.3
  a.p.set(0, 101, 0)
  fight.tracer(new Vector3(0, 101, -2), new Vector3(0, 101, 0), {
    enemy: true,
    owner: e,
    damage: 5,
    speed: 40,
  })
  const hp = e.hp
  for (let i = 0; i < 30; i++) frame()
  assert.equal(a.hp, 100)
  assert.ok(e.hp < hp)
  a.evade = 0.3
  a.blade = 0
  fight.tracer(new Vector3(0, 101, -1), new Vector3(0, 101, 0), {
    enemy: true,
    owner: e,
    damage: 5,
    speed: 40,
  })
  a.p.set(0, 101, 0)
  frame()
  assert.equal(a.hp, 100)
})

test('mercenary hits inflict a residual impulse and suit damage', () => {
  const { a, frame } = arena()
  a.p.set(-52, 1, -49)
  for (let i = 0; i < 240 && a.hp === 100; i++) frame()
  assert.ok(a.hp < 100 && a.hp > 0)
  assert.ok(a.v.length() > 0)
  assert.ok(a.grace > 0)
})

test('a squad crowding one corner spreads out', () => {
  const { a, frame, fight } = arena()
  frame()
  fight.clear()
  const area = { x: 0, z: 0, half: 5, depth: 5 }
  const pack = [0, 1, 2].map((i) => fight.spawn('rifle', 4, 300, 4 - i * 0.05, { i, area }))
  a.p.set(30, 301, 30)
  for (let i = 0; i < 240; i++) {
    a.hp = 100
    frame()
  }
  for (const e of pack) for (const o of pack) if (e !== o) assert.ok(e.point.distanceTo(o.point) > 1)
})

test('a duelist bats some dust away but not all of it, and none from behind', () => {
  // Rounds at the rate the suit fires them, for eight seconds.
  const fire = (from) => {
    const { a, frame, fight } = arena()
    frame()
    fight.clear()
    const e = fight.spawn('duelist', 0, 100, -12, { area: { x: 0, z: -12, half: 0, depth: 0 } })
    let hits = 0,
      shots = 0
    a.p.set(0, 101, 0)
    for (let i = 0; i < 480; i++) {
      a.hp = 100
      a.p.set(0, 101, 0)
      e.cool = 99
      e.stagger = 0
      e.hp = e.max
      e.point.set(0, 101, -12)
      e.obj.rotation.y = Math.PI
      frame()
      if (i % 8) continue
      shots++
      e.obj.rotation.y = Math.PI
      fight.hit(e, 1, new Vector3(0, 0, from))
      if (e.hp < e.max) hits++
    }
    return hits / shots
  }
  const front = fire(-1)
  assert.ok(front > 0.3 && front < 0.75, 'got through: ' + front)
  assert.equal(fire(1), 1)
})

test('no white sword stops a blade, and the blade turns his strike aside', () => {
  const { a, k, frame, fight } = arena()
  frame()
  const face = () => {
    fight.clear()
    const e = fight.spawn('duelist', 0, 100, -12, { area: { x: 0, z: -12, half: 0, depth: 0 } })
    e.alert = 4
    e.obj.rotation.y = Math.PI
    a.p.copy(e.point).z += 1.8
    a.hp = 100
    a.grace = 0
    a.blade = 0
    return e
  }
  for (let round = 0; round < 12; round++) {
    const e = face()
    k.blade = true
    for (let i = 0; i < 16 && e.hp === e.max; i++) {
      frame()
      k.blade = false
      a.blade = Math.max(0, a.blade - 1 / 60)
    }
    assert.ok(e.hp < e.max, 'he stopped a cut')
  }
  // Left alone, his cut hurts. With the blade out in front, it bounces off and leaves him open.
  for (const guarded of [false, true]) {
    const e = face()
    e.cool = 0
    k.yaw = 0
    k.blade = false
    for (let i = 0; i < 150 && a.hp === 100 && e.stagger <= 0; i++) {
      a.p.set(0, e.point.y, e.point.z + 1.8)
      a.v.set(0, 0, 0)
      a.blade = guarded ? 0.2 : 0
      frame()
    }
    if (guarded) assert.ok(a.hp === 100 && e.stagger > 0.9, 'his strike came through')
    else assert.ok(a.hp < 100, 'he never struck')
  }
})

test('a drone goes up in an explosion when it is shot down', () => {
  const blasts = []
  const { frame, fight } = arena({ explode: (p, size) => blasts.push(size), flash() {} })
  frame()
  fight.clear()
  const e = fight.spawn('drone', 0, 110, -12, { area: { x: 0, z: -12, half: 4, depth: 4 } })
  fight.hit(e, e.max, new Vector3(0, 0, -1))
  assert.ok(blasts.length === 1 && blasts[0] > 1)
  for (let i = 0; i < 120; i++) frame()
  assert.ok(!fight.foes?.includes(e) && !e.obj.visible)
})
