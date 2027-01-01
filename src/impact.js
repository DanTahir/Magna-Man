import * as T from 'three'
import { mood } from './mood.js'

const V = T.Vector3

const noise = `
float hash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 hash2(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float grain(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);}`

// One instanced draw over a fixed pool. Live entries are packed to the front, so
// an idle pool costs nothing and a busy one never allocates.
function pool(scene, shape, count, layout, material, order = 0) {
  const geometry = new T.InstancedBufferGeometry()
  geometry.index = shape.index
  geometry.setAttribute('position', shape.attributes.position)
  const data = {}
  for (const [name, size] of Object.entries(layout)) {
    data[name] = new T.InstancedBufferAttribute(new Float32Array(count * size), size)
    data[name].setUsage(T.DynamicDrawUsage)
    geometry.setAttribute(name, data[name])
  }
  geometry.instanceCount = 0
  const mesh = new T.Mesh(geometry, material)
  mesh.frustumCulled = false
  mesh.visible = false
  mesh.renderOrder = order
  scene.add(mesh)
  return {
    mesh,
    data,
    show(n) {
      geometry.instanceCount = n
      mesh.visible = n > 0
      if (!n) return
      for (const a of Object.values(data)) {
        a.clearUpdateRanges()
        a.addUpdateRange(0, n * a.itemSize)
        a.needsUpdate = true
      }
    },
  }
}
const ring = (count, make) => {
  const list = Array.from({ length: count }, () => ({
    life: 0,
    span: 1,
    p: new V(),
    v: new V(),
    ...make?.(),
  }))
  let cursor = 0
  return { list, next: () => list[(cursor = (cursor + 1) % count)] }
}

