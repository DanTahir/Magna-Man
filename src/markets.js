import * as T from 'three'
import { at, depth } from './levels.js'
import { arcades } from './arcades.js'
import { marketGlass } from './marketGlass.js'

// Recessed shop windows and floors use textured panels. Silhouettes, awnings,
// supports, stalls and garden props are modeled and batched with the buildings.
export function marketDistrict(scene, city, place, assets) {
  const { panel, build } = marketGlass(scene, assets)
  const trees = []
  function object(m, name, u, y, v, angle = 0, ...scale) {
    const [x, z] = at(m, u, v)
    place(name, x, m.y + y, z, m.angle + angle, ...scale)
  }
  for (const { name, x, y, z, angle, k } of city.props) {
    place(name, x, y, z, angle, k, k, k)
    if (name === 'Sakura') trees.push(x, y, z, k)
  }
  for (const m of city.markets) {
    const { id, tier, width, lift } = m
    const accent = ['hot', 'cyan', 'jade'][tier]
    const metal = tier === 2 ? 'bronze' : 'frame'
    const edge = width / 2
    const block = (name, u, y, v, w, h, d, roll = 0) => object(m, name, u, y, v, 0, w, h, d, roll)
    const shop = (width - 3.76) / 3
    const seed = (id * 5 + 2 * tier + 2) % 6
    // A lightproof liner covers the old lobby glass and tower mullions.
    for (const [a, b] of m.shopSpans) block('ledge', (a + b) / 2, 2.67, 0.007, b - a, 5.34, 0.12)
    const bays = m.gate
      ? m.shopSpans
      : Array.from({ length: 3 }, (_, i) => [i * shop - edge, (i + 1) * shop - edge])
    for (const [n, [left, right]] of bays.entries()) {
      const u = (left + right) * 0.5,
        shop = right - left
      // The six street signs share four interiors. Avoid repeating one
      // window on the same block, even at the end of the atlas.
      const index = tier
        ? (seed + n) % 6
        : (((seed % 4) + n) % 4) + (((seed % 4) + n) % 4 < 2 && (id + n) % 2 === 0 ? 4 : 0)
      object(m, 'Shop' + tier, u, 0, 0.026, 0, shop / 9, 1, 1)
      panel(m, u, 1.735, 0.13, shop * 0.933, 3.11, 0, index)
      panel(m, u, 3.93, 0.266, shop * 0.931, 1.18, 1, tier * 6 + index)
      block('ledge', u, 0.097, 0.17, shop, 0.194, 0.4)
      block(accent, u, 0.169, 0.392, shop - 0.5, 0.033, 0.04)
    }
    block(metal, lift, 2.56, 0.228, 3.73, 5.12, 0.41)
    block('ledge', lift, 2.14, 0.467, 3.27, 4.28, 0.14)
    for (const s of [-1, 1]) {
      block('slab', lift + s * 0.596, 1.54, 0.552, 1.16, 3.04, 0.089)
      block(metal, lift + s * 0.594, 1.56, 0.602, 1.04, 2.88, 0.046)
      // Recessed inspection glass, brushed kick plates, and a split chevron.
      block('ledge', lift + s * 0.669, 1.68, 0.633, 0.38, 1.02, 0.034)
      block('slab', lift + s * 0.669, 1.68, 0.657, 0.281, 0.92, 0.026)
      block('ledge', lift + s * 0.669, 1.68, 0.676, 0.239, 0.88, 0.025)
      block(accent, lift + s * 0.669, 2.08, 0.695, 0.188, 0.025, 0.012)
      block('slab', lift + s * 0.594, 0.203, 0.638, 1.08, 0.238, 0.049)
      block('ledge', lift + s * 0.594, 0.362, 0.637, 1.08, 0.035, 0.023)
      for (const y of [2.41, 2.54])
        block(y > 2.5 ? accent : 'slab', lift + s * 0.44, y, 0.664, 0.848, 0.061, 0.046, s * 0.295)
      block(accent, lift + s * 1.34, 1.62, 0.592, 0.065, 3.22, 0.092)
      block('ice', lift + s * 0.596, 2.97, 0.64, 1.03, 0.039, 0.054)
      block('ice', lift + s * 1.507, 1.28, 0.63, 0.113, 0.35, 0.025)
    }
    panel(m, lift, 3.747, 0.57, 3.07, 0.626, 1, 21 + tier)
    block('ledge', lift, 4.54, 0.95, 3.7, 0.25, 2)
    for (let i = 0; i < 3; i++)
      block(tier === i ? accent : 'ledge', lift + (i - 1) * 0.36, 3.207, 0.579, 0.272, 0.08, 0.042)
    if (tier < 2) {
      // Light wells link levels vertically beside the lift shaft.
      const gap = tier === 0 ? 11.62 : 13.62
      const mid = 5.16 + gap * 0.5
      block('ledge', lift, mid, 0.08, 3.41, gap, 0.28)
      for (const s of [-1, 1]) {
        block(metal, lift + s * 1.41, mid, 0.26, 0.19, gap, 0.41)
        block(accent, lift + s * 1.18, mid, 0.29, 0.073, gap, 0.09)
        block('frame', s * (edge - 0.3), mid, 0.13, 0.52, gap, 0.51)
        for (let i = m.gate ? 2 : 1; i < 4; i++)
          block('ledge', s * edge * 0.48, 5.16 + i * gap * 0.25, 0.124, edge - 0.27, 0.13, 0.45)
      }
      for (let i = 0; i < 10; i++)
        block(
          i < 3 ? (tier ? 'cyan' : 'hot') : 'slab',
          lift,
          5.92 + i * 1.08,
          0.254,
          1.65,
          i % 3 === 0 ? 0.22 : 0.073,
          0.19
        )
    }
    if (!tier) {
      if (m.gate) continue
      block('ledge', -1.88, 5.67, 0.516, 10.68, 1.42, 0.51)
      panel(m, -1.88, 5.67, 0.796, 10.45, 1.29, 1, 18)
      continue
    }
    panel(m, 0, 0.008, depth * 0.5, width, depth, 2, seed)
    block('ledge', 0, -0.557, depth / 2, width, 1.09, depth)
    for (const sign of [-1, 1]) {
      // End caps carry the level colour around the corner.
      block(metal, edge * sign, -0.614, depth / 2, 0.212, 0.58, depth)
      block(accent, edge * sign, -0.269, depth / 2, 0.24, 0.086, depth)
      for (let k = 0; k < 8; k++) block('ledge', edge * sign, -0.64, 0.6 + k * 0.85, 0.22, 0.42, 0.12)
    }
    block(metal, 0, -0.907, depth - 0.13, width, 0.255, 0.55)
    block('slab', 0, -0.103, depth - 0.02, width, 0.18, 0.25)
    block(accent, 0, -0.269, depth + 0.063, width, 0.088, 0.145)
    block(accent, 0, -1.085, depth - 0.018, width - 0.2, 0.081, 0.114)
    block('ice', 0, -1.106, depth - 3, width - 0.5, 0.07, 0.14)
    block('ledge', 0, -0.655, depth + 0.21, 10.75, 1.4, 0.41)
    panel(m, 0, -0.655, depth + 0.43, 10.45, 1.29, 1, 18 + tier)
    // Broken parapets leave clear exits on both sides and a central bridge.
    for (const s of [-1, 1]) {
      const opening = m.connected ? 4 : 3.17
      const w = edge - 1.05 - opening
      const u = s * (opening + w / 2)
      block(metal, u, 0.395, depth - 0.19, w, 0.112, 0.18)
      block(metal, u, 0.863, depth - 0.19, w, 0.09, 0.132)
      block(accent, u, 0.804, depth - 0.19, w, 0.029, 0.143)
      for (let j = 0; j <= 4; j++) {
        block('frame', s * (opening + (j * w) / 4), 0.425, depth - 0.19, 0.109, 0.85, 0.152)
        block('ledge', s * (opening + (j * w) / 4), -1.11, depth / 2, 0.324, 0.39, depth)
      }
      for (let j = 0; j < 3; j++) {
        const u = s * (3.6 + (j * (edge - 4.6)) / 2)
        const [x, z] = at(m, u, 2.88)
        place(metal, x, m.y - 3.15, z, m.angle + Math.PI / 2, 0.34, 7.35, 0.35, 0.95)
      }
    }
  }
  for (const { a, tier, span } of city.crossings) {
    const m = city.markets[a * 3 + tier]
    const color = tier === 1 ? 'cyan' : 'jade'
    panel(m, 0, 0.008, depth + span / 2, 5.6, span, 3, 0)
    object(m, 'ledge', 0, -0.376, depth + span / 2, 0, 5.6, 0.73, span)
    for (const s of [-1, 1]) {
      for (const y of [-0.49, 0.41, 0.855])
        object(m, 'frame', s * 2.73, y, depth + span / 2, 0, 0.125, 0.098, span)
      object(m, color, s * 2.78, -0.36, depth + span / 2, 0, 0.11, 0.089, span)
      for (let j = 0; j <= 4; j++)
        object(m, 'bronze', s * 2.73, 0.398, depth + (j * span) / 4, 0, 0.144, 0.877, 0.18)
    }
  }
  for (const [i, p] of city.plazas.entries()) {
    const m = { ...p, y: 0, tier: i, angle: 0, s: 0, c: 1 }
    panel(m, 0, 0.007, 0, 34, 34, 4, 0)
    for (let j = 0; j < 4; j++) {
      m.angle = (j * Math.PI) / 2
      m.s = Math.round(Math.sin(m.angle))
      m.c = Math.round(Math.cos(m.angle))
      for (const side of [-1, 1]) {
        object(m, 'frame', side * 1.32, 0.24, 4.82, 0, 0.27, 0.48, 0.81)
      }
      for (let j = 0; j < 4; j++) object(m, 'timber', 0, 0.49, 4.45 + j * 0.223, 0, 3.88, 0.115, 0.19)
      object(m, i === 2 ? 'jade' : i === 1 ? 'cyan' : 'hot', 0, 0.39, 4.82, 0, 3.65, 0.037, 0.83)
      object(m, 'ledge', 0, 0.12, 4.82, 0, 2.84, 0.14, 0.64)
    }
  }
  const interior = arcades(scene, city, place, panel, assets)
  const update = build()
  const petals = blossom(scene, trees)
  return (t) => {
    update(t)
    interior(t)
    petals(t)
  }
}

