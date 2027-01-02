import test from 'node:test'
import assert from 'node:assert/strict'
import { Group, Vector3 } from 'three'
import { combat } from '../src/fight.js'
import { newPlayer } from '../src/motion.js'
import { layout } from '../src/city.js'
import { FREE, missions, opening } from '../src/missions.js'
import { recorder, playback, RATE } from '../src/ghost.js'

const city = layout()
const dt = 1 / 60
function campaign() {
  const actor = () => {
    const o = new Group()
    o.j = { legL: new Group(), legR: new Group(), foreR: new Group(), foreL: new Group(), sword: new Group() }
    o.add(...Object.values(o.j))
    return o
  }
  const quiet = () => {}
  const scene = new Group(),
    models = { actor }
  const fight = combat(scene, models, city.boxes, { burst: quiet }, quiet, quiet)
  const cards = []
  const store = { data: { cores: [], medals: {}, best: 0, done: false, reach: {} }, save: quiet }
  const quests = missions({
    scene,
    city,
    models,
    fight,
    boss: { start: quiet, stop: quiet, update: () => ({ health: 0.4, note: '1 reactor left' }) },
    audio: { sound: quiet },
    hud: { card: (...c) => cards.push(c), notify: quiet, objective: quiet, radio: quiet },
    store,
    end: quiet,
  })
  const a = newPlayer(),
    before = a.p.clone()
  let time = 0
  const step = (n = 1) => {
    for (let i = 0; i < n; i++) {
      time += dt
      quests.update(a, before, dt, time, { style: quiet, threats: [], keys: {} })
      before.copy(a.p)
    }
  }
  const go = (p) => a.p.copy(p)
  return { quests, fight, a, before, step, go, store, cards }
}
const beat = (foes) => foes.forEach((e) => (e.hp = 0))

test('a retry in the first contract keeps the squads that are down', () => {
  const { quests, fight, step } = campaign()
  quests.begin(0)
  assert.equal(quests.standing().value, 0)
  beat(fight.foes.filter((e) => e.team === 1))
  const hurt = fight.foes.find((e) => e.team === 0)
  hurt.hp = hurt.max / 2
  step()
  const { value, note } = quests.standing()
  assert.ok(Math.abs(value - 4.5 / 12) < 1e-9)
  assert.equal(note, '4 of 12 hunters down')
  assert.deepEqual(quests.again().teams, [1])
  assert.equal(fight.foes.length, 8)
  // A squad that was only half beaten is back at full strength.
  assert.ok(fight.foes.every((e) => e.hp === e.max && e.team !== 1))
  assert.ok(Math.abs(quests.standing().value - 4 / 12) < 1e-9)
})

test('a retry keeps broken jammers and the halfway mark of the chase', () => {
  const { quests, fight, go, step } = campaign()
  quests.begin(2)
  const cores = fight.foes.filter((e) => e.type === 'core')
  assert.equal(cores.length, 3)
  cores[2].hp = 0
  step()
  assert.deepEqual(quests.again().jammers, [2])
  assert.equal(fight.foes.filter((e) => e.type === 'core').length, 2)
  assert.equal(quests.standing().note, '1 of 3 jammers down')

  quests.begin(1)
  assert.equal(quests.again().grip, 0)
  // Stay right behind the courier until its shielding is more than half down.
  for (let i = 0; i < 1200 && quests.standing().value < 0.7; i++) {
    go(quests.targets({ p: new Vector3() })[0].p)
    step()
  }
  assert.ok(quests.standing().value >= 0.7)
  assert.equal(quests.again().grip, 0.5)
  assert.equal(quests.standing().value, 0.5)
})

test('a retry of the last contract goes back to the court, not across the city', () => {
  const { quests, go, step } = campaign()
  quests.begin(3)
  assert.equal(quests.standing().note, 'WARDEN not reached')
  assert.equal(quests.again().court, false)
  const { x, z } = city.plazas[3]
  go(new Vector3(x, 20, z))
  step(2)
  assert.ok(Math.abs(quests.standing().value - 0.6) < 1e-9)
  assert.equal(quests.again().court, true)
  quests.begin(FREE)
  assert.equal(quests.standing(), null)
})

test('a trial records a ghost, races it, and restarts at the first ring', () => {
  const { quests, a, step, cards } = campaign()
  quests.begin(FREE)
  assert.equal(quests.restart(a), false)
  const { gates, name } = quests.tracks[0]
  const fly = (speed, until = gates.length) => {
    a.p.copy(gates[0].p)
    step()
    assert.ok(quests.race)
    for (let i = 1; i < until; i++) {
      const from = gates[i - 1].p,
        n = Math.ceil((from.distanceTo(gates[i].p) / speed) * 60)
      for (let s = 1; s <= n && quests.race; s++) {
        a.p.lerpVectors(from, gates[i].p, s / n)
        step()
      }
    }
  }
  fly(30)
  assert.equal(quests.race, null)
  assert.equal(cards.at(-1)[0], name)
  const yaw = quests.restart(a)
  assert.equal(typeof yaw, 'number')
  assert.ok(a.p.distanceTo(gates[0].p) < 17 && a.v.length() > 20)
  assert.ok(Math.sin(yaw) * gates[0].dir.x - Math.cos(yaw) * gates[0].dir.z > 0.99, 'faces the ring')
  // Slower than the ghost is behind it, faster is ahead.
  fly(24, 4)
  assert.ok(quests.gap > 0.3, 'gap ' + quests.gap)
  quests.restart(a)
  fly(38, 4)
  assert.ok(quests.gap < -0.3, 'gap ' + quests.gap)
})

test('a ghost flies the recorded line at the recorded time', () => {
  const tape = recorder(),
    a = { p: new Vector3(), rope: null, ground: false, wall: null }
  // Uneven frames, as on a busy computer.
  for (let time = 0, i = 0; time < 4; time += [0.008, 0.05, 0.016][i++ % 3]) {
    a.p.set(time * 20, 50 + Math.sin(time), -time * 4)
    tape.add(time, a, {})
  }
  const run = playback({ time: 4, data: tape.data }),
    p = new Vector3()
  for (const time of [0.5, 1.33, 2.71, 3.5]) {
    run.sample(time, p)
    assert.ok(p.distanceTo(new Vector3(time * 20, 50 + Math.sin(time), -time * 4)) < 1.1)
  }
  for (let time = 0.1; time < 3; time += 0.1) {
    const gap = run.gap(time + 0.4, new Vector3(time * 20, 50 + Math.sin(time), -time * 4))
    assert.ok(Math.abs(gap - 0.4) < 2 / RATE, 'gap ' + gap)
  }
})

test('damaged ghosts are ignored', () => {
  const bad = [null, {}, { time: 3 }, { time: 3, data: 'x' }, { time: 3, data: [1, 2, 3, 0] }]
  bad.push({ time: 0, data: [1, 2, 3, 0, 1, 2, 3, 0] }, { time: 3, data: [1, 2, null, 0, 1, 2, 3, 0] })
  for (const run of bad) assert.equal(playback(run), null)
})
