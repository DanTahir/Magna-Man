import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { rng } from './city.js'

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
    for (let side = 0; side < 4; side++) {
      if (b.marketSide === side || b.passages?.some((p) => !p.tier && p.dx === side % 2)) continue
      const angle = (side * Math.PI) / 2,
        s = Math.sin(angle),
        c = Math.cos(angle)
      const dx = b.x + s * (b.w * 0.5 + 0.408),
        dz = b.z + c * (b.d * 0.5 + 0.408)
      const t = (rnd() - 0.5) * 15
      const u = b.shopSeed * 14 + s * 0.37 + c * 0.61
      const shop = Math.floor((u - Math.floor(u)) * 4)
      panel(8.4, 1.82, dx + t * c, 5.77, dz - t * s, angle, shop * 2 + Math.floor(rnd() * 2))
      for (const off of [-11, 11]) {
        const x = dx + c * off + s * 0.6,
          z = dz - s * off + c * 0.6
        posts.push(new T.BoxGeometry(0.19, 3.58, 0.19).translate(x, 1.79, z))
        panel(0.14, 2.82, x + s * 0.127, 2, z + c * 0.127, angle, 8)
      }
    }
  }
  scene.add(new T.Mesh(mergeGeometries(planes), new T.MeshBasicMaterial({ map: tex })))
  scene.add(new T.Mesh(mergeGeometries(posts), new T.MeshBasicMaterial({ color: 0x131528 })))
}