function blossom(scene, trees) {
  const count = (trees.length / 4) * 24
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(new Float32Array(count * 3), 3))
  const params = new Float32Array(count * 4)
  for (let i = 0; i < count; i++)
    params.set(trees.slice(4 * Math.floor(i / 24), 4 * Math.floor(i / 24) + 4), i * 4)
  geo.setAttribute('source', new T.BufferAttribute(params, 4))
  const time = { value: 0 }
  const mesh = new T.Points(
    geo,
    new T.ShaderMaterial({
      uniforms: { time },
      transparent: true,
      depthWrite: false,
      vertexShader: `
      attribute vec4 source;uniform float time;
      varying float spin,alpha;
      void main(){
        float seed=float(gl_VertexID)*14.781;
        float age=fract(time*(.19+.03*cos(seed))+seed);
        spin=seed+age*16.;
        vec2 p=vec2(sin(seed),cos(seed))*(1.91+.32*cos(spin*.37));
        p+=vec2(1.56,.47)*age;
        vec3 world=source.xyz+source.w*vec3(p.x,4.05*(1.-age),p.y);
        vec4 eye=viewMatrix*vec4(world,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(44./max(1.,-eye.z),1.,13.);
        alpha=(1.-smoothstep(23.,52.,-eye.z))*sin(age*3.14159);
      }`,
      fragmentShader: `
      varying float spin,alpha;
      void main(){
        vec2 d=gl_PointCoord-.5;
        vec2 p=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*d;
        gl_FragColor=vec4(1.43,.32,.51,alpha*(1.-smoothstep(.28,.49,length(p*vec2(1.,1.9)))));
      }`,
    })
  )
  mesh.frustumCulled = false
  scene.add(mesh)
  return (t) => {
    time.value = t
  }
}
