import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { layout } from '../src/city.js'
import { levels, at, depth, locate, stop } from '../src/levels.js'
import { advance, anchor, newPlayer, SPAWN, STEP } from '../src/motion.js'
import { shopperRoutes } from '../src/shoppers.js'

const city = layout()

test('spawn and every express lift reach three populated floors with clear arrivals', () => {
  assert.equal(locate(city.markets, SPAWN).lift, true)
  assert.equal(locate(city.markets, SPAWN).m.tier, 2)
  const routes = shopperRoutes(city)
  assert.equal(levels.length, 3)
  for (const [tier, { y }] of levels.entries()) {
    assert.ok(routes.some((r) => Math.abs(r.bounds.center.y - y - 0.94) < 0.01 && r.walkers.length > 0))
    for (const m of city.markets.filter((m) => m.tier === 0)) {
      const { x, z, y: height, yaw } = stop(m, tier)
      const p = new Vector3(x, height, z)
      const info = locate(city.markets, p)
      assert.equal(info?.m.tier, tier)
      assert.equal(info?.m.id, m.id)
      assert.ok(info.lift)
      const hit = anchor(city.boxes, p, yaw + 0.142, -0.095)
      assert.ok(hit && city.towers.includes(hit.box))
      const player = newPlayer()
      player.p.copy(p)
      for (let i = 0; i < 120; i++) advance(player, { yaw, pitch: 0, x: 0, z: 0 }, city.boxes, STEP)
      assert.ok(player.ground && player.p.distanceTo(p) < 1e-5)
      for (let i = 0; i < 220; i++) advance(player, { yaw, pitch: 0, x: 0, z: 1 }, city.boxes, STEP)
      assert.ok(player.ground && player.p.distanceTo(p) > 19)
      assert.equal(locate(city.markets, player.p)?.lift, false)
    }
  }
})

test('every new bridge connects a pair of walkable decks with no gaps or steps', () => {
  for (const { a, b, tier, box, span } of city.crossings) {
    const from = city.markets[a * levels.length + tier]
    const to = city.markets[b * levels.length + tier]
    assert.equal(box.attach, false)
    assert.equal(box.hi[1], from.y)
    assert.equal(from.y, to.y)
    // Run from the shop windows across the road, stopping at the opposite shops.
    const player = newPlayer()
    const [x, z] = at(from, 0, 3.1)
    player.p.set(x, from.y + 1, z)
    const distance = span + 2 * (depth - 3.1)
    const keys = { yaw: Math.PI - from.angle, pitch: 0, x: 0, z: 1 }
    for (let i = 0; i < 300; i++) {
      advance(player, keys, city.boxes, STEP)
      assert.ok(player.ground)
      assert.equal(player.p.y, from.y + 1)
      if (Math.hypot(player.p.x - x, player.p.z - z) > distance) break
    }
    assert.equal(locate(city.markets, player.p)?.m.id, b)
  }
})

test('no commerce platforms or bridges cut through transit corridors or earlier skybridges', () => {
  const platforms = city.markets
    .map((m) => m.deck)
    .filter(Boolean)
    .concat(city.crossings.map((c) => c.box))
  for (const b of platforms)
    for (const d of city.decks) {
      const overlaps = [0, 2].every((axis) => b.lo[axis] < d.hi[axis] && b.hi[axis] > d.lo[axis])
      assert.ok(!overlaps, 'overlap at ' + [b.x, b.z])
    }
})

test('bridge shoppers actually cross the street and turn on supported pavement', () => {
  const routes = shopperRoutes(city).slice(-city.crossings.length)
  for (const [i, { walkers }] of routes.entries()) {
    const { a, tier, span } = city.crossings[i]
    const m = city.markets[a * levels.length + tier]
    for (const walker of walkers) {
      let start = false,
        finish = false
      for (let t = 0; t < 50; t += 0.25) {
        walker.sample(t)
        const { x, y, z } = walker.position
        assert.equal(y, m.y)
        const u = (x - m.x) * m.c - (z - m.z) * m.s
        const v = (x - m.x) * m.s + (z - m.z) * m.c
        assert.ok(Math.abs(u) < 2 && v > 4 && v < span + depth * 2 - 4)
        start ||= v < depth
        finish ||= v > span + depth
      }
      assert.ok(start && finish)
    }
  }
})
