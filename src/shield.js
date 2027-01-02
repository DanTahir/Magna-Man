import * as T from 'three'
import { PLATE, clamp, forward } from './motion.js'
import { reach } from './limbs.js'

// The iron shield: a curved plate of packed dust that grows out of one wrist. It
// stops everything except what comes from behind him and the blast of a missile.
const V = T.Vector3
// How long it rests after use, and how fast it then grows back.
const REST = 0.9,
  MEND = 15,
  // Once shattered it has to grow back this far before it holds together again.
  FIRM = 0.4

// Runs once a frame, before blade and guns look at their own buttons.
export function brace(a, wanted, dt) {
  a.plate ??= PLATE
  const was = !!a.guard
  // The arm is busy until a cut has ended or a strike along a line has landed.
  const free = !(a.blade > 0) && !a.zip?.strike && a.hp > 0
  a.guard = !!wanted && free && !a.shattered && a.plate > 0
  if (a.guard) a.mend = REST
  else {
    a.mend = Math.max(0, (a.mend ?? 0) - dt)
    if (!a.mend) a.plate = Math.min(PLATE, a.plate + MEND * dt)
    if (a.shattered && a.plate >= PLATE * FIRM) a.shattered = false
  }
  return a.guard && !was
}
// Does a blow travelling along `dir` meet the shield? It covers everything but his back.
export function covers(yaw, dir) {
  const flat = Math.hypot(dir.x, dir.z)
  if (flat < 0.3 * dir.length()) return true
  const f = forward(yaw)
  return (dir.x * f.x + dir.z * f.z) / flat < 0.5
}
// Takes a hit. Returns true if this one broke it.
export function absorb(a, damage) {
  a.plate = Math.max(0, a.plate - damage)
  a.mend = REST
  a.clang = 1
  if (a.plate > 0) return false
  a.shattered = true
  a.guard = false
  return true
}

// Bring the free forearm up behind the shield. Returns where the hand ends up.
export function present(hero, a, keys, dt) {
  const { j } = hero
  const state = (hero.userData.brace ??= { up: 0, side: -1, at: new V(), way: new V() })
  state.up = T.MathUtils.damp(state.up, a.guard ? 1 : 0, a.guard ? 22 : 12, dt)
  if (state.up < 0.01) return void (state.up = 0)
  if (a.guard) state.side = a.rope || a.zip ? -a.hand : -1
  const l = state.side === 1 ? 'R' : 'L',
    pitch = clamp(keys.pitch ?? 0, -0.8, 0.8)
  const way = forward(keys.yaw).multiplyScalar(Math.cos(pitch)).setY(Math.sin(pitch))
  const right = new V(-way.z, 0, way.x).normalize()
  const arm = j['arm' + l]
  const hand = a.p
    .clone()
    .addScaledVector(way, 0.47)
    .addScaledVector(right, state.side * 0.12)
    .add(new V(0, 0.34, 0))
  if (arm && j['fore' + l]?.position.length() > 0.05)
    reach(
      arm,
      j['fore' + l],
      0.39,
      hand,
      right
        .clone()
        .multiplyScalar(state.side * 0.8)
        .add(new V(0, -0.7, 0)),
      state.up
    )
  state.at.copy(hand)
  state.way.copy(way)
  return state
}

// One curved plate: pointed below, notched at the shoulders, bent round the forearm.
function plate() {
  const cols = 26,
    rows = 34,
    position = [],
    place = [],
    index = []
  for (const back of [0, 1])
    for (let r = 0; r <= rows; r++)
      for (let c = 0; c <= cols; c++) {
        const u = (c / cols) * 2 - 1,
          v = (r / rows) * 2 - 1
        const width =
          v > 0.2 ? 0.56 - 0.1 * ((v - 0.2) / 0.8) ** 2 : 0.56 * Math.sqrt(1 - ((0.2 - v) / 1.2) ** 2.3)
        const x = u * width,
          y = v * 0.82 + (v > 0.5 ? -0.09 * Math.abs(u) * (v - 0.5) : 0)
        // A raised spine, and a rolled rim.
        const rim = Math.max(Math.abs(u), Math.abs(v)) ** 14
        const z = 0.62 * x * x + 0.1 * y * y - 0.035 * Math.exp(-((x / 0.07) ** 2)) - 0.02 * rim
        position.push(x, y, z + back * 0.03)
        place.push(u, v)
      }
  const n = (cols + 1) * (rows + 1)
  for (const back of [0, 1])
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const p = back * n + r * (cols + 1) + c,
          q = p + cols + 1
        const quad = [p, p + 1, q, p + 1, q + 1, q]
        index.push(...(back ? quad : quad.reverse()))
      }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(position, 3))
  g.setAttribute('place', new T.Float32BufferAttribute(place, 2))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