// What a heavy contact leaves behind: sparks, broken stone, dust, cracked paving
// and muzzle flashes. All of it is matter that was hit, never a projected force.
export function impacts(scene) {
  const card = new T.PlaneGeometry(1, 1)
  const additive = { transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide }

  // Sparks are drawn as streaks along their own path, so direction reads at a glance.
  const sparks = ring(280, () => ({ color: new T.Color(), girth: 0.02, floor: -1e4, still: false }))
  const streaks = pool(
    scene,
    card,
    280,
    { at: 3, dir: 3, look: 4, girth: 1 },
    new T.ShaderMaterial({
      ...additive,
      vertexShader: `attribute vec3 at,dir;attribute vec4 look;attribute float girth;
        varying vec2 q;varying vec3 tint;varying float heat;
        void main(){
          q=position.xy*2.;tint=look.rgb;heat=look.a;
          vec3 p=(viewMatrix*vec4(at,1.)).xyz,d=mat3(viewMatrix)*dir;
          float speed=length(d);
          vec3 along=speed>.01?d/speed:vec3(0.,1.,0.);
          vec3 side=cross(along,normalize(vec3(-p.xy,-p.z+.0001)));
          float s=length(side);
          side=s>.001?side/s:vec3(1.,0.,0.);
          // Far streaks keep about a pixel of width instead of flickering.
          float wide=max(girth*(.4+.6*heat),-p.z*.0011);
          p+=side*position.x*2.*wide+along*(position.y-.5)*clamp(speed*.036,.06,1.1);
          gl_Position=projectionMatrix*vec4(p,1.);}`,
      fragmentShader: `varying vec2 q;varying vec3 tint;varying float heat;
        void main(){
          float core=max(0.,1.-abs(q.x)),tail=clamp(q.y*.5+.5,0.,1.);
          gl_FragColor=vec4(tint*(.8+2.6*heat)*core*core*tail*tail*min(1.,heat*3.),1.);}`,
    }),
    4
  )

  // Chips of paving tumble, bounce once or twice and sink away.
  const chips = ring(72, () => ({ r: new V(), w: new V(), size: 0.1, floor: -1e4 }))
  const chunk = new T.IcosahedronGeometry(1, 0)
  const corners = chunk.attributes.position
  for (let i = 0; i < corners.count; i++) {
    // Shared corners have equal coordinates, so they stay together.
    const [x, y, z] = [corners.getX(i), corners.getY(i), corners.getZ(i)]
    const k = 0.72 + 0.42 * Math.abs(Math.sin(x * 12.9 + y * 78.2 + z * 37.7))
    // Broken paving is flat and splintered, not round.
    corners.setXYZ(i, x * k * 1.5, y * k * 0.5, z * k * 0.85)
  }
  chunk.computeVertexNormals()
  const stones = new T.InstancedMesh(
    chunk,
    new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.93, flatShading: true }),
    72
  )
  stones.instanceMatrix.setUsage(T.DynamicDrawUsage)
  stones.setColorAt(0, new T.Color())
  stones.frustumCulled = stones.visible = false
  scene.add(stones)
  const dummy = new T.Object3D()

  // Dust billows out low and wide, torn by noise so no puff is a plain disc.
  const clouds = ring(64, () => ({ size: 1, grow: 1, seed: 0, alpha: 1, tone: new T.Color() }))
  const puffs = pool(
    scene,
    card,
    64,
    { at: 3, look: 4, tone: 3 },
    new T.ShaderMaterial({
      uniforms: { night: mood.night, flash: mood.flash },
      transparent: true,
      depthWrite: false,
      vertexShader: `attribute vec3 at,tone;attribute vec4 look;
        varying vec2 q;varying vec3 tint;varying vec3 state;
        void main(){
          q=position.xy*2.;tint=tone;
          vec3 p=(viewMatrix*vec4(at,1.)).xyz;
          // Dust right in front of the lens would hide the fight.
          state=vec3(look.y,look.z,look.w*smoothstep(.9,3.4,-p.z));
          p.xy+=position.xy*look.x*2.;
          gl_Position=projectionMatrix*vec4(p,1.);}`,
      fragmentShader: `${noise}
        uniform float night,flash;varying vec2 q;varying vec3 tint;varying vec3 state;
        void main(){
          float r=length(q);
          if(r>1.||state.z<.004)discard;
          vec2 p=q*1.9+state.y*17.;
          float n=grain(p+vec2(0.,-state.x*1.2))*.55+grain(p*2.3+state.x)*.3+grain(p*4.9)*.15;
          float body=1.-smoothstep(.12,1.,r);
          float a=smoothstep(.34+.5*state.x,.74+.4*state.x,n*1.05+body*.42)*body;
          vec3 light=mix(vec3(.5,.39,.36),vec3(.085,.1,.17),night)+flash*vec3(.2,.25,.35);
          gl_FragColor=vec4(tint*light*(.72+.5*q.y*body+.35*n),a*state.z);}`,
    }),
    3
  )

  // Paving breaks into plates. Iron filings in the seams glow, then go dark.
  const breaks = ring(10, () => ({ radius: 1, seed: 0, heat: 1, edge: [0, 0, 0, 0] }))
  const cracks = pool(
    scene,
    card.clone().rotateX(-Math.PI / 2),
    10,
    { at: 3, look: 4, edge: 4 },
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec3 at;attribute vec4 look,edge;
        varying vec2 q,w;varying vec3 state;varying vec4 rim;
        void main(){
          q=position.xz*2.;state=look.yzw;rim=edge;
          vec3 p=at+position*look.x*2.;w=p.xz;
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader: `${noise}
        varying vec2 q,w;varying vec3 state;varying vec4 rim;
        // Distance to the nearest border between Voronoi cells.
        float seam(vec2 p){
          vec2 n=floor(p),f=fract(p),near=vec2(0.),cell=vec2(0.);
          float m=8.;
          for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
            vec2 g=vec2(float(i),float(j)),r=g+hash2(n+g)-f;
            float d=dot(r,r);
            if(d<m){m=d;near=r;cell=g;}
          }
          m=8.;
          for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
            vec2 g=cell+vec2(float(i),float(j)),r=g+hash2(n+g)-f,d=r-near;
            float l=dot(d,d);
            if(l>.0001)m=min(m,dot(.5*(near+r),d/sqrt(l)));
          }
          return m;
        }
        void main(){
          float r=length(q);
          // The slab ends where the ledge does.
          if(r>1.||w.x<rim.x||w.y<rim.y||w.x>rim.z||w.y>rim.w)discard;
          float age=state.x,grow=1.-pow(1.-min(1.,age*9.),3.);
          vec2 dir=q/max(r,.001);
          float ragged=r+.34*grain(dir*3.1+state.y*31.)-.12;
          float mask=1.-smoothstep(.45,.98,ragged/max(.05,grow));
          // Bent and uneven seams read as broken stone. Straight ones read as a net.
          vec2 p=dir*pow(r,.6)*5.2+state.y*53.;
          p+=(vec2(grain(p*2.3),grain(p*2.3+9.))-.5)*.5+(vec2(grain(p*7.),grain(p*7.+5.))-.5)*.16;
          float worn=grain(p*1.6+3.);
          float wide=(.016+.05*worn*worn)*(1.25-r);
          float line=1.-smoothstep(wide*.35,wide,seam(p));
          float fade=1.-smoothstep(.62,1.,age);
          float a=clamp(line*.9+.34*(1.-smoothstep(.05,.62,r)),0.,1.)*mask*fade;
          float hot=line*mask*state.z*exp(-age*13.)*(1.-.6*r)*smoothstep(.2,.7,worn);
          gl_FragColor=vec4(vec3(4.6,.5,.16)*hot+vec3(.006,.005,.008)*a,a);}`,
    }),
    2
  )

  // Muzzle flashes and the glint that comes before a shot share one star.
  const shots = ring(26, () => ({ size: 1, seed: 0, color: new T.Color() }))
  const glints = Array.from({ length: 16 }, () => ({ p: new V(), size: 0, seed: 0, heat: 1 }))
  let warned = 0
  const amber = new T.Color(0xffa238),
    white = new T.Color(0xfff1e2)
  const stars = pool(
    scene,
    card,
    42,
    { at: 3, look: 3, tone: 3 },
    new T.ShaderMaterial({
      ...additive,
      vertexShader: `attribute vec3 at,look,tone;
        varying vec2 q;varying vec3 tint;varying vec2 state;
        void main(){
          q=position.xy*2.;tint=tone;state=look.yz;
          vec3 p=(viewMatrix*vec4(at,1.)).xyz;
          // Clear of the barrel, and still visible from across an avenue.
          p*=1.-min(.3,.3/max(.5,length(p)));
          p.xy+=position.xy*2.*max(look.x,-p.z*.011);
          gl_Position=projectionMatrix*vec4(p,1.);}`,
      fragmentShader: `varying vec2 q;varying vec3 tint;varying vec2 state;
        void main(){
          float r=length(q)+.0001,a=atan(q.y,q.x+.00001)+state.y*6.283;
          float spike=pow(abs(cos(a*1.5)),14.)+.6*pow(abs(cos(a*2.5+1.3)),22.);
          float s=exp(-r*mix(11.,3.1,min(1.,spike)))*max(0.,1.-r);
          gl_FragColor=vec4(tint*s*5.*state.x,1.);}`,
    }),
    5
  )

  const tinge = new T.Color(),
    path = new V()
  // `aim` bends the spray: 0 goes everywhere, 1 goes along `dir`.
  function spark(
    p,
    n,
    speed,
    life,
    color,
    { dir = null, aim = 0.6, girth = 0.02, floor = -1e4, lift = 0 } = {}
  ) {
    tinge.set(color)
    for (let i = 0; i < n; i++) {
      const s = sparks.next()
      s.span = s.life = life * (0.45 + 0.55 * Math.random())
      s.p.copy(p)
      s.v.randomDirection()
      if (dir) s.v.lerp(dir, aim).normalize()
      s.v.multiplyScalar(speed * (0.35 + 0.65 * Math.random()))
      s.v.y += lift
      s.color.copy(tinge)
      s.girth = girth * (0.6 + 0.8 * Math.random())
      s.floor = floor
      s.still = false
    }
  }
  function chip(p, n, speed, size, color, floor) {
    tinge.set(color)
    for (let i = 0; i < n; i++) {
      const s = chips.next(),
        angle = Math.random() * Math.PI * 2,
        out = 0.35 + 0.65 * Math.random()
      s.span = s.life = 0.9 + Math.random() * 0.8
      s.p.set(p.x + Math.cos(angle) * out, p.y + 0.1, p.z + Math.sin(angle) * out)
      s.v.set(
        Math.cos(angle) * speed * out * 0.7,
        speed * (0.55 + 0.6 * Math.random()),
        Math.sin(angle) * speed * out * 0.7
      )
      s.r.randomDirection().multiplyScalar(6)
      s.w.randomDirection().multiplyScalar(5 + 9 * Math.random())
      s.size = size * (0.45 + Math.random())
      s.floor = floor
      s.shade = 0.55 + 0.6 * Math.random()
      s.color ??= new T.Color()
      s.color.copy(tinge)
    }
  }
  function puff(p, n, { size = 1, speed = 4, life = 1, tone = 0xffffff, alpha = 0.5, flat = true } = {}) {
    for (let i = 0; i < n; i++) {
      const s = clouds.next(),
        angle = ((i + Math.random() * 0.7) / n) * Math.PI * 2
      s.span = s.life = life * (0.7 + 0.5 * Math.random())
      if (flat) path.set(Math.cos(angle), 0.1 + Math.random() * 0.16, Math.sin(angle))
      else path.randomDirection()
      s.v.copy(path).multiplyScalar(speed * (0.6 + 0.6 * Math.random()))
      s.p.copy(p).addScaledVector(path, size * 0.35)
      if (flat) s.p.y = p.y + size * 0.3
      s.size = size * (0.6 + 0.5 * Math.random())
      s.grow = size * 1.5
      s.seed = Math.random()
      s.alpha = alpha
      s.tone.set(tone)
    }
  }
  // `slab` says how far the flat ground goes. A ramp or a moving roof has none.
  function crack(p, heat, slab) {
    if (!slab) return
    const { radius, box } = slab
    const s = breaks.next()
    s.span = s.life = 3.4 + radius * 0.3
    s.p.copy(p).y += 0.018
    Object.assign(s, { radius, heat, seed: Math.random() })
    s.edge = [box.lo[0], box.lo[2], box.hi[0], box.hi[2]]
  }
  function flash(p, size, color) {
    const s = shots.next()
    s.span = s.life = 0.07
    s.p.copy(p)
    s.size = size
    s.seed = Math.random()
    s.color.set(color)
  }

  const api = {
    spark,
    puff,
    flash,
    // A landing with the whole weight of the suit behind it.
    slam(p, reach, floor, slab) {
      crack(p, 1, slab)
      spark(p, 46, 21, 0.5, 0xff5a30, { girth: 0.03, floor, lift: 4 })
      spark(p, 26, 30, 0.32, 0xffc9a0, { girth: 0.02, floor, lift: 2 })
      chip(p, 40, 8.5, 0.075, 0x8d8484, floor)
      puff(p, 16, { size: 1.5, speed: reach * 1.15, life: 1.15, tone: 0xe6dcda, alpha: 0.3 })
      puff(p, 5, { size: 1.2, speed: 1.6, life: 1.5, tone: 0xcfc6c8, alpha: 0.22 })
    },
    land(p, strength, floor, slab = null) {
      puff(p, 5 + Math.round(strength * 7), {
        size: 0.55 + strength * 0.6,
        speed: 2.5 + strength * 4,
        life: 0.7,
        tone: 0xeadcd4,
        alpha: 0.34,
      })
      if (strength > 0.55) {
        chip(p, 9, 4.2, 0.05, 0x8d8484, floor)
        crack(p, 0.35, slab)
      }
    },
    // Blade or body against armour. The spray follows the blow.
    strike(p, push, weight) {
      const n = push.length()
      path.copy(push).divideScalar(n || 1)
      const dir = n > 0.1 ? path.clone() : null
      spark(p, 9 + weight * 15, 13 + weight * 9, 0.26 + 0.14 * weight, 0xffa659, {
        dir,
        aim: 0.62,
        girth: 0.022,
      })
      flash(p, 0.4 + 0.5 * weight, 0xffd0a0)
      if (weight > 0.7)
        puff(p, 3, { size: 0.5, speed: 1.6, life: 0.45, tone: 0xffe2d0, alpha: 0.3, flat: false })
    },
    // Iron filings biting into a wall at the far end of a line.
    bite(p) {
      spark(p, 12, 8, 0.3, 0xff4a48, { girth: 0.022 })
      puff(p, 3, { size: 0.5, speed: 1.2, life: 0.6, tone: 0xe6dad6, alpha: 0.38, flat: false })
    },
    blast(p, size) {
      flash(p, size * 2.4, 0xffc27a)
      spark(p, 18 + size * 12, 16 + size * 5, 0.5, 0xff9440, { girth: 0.035, lift: 2 })
      chip(p, Math.round(size * 7), 7 + size * 2, 0.12 * size, 0x5b5560, -1e4)
      puff(p, 5 + Math.round(size * 3), {
        size: 1.3 * size,
        speed: 2.4 * size,
        life: 1.5,
        tone: 0x8f8280,
        alpha: 0.5,
        flat: false,
      })
    },
    splash(p) {
      puff(p, 9, { size: 0.8, speed: 4, life: 0.7, tone: 0xd8f2ff, alpha: 0.42 })
      spark(p, 26, 8, 0.5, 0x8fc4d8, { dir: new V(0, 1, 0), aim: 0.55, girth: 0.02 })
    },
    dash(p, v) {
      const back = path.copy(v).normalize().negate().clone()
      spark(p, 26, 15, 0.3, 0xff3550, { dir: back, aim: 0.86, girth: 0.03 })
    },
    // Motes hang in the air and streak only because the suit flies past them.
    mote(p, v) {
      const s = sparks.next()
      s.span = s.life = 0.26
      s.p.copy(p)
      s.v.copy(v)
      s.color.setRGB(0.1, 0.13, 0.19)
      s.girth = 0.012
      s.still = true
    },
    // Called every frame while someone takes aim. `k` runs from 0 to 1.
    warn(p, k, size = 0.4) {
      if (warned >= glints.length) return
      const g = glints[warned++]
      g.p.copy(p)
      g.size = size * (0.35 + 0.65 * k)
      g.heat = 0.35 + 0.9 * k * k
      g.seed = k * 0.35
      g.late = k > 0.72
    },
    tick(dt) {
      let n = 0
      for (const s of sparks.list) {
        if (s.life <= 0) continue
        s.life -= dt
        if (s.life <= 0) continue
        if (!s.still) {
          s.v.multiplyScalar(Math.exp(-dt * 2.1))
          s.v.y -= 15 * dt
          s.p.addScaledVector(s.v, dt)
          if (s.p.y < s.floor + 0.02 && s.v.y < 0) {
            s.p.y = s.floor + 0.02
            s.v.set(s.v.x * 0.6, s.v.y * -0.34, s.v.z * 0.6)
          }
        }
        const { at, dir, look, girth } = streaks.data
        at.setXYZ(n, s.p.x, s.p.y, s.p.z)
        dir.setXYZ(n, s.v.x, s.v.y, s.v.z)
        look.setXYZW(n, s.color.r, s.color.g, s.color.b, s.life / s.span)
        girth.setX(n++, s.girth)
      }
      streaks.show(n)

      n = 0
      for (const s of chips.list) {
        if (s.life <= 0) continue
        s.life -= dt
        if (s.life <= 0) continue
        s.v.y -= 21 * dt
        s.p.addScaledVector(s.v, dt)
        s.r.addScaledVector(s.w, dt)
        if (s.p.y < s.floor + s.size * 0.4 && s.v.y < 0) {
          s.p.y = s.floor + s.size * 0.4
          s.v.set(s.v.x * 0.55, s.v.y * -0.3, s.v.z * 0.55)
          s.w.multiplyScalar(0.45)
        }
        dummy.position.copy(s.p)
        dummy.rotation.set(s.r.x, s.r.y, s.r.z)
        dummy.scale.setScalar(s.size * Math.min(1, s.life * 4))
        dummy.updateMatrix()
        stones.setMatrixAt(n, dummy.matrix)
        stones.setColorAt(n++, tinge.copy(s.color).multiplyScalar(s.shade))
      }
      stones.count = n
      stones.visible = n > 0
      if (n) stones.instanceMatrix.needsUpdate = stones.instanceColor.needsUpdate = true

      n = 0
      for (const s of clouds.list) {
        if (s.life <= 0) continue
        s.life -= dt
        if (s.life <= 0) continue
        const u = 1 - s.life / s.span
        s.v.multiplyScalar(Math.exp(-dt * 3.4))
        s.p.addScaledVector(s.v, dt)
        s.p.y += dt * 0.35
        const { at, look, tone } = puffs.data
        at.setXYZ(n, s.p.x, s.p.y, s.p.z)
        // Dust appears at once and thins slowly.
        look.setXYZW(
          n,
          s.size + s.grow * (1 - (1 - u) ** 2.2),
          u,
          s.seed,
          s.alpha * Math.min(1, u * 16) * (1 - u) ** 1.3
        )
        tone.setXYZ(n++, s.tone.r, s.tone.g, s.tone.b)
      }
      puffs.show(n)

      n = 0
      for (const s of breaks.list) {
        if (s.life <= 0) continue
        s.life -= dt
        if (s.life <= 0) continue
        const { at, look, edge } = cracks.data
        at.setXYZ(n, s.p.x, s.p.y, s.p.z)
        look.setXYZW(n, s.radius, 1 - s.life / s.span, s.seed, s.heat)
        edge.setXYZW(n++, ...s.edge)
      }
      cracks.show(n)

      n = 0
      const { at, look, tone } = stars.data
      for (const s of shots.list) {
        if (s.life <= 0) continue
        // Show every flash for at least one frame, however long the frame was.
        const k = s.life / s.span
        at.setXYZ(n, s.p.x, s.p.y, s.p.z)
        look.setXYZ(n, s.size * (1.15 - 0.3 * k), k, s.seed)
        tone.setXYZ(n++, s.color.r, s.color.g, s.color.b)
        s.life -= dt
      }
      for (let i = 0; i < warned; i++) {
        const g = glints[i],
          c = g.late ? white : amber
        at.setXYZ(n, g.p.x, g.p.y, g.p.z)
        look.setXYZ(n, g.size, g.heat, g.seed)
        tone.setXYZ(n++, c.r, c.g, c.b)
      }
      warned = 0
      stars.show(n)
    },
    clear() {
      for (const { list } of [sparks, chips, clouds, breaks, shots]) for (const s of list) s.life = 0
      warned = 0
      api.tick(0)
    },
    // One of everything, for compiling the shaders behind the loading screen.
    prime(p) {
      api.slam(p, 8, p.y, { radius: 4, box: { lo: [-1e3, 0, -1e3], hi: [1e3, 0, 1e3] } })
      flash(p, 1, 0xffffff)
      api.tick(0.001)
    },
    get busy() {
      return [streaks.mesh, puffs.mesh, cracks.mesh, stars.mesh, stones].filter((m) => m.visible).length
    },
  }
  return api
}
