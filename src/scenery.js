import { atmosphere } from './atmosphere.js'
import { architecture } from './architecture.js'
import { cascades } from './cascade.js'
import * as T from 'three'
import { ray } from './motion.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { ground } from './ground.js'
import { masonry } from './masonry.js'
import { rng } from './city.js'
import { mood, castSun, SUN } from './mood.js'
import { shops } from './shops.js'
import { skylife } from './skylife.js'

import { skyFrag, vWorld, vGround, facade, road } from './skyline.js'
function signs(scene, towers, random) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 1024
  const c = canvas.getContext('2d')
  const words = ['ION', 'NOVA', 'KAI', 'AXIS', 'ZEN', 'LUX', 'ARC', 'NEO']
  for (let i = 0; i < 8; i++) {
    const x = 128 * i,
      col = ['#fd265e', '#16ddf6', '#ff7442', '#995cff'][i % 4]
    c.fillStyle = col
    c.fillRect(x, 0, 128, 1024)
    c.fillStyle = '#10112b'
    c.fillRect(x + 5, 7, 118, 1010)
    c.fillStyle = col
    c.textAlign = 'center'
    c.fillRect(x + 16, 30, 96, 106)
    c.fillStyle = '#12152a'
    c.font = 'bold 63px Arial'
    c.fillText('0' + (i + 1), x + 64, 104)
    c.fillStyle = col
    c.font = '900 118px Arial'
    c.shadowColor = col
    c.shadowBlur = 13
    words[i].split('').forEach((a, j) => c.fillText(a, x + 64, 307 + j * 151, 110))
    c.shadowBlur = 0
    for (let j = 0; j < 6; j++) c.fillRect(x + 22, 865 + j * 17, 84, j % 2 ? 4 : 10)
  }
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  const geos = []
  const column = (g, idx) => {
    const uv = g.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setX(i, (idx + 0.015 + uv.getX(i) * 0.97) / 8)
    return g
  }
  // A lit box hung out from the wall, readable from both ends of the street.
  function blade(face, t, y, h) {
    const w = h / 5.4,
      g = column(new T.BoxGeometry(w, h, 0.2), Math.floor(random() * 8))
    const uv = g.attributes.uv
    // The thin sides of the box borrow a plain dark patch of the atlas.
    for (let i = 0; i < 16; i++) uv.setXY(i, 0.06, 0.86)
    const [x, z, angle] = face.at(t, w / 2 + 0.34)
    geos.push(g.rotateY(angle + Math.PI / 2).translate(x, y, z))
  }
  for (const b of towers) {
    const tall = b.hi[1]
    if (b.passages || b.marketSide !== undefined || b.lo[1] > 1) continue
    if (b.cluster || b.podium) {
      for (const face of b.faces) {
        if (face.length < 7 || random() > (b.cluster ? 0.62 : 0.3)) continue
        const count = b.cluster ? 1 + Math.floor(random() * 3) : 1
        for (let i = 0; i < count; i++) {
          const h = 3.6 + random() * 4.4,
            y = 6.6 + h / 2 + random() * Math.max(0, tall - h - 8)
          if (y + h / 2 < tall - 0.4) blade(face, (random() - 0.5) * (face.length - 3), y, h)
        }
      }
    }
    if (b.podium || random() > 0.34 || b.h < 25) continue
    const idx = Math.floor(random() * 8)
    const h = Math.min(26, b.h * 0.74),
      w = h / 5.6
    const face = b.faces[Math.floor(random() * b.faces.length)]
    if (face.length < w + 4) continue
    const [x, z, angle] = face.at(-face.length * 0.28, 0.86)
    geos.push(
      column(new T.PlaneGeometry(w, h), idx)
        .rotateY(angle)
        .translate(x, tall - h * 0.62, z)
    )
  }
  scene.add(new T.Mesh(mergeGeometries(geos), new T.MeshBasicMaterial({ map: tex })))
}

