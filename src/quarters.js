import { floors, massing, tapered } from './forms.js'
import { block, centroid, moulded, outline, shrink, slice, spot } from './lots.js'
import { prism } from './motion.js'
import { circus, cut, frame, mix } from './plan.js'
import { ribbon, through } from './ribbons.js'
import { TAU } from './walks.js'

// What stands on each lot that has no shops. Hand-composed: tall and faceted
// round Koi Court, curved terraces round the Halo, gardens stepping down to the
// canal, and a warren of lanes in the old town. Name, height, then options.
const programme = {
  // The avenue and the blocks behind it
  '26,-130': ['braid', 132, { style: 5 }],
  '-26,-130': ['jenga', 88, { style: 2 }],
  '-26,-234': ['ripple', 118, { style: 6 }],
  '-26,-286': ['wheel', 74, { style: 1, side: false }],
  '78,-78': ['twist', 171, { style: 0 }],
  // Finance: crystal, glass and the long diagonal through Koi Court
  '78,-130': ['flatirons', 104],
  '182,-234': ['flatirons', 86],
  '234,-286': ['flatirons', 118],
  '130,-130': ['shard', 188, { style: 5 }],
  '130,-234': ['lily', 104, { style: 6 }],
  '182,-182': ['crystal', 124, { style: 5 }],
  '130,-286': ['basalt', 112, { style: 8 }],
  '78,-234': ['petals', 138, { style: 10 }],
  '78,-286': ['twins', 121],
  '182,-286': ['waist', 97],
  '234,-234': ['leaners', 92, { style: 5 }],
  '234,-182': ['cleft', 78, { style: 7 }],
  '286,-286': ['shard', 146, { style: 5 }],
  '286,-182': ['sail', 140, { style: 6 }],
  '234,-130': ['orb', 48, { style: 7, base: 6.4 }],
  '234,-78': ['ripple', 128, { style: 6 }],
  '234,-26': ['pixel', 116, { style: 9 }],
  // Round the Halo the street wall bends with the circus
  '-286,-286': ['terrace', 52, { side: 0 }],
  '-234,-286': ['curve', 46],
  '-182,-286': ['curve', 46],
  '-130,-286': ['bullet', 110],
  '-286,-234': ['curve', 46],
  '-130,-234': ['curve', 46],
  '-286,-182': ['curve', 46],
  '-130,-182': ['curve', 62],
  '-286,-130': ['garden', 0],
  '-234,-130': ['curve', 46],
  '-182,-130': ['curve', 46],
  '-130,-130': ['basalt', 96, { style: 3 }],
  '-234,-78': ['lily', 88, { style: 6 }],
  '-234,-26': ['terrace', 58, { side: 1 }],
  // Works and gardens along the water
  '-286,26': ['basalt', 84, { style: 8 }],
  '-234,26': ['crates', 76],
  '-182,26': ['cleft', 92, { style: 8 }],
  '-234,78': ['terrace', 44, { side: 0 }],
  '-182,78': ['saucer', 126],
  '-130,78': ['terrace', 58, { side: 0 }],
  '-78,78': ['sail', 104, { style: 6 }],
  '-286,130': ['waist', 84],
  '-234,130': ['jenga', 68, { style: 9 }],
  '-182,130': ['drum', 92, { style: 10 }],
  '-78,130': ['terrace', 52, { side: 2 }],
  '-286,182': ['crescent', 78, { style: 1 }],
  '-234,182': ['crates', 62],
  '-182,182': ['leaners', 74, { style: 2 }],
  '-78,182': ['pixel', 104, { style: 3 }],
  '-234,234': ['basalt', 70, { style: 11 }],
  '-182,234': ['terrace', 56, { side: 3 }],
  '-130,234': ['bullet', 126],
  '-78,234': ['screw', 139],
  '-234,286': ['crystal', 92, { style: 5 }],
  '-182,286': ['twins', 118],
  '-130,286': ['wheel', 72, { style: 0 }],
  // The old town keeps its lanes
  '26,130': ['lanes', 38],
  '182,78': ['lanes', 44],
  '182,130': ['lanes', 36],
  '182,182': ['lanes', 46],
  '130,234': ['lanes', 40],
  '26,234': ['lanes', 34],
  '78,286': ['lanes', 42],
  '130,286': ['lanes', 38],
  '182,286': ['saucer', 88],
  '78,234': ['crescent', 96, { style: 11 }],
  '26,286': ['jenga', 72, { style: 1 }],
  '234,286': ['twins', 132],
  '286,286': ['steps', 104],
  '286,234': ['lanes', 40],
  '286,182': ['petals', 118, { style: 1 }],
  '286,130': ['twist', 146],
  '286,78': ['terrace', 54, { side: 0 }],
  '286,26': ['pixel', 104, { style: 10 }],
}
// Towers that rise out of the roofs of shopping blocks.
const upper = {
  '26,-286': ['shard', 142, { style: 5 }],
  '26,-234': ['pixel', 126, { style: 2 }],
  '-78,-234': ['petals', 128, { style: 4 }],
  '182,-130': ['crystal', 138, { style: 5 }],
  '182,-26': ['ripple', 134, { style: 6 }],
  '182,-78': ['braid', 112, { style: 0 }],
  '234,130': ['twist', 142],
  '234,78': ['basalt', 108, { style: 8 }],
  '78,182': ['braid', 120, { style: 5 }],
  '-130,182': ['bullet', 114],
  '-286,-26': ['wheel', 118, { style: 1 }],
  '-286,234': ['drum', 98],
  '234,182': ['waist', 106],
  '182,234': ['pixel', 98, { style: 11 }],
  '-26,234': ['ripple', 108, { style: 9 }],
  '-78,286': ['sail', 112, { style: 6 }],
  '-130,26': ['petals', 110, { style: 0 }],
  '130,182': ['jenga', 98, { style: 2 }],
}
export const vacant = new Set(Object.keys(programme))
export const crowned = new Set(Object.keys(upper))

