import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { layout } from '../src/city.js'
import { sites } from '../src/fight.js'
import { levels, at, locate, stop } from '../src/levels.js'
import { advance, anchor, newPlayer, SPAWN, STEP } from '../src/motion.js'
import { chain } from '../src/ribbons.js'
import { shopperRoutes } from '../src/shoppers.js'
import { follow, round, touching } from './helpers.js'

const city = layout()
const crowds = shopperRoutes(city)

test('spawn and every express lift reach three populated floors with clear arrivals', () => {
  assert.equal(locate(city.markets, SPAWN).lift, true)
  assert.equal(locate(city.markets, SPAWN).m.tier, 2)
  assert.equal(levels.length, 3)
  for (const tier of levels.keys()) {
    for (const m of city.markets.filter((m) => m.tier === 0)) {
      const { x, z, y, yaw } = stop(m, tier)
      const p = new Vector3(x, y, z)
      const info = locate(city.markets, p)
      assert.equal(info?.m.tier, tier)
      assert.equal(info?.m.id, m.id)
      assert.ok(info.lift)
      // Upper floors always have customers. Narrow pavements may not.
      if (tier) {
        const floor = info.m
        const near = (r) => Math.hypot(r.bounds.center.x - floor.x, r.bounds.center.z - floor.z) < 1
        assert.ok(crowds.some((r) => near(r) && Math.abs(r.bounds.center.y - floor.y - 0.94) < 0.01))
      }
      // A glance to either side finds a wall to swing from.
      const hits = [0.142, 0, -0.142].map((turn) => anchor(city.boxes, p, yaw + turn, 0))
      assert.ok(
        hits.some((hit) => hit && city.walls.includes(hit.box)),
        'no grip at ' + round(p)
      )
      const player = newPlayer()
      player.p.copy(p)
      for (let i = 0; i < 120; i++) advance(player, { yaw, pitch: 0, x: 0, z: 0 }, city.boxes, STEP)
      assert.ok(player.ground && player.p.distanceTo(p) < 1e-5)
      for (let i = 0; i < 220; i++) advance(player, { yaw, pitch: 0, x: 0, z: 1 }, city.boxes, STEP)
      assert.ok(player.p.distanceTo(p) > Math.min(19, m.width - 6), 'blocked near ' + round(player.p))
      assert.notEqual(locate(city.markets, player.p)?.lift, true)
    }
  }
})

test('no two blocks agree on their floors, so the walkways climb and dip between them', () => {
  for (const tier of [1, 2]) {
    const heights = city.markets.filter((m) => m.tier === tier).map((m) => m.y)
    assert.ok(new Set(heights.map((y) => y.toFixed(1))).size > heights.length * 0.6)
    assert.ok(Math.max(...heights) - Math.min(...heights) > 9)
  }
  const slopes = [...city.links, ...city.crossings.map((c) => c.bridge), ...city.bridges].map((r) => {
    const { list } = r
    return Math.max(...list.slice(1).map((p, i) => Math.abs(p.y - list[i].y) / (p.s - list[i].s)))
  })
  assert.ok(slopes.filter((k) => k > 0.05).length > slopes.length / 2, 'most walkways slope')
  assert.ok(Math.max(...slopes) < 0.6, 'none is a staircase')
})

test('every new bridge connects a pair of walkable decks with no gaps or steps', () => {
  for (const { a, b, tier, bridge } of city.crossings) {
    const from = city.markets[a * levels.length + tier]
    const to = city.markets[b * levels.length + tier]
    assert.ok(bridge.boxes.every((box) => box.attach === false))
    assert.equal(bridge.list[0].y, from.y)
    assert.equal(bridge.list.at(-1).y, to.y)
    // Run from the shop windows across the road, stopping at the opposite shops.
    const inside = (m) => {
      const [x, z] = at(m, 0, 3.1)
      return { x, y: m.y, z }
    }
    const line = chain([inside(from)], bridge.list, [inside(to)])
    for (const way of [1, -1]) {
      const { a: player, arrived } = follow(line, city.boxes, {
        way,
        each: (p) => assert.ok(p.ground && !p.wall, 'gap near ' + round(p.p)),
      })
      assert.ok(arrived)
      assert.equal(locate(city.markets, player.p)?.m.id, way > 0 ? b : a)
    }
  }
})

test('no walkway, terrace or tower cuts through the headroom of another', () => {
  // Decks may only meet where one ends on another.
  for (const r of city.ribbons) {
    const own = new Set(r.boxes)
    for (let s = 0; s <= r.length; s += 1.5) {
      const joint = !r.closed && Math.min(s, r.length - s) < 2.2
      for (const k of [-0.9, 0, 0.9]) {
        const p = r.at(s, k * r.reach(s))
        for (const h of [1, 2.2, 3.4]) {
          const at = { x: p.x, y: p.y + h, z: p.z }
          const hit = touching(city.boxes, at, 0.3).filter(
            (b) => !own.has(b) && !b.climb && at.y > b.lo[1] && at.y < b.hi[1]
          )
          assert.ok(joint || !hit.length, (r.label ?? r.kind) + ' blocked at ' + round(at))
        }
      }
    }
  }
})

test('nobody strolls through the squad that holds the bridge over the avenue', () => {
  const [bridge] = city.bridges
  assert.equal(bridge.near(sites[0][0], sites[0][2]).y, sites[0][1])
  for (const { walkers } of crowds)
    for (const walker of walkers)
      for (let t = 0; t < 60; t += 3) {
        walker.sample(t)
        const { x, y, z } = walker.position
        const near = bridge.near(x, z, y)
        assert.ok(
          near.d > bridge.reach(near.s) || Math.abs(y - near.y) > 3,
          'in the line of fire at ' + round(walker.position)
        )
      }
})

test('bridge shoppers actually cross the street and turn on supported pavement', () => {
  // Crossings come before the promenades, all footbridges but the first, the park and the plaza rings.
  const later = city.promenades.length + (city.bridges.length - 1) + 1 + city.hubs.length
  const routes = crowds.slice(-later - city.crossings.length, -later)
  for (const [i, { walkers }] of routes.entries()) {
    const { a, b, bridge } = city.crossings[i]
    assert.ok(walkers.length)
    for (const walker of walkers) {
      const visited = new Set()
      for (let t = 0; t < 70; t += 0.25) {
        walker.sample(t)
        const { x, y, z } = walker.position
        const near = bridge.near(x, z, y)
        assert.ok(Math.abs(y - near.y) < 0.08, 'floating at ' + round(walker.position))
        assert.ok(near.d < 3.2)
        const deck = locate(city.markets, { x, y: y + 1, z })?.m.id
        if (deck === undefined) assert.ok(near.d < bridge.reach(near.s) - 0.4)
        else visited.add(deck)
      }
      assert.ok(visited.has(a) && visited.has(b))
    }
  }
})