export function environment(scene, city, assets, renderer) {
  scene.fog = new T.FogExp2(0x25496a, 0.0062)
  const sky3 = new T.HemisphereLight(0xd1e2ff, 0x9d6085, 1.05)
  scene.add(sky3)
  const sun = new T.DirectionalLight(0xffcfac, 2.22)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, { left: -6, right: 6, bottom: -6, top: 6, near: 0.5, far: 39 })
  sun.shadow.normalBias = 0.005
  sun.shadow.bias = -0.00017
  sun.shadow.radius = 2
  scene.add(sun, sun.target)
  const rim = new T.DirectionalLight(0x71ccff, 2.6)
  rim.position.set(-4, 2, -4)
  scene.add(rim)
  // One localized bounce light follows the nearest display. Its intensity
  // falls to zero between levels, keeping the light count constant in flight.
  const spill = new T.PointLight(0xff8341, 0, 10)
  scene.add(spill)
  const spillColor = [0xff6833, 0x41bfff, 0xffc78b]
  const uniforms = { ...mood, time: { value: 0 } }
  for (const key of [
    'plate',
    'plateNormal',
    'panorama',
    'stores',
    'concrete',
    'concreteNormal',
    'asphalt',
    'asphaltNormal',
  ])
    uniforms[key] = { value: assets[key] }
  const sky = new T.Mesh(
    new T.SphereGeometry(800, 48, 32),
    new T.ShaderMaterial({
      depthWrite: false,
      side: T.BackSide,
      uniforms,
      vertexShader:
        'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: skyFrag,
    })
  )
  sky.renderOrder = -1
  scene.add(sky)
  const rnd = rng(74),
    mesh = masonry()
  // Slab edges every few storeys, with a lit band under the most prominent.
  const ledges = {
    drum: 5,
    bullet: 6,
    waist: 5,
    twins: 9,
    saucer: 4,
    prism: 7,
    eye: 6,
    screw: 4,
    twist: 6,
    braid: 8,
    ripple: 1,
    jenga: 3,
    basalt: 99,
    lily: 4,
    crescent: 4,
    pixel: 6,
    sail: 3,
    petals: 6,
    orb: 2,
    wheel: 4,
    halo: 3,
    shard: 0,
    crystal: 0,
    leaners: 0,
    cleft: 0,
  }
  for (const f of city.forms) {
    const { seed, style, top, floor, plates, name } = f
    const frame = { c: Math.cos(f.turn ?? 0), s: Math.sin(f.turn ?? 0) }
    const every = ledges[name] ?? 5
    // Landmarks and cranes stand in the middle of these.
    const roof =
      name === 'halo' ? 2 : /^(drum|twist|screw|prism|waist|crates|saucer|lily|petals)$/.test(name) ? 1 : 0
    for (const p of plates) {
      mesh.piece(p, Object.assign([seed, top, p.kind ?? 0, style], { roof }), { frame })
      if (p.kind) continue
      if (!every) {
        // Leaning towers are drawn in light along their edges.
        const at = ([x, z], y) => new T.Vector3(x, y, z)
        p.ring.forEach((a, i) => {
          const b = p.crown[i],
            next = p.crown[(i + 1) % p.crown.length]
          mesh.edge(at(a, p.y0), at(b, p.y1), 0.17, [seed, p.y1, 3, style])
          mesh.edge(at(b, p.y1), at(next, p.y1), 0.13, [seed, p.y1, 3, style])
        })
        continue
      }
      for (let y = p.y1; y > p.y0 + 0.5; y -= floor) {
        const n = Math.round((top - y) / floor)
        if (n % every || (name === 'twins' && p.w)) continue
        const deep = name === 'ripple' ? 1.05 : 0.42
        const cornice = [seed, y + 0.12, 2, style]
        if (y > p.y1 - 0.01) Object.assign(cornice, { roof, deck: 0 })
        mesh.piece(p, cornice, { grow: deep, y0: y - 0.34, y1: y + 0.12, frame })
        if (n % (every * 2) === 0 && (name !== 'ripple' || n % 6 === 0))
          mesh.piece(p, [seed, y, 3, style], {
            grow: deep + 0.04,
            y0: y - 0.52,
            y1: y - 0.4,
            roof: false,
            floor: false,
            frame,
          })
      }
    }
  }
  for (const [i, b] of city.gates.entries()) {
    const seed = rnd(),
      style = [4, 2, 0][i % 3]
    const slab = (y, w, h, d, kind) =>
      mesh.box(b.x, y, b.z, w, h, d, [seed, y + h / 2, kind, style], b.turn ?? 0)
    slab(b.y, b.lw, b.h, b.ld, 0)
    for (const y of [b.lo[1] - 0.3, b.hi[1] - 0.27]) slab(y, b.lw + 0.7, 0.6, b.ld + 0.7, 2)
    slab(b.lo[1] - 0.66, b.lw + 0.2, 0.12, b.ld + 0.2, 3)
  }
  // Each quarter builds in its own materials. The avenue keeps its first five.
  const quarter = ({ u, v }) =>
    Math.abs(u) < 100 && v < 100
      ? [0, 1, 2, 3, 4]
      : u > 0 && v > 100
        ? [11, 1, 8, 11, 3]
        : v > 0
          ? [9, 8, 1, 11, 3]
          : u > 0
            ? [4, 10, 5, 0, 6]
            : [3, 6, 9, 0, 10]
  const districts = new Map()
  for (const b of city.towers) {
    if (!districts.has(b.slot)) districts.set(b.slot, quarter(b)[Math.floor(rnd() * 5)])
    b.style ??= districts.get(b.slot)
    b.shopSeed = rnd()
    // Use exactly the same structural pieces as collision, with a continuous
    // window grid and a single roofline across all floors and piers.
    const tag = [b.shopSeed, b.hi[1], 0, b.style]
    tag.roof = Number(!b.cluster && Math.min(b.lw, b.ld) > 21)
    if (b.ring) mesh.prism(b.ring, b.lo[1], b.hi[1], tag, { frame: { x: b.x, z: b.z, c: b.c, s: b.s } })
    else
      for (const p of b.parts ?? [b])
        mesh.box(p.x, p.y, p.z, p.lw, p.h, p.ld, tag, b.turn ?? 0, { x: b.x, z: b.z, c: b.c, s: b.s })
  }
  // The rest of New Meridian, across the water. Its towers come in every
  // height, some tapered and some with masts, and part to let the sun set.
  const crossing = city.viaducts.flatMap((v) => v.list.filter((_, i) => i % 4 === 0))
  for (let i = -15; i <= 15; i++)
    for (let j = -15; j <= 15; j++) {
      if (Math.abs(i) <= 7 && Math.abs(j) <= 7) continue
      // Nothing stands where the trains come across.
      if (crossing.some((p) => Math.hypot(p.x - i * 55, p.z - j * 55) < 44)) continue
      // Open water behind the great gate, all the way to the sun.
      if (j < 0 && j > -14 && i > -1.7 && i < 1.3 - 0.17 * j) continue
      const sunset = j < 0 && Math.abs(i + 0.4) < 3.6
      const h = (24 + rnd() ** 1.35 * 202) * (sunset ? 0.34 : 1)
      const x = i * 55 + (rnd() - 0.5) * 16,
        z = j * 55 + (rnd() - 0.5) * 16,
        w = 22 + rnd() * 19,
        d = 19 + rnd() * 18,
        turn = rnd() * 1.6
      const tag = (top) => [rnd(), top, -1, Math.floor(rnd() * 5)]
      if (rnd() < 0.24) {
        const c = Math.cos(turn),
          s = Math.sin(turn)
        const ring = (k) =>
          [
            [-1, 1],
            [1, 1],
            [1, -1],
            [-1, -1],
          ].map(([a, b]) => ({ x: x + (a * w * c + b * d * s) * k, z: z + (b * d * c - a * w * s) * k }))
        mesh.prism(ring(0.56), 0, h * 1.25, tag(h * 1.25), { crown: ring(0.1 + rnd() * 0.2), floor: false })
        continue
      }
      mesh.box(x, h / 2, z, w, h, d, tag(h), turn, undefined, { floor: false })
      if (rnd() < 0.61) {
        const crown = 9 + rnd() * 35
        mesh.box(x, h + crown / 2, z, 13, crown, 16, tag(h + crown), turn, undefined, { floor: false })
        mesh.box(x + 4, h + crown + 15, z, 1.1, 30, 1.2, tag(h + crown + 30), turn, undefined, {
          floor: false,
        })
      }
    }
  const facades = new T.Mesh(
    mesh.geometry(),
    new T.ShaderMaterial({ uniforms, vertexShader: vWorld, fragmentShader: facade })
  )
  scene.add(facades)
  const lake = new T.WebGLRenderTarget(1280, 720, { type: T.HalfFloatType })
  const wet = { ...uniforms, puddle: { value: lake.texture }, reflected: { value: 0 } }
  const pavement = new T.Mesh(
    ground(),
    new T.ShaderMaterial({ uniforms: wet, vertexShader: vGround, fragmentShader: road })
  )
  pavement.frustumCulled = false
  const reflection = new T.PerspectiveCamera()
  scene.add(pavement)
  signs(scene, city.towers, rnd)
  shops(scene, city.towers)
  const { draw, casters, material } = architecture(scene, city, assets)
  const life = skylife(scene, city, assets, material),
    water = cascades(scene, city)
  castSun(renderer, facades, casters())
  const weather = atmosphere(scene, city)
  const lit = { value: 1 }
  return (camera, t, menu, subject) => {
    camera.updateMatrixWorld()
    // Keep the shadow texels local to the chase camera and cut down the
    // sunset key light in the shaded street canyon.
    const height = T.MathUtils.smoothstep(camera.position.y, 3, 69)
    const { value: night } = mood.night
    // The suit steps in and out of the same sunlight as the walls around it.
    const open = subject ? Number(!ray(city.boxes, subject, SUN, 420)) : 1
    lit.value += (open - lit.value) * 0.09
    sun.position.copy(camera.position).add(new T.Vector3(2.6 + 2 * (1 - lit.value), 8.6, -10))
    sun.target.position.copy(camera.position)
    sun.color.setRGB(1, 0.77 - 0.1 * lit.value + 0.1 * night, 0.62 - 0.2 * lit.value + 0.7 * night)
    sun.intensity = (0.62 + 0.5 * height + 3.3 * lit.value) * (1 - 0.72 * night)
    rim.intensity = (1.5 + 0.6 * height) * (1 - 0.25 * night)
    sky3.intensity = 1.05 - 0.62 * night + mood.flash.value * 2.2
    scene.environmentIntensity = (0.44 + 0.24 * height) * (1 - 0.35 * night)
    let closest = 108
    for (const m of city.markets) {
      const dy = camera.position.y - m.y - 2.3
      if (Math.abs(dy) > 10) continue
      const dx = camera.position.x - m.x,
        dz = camera.position.z - m.z
      const u = T.MathUtils.clamp(dx * m.c - dz * m.s, -m.width * 0.5 + 1, m.width * 0.5 - 4)
      const x = m.x + m.c * u + 1.46 * m.s,
        z = m.z - m.s * u + 1.46 * m.c
      const d = (x - camera.position.x) ** 2 + (z - camera.position.z) ** 2 + dy * dy
      if (d < closest) {
        closest = d
        spill.position.set(x, m.y + 2.67, z)
        spill.color.setHex(spillColor[m.tier])
      }
    }
    // Pick up the nearest arcade's overhead lighting as we leave the balcony.
    for (const p of city.passages) {
      const dy = camera.position.y - p.y - 4.6
      if (Math.abs(dy) > 5) continue
      const dx = camera.position.x - p.x,
        dz = camera.position.z - p.z
      const v = dx * p.dx + dz * p.dz,
        u = dx * p.dz - dz * p.dx
      const excess = Math.max(0, Math.abs(v) - p.length * 0.5)
      const d = u * u * 0.26 + dy * dy + excess * excess
      if (d < closest) {
        closest = d
        const along = T.MathUtils.clamp(v, 1 - p.length * 0.5, p.length * 0.5 - 1)
        spill.position.set(p.x + p.dx * along, p.y + 5.7, p.z + p.dz * along)
        spill.color.setHex(spillColor[p.tier])
      }
    }
    spill.intensity = menu ? 0 : 8.3 * (1 - T.MathUtils.smoothstep(closest, 11, 107))
    uniforms.time.value = t
    draw(camera, t)
    water(t)
    life(camera, t, subject)
    wet.reflected.value = menu ? 0 : 1 - T.MathUtils.smoothstep(camera.position.y, 12, 42)
    if (wet.reflected.value > 0) {
      reflection.copy(camera)
      reflection.position.y *= -1
      reflection.rotation.set(-camera.rotation.x, camera.rotation.y, -camera.rotation.z, 'YXZ')
      pavement.visible = false
      sky.position.copy(reflection.position)
      renderer.setRenderTarget(lake)
      renderer.clear()
      renderer.render(scene, reflection)
      pavement.visible = true
    }
    weather(t, menu)
    sky.position.copy(camera.position)
  }
}