export function bulwark(scene, fx) {
  const uniforms = {
    grown: { value: 0 },
    time: { value: 0 },
    clang: { value: 0 },
    worn: { value: 0 },
    struck: { value: new T.Vector2() },
  }
  const material = new T.MeshStandardMaterial({
    color: 0x241d28,
    metalness: 0.78,
    roughness: 0.42,
    side: T.DoubleSide,
  })
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute vec2 place;varying vec2 at;varying vec3 body;'
      )
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nat=place;body=position;')
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec2 at;varying vec3 body;
        uniform float grown,time,clang,worn;uniform vec2 struck;
        float grit(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float silt(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
          return mix(mix(grit(i),grit(i+vec2(1.,0.)),f.x),mix(grit(i+vec2(0.,1.)),grit(i+1.),f.x),f.y);}`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec2 flow=body.xy*vec2(13.,11.)+vec2(0.,-time*.7);
        float clump=.55*silt(flow)+.3*silt(flow*2.7+time*.4)+.15*silt(flow*7.1);
        // It grows from the wrist outwards, and comes apart the same way when worn.
        float far=length(body.xy*vec2(1.25,.9));
        float left=grown*1.55-far-clump*.42-worn*(.16+.55*far)*clump;
        if(left<0.)discard;
        float fray=1.-smoothstep(0.,.11,left);
        float grain=grit(floor(body.xy*260.));
        diffuseColor.rgb*=.55+.9*clump+.35*grain;
        float ridge=abs(fract(length(body.xy*vec2(1.,.72))*4.6-.12)-.5);
        float band=1.-smoothstep(.0,.045+fwidth(ridge),abs(ridge-.44));
        float spine=exp(-pow(body.x/.018,2.));`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        'float roughnessFactor=clamp(roughness+.32*(clump-.5)+.2*(grain-.5),.16,.9);'
      )
      .replace(
        '#include <emissivemap_fragment>',
        `float ring=length(body.xy-struck);
        float wave=exp(-pow((ring-(1.-clang)*.9)*9.,2.))*clang;
        totalEmissiveRadiance+=vec3(2.6,.10,.20)*(fray*1.5+spine*.55+band*(.16+.3*clump));
        totalEmissiveRadiance+=vec3(2.4,.5,.3)*(wave*.8+clang*clang*exp(-ring*11.));`
      )
  }
  const mesh = new T.Mesh(plate(), material)
  mesh.visible = false
  mesh.frustumCulled = false
  mesh.scale.setScalar(0.86)
  scene.add(mesh)
  const from = new V(),
    edge = new V(),
    back = new V()
  let set = false
  const api = {
    mesh,
    // Remember which part of the plate was hit, for the ripple.
    strike(dir) {
      const local = back.copy(dir).applyQuaternion(mesh.quaternion.clone().invert())
      uniforms.struck.value.set(clamp(-local.x * 0.5, -0.4, 0.4), clamp(-local.y * 0.6, -0.5, 0.5))
    },
    tick(hero, a, t, dt) {
      const state = hero.userData.brace
      a.clang = Math.max(0, (a.clang ?? 0) - dt * 3.4)
      mesh.visible = !!state?.up && !a.shattered
      if (!mesh.visible) return void (set = false)
      const { way, at, up } = state
      from
        .copy(at)
        .addScaledVector(way, 0.1 - 0.07 * a.clang)
        .sub(a.p)
      // Changing arms in a swing, the plate flows across instead of jumping.
      if (!set) edge.copy(from)
      else edge.lerp(from, 1 - Math.exp(-dt * 24))
      set = true
      mesh.position.copy(a.p).add(edge)
      mesh.lookAt(back.copy(mesh.position).sub(way))
      uniforms.grown.value = up
      uniforms.time.value = t
      uniforms.clang.value = a.clang
      uniforms.worn.value = 1 - (a.plate ?? PLATE) / PLATE
      // Loose grains keep running along its edge.
      if (Math.random() < 0.6) {
        const angle = Math.random() * 6.28
        from.set(Math.cos(angle) * 0.5, Math.sin(angle) * 0.74, 0.1)
        fx.burst(mesh.localToWorld(from), 0xff2c48, 2, 0.7, 0.3)
      }
    },
  }
  return api
}
