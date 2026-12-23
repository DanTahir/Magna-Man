import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { rng } from './city.js'
import { shopAt } from './masonry.js'

// One emissive atlas for storefronts, directory signs and light strips.
export function shops(scene, towers) {
  const rnd = rng(923)
  const atlas = document.createElement('canvas')
  atlas.width = 1024
  atlas.height = 2048
  const ctx = atlas.getContext('2d')
  const names = ['RAMEN', 'KUMO', 'CIRCUIT', 'NOVA 24', 'VECTOR', 'HALO', 'PARALLAX', 'METRO']
  const colors = ['#ff523a', '#ff8b33', '#51fff0', '#99de4e', '#ed2f66', '#bb8fff', '#64bbff', '#ffca59']
  ctx.textAlign = 'center'
  for (let i = 0; i < 8; i++) {
    const y = i * 240,
      hue = colors[i]
    ctx.fillStyle = '#101126'
    ctx.fillRect(0, y, 1024, 240)
    ctx.fillStyle = hue
    ctx.fillRect(0, y, 1024, 8)
    ctx.fillRect(0, y + 231, 1024, 9)
    ctx.fillRect(0, y, 218, 240)
    ctx.fillStyle = '#130f24'
    ctx.beginPath()
    ctx.arc(109, y + 117, 83, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = hue
    ctx.font = 'bold italic 105px Arial'
    ctx.fillText(names[i][0], 106, y + 151)
    ctx.font = 'bold 139px Arial'
    ctx.shadowColor = hue
    ctx.shadowBlur = 14
    ctx.fillText(names[i], 607, y + 156, 657)
    ctx.shadowBlur = 0
    for (let j = 0; j < 5; j++) ctx.fillRect(304 + j * 133, y + 185, 102, 4)
  }
  ctx.fillStyle = '#12182b'
  ctx.fillRect(0, 1920, 1024, 128)
  ctx.fillStyle = '#65f4ff'
  ctx.fillRect(0, 1953, 1024, 64)
  const tex = new T.CanvasTexture(atlas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  const planes = [],
    posts = []
  function panel(w, h, x, y, z, angle, index) {
    const g = new T.PlaneGeometry(w, h)
    const uv = g.attributes.uv
    for (let i = 0; i < 4; i++) {
      const row = index === 8 ? 1960 + uv.getY(i) * 46 : 240 * index + 1 + (1 - uv.getY(i)) * 238
      uv.setXY(i, 0.005 + 0.99 * uv.getX(i), 1 - row / 2048)
    }
    g.rotateY(angle)
    g.translate(x, y, z)
    planes.push(g)
  }
  for (const b of towers) {
    if (b.lo[1] > 0.1) continue
    for (const face of b.faces) {
      const { side, length } = face
      if (b.marketSide === side || length < 10 || b.passages?.some((p) => !p.tier && p.axis === side % 2))
        continue
      const t = (rnd() - 0.5) * (length - 10) * 0.6
      const shop = shopAt(b.shopSeed, side)
      const [x, z, angle] = face.at(t, 0.408)
      panel(Math.min(8.4, length * 0.7), 1.82, x, 5.77, z, angle, shop * 2 + Math.floor(rnd() * 2))
      if (b.cluster) continue
      for (const off of [-1, 1]) {
        const [px, pz, turn] = face.at(off * Math.min(11, length * 0.37), 1.008)
        posts.push(new T.BoxGeometry(0.19, 3.58, 0.19).rotateY(turn).translate(px, 1.79, pz))
        panel(0.14, 2.82, px + Math.sin(turn) * 0.127, 2, pz + Math.cos(turn) * 0.127, turn, 8)
      }
    }
  }
  scene.add(new T.Mesh(mergeGeometries(planes), new T.MeshBasicMaterial({ map: tex })))
  scene.add(new T.Mesh(mergeGeometries(posts), new T.MeshBasicMaterial({ color: 0x131528 })))
}
