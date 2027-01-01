import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { rng } from './city.js'
import { broadcastGLSL } from './broadcast.js'
import { canal } from './canal.js'
import { assemblage } from './district.js'
import { furnish } from './furnish.js'
import { crown } from './landmarks.js'
import { spot } from './lots.js'
import { marketDistrict } from './markets.js'
import { mood, lightGLSL } from './mood.js'
import { turned } from './motion.js'
import { quay } from './ground.js'
import { centre, lane, street } from './plan.js'
import { roofscape } from './skylife.js'
import { roadworks } from './roadworks.js'
import { walkways } from './walkways.js'

// Trim for each facade style: light colour, metres between ledges, corner pier.
export const trims = [
  ['rose', 11.4, 0],
  ['hot', 17.1, 1],
  ['cyan', 14.4, 2],
  ['ice', 12.6, 0],
  ['cyan', 16, 1],
  ['jade', 16.8, 2],
  ['gold', 14, 1],
  ['rose', 20.8, 2],
  ['hot', 13.2, 1],
  ['jade', 13.6, 0],
  ['gold', 14.4, 2],
  ['hot', 13.2, 1],
]

export function architecture(scene, city, assets) {
  const { ad } = assets
  const { place, blocks, build, casters, material } = assemblage(scene, assets)
  Object.assign(blocks, {
    jade: 0x63ffc7,
    gold: 0xffcb79,
    timber: 0x784533,
    frame: 0x313945,
    slab: 0x89939c,
    ledge: 0x101822,
    ceramic: 0xbdc1ba,
    bronze: 0xaa7347,
    cyan: 0x4cddff,
    rose: 0xff1245,
    hot: 0xff8732,
    ice: 0xffecd4,
  })
  const rnd = rng(995),
    ads = []
  city.vents = []
  const put = (face, name, u, y, out, ...size) => {
    const [x, z, angle] = face.at(u, out)
    place(name, x, y, z, angle, ...size)
  }
  // A picture hangs along any line of points, so it bends with a curved wall. The
  // atlas holds four campaigns, and a long screen can run several side by side.
  // Below zero, n picks a moving programme that fills the whole screen.
  function sheet(line, y0, y1, n, count = 1) {
    if (n < 0) count = 1
    const at = [0]
    for (let i = 1; i < line.length; i++)
      at.push(at[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]))
    const position = [],
      uv = [],
      show = [],
      index = []
    for (let k = 0; k < count; k++) {
      const from = (k / count) * at.at(-1),
        to = ((k + 1) / count) * at.at(-1)
      const stops = [from, ...at.filter((s) => s > from + 0.01 && s < to - 0.01), to]
      for (const [j, s] of stops.entries()) {
        let i = 0
        while (i < at.length - 2 && at[i + 1] < s) i++
        const f = (s - at[i]) / (at[i + 1] - at[i] || 1)
        const x = line[i][0] + (line[i + 1][0] - line[i][0]) * f,
          z = line[i][1] + (line[i + 1][1] - line[i][1]) * f
        const u = (s - from) / (to - from),
          a = position.length / 3
        position.push(x, y0, z, x, y1, z)
        uv.push(u, 0, u, 1)
        const cell = n < 0 ? n - ((ads.length * 0.618) % 1) : (n + k) % 4
        show.push(cell, to - from, y1 - y0, cell, to - from, y1 - y0)
        if (j < stops.length - 1) index.push(a, a + 2, a + 3, a, a + 3, a + 1)
      }
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(position, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    g.setAttribute('show', new T.Float32BufferAttribute(show, 3))
    g.setIndex(index)
    ads.push(g)
  }
  // Points along a wall, close enough together to follow its bend.
  const along = (face, from, to, out) => {
    const n = face.straight ? 1 : Math.max(1, Math.ceil((to - from) / 1.6))
    return Array.from({ length: n + 1 }, (_, i) => face.at(from + ((to - from) * i) / n, out).slice(0, 2))
  }
  // Part of a wall that is spoken for, so later fittings keep clear of it.
  const claim = (face, u, half) => (face.busy ??= []).push([u - half, u + half])
  function billboard(face, u, y, w, h, n) {
    claim(face, u, w / 2 + 0.6)
    sheet(along(face, u - w / 2, u + w / 2, 1.17), y - h / 2, y + h / 2, n)
    const pieces = face.straight ? 1 : Math.max(1, Math.round(w / 2.4))
    for (let i = 0; i < pieces; i++) {
      const t = u + ((i + 0.5) / pieces - 0.5) * w,
        size = (w + 0.65) / pieces
      put(face, 'ledge', t, y, 0.76, size, h + 0.71, 0.79)
      put(face, 'ice', t, y + h / 2 + 0.17, 1.18, size * 0.98, 0.072, 0.05)
    }
    for (const s of [-1, 1]) put(face, 'frame', u + s * (w / 2 + 0.18), y, 0.95, 0.15, h + 0.86, 0.56)
  }

  // Shopping blocks keep straight walls, so each side is dressed in one go.
  function dress(b, face, i) {
    const { side, length: width } = face,
      top = b.hi[1]
    const [accent, stride, pier] = trims[b.style],
      { style } = b
    const lo = 6,
      H = top - lo
    const add = (name, u, y, out, ...size) => put(face, name, u, y, out, ...size)
    add('ledge', 0, top - 0.67, 0.11, width + 0.15, 1.29, 0.54)
    add('slab', 0, top - 0.08, 0.18, width + 0.35, 0.165, 0.56)
    add(accent, 0, top - 0.359, 0.4, width, 0.069, 0.09)
    if (side === b.marketSide) return
    const gates = b.passages?.filter((p) => p.axis === side % 2)
    if (gates?.length) {
      // Keep the facade clear from one portal jamb to the other.
      for (const sign of [-1, 1]) {
        add('Pier1', sign * (width / 2 - 1.22), lo, -0.04, 0.96, H / 10, 0.98)
        add('frame', sign * 7.78, lo + H / 2, 0.12, 0.34, H, 0.51)
      }
      if (gates.some((p) => !p.tier)) return
    } else {
      for (const sign of [-1, 1]) {
        add('Pier' + pier, sign * (width / 2 - 0.98), lo, -0.04, style === 2 ? 1.55 : 0.94, H / 10, 0.98)
        if (style === 3 || style === 4 || style === 7)
          add('frame', sign * width * 0.223, lo + H * 0.5, 0.18, 0.73, H, 0.66)
        if (style === 1 || style === 8)
          for (let j = 0; j < 3; j++)
            add('bronze', sign * (width * 0.28 + j * 0.8), lo + H * 0.5, 0.22, 0.13, H, 0.68)
      }
      if (style === 0 || style === 3) add('Pier0', 0, lo, 0, 1.5, H / 10, 1.1)
      for (let y = top - stride; y > lo + 1; y -= stride) {
        add('Sill', 0, y, 0.025, width * 0.1, style === 1 ? 0.63 : 1, 1)
        const row = Math.round((top - y) / stride)
        if (style === 2) {
          const rise = Math.min(stride, top - y - 1),
            run = width * 0.43
          for (const s of [-1, 1])
            add(
              'ceramic',
              s * run * 0.5,
              y + rise * 0.5,
              0.53,
              0.57,
              Math.hypot(rise, run),
              0.6,
              s * Math.atan2(run, rise) * (row % 2 ? 1 : -1)
            )
        }
        if (style === 0 || style === 3 || style === 6)
          for (let j = 0; j < 3; j++) {
            // Balconies change sides now and then, so no two facades line up.
            const yp = y + ((j + 0.65) * stride) / 3,
              u = width * (style === 0 ? -0.22 : 0.31) * ((row + side + i) % 3 ? 1 : -1)
            if (yp < top - 1) add('Terrace', u, yp, -0.085, 1.03, 1, 0.85)
            claim(face, u, 4.2)
          }
        if (style === 4)
          for (let j = 0; j < 3; j++) add('slab', 0, y + 0.55 + j * 0.34, 0.265, width - 0.4, 0.084, 0.52)
      }

      // A few art-directed placements on the opening route. Other screens follow the district seed.
      const first = b.slot === '-26,-26' && side === 1,
        second = b.slot === '26,-78' && side === 3
      if (!(b.slot === '-26,-78' && side === 0) && H > 20 && (first || second || rnd() < 0.19)) {
        if (first || second) billboard(face, second ? 5 : -3, second ? 42 : 25.8, 14.5, 29, second ? 1 : 0)
        else {
          const h = Math.min(H - 3, 15 + rnd() * 16)
          billboard(face, (rnd() - 0.5) * 6, top - h * 0.5 - 2.4, h * 0.5, h, Math.floor(rnd() * 4))
        }
      }
    }
    add('frame', 0, 5.61, 0.18, width, 1.91, 0.32)
    add('ledge', 0, 4.68, 0.56, width + 0.11, 0.22, 1.59)
    add(accent, 0, 4.58, 1.32, width - 0.37, 0.091, 0.14)
    for (let j = -2; j <= 2; j++) add('frame', (width * j) / 5, 2.33, 0.14, 0.27, 4.66, 0.47)
    add('Vend', width * 0.223, 0, 0.48)
    add('Transit', -width * 0.32, 0, 0.9)
    add('ledge', -4, 1.62, 0.22, 1.31, 3.2, 0.15)
    sheet(along(face, -4.605, -3.395, 0.31), 0.46, 2.96, Math.floor(rnd() * 4))
  }

  // Walls that follow a street carry their piers, balconies and screens in bays.
  // Their cornices and awnings are part of the city mesh.
  function wrap(b, face) {
    const { length } = face,
      top = b.hi[1],
      lo = Math.max(b.lo[1], b.lo[1] ? 0 : 6),
      H = top - lo
    const [, stride, pier] = trims[b.style]
    if (length < 5 || H < 3) return
    const bays = Math.max(1, Math.round(length / (b.cluster ? 7.5 : 10.4))),
      bay = length / bays
    if (!b.cluster || length > 11)
      for (let i = 0; i <= bays; i++) {
        const u = -length / 2 + i * bay + (i ? 0 : 0.8) - (i === bays ? 0.8 : 0)
        put(face, 'Pier' + pier, u, lo, -0.04, b.cluster ? 0.5 : 0.8, H / 10, b.cluster ? 0.6 : 0.9)
      }
    // Balconies sit in some bays and skip others.
    if (b.style !== 7 && b.style !== 5)
      for (let i = 0; i < bays; i++) {
        if (rnd() < (b.cluster ? 0.4 : 0.52)) continue
        const u = -length / 2 + (i + 0.5) * bay,
          size = Math.min(1, (bay - 1.8) / 7.8)
        const step = stride / (b.cluster ? 4 : 3)
        claim(face, u, size * 3.9)
        for (let y = lo + 2.6; y < top - 2; y += step)
          if (rnd() < 0.78) put(face, 'Terrace', u, y, -0.06, size, 1, b.cluster ? 0.62 : 0.85)
      }
    if (!b.lo[1]) {
      put(face, 'Vend', length * 0.27, 0, 0.4)
      if (length > 14) put(face, 'Transit', -length * 0.34, 0, 0.9)
    }
    if (b.cluster || b.stepped || b.podium) return
    if (H > 20 && length > 13 && rnd() < 0.42) {
      const h = Math.min(H - 5, 13 + rnd() * 15)
      billboard(face, (rnd() - 0.5) * (length - 14), top - h / 2 - 3, h / 2, h, Math.floor(rnd() * 4))
    }
  }

  for (const [i, b] of city.towers.entries()) {
    const top = b.hi[1]
    const roof = !b.capped && !b.podium
    if (roof) crown(place, city, b)
    if (roof && top < 60 && b.slot !== '-26,-26' && b.slot !== '130,-78' && Math.min(b.lw, b.ld) > 21)
      for (let k = 0; k < 2; k++) {
        const [x, z] = spot(b, -6.7, 5 + k * 3.43)
        place('Cooler', x, top, z, b.turn ?? 0)
        city.boxes.push(turned(x, top + 0.95, z, 4.48, 1.9, 2.64, b.turn ?? 0, false))
        if (!k) city.vents.push([x, top + 1.8, z])
      }
    else if (roof && b.cluster) {
      const [x, z] = spot(b, 0, 0)
      place('Cooler', x, top, z, b.turn ?? 0, 0.55, 0.6, 0.6)
      city.boxes.push(turned(x, top + 0.57, z, 2.46, 1.14, 1.58, b.turn ?? 0, false))
      city.vents.push([x, top + 1.1, z])
    }
    for (const face of b.faces) b.ring ? wrap(b, face) : dress(b, face, i)
  }
  for (const f of city.forms) {
    // Flat-topped forms carry a landmark sized to the roof they actually have.
    const last = f.plates.at(-1)
    const half = { drum: 9.4, twist: 7.6, screw: 6.4, prism: 7.5, waist: 7.2 }[f.name]
    if (half) {
      const [u, v] = f.slot.split(',').map(Number),
        size = half * 2 * f.size
      const c = Math.cos(f.turn),
        s = Math.sin(f.turn)
      crown(place, city, { ...f, u, v, c, s, lw: size, ld: size, hi: [0, f.top] })
    }
    if (f.name === 'crates' || f.name === 'eye') place('Cooler', last.x, f.top, last.z, f.turn)
    for (const [i, [x, y, z]] of (f.gardens ?? []).entries())
      place('Sakura', x, y, z, i * 2.1, 1.35, 1.35, 1.35)
  }
  for (const [i, [x, y, z, k]] of city.gardens.entries()) place('Sakura', x, y, z, i * 2.4, k, k, k)
  for (const [i, b] of city.gates.entries()) {
    const h = b.h - 3.2
    for (const face of b.faces) {
      if (face.length < 20) continue
      for (const s of [-1, 1]) {
        const u = s * 5.4
        sheet(along(face, u - h / 4, u + h / 4, 0.62), b.y - h / 2, b.y + h / 2, (i + face.side + s + 1) % 4)
        put(face, 'ledge', u, b.y, 0.48, h * 0.5 + 0.4, h + 0.4, 0.2)
      }
    }
  }
  // Quay edges and mooring lights along the canal, following its bends.
  const water = centre(true, canal.v)
  for (let u = -canal.end; u < canal.end; u += 4) {
    const cross = Math.abs(((((u + 28) % 52) + 52) % 52) - 26)
    if (cross < canal.bridge + 1) continue
    for (const s of [-1, 1]) {
      const a = lane(water, u, s * 5.05, {}),
        b = lane(water, u + 4, s * 5.05, {})
      const x = (a.x + b.x) / 2,
        z = (a.z + b.z) / 2,
        length = Math.hypot(b.x - a.x, b.z - a.z) + 0.05,
        turn = Math.atan2(a.z - b.z, b.x - a.x)
      place('slab', x, 0.12, z, turn, length, 0.26, 0.5)
      place('frame', x, 0.72, z, turn, length, 0.08, 0.08)
      const lamp = lane(water, u + 2, s * 4.78, {})
      place(s > 0 ? 'cyan' : 'hot', lamp.x, 0.05, lamp.z, turn, length, 0.07, 0.04)
      for (const k of [0, 0.5])
        place('frame', a.x + (b.x - a.x) * k, 0.44, a.z + (b.z - a.z) * k, turn, 0.09, 0.62, 0.09)
    }
  }
  // The district ends at a boardwalk with a rail and a line of light over the bay.
  for (const [i, p] of quay().entries()) {
    place('slab', p.x, 0.12, p.z, p.turn, p.length + 0.1, 0.3, 0.6)
    place('frame', p.x, 0.98, p.z, p.turn, p.length + 0.1, 0.09, 0.09)
    place(i % 8 < 4 ? 'cyan' : 'ice', p.x, 0.66, p.z, p.turn, p.length, 0.05, 0.05)
    place('frame', p.x, 0.56, p.z, p.turn, 0.12, 0.86, 0.12)
  }

  // Screens that turn a corner, from one street into the next.
  function corner(b, i, reach, y0, y1, n) {
    const a = b.faces[i],
      c = b.faces[(i + 1) % b.faces.length]
    const line = [
      ...along(a, a.length / 2 - reach, a.length / 2 + 0.55, 1.3),
      ...along(c, -c.length / 2 - 0.55, -c.length / 2 + reach, 1.3),
    ]
    const h = y1 - y0,
      y = (y0 + y1) / 2
    sheet(line, y0, y1, n, Math.max(2, Math.round((reach * 4) / h)))
    for (const [face, from, to] of [
      [a, a.length / 2 - reach, a.length / 2 + 0.5],
      [c, -c.length / 2 - 0.5, -c.length / 2 + reach],
    ]) {
      const mid = (from + to) / 2,
        w = to - from
      claim(face, mid, w / 2 + 0.6)
      const pieces = face.straight ? 1 : Math.ceil(w / 2.4)
      for (let k = 0; k < pieces; k++) {
        const u = from + ((k + 0.5) / pieces) * w,
          size = w / pieces + 0.1
        put(face, 'ledge', u, y, 0.62, size, h + 0.8, 1.22)
        for (const edge of [y0 - 0.22, y1 + 0.22]) put(face, 'ice', u, edge, 1.24, size, 0.07, 0.07)
      }
    }
  }
  let corners = 0
  for (const [i, b] of city.towers.entries()) {
    if (b.cluster || b.stepped || b.lo[1] > 1 || b.slot === '-26,26' || b.slot === '26,26') continue
    const H = b.hi[1] - 6
    if (H < 3 || (i * 7 + 3) % 5 > (b.podium ? 2 : 1)) continue
    for (let k = 0; k < b.faces.length; k++) {
      const a = b.faces[(k + i) % b.faces.length],
        c = b.faces[(k + i + 1) % b.faces.length]
      if (Math.min(a.length, c.length) < 9) continue
      // Shop levels, portals and balconies keep their walls.
      if ([a, c].some((f) => f.side === b.marketSide || b.passages?.some((p) => p.axis === f.side % 2)))
        continue
      const tall = b.podium ? Math.min(H - 1, 6.4) : Math.min(H - 6, 9 + (i % 4) * 3)
      if (tall < 2.4) continue
      const y1 = b.hi[1] - (b.podium ? 0.8 : 3 + (i % 3) * 4)
      const reach = Math.min(8.5, a.length / 2 - 1, c.length / 2 - 1)
      const taken = [
        [a, a.length / 2 - reach / 2],
        [c, -c.length / 2 + reach / 2],
      ].some(([f, u]) => f.busy?.some(([p, q]) => u + reach / 2 > p && u - reach / 2 < q))
      if (taken && !b.podium) continue
      corner(b, (k + i) % b.faces.length, reach, y1 - tall, y1, corners++ % 3 ? -1 : i % 4)
      break
    }
  }

  const trams = Array.from({ length: 6 }, () => place('Rail', 0, 0, 0))
  const couriers = Array.from({ length: 34 }, () => place('Skiff', 0, 0, 0))
  // Couriers keep to streets with open sky from the rooftops up.
  const lanes = []
  for (const across of [false, true])
    for (let i = -4; i <= 4; i++)
      if (street(across, i * 52) === 'road' && i * 52 !== (across ? -52 : -156))
        lanes.push(centre(across, i * 52))
  const updateMarkets = marketDistrict(scene, city, place, assets)
  const spans = [...walkways(scene, city, material, place), ...roadworks(scene, city, material)]
  roofscape(city, place)
  const life = furnish(city, place, sheet)
  const paint = build()
  // Every screen in the district is one mesh.
  const panels = new T.Mesh(
    mergeGeometries(ads),
    new T.ShaderMaterial({
      uniforms: { ...mood, poster: { value: ad }, time: { value: 0 } },
      vertexShader: `varying vec3 pos;varying vec2 vUv;varying float dist;flat varying vec3 vShow;attribute vec3 show;
      void main(){
      pos=position;vUv=uv;vShow=show;dist=distance(position,cameraPosition);
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 pos;varying vec2 vUv;varying float dist;flat varying vec3 vShow;
      uniform sampler2D poster;uniform float time;
      ${lightGLSL}
      ${broadcastGLSL}
      void main(){
        if(dist<1.3)discard;
        vec3 c;
        vec2 q=vUv*vShow.yz;
        if(vShow.x<-.5){
          c=broadcast(q+vec2(0.,8.),-1.-vShow.x)*diodes(q,3.1)*mix(1.25,1.55,night);
        }else{
          // Campaigns change now and then, torn into strips for half a second.
          float beat=time/16.+vShow.x*.27+fract(vShow.y*7.31+vShow.z*3.17);
          float turn=floor(beat)-floor(vShow.x*.27+fract(vShow.y*7.31+vShow.z*3.17));
          float tear=smoothstep(.965,1.,fract(beat));
          float strip=bHash(vec2(floor(vUv.y*26.),turn));
          float cell=mod(vShow.x+turn+step(strip+.001,tear),4.);
          float x=clamp(vUv.x+(strip-.5)*.16*sin(tear*3.1416),0.,1.);
          c=textureGrad(poster,vec2((cell+.008+.984*x)*.25,.005+.99*vUv.y),dFdx(vUv)*vec2(.25,1.),dFdy(vUv)*vec2(.25,1.)).rgb*1.62;
          float s=1.-smoothstep(.001,.003,fwidth(vUv.y));
          c*=1.+s*.18*sin(vUv.y*3280.);
          c+=.13*smoothstep(.906,1.,cos(vUv.y*3.14159-time*.61))*c;
        }
        c+=vec3(.005,.011,.02);
        gl_FragColor=vec4(mix(c,haze(normalize(pos-cameraPosition),pos.y),fogAt(dist)*.9),1.);
      }`,
    })
  )
  scene.add(panels)
  const joint = new T.Object3D()
  joint.rotation.order = 'YXZ'
  function pose(matrix, x, y, z, rx, ry, rz, k) {
    joint.position.set(x, y, z)
    joint.rotation.set(rx, ry, rz)
    joint.scale.setScalar(k)
    joint.updateMatrix()
    matrix.copy(joint.matrix)
  }
  const at = {},
    up = new T.Vector3(0, 1, 0),
    here = new T.Vector3(),
    ahead = new T.Vector3()
  function draw(camera, t) {
    updateMarkets(t)
    panels.material.uniforms.time.value = t
    trams.forEach((m, i) => {
      // Three cars to a train. Each one takes the bend and the climb by itself.
      const line = city.tracks[i < 3 ? 0 : 1],
        lap = line.length - 62
      const s = ((t * 26 + (i < 3 ? 415 : 53)) % lap) + 13 + (i % 3) * 17.8
      line.at(s - 5.5, 0, at)
      here.set(at.x, at.y, at.z)
      line.at(s + 5.5, 0, at)
      ahead.set(at.x, at.y, at.z)
      m.lookAt(here, ahead, up).setPosition(here.add(ahead).multiplyScalar(0.5))
    })
    couriers.forEach((m, i) => {
      const sign = i % 2 ? 1 : -1
      const s = ((t * (13 + (i % 5)) + i * 139 + 372) % 676) - 338
      lane(lanes[(i * 5) % lanes.length], s * sign, sign * 1.2, at)
      m.makeRotationY(Math.atan2(-at.tx * sign, -at.tz * sign)).setPosition(
        at.x,
        57 + (i % 7) * 11 + Math.sin(t + i),
        at.z
      )
    })
    life(t, pose)
    paint(camera, t)
  }
  return { draw, casters: () => [...casters(), ...spans], material }
}
