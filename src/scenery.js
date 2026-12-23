import { atmosphere } from './atmosphere.js'
import { architecture } from './architecture.js'
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { rng } from './city.js'
import { shops } from './shops.js'

import { skyFrag, vWorld, facade, road } from './skyline.js'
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
  for (const b of towers) {
    if (b.passages || b.marketSide !== undefined || random() > 0.34 || b.h < 25) continue
    const idx = Math.floor(random() * 8)
    const h = Math.min(26, b.h * 0.74),
      w = h / 5.6
    const g = new T.PlaneGeometry(w, h)
    const uv = g.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setX(i, (idx + 0.015 + uv.getX(i) * 0.97) / 8)
    const angle = random() > 0.54 ? 0 : Math.PI / 2,
      s = random() > 0.5 ? 1 : -1
    const x = angle ? b.x + s * (b.w / 2 + 0.86) : b.x - b.w * 0.28
    const z = angle ? b.z - b.d * 0.28 : b.z + s * (b.d / 2 + 0.86)
    g.rotateY(angle + (s < 0 ? Math.PI : 0)).translate(x, b.hi[1] - h * 0.62, z)
    geos.push(g)
  }
  scene.add(new T.Mesh(mergeGeometries(geos), new T.MeshBasicMaterial({ map: tex })))
}

export function environment(scene, city, assets) {
  scene.fog = new T.FogExp2(0x25496a, 0.0062)
  scene.add(new T.HemisphereLight(0xd1e2ff, 0x9d6085, 1.22))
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
  const uniforms = { time: { value: 0 } }
  for (const key of ['panorama', 'stores', 'concrete', 'concreteNormal', 'asphalt', 'asphaltNormal'])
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
    geos = []
  function block(x, y, z, w, h, d, type = 0, seed = rnd(), style = Math.floor(seed * 5), top = y + h / 2) {
    const g = new T.BoxGeometry(w, h, d).translate(x, y, z)
    const data = []
    for (let i = 0; i < 24; i++) data.push(seed, top, type, style)
    g.setAttribute('data', new T.Float32BufferAttribute(data, 4))
    geos.push(g)
  }
  const districts = new Map()
  for (const b of city.towers) {
    const { x, y, z, w, h, d } = b
    const key = x + ':' + z
    if (!districts.has(key)) districts.set(key, Math.floor(rnd() * 5))
    b.style = districts.get(key)
    b.shopSeed = rnd()
    // Use exactly the same structural pieces as collision, with a continuous
    // window grid and a single roofline across all floors and piers.
    for (const part of b.parts ?? [b])
      block(part.x, part.y, part.z, part.w, part.h, part.d, 0, b.shopSeed, b.style, b.hi[1])
  }
  for (const b of city.decks) {
    block(b.x, b.y, b.z, b.w, b.h, b.d, 2)
    if (b.w > 400 || b.d > 400)
      for (let k = -5; k <= 5; k++) {
        block(
          b.x + (b.w > 400 ? k * 52 + 12 : 0),
          b.y / 2,
          b.z + (b.d > 400 ? k * 52 + 12 : 0),
          1.6,
          b.y,
          1.6,
          2,
          0.11
        )
      }
  }
  for (let i = -13; i <= 13; i++)
    for (let j = -13; j <= 13; j++) {
      if (Math.abs(i) <= 6 && Math.abs(j) <= 6) continue
      const h = 24 + rnd() ** 1.35 * 202
      block(i * 53, h / 2, j * 53, 22 + rnd() * 19, h, 19 + rnd() * 18, -1)
      if (rnd() < 0.61) {
        const crown = 9 + rnd() * 35
        block(i * 53, h + crown / 2, j * 53, 13, crown, 16, -1)
        block(i * 53 + 4, h + crown + 15, j * 53, 1.1, 30, 1.2, -1)
      }
    }
  scene.add(
    new T.Mesh(
      mergeGeometries(geos),
      new T.ShaderMaterial({ uniforms, vertexShader: vWorld, fragmentShader: facade })
    )
  )
  const lake = new T.WebGLRenderTarget(640, 384, { type: T.UnsignedByteType })
  const wet = { ...uniforms, puddle: { value: lake.texture }, reflected: { value: 0 } }
  const pavement = new T.Mesh(
    new T.PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({ uniforms: wet, vertexShader: vWorld, fragmentShader: road })
  )
  const reflection = new T.PerspectiveCamera()
  scene.add(pavement)
  signs(scene, city.towers, rnd)
  shops(scene, city.towers)
  const draw = architecture(scene, city, assets)
  const weather = atmosphere(scene, city)
  return (camera, t, menu, renderer) => {
    camera.updateMatrixWorld()
    // Keep the shadow texels local to the chase camera and cut down the
    // sunset key light in the shaded street canyon.
    const height = T.MathUtils.smoothstep(camera.position.y, 3, 69)
    sun.position.copy(camera.position).add(new T.Vector3(6, 11, -9))
    sun.target.position.copy(camera.position)
    sun.intensity = 0.76 + 1.62 * height
    rim.intensity = 1.82 + 0.63 * height
    scene.environmentIntensity = 0.47 + 0.24 * height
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
