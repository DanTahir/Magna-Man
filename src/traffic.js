import { Vector3 as V } from 'three'
import { rng } from './city.js'
import { deck, turned } from './motion.js'
import { movers } from './movers.js'
import { centre, lane, street } from './plan.js'
import { SIDE, taken } from './roads.js'

// Every car drives for itself. It keeps its distance, lets crossing traffic
// through, stops for anybody in its way and can be stood on. Nothing in here
// draws, so the tests can run the whole city's traffic without a screen.
export const LENGTH = 4.86
export const WIDTH = 2.14
const HALF = LENGTH / 2,
  PACE = 10.4,
  // Plan metres between places in the flow. Streets one way run half a place
  // behind the others, so undisturbed traffic slips through every junction.
  PLACE = 52,
  BEAT = PLACE / PACE,
  SPAN = 624,
  // From the middle of a junction: where its crossing lanes start, and where to wait.
  BOX = 6,
  LINE = 8.7
const inside = BOX + HALF,
  wait = LINE + HALF
// Further away than this nobody can tell, so junctions let everyone through.
const WATCH = 175
const wrap = (d, size) => d - size * Math.round(d / size)
// Fast enough to stop within `gap`, behind something doing `ahead`.
const safe = (gap, ahead = 0, grip = 5, think = 0.3) =>
  gap <= 0 ? 0 : Math.sqrt((grip * think) ** 2 + ahead * ahead + 2 * grip * gap) - grip * think
// Time to cover a distance, pulling away first if need be.
const until = (d, v) =>
  d <= 0 ? 0 : Math.max(d / 12, v > 8 ? d / v : (Math.sqrt(v * v + 6.4 * d) - v) / 3.2)

function circuits(city) {
  const rings = [],
    nodes = new Map()
  const node = (u, v) => {
    const key = u + ',' + v
    if (!nodes.has(key)) {
      const p = lane(centre(true, v), u, 0, {})
      nodes.set(key, { u, v, x: p.x, z: p.z, claims: [], watched: false })
    }
    return nodes.get(key)
  }
  const lines = Array.from({ length: 11 }, (_, i) => (i - 5) * 52)
  for (const across of [true, false])
    for (const line of lines) {
      if (street(across, line) !== 'road') continue
      const path = centre(across, line)
      for (const s of [-1, 1])
        for (const side of taken(across, line) ? [4.8] : [1.76, 4.8]) {
          const way = across ? s : -s
          rings.push({
            across,
            line,
            length: SPAN,
            pace: PACE,
            place: PLACE,
            start: across ? 0 : PLACE / 2,
            side: side * s,
            at(d, out) {
              lane(path, (d - SPAN / 2) * way, side * s, out)
              out.tx *= way
              out.tz *= way
              out.y = 0
              return out
            },
            stops: lines
              .filter((other) => street(!across, other) === 'road')
              .map((other) => ({
                s: other * way + SPAN / 2,
                node: across ? node(other, line) : node(line, other),
              }))
              .sort((a, b) => a.s - b.s),
            cars: [],
          })
        }
    }
  for (const road of city.roads)
    for (const way of [1, -1]) {
      const { loop } = road,
        { length } = loop,
        places = Math.round(length / PLACE)
      const stops = road.junctions
        .map(([u, v]) => {
          const n = node(u, v),
            { s } = loop.near(n.x, n.z, 0)
          return { s: way > 0 ? s : length - s, node: n }
        })
        .sort((a, b) => a.s - b.s)
      rings.push({
        across: true,
        road,
        length,
        // A lap takes a whole number of beats, so the loop joins the street in step.
        pace: length / (places * BEAT),
        place: length / places,
        start: stops[0].s,
        side: -SIDE * way,
        at(d, out) {
          loop.at(way > 0 ? d : length - d, -SIDE * way, out)
          out.tx *= way
          out.tz *= way
          return out
        },
        stops,
        cars: [],
      })
    }
  return { rings, nodes: [...nodes.values()] }
}

