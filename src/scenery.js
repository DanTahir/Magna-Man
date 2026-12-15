import { architecture } from './architecture.js'
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { rng } from './city.js'
import { solid } from './motion.js'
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
    if (random() > 0.6 || b.h < 25) continue
    const idx = Math.floor(random() * 8)
    const h = Math.min(26, b.h * 0.74),
      w = h / 5.6
    const g = new T.PlaneGeometry(w, h)
    const uv = g.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setX(i, (idx + 0.015 + uv.getX(i) * 0.97) / 8)
    const angle = random() > 0.54 ? 0 : Math.PI / 2,
      s = random() > 0.5 ? 1 : -1
    const x = angle ? b.x + s * (b.w / 2 + 0.7) : b.x - b.w * 0.28
    const z = angle ? b.z - b.d * 0.28 : b.z + s * (b.d / 2 + 0.7)
    g.rotateY(angle + (s < 0 ? Math.PI : 0)).translate(x, b.hi[1] - h * 0.62, z)
    geos.push(g)
  }
  scene.add(new T.Mesh(mergeGeometries(geos), new T.MeshBasicMaterial({ map: tex })))
}

export function environment(scene, city, models) {
  scene.fog = new T.FogExp2(0x513b76, 0.005)
  scene.add(new T.HemisphereLight(0xd1daff, 0xff8095, 1.65))
  const sun = new T.DirectionalLight(0xffd0b6, 2.5)
  sun.position.set(3, 5, 4)
  scene.add(sun)
  const rim = new T.DirectionalLight(0x91cfff, 2.4)
  rim.position.set(-4, 2, -4)
  scene.add(rim)
  const uniforms = { time: { value: 0 }, sunX: { value: 0.28 } }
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
  function block(x, y, z, w, h, d, type = 0, seed = rnd()) {
    const g = new T.BoxGeometry(w, h, d).translate(x, y, z)
    const data = []
    for (let i = 0; i < 24; i++) data.push(seed, y + h / 2, type)
    g.setAttribute('data', new T.Float32BufferAttribute(data, 3))
    geos.push(g)
  }
  const spires = []
  for (const b of city.towers) {
    const { x, y, z, w, h, d } = b,
      top = b.hi[1]
    block(x, y, z, w, h, d)
    if (city.towers.some((o) => o !== b && o.x === x && o.z === z && o.y > y)) continue
    if (rnd() > 0.65 && h > 45) {
      spires.push(new T.Matrix4().makeTranslation(x, top, z))
      city.boxes.push(solid(x, top + 2, z, 6, 4, 6, false), solid(x, top + 14.5, z, 1, 21, 1, false))
    }
    for (let i = 0; i < 3; i++) {
      const s = 2 + rnd() * 3
      const bx = x + (rnd() - 0.5) * w * 0.58,
        bz = z + (rnd() - 0.5) * d * 0.58
      if (x === 130 && z === -78) continue
      block(bx, top + s * 0.21, bz, s, s * 0.42, s * 0.75, 1, 0.19)
      city.boxes.push(solid(bx, top + s * 0.21, bz, s, s * 0.42, s * 0.75, false))
    }
  }
  const spire = new T.InstancedMesh(models.library.spire.crown, models.material('spire', 0), spires.length)
  spires.forEach((m, i) => spire.setMatrixAt(i, m))
  scene.add(spire)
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
      const h = 24 + rnd() ** 1.35 * 180
      block(i * 53, h / 2, j * 53, 22 + rnd() * 19, h, 19 + rnd() * 18, -1)
      if (rnd() < 0.4) block(i * 53, h + 10, j * 53, 6, 20, 6, -1)
    }
  scene.add(
    new T.Mesh(mergeGeometries(geos), new T.ShaderMaterial({ vertexShader: vWorld, fragmentShader: facade }))
  )
  const lake = new T.WebGLRenderTarget(640, 384, { type: T.UnsignedByteType })
  const wet = { puddle: { value: lake.texture }, reflected: { value: 0 } }
  const pavement = new T.Mesh(
    new T.PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({ uniforms: wet, vertexShader: vWorld, fragmentShader: road })
  )
  const reflection = new T.PerspectiveCamera()
  scene.add(pavement)
  signs(scene, city.towers, rnd)
  shops(scene, city.towers)
  architecture(scene, city, models)
  const moving = []
  for (let i = 0; i < 6; i++) {
    const car = models.actor('rail')
    scene.add(car)
    moving.push(car)
  }
  return (camera, t, menu, renderer) => {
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
    sky.position.copy(camera.position)
    uniforms.time.value = t
    uniforms.sunX.value = menu ? camera.aspect * 0.108 : 0.28
    moving.forEach((car, i) => {
      const x = ((t * 26 + (i % 3) * 17.8 + (i < 3 ? 415 : 53)) % 644) - 322
      car.position.set(i < 3 ? -156 : x, i < 3 ? 14.7 : 18.7, i < 3 ? -x : -156)
      car.rotation.y = i < 3 ? 0 : -Math.PI / 2
    })
  }
}
