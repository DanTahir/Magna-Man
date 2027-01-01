import test from 'node:test'
import assert from 'node:assert/strict'
import { Group, PerspectiveCamera, Vector3 } from 'three'
import { combat, roster } from '../src/fight.js'
import { newPlayer } from '../src/motion.js'

const dt = 1 / 60
// One opponent high above an empty street, with a log of what it does and when.
function duel(type, { walls = [], at = [0, 100, -14] } = {}) {
  const actor = () => {
    const o = new Group()
    o.j = { legL: new Group(), legR: new Group(), foreR: new Group(), foreL: new Group(), sword: new Group() }
    o.add(...Object.values(o.j))
    return o
  }
  const log = []
  let time = 0
  const note = (name) => log.push({ name, time })
  const impact = { warn: () => note('glint'), flash() {}, strike() {}, blast() {} }
  const floor = { lo: [-40, 99, -40], hi: [40, 100, 40], x: 0, z: 0, w: 80, d: 80 }
  const fight = combat(
    new Group(),
    { actor, drone: actor },
    [floor, ...walls],
    { burst() {}, impact },
    note,
    () => {}
  )
  fight.reset(false)
  const e = fight.spawn(type, ...at, { i: 0, area: { x: at[0], z: at[2], half: 0, depth: 0 } })
  const a = newPlayer(),
    k = { yaw: 0, fire: false, blade: false },
    hero = actor(),
    cam = new PerspectiveCamera()
  a.p.set(0, 101, 0)
  const run = (seconds, until = () => false) => {
    for (let i = 0; i < seconds * 60 && !until(); i++) {
      a.hp = 100
      hero.position.copy(a.p)
      cam.position.copy(a.p).add(new Vector3(0, 0.4, 3))
      cam.lookAt(a.p.clone().add(new Vector3(0, 0, 9)))
      time += dt
      fight.update(a, k, hero, cam, dt, time)
    }
  }
  return { e, a, run, log, fight, first: (name) => log.find((l) => l.name === name)?.time }
}

test('every ranged attack is announced by a glint for as long as the rules say', () => {
  for (const type of ['rifle', 'drone', 'sniper']) {
    const { run, first } = duel(type, type === 'drone' ? { at: [0, 106, -14] } : {})
    run(6, () => first('shot'))
    assert.ok(first('shot'), type + ' fires')
    const warning = first('shot') - first('glint')
    assert.ok(Math.abs(warning - roster[type].tell) < 0.1, type + ' warned for ' + warning.toFixed(2) + ' s')
    assert.ok(roster[type].tell >= 0.4)
  }
})

test('someone who has just noticed the suit needs a moment first', () => {
  const { e, run, first } = duel('rifle')
  e.cool = 0
  run(3, () => first('shot'))
  assert.ok(first('glint') > 0.3, 'reacts after ' + first('glint').toFixed(2) + ' s')
  assert.ok(first('shot') > 0.7)
})

test('breaking line of sight calls off the shot and leaves only a memory', () => {
  const wall = { lo: [-6, 100, -7], hi: [6, 110, -6], x: 0, z: -6.5, w: 12, d: 1 }
  const { e, a, run, log } = duel('rifle', { walls: [wall] })
  // In the open beside the wall, long enough to be seen and aimed at.
  a.p.set(14, 101, 0)
  run(4, () => e.windup > 0)
  assert.ok(e.windup > 0)
  // Behind the wall. Sight is checked about 15 times a second, so allow it a blink.
  a.p.set(0, 101, 0)
  run(0.1)
  assert.equal(e.sees, false)
  const shots = log.filter((l) => l.name === 'shot').length,
    memory = e.last.clone()
  a.p.set(-4, 101, 3)
  run(1)
  assert.equal(log.filter((l) => l.name === 'shot').length, shots)
  assert.ok(e.last.equals(memory), 'does not follow the suit through the wall')
})

test('a hit from behind gives the attacker away', () => {
  const { e, a, run, fight } = duel('rifle', {
    walls: [{ lo: [-6, 100, -7], hi: [6, 110, -6], x: 0, z: -6.5, w: 12, d: 1 }],
  })
  run(0.5)
  assert.equal(e.alert, 0)
  a.p.set(0, 101, -20)
  fight.shock(a.p, 9)
  assert.ok(e.alert > 0)
  assert.ok(e.last.distanceTo(a.p) < 8)
})

test('a retry brings back only the squads that are still standing', () => {
  const { fight } = duel('rifle')
  fight.reset(true, [0, 2])
  assert.deepEqual(new Set(fight.foes.map((e) => e.team)), new Set([1]))
  assert.equal(fight.foes.length, 4)
})