export function reshape(city, random) {
  const { towers, boxes, lots } = city
  const forms = (city.forms = []),
    gardens = (city.gardens = []),
    gates = (city.gates = [])
  function mass(b, options) {
    Object.assign(b, options)
    towers.push(b)
    boxes.push(...(b.parts ?? [b]))
    return b
  }
  function raise(name, spec) {
    const f = massing(name, spec)
    forms.push(f)
    boxes.push(...f.boxes)
    return f
  }
  // Trees stand back from the edge of a terrace, a little irregularly.
  function plant(face, y, inset, every, k) {
    const n = Math.floor((face.length - 3) / every)
    for (let i = 0; i <= n; i++) {
      const t = (i - n / 2) * every + (random() - 0.5) * 1.6
      const [x, z] = face.at(t, -inset - random() * 0.7)
      gardens.push([x, y, z, k * (0.8 + random() * 0.45)])
    }
  }

  // The Arcology fills four lots. Both streets and the train run through its
  // base, and an open well drops sunlight down through the middle.
  const hub = frame(-156, -52, 40)
  Object.assign(hub, { y: 31, c: Math.cos(hub.turn), s: Math.sin(hub.turn) })
  for (const [u, v] of [
    [-182, -78],
    [-130, -78],
    [-182, -26],
    [-130, -26],
  ]) {
    const l = lots.get(u + ',' + v)
    let ring = l.ring
    // Keep the feet inside the footprint of the floors they carry.
    for (const [nx, nz] of [
      [hub.c, -hub.s],
      [hub.s, hub.c],
    ])
      for (const k of [-1, 1]) ring = slice(ring, nx * k, nz * k, k * (nx * hub.x + nz * hub.z) - 42.6, 5 + k)
    mass(moulded(l, ring, 0, hub.y), { podium: true, capped: true })
  }
  const arcology = {
    name: 'arcology',
    x: hub.x,
    z: hub.z,
    y: hub.y,
    turn: hub.turn,
    c: hub.c,
    s: hub.s,
    base: hub.y,
    style: 3,
    seed: 0.62,
    floor: 3.15,
    plates: [],
    boxes: [],
    gardens: [],
  }
  const tiers = 7
  arcology.top = hub.y + tiers * 5 * 3.15
  for (let t = 0; t < tiers; t++) {
    const outer = 86 - t * 7.6,
      well = 25 + t * 1.6
    const y0 = hub.y + t * 5 * 3.15,
      y1 = y0 + 5 * 3.15
    const band = (outer - well) / 2,
      mid = (outer + well) / 4
    for (const s of [-1, 1]) {
      // Alternate which pair of wings spans the corners.
      const [a, b] = t % 2 ? [outer, well] : [well, outer]
      for (const [x, z, w, d] of [
        [0, s * mid, a, band],
        [s * mid, 0, band, b],
      ]) {
        const wing = block(hub, w, d, y0, y1, { x, z })
        arcology.boxes.push(wing)
        for (let n = 0; n < 5; n++)
          arcology.plates.push({
            x: wing.x,
            z: wing.z,
            w,
            d,
            turn: hub.turn,
            y0: y0 + n * 3.15,
            y1: y0 + (n + 1) * 3.15,
            n: t * 5 + n,
          })
      }
    }
    if (t < tiers - 1)
      for (const sx of [-1, 1])
        for (const sz of [-1, 1]) {
          const [x, z] = spot(hub, sx * (outer / 2 - 2), sz * (outer / 2 - 2 - (t % 3) * 6))
          arcology.gardens.push([x, y1, z])
        }
  }
  forms.push(arcology)
  boxes.push(...arcology.boxes)

  // A ring of rooms hangs over the circus on four raking legs.
  const halo = {
    name: 'halo',
    x: circus.u,
    z: circus.v,
    base: 45,
    top: 57,
    style: 5,
    seed: 0.41,
    floor: 4,
    plates: [],
    boxes: [],
  }
  const arc = (r, a) => [circus.u + Math.sin(a) * r, circus.v + Math.cos(a) * r]
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * TAU,
      b = ((i + 1) / 44) * TAU
    const ring = [arc(40.5, a), arc(40.5, b), arc(31, b), arc(31, a)]
    const [x, z] = centroid(ring.map(([x, z]) => ({ x, z })))
    halo.plates.push({ ring, seams: [1, 3], x, z, y0: halo.base, y1: halo.top, n: 0 })
    halo.boxes.push(prism(ring, halo.base, halo.top, true, undefined, [1, 3]))
  }
  halo.legs = [0.125, 0.375, 0.625, 0.875].map((turn) => {
    const a = turn * TAU
    const foot = (r, half, wide) =>
      [
        [half, wide],
        [half, -wide],
        [-half, -wide],
        [-half, wide],
      ].map(([out, side]) => {
        const [x, z] = arc(r + out, a)
        return [x + Math.cos(a) * side, z - Math.sin(a) * side]
      })
    const ring = foot(41.6, 0.8, 1.7),
      crown = foot(36.4, 1.1, 0.9)
    const p = { ring, crown, y0: 0, y1: halo.base, kind: 2 }
    const box = prism(ring, 0, halo.base, true, crown)
    halo.plates.push({ ...p, x: box.x, z: box.z, n: 0 })
    halo.boxes.push(box)
    return p
  })
  forms.push(halo)
  boxes.push(...halo.boxes)

  // Three slim towers carry a park across two streets, high over the bay.
  const pillars = ['286,-130', '286,-78', '286,-26'].map((slot) => lots.get(slot))
  for (const [i, l] of pillars.entries()) {
    const base = mass(moulded(l, outline(l.u, l.v, 10.4), 0, 9.6 + i * 1.6), { podium: true, capped: true })
    raise('slab', {
      x: l.x,
      z: l.z,
      turn: l.turn,
      base: base.hi[1],
      top: 122,
      seed: 0.3 + i * 0.2,
      style: 6,
      size: Math.min(1, l.room / 15.6),
    })
  }
  const ends = [
    [-1, 0, 0.7],
    [1, 2, 0.46],
  ].map(([s, i, k]) => {
    const a = pillars[i],
      b = pillars[i + (s < 0 ? 1 : -1)]
    return [a.x + (a.x - b.x) * k, 125, a.z + (a.z - b.z) * k]
  })
  const park = ribbon(through([ends[0], ...pillars.map((l) => [l.x, 125, l.z]), ends[1]], { step: 3 }), {
    kind: 'park',
    tier: 2,
    thick: 3,
    half: (s, n) => 9.6 * Math.max(0.12, 1 - Math.abs((2 * s) / n - 1) ** 5) ** 0.6,
  })
  for (const b of park.boxes) b.attach = true
  boxes.push(...park.boxes)
  city.park = { ...park, label: 'SKYPARK' }

  for (const [slot, [name, top, options = {}]] of Object.entries(programme)) {
    const l = lots.get(slot)
    const seed = random(),
      pick = random()
    const style = options.style ?? Math.floor(pick * 977) % floors.length
    if (name === 'garden') {
      // Too tight a corner to build on, so the neighbours planted it.
      for (let i = 0; i < 9; i++) {
        const a = i * 2.4,
          r = 1.6 + i * 0.95
        gardens.push([l.x + Math.sin(a) * r, 0, l.z + Math.cos(a) * r, 0.8 + random() * 0.6])
      }
    } else if (name === 'curve') {
      // One cornice line, all the way round.
      const body = mass(moulded(l, l.ring, 0, top - 5.2), { style: 3, capped: true })
      mass(moulded(l, shrink(body.ring, 2.6), body.hi[1], top), { style: 3 })
    } else if (name === 'flatirons') {
      const nx = Math.SQRT1_2,
        c = nx * (cut.u0 + cut.v0)
      for (const [i, s] of [-1, 1].entries()) {
        // The diagonal is straight on the plan, so its two walls follow the bend.
        const ring = outline(l.u, l.v, 9.2, { keep: [s * nx, s * nx, s * (c - nx * (l.u + l.v)) + cut.half] })
        const tall = top * (i ? 0.72 : 1)
        const base = mass(moulded({ ...l, slot: slot + (i ? '/b' : '/a') }, ring, 0, tall * 0.8), {
          style: i ? 5 : 1,
          capped: true,
        })
        mass(moulded({ ...l, slot: base.slot }, shrink(base.ring, 1.9), tall * 0.8, tall), {
          style: base.style,
        })
      }
    } else if (name === 'terrace') {
      // Each storey pair steps back from one side and leaves a garden.
      const side = options.side,
        face = moulded(l, outline(l.u, l.v, 10.2), 0, 1).faces.find((f) => f.side === side)
      const nx = -Math.sin(face.angle),
        nz = -Math.cos(face.angle)
      const [fx, fz] = face.at(0)
      let ring = outline(l.u, l.v, 10.2)
      const h = 7.2,
        count = Math.round(top / h)
      for (let i = 0; i < count; i++) {
        const level = mass(moulded(l, ring, i * h, (i + 1) * h), {
          style,
          capped: i < count - 1,
          stepped: i > 0,
        })
        const next = slice(shrink(level.ring, 0.5), nx, nz, nx * fx + nz * fz + (i + 1) * 3.5, side)
        const front = level.faces.find((f) => f.side === side)
        if (front && i < count - 1) plant(front, level.hi[1], 1.7, 4.6, 0.72)
        if (next.length < 4 || centroid(next)[2] < 150) break
        ring = next
      }
    } else if (name === 'lanes') {
      let pieces = [outline(l.u, l.v, 8.8)]
      for (let i = 0; i < 2 + Number(l.area > 900); i++) {
        const a = l.turn + (i % 2 ? Math.PI / 2 : 0) + (random() - 0.5) * 0.8,
          nx = Math.cos(a),
          nz = Math.sin(a)
        const c = nx * l.x + nz * l.z + (i < 2 ? (random() - 0.5) * 7 : 9.5),
          gap = 1.7 + random() * 0.8
        pieces = pieces
          .flatMap((r) => [slice(r, nx, nz, c + gap, 4 + i), slice(r, -nx, -nz, gap - c, 4 + i)])
          .filter((r) => r.length > 2 && centroid(r)[2] > 40)
      }
      for (const [i, ring] of pieces.entries()) {
        const high = mix(0.34, 1, random() ** 1.3) * top
        const place = { ...l, slot: slot + '/' + i }
        const tall = high > 26 && centroid(ring)[2] > 130
        const b = mass(moulded(place, ring, 0, high), {
          cluster: true,
          capped: tall,
          style: [1, 2, 3, 4, 7, 8, 9, 11, 11, 11][Math.floor(random() * 10)],
        })
        if (tall) {
          const set = shrink(b.ring, 1.9)
          mass(moulded(place, set, high, high + 6 + random() * 11), { cluster: true, style: b.style })
        }
      }
    } else {
      const base = options.base ?? 9.6 + 3.2 * Math.floor(seed * 3)
      mass(moulded(l, outline(l.u, l.v, 9.8), 0, base), {
        podium: true,
        capped: true,
        style: Math.floor(pick * 5),
      })
      raise(name, {
        slot,
        x: l.x,
        z: l.z,
        turn: l.turn,
        size: Math.max(0.5, Math.min(1, (l.room + 0.2) / 16.4)),
        base,
        top,
        seed,
        style,
        side: options.side,
      })
    }
  }
  for (const [slot, [name, top, options = {}]] of Object.entries(upper)) {
    const b = towers.find((o) => o.slot === slot)
    const seed = random()
    b.capped = true
    raise(name, {
      x: b.x,
      z: b.z,
      turn: b.turn ?? 0,
      size: Math.min(1, (Math.min(b.lw, b.ld) / 2 - 0.4) / (tapered.has(name) ? 16.4 : 14.6)),
      base: b.hi[1],
      top,
      seed,
      style: options.style ?? Math.floor(seed * 977) % floors.length,
      slot,
    })
  }

  // Inhabited gateways span the outer streets, several storeys above traffic.
  for (const [u, v, across, y, h] of [
    [-208, 130, 1, 27, 18],
    [-208, -286, 1, 24, 14.4],
    [208, 286, 1, 33, 21.6],
    [208, -182, 1, 30, 18],
    [-286, 208, 0, 25, 14.4],
    [130, 208, 0, 31, 21.6],
    [286, -52, 0, 36, 18],
    [-234, 0, 0, 22, 14.4],
    [104, 234, 1, 26, 14.4],
  ]) {
    const f = frame(u, v)
    Object.assign(f, { u, v, slot: 'gate ' + u + ',' + v, c: Math.cos(f.turn), s: Math.sin(f.turn) })
    const b = block(f, across ? 40 : 16, across ? 16 : 40, y, y + h)
    Object.assign(b, { gateway: true, across: !!across })
    gates.push(b)
    boxes.push(b)
  }
  return city
}