export function traffic(city, { paints = 8, solids = 12 } = {}) {
  const { rings, nodes } = circuits(city)
  const random = rng(535),
    cars = []
  const add = (ring, s) => {
    const car = {
      id: cars.length,
      ring,
      s: ((s % ring.length) + ring.length) % ring.length,
      v: ring.pace,
      paint: Math.floor(random() * paints),
      next: 0,
      claim: null,
      // Seconds spent standing, and seconds held up by somebody on foot.
      still: 0,
      held: 0,
      brake: 0,
      roll: random() * 6,
      x: 0,
      y: 0,
      z: 0,
      tx: 0,
      tz: 1,
      slope: 0,
      spin: 0,
    }
    ring.cars.push(car)
    cars.push(car)
  }
  for (const ring of rings) {
    const places = Math.round(ring.length / ring.place)
    const share = ring.road || taken(ring.across, ring.line) ? 0.7 : 0.5
    for (let j = 0; j < places; j++) if (random() < share) add(ring, ring.start + j * ring.place)
    ring.cars.sort((a, b) => a.s - b.s)
    for (const car of ring.cars) {
      const k = ring.stops.findIndex((stop) => stop.s > car.s - inside)
      car.next = Math.max(0, k)
    }
  }
  let clock = 0
  const at = {},
    fore = {},
    aft = {}

  // Both axles follow the lane, so the body leans into ramps and swings round bends.
  function settle(car, dt) {
    const { ring } = car,
      yaw = Math.atan2(car.tx, car.tz)
    ring.at(car.s + 1.45, fore)
    ring.at(car.s - 1.45, aft)
    car.x = (fore.x + aft.x) / 2
    car.y = (fore.y + aft.y) / 2
    car.z = (fore.z + aft.z) / 2
    const dx = fore.x - aft.x,
      dz = fore.z - aft.z,
      n = Math.hypot(dx, dz)
    car.tx = dx / n
    car.tz = dz / n
    car.slope = (fore.y - aft.y) / n
    car.spin = dt ? wrap(Math.atan2(car.tx, car.tz) - yaw, Math.PI * 2) / dt : 0
    if (Math.abs(car.spin) > 4) car.spin = 0
  }
  for (const car of cars) settle(car, 0)

  // May this car drive into the junction ahead of it?
  function grant(car, { node }, d, lead) {
    if (!node.watched) return true
    // Never stop in the middle because the far side is full.
    if (lead) {
      const room = d + wrap(lead.s - car.s, car.ring.length)
      if (lead.v < 4 && room - 2 * d > -inside && room - 2 * d < inside + LENGTH + 1.9) return false
    }
    const from = until(d - inside, car.v) - 0.25,
      to = until(d + inside, car.v) + 0.25
    for (const o of node.claims) {
      if (o.ring.across === car.ring.across) continue
      const e = wrap(o.ring.stops[o.next].s - o.s, o.ring.length)
      const held = Math.abs(e) < inside && o.v < 1
      if (from < (held ? 9 : until(e + inside, o.v)) && to > until(e - inside, o.v)) return false
    }
    // Nobody waits for ever at a busy crossing.
    return !node.patient || node.patient.ring.across === car.ring.across || node.patient.still < car.still
  }

  // How far the lane ahead is clear of people, measured from the front bumper.
  function clearance(car, people) {
    let best = Infinity
    const far = HALF + 3 + car.v * car.v * 0.09 + car.v * 0.4
    for (const who of people) {
      const dx = who.x - car.x,
        dz = who.z - car.z
      if (dx * dx + dz * dz > (far + 3) ** 2 || dx * car.tx + dz * car.tz < -1) continue
      for (let k = 0; k < far; k += 0.9) {
        car.ring.at(car.s + k, at)
        // Somebody on the bonnet, the roof or a deck overhead is not in the way.
        if (who.feet > at.y + 0.75 || who.head < at.y + 0.1) continue
        const px = who.x - at.x,
          pz = who.z - at.z
        const along = px * at.tx + pz * at.tz
        if (Math.abs(along) > 0.9 || Math.abs(px * at.tz - pz * at.tx) > WIDTH / 2 + who.r + 0.1) continue
        const gap = k + along - HALF - who.r
        // Already beside or under the doors: driving on would not hit anyone.
        if (gap < -1.3) break
        // Only somebody who is really there stops a car dead.
        best = Math.min(best, who.soon ? Math.max(0.5, gap) : gap)
        break
      }
    }
    return best
  }

  function move(car, lead, dt, people) {
    const { ring } = car
    // Aim for the nearest place in the flow, without rushing or dawdling much.
    const late = wrap(ring.start + clock * ring.pace - car.s, ring.place)
    let goal = ring.pace + Math.max(-2.2, Math.min(2.8, late * 0.3)),
      grip = 4.5
    if (lead) {
      const gap = wrap(lead.s - car.s, ring.length)
      const open = (gap <= 0 ? gap + ring.length : gap) - LENGTH - 1.7
      // Spread out again after a queue.
      if (open < 17 && late > -6) goal = Math.min(goal, ring.pace - 1)
      goal = Math.min(goal, safe(open, lead.v))
    }
    const stop = ring.stops[car.next]
    if (stop) {
      let d = wrap(stop.s - car.s, ring.length)
      if (d < -inside) {
        const { claims } = stop.node
        if (car.claim) claims.splice(claims.indexOf(car), 1)
        car.claim = null
        car.next = (car.next + 1) % ring.stops.length
        d = wrap(ring.stops[car.next].s - car.s, ring.length)
      }
      const ahead = ring.stops[car.next],
        { node } = ahead
      const reach = car.v ** 2 / 9 + 3
      if (!car.claim && d > -inside && d < wait + reach && (d < wait - 0.6 || grant(car, ahead, d, lead))) {
        car.claim = node
        node.claims.push(car)
      }
      if (!car.claim && d >= 0) goal = Math.min(goal, safe(d - wait, 0, 4.5))
      else if (car.claim && node.watched)
        for (const o of node.claims) {
          // Somebody is stuck across this lane after all.
          if (o.ring.across === ring.across || (o.still > 1.5 && car.still > 1.5 && o.id > car.id)) continue
          const dx = o.x - car.x,
            dz = o.z - car.z
          const forward = dx * car.tx + dz * car.tz,
            beside = Math.abs(dx * car.tz - dz * car.tx)
          if (forward < 0 || beside > HALF + WIDTH / 2 + 0.15) continue
          // Leave room for one that will be gone by the time this car gets there.
          const gap = forward - HALF - WIDTH / 2 - 0.5
          if (o.v > 3 && gap / Math.max(3, car.v) > (beside + HALF + WIDTH / 2) / o.v) continue
          goal = Math.min(goal, safe(gap, 0, 8, 0.1))
          grip = 11
        }
    }
    const gap = people.length ? clearance(car, people) : Infinity
    const blocked = gap < 1.1 + car.v * 0.4 + (car.v * car.v) / 11
    if (gap < Infinity) {
      goal = Math.min(goal, safe(gap - 1.1, 0, 5.5, 0.2))
      // Tyres only give so much, unless someone drops right in front of them.
      grip = Math.max(grip, Math.min(38, (car.v * car.v) / (2 * Math.max(0.1, gap - 0.25))), 7)
      if (gap < 0.12) car.v = goal = 0
    }
    const was = car.v
    car.v = Math.max(0, Math.min(goal, car.v + 3.4 * dt))
    if (car.v < was - grip * dt) car.v = Math.max(0, was - grip * dt)
    car.brake = car.v < was - 1.2 * dt || car.v < 0.3 ? 1 : Math.max(0, car.brake - dt * 5)
    car.still = car.v < 0.3 ? car.still + dt : 0
    car.held = blocked && car.v < 1.5 ? car.held + dt : Math.max(0, car.held - dt * 2)
    car.s += car.v * dt
    car.roll += car.v * dt
    if (car.s >= ring.length) car.s -= ring.length
  }

  const bodies = movers(city.boxes, solids * 2)
  for (const b of bodies) b.street = true
  // The nearest cars get a solid bonnet and boot, and a solid cabin on top.
  function harden(eye) {
    const near = []
    for (const car of cars) {
      const d = (car.x - eye.x) ** 2 + (car.z - eye.z) ** 2 + (car.y - eye.y) ** 2
      if (d < 46 ** 2) near.push({ car, d })
    }
    near.sort((a, b) => a.d - b.d)
    for (let i = 0; i < solids; i++) {
      const car = near[i]?.car
      for (const [j, [from, to, wide, high]] of [
        [-HALF + 0.04, HALF - 0.04, WIDTH - 0.06, 0.88],
        [-1.62, 0.76, 1.62, car?.paint % 2 ? 1.36 : 1.2],
      ].entries()) {
        const b = bodies[i * 2 + j]
        if (!car) {
          if (b.y > -400) b.move(0, -500, 0, 1, 1, 1)
          continue
        }
        shape(b, car, from, to, wide, high)
      }
    }
  }
  function shape(b, car, from, to, wide, high) {
    const { tx, tz, slope } = car,
      middle = (from + to) / 2
    b.climb = b.caps = b.sides = b.turn = b.c = b.s = b.lw = b.ld = undefined
    if (Math.abs(slope) < 0.01)
      Object.assign(
        b,
        turned(
          car.x + tx * middle,
          car.y + high / 2 + 0.05,
          car.z + tz * middle,
          wide,
          high - 0.1,
          to - from,
          Math.atan2(tx, tz),
          false
        )
      )
    else {
      const edge = (d) =>
        [1, -1].map((s) => [car.x + tx * d + (s * tz * wide) / 2, car.z + tz * d - (s * tx * wide) / 2])
      const top = (d) => car.y + slope * d + high
      Object.assign(b, deck(edge(from), edge(to), top(from), top(to), high - 0.1))
    }
    b.velocity.set(tx * car.v, slope * car.v, tz * car.v)
    b.spin = car.spin
    b.car = car
  }

  // `eye` is where somebody could be looking. `people` are [position, velocity].
  function step(dt, eye, people = []) {
    const list = []
    for (const { p, v, r = 0.42 } of people) {
      const one = { x: p.x, z: p.z, feet: p.y - 1, head: p.y + 1, r }
      list.push(one)
      // Watch where somebody on foot is heading, not only where they are.
      if (v && Math.hypot(v.x, v.z) > 1.5 && Math.hypot(v.x, v.z) < 15)
        for (const t of [0.3, 0.6])
          list.push({
            ...one,
            soon: true,
            x: p.x + v.x * t,
            z: p.z + v.z * t,
            feet: one.feet + Math.min(0, v.y * t),
          })
    }
    for (const node of nodes) {
      node.watched = (node.x - eye.x) ** 2 + (node.z - eye.z) ** 2 < WATCH ** 2
      node.patient = null
    }
    for (const car of cars) {
      if (car.still < 4 || car.claim || !car.ring.stops.length) continue
      const stop = car.ring.stops[car.next]
      if (wrap(stop.s - car.s, car.ring.length) > wait + 1.5) continue
      if (!stop.node.patient || stop.node.patient.still < car.still) stop.node.patient = car
    }
    const parts = Math.max(1, Math.ceil(dt / 0.034))
    for (let i = 0; i < parts && dt > 0; i++) {
      clock += dt / parts
      for (const { cars: row } of rings)
        for (let k = row.length - 1; k >= 0; k--)
          move(row[k], row.length > 1 ? row[(k + 1) % row.length] : null, dt / parts, list)
    }
    for (const car of cars) settle(car, dt)
    harden(eye)
  }
  harden(new V(0, 0, 0))
  return { cars, rings, nodes, bodies, step }
}
