import * as T from 'three'
import { rng } from './city.js'
import { canal } from './canal.js'
import { mood, lightGLSL } from './mood.js'
import { solid } from './motion.js'
import { crown } from './landmarks.js'
import { marketDistrict } from './markets.js'
import { assemblage } from './district.js'
import { roofscape } from './skylife.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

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
  function panel(x, y, z, angle, w, h, n) {
    const g = new T.PlaneGeometry(w, h)
    const uv = g.attributes.uv
    for (let i = 0; i < 4; i++)
      uv.setXY(i, (n + 0.008 + 0.984 * uv.getX(i)) * 0.25, 0.005 + 0.99 * uv.getY(i))
    g.rotateY(angle).translate(x, y, z)
    ads.push(g)
  }
  for (const b of city.towers) {
    const { x, z, w, d, h } = b,
      base = b.lo[1],
      top = b.hi[1]
    const roof = !city.towers.some((o) => o.x === x && o.z === z && o.y > b.y)
    const style = b.style
    const accent = ['rose', 'hot', 'cyan', 'ice', 'cyan'][style]
    if (roof) crown(place, city, b)
    if (roof && !b.podium && top < 60 && !(x === -26 && z === -26) && !(x === 130 && z === -78)) {
      for (let i = 0; i < 2; i++) {
        const bx = x - 6.7,
          bz = z + 5 + i * 3.43
        place('Cooler', bx, top, bz)
        city.boxes.push(solid(bx, top + 0.95, bz, 4.48, 1.9, 2.64, false))
      }
    }
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2,
        c = Math.cos(a),
        s = Math.sin(a)
      const width = i % 2 ? d : w,
        length = i % 2 ? w : d
      const point = (u, y, v) => [x + s * (length / 2 + v) + u * c, y, z + c * (length / 2 + v) - u * s]
      const face = (name, u, y, v, ...size) => place(name, ...point(u, y, v), a, ...size)
      const lo = base || 6,
        H = top - lo
      const stride = [11.4, 17.1, 14.4, 12.6, 16][style]
      face('ledge', 0, top - 0.67, 0.11, width + 0.15, 1.29, 0.54)
      face('slab', 0, top - 0.08, 0.18, width + 0.35, 0.165, 0.56)
      face(accent, 0, top - 0.359, 0.4, width, 0.069, 0.09)
      if (i === b.marketSide) continue
      const gates = b.passages?.filter((p) => p.dx === i % 2)
      if (gates?.length) {
        // Keep the facade clear from one portal jamb to the other.
        for (const sign of [-1, 1]) {
          face('Pier1', sign * (width / 2 - 1.22), lo, -0.04, 0.96, H / 10, 0.98)
          face('frame', sign * 7.78, lo + H / 2, 0.12, 0.34, H, 0.51)
        }
        if (gates.some((p) => !p.tier)) continue
      } else {
        for (const sign of [-1, 1]) {
          face(
            'Pier' + [0, 1, 2, 0, 1][style],
            sign * (width / 2 - 0.98),
            lo,
            -0.04,
            style === 2 ? 1.55 : 0.94,
            H / 10,
            0.98
          )
          if (style === 3 || style === 4)
            face('frame', sign * width * 0.223, lo + H * 0.5, 0.18, 0.73, H, 0.66)
          if (style === 1)
            for (let j = 0; j < 3; j++)
              face('bronze', sign * (width * 0.28 + j * 0.8), lo + H * 0.5, 0.22, 0.13, H, 0.68)
        }
        if (style === 0 || style === 3) face('Pier0', 0, lo, 0, 1.5, H / 10, 1.1)
        for (let y = top - stride; y > lo + 1; y -= stride) {
          face('Sill', 0, y, 0.025, width * 0.1, style === 1 ? 0.63 : 1, 1)
          if (style === 2) {
            const rise = Math.min(stride, top - y - 1),
              run = width * 0.43
            for (const side of [-1, 1])
              face(
                'ceramic',
                side * run * 0.5,
                y + rise * 0.5,
                0.53,
                0.57,
                Math.hypot(rise, run),
                0.6,
                side * Math.atan2(run, rise) * (Math.round((top - y) / stride) % 2 ? 1 : -1)
              )
          }
          if (style === 0 || style === 3) {
            for (let j = 0; j < 3; j++) {
              const yp = y + ((j + 0.65) * stride) / 3
              if (yp < top - 1)
                face('Terrace', width * (style === 0 ? -0.22 : 0.31), yp, -0.085, 1.03, 1, 0.85)
            }
          }
          if (style === 4)
            for (let j = 0; j < 3; j++) face('slab', 0, y + 0.55 + j * 0.34, 0.265, width - 0.4, 0.084, 0.52)
        }

        // A few art-directed placements on the opening route. Other screens follow the district seed.
        const avenue = (x === -26 && z === -26 && i === 1) || (x === 26 && z === -78 && i === 3)
        if (!(x === -26 && z === -78 && i === 0) && H > 20 && (avenue || rnd() < 0.175)) {
          const n = avenue ? (x > 0 ? 1 : 0) : Math.floor(rnd() * 4)
          const ht = avenue ? 29 : Math.min(H - 3, 15 + rnd() * 16),
            wd = ht * 0.5
          const mid = avenue ? (x > 0 ? 42 : 25.8) : top - ht * 0.5 - 2.4
          const u = avenue ? (x > 0 ? 5 : -3) : (rnd() - 0.5) * 6
          face('ledge', u, mid, 0.76, wd + 0.65, ht + 0.71, 0.79)
          panel(...point(u, mid, 1.17), a, wd, ht, n)
          for (const t of [-1, 1]) face('frame', u + t * (wd / 2 + 0.18), mid, 0.95, 0.15, ht + 0.86, 0.56)
          face('ice', u, mid + ht / 2 + 0.17, 1.18, wd * 0.96, 0.072, 0.05)
        }
      }
      if (base === 0) {
        face('frame', 0, 5.61, 0.18, width, 1.91, 0.32)
        face('ledge', 0, 4.68, 0.56, width + 0.11, 0.22, 1.59)
        face(accent, 0, 4.58, 1.32, width - 0.37, 0.091, 0.14)
        for (let j = -2; j <= 2; j++) face('frame', (width * j) / 5, 2.33, 0.14, 0.27, 4.66, 0.47)
        face('Vend', width * 0.223, 0, 0.48)
        face('Transit', -width * 0.32, 0, length < 32 ? 1.5 : 0.47)
        face('ledge', -4, 1.62, 0.22, 1.31, 3.2, 0.15)
        panel(...point(-4, 1.71, 0.31), a, 1.21, 2.5, Math.floor(rnd() * 4))
      }
    }
  }
  for (const f of city.forms) {
    // Flat-topped forms carry a landmark sized to the roof they actually have.
    const last = f.plates.at(-1)
    const half = { drum: 9.4, twist: 7.6, screw: 6.4, prism: 7.5, waist: 7.2 }[f.name]
    if (half) crown(place, city, { x: f.x, z: f.z, w: half * 2, d: half * 2, hi: [0, f.top] })
    if (f.name === 'crates' || f.name === 'eye') place('Cooler', last.x - 3, f.top, last.z)
    for (const [i, [x, y, z]] of (f.gardens ?? []).entries())
      place('Sakura', x, y, z, i * 2.1, 1.35, 1.35, 1.35)
  }
  for (const [i, b] of city.gates.entries()) {
    const across = b.w > b.d,
      half = (across ? b.d : b.w) / 2 + 0.5,
      ht = b.h - 3.2
    for (const s of [-1, 1]) {
      const a = (across ? 0 : Math.PI / 2) + (s < 0 ? Math.PI : 0)
      for (const u of [-1, 1]) {
        const x = b.x + (across ? u * 5.4 : s * half),
          z = b.z + (across ? s * half : u * 5.4)
        panel(
          x + (across ? 0 : s * 0.12),
          b.y,
          z + (across ? s * 0.12 : 0),
          a,
          ht * 0.5,
          ht,
          (i + (u > 0 ? 2 : 0) + (s > 0 ? 1 : 0)) % 4
        )
        place('ledge', x, b.y, z - (across ? s * 0.02 : 0), a, ht * 0.5 + 0.4, ht + 0.4, 0.2)
      }
    }
  }
  // Quay edges and mooring lights along the canal.
  for (let i = -6; i < 6; i++)
    for (const s of [-1, 1]) {
      const x = i * 52 + 26,
        z = canal.z + s * 5.05,
        length = 52 - canal.bridge * 2
      place('slab', x, 0.12, z, 0, length, 0.26, 0.5)
      place('frame', x, 0.72, z, 0, length, 0.08, 0.08)
      place(s > 0 ? 'cyan' : 'hot', x, 0.05, z - s * 0.27, 0, length, 0.07, 0.04)
      for (let j = 0; j <= 8; j++) place('frame', x + (j / 8 - 0.5) * length, 0.44, z, 0, 0.09, 0.62, 0.09)
      for (const e of [-1, 1])
        place('slab', x + (e * (length + 0.4)) / 2, 0.2, z - s * 0.9, 0, 0.6, 0.45, 2.2)
    }
  const panels = new T.Mesh(
    mergeGeometries(ads),
    new T.ShaderMaterial({
      uniforms: { ...mood, poster: { value: ad }, time: { value: 0 } },
      vertexShader: `varying vec3 pos;varying vec2 vUv;varying float dist;void main(){
      pos=position;vUv=uv;dist=distance(position,cameraPosition);
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 pos;varying vec2 vUv;varying float dist;uniform sampler2D poster;uniform float time;
      ${lightGLSL}
      void main(){
        if(dist<1.3)discard;
        vec3 c=texture2D(poster,vUv).rgb*1.62;
        float s=1.-smoothstep(.001,.003,fwidth(vUv.y));
        c*=1.+s*.18*sin(vUv.y*3280.);
        c+=.13*smoothstep(.906,1.,cos(vUv.y*3.14159-time*.61))*c;
        c+=vec3(.005,.011,.02);
        gl_FragColor=vec4(mix(c,haze(normalize(pos-cameraPosition),pos.y),fogAt(dist)*.9),1.);
      }`,
    })
  )
  scene.add(panels)
  for (const b of city.decks) {
    const len = Math.max(b.w, b.d),
      a = b.w > b.d ? 0 : Math.PI / 2
    const y = b.hi[1],
      s = Math.sin(a),
      c = Math.cos(a)
    for (const sign of [-1, 1]) {
      const x = b.x + s * sign * (Math.min(b.w, b.d) / 2 - 0.11)
      const z = b.z + c * sign * (Math.min(b.w, b.d) / 2 - 0.11)
      place('frame', x, y + 0.7, z, a, len, 0.14, 0.15)
      place('slab', x, y + 0.27, z, a, len, 0.07, 0.13)
      place('ledge', x, y - 1.45, z, a, len, 0.53, 0.45)
      place('cyan', x, y - 1.67, z, a, len, 0.072, 0.49)
      for (let u = -len / 2; u < len / 2; u += 3.2)
        place('frame', x + c * u, y + 0.355, z - s * u, a, 0.11, 0.75, 0.154)
      if (len < 100)
        for (let j = -3; j <= 3; j++) {
          place(
            'frame',
            x + c * 4 * j,
            y - 1.76,
            z - s * 4 * j,
            a,
            0.38,
            2.72,
            0.33,
            Math.PI * 0.27 * Math.sign(j)
          )
          place('hot', x + c * 4 * j, y - 0.52, z - s * 4 * j, a, 2.25, 0.18, 0.4)
        }
    }
  }
  const trams = Array.from({ length: 6 }, () => place('Rail', 0, 0, 0))
  const couriers = Array.from({ length: 34 }, () => place('Skiff', 0, 0, 0))
  const updateMarkets = marketDistrict(scene, city, place, assets)
  roofscape(city, place)
  const paint = build()
  function draw(camera, t) {
    updateMarkets(t)
    panels.material.uniforms.time.value = t
    trams.forEach((m, i) => {
      const x = ((t * 26 + (i % 3) * 17.8 + (i < 3 ? 415 : 53)) % 644) - 322
      m.makeRotationY(i < 3 ? 0 : -Math.PI / 2).setPosition(
        i < 3 ? -156 : x,
        i < 3 ? 14.7 : 18.7,
        i < 3 ? -x : -156
      )
    })
    couriers.forEach((m, i) => {
      const z = ((t * (13 + (i % 5)) + i * 139 + 372) % 644) - 322,
        lane = ((i % 9) - 4) * 52,
        sign = i % 2 ? 1 : -1
      const xAxis = i % 4 < 2,
        y = 48 + (i % 7) * 12 + Math.sin(t + i)
      m.makeRotationY((xAxis ? -Math.PI / 2 : 0) + (sign < 0 ? Math.PI : 0)).setPosition(
        xAxis ? z * sign : lane,
        y,
        xAxis ? lane : -z * sign
      )
    })
    paint(camera, t)
  }
  return { draw, casters, material }
}
